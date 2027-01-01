// ===== Sân Vịnh Nồm: bè gỗ làng chài giữa vịnh đá, trời nồm ẩm. Lưới nướng sẵn: luoi/san_nom_gan.js, san_nom_phu.js, san_nom_xa.js; ván sàn, mặt nước và vòm trời dựng ngay lúc mở =====
SAN_VUNG.nom = (scene, o = {}) => {
  const dem = o.dem ? 1 : 0, nhom = new THREE.Group(), bo = []; nhom.name = 'canh_nom'; const nenCu = scene.background, khoiCu = scene.fog;
  scene.background = new THREE.Color(dem ? '#3d4668' : '#e9e2c2'); scene.fog = null;
  const gan0 = LUOI.san_nom_gan.diem, NEO = gan0.neo, DEN = gan0.den, PHAN = gan0.phan, BAN = gan0.ban; // NEO: vật nổi [x, z, pha, độ dập dềnh]; DEN: đèn chài [x, y, z]; PHAN: bóng đổ trên nước [x, y, z, bán kính, r, g, b]; BAN: bản đồ mặt nước quanh bè
  const lt = s => { const c = new THREE.Color(s); return `vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)})`; }, cap = (a, b) => `mix(${lt(a)}, ${lt(b)}, demC)`, NN = NEO.length, ND = DEN.length, NP = PHAN.length;
  const b3 = new Uint8Array(b64(BAN.v)), b4 = new Uint8Array(BAN.n * BAN.n * 4).fill(255); for (let i = 0; i < BAN.n * BAN.n; i++) for (let j = 0; j < 2; j++) b4[i * 4 + j] = b3[i * 2 + j]; const anhBan = new THREE.DataTexture(b4, BAN.n, BAN.n, THREE.RGBAFormat); anhBan.magFilter = anhBan.minFilter = THREE.LinearFilter; anhBan.needsUpdate = true;
  const U = { loC: CL.lo, gioC: { value: 0 }, toiC: { value: 0 }, demC: { value: dem }, song: { value: [0, 1].map(() => new THREE.Vector4(0, 0, 9, 0)) }, neo: { value: NEO.map(a => new THREE.Vector4(...a)) }, denC: { value: DEN.map(a => new THREE.Vector3(...a)) }, phanC: { value: PHAN.map(a => new THREE.Vector4(...a.slice(0, 4))) }, phanM: { value: PHAN.map(a => new THREE.Color(`rgb(${a.slice(4).join()})`)) }, banDo: { value: anhBan }, nheC: { value: 0 } };

  // trời: dùng chung cho vòm trời, chân trời trên nước và khói xa của đảo, nên mọi chỗ giáp nhau đều liền màu
  const TROI = `
uniform float demC;
vec3 troiC(vec3 d) { float h = max(d.y, 0.), a = atan(d.x, -d.z);
  vec3 c = mix(${cap('#f2e8c8', '#59608a')}, ${cap('#d6e2c6', '#3a4a76')}, smoothstep(0., .1, h)); c = mix(c, ${cap('#97cdbf', '#1f2f5c')}, smoothstep(.06, .3, h)); c = mix(c, ${cap('#3f97a0', '#0c1740')}, smoothstep(.22, .8, h));
  float n = smoothstep(1.7, 0., abs(a + 1.15)) * smoothstep(.75, .05, h); return mix(c, ${lt('#fff3cf')}, n * .55 * (1. - demC)); }`;
  // nước lên xuống: ai nổi trên nước cũng theo hàm này
  const NOI = `
vec3 noiC(vec3 p, vec4 q) { float a = sin(gioC * .9 + q.z), b = cos(gioC * .7 + q.z * 1.7); vec3 r = p - vec3(q.x, -.5, q.y); p.y += (a * .05 + r.x * b * .022 + r.z * a * .018) * q.w; p.x -= r.y * b * .022 * q.w; p.z -= r.y * a * .018 * q.w; return p; }`;
  // nhóm đung đưa: 3 vật nổi (khớp2 là số thứ tự trong NEO), 4 cây mềm, 6 buồm, 7 lưới, 8 lá sen nằm nước, 5 cò bay
  const LAY = `
attribute vec4 skinIndex; attribute vec4 skinWeight; varying float vNang; uniform float gioC; uniform vec4 neo[${NN}];${NOI}
vec3 layC(vec3 p, out vec3 np, vec3 n) { float g = skinIndex.x; np = n;
  if (g < .5) return p; int s = int(skinIndex.y + .5);
  if (g > 2.5 && g < 3.5) return noiC(p, neo[s]);
  if (g < 4.5) { float k = max(p.y + .5, 0.); p.x += sin(gioC * 1.3 + p.x * 1.1 + p.z) * .07 * k * k; p.z += cos(gioC * 1.1 + p.x + p.z * .8) * .045 * k * k; p.y += sin(gioC * .9 + p.x * .6 + p.z * .5) * .025; return p; }
  if (g < 5.5) { float s5 = skinIndex.y, t = gioC * (.11 + s5 * .013) + s5 * 2.1; vec3 q = p; float dap = sin(gioC * (4.4 + s5 * .5) + s5 * 2.) * smoothstep(.0, .3, sin(gioC * .5 + s5) + .6); q.y += abs(q.x) * abs(q.x) * dap * .9 - abs(q.x) * .1 * dap; float c = cos(t), v = sin(t); vec2 e = vec2(q.x, q.z); q.xz = vec2(e.x * c - e.y * v, e.x * v + e.y * c); np = vec3(n.x * c - n.z * v, n.y, n.x * v + n.z * c); float R = 8.5 + s5 * 1.6; return q + vec3(R * c + 1.5, 5. + s5 * .7 + sin(gioC * .4 + s5 * 3.) * .4, R * v * .5 - 14. - s5); }
  if (g < 6.5) { vec4 q = neo[s]; float k = max(p.y - .4, 0.); p += vec3(-.35, 0., .94) * (sin(gioC * 1.5 + p.y * 1.4 + p.x * .9) * .035 + sin(gioC * 3.7 + p.y * 3. + p.x * 2.3) * .009) * min(k, 2.); return noiC(p, q); }
  if (g < 7.5) { float k = sin(clamp((2.3 - p.y) / 2.3, 0., 1.) * 3.14); p.z += (sin(gioC * 1.2 + p.x * 1.3 + p.y) * .07 + sin(gioC * 2.6 + p.x * 3.1) * .02) * k; return p; }
  p.y += sin(gioC * .9 + p.x * .6 + p.z * .5) * .022; return p; }`;
  const DENC = `
uniform vec3 denC[${ND}];
vec3 denCC(vec3 p) { vec3 c = vec3(0.); for (int i = 0; i < ${ND}; i++) { vec3 q = denC[i] - p; float l = dot(q, q); c += vec3(1., .52, .2) * 1.5 / (1. + l * 1.5) * smoothstep(20., 4., l); } return c * demC; }`;
  const vatLieu = (q) => { const m = matDat({ rung: 0, ...q }), goc = m.onBeforeCompile; bo.push(m); m.onBeforeCompile = s => {
      goc(s); Object.assign(s.uniforms, U);
      const v = q.nen ? `
attribute vec4 vien; varying float vNang; uniform vec4 song[2]; varying vec4 vVien;
float nhayC(vec4 s, out float h) { float dx = abs(vien.x - s.x), dz = position.z - s.y, d = sqrt(dx * dx * 1.6 + dz * dz * .35); h = 0.; float t = s.z - d * .05 - vien.z * .03; if (s.w <= 0. || t < 0. || t > .5) return 0.; float a = t < .3 ? 4. * (t / .3) * (1. - t / .3) : -1.4 * ((t - .3) / .2) * (1. - (t - .3) / .2); h = a * s.w * exp(-d * .5); return h; }` : LAY + GIO_L;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + v).replace('#include <begin_vertex>', `#include <begin_vertex>
${q.nen ? `vNang = vien.w; vVien = vien; if (vien.z > 0.) for (int i = 0; i < 2; i++) { float h; nhayC(song[i], h); transformed.y += h * (.1 + .1 * vien.z) * smoothstep(5.2, 4.2, abs(position.z)); transformed.y += h * (position.x - vien.x) * (vien.z - .5) * .4; }` : `vNang = skinWeight.y; vec3 npC; transformed = layC(transformed, npC, normal); float gk = skinIndex.x > 3.5 && skinIndex.x < 4.5 ? min(pow(max(position.y + .5, 0.), 2.) * .28, .8) : skinIndex.x > 5.5 && skinIndex.x < 6.5 ? min(max(position.y - .4, 0.), 2.) * .12 : skinIndex.x > 6.5 && skinIndex.x < 7.5 ? sin(clamp((2.3 - position.y) / 2.3, 0., 1.) * 3.14) * .42 : 0.; transformed = gioL(transformed, gk);`}`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vNang; uniform float toiC, gioC;${q.nen ? ' varying vec4 vVien;' : ''}${TROI}${DENC}`)
        .replace('sm * vChat.b * 1.15', 'sm * vChat.b * mix(.12, 3.4, demC)')
        .replace('reflectedLight.indirectDiffuse *= mix(.35, 1., ao);', q.nen ? `{ // thớ gỗ và vết đinh ấn xuống đất
 float x = vP0.x - vVien.x, th = sin(x * 34. + sin(vP0.z * 1.3 + vVien.z * 40.) * 1.6 + vVien.z * 60.) * .5 + .5, dz = min(min(abs(vP0.z + 3.9), abs(vP0.z - 4.5)), abs(vP0.z - .3)), di = smoothstep(.05, .028, length(vec2(abs(x) - .15, dz))) * step(.5, vN0.y) * step(.01, vVien.z); float k = (1. - .075 * smoothstep(.72, 1., th)) * (1. - .42 * di); reflectedLight.indirectDiffuse *= mix(.4, 1., ao) * k; reflectedLight.directDiffuse *= k * mix(vec3(.3), mix(vec3(1.12, 1.05, .93), vec3(1.), demC), vNang); reflectedLight.indirectDiffuse += sm * denCC(vP0) * .85; }`
          : `reflectedLight.indirectDiffuse *= mix(.35, 1., ao); reflectedLight.directDiffuse *= mix(vec3(.22), mix(vec3(1.2, 1.1, .92), vec3(1.05), demC), vNang); reflectedLight.indirectDiffuse += sm * denCC(vP0) * ao * .8;`)
        .replace('#include <opaque_fragment>', q.nen ? `outgoingLight *= mix(vec3(1.), mix(vec3(.62, .64, .78), vec3(.24, .28, .42), smoothstep(3., 10., length(vP0.xz))), toiC);
#include <opaque_fragment>` : `float rC = length(vP0.xz); outgoingLight = mix(outgoingLight, troiC(vec3(vP0.x / rC, .02, vP0.z / rC)) * .92, smoothstep(9., 42., rC) * .5); outgoingLight *= mix(vec3(1.), vec3(.2, .24, .38), toiC);
#include <opaque_fragment>`);
    }; m.customProgramCacheKey = () => 'nom' + (q.nen ? 1 : 0); return m; };

  // --- sàn bè: từng tấm ván sáng màu, dài ngắn khác nhau, đầu ván so le ---
  const san = () => {
    let s = 90210; const R = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }, rr = (a, b) => a + (b - a) * R(), P = [], N = [], C = [], M = [], E = [], I = [];
    const MAU = [[226, 207, 178], [218, 197, 166], [232, 216, 190], [212, 190, 160], [223, 203, 176], [229, 210, 180], [216, 196, 170]], CU = [186, 176, 160];
    const dinh = (x, y, z, a, b, c, m, ao, e) => { P.push(x, y, z); const l = Math.hypot(a, b, c) || 1; N.push(a / l * 127, b / l * 127, c / l * 127, 0); C.push(m[0], m[1], m[2], 255); M.push(ao * 255, 34, 0, 255); E.push(...e); return P.length / 3 - 1; };
    const van = (cx, w, z0, z1, day) => { const L = z1 - z0, n = day || Math.max(2, Math.round(L / .8)), q = R(), bien = Math.max(Math.abs(cx) / 6.4, 0), ro = q < .12 ? .42 : R() * .16, dam = .94 + R() * .09, m = MAU[(R() * MAU.length) | 0].map((v, k) => (v + (CU[k] - v) * (ro + (bien > .8 ? .16 : 0))) * dam), y0 = rr(-.012, .004), ng = rr(-.012, .012), e = [cx, (z0 + z1) / 2, .12 + R() * .88, 1], cong = rr(-.012, .012), so = rr(0, 9);
      const hang = []; for (let j = 0; j <= n + 2; j++) { const dau = j === 0 || j === n + 2, sat = j === 1 || j === n + 1, t = dau ? (j ? 1 : 0) : sat ? (j > 1 ? 1 - .06 / L : .06 / L) : (j - 1) / n, z = z0 + L * t, W = w - (dau ? .05 : sat ? .012 : 0) + Math.sin(z * 1.7 + so) * .008, dy = y0 + cong * Math.sin(t * Math.PI) - (dau ? .035 : 0), nz = dau ? (j ? .8 : -.8) : sat ? (j > 1 ? .22 : -.22) : 0, id = [];
        for (const [k, y, nx, ny, ao] of [[-1, -.15, -1, .05, .3], [-1, -.034, -.72, .7, .84], [-.86, 0, -.14, 1, 1], [.86, 0, .14, 1, 1], [1, -.034, .72, .7, .84], [1, -.15, 1, .05, .3]]) id.push(dinh(cx + W * k, dy + y + ng * k, z, nx, ny, nz, y < -.1 ? m.map(c => c * .62) : m, dau ? ao * .85 : ao, e)); hang.push(id); }
      for (let j = 0; j < hang.length - 1; j++) for (let i = 0; i < 5; i++) { const a = hang[j], b = hang[j + 1]; I.push(a[i], b[i], b[i + 1], a[i], b[i + 1], a[i + 1]); }
      for (const [r, d] of [[hang[0], 1], [hang[hang.length - 1], 0]]) { const g = r.map(i => dinh(P[i * 3], P[i * 3 + 1], P[i * 3 + 2], 0, .1, d ? -1 : 1, m.map(c => c * .78), .6, e)); for (let i = 1; i < 5; i++) d ? I.push(g[0], g[i], g[i + 1]) : I.push(g[0], g[i + 1], g[i]); } };
    const X0 = -6.45, X1 = 6.45; let x = X0, i = 0; while (x < X1 - .1) { let w = rr(.54, .72); if (X1 - x - w < .4) w = X1 - x; const cx = x + w / 2, a = -4.32 + rr(-.16, .12), b = 4.92 + rr(-.14, .16), g = [[.3], [-1.6, 2.4], [-.6], [1.5], [-2.2, 1.2]][i++ % 5].map(v => v + rr(-.12, .12)); let z = a; for (const c of [...g, b]) { van(cx, w / 2 - .009, z + .008, c - .008); z = c; } x += w; }
    // nền tối dưới khe ván
    { const e = [0, 0, 0, .2], q = [[-6.4, -4.2], [6.4, -4.2], [6.4, 4.8], [-6.4, 4.8]].map(([a, b]) => dinh(a, -.145, b, 0, 1, 0, [112, 88, 74], .5, e)); I.push(q[0], q[2], q[1], q[0], q[3], q[2]); }
    const q = new THREE.BufferGeometry(), at = (k, a, z, nm) => q.setAttribute(k, new THREE.BufferAttribute(a, z, nm)); at('position', new Float32Array(P), 3); at('normal', new Int8Array(N), 4, true); at('mauDat', new Uint8Array(C), 4, true); at('chat', new Uint8Array(M), 4, true); at('vien', new Float32Array(E), 4); q.setIndex(new THREE.BufferAttribute(new Uint16Array(I), 1)); return q;
  };

  // --- mặt nước tới tận chân trời, vòm trời chung một lưới. skin x > .5 là trời ---
  const nuocTroi = () => { const P = [], T = [], I = []; const RR = [0, 5, 9, 13, 18, 25, 36, 55, 85, 130], n = 40; RR.forEach((r, j) => { for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; P.push(Math.cos(a) * r, -.5, Math.sin(a) * r); T.push(0); } if (j) for (let i = 0; i < n; i++) { const a = (j - 1) * (n + 1) + i, b = a + n + 1; I.push(a, a + 1, b + 1, a, b + 1, b); } });
    const b0 = P.length / 3, m = 10; for (let j = 0; j <= m; j++) { const h = -.08 + (Math.PI / 2 + .08) * (j / m); for (let i = 0; i <= 28; i++) { const a = i / 28 * Math.PI * 2; P.push(Math.cos(a) * Math.cos(h) * 120, Math.sin(h) * 120, Math.sin(a) * Math.cos(h) * 120); T.push(1); } if (j) for (let i = 0; i < 28; i++) { const a = b0 + (j - 1) * 29 + i, b = a + 29; I.push(a, a + 1, b + 1, a, b + 1, b); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('laTroi', new THREE.Float32BufferAttribute(T, 1)); g.setIndex(I); return g; };
  const mNuoc = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, anhVan: CL.anh, dep: CL.dep }, vertexShader: `
attribute float laTroi; varying vec3 vP; varying float vT;
void main() { vP = position; vT = laTroi; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); if (laTroi > .5) gl_Position.z = gl_Position.w * .99999; }`, fragmentShader: `
varying vec3 vP; varying float vT; uniform float gioC, toiC, dep, nheC; uniform sampler2D anhVan, banDo; uniform vec4 phanC[${NP}]; uniform vec3 phanM[${NP}]; uniform vec3 denC[${ND}];${TROI}${GIO_N}
float bamC(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
const float MA = .72, MH = .2; // chỗ trăng treo: góc quanh, độ cao
void main() { vec3 d = normalize(vP - cameraPosition), c; float R = length(vP - cameraPosition);
  if (vT > .5) { d = normalize(vP); float a = atan(d.x, -d.z), h = d.y; float v = dep > .5 ? texture2D(anhVan, vec2(a * .55, h * 2.6)).b - .44 : 0.; c = troiC(normalize(vec3(d.x, d.y + v * .12, d.z)));
    if (dep > .5) { float m = texture2D(anhVan, vec2(a * .32 + gioC * .0011, h * 1.5 + .2)).b; c = mix(c, ${cap('#fdf6dc', '#6d77a4')}, smoothstep(.46, .62, m) * smoothstep(.02, .1, h) * smoothstep(.55, .2, h) * mix(.42, .22, demC)); }
    if (demC > .5) { vec2 q = vec2(a * 15., h * 17.), i = floor(q), f = fract(q) - .5; float k = bamC(i); vec2 g = (vec2(bamC(i + 3.1), bamC(i + 7.7)) - .5) * .7; c += vec3(1., .95, .8) * smoothstep(.09, .02, length(f - g)) * step(.62, k) * smoothstep(.06, .3, h) * (.5 + .4 * sin(gioC * (1. + k * 2.) + k * 40.));
      vec2 e = vec2(a - MA, h - MH) * vec2(.98, 1.); float l = length(e); c += vec3(.95, .85, .55) * (.16 * smoothstep(.3, .06, l) + .1 * smoothstep(.13, .12, l)); float hc = smoothstep(.022, .016, length(e - vec2(.028, -.014))) + smoothstep(.016, .011, length(e + vec2(.026, -.03))) + smoothstep(.012, .008, length(e + vec2(.005, .037))); c = mix(c, vec3(1.25, 1.08, .66) * (1. - .22 * hc) * (.92 + v * .8), smoothstep(.082, .078, l)); }
  } else { vec2 p = vP.xz; vec2 uv = (p - vec2(${BAN.x.toFixed(2)}, ${BAN.z.toFixed(2)})) / ${(BAN.nua * 2).toFixed(2)} + .5; vec4 bd = texture2D(banDo, clamp(uv, 0., 1.)); float bo = bd.r * 4., t = gioC;
    vec3 a = vec3(.5, .5, .44), b = a; if (dep > .5) { a = texture2D(anhVan, p * .045 + vec2(t * .0035, t * .002)).rgb; b = texture2D(anhVan, p.yx * .16 + vec2(-t * .009, t * .006)).rgb; }
    float na = (a.b - .44) * 4., nb = (b.b - .44) * 4.; vec2 W = vec2(.74, -.67); float gan = smoothstep(70., 14., R);
    c = mix(${cap('#2f8b8d', '#0f2c55')}, ${cap('#58b0a4', '#1c4877')}, clamp(.5 + na * .34 + nb * .1, 0., 1.)); c = mix(c, ${cap('#93d2bd', '#2f6a92')}, .55 * exp(-bo * .8) + .08);
    c *= 1. + ((a.r + a.g - 1.) * .34 + (b.r + b.g - 1.) * .34) * gan; // vết miết tay
    // sóng: từng con đất vê dẹt nằm trên mặt nước, đứt đoạn, trôi chậm
    float w1 = dot(p, W), w2 = dot(p, vec2(W.y, -W.x)), f = w1 * .55 + sin(w2 * .4 + t * .12) * .2 + na * .1 - t * .05, id = floor(f), u = fract(f) - .5, sg = smoothstep(.66, .9, sin(w2 * (.5 + .2 * bamC(vec2(id, 1.))) + bamC(vec2(id, 2.)) * 40. + t * .05) * .5 + .5), ro = .055 * sg; float con = smoothstep(ro + .012, ro * .6, abs(u)) * step(.02, sg) * gan;
    c *= 1. + .07 * sin(u * 6.283) * gan; c *= 1. - .2 * smoothstep(ro + .07, ro, abs(u + .05)) * sg * (1. - con) * gan; c = mix(c, ${cap('#bfe6d0', '#5f8fb8')}, con * .7);
    // vòng gợn quanh bè, thuyền, cọc
    float vg = sin(bo * 6.6 - t * 1.25 + nb * .8), tat = exp(-bo * 1.5) * step(bd.r, .985); c = mix(c, ${cap('#e4f4da', '#86b0d0')}, smoothstep(.62, .95, vg) * tat * .7); c *= 1. - .16 * smoothstep(-.3, -.9, vg) * tat; c = mix(c, ${cap('#f3f7e2', '#a9c8e0')}, smoothstep(.17, .1, bo + nb * .03 + .025 * sin(t * 1.25)) * .85);
    if (dep > .5) c = gioN(c, p, gan); c *= mix(vec3(.2, .34, .42), vec3(1.), bd.g);
    // soi bóng: buồm, mái nhà bè, đảo gần in xuống nước thành vệt màu nhoè
    vec3 rd = vec3(d.x, -d.y, d.z); float phai = pow(1. - clamp(-d.y, 0., 1.), 3.); vec3 soi = troiC(normalize(rd + vec3(nb * .05, .24, nb * .04))) * ${cap('#d3ece0', '#ffffff')};
    if (nheC < .5) for (int i = 0; i < ${NP}; i++) { vec3 q = phanC[i].xyz - vP; float s = dot(q.xz, rd.xz) / dot(rd.xz, rd.xz); if (s < 0.) continue; vec2 e = vec2(length(q.xz - rd.xz * s) * sign(q.x * rd.z - q.z * rd.x) + nb * .22 + con * .2, (q.y - rd.y * s) * .8); float k = smoothstep(1.15, .7, length(e) / phanC[i].w); soi = mix(soi, phanM[i] * mix(1., .22, demC), k * .85); c = mix(c, phanM[i] * mix(.75, .16, demC), k * .1); }
    c = mix(c, soi, .06 + .7 * phai);
    // lấp lánh
    { vec2 q = vec2(w2 * 1.15, w1 * 2.1), i = floor(q), e = fract(q) - .5; float k = bamC(i), k2 = bamC(i + 5.3); e -= (vec2(k, k2) - .5) * vec2(.5, .6); float lo = smoothstep(.2, .07, length(e * vec2(.62, 1.5))) * pow(max(sin(t * (.7 + k) + k2 * 40.), 0.), 5.) * step(.45, k) * smoothstep(60., 16., R); c += ${cap('#fff6d8', '#9fb8e8')} * lo * bd.g * mix(.7, .4, demC); }
    if (demC > .5) { float a2 = atan(d.x, -d.z) - MA, r2 = .1 + .5 * smoothstep(40., 4., R); float k = exp(-a2 * a2 / (r2 * r2 * .35)) * smoothstep(.55, .0, -d.y); c += vec3(1., .86, .5) * k * (.1 + .75 * smoothstep(.1, .9, nb + sin(dot(p, W) * 5. + na * 5. - t * .9) * .55)) * mix(.5, 1., bd.g);
      for (int i = 0; i < ${ND}; i++) { vec3 q = denC[i] - vP; float s = dot(q.xz, rd.xz) / dot(rd.xz, rd.xz); if (s < 0.) continue; float e = length(q.xz - rd.xz * s) + abs(nb) * .1, v = q.y - rd.y * s; c += vec3(1., .5, .16) * (exp(-e * e * 14. - v * v * .7) * (.7 + .5 * sin(vP.x * 7. + vP.z * 9. - t * 2.)) + .16 / (1. + dot(q, q) * .8)); } }
    vec3 cx = troiC(vec3(d.x, .0, d.z)); c = mix(c, cx, smoothstep(30., 118., R) * .97); }
  c *= mix(vec3(1.), vec3(.19, .23, .38), toiC); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
  // --- đảo xa, thuyền xa: vật liệu nhẹ, tính nắng ngay ở đỉnh ---
  const mXa = new THREE.ShaderMaterial({ uniforms: { ...U, anhVan: CL.anh, dep: CL.dep }, vertexShader: `
