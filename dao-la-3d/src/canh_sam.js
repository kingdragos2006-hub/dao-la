// ===== Sân Đỉnh Sấm Khan: mặt đá nứt trên đỉnh cao nguyên, biển mây dưới vực, mây giông có chớp xa. Lưới nướng sẵn: luoi/san_sam_*.js =====
SAN_VUNG.sam = (scene, o = {}) => {
  const D = o.dem ? 1 : 0, mau = h => new THREE.Color(h), GIONG = [[-76, 10], [-32, 11.4], [9, 10.2], [64, 10.6], [99, 11.4], [130, 10]], G = Math.PI / 180;
  // bảng màu ngày (hoàng hôn) và đêm (trăng khuất mây)
  const M = D ? { nen: '#1d1636', khoi: '#3a2c5c', tr0: '#5a3a63', tr1: '#3c2a5a', tr2: '#251d48', tr3: '#120f2c', quang: '#8d86c8', may: '#6a5f9e', may2: '#3b3068', loe: '#d8d2ff', troi: '#6d74bc', dat: '#3a3670', nang: '#b9c4f4', lui: '#6c5cb0', nangGan: [.92, .98, 1.12], bong: [.36, .36, .5], xaK: .5 }
    : { nen: '#d9785c', khoi: '#c08296', tr0: '#ffb066', tr1: '#ee7a5a', tr2: '#a8465f', tr3: '#4a2850', quang: '#ffd27a', may: '#f6bfa0', may2: '#ad7492', loe: '#ffd6cc', troi: '#c2a0c8', dat: '#94566a', nang: '#ffd3a0', lui: '#ff8a4c', nangGan: [1.28, 1.1, .92], bong: [.34, .27, .36], xaK: .62 };
  const U = { loC: CL.lo, gioC: { value: 0 }, toiC: { value: 0 }, roiC: { value: 1 }, demC: { value: D }, chopC: { value: 0 }, chopO: { value: new THREE.Vector3(0, 12, -84) }, chopI: { value: 0 }, khuyetC: { value: 0 }, song: { value: [0, 1].map(() => new THREE.Vector4(0, 0, 9, 0)) } };
  for (const k of ['khoi', 'tr0', 'tr1', 'tr2', 'tr3', 'quang', 'may', 'may2', 'loe', 'troi', 'dat', 'nang', 'lui']) U['m_' + k] = { value: mau(M[k]) };
  const nhom = new THREE.Group(); nhom.name = 'canh_sam'; const nenCu = scene.background; scene.background = mau(M.nen); scene.fog = null; const bo = [];

  // vân lớp đá: dải tối dải sáng chạy ngang, hơi lượn. Trả về (tối, sáng)
  const LOP = `
vec2 lopDa(vec3 p, float mo) { float y = p.y + sin(p.x * .31 + p.z * .23) * .16 + sin(p.x * .83 - p.z * .57) * .06; if (dep > .5) y += (texture2D(anhVan, vec2((p.x + p.z) * .05, p.y * .11)).b - .75) * .5; y *= mo;
  float a = sin(y * 4.3) + .6 * sin(y * 9.7 + 1.3), b = sin(y * 6.1 + 2.1) + .5 * sin(y * 2.3); return vec2(smoothstep(.35, .75, a), smoothstep(1.05, 1.3, b)); }`;
  // --- vật liệu đất cho cảnh gần và mặt sân ---
  const LAY = `
attribute vec4 skinIndex; attribute vec4 skinWeight; varying float vNang, vDa; uniform float gioC, roiC, demC;
float ngauC(float n) { return fract(sin(n * 91.7 + 3.1) * 4375.85); }
vec3 layC(vec3 p, out vec3 np, vec3 n) { float g = skinIndex.x, d = skinIndex.y / 60.; np = n;
  if (g < .5) return p;
  if (g < 1.5) { float f = p.x * 1.9; p.z += (sin(gioC * 1.9 + f) * .22 + sin(gioC * 3.7 + f * 2.3 + d * 4.) * .08 + .1) * d; p.x += (sin(gioC * 1.3 + f * .7) * .1 + .16) * d; p.y += d * d * .08; }
  else if (g < 2.5) { float f = floor(p.x * 2.6); p.x += sin(gioC * 1.5 + f * 1.7) * .09 * d; p.z += cos(gioC * 1.2 + f * 2.3) * .06 * d; }
  else if (g < 3.5) { float k = d * .9, f = gioC * 3.1 - d * 4.2 - p.y * .7; p.z += sin(f) * .16 * k; p.y += cos(f * .7) * .03 * k - k * k * .07; np = normalize(n + vec3(-cos(f) * .7 * k * n.z, 0., 0.)); }
  else if (g < 4.5) { float k = max(p.y + .1, 0.); p.x += (sin(gioC * 1.9 + p.x * 1.1 + p.z * .7) + .5) * .2 * k * k; }
  else if (g < 5.5) { float s = skinIndex.y, a = ngauC(s), b = ngauC(s + 17.), T = 7. + 5. * b, t = fract(gioC / T + a), q = gioC * (1.6 + a) + s; // cọng cỏ khô gió cuốn sát mặt đá
    float cx = cos(q), sx = sin(q), cy = cos(q * .7 + a * 6.), sy = sin(q * .7 + a * 6.); mat3 m = mat3(cy, 0., -sy, 0., 1., 0., sy, 0., cy) * mat3(1., 0., 0., 0., cx, sx, 0., -sx, cx); np = m * n; float to = smoothstep(0., .06, t) * smoothstep(1., .94, t) * roiC;
    p = m * p * to + vec3(-10. + t * 19., .35 + 1.1 * a + sin(q * .8) * .3 + t * .8, -5.6 + 3.4 * b + sin(q * .5) * .5); }
  else if (g > 8.5) { float s = skinIndex.y, a = ngauC(s), b = ngauC(s + 17.), c = ngauC(s + 41.), T = 6. + 5. * c, t = fract(gioC / T + a), h = b * 6.283, r = 6.6 + 3.2 * c; // đom đóm than: chỉ đêm mới bay
    float to = smoothstep(0., .2, t) * smoothstep(1., .7, t) * (.6 + .4 * sin(gioC * 2.1 + s * 2.)) * demC * roiC; p = p * to + vec3(sin(h) * r * 1.12 + sin(gioC * .5 + s) * .5, .25 + t * 2.2, .2 - cos(h) * r * .8 + cos(gioC * .4 + s * 2.) * .5); }
  return p; }`;
  const vatLieu = (o) => { const m = matDat(o), goc = m.onBeforeCompile; m.onBeforeCompile = s => {
      goc(s); Object.assign(s.uniforms, U);
      const v = o.nen ? `
attribute vec4 vien; varying float vNang, vDa; uniform vec4 song[2];
float nhayC(vec4 s, out vec2 h) { vec2 q = vien.xy - s.xy; float d = length(q); h = q / max(d, .01); float t = s.z - d * .055 - vien.z * .05; if (s.w <= 0. || t < 0. || t > .42) return 0.; float a = t < .3 ? 4. * (t / .3) * (1. - t / .3) : .9 * ((t - .3) / .12) * (1. - (t - .3) / .12); return a * s.w * smoothstep(.6, 2., d) * exp(-d * .28); }` : LAY + GIO_L;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + v).replace('#include <begin_vertex>', `#include <begin_vertex>
${o.nen ? `vNang = vien.w; vDa = vien.z > 0. ? -1. : vien.x; if (vien.z > 0.) for (int i = 0; i < 2; i++) { vec2 h; float a = nhayC(song[i], h); vec2 e = position.xz - vien.xy; transformed.y += a * (.06 + .1 * vien.z - dot(e, h) * .13 + (e.x * sin(vien.z * 40.) + e.y * cos(vien.z * 57.)) * .07); }` : `vNang = skinWeight.y; vDa = skinIndex.x < .5 && skinIndex.y > 76.5 ? 1. : 0.; vec3 npC; transformed = layC(transformed, npC, normal); float gk = skinIndex.x < .5 ? 0. : skinIndex.x < 1.5 ? skinIndex.y / 60. * .5 : skinIndex.x < 2.5 ? skinIndex.y / 60. * .3 : skinIndex.x < 3.5 ? skinIndex.y / 60. * .32 : skinIndex.x < 4.5 ? min(pow(max(position.y + .1, 0.), 2.) * .9, .6) : 0.; transformed = gioL(transformed, gk);`}`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vNang, vDa; uniform float toiC, gioC, chopC; uniform vec3 m_khoi, m_loe;`).replace('vec3 van3; float caoV;', 'vec3 van3; float caoV;' + LOP)
        .replace('diffuseColor.rgb *= sm;', `if (vDa > .5) { vec2 l = lopDa(vP0, 1.); float k = smoothstep(.9, .55, abs(normalize(vN0).y)); sm = mix(sm, sm * vec3(.62, .5, .66), l.x * .75 * k); sm = mix(sm, vec3(.74, .4, .26), l.y * .38 * k); }
${o.nen ? `if (vDa < -.5) { float r = length((vP0.xz - vec2(0., .4)) * vec2(.8, 1.)); float w = vP0.x * .55 + vP0.z * .95; if (dep > .5) w += texture2D(anhVan, vP0.xz * .045 + .2).b * 5.; float b = sin(w * 2.6) + .5 * sin(w * 6.1 + 1.); sm *= 1. - .1 * smoothstep(.2, 1.1, b); sm = mix(sm * vec3(1.05, 1.04, 1.02), sm * vec3(.86, .74, .74), smoothstep(3.6, 7.2, r)); }` : ''}
${D ? 'if (vChat.b < .1) sm = mix(sm, dot(sm, vec3(.4, .45, .15)) * vec3(.82, .92, 1.3), .24);' : ''} diffuseColor.rgb *= sm;`)
        .replace('reflectedLight.indirectDiffuse *= mix(.35, 1., ao);', o.nen ? `reflectedLight.indirectDiffuse *= mix(.42, 1., ao); { float bm = .5; if (dep > .5) bm = texture2D(anhVan, vP0.xz * .028 + vec2(gioC * .0035, gioC * .001)).b; reflectedLight.directDiffuse *= vNang * mix(vec3(.86, .84, .92), vec3(${M.nangGan.map(v => (v * .92).toFixed(3))}), smoothstep(.5, .9, bm + .1)); }`
          : `reflectedLight.indirectDiffuse *= mix(.35, 1., ao); reflectedLight.directDiffuse *= mix(vec3(${M.bong.map(v => v.toFixed(3))}), vec3(${M.nangGan.map(v => v.toFixed(3))}), vNang);`)
        .replace('#include <opaque_fragment>', `{ float r = length(vP0.xz - vec2(0., .7)); float xaC = smoothstep(9., 30., r) * .3 + smoothstep(-1.4, -5.4, vP0.y) * .75; outgoingLight = mix(outgoingLight, m_khoi, min(xaC, .85)); outgoingLight += diffuseColor.rgb * m_loe * chopC * .16; outgoingLight *= mix(vec3(1.), ${o.nen ? 'mix(vec3(.62, .6, .78), vec3(.24, .25, .42), smoothstep(3., 10., r))' : 'vec3(.2, .21, .38)'}, toiC); }
#include <opaque_fragment>`);
    }; m.customProgramCacheKey = () => 'canhsam' + (o.nen ? 1 : 0) + D; return m; };

  // --- mặt đá: những phiến nứt tự nhiên như ruộng khô, ghép chung lưới với mặt cao nguyên ---
  const san = () => {
    let s = 90017; const R = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }, rr = (a, b) => a + (b - a) * R();
    const mep = a => { const s = Math.abs(Math.sin(a)), c = Math.abs(Math.cos(a)); return Math.pow(Math.pow(s / 7.4, 3.2) + Math.pow(c / 5.35, 3.2), -1 / 3.2) + .16 * Math.sin(a * 5 + 1) + .1 * Math.sin(a * 9 + .5) + .06 * Math.sin(a * 17); }; // giống hệt mepSan trong models/san_sam.mjs
    const g0 = hinhLuoi('san_sam_nen'), P = [...g0.attributes.position.array], N = [...g0.attributes.normal.array], C = [...g0.attributes.mauDat.array], H = [...g0.attributes.chat.array], E = [], I = [], n0 = g0.attributes.position.count, sw = g0.attributes.skinWeight.array, si = g0.attributes.skinIndex.array; for (let i = 0; i < n0; i++) E.push(si[i * 4 + 1] > 76 ? 1 : 0, 0, 0, sw[i * 4 + 1] / 255);
    const MAU = [[238, 202, 168], [233, 193, 158], [243, 210, 178], [230, 188, 156], [240, 200, 162], [235, 197, 168]], hat = [], B = 1.5, KD = 1.75, cg = Math.cos(.42), sg = Math.sin(.42), doi = ([x, z]) => [(x * cg + z * sg) / KD, -x * sg + z * cg], ve = ([x, z]) => [x * KD * cg - z * sg, x * KD * sg + z * cg]; // phiến dài theo thớ đá: chia ô ở mặt phẳng bóp lại rồi kéo ra
    for (let j = -6; j <= 7; j++) for (let i = -4; i <= 4; i++) if (R() > .1) hat.push([(i + (j & 1 ? .5 : 0)) * B + rr(-.6, .6), j * B * .92 + rr(-.5, .5)]);
    const vien = []; for (let i = 0; i < 84; i++) { const a = i / 84 * Math.PI * 2, r = mep(a); vien.push(doi([Math.sin(a) * r, .7 - Math.cos(a) * r])); }
    const lac = (x, z) => [x + .1 * Math.sin(z * 2.3 + x * .7) + .06 * Math.sin(z * 5.1 + 1), z + .1 * Math.sin(x * 2.1 + z * .9 + 2) + .06 * Math.sin(x * 4.7)];
    const dinh = (x, y, z, a, b, c, m, ao, e) => { P.push(x, y, z); const l = Math.hypot(a, b, c) || 1; N.push(a / l * 127, b / l * 127, c / l * 127, 0); C.push(m[0], m[1], m[2], 255); H.push(ao * 255, 22, 0, 255); E.push(...e); return P.length / 3 - 1; };
    for (const h of hat) {
      let p = vien; for (const q of hat) { if (q === h || Math.hypot(q[0] - h[0], q[1] - h[1]) > 5) continue; const nx = q[0] - h[0], nz = q[1] - h[1], mx = (q[0] + h[0]) / 2, mz = (q[1] + h[1]) / 2, f = v => (v[0] - mx) * nx + (v[1] - mz) * nz, r = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], fa = f(a), fb = f(b); if (fa <= 0) r.push(a); if (fa * fb < 0) { const t = fa / (fa - fb); r.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } p = r; if (p.length < 3) break; }
      if (p.length < 3) continue; p = p.map(ve); let S = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; S += a[0] * b[1] - b[0] * a[1]; }); if (Math.abs(S) / 2 < .22) continue; if (S > 0) p.reverse();
      // chia cạnh đều rồi lắc tay, bo góc
      let L = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / .42)); if (d < .05) return; for (let k = 0; k < n; k++) L.push(lac(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n)); }); if (L.length < 4) continue; L = L.map((v, i) => { const a = L[(i + L.length - 1) % L.length], b = L[(i + 1) % L.length]; return [v[0] * .7 + (a[0] + b[0]) * .15, v[1] * .7 + (a[1] + b[1]) * .15]; });
      const n = L.length, cx = L.reduce((a, v) => a + v[0], 0) / n, cz = L.reduce((a, v) => a + v[1], 0) / n, m0 = MAU[(R() * MAU.length) | 0], dam = rr(.95, 1.03), m = m0.map(v => Math.min(255, v * dam)), y0 = rr(-.012, .004), tx = rr(-.006, .006), tz = rr(-.006, .006), e = [cx, cz, .15 + R() * .85, 1];
      const vong = (co, y, ny, k, ao) => L.map((v, i) => { const a = L[(i + n - 1) % n], b = L[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, ox = -dz / l, oz = dx / l, X = v[0] - ox * co, Z = v[1] - oz * co; return dinh(X, y0 + y + (X - cx) * tx + (Z - cz) * tz, Z, ox * (1 - ny), ny, oz * (1 - ny), m.map(c => c * k), ao, e); });
      const v1 = vong(.1, 0, .97, 1, 1), v2 = vong(.028, -.016, .7, .98, .92), v3 = vong(.006, -.09, .2, .72, .5), tam = dinh(cx, y0 + .004, cz, 0, 1, 0, m, 1, e);
      for (let k = 0; k < n; k++) { const l = (k + 1) % n; I.push(tam, v1[k], v1[l]); for (const [a, b] of [[v1, v2], [v2, v3]]) I.push(a[k], b[k], b[l], a[k], b[l], a[l]); }
    }
    { const a = I[0] * 3, b = I[1] * 3, c = I[2] * 3; if ((P[b + 2] - P[a + 2]) * (P[c] - P[a]) - (P[b] - P[a]) * (P[c + 2] - P[a + 2]) < 0) for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]]; }
    const q = new THREE.BufferGeometry(), at = (k, a, z, nm) => q.setAttribute(k, new THREE.BufferAttribute(a, z, nm)); at('position', new Float32Array(P), 3); at('normal', new Int8Array(N), 4, true); at('mauDat', new Uint8Array(C), 4, true); at('chat', new Uint8Array(H), 4, true); at('vien', new Float32Array(E), 4); q.setIndex(new THREE.BufferAttribute(new Uint16Array(I.concat([...g0.index.array])), 1)); return q;
  };

  // --- phần xa: biển mây, tai mèo, núi bàn, mây giông, chớp, mặt trời. Tính nắng ngay ở đỉnh ---
  const TROI = `uniform vec3 m_tr0, m_tr1, m_tr2, m_tr3, m_quang, m_loe, chopO; uniform float demC, chopC, toiC, gioC, dep; uniform sampler2D anhVan;
vec3 mauTroi(vec3 d) { float h = d.y, a = atan(d.x, -d.z); if (dep > .5) h += (texture2D(anhVan, vec2(a * .8, h * 3.2)).b - .75) * .03;
  vec3 c = mix(m_tr0, m_tr1, smoothstep(-.01, .055, h)); c = mix(c, m_tr2, smoothstep(.04, .15, h)); c = mix(c, m_tr3, smoothstep(.12, .42, h)); float g = abs(a - .7); c = mix(c, m_quang, (.75 - .35 * demC) * smoothstep(.75, 0., g) * smoothstep(.16, -.01, h));
  c += m_loe * chopC * (.3 - .08 * demC) * smoothstep(.55, 0., distance(d, normalize(chopO))); return c; }`;
  const mXa = new THREE.ShaderMaterial({ uniforms: { ...U, anhVan: CL.anh, dep: CL.dep }, vertexShader: `
attribute vec4 mauDat, skinIndex; varying vec3 vC, vP; varying vec4 vX; uniform float gioC, demC, chopC, chopI; uniform vec3 m_troi, m_dat, m_nang, m_lui, m_may, m_may2, m_quang, m_loe, chopO;
void main() { vec3 p = position, n = normalize(normal); float g = skinIndex.x, s = skinIndex.y; vec3 c = pow(mauDat.rgb, vec3(2.2)); vX = vec4(0., 0., 0., 0.);
  vec3 S = normalize(vec3(.64, .13, -.76)); float r = length(p.xz);
  if (g > 5.5 && g < 6.5) { p.x += sin(gioC * .045 + s * 2.) * 1.6; p.y += sin(gioC * .13 + s * 1.7 + p.x * .04) * .18; }
  else if (g > 6.5 && g < 7.5) { float k = abs(s - chopI) < .5 ? smoothstep(.12, .75, chopC) : 0.; p -= n * .19 * (1. - k); if (k < .01) p = vec3(0., -300., 0.); }
  else if (g > 7.5 && g < 8.5) { float f1 = p.x * .23 + gioC * .13, f2 = p.z * .29 - gioC * .1 + p.x * .12, f3 = p.x * .5 - p.z * .43 + gioC * .17, am = mix(.32, .62, smoothstep(9., 30., r)); p.y += (sin(f1) + sin(f2) + .45 * sin(f3)) * am; n = normalize(vec3(-(cos(f1) * .23 + cos(f2) * .12 + .225 * cos(f3)) * am, 1., -(cos(f2) * .29 - .19 * cos(f3)) * am) * vec3(2.6, 1., 2.6)); }
  else if (g > 8.5 && g < 9.5) { float q = gioC * .06 + s * 1.9; p.y += sin(gioC * .21 + s * 2.4) * .16; p.x += sin(q) * .9; p.z += cos(q * .8) * .6; }
  else if (g > 9.5) { p = demC > .5 ? vec3(p.x * 5.2, p.y * 5.2, 0.) : p * 9.5; float a = demC > .5 ? 1. : .7; vec3 e = vec3(cos(a), 0., sin(a)); p = e * p.x + vec3(0., p.y, 0.) + vec3(sin(a) * 98., demC > .5 ? 8.4 : 3.4, -cos(a) * 98.); }
  if (demC > .5) c = mix(c, dot(c, vec3(.4, .45, .15)) * vec3(.8, .92, 1.35), .3);
  float l = max((dot(n, normalize(vec3(-4.5, 8., 6.))) + .25) / 1.25, 0.), b = max(dot(n, S), 0.), hs = smoothstep(.2, 1., dot(normalize(vec3(p.x, 0., p.z)), normalize(vec3(S.x, 0., S.z)))); vec3 as = mix(m_dat, m_troi, n.y * .5 + .5) * .8 + m_nang * l * .95 + m_lui * b * .8;
  if (g > 7.5 && g < 9.5) { float na = 2.6 * smoothstep(20., 108., r); vC = vec3(clamp(g > 8.5 ? .3 + smoothstep(-5.2, -3.7 + na * .6, p.y - na) * .42 + l * .3 : .24 + l * .34 + (p.y + 5. - na) * .24, 0., 1.), hs * smoothstep(12., 80., r) * .55, g > 8.5 ? .45 : 1.); vX = vec4(1., 0., 0., 0.); }
  else if (g > 9.5) { vC = demC > .5 ? vec3(.93, .87, .72) : vec3(1.25, .86, .42); vX = vec4(3., 0., 0., 0.); }
  else if (g > 6.5) { vC = m_loe * 1.25; vX = vec4(3., 0., 0., 0.); }
  else if (g > 5.5) { float f = chopC * smoothstep(17., 2., distance(p, chopO)); vC = c * (as * 1.05 + m_lui * hs * .3) + m_loe * f * (.34 + .3 * max(-n.y, 0.)); vX = vec4(2., 0., 0., 0.); }
  else { vC = c * (as + m_loe * chopC * .25 * smoothstep(60., 10., distance(p, chopO))); vX = vec4(0., smoothstep(12., 78., r), s > 76.5 ? smoothstep(.85, .5, abs(n.y)) : 0., smoothstep(-3.1, -5.1, p.y - 2.6 * smoothstep(20., 108., r))); }
  vP = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); gl_Position.z = min(gl_Position.z, gl_Position.w * .9999); }`, fragmentShader: `
varying vec3 vC, vP; varying vec4 vX; uniform vec3 m_khoi, m_may, m_may2; ${TROI}${LOP}
uniform float khuyetC; void main() { vec3 c = vC; float t = .75; if (khuyetC > .5 && demC > .5 && vX.x > 2.5 && abs(length(vP.xz) - 98.) < .8 && length(vec2(dot(vP.xz - vec2(.8415, -.5403) * 98., vec2(.5403, .8415)) + 2.1, vP.y - 10.)) < 4.9) discard; if (vX.x > .5 && vX.x < 1.5) { float k = vC.r; if (dep > .5) { vec3 q = texture2D(anhVan, vP.xz * .0125 + vec2(gioC * .001, vP.y * .02)).rgb, w = texture2D(anhVan, vP.xz * .034 + vec2(gioC * -.0012, .3)).rgb; k += ((q.b - .72) * 1.3 + (q.r - q.g) * .22 + (w.b - .72) * .3 + (w.r - w.g) * .1) * vC.b; }
    c = mix(m_may2, m_may, smoothstep(.05, .95, k)); c = mix(c, m_quang, vC.g); c += m_loe * chopC * .12; }
  else if (dep > .5) { vec3 q = texture2D(anhVan, (vP.xy + vP.zz * vec2(.8, .1)) * .05).rgb; t = q.b; if (vX.x < 2.5) c *= .84 + .3 * t + (q.r - q.g) * .2; }
  if (vX.z > 0.) { vec2 l = lopDa(vP, .55); c = mix(c, c * vec3(.62, .5, .66), l.x * .7 * vX.z); c = mix(c, vec3(.74, .4, .26) * dot(vC, vec3(1.3)), l.y * .35 * vX.z); }
  if (vX.x < .5) { c = mix(c, m_khoi, vX.y * ${M.xaK.toFixed(2)}); c = mix(c, m_may * .82, vX.w * .8); }
  c *= mix(vec3(1.), vec3(.2, .22, .38), toiC); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
  // biển mây (tấm lượn, nhóm 8) và cục mây nổi (nhóm 9), ghép vào lưới phần xa cho cùng một lượt vẽ
  const xa = () => {
    let s = 5511; const R = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }, rr = (a, b) => a + (b - a) * R(), g0 = hinhLuoi('san_sam_xa'), P = [], N = [], K = [], I = [], n0 = g0.attributes.position.count, dang = (r) => { const t = Math.min(1, Math.max(0, (r - 20) / 88)); return 2.6 * t * t * (3 - 2 * t); };
    const luoi = (nu, nv, f, g, id) => { const b = P.length / 3; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const [p, n] = f(i / nu, j / nv, i, j); P.push(...p); N.push(n[0] * 127, n[1] * 127, n[2] * 127, 0); K.push(g, id, 0, 0); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = n0 + b + j * (nu + 1) + i; I.push(a, a + 1, a + nu + 2, a, a + nu + 2, a + nu + 1); } };
    const RI = [6.5, 9, 11.5, 14.5, 18, 23, 30, 40, 56, 78, 108]; luoi(56, RI.length - 1, (u, v, i, j) => { const a = (u * 2 - 1) * Math.PI, r = RI[j]; return [[Math.sin(a) * r, -5 + dang(r), -Math.cos(a) * r], [0, 1, 0]]; }, 8, 0);
    let id = 0; for (const [az, d, q] of [[56, 13.4, 1.0], [68, 14.4, 1.2], [78, 12.4, 1.0], [90, 13.4, 1.15], [101, 15.4, 1.35], [113, 14.4, 1.1], [124, 16.8, 1.2], [42, 14.4, 1.15], [30, 15.6, 1.2], [14, 13.6, 1.1], [64, 18.6, 1.5], [82, 18, 1.4], [96, 20, 1.6], [24, 20, 1.6], [48, 21, 1.7], [74, 24, 1.9], [90, 27, 2], [112, 23, 1.8], [2, 21, 1.6], [138, 21, 1.6], [-14, 22, 1.7], [-28, 24, 1.9], [-70, 20.5, 1.6], [-84, 23, 1.8], [-112, 23, 1.7], [58, 34, 2.8], [36, 36, 2.9], [14, 38, 3], [80, 37, 3], [100, 36, 2.9], [-46, 36, 3], [-80, 38, 3], [128, 34, 2.8], [44, 50, 4], [70, 52, 4], [92, 54, 4], [-8, 52, 4], [-62, 54, 4], [112, 52, 4], [22, 62, 5], [58, 68, 5.2]]) {
      const a = az * G, x = Math.sin(a) * d, z = -Math.cos(a) * d, tx = Math.cos(a), tz = Math.sin(a), y = -5.25 + dang(d); for (const [u, h, r] of d > 30 ? [[-.5, 0, 1], [.8, -.1, .8]] : [[0, 0, 1], [-1.0, -.1, .7], [1.05, -.12, .78], [.35, .1, .62]]) { const f = u === .35 ? .75 : 0, cx = x + tx * u * q * 1.2 - Math.sin(a) * f * q, cz = z + tz * u * q * 1.2 + Math.cos(a) * f * q, R1 = q * r * rr(1.1, 1.3), R2 = q * r * rr(.72, .9), hu = Math.atan2(-z, -x); luoi(d > 30 ? 7 : 8, d > 30 ? 3 : 4, (e, v) => { const b = hu + 1.95 - e * 3.9, w = v * Math.PI / 2 * .999, n = [Math.cos(b) * Math.cos(w), Math.sin(w), Math.sin(b) * Math.cos(w)]; return [[cx + n[0] * R1, y + h * q + n[1] * R2, cz + n[2] * R1], n]; }, 9, id); } id++; }
    const n1 = P.length / 3, n = n0 + n1, ghep = (k, T, sz, them, nm) => { const q = new T(n * sz); q.set(g0.attributes[k].array); q.set(them, n0 * sz); return new THREE.BufferAttribute(q, sz, nm); }, q = new THREE.BufferGeometry(); q.setAttribute('position', ghep('position', Float32Array, 3, P)); q.setAttribute('normal', ghep('normal', Int8Array, 4, N, true)); q.setAttribute('mauDat', ghep('mauDat', Uint8Array, 4, [], true)); q.setAttribute('skinIndex', ghep('skinIndex', Uint8Array, 4, K)); q.setIndex(new THREE.BufferAttribute(new Uint16Array([...g0.index.array, ...I]), 1)); return q;
  };
  const mTroi = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...U, anhVan: CL.anh, dep: CL.dep }, vertexShader: `varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .99999; }`, fragmentShader: `
varying vec3 vP; ${TROI}
void main() { vec3 d = normalize(vP), c = mauTroi(d); if (demC > .5) { vec2 q = vec2(atan(d.x, -d.z) * 34., d.y * 38.), i = floor(q); float r = fract(sin(dot(i, vec2(12.99, 78.23))) * 43758.5), k = fract(r * 57.3); vec2 e = fract(q) - .5 - (vec2(k, fract(r * 91.7)) - .5) * .6; c += vec3(1., .92, .75) * step(.62, r) * smoothstep(.09, .03, length(e)) * (.35 + .5 * k) * smoothstep(.0, .1, d.y); }
  c *= mix(vec3(1.), vec3(.18, .19, .34), toiC); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });

  const mGan = vatLieu({ vai: .55, luc: .6 }), mSan = vatLieu({ vai: .5, luc: .42, nen: 1 }); bo.push(mGan, mSan, mXa, mTroi);
  const dat = (geo, mat, thu, nhan) => { const m = new THREE.Mesh(geo, mat); m.castShadow = false; m.receiveShadow = !!nhan; m.frustumCulled = false; m.renderOrder = thu; m.matrixAutoUpdate = false; nhom.add(m); bo.push(geo); return m; };
  dat(san(), mSan, 1, 1); dat(hinhLuoi('san_sam_gan'), mGan, 2); const phu = dat(hinhLuoi('san_sam_phu'), mGan, 3); dat(xa(), mXa, 4); dat(new THREE.SphereGeometry(112, 28, 16, 0, Math.PI * 2, 0, Math.PI * .6), mTroi, 5);
  scene.add(nhom);

  // chớp xa: mỗi lần một đám mây sáng lên êm rồi tắt dần, cách nhau 6 tới 11 giây, không nháy dồn
  let bao = 0, hen = null, tu = -9, nhe = 0; const ngau = n => { const v = Math.sin(n * 57.3 + 1.7) * 4375.5; return v - Math.floor(v); }; let lan = 0;
  const chopDo = x => x < 0 || x > 1.9 ? 0 : x < .16 ? x / .16 : Math.exp(-(x - .16) * 2.6) * Math.min(1, (1.9 - x) / .5) * (1 + .22 * Math.sin((x - .16) * 9) * Math.exp(-(x - .16) * 2));
  return { nhom, vat: [[.2, -6.7, 1.1, 4.6], [-1.6, -6.4, 1, 4.4], [5.7, -6.6, .5, 4.3], [-3.9, -5.95, .9, 1.7], [-4.6, -10, 2.8, 3.2], [-8.4, -10, 3.4, 5.6], [-12.6, -10.2, 3.4, 5], [-17, -8.8, 3.4, 3.4]],
    khuyet(v) { U.khuyetC.value = v; },
    thoiTiet: { gio: [1.3, .34], sucGio: .88, nang: D ? '#c6cfff' : '#ffe2bd', mua: .45, dem: D, nguonNuoc: [-4.6, -5.2], kieuNuoc: 'mua' },
    den: D ? { troi: ['#a4aaf0', '#565290', 1.4], nang: ['#c6cfff', 1.9], lung: ['#8f7cf0', 1.1], phoi: 1.1 } : { troi: ['#efd6ee', '#a87568', 1.6], nang: ['#ffe2bd', 2.45], lung: ['#ff9a5e', 1.3], phoi: 1.04 },
    capNhat(t, dt) { U.gioC.value = t; for (const s of U.song.value) if (s.w > 0) { s.z += dt; if (s.z > 1.2) s.w = 0; }
      if (calm()) { U.chopC.value = 0; return; } if (hen == null) hen = t + 3; if (t > hen || t < tu) { tu = t; lan++; let i = Math.floor(ngau(lan) * GIONG.length); if (i === U.chopI.value) i = (i + 1) % GIONG.length; const [a, y] = GIONG[i]; U.chopI.value = i; U.chopO.value.set(Math.sin(a * G) * 82, y - 1.5, -Math.cos(a * G) * 82); hen = t + 6 + 5 * ngau(lan + 40); } U.chopC.value = Math.max(0, Math.min(1, chopDo(t - tu))) * (nhe ? .7 : 1); },
    datChat(k) { const d = k !== 'nhe'; nhe = !d; phu.visible = d; U.roiC.value = d ? 1 : 0; },
    toi(k) { U.toiC.value = k < 0 ? 0 : k > 1 ? 1 : k; },
    gach(x, z, luc = 1) { const s = U.song.value[bao = 1 - bao]; s.set(x, z, 0, luc); },
    huy() { scene.remove(nhom); if (scene.background && nenCu) scene.background = nenCu; for (const b of bo) b.dispose(); bo.length = 0; nhom.clear(); } };
};
