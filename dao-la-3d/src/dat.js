// ===== Đất nặn: nạp lưới đã nướng, vật liệu đất, vân tay =====
const LUOI = {}; // các file luoi/*.js tự ghi vào đây
const b64 = s => { const t = atob(s), n = t.length, a = new Uint8Array(n); for (let i = 0; i < n; i++) a[i] = t.charCodeAt(i); return a.buffer; };
const CL = { dep: { value: 1 }, gio: { value: 0 }, lo: { value: null }, anh: { value: null }, nh: { value: null } }; // số chung cho mọi vật liệu đất: dep 1 có vân tay, 0 thì phẳng
/* Gió của thời tiết trong trận. CL.lo: xy là hướng (ghi *.5+.5), z sức gió lúc này, w là pha. gioL đẩy vật theo chiều gió, k là độ mềm ở chỗ đó; gioN làm sẫm và gợn từng vạt mặt nước theo chiều gió (ảnh tham khảo: The Natural Navigator, 24/11/2017). */
CL.lo.value = new THREE.Vector4(.5, .5, 0, 0);
const GIO_L = `
uniform vec4 loC; vec3 gioL(vec3 p, float k) { if (loC.z < .004 || k < .0005) return p; vec2 w = loC.xy * 2. - 1.; float S = loC.z * (.74 + .2 * sin(loC.w * 2.1 - dot(p.xz, w) * .8) + .1 * sin(loC.w * 8.3 + p.x * 3.1 + p.y * 3.7 + p.z * 2.3)), x = S * k; p.xz += w * x; p.y -= min(x * x * .32, .8); return p; }`;
const GIO_N = `
uniform vec4 loC; vec3 gioN(vec3 c, vec2 p, float g) { if (loC.z < .03) return c; vec2 w = loC.xy * 2. - 1., q = vec2(dot(p, w), dot(p, vec2(-w.y, w.x))); float S = min(1., loC.z * 1.1), n = texture2D(anhVan, vec2(q.x * .028 - loC.w * .05, q.y * .05)).b * .7 + texture2D(anhVan, vec2(q.x * .07 - loC.w * .09, q.y * .12 + .4)).b * .3, m = smoothstep(.56, .68, n) * S * g; c *= 1. - .46 * m; float r = sin(q.x * 7. - loC.w * 4.5 + sin(q.y * 1.7) * 1.4) * .5 + .5; return mix(c, c * 1.9 + .05, m * smoothstep(.72, .96, r) * smoothstep(.2, .6, sin(q.y * 2.3 + floor(q.x * 1.1)) * .5 + .5)); }`;
const TOI = new THREE.Color('#3a2a4a'); // màu của chỗ tối