attribute vec4 mauDat, chat, skinIndex; varying vec3 vC, vP, vK; varying float vX; uniform float gioC;${TROI}
void main() { vec3 p = position, n = normalize(normal); if (skinIndex.x > 2.5 && skinIndex.x < 4.) { float s = skinIndex.y; p.x += sin(gioC * .021 + s * 2.) * 2.4; p.y += sin(gioC * .8 + s) * .06; } if (skinIndex.x > 5.5) p.x += sin(gioC * .04 + p.z * .1) * 1.6;
  vec3 c = pow(mauDat.rgb, vec3(2.2)); float l = max((dot(n, normalize(vec3(-4.5, 8., 6.))) + .25) / 1.25, 0.); vec3 as = mix(mix(vec3(.36, .42, .4), vec3(.6, .72, .74), n.y * .5 + .5) * .74 + vec3(1.05, .96, .74) * l * .82, mix(vec3(.05, .07, .13), vec3(.09, .13, .26), n.y * .5 + .5) * 1.25 + vec3(.32, .38, .55) * l * .5, demC);
  vC = c * as * mix(.55, 1., chat.r) + c * chat.b * mix(.0, 2.4, demC); vP = p; float r = length(p.xz); vK = troiC(vec3(p.x / r, .015, p.z / r)) * mix(vec3(1.), mix(vec3(.62, .84, .76), vec3(.8, .92, 1.05), demC), smoothstep(0., 5., p.y)); vX = clamp(1. - exp(-max(r - 18., 0.) / 70.), 0., 1.) * .95; vX = max(vX, smoothstep(24., 80., r) * exp(-max(p.y, 0.) * 26. / r) * .95); if (skinIndex.x > 5.5) vX = .55;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); gl_Position.z = min(gl_Position.z, gl_Position.w * .9999); }`, fragmentShader: `
