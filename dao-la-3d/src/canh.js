// ===== Sân gốc đa: sân đình dưới bóng cây đa, xế chiều; đêm thì trăng lên, đom đóm bay. Lưới nướng sẵn: luoi/san_gan.js, san_phu.js, san_nen.js, san_xa.js =====
function dungCanh(scene, o0 = {}) {
  const dem = o0.dem ? 1 : 0, bo = []; // bo: những thứ phải bỏ lúc dọn sân
  const U = { loC: CL.lo, demC: { value: dem }, gioC: { value: 0 }, toiC: { value: 0 }, roiC: { value: 1 }, song: { value: [0, 1].map(() => new THREE.Vector4(0, 0, 9, 0)) } }, nhom = new THREE.Group(); nhom.name = 'canh';
  const MU = dem ? '#4a5c8a' : '#f3d9b4'; // màu khói phía xa, chiều hoặc đêm
  scene.background = new THREE.Color(dem ? '#1c2748' : '#e9dcbc'); scene.fog = null;

  // --- vật liệu: đất nặn chung (matDat) cộng thêm nắng đã nướng, khói xa, lay theo gió, tối đi khi ra đòn kết ---
  const LAY = `
attribute vec4 skinIndex; attribute vec4 skinWeight; varying float vNang; uniform float gioC, roiC;
float ngauC(float n) { return fract(sin(n * 91.7 + 3.1) * 4375.85); }
vec3 layC(vec3 p, out vec3 np, vec3 n) { float g = skinIndex.x; np = n;
  if (g < .5) return p;
  if (g < 1.5) { float f = p.x * .55 + p.z * .8; p += vec3(sin(gioC * .9 + f) * .05, sin(gioC * 1.3 + f * 1.7) * .035, cos(gioC * .8 + f) * .03); }
  else if (g < 2.5) { float k = clamp(4.6 - p.y, 0., 2.4); p.x += sin(gioC * 1.1 + p.y * .5 + floor(p.x * 2.)) * .05 * k * k * .5; p.z += cos(gioC * .9 + floor(p.x * 3.)) * .02 * k * k; }
  else if (g < 3.5) { float k = max(p.y - 1., 0.); p.x += (sin(gioC * .8 + p.x * .3) * .028 + sin(gioC * 2.3 + p.y * 2. + p.x * 3.) * .006) * k; }
  else if (g < 4.5) { float k = max(p.y + .1, 0.); p.x += sin(gioC * 1.7 + p.x * 1.3 + p.z) * .22 * k * k; }
  else if (g < 5.5) { float s = skinIndex.y, a = ngauC(s), b = ngauC(s + 17.), T = 9. + 6. * b, t = fract(gioC / T + a), q = gioC * (1.1 + a) + s; // lá rơi
    float cx = cos(q), sx = sin(q), cy = cos(q * .7 + a * 6.), sy = sin(q * .7 + a * 6.); mat3 m = mat3(cy, 0., -sy, 0., 1., 0., sy, 0., cy) * mat3(1., 0., 0., 0., cx, sx, 0., -sx, cx); np = m * n; float to = smoothstep(0., .04, t) * smoothstep(1., .97, t) * roiC;
    p = m * p * to + vec3(-9.5 + 13. * b + t * 3.4 + sin(q * .9) * .5, 5.4 - t * 5.5, -4.6 + 2.6 * ngauC(s + 5.) + cos(q * .7) * .3); }
  return p; }`;
  // sang: ánh nắng đã nướng nằm ở kênh trộn khớp. nen: vật liệu mặt sân (nhận bóng thú, gợn sóng gạch, nắng lọt tán lá)
  const vatLieu = (o) => { const m = matDat(o), goc = m.onBeforeCompile; m.onBeforeCompile = s => {
      goc(s); Object.assign(s.uniforms, U, { khoiMau: { value: new THREE.Color(MU) } });
      const v = o.nen ? `
attribute vec4 vien; varying float vNang; uniform vec4 song[2];
float nhayC(vec4 s, out vec2 h) { vec2 q = vien.xy - s.xy; float d = length(q); h = q / max(d, .01); float t = s.z - d * .055 - vien.z * .05; if (s.w <= 0. || t < 0. || t > .42) return 0.; float a = t < .3 ? 4. * (t / .3) * (1. - t / .3) : .9 * ((t - .3) / .12) * (1. - (t - .3) / .12); return a * s.w * smoothstep(.6, 2., d) * exp(-d * .28); }` : LAY + GIO_L;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + v).replace('#include <begin_vertex>', `#include <begin_vertex>
${o.nen ? `vNang = vien.w; if (vien.z > 0.) for (int i = 0; i < 2; i++) { vec2 h; float a = nhayC(song[i], h); vec2 e = position.xz - vien.xy; transformed.y += a * (.12 + .17 * vien.z - dot(e, h) * .36 + (e.x * sin(vien.z * 40.) + e.y * cos(vien.z * 57.)) * .26); }` : `vNang = skinWeight.y; vec3 npC; transformed = layC(transformed, npC, normal); float gk = skinIndex.x < .5 ? 0. : skinIndex.x < 1.5 ? .1 : skinIndex.x < 2.5 ? pow(clamp(4.6 - position.y, 0., 2.4), 2.) * .11 : skinIndex.x < 3.5 ? max(position.y - 1., 0.) * .05 : skinIndex.x < 4.5 ? min(pow(max(position.y + .1, 0.), 2.) * 1.6, .7) : 0.; transformed = gioL(transformed, gk);`}`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vNang; uniform float toiC, gioC; uniform vec3 khoiMau;`)
        .replace('reflectedLight.indirectDiffuse *= mix(.35, 1., ao);', o.nen ? `reflectedLight.indirectDiffuse *= mix(.4, 1., ao); { float e = vP0.x * .11 - vP0.z * .05; float tan = texture2D(anhVan, vP0.xz * .075 + vec2(sin(gioC * .5) * .004, gioC * .0004)).b + .6 * texture2D(anhVan, vP0.zx * .16 + .3 + vec2(cos(gioC * .7) * .005, 0.)).b; float che = smoothstep(-.35, .75, -e + .12) * .8 + smoothstep(2.4, 6.2, vP0.z) * .62 + smoothstep(5.5, 8.5, abs(vP0.x)) * .3; float loc = smoothstep(.5, 1., tan + .5 - che * .62); reflectedLight.directDiffuse *= vNang * mix(vec3(.42, .42, .5), vec3(1.3, 1.12, .86), loc); reflectedLight.indirectDiffuse *= vec3(.8, .84, .92); }`
          : `reflectedLight.indirectDiffuse *= mix(.35, 1., ao); reflectedLight.directDiffuse *= mix(vec3(.2), vec3(1.35, 1.15, .86), vNang); reflectedLight.indirectDiffuse *= vec3(.84, .88, .95);`)
        .replace('#include <opaque_fragment>', `float xaC = smoothstep(8., 32., length(vP0.xz - vec2(0., 3.))); outgoingLight = mix(outgoingLight, khoiMau * .66, xaC * .36); outgoingLight *= mix(vec3(1.), ${o.nen ? 'mix(vec3(.62, .62, .78), vec3(.24, .27, .42), smoothstep(3., 10., length(vP0.xz)))' : 'vec3(.2, .23, .38)'}, toiC);
#include <opaque_fragment>`);
    }; m.customProgramCacheKey = () => 'canh' + (o.nen ? 1 : 0); bo.push(m); return m; };

  // --- mặt sân: gạch đất nung từng viên, ghép chung với mặt đất thành một lưới ---
  const san = () => {
    let s = 4711; const R = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }, rr = (a, b) => a + (b - a) * R();
    const g0 = hinhLuoi('san_nen'), P = [], N = [], C = [], M = [], E = [], I = []; const n0 = g0.attributes.position.count, sw = g0.attributes.skinWeight.array;
    P.push(...g0.attributes.position.array); N.push(...g0.attributes.normal.array); C.push(...g0.attributes.mauDat.array); M.push(...g0.attributes.chat.array); for (let i = 0; i < n0; i++) E.push(0, 0, 0, sw[i * 4 + 1] / 255);
    const MAU = [[211, 176, 151], [204, 167, 142], [218, 186, 160], [199, 160, 136], [213, 178, 150], [207, 168, 146], [201, 167, 144]], VO = [188, 172, 146], B = .88, hang = 11, cot = 18;
    const dinh = (x, y, z, a, b, c, m, ao, e) => { P.push(x, y, z); const l = Math.hypot(a, b, c) || 1; N.push(a / l * 127, b / l * 127, c / l * 127, 0); C.push(m[0], m[1], m[2], 255); M.push(ao * 255, 26, 0, 255); E.push(...e); return P.length / 3 - 1; };
    for (let j = 0; j < hang; j++) for (let i = 0; i <= cot; i++) {
      const le = j % 2, cx0 = -cot * B / 2 + (i + (le ? 0 : .5)) * B, cz = -3.15 + (j + .5) * B; if (cx0 > cot * B / 2 + .01) continue; let w = B / 2 - .021, cx = cx0; if (le && i === 0) { cx += B / 4; w = B / 4 - .021; } if (le && i === cot) { cx -= B / 4; w = B / 4 - .021; } const h = B / 2 - .021, bien = Math.max(Math.abs(cx) / 8, (-cz) / 3.15); if (bien > .9 && R() < .06) continue;
      const q = R(), mt = MAU[(R() * MAU.length) | 0], ro = q < .1 ? .5 : R() * .16, dam = .9 + R() * .13, m = mt.map((v, k) => (v + (VO[k] - v) * (bien > .85 ? .25 + ro : ro)) * (dam + R() * .015)), y0 = rr(-.016, .006), tx = rr(-.014, .014), tz = rr(-.014, .014), e = [cx, cz, .15 + R() * .85, 1], goc = rr(-.012, .012), cg = Math.cos(goc), sg = Math.sin(goc), dx = rr(-.006, .006), dz = rr(-.006, .006);
      const vo = R() < .09 ? (R() * 4) | 0 : -1; // góc sứt
      const vong = (co, y, ny, k, ao) => { const v = []; [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([a, b], g) => { const bo = (.05 + (g === vo ? .12 : 0)) + k, W = w - co, H = h - co, hai = a * b > 0 ? [[W, H - bo], [W - bo, H]] : [[W - bo, H], [W, H - bo]]; for (const [u, t] of hai) { let X = u * a, Z = t * b; const nx = X / W, nz = Z / H; const X2 = X * cg - Z * sg, Z2 = X * sg + Z * cg; v.push(dinh(cx + dx + X2, y0 + y + X * tx + Z * tz, cz + dz + Z2, nx * (1 - ny) + tx * -1, Math.max(ny, .02), nz * (1 - ny) - tz, y < -.05 ? m.map(c => c * .5) : m, ao, e)); } }); return v; };
      const tam = dinh(cx + dx, y0 + .008, cz + dz, -tx, 1, -tz, m, 1, e), v1 = vong(.075, .002, .94, 0, 1), v2 = vong(.012, -.026, .5, .0, .86), v3 = vong(-.004, -.115, .04, .0, .3);
      for (let k = 0; k < 8; k++) { const l = (k + 1) % 8; I.push(tam, v1[l], v1[k]); for (const [a, b] of [[v1, v2], [v2, v3]]) I.push(a[k], a[l], b[l], a[k], b[l], b[k]); }
    }
    const q = new THREE.BufferGeometry(), at = (k, a, z, nm) => q.setAttribute(k, new THREE.BufferAttribute(a, z, nm)); at('position', new Float32Array(P), 3); at('normal', new Int8Array(N), 4, true); at('mauDat', new Uint8Array(C), 4, true); at('chat', new Uint8Array(M), 4, true); at('vien', new Float32Array(E), 4); q.setIndex(new THREE.BufferAttribute(new Uint16Array(I.concat([...g0.index.array])), 1)); g0.dispose(); return q;
  };

  // --- phần xa: ruộng, đồi, mây, trời. Vật liệu nhẹ, tính nắng ngay ở đỉnh ---
  const xaChung = `uniform float demC, toiC; uniform sampler2D anhVan; uniform float dep;`;
  const mXa = new THREE.ShaderMaterial({ uniforms: { ...U, anhVan: CL.anh, dep: CL.dep, khoiMau: { value: new THREE.Color(MU) } }, vertexShader: `
attribute vec4 mauDat, chat, skinIndex; varying vec3 vC, vP; varying vec4 vX; uniform float gioC;
void main() { vec3 p = position, n = normalize(normal); if (skinIndex.x > 5.5) { p.x += sin(gioC * .05 + floor(p.x * .05)) * 1.4; p.y += sin(gioC * .11 + p.x * .02) * .15; }
  vec3 c = pow(mauDat.rgb, vec3(2.2)); float l = max((dot(n, normalize(vec3(-4.5, 8., 6.))) + .3) / 1.3, 0.); vec3 as = mix(vec3(.34, .33, .36), vec3(.52, .6, .7), n.y * .5 + .5) * .82 + vec3(.98, .84, .6) * l * .78;
  vC = c * as; vP = p; if (skinIndex.x > 5.5) vC = mix(vC, c * vec3(1.15, 1.06, .93), .72); float r = length(p.xz); vX = vec4(abs(n.y) > .75 ? 1. : 0., skinIndex.x > 5.5 ? .1 : smoothstep(20., 110., r), chat.g, skinIndex.x > 5.5 ? .45 : 1.);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); gl_Position.z = min(gl_Position.z, gl_Position.w * .9999); }`, fragmentShader: `
varying vec3 vC, vP; varying vec4 vX; uniform vec3 khoiMau; uniform float gioC; ${xaChung}
void main() { vec3 c = vC; float cao = .5;
  if (dep > .5) { vec3 t = texture2D(anhVan, vX.x > .5 ? vP.xz * .16 : vP.xy * .045 + vP.z * .013).rgb; c *= mix(1., .84 + .32 * t.b + (t.r - t.g) * .22, vX.w); cao = t.b; }
  if (vX.z > .5) { float s = sin(vP.z * 5. + sin(vP.x * 1.1 + gioC * .35) * 1.2 + gioC * .4) * .5 + .5; c = mix(c, vec3(.95, .84, .62), smoothstep(.86, 1., s) * smoothstep(.42, .7, cao + .12) * .55); }
  c *= mix(vec3(1.), vec3(.2, .27, .46), demC); c = mix(c, khoiMau * .86, vX.y * .4 * (1. - .35 * demC)); c *= mix(vec3(1.), vec3(.2, .23, .38), toiC); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
  const mTroi = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...U, anhVan: CL.anh, dep: CL.dep }, vertexShader: `varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .99999; }`, fragmentShader: `
varying vec3 vP; uniform float gioC; ${xaChung}
void main() { vec3 d = normalize(vP); float a = atan(d.x, -d.z), h = d.y; if (dep > .5) h += (texture2D(anhVan, vec2(a * .8, h * 3.2)).b - .75) * .035; // miết tay ngang bầu trời
  vec3 c = mix(vec3(.98, .68, .38), vec3(.93, .78, .52), smoothstep(0., .1, h)); c = mix(c, vec3(.6, .75, .68), smoothstep(.08, .24, h)); c = mix(c, vec3(.27, .5, .56), smoothstep(.2, .7, h)); c = mix(c, vec3(1., .74, .42), .5 * smoothstep(1.4, 0., abs(a + .9)) * smoothstep(.32, 0., h));
  if (demC > .5) { c = mix(vec3(.2, .27, .46), vec3(.1, .16, .34), smoothstep(0., .22, h)); c = mix(c, vec3(.03, .055, .15), smoothstep(.16, .75, h)); // đêm: trăng tròn nặn tay, quầng sáng, vài chục hạt sao
    vec3 tr = normalize(vec3(.86, .34, -.52)); float g = distance(d, tr), k = dep > .5 ? texture2D(anhVan, d.xy * 2.6).b : .5; c += vec3(.3, .36, .5) * exp(-g * 5.5) * .7; c = mix(c, vec3(1., .95, .78) * (.72 + .36 * k), smoothstep(.074, .068, g));
    vec2 o = vec2(a * 7., h * 11.), i = floor(o), f = fract(o) - .5; float r = fract(sin(dot(i, vec2(12.99, 78.23))) * 43758.5); c += vec3(1., .94, .8) * step(.72, r) * smoothstep(.1, .02, length(f + vec2(sin(r * 91.), cos(r * 57.)) * .3)) * (.45 + .4 * sin(gioC * (1. + r) + r * 40.)) * smoothstep(.1, .3, h) * smoothstep(.1, .3, g); }
  c *= mix(vec3(1.), vec3(.17, .19, .34), toiC); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });

  const mGan = vatLieu({ vai: .55, luc: .6 }), mSan = vatLieu({ vai: .62, luc: .5, nen: 1 });
  const dat = (geo, mat, thu, nhan) => { const m = new THREE.Mesh(geo, mat); m.castShadow = false; m.receiveShadow = !!nhan; m.frustumCulled = false; m.renderOrder = thu; m.matrixAutoUpdate = false; nhom.add(m); bo.push(geo); return m; }; bo.push(mXa, mTroi);
  // vẽ từ gần ra xa cho đỡ tô chồng; thú (thứ tự 0) vẽ trước
  dat(san(), mSan, 1, 1); dat(hinhLuoi('san_gan'), mGan, 2); const phu = dat(hinhLuoi('san_phu'), mGan, 3); dat(hinhLuoi('san_xa'), mXa, 4); dat(new THREE.SphereGeometry(110, 24, 14, 0, Math.PI * 2, 0, Math.PI * .6), mTroi, 5);
  // đêm: đom đóm bay quanh gốc đa và mép sân
  let dom = null; if (dem) { let s = 97; const R = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }, n = 34, P = new Float32Array(n * 3), X = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const a = R(); P.set(a < .62 ? [-9 + R() * 17, .5 + R() * 2.6, -4.2 - R() * 3] : [(R() < .5 ? -1 : 1) * (6.6 + R() * 2.4), .4 + R() * 1.6, -2.5 + R() * 4], i * 3); X.set([R() * 6.28, .5 + R()], i * 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('pha', new THREE.BufferAttribute(X, 2)); const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { gioC: U.gioC }, vertexShader: `attribute vec2 pha; varying float vS; uniform float gioC; void main() { float t = gioC * pha.y * .6 + pha.x; vec3 p = position + vec3(sin(t) * .7, sin(t * 1.7) * .3, cos(t * .8) * .5); vS = pow(max(0., sin(t * 2.3)), 2.); vec4 q = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q; gl_PointSize = 160. / -q.z; }`, fragmentShader: `varying float vS; void main() { float d = length(gl_PointCoord - .5) * 2., k = smoothstep(1., 0., d); gl_FragColor = vec4(vec3(.95, 1., .45) * (k * k * .55 + smoothstep(.3, .1, d)) * vS, 1.); }` });
    dom = new THREE.Points(g, m); dom.frustumCulled = false; dom.renderOrder = 6; nhom.add(dom); bo.push(g, m); }
  scene.add(nhom); let bao = 0;
  return { nhom, den: dem ? { troi: ['#8fa6e0', '#4c4a68', 1.5], nang: ['#c9d8ff', 1.9], lung: ['#8fb0ff', 1.0], phoi: 1.1 } : DEN_NGAY, vat: [[-5.7, -5.9, 2.2, 4]], // gốc đa: máy cận cảnh phải lách
    thoiTiet: { gio: [.65, .18], sucGio: .36, nang: dem ? '#c9d8ff' : '#ffeccb', mua: 0, dem, nguonNuoc: [-5.8, -4.6], kieuNuoc: 'ao' },
    capNhat(t, dt) { U.gioC.value = t; for (const s of U.song.value) if (s.w > 0) { s.z += dt; if (s.z > 1.2) s.w = 0; } },
    datChat(k) { const d = k !== 'nhe'; phu.visible = d; if (dom) dom.visible = d; U.roiC.value = d ? 1 : 0; },
    toi(k) { U.toiC.value = k < 0 ? 0 : k > 1 ? 1 : k; },
    gach(x, z, luc = 1) { const s = U.song.value[bao = 1 - bao]; s.set(x, z, 0, luc); },
    huy() { scene.remove(nhom); nhom.clear(); for (const b of bo) b.dispose(); } };
}
// ===== Sân xem trước ở mục Thú: sân đất nặn sáng ấm nhận bóng thật của thú, hình nhân rơm và đạo cụ, nhẹ gọn, không cần tải thêm file =====
function dungCanhXem(scene) {
  const bo = [], nhom = new THREE.Group(); nhom.name = 'canh_xem';
  const U = { gioC: { value: 0 }, toiC: { value: 0 }, song: { value: [0, 1].map(() => new THREE.Vector4(0, 0, 9, 0)) } };
  scene.background = new THREE.Color('#dbe8e2'); scene.fog = null;

  // bầu trời chuyển sắc ấm từ chân trời lên cao, tối mượt khi tung chiêu cuối giống trong trận
  const mTroi = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { toiC: U.toiC, anhVan: CL.anh, dep: CL.dep },
    vertexShader: 'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .99999; }',
    fragmentShader: `varying vec3 vP; uniform float toiC, dep; uniform sampler2D anhVan;
void main() { vec3 d = normalize(vP); float h = d.y; if (dep > .5) h += (texture2D(anhVan, vec2(atan(d.x, -d.z) * .7, h * 2.8)).b - .65) * .025;
  vec3 c = mix(vec3(.95, .88, .75), vec3(.78, .88, .85), smoothstep(-.02, .16, h));
  c = mix(c, vec3(.44, .7, .76), smoothstep(.14, .58, h));
  c = mix(c, vec3(.28, .54, .62), smoothstep(.52, .95, h));
  c *= mix(vec3(1.), vec3(.16, .19, .34), toiC); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
  });

  // mặt sân đất nặn hình tròn có vòng gạch sân đình, nhận bóng PCF thật và rung sóng khi dậm sân
  const taoDat = () => {
    const P = [], N = [], C = [], M = [], I = [], seg = 48;
    const vong = [[0, [242, 224, 192]], [1.8, [238, 218, 184]], [3.85, [230, 206, 171]], [4.22, [208, 168, 128]], [4.62, [215, 184, 146]], [5.4, [202, 198, 152]], [9.5, [176, 194, 154]], [22, [196, 208, 184]]];
    const dinh = (x, y, z, m, ao = 1) => { P.push(x, y, z); N.push(0, 127, 0, 0); C.push(m[0], m[1], m[2], 255); M.push(ao * 255, 24, 0, 255); return P.length / 3 - 1; };
    const tam = dinh(0, 0, 0, vong[0][1]), ds = [];
    for (let r = 1; r < vong.length; r++) {
      const [bk, m0] = vong[r], hang = [];
      for (let i = 0; i < seg; i++) {
        const a = i / seg * Math.PI * 2, s = 1 + (r <= 4 ? .025 * Math.sin(a * 12 + r * 2) : .018 * Math.cos(a * 7 + r));
        const y = r === 3 ? .012 : r === 4 ? .008 : 0;
        hang.push(dinh(Math.cos(a) * bk, y, Math.sin(a) * bk, m0.map(v => clamp(Math.round(v * s), 0, 255))));
      }
      ds.push(hang);
    }
    for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; I.push(tam, ds[0][j], ds[0][i]); }
    for (let r = 0; r < ds.length - 1; r++) for (let i = 0; i < seg; i++) { const j = (i + 1) % seg, a = ds[r][i], b = ds[r][j], c = ds[r + 1][i], d = ds[r + 1][j]; I.push(a, b, d, a, d, c); }
    const g = new THREE.BufferGeometry(), at = (k, a, z, nm) => g.setAttribute(k, new THREE.BufferAttribute(a, z, nm));
    at('position', new Float32Array(P), 3); at('normal', new Int8Array(N), 4, true); at('mauDat', new Uint8Array(C), 4, true); at('chat', new Uint8Array(M), 4, true); g.setIndex(new THREE.BufferAttribute(new Uint16Array(I), 1));
    return g;
  };
  const mDat = matDat({ vai: .55, luc: .36 }), goc = mDat.onBeforeCompile;
  mDat.onBeforeCompile = s => {
    goc(s); Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
uniform vec4 song[2];
float nhayX(vec4 s, vec2 p) { float d = length(p - s.xy), t = s.z - d * .055; if (s.w <= 0. || t < 0. || t > .36) return 0.; return sin(t / .36 * 3.1416) * s.w * smoothstep(.5, 1.8, d) * exp(-d * .32); }`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
for (int i = 0; i < 2; i++) transformed.y += nhayX(song[i], position.xz) * .12;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float toiC;')
      .replace('#include <opaque_fragment>', `float xaX = smoothstep(8., 21., length(vP0.xz)); outgoingLight = mix(outgoingLight, vec3(.84, .82, .74) * .72, xaX * .65); outgoingLight *= mix(vec3(1.), mix(vec3(.6, .62, .78), vec3(.22, .25, .4), smoothstep(3., 9., length(vP0.xz))), toiC);
#include <opaque_fragment>`);
  };
  mDat.customProgramCacheKey = () => 'canhxem';
  const gDat = taoDat(), san = new THREE.Mesh(gDat, mDat); san.receiveShadow = true; san.castShadow = false; san.frustumCulled = false; san.renderOrder = 1; san.matrixAutoUpdate = false; nhom.add(san);
  const gTroi = new THREE.SphereGeometry(85, 24, 14, 0, Math.PI * 2, 0, Math.PI * .62), troi = new THREE.Mesh(gTroi, mTroi); troi.frustumCulled = false; troi.renderOrder = 5; troi.matrixAutoUpdate = false; nhom.add(troi);
  bo.push(gDat, mDat, gTroi, mTroi); scene.add(nhom); let bao = 0;
  return {
    nhom, vat: [], den: { troi: ['#d8ebff', '#c29666', 1.38], nang: ['#ffeed0', 2.9], lung: ['#a9c8ff', .75], phoi: 1.08 },
    thoiTiet: { gio: [.35, .1], sucGio: .22, nang: '#ffeed0', mua: 0, dem: 0, nguonNuoc: [-4.4, -3.2], kieuNuoc: 'ao' },
    capNhat(t, dt) { U.gioC.value = t; for (const s of U.song.value) if (s.w > 0) { s.z += dt; if (s.z > 1.1) s.w = 0; } },
    datChat() {},
    toi(k) { U.toiC.value = k < 0 ? 0 : k > 1 ? 1 : k; },
    gach(x, z, luc = 1) { const s = U.song.value[bao = 1 - bao]; s.set(x, z, 0, luc); },
    huy() { scene.remove(nhom); nhom.clear(); for (const b of bo) b.dispose(); },
  };
}
// mỗi vùng một sân: SAN_VUNG[vùng](scene, { dem }) trả về { nhom, vat, den, capNhat(t, dt), datChat(k), toi(k), gach(x, z, luc), huy() }, xem SAN.md
const SAN_VUNG = { da: dungCanh, xem: dungCanhXem };