// lưới gói gọn cho bản ghép vào game (tools/goi.cjs): deflate các lớp byte đã trừ dần. Giải nén viết tay vì cần xong ngay, không chờ
function xaNen(d, ra) {
  const o = new Uint8Array(ra), L0 = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], D0 = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], TT = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]; let p = 0, b = 0, n = 0, w = 0;
  const bit = k => { while (n < k) { b |= d[p++] << n; n += 8; } const v = b & (1 << k) - 1; b >>>= k; n -= k; return v; };
  const bang = l => { const m = Math.max(...l), t = new Uint16Array(1 << m), c = new Uint16Array(17), x = new Uint16Array(17); for (const k of l) c[k]++; c[0] = 0; for (let i = 1; i < 17; i++) x[i] = x[i - 1] + c[i - 1] << 1; l.forEach((k, s) => { if (!k) return; let r = 0, v = x[k]++; for (let i = 0; i < k; i++) { r = r << 1 | v & 1; v >>= 1; } for (; r < t.length; r += 1 << k) t[r] = s << 4 | k; }); return { t, m }; };
  const doc = h => { while (n < h.m && p < d.length) { b |= d[p++] << n; n += 8; } const e = h.t[b & (1 << h.m) - 1], k = e & 15; b >>>= k; n -= k; return e >> 4; };
  for (let cuoi = 0; !cuoi;) {
    cuoi = bit(1); const kieu = bit(2); if (!kieu) { b = n = 0; const l = d[p] | d[p + 1] << 8; p += 4; o.set(d.subarray(p, p + l), w); p += l; w += l; continue; }
    let hl, hd; if (kieu === 1) { hl = bang(Array.from({ length: 288 }, (_, i) => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)); hd = bang(Array(30).fill(5)); } else { const a = bit(5) + 257, c = bit(5) + 1, e = bit(4) + 4, q = Array(19).fill(0); for (let i = 0; i < e; i++) q[TT[i]] = bit(3); const h = bang(q), l = []; while (l.length < a + c) { const s = doc(h); if (s < 16) l.push(s); else { const v = s === 16 ? l[l.length - 1] : 0; for (let k = s === 16 ? 3 + bit(2) : s === 17 ? 3 + bit(3) : 11 + bit(7); k--;) l.push(v); } } hl = bang(l.slice(0, a)); hd = bang(l.slice(a)); }
    for (;;) { const s = doc(hl); if (s < 256) { o[w++] = s; continue; } if (s === 256) break; const l = L0[s - 257] + bit(LX[s - 257]), q = doc(hd), x = D0[q] + bit(q < 4 ? 0 : (q >> 1) - 1); for (let i = 0; i < l; i++, w++) o[w] = o[w - x]; }
  }
  return o;
}
function moLuoi(g) {
  const n = g.n, m = g.t * 3, a = xaNen(new Uint8Array(b64(g.z)), n * 20 + m * 2), v = new Uint8Array(n * 20), u = new Uint16Array(v.buffer), I = g.to ? new Uint32Array(m) : new Uint16Array(m), le = x => x >> 1 ^ -(x & 1); let o = 0, cao = 0;
  for (let c = 0; c < 3; c++) { let p = 0; for (let i = 0; i < n; i++) { p = p + le(a[o + i] | a[o + n + i] << 8) & 65535; u[i * 10 + c] = p; } o += 2 * n; }
  for (let c = 6; c < 20; c++) { let p = 0; for (let i = 0; i < n; i++) { p = p + le(a[o + i]) & 255; v[i * 20 + c] = p; } o += n; }
  for (let i = 0; i < m; i++) { const d = a[o + i] | a[o + m + i] << 8; I[i] = cao - d; if (!d) cao++; } return [v.buffer, I.buffer];
}

function hinhLuoi(id) {
  const g = LUOI[id]; if (!g) throw new Error('không có lưới ' + id); if (g.geo) return g.geo; const goi = g.z ? moLuoi(g) : null, vb = goi ? goi[0] : b64(g.v), n = g.n, u8 = new Uint8Array(vb), u16 = new Uint16Array(vb), P = new Float32Array(n * 3), N = new Int8Array(n * 4), C = new Uint8Array(n * 4), M = new Uint8Array(n * 4), SI = new Uint8Array(n * 4), SW = new Uint8Array(n * 4), i8 = new Int8Array(vb);
  for (let i = 0; i < n; i++) { const o = i * 20; for (let j = 0; j < 3; j++) { P[i * 3 + j] = u16[i * 10 + j] / 65535 * g.s + g.lo[j]; N[i * 4 + j] = i8[o + 8 + j]; C[i * 4 + j] = u8[o + 12 + j]; } C[i * 4 + 3] = 255; M[i * 4] = u8[o + 11]; M[i * 4 + 1] = u8[o + 7]; M[i * 4 + 2] = u8[o + 15]; M[i * 4 + 3] = u8[o + 6]; SI[i * 4] = u8[o + 16]; SI[i * 4 + 1] = u8[o + 17]; SW[i * 4 + 1] = u8[o + 18]; SW[i * 4] = 255 - u8[o + 18]; }
  const q = new THREE.BufferGeometry(), at = (k, a, s, nm) => q.setAttribute(k, new THREE.BufferAttribute(a, s, nm)); at('position', P, 3); at('normal', N, 4, true); at('mauDat', C, 4, true); at('chat', M, 4, true); at('skinIndex', SI, 4); at('skinWeight', SW, 4, true);
  const ib = goi ? goi[1] : b64(g.i); q.setIndex(new THREE.BufferAttribute(g.to ? new Uint32Array(ib) : new Uint16Array(ib), 1)); q.boundingSphere = new THREE.Sphere(new THREE.Vector3(...g.lo.map((v, i) => (v + g.hi[i]) / 2)), g.s); g.v = g.i = g.z = null; return g.geo = q;
}