varying vec3 vC, vP, vK; varying float vX; uniform float toiC, dep; uniform sampler2D anhVan;
void main() { vec3 c = vC; if (dep > .5) { vec3 t = texture2D(anhVan, vec2(vP.x * .055 + vP.z * .04, vP.y * .07)).rgb; c *= .82 + .4 * t.b + (t.r - t.g) * .3; }
  c = mix(c, vK, vX); c *= mix(vec3(1.), vec3(.2, .24, .38), toiC); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
  bo.push(mNuoc, mXa, anhBan);

  const dat = (geo, mat, thu, nhan) => { const m = new THREE.Mesh(geo, mat); m.castShadow = false; m.receiveShadow = !!nhan; m.frustumCulled = false; m.renderOrder = thu; m.matrixAutoUpdate = false; nhom.add(m); bo.push(geo); return m; };
  const mGan = vatLieu({ vai: .55, luc: .6 });
  // vẽ từ gần ra xa cho đỡ tô chồng; thú (thứ tự 0) vẽ trước
  dat(san(), vatLieu({ vai: .5, luc: .42, nen: 1 }), 1, 1); dat(hinhLuoi('san_nom_gan'), mGan, 2); const phu = LUOI.san_nom_phu ? dat(hinhLuoi('san_nom_phu'), mGan, 3) : { visible: false }; dat(hinhLuoi('san_nom_xa'), mXa, 4); dat(nuocTroi(), mNuoc, 5);
  scene.add(nhom); let bao = 0;
  return { nhom, vat: gan0.vat,
    thoiTiet: { gio: [-.45, .75], sucGio: .56, nang: dem ? '#c6d4ff' : '#fff0dc', mua: .22, dem, nguonNuoc: [0, 0], kieuNuoc: 'be' },
    den: dem ? { troi: ['#92abe8', '#5c5470', 1.3], nang: ['#c6d4ff', 1.5], lung: ['#8fb4ff', .95], phoi: 1.05 } : { troi: ['#e2f0ee', '#c8a88a', 1.6], nang: ['#fff0dc', 2.45], lung: ['#a9e2e0', .85], phoi: 1.05 },
    capNhat(t, dt) { U.gioC.value = t; for (const s of U.song.value) if (s.w > 0) { s.z += dt; if (s.z > 1.2) s.w = 0; } },
    datChat(k) { const d = k !== 'nhe'; phu.visible = d; U.nheC.value = d ? 0 : 1; },
    toi(k) { U.toiC.value = k < 0 ? 0 : k > 1 ? 1 : k; },
    gach(x, z, luc = 1) { const s = U.song.value[bao = 1 - bao]; s.set(x, z, 0, luc); },
    huy() { scene.remove(nhom); nhom.clear(); for (const b of bo) b.dispose(); scene.background = nenCu; scene.fog = khoiCu; } };
};