// vân tay và vết miết: một ảnh nhỏ lặp lại, vẽ lúc mở trang. Kênh đỏ/lục: độ nghiêng mặt, lam: độ cao
function vanDat() {
  if (CL.anh.value) return CL.anh.value; const n = 256, H = new Float32Array(n * n); let s = 77; const R = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; const wr = v => (v % n + n) % n;
  const G2 = []; for (const c of [8, 16, 32, 64]) { const g = new Float32Array(c * c); for (let i = 0; i < g.length; i++) g[i] = R(); G2.push([c, g]); } const no = (g, c, x, y) => { x = x / n * c; y = y / n * c; const X = Math.floor(x), Y = Math.floor(y), a = x - X, b = y - Y, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), q = (i, j) => g[((i % c) + c) % c + (((j % c) + c) % c) * c]; return (q(X, Y) * (1 - u) + q(X + 1, Y) * u) * (1 - v) + (q(X, Y + 1) * (1 - u) + q(X + 1, Y + 1) * u) * v; };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let h = 0; for (const [i, k] of [[0, 1.1], [1, .8], [2, .45], [3, .22]]) h += no(G2[i][1], G2[i][0], x, y) * k; H[x + y * n] = h * .9 + R() * .05; }
  // mấy dấu ngón tay: hình bầu dục có vân cong
  for (let f = 0; f < 7; f++) { const cx = R() * n, cy = R() * n, an = R() * 6.28, ra = 30 + R() * 10, rb = 22 + R() * 6, ca = Math.cos(an), sa = Math.sin(an), ph = R() * 6; for (let y = -44; y <= 44; y++) for (let x = -44; x <= 44; x++) { const u = (x * ca + y * sa) / ra, v = (-x * sa + y * ca) / rb, d = u * u + v * v; if (d > 1) continue; const e = 1 - d, m = Math.min(1, e * 2.6), i = wr(Math.round(cx + x)) + wr(Math.round(cy + y)) * n; H[i] += -.34 * e + m * .13 * Math.sin((Math.hypot(u * 1.05, v * .8 + .5) * 26 + Math.sin(u * 3 + ph) * 1.1)); } }
  const c = mkCanvas(n, n), g = c.getContext('2d'), im = g.createImageData(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = x + y * n, dx = H[wr(x + 1) + y * n] - H[wr(x - 1) + y * n], dy = H[x + wr(y + 1) * n] - H[x + wr(y - 1) * n]; im.data[i * 4] = 128 + Math.max(-127, Math.min(127, dx * 300)); im.data[i * 4 + 1] = 128 + Math.max(-127, Math.min(127, dy * 300)); im.data[i * 4 + 2] = Math.max(0, Math.min(255, H[i] * 95)); im.data[i * 4 + 3] = 255; } g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; return CL.anh.value = t;
}

// lớp trạng thái vẽ thẳng lên da thú (v2.6): vết bám theo thân và khớp, không tốn thêm lượt vẽ.
// ttA: bỏng, độc, tê, hồi. ttB: ướt, nứt, ngủ, hăng. ttX: nhịp đập của bốn cái đầu. ttQ: dải sáng quét qua người (độ cao, bề dày, độ sáng)
const TT_KHAI = `
uniform vec4 ttA, ttB, ttX, ttQ, ttMat; uniform vec3 ttM; uniform float ttSo, ttC, gio; uniform sampler2D nhTT; vec3 ttE = vec3(0.); float ttG = 0.;
vec3 nhT(vec3 p, vec3 w) { return texture2D(nhTT, p.zy).rgb * w.x + texture2D(nhTT, p.xz).rgb * w.y + texture2D(nhTT, p.xy).rgb * w.z; }`;
const TT_DA = `
if (ttSo > .001) {
  vec3 wT = pow(abs(normalize(vN0)), vec3(6.)); wT /= wT.x + wT.y + wT.z; float yT = vP0.y / ttC, lT = dot(sm, vec3(.3, .55, .15)), kM = smoothstep(.85, 1.5, length((vP0 - ttMat.xyz) * vec3(.85, 1., 1.)) / ttMat.w); // kM: chừa cặp mắt cho còn thấy mặt
  vec3 s1 = nhT(vP0 * .62, wT), s2 = nhT(vP0 * vec3(.5, .3, .5) - vec3(0., gio * .16, 0.), wT);
  if (ttA.x > .001) { // bỏng: than hồng lan từ chân lên, khe nứt rực lửa, da sém
    float m = smoothstep(.0, .22, ttA.x * (.66 + .5 * ttX.x) - yT + (s2.r - .5) * .55) * kM, v = smoothstep(.2, .02, s1.g), d = smoothstep(.5, .78, s2.b) * m;
    sm = mix(sm, sm * vec3(.34, .2, .16) + vec3(.02, .004, 0.), m * .72); ttE += m * v * vec3(1.9, .42, .04) * (.75 + .25 * sin(gio * 7. + vP0.x * 5.) + ttX.x) + d * vec3(.75, .15, .01) * (1. + ttX.x * 1.5); }
  if (ttA.y > .001) { // độc: nhựa tím chảy từ trên xuống thành giọt, gân xanh nõn
    vec3 s3 = nhT(vP0 * vec3(.95, .2, .95) + vec3(0., gio * .035, 0.), wT); float f = (s3.r - .5) * 1.5 + (s1.r - .5) * .6 + (ttA.y - .56) * 1.1 + ttX.y * .35 - .1, m = smoothstep(0., .07, f) * kM, b = m * smoothstep(.24, .07, f);
    sm = mix(sm, mix(vec3(.2, .03, .34), vec3(.34, .05, .5), s1.b), m * .78); ttE += b * vec3(.22, .5, .04) * (.7 + ttX.y * 1.6) + m * smoothstep(.12, .0, s1.g) * vec3(.2, .62, .03) * (.35 + .3 * sin(gio * 3. + yT * 9.) + ttX.y * 1.5); ttG = max(ttG, m * .8); }
  if (ttA.z > .001) { // tê: chỉ điện chạy giật từng nấc trên da
    float n = floor(gio * 15.); vec3 s4 = nhT(vP0 * .55 + vec3(n * .37, n * .61, n * .23), wT); float e = abs(s4.r - .5), a = smoothstep(.03, .004, e) + smoothstep(.13, 0., e) * .22;
    sm = mix(sm, vec3(lT) * vec3(1.05, 1., .8), .25 * ttA.z); ttE += a * vec3(1.5, 1.2, .3) * ttA.z * (.25 + ttX.z * 1.1); }
  if (ttA.w > .001) { // hồi: nhựa sống chạy theo gân lá dâng lên người
    float m = smoothstep(.35, .0, abs(fract(yT * .9 - gio * .34) - .5)), v = smoothstep(.16, .02, s1.g); ttE += (v * m * vec3(.3, .8, .14) * .75 + m * vec3(.03, .12, .03)) * ttA.w * (1. + ttX.w * 2.); }
  if (ttB.x > .001) { float n = smoothstep(.56, .66, nhT(vP0 * vec3(1.5, .22, 1.5) + vec3(0., gio * .3, 0.), wT).r); sm *= mix(vec3(1.), vec3(.56, .68, .84), ttB.x); ttG = max(ttG, ttB.x * (.72 + .28 * n)); ttE += n * vec3(.05, .16, .26) * ttB.x; }
  if (ttB.y > .001) { float v = smoothstep(.15, .05, s1.g), o = smoothstep(.34, .1, s1.g); sm = mix(sm, sm * .2, v * ttB.y); sm *= 1. + (o - v) * .35 * ttB.y; ttE += v * vec3(.5, .2, .05) * ttB.y * .35; }
  if (ttB.z > .001) sm = mix(sm, vec3(lT) * vec3(.62, .72, 1.15), ttB.z * .42 * smoothstep(-.1, .9, yT));
  if (ttQ.w > .001) { // cay: đỏ bừng quanh mắt và trên đỉnh đầu, nhấp nhô theo nhịp thở
    float m = smoothstep(2.9, .9, length((vP0 - ttMat.xyz) * vec3(.85, 1., 1.)) / ttMat.w) + .9 * smoothstep(.45, .9, yT + (s2.r - .5) * .25); sm = mix(sm, vec3(.86, .1, .05) * (.55 + .7 * lT), min(1., m) * ttQ.w * (.72 + .12 * sin(gio * 5.))); }
  if (ttB.w > .001) { float m = smoothstep(.42, .75, s2.r + (.5 - yT) * .3); ttE += m * vec3(.8, .1, .03) * ttB.w * (.5 + .4 * max(0., sin(gio * 8.))); }
  if (ttQ.z > .001) { float d = (yT - ttQ.x + (s1.r - .5) * .18) / ttQ.y; ttE += ttM * ttQ.z * (exp(-d * d * 3.) * 1.3 + smoothstep(.2, .02, s1.g) * smoothstep(0., -1.2, d) * smoothstep(-3.5, -1., d) * .8); }
}`;
/* Vật liệu đất nặn. o.vai: cỡ vân (số lần lặp trên một đơn vị), o.luc: độ sâu vân.
   mat.userData.u có: chop (0..1 loé trắng khi trúng đòn), nhuom (màu phủ) + nhuomK, toi (0..1 xỉn đi khi gục), rung (biên độ lắc của phần tự sáng) */
function matDat(o = {}) {
  vanDat(); const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, metalness: 0 });
  const tt = o.tt ? { ttA: { value: new THREE.Vector4() }, ttB: { value: new THREE.Vector4() }, ttX: { value: new THREE.Vector4() }, ttQ: { value: new THREE.Vector4(0, .2, 0, 0) }, ttM: { value: new THREE.Color('#9cff7a') }, ttMat: { value: new THREE.Vector4(0, 9, 9, .01) }, ttSo: { value: 0 }, ttC: { value: 1.6 } } : null;
  const u = m.userData.u = { chop: { value: 0 }, nhuom: { value: new THREE.Color('#fff') }, nhuomK: { value: 0 }, vienMau: { value: new THREE.Color('#ffd84e') }, vienK: { value: 0 }, toi: { value: 0 }, rung: { value: o.rung == null ? .05 : o.rung }, vai: { value: o.vai || .8 }, luc: { value: o.luc == null ? .55 : o.luc }, ...tt };
  m.onBeforeCompile = s => {
    if (tt) Object.assign(s.uniforms, { nhTT: CL.nh });
    Object.assign(s.uniforms, u, { dep: CL.dep, gio: CL.gio, anhVan: CL.anh, toiMau: { value: TOI } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec4 mauDat; attribute vec4 chat; varying vec3 vMau; varying vec4 vChat; varying vec3 vP0; varying vec3 vN0; uniform float gio, rung;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vMau = mauDat.rgb; vChat = chat; vP0 = position; vN0 = normal;
if (chat.b > .3) { float k = smoothstep(.0, .5, position.y - ${(o.goclua || 0).toFixed(3)}); transformed.x += sin(gio * 7. + position.y * 9.) * rung * k; transformed.z += cos(gio * 6.1 + position.y * 8.) * rung * .7 * k; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vMau; varying vec4 vChat; varying vec3 vP0; varying vec3 vN0; uniform float dep, chop, nhuomK, vienK, toi, vai, luc; uniform vec3 nhuom, vienMau, toiMau; uniform sampler2D anhVan; vec3 van3; float caoV;${tt ? TT_KHAI : ''}`)
      .replace('#include <color_fragment>', `
vec3 sm = pow(vMau, vec3(2.2)); caoV = .5; van3 = vec3(0.);
if (dep > .5 && vChat.a > .5) { vec3 w = pow(abs(normalize(vN0)), vec3(4.)); w /= w.x + w.y + w.z; vec3 q = vP0 * vai; vec3 a = texture2D(anhVan, q.zy).rgb, b = texture2D(anhVan, q.xz + .37).rgb, c = texture2D(anhVan, q.xy + .71).rgb; caoV = dot(vec3(a.b, b.b, c.b), w); a.xy = a.xy * 2. - 1.; b.xy = b.xy * 2. - 1.; c.xy = c.xy * 2. - 1.; van3 = vec3(0., a.y, a.x) * w.x + vec3(b.x, 0., b.y) * w.y + vec3(c.x, c.y, 0.) * w.z; sm *= .86 + .28 * caoV; }
float ao = vChat.r; sm = mix(sm * mix(toiMau, vec3(1.), .25), sm, smoothstep(.0, .95, ao)); float xam = dot(sm, vec3(.3, .55, .15)); sm = mix(sm, vec3(xam) * vec3(.62, .58, .66), toi * .8);
sm = mix(sm, nhuom, nhuomK);${tt ? TT_DA : ''} diffuseColor.rgb *= sm;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(.92, .22, vChat.g) + (caoV - .5) * .18 * dep;' + (tt ? ' roughnessFactor = mix(roughnessFactor, .12, ttG);' : ''))
      .replace('#include <normal_fragment_maps>', `if (dep > .5 && vChat.a > .5) { vec3 v1 = (viewMatrix * vec4(van3, 0.)).xyz; normal = normalize(normal - v1 * luc * .45); }`)
      .replace('#include <emissivemap_fragment>', `totalEmissiveRadiance += sm * vChat.b * 1.15 + chop * (sm * 1.1 + vec3(.26, .15, .07));
float vien = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 3.); totalEmissiveRadiance += sm * vien * .35 * ao + vienMau * pow(1. - saturate(dot(normal, normalize(vViewPosition))), 2.1) * vienK * 1.15;${tt ? ' totalEmissiveRadiance += ttE;' : ''}`)
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= mix(.35, 1., ao); reflectedLight.directDiffuse *= mix(.6, 1., ao); reflectedLight.directSpecular *= ao;');
  };
  m.customProgramCacheKey = () => 'dat' + (o.goclua || 0) + (tt ? 'tt' : ''); return m;
}

// ánh sáng của từng sân: { troi: [màu trời, màu đất, độ sáng], nang: [màu, độ sáng], lung: [màu, độ sáng], phoi }. Hướng đèn không đổi vì bóng của cảnh đã nướng theo nó
const DEN_NGAY = { troi: ['#d6e9ff', '#c0925f', 1.55], nang: ['#ffeccb', 2.75], lung: ['#a9c8ff', .8], phoi: 1.06 };
function apDen(L, d) { d = Object.assign({}, DEN_NGAY, d); L.troi.color.set(d.troi[0]); L.troi.groundColor.set(d.troi[1]); L.troi.intensity = d.troi[2]; L.nang.color.set(d.nang[0]); L.nang.intensity = d.nang[1]; L.lung.color.set(d.lung[0]); L.lung.intensity = d.lung[1]; return d; }
// ánh sáng chung của sân: trời xanh nhạt hắt xuống, đất nâu hắt lên, nắng chiều từ trái phía trước, một vệt sáng lạnh sau lưng
function denSan(s, bong = 1024) {
  const troi = new THREE.HemisphereLight('#d6e9ff', '#c0925f', 1.55), nang = new THREE.DirectionalLight('#ffeccb', 2.75), lung = new THREE.DirectionalLight('#a9c8ff', .8); nang.position.set(-4.5, 8, 6); lung.position.set(5, 4, -6);
  nang.castShadow = true; nang.shadow.mapSize.set(bong, bong); Object.assign(nang.shadow.camera, { left: -7.5, right: 7.5, top: 6, bottom: -5, near: 1, far: 22 }); nang.shadow.bias = -.0007; nang.shadow.normalBias = .03; nang.shadow.radius = 3; s.add(troi, nang, nang.target, lung); return { troi, nang, lung };
}
// một vật bằng đất không có khớp (đồ, đạo cụ): dùng chung lưới, vật liệu riêng nếu cần
function vatDat(id, mat) { const m = new THREE.Mesh(hinhLuoi(id), mat || (vatDat.m = vatDat.m || matDat())); m.castShadow = m.receiveShadow = true; return m; }
