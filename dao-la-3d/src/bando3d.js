// ===== Bản đồ sống: hòn đảo đất nặn (bản Tết, nặn lại toàn bộ theo ảnh thật) =====
// Lưới nướng sẵn trong 3d/dao.js (models/dao_dat.mjs, dao_vat.mjs, dao_tet.mjs). Ở đây chỉ gộp, chiếu sáng, cho nước chảy và cho thú đi.
// Nhẹ máy: cả đảo chia ô, mỗi ô một lượt vẽ, ô khuất thì bỏ; không đèn điểm (ánh đèn đêm ghi sẵn vào đỉnh); bóng nắng chỉ vẽ lại khi trời đổi buổi; hạt bay, sóng, pháo hoa tính hết trong mã vẽ.

// Bầu trời và ánh sáng theo buổi
function daoTroi(gio, dem) {
  if (dem) return { sky: 0x0b1a3c, fog: 0x152a55, sea: 0x0c2a55, sea2: 0x2b6a92, foam: 0x6f97c4, hSky: 0x6f8fd8, hGnd: 0x2b2748, hI: 1.15, sCol: 0xa9c6ff, sI: 1.25, sPos: [16, 34, -20], rimCol: 0x8f7be0, rimI: 0.35, stars: 1.0, lantern: 1.92, night: 1.0 };
  const g = ((gio % 24) + 24) % 24;
  if (g >= 5 && g < 9) return { sky: 0x8fd6ee, fog: 0xd3ecf0, sea: 0x1f93ad, sea2: 0x6fd3cf, foam: 0xfff8ec, hSky: 0xdbeeff, hGnd: 0xc59a68, hI: 1.5, sCol: 0xffdfa8, sI: 2.9, sPos: [32, 24, 16], rimCol: 0xffe3c8, rimI: 0.5, stars: 0, lantern: 0.08, night: 0 };
  if (g >= 9 && g < 16) return { sky: 0x62c6ea, fog: 0xc4e9f2, sea: 0x1583ad, sea2: 0x58cfd0, foam: 0xffffff, hSky: 0xe2f2ff, hGnd: 0xbf9560, hI: 1.6, sCol: 0xfff2d2, sI: 3.0, sPos: [-20, 38, 24], rimCol: 0xcfe8ff, rimI: 0.55, stars: 0, lantern: 0, night: 0 };
  if (g >= 16 && g < 19) return { sky: 0xf0a468, fog: 0xf6cfa4, sea: 0x2f7f98, sea2: 0x8fc3b4, foam: 0xffe9cf, hSky: 0xffdfc0, hGnd: 0xa8704a, hI: 1.35, sCol: 0xffb066, sI: 3.1, sPos: [-36, 19, 16], rimCol: 0xffc9a0, rimI: 0.6, stars: 0, lantern: 0.4, night: 0.14 };
  return { sky: 0x4d78b0, fog: 0x8ba6cc, sea: 0x24577f, sea2: 0x4f93ab, foam: 0xdbe7f5, hSky: 0xb4c6ee, hGnd: 0x7d6a6a, hI: 1.3, sCol: 0xe6c9c0, sI: 1.7, sPos: [26, 25, 18], rimCol: 0xbfa8e0, rimI: 0.5, stars: 0.3, lantern: 0.9, night: 0.5 };
}

const DAO_NUA = v => { // 1028: RedFormat, 1016: HalfFloatType (bản three rút gọn không đưa tên ra). số thực sang nửa độ chính xác, cho ảnh cao độ
  const f = new Float32Array(1), i = new Int32Array(f.buffer), r = new Uint16Array(v.length);
  for (let k = 0; k < v.length; k++) { f[0] = v[k]; const x = i[0], s = x >> 16 & 0x8000, e = (x >> 23 & 255) - 112; r[k] = e <= 0 ? s : e > 30 ? s | 0x7bff : s | e << 10 | x >> 13 & 1023; } return r;
};
// nạp số liệu đi kèm lưới: cao độ, chỗ đặt, đèn
function daoNap() {
  const S = typeof LUOI !== 'undefined' && LUOI.dao_so; if (!S || S.xong) return S || null;
  const u = new Uint16Array(xaNen(new Uint8Array(b64(S.h)), S.nx * S.nz * 2).buffer), h = new Float32Array(u.length); for (let i = 0, p = 0; i < u.length; i++) { p = (i % S.nx ? p : 0) + (u[i] >> 1 ^ -(u[i] & 1)); h[i] = p / 200; }
  Object.assign(DAO_LUOI, { nx: S.nx, nz: S.nz, x0: S.x0, z0: S.z0, o: S.o, h }); S.h = null; S.xong = 1; return S;
}

/* Vật liệu đất của đảo: nhẹ hơn matDat (không bóng gương), thêm đèn đêm ghi sẵn ở đỉnh, pháo hoa hắt sáng, lá đung đưa.
   mauDat.a: đèn làng, normal.w: đèn Tết, chat: tối khe, bóng, tự sáng, đung đưa */
function matDao(U) {
  vanDat(); const m = new THREE.MeshLambertMaterial({ color: '#ffffff' });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, { anhVan: CL.anh, toiMau: { value: TOI } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec4 mauDat; attribute vec4 chat; attribute float denTet; varying vec3 vMau; varying vec4 vChat; varying vec3 vP0, vN0; varying vec2 vDen; uniform float gio;`).replace('#include <begin_vertex>', `#include <begin_vertex>
vMau = mauDat.rgb; vChat = chat; vP0 = position; vN0 = normal; vDen = vec2(mauDat.a, denTet);
if (chat.a > .01) { float q = gio * 1.25 + position.x * .55 + position.z * .4; transformed.x += (sin(q) * .16 + sin(q * 2.7 + position.y) * .05) * chat.a; transformed.z += cos(q * .8 + 1.) * .09 * chat.a; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vMau; varying vec4 vChat; varying vec3 vP0, vN0; varying vec2 vDen; uniform float demK, tetK, gio, vanK; uniform vec3 toiMau, denMau; uniform vec4 phaoP[2]; uniform vec3 phaoM[2]; uniform sampler2D anhVan; vec3 van3; float caoV;`)
      .replace('#include <color_fragment>', `
vec3 sm = pow(vMau, vec3(2.2)); caoV = .5; van3 = vec3(0.);
if (vanK > .5) { vec3 w = pow(abs(normalize(vN0)), vec3(4.)); w /= w.x + w.y + w.z; vec3 q = vP0 * .42; vec3 a = texture2D(anhVan, q.zy).rgb, b = texture2D(anhVan, q.xz + .37).rgb, c = texture2D(anhVan, q.xy + .71).rgb; caoV = dot(vec3(a.b, b.b, c.b), w); a.xy = a.xy * 2. - 1.; b.xy = b.xy * 2. - 1.; c.xy = c.xy * 2. - 1.; van3 = vec3(0., a.y, a.x) * w.x + vec3(b.x, 0., b.y) * w.y + vec3(c.x, c.y, 0.) * w.z; sm *= .86 + caoV * .28; }
float ao = vChat.r; sm = mix(sm * mix(toiMau, vec3(1.), .25), sm, smoothstep(.0, .95, ao)); diffuseColor.rgb *= sm;`)
      .replace('#include <normal_fragment_maps>', `if (vanK > .5) normal = normalize(normal - (viewMatrix * vec4(van3, 0.)).xyz * .3);`)
      .replace('#include <emissivemap_fragment>', `{ float nhap = .93 + .07 * sin(gio * 5.3 + vP0.x * 1.3 + vP0.z * .9); float d1 = (vDen.x + vDen.y * tetK) * demK * nhap; totalEmissiveRadiance += sm * denMau * d1 * 2.1 * mix(.55, 1., ao);
totalEmissiveRadiance += sm * vChat.b * mix(.32, 1.9, demK) * nhap; float vien = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 3.); totalEmissiveRadiance += sm * vien * .22 * ao;
for (int i = 0; i < 2; i++) { vec3 L = phaoP[i].xyz - vP0; float d2 = dot(L, L); if (phaoP[i].w > .01) totalEmissiveRadiance += sm * phaoM[i] * phaoP[i].w * (.35 + .65 * max(0., dot(normalize(vN0), L * inversesqrt(d2 + .01)))) * 50. / (50. + d2) * mix(.4, 1.05, demK) * ao; } }`)
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= mix(.38, 1., ao); reflectedLight.directDiffuse *= mix(.62, 1., ao);');
  };
  m.customProgramCacheKey = () => 'dao'; return m;
}

// gom nhiều vật đặt khắp nơi thành một lưới. ds: [[tên, x, y, z, xoay, cỡ, cỡ đứng, tối chân], ...]; den(x, y, z, nx, ny, nz): [đèn làng, đèn Tết]
function daoGop(ds, den) {
  let nv = 0, ni = 0; const L = []; for (const d of ds) { if (!LUOI[d[0]]) continue; const g = hinhLuoi(d[0]), a = g.attributes; L.push([d, g, a]); nv += a.position.count; ni += g.index.count; } if (!nv) return null;
  const P = new Float32Array(nv * 3), N = new Int8Array(nv * 4), C = new Uint8Array(nv * 4), H = new Uint8Array(nv * 4), T = new Uint8Array(nv), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let v = 0, k = 0;
  for (const [[, x, y, z, r = 0, s = 1, sy = s], g, a] of L) { const p = a.position.array, n = a.normal.array, c = a.mauDat.array, h = a.chat.array, w = a.skinWeight.array, ix = g.index.array, co = Math.cos(r), si = Math.sin(r), m = a.position.count, ky = s / sy;
    for (let i = 0; i < m; i++) { const px = p[i * 3] * s, pz = p[i * 3 + 2] * s, X = x + px * co + pz * si, Y = y + p[i * 3 + 1] * sy, Z = z - px * si + pz * co, o = v + i, nx = n[i * 4], ny = n[i * 4 + 1] * ky, nz = n[i * 4 + 2], A = nx * co + nz * si, B = -nx * si + nz * co, l = 127 / (Math.hypot(A, ny, B) || 1);
      P[o * 3] = X; P[o * 3 + 1] = Y; P[o * 3 + 2] = Z; N[o * 4] = A * l; N[o * 4 + 1] = ny * l; N[o * 4 + 2] = B * l; C[o * 4] = c[i * 4]; C[o * 4 + 1] = c[i * 4 + 1]; C[o * 4 + 2] = c[i * 4 + 2]; H[o * 4] = h[i * 4]; H[o * 4 + 1] = h[i * 4 + 1]; H[o * 4 + 2] = h[i * 4 + 2]; H[o * 4 + 3] = w[i * 4 + 1];
      if (den) { const d = den(X, Y, Z, A * l / 127, ny * l / 127, B * l / 127); C[o * 4 + 3] = d[0]; T[o] = d[1]; } }
    for (let i = 0; i < ix.length; i++) I[k + i] = ix[i] + v; v += m; k += ix.length; }
  const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); q.setAttribute('mauDat', new THREE.BufferAttribute(C, 4, true)); q.setAttribute('chat', new THREE.BufferAttribute(H, 4, true)); q.setAttribute('denTet', new THREE.BufferAttribute(T, 1, true)); q.setIndex(new THREE.BufferAttribute(I, 1)); q.computeBoundingSphere(); return q;
}

const DAO_NUOC_MA = { // mặt nước: biển, sông, ao, đầm dùng chung một mã. kieu: 0 biển, 1 ao đầm, 2 sông chảy, 3 thác
  v: `attribute vec3 tin; varying vec3 vW; varying vec3 vTin; varying float vF; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vTin = tin; vec4 m = viewMatrix * w; vF = -m.z; gl_Position = projectionMatrix * m; }`,
  f: `varying vec3 vW; varying vec3 vTin; varying float vF; uniform sampler2D anhCao, anhVan; uniform vec4 o; uniform float gio, demK, mayK; uniform vec3 sau, nong, bot, troi, nangH, nangM, suongM, trangH; uniform vec2 suong; uniform vec4 phaoP[2]; uniform vec3 phaoM[2]; uniform float denNuoc;
#define NH (nangH * 2. - 1.)
#define TH (trangH * 2. - 1.)
void main() {
  float kieu = vTin.x; vec2 uv = (vW.xz - o.xy) * o.zw; float cao = texture2D(anhCao, uv).r; vec2 ue = min(uv, 1. - uv); cao = mix(-1.5, cao, smoothstep(0., .07, min(ue.x, ue.y))); float sauN = max(0., vW.y - cao); if (kieu > .5 && kieu < 2.5) sauN = max(sauN, vTin.y * .5);
  vec2 p = vW.xz * (kieu > .5 ? .24 : .11), chay = kieu > 1.5 ? vec2(0., -gio * .34) : vec2(gio * .022, gio * .016); vec3 a = texture2D(anhVan, p + chay, 2.2).rgb, b = texture2D(anhVan, p * 1.9 - chay * .7 + .31, 1.6).rgb; vec2 g = (a.xy + b.xy - 1.) * (kieu > .5 ? .28 : .36); vec3 n = normalize(vec3(g.x, 1., g.y));
  vec3 V = normalize(cameraPosition - vW), Rr = reflect(-V, n); float fr = .05 + .95 * pow(1. - max(0., dot(n, V)), 4.);
  float k = 1. - exp(-sauN * (kieu > .5 ? 2.6 : 1.15)); vec3 c = mix(nong, sau, k); if (kieu > .5) c = mix(c, c * vec3(.8, 1.02, .82), .55);
  c *= .82 + (a.b + b.b) * .2; c = mix(c, troi, fr * .75 + .1 * b.b);
  // nắng hoặc trăng vỡ trên sóng
  float sp = pow(max(0., dot(Rr, NH)), 90.); c += nangM * sp * .55; float lap = smoothstep(.62, .8, a.b * .55 + b.b * .55) * (1. - demK * .6); c += nangM * lap * .07;
  if (demK > .01) { float t = dot(Rr, TH); float dia = smoothstep(.9989, .9994, dot(reflect(-V, normalize(vec3(g.x * .22, 1., g.y * .22))), TH)); float ht = pow(max(0., t), 60.); c += vec3(1., .96, .8) * smoothstep(.45, 1., demK) * (kieu > .5 ? .12 * ht : dia * .8 + ht * .17) * mayK; vec2 s = floor(Rr.xz * 46.); float h = fract(sin(dot(s, vec2(12.99, 78.23))) * 43758.5); vec2 f = fract(Rr.xz * 46.) - .5; c += vec3(.8, .9, 1.) * step(.965, h) * (1. - smoothstep(.05, .2, length(f))) * demK * (.5 + .5 * sin(gio * 2. + h * 90.)) * .8; }
  // pháo hoa soi bóng: vệt dài theo sóng
  for (int i = 0; i < 2; i++) if (phaoP[i].w > .01) { vec3 L = phaoP[i].xyz - vW; vec3 D = normalize(L); float q = max(0., dot(Rr, D)); c += phaoM[i] * phaoP[i].w * (pow(q, 30.) * 1.1 + pow(q, 6.) * .1 + .03 * 40. / (40. + dot(L, L))) * mix(.35, 1., demK); }
  c += vec3(1., .5, .16) * vTin.z * denNuoc * demK * (.06 + .42 * smoothstep(.5, .78, a.b * .6 + b.b * .4));
  // bọt: viền bờ và từng lớp sóng xô vào
  float al; if (kieu < .5) { float so = sin(sauN * 11. - gio * 1.5 + a.b * 5. + vW.x * .12); float vien = (1. - smoothstep(.02, .16, sauN + (a.b - .5) * .12)), lop = smoothstep(.72, .98, so) * (1. - smoothstep(.15, 1.15, sauN)) * smoothstep(.35, .6, b.b); float fo = clamp(vien + lop * .7, 0., 1.); c = mix(c, bot, fo * .88); al = clamp(mix(.5, 1., smoothstep(.0, 1.3, sauN)) + fo, 0., 1.) * smoothstep(-.01, .05, sauN + .03); }
  else if (kieu < 1.5) { float vien = (1. - smoothstep(0., .1, vTin.y + (a.b - .5) * .08)); c = mix(c, bot, vien * .35); al = mix(.82, .97, k); }
  else if (kieu < 2.5) { float v2 = texture2D(anhVan, vec2(vW.x * .42, vW.z * .11 - gio * .2)).b; float ven = (1. - smoothstep(.02, .16, vTin.y + (a.b - .5) * .1)); c = mix(c, bot, clamp(ven * .6 + smoothstep(.6, .78, v2) * .34, 0., 1.)); al = mix(.72, .96, smoothstep(.0, .5, vTin.y)) * (1. - smoothstep(15., 17.1, vW.z)); }
  else { float d = texture2D(anhVan, vec2(vTin.y * .5, vTin.z * .22 + gio * .62)).b, e = texture2D(anhVan, vec2(vTin.y * 1.3 + .4, vTin.z * .4 + gio * .9)).b; float s = smoothstep(.34, .72, d * .6 + e * .5); c = mix(mix(nong, sau, .25), bot, s * .85 + .1); float ma = .1 + .22 * abs(d - .5); float mep = smoothstep(ma * .3, ma, vTin.y) * (1. - smoothstep(1. - ma, 1. - ma * .3, vTin.y)); al = mep * (.78 + .22 * s); }
  float sg = smoothstep(suong.x, suong.y, vF); c = mix(c, suongM, sg); gl_FragColor = vec4(c, al);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
};

const DAO_O = 11, DAO_OX = 6; // ô chia đảo để bỏ phần khuất: cạnh ô và số cột
class Bando3D {
  constructor() {
    Object.assign(this, { mo_: 0, r: null, cv: null, s: null, cam: null, w: 0, h: 0, t: 0, dem: 0, gio: 12, nightF: 0, moc: [], suong: [], thuDi: [], thuKey: '', texs: [], geos: [], mats: [], vatDat: [], xuaList: [], xuaFx: [], tetVung: [null, null, null], suongVung: [null, null, null], suongDa: null, hoaBay: null, phao3D: null, ttInfo: [], _bienMats: [], _duongPts: [], _bacThangPts: [], _moVung: [true, true, true], _moAi: new Array(12).fill(true), _daMo: true, goi: null, daPos: null, batPos: null, tet: 1, setT: 3, setLoe: 0 });
    this.c = { tx: -5.1, tz: 2.8, gx: -5.1, gz: 2.8, dist: 15.5, gDist: 15.5, vx: 0, vz: 0, keo: 0 }; this._v = new THREE.Vector3(); this._c = new THREE.Color();
  }
  _g(g) { this.geos.push(g); return g; }
  _m(m) { this.mats.push(m); return m; }
  _tx(t) { this.texs.push(t); return t; }

  mo(w = 400, h = 320, chat = 'thuong') {
    if (this.mo_) return true;
    const nhe = this.nhe = chat === 'nhe', S = daoNap(), cv = document.createElement('canvas'); cv.id = 'bando3d'; cv.width = Math.max(4, w); cv.height = Math.max(4, h); let r;
    try { r = new THREE.WebGLRenderer({ canvas: cv, antialias: !nhe, alpha: false, stencil: false, powerPreference: 'high-performance' }); } catch (e) { console.warn('bando3d', e); return false; }
    r.setPixelRatio(1); r.setSize(cv.width, cv.height, false); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.12; r.shadowMap.enabled = !nhe; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false;
    const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, cv.width / Math.max(1, cv.height), 1.5, 190); Object.assign(this, { r, cv, s, cam, w: cv.width, h: cv.height, S });
    this.hemi = new THREE.HemisphereLight(0xffffff, 0xbf9560, 1.6); this.sun = new THREE.DirectionalLight(0xffffff, 3); this.rim = new THREE.DirectionalLight(0xffffff, .5); this.rim.position.set(26, 18, -26); this.sun.castShadow = !nhe; this.sun.shadow.mapSize.set(2048, 2048); Object.assign(this.sun.shadow.camera, { left: -33, right: 33, top: 27, bottom: -27, near: 2, far: 110 }); this.sun.shadow.bias = -.0008; this.sun.shadow.normalBias = .06; this.sun.target.position.set(0, 3, -2); s.add(this.hemi, this.sun, this.sun.target, this.rim);
    s.background = new THREE.Color(); s.fog = new THREE.Fog(0xffffff, 62, 150);
    this.phao3D = new PhaoHoa3D({ net: 2 }).them(s);
    const U = this.U = { gio: CL.gio, demK: { value: 0 }, tetK: { value: 1 }, vanK: { value: nhe ? 0 : 1 }, denMau: { value: new THREE.Color('#ffa24a') }, phaoP: { value: this.phao3D.den }, phaoM: { value: this.phao3D.denMau } }; this.matDat = this._m(matDao(U));
    for (const a of DAO_AI) { const wx = daoWX(a.x), wz = daoWZ(a.z), c = S && S.moc && S.moc[a.i]; this.moc.push({ ...a, wx, wz, wy: c ? c[1] : Math.max(.3, daoWY(a.x, a.z)), cx: c ? c[0] : wx, cz: c ? c[2] : wz }); }
    const dc = k => { const d = DAO_DAC[k]; return { x: d.x, z: d.z, wx: daoWX(d.x), wz: daoWZ(d.z), wy: Math.max(.3, daoWY(d.x, d.z)) }; }; this.daPos = dc('da'); this.batPos = dc('bat');
    if (S) { this._duongPts = S.duong; this._bacThangPts = S.bac; this.vatDat = S.vat.map(([wx, wz, r]) => ({ wx, wz, r, loai: 'vat' })); this._yAo = S.yAo; this._ySen = S.ySen; } else { for (const [, p] of DAO_TUYEN) for (const q of daoCong(p, .6)) { this._duongPts.push(q); if (this._bacThangPts.length < 60) this._bacThangPts.push(q); } }
    this._dungDao(); this._dungNuoc(); this._dungMay(); this._dungHat(); this._dungTroi(); this._dungDau();
    this.troiCur = null; this._apTroi(daoTroi(12, 0), true); cv.addEventListener('webglcontextlost', e => { if (e.preventDefault) e.preventDefault(); this.mo_ = 0; }); this.mo_ = 1; return true;
  }

  // đất, nhà, cây: gom theo ô. Đồ Tết gom riêng theo vùng để bật tắt.
  _dungDao() {
    const S = this.S, nhe = this.nhe, den = S ? S.den : [], LD = new Map(), kd = (x, z) => Math.floor(x / 4) + ',' + Math.floor(z / 4); for (const d of den) { const R = Math.ceil(d[3] / 4); for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) { const k = kd(d[0] + i * 4, d[2] + j * 4); if (!LD.has(k)) LD.set(k, []); LD.get(k).push(d); } }
    const dd = [0, 0], chieu = (x, y, z, a, b, c) => { dd[0] = dd[1] = 0; const l = LD.get(kd(x, z)); if (l) for (const d of l) { const u = d[0] - x, v = d[1] - y, w = d[2] - z, q = u * u + v * v + w * w; if (q > d[3] * d[3]) continue; const e = Math.sqrt(q) + .001, f = 1 - e / d[3]; dd[d[4] ? 1 : 0] += f * f * (.3 + .7 * Math.max(0, (a * u + b * v + c * w) / e)) * d[5]; } dd[0] = Math.min(255, dd[0] * 255); dd[1] = Math.min(255, dd[1] * 255); return dd; };
    const o = new Map(), vao = d => { const k = Math.floor((d[1] + 33) / DAO_O) + Math.floor((d[3] + 27.5) / DAO_O) * DAO_OX; if (!o.has(k)) o.set(k, []); o.get(k).push(d); }; this.manh = [];
    if (!S) { const g = this._g(new THREE.PlaneGeometry(60, 48, 60, 48)); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, daoWY(p.getX(i) / DAO_W, p.getZ(i) / DAO_W)); g.computeVertexNormals(); this.s.add(new THREE.Mesh(g, this._m(new THREE.MeshLambertMaterial({ color: 0x86a850 })))); this.tetVung = [0, 1, 2].map(() => { const q = new THREE.Group(); this.s.add(q); return q; }); return; }
    const dat = S.oD.map(([k, x, z]) => [k, 0, 0, 0]); o.clear(); S.oD.forEach(([k, x, z], i) => { const key = Math.floor((x + 33) / DAO_O) + Math.floor((z + 27.5) / DAO_O) * DAO_OX; if (!o.has(key)) o.set(key, []); o.get(key).push(dat[i]); });
    for (const d of S.cho) if (!(nhe && d[7])) vao(d);
    for (const l of o.values()) { const g = daoGop(l, chieu); if (!g) continue; const m = new THREE.Mesh(this._g(g), this.matDat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; this.s.add(m); this.manh.push(m); }
    for (let v = 0; v < 3; v++) { const q = this.tetVung[v] = new THREE.Group(), ol = new Map(); this.s.add(q); for (const d of S.tet) if (d[8] === v && !(nhe && d[7])) { const k = Math.floor((d[1] + 33) / DAO_O); if (!ol.has(k)) ol.set(k, []); ol.get(k).push(d); } for (const l of ol.values()) { const g = daoGop(l, chieu); if (!g) continue; const m = new THREE.Mesh(this._g(g), this.matDat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; q.add(m); } }
  }

  // đứng gần mới thấy lá: rải từng chiếc lá lên mặt tán cây đa, chỉ dựng khi vào màn leo cây
  _dungLaDa() {
    const d = this.S && this.S.cho.find(c => c[0] === 'dao_da'); this.laDa = new THREE.Group(); this.s.add(this.laDa); if (!d) return;
    const g = daoGop([d]), p = g.attributes.position.array, c = g.attributes.mauDat.array, h = g.attributes.chat.array, nn = g.attributes.normal.array, ix = g.index.array, tg = [], tl = []; let tong = 0, sd = 777; const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < ix.length; i += 3) { const a = ix[i], b = ix[i + 1], e = ix[i + 2]; if (!h[a * 4 + 3] || c[a * 4 + 1] < c[a * 4] + 12 || p[a * 3 + 1] < d[2] + 3.4 * d[5]) continue; const ux = p[b * 3] - p[a * 3], uy = p[b * 3 + 1] - p[a * 3 + 1], uz = p[b * 3 + 2] - p[a * 3 + 2], vx = p[e * 3] - p[a * 3], vy = p[e * 3 + 1] - p[a * 3 + 1], vz = p[e * 3 + 2] - p[a * 3 + 2]; tong += Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx); tg.push(i); tl.push(tong); }
    g.dispose(); if (!tg.length) return; const n = this.nhe ? 2400 : 6000, P = new Float32Array(n * 12), N = new Int8Array(n * 16), C = new Uint8Array(n * 16), H = new Uint8Array(n * 16), T = new Uint8Array(n * 4), I = new Uint16Array(n * 6), A = new THREE.Vector3(), B = new THREE.Vector3(), D = new THREE.Vector3(), K = new THREE.Vector3();
    for (let q = 0, t = 0; q < n; q++) { const dich = (q + R()) / n * tong; while (t < tl.length - 1 && tl[t] < dich) t++; const i = tg[t], a = ix[i], b = ix[i + 1], e = ix[i + 2]; let u = R(), v = R(); if (u + v > 1) { u = 1 - u; v = 1 - v; } const w = 1 - u - v, L = (r, k, m) => r[a * m + k] * w + r[b * m + k] * u + r[e * m + k] * v;
      A.set(L(p, 0, 3), L(p, 1, 3), L(p, 2, 3)); B.set(L(nn, 0, 4), L(nn, 1, 4), L(nn, 2, 4)).normalize(); D.set(R() - .5, R() * .5 - .75, R() - .5).addScaledVector(B, .55).normalize(); K.crossVectors(B, D).normalize(); const dai = .24 + R() * .17, rong = dai * (.27 + R() * .08), sg = .84 + R() * .44, vg = R() < .06 ? 26 : 0;
      for (let k = 0; k < 4; k++) { const o = q * 4 + k, f = k === 0 ? -.1 : k === 3 ? 1 : .42, z = k === 1 ? 1 : k === 2 ? -1 : 0; P[o * 3] = A.x + D.x * dai * f + K.x * rong * z + B.x * (.035 - (z ? .02 : 0)); P[o * 3 + 1] = A.y + D.y * dai * f + K.y * rong * z + B.y * (.035 - (z ? .02 : 0)); P[o * 3 + 2] = A.z + D.z * dai * f + K.z * rong * z + B.z * (.035 - (z ? .02 : 0));
        N[o * 4] = (B.x * .9 + K.x * z * .4) * 90; N[o * 4 + 1] = (B.y * .9 + K.y * z * .4 + .15) * 90; N[o * 4 + 2] = (B.z * .9 + K.z * z * .4) * 90; for (let m = 0; m < 3; m++) C[o * 4 + m] = Math.min(255, L(c, m, 4) * sg * (k === 3 ? 1.1 : k === 0 ? .86 : 1) + (m < 2 ? vg : 0)); H[o * 4] = Math.min(255, L(h, 0, 4) * 1.04 + 8); H[o * 4 + 1] = L(h, 1, 4); H[o * 4 + 2] = 0; H[o * 4 + 3] = Math.min(255, L(h, 3, 4) + (k === 3 ? 26 : 0)); }
      const o = q * 4; I.set([o, o + 3, o + 1, o, o + 2, o + 3], q * 6); }
    const G2 = this._g(new THREE.BufferGeometry()); G2.setAttribute('position', new THREE.BufferAttribute(P, 3)); G2.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); G2.setAttribute('mauDat', new THREE.BufferAttribute(C, 4, true)); G2.setAttribute('chat', new THREE.BufferAttribute(H, 4, true)); G2.setAttribute('denTet', new THREE.BufferAttribute(T, 1, true)); G2.setIndex(new THREE.BufferAttribute(I, 1)); G2.computeBoundingSphere(); const m = new THREE.Mesh(G2, this.matDat); m.receiveShadow = true; this.laDa.add(m);
  }

  _dungNuoc() {
    const L = DAO_LUOI, S = this.S; let nx = L.nx, nz = L.nz, x0 = L.x0, z0 = L.z0, o = L.o, H = L.h; if (!H) { nx = 125; nz = 103; x0 = -31; z0 = -27; o = .5; H = new Float32Array(nx * nz); for (let i = 0; i < H.length; i++) H[i] = daoWY((x0 + i % nx * o) / DAO_W, (z0 + (i / nx | 0) * o) / DAO_W); }
    const t = this._tx(new THREE.DataTexture(DAO_NUA(H), nx, nz, 1028, 1016)); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; this.anhCao = t;
    const u = this.nuocU = { anhCao: { value: t }, anhVan: { value: vanDat() }, o: { value: new THREE.Vector4(x0 - o / 2, z0 - o / 2, 1 / (nx * o), 1 / (nz * o)) }, gio: CL.gio, demK: this.U.demK, mayK: { value: 1 }, sau: { value: new THREE.Color() }, nong: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, troi: { value: new THREE.Color() }, nangH: { value: new THREE.Vector3(0, 1, 0) }, nangM: { value: new THREE.Color() }, trangH: { value: new THREE.Vector3(.12, .78, -.62).normalize().multiplyScalar(.5).addScalar(.5) }, suongM: { value: new THREE.Color() }, suong: { value: new THREE.Vector2(62, 150) }, phaoP: this.U.phaoP, phaoM: this.U.phaoM, denNuoc: { value: 1 } };
    const mat = this._m(new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: DAO_NUOC_MA.v, fragmentShader: DAO_NUOC_MA.f })), lam = (P, D, I, ro) => { const g = this._g(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('tin', new THREE.BufferAttribute(new Float32Array(D), 3)); g.setIndex(I); g.computeBoundingSphere(); const m = new THREE.Mesh(g, mat); m.renderOrder = ro; this.s.add(m); return m; };
    const P = [], D = [], I = []; for (const z of [-130, -40, 40, 90]) for (const x of [-140, -45, 45, 140]) { P.push(x, -.06, z); D.push(0, 1, 0); } for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const a = i + j * 4; I.push(a, a + 4, a + 1, a + 1, a + 4, a + 5); } this.bien = lam(P, D, I, 1);
    const p2 = [], d2 = [], i2 = [], den = S ? S.den : [], sang = (x, z) => { let q = 0; for (const e of den) { const d = Math.hypot(e[0] - x, e[2] - z); if (d < e[3] * 1.3) q += (1 - d / e[3] / 1.3) * e[5] * (e[4] ? this.U.tetK.value : 1); } return Math.min(1, q); };
    for (const [cx, cz, rx, rz, rf, y] of [[-2.30, 1.00, 1.68, 1.44, daoHoAoR, S ? S.yAo : .6], [3.30, 1.48, 1.76, 1.48, daoHoSenR, S ? S.ySen : .7]]) { const b = p2.length / 3, n = 44, V = [0, .45, .8, .96, 1.07]; V.forEach((k, j) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, R = rf(a) * k, x = daoWX(cx + Math.cos(a) * rx * R), z = daoWZ(cz + Math.sin(a) * rz * R); p2.push(x, y, z); d2.push(1, Math.max(0, 1.04 - k), sang(x, z)); if (j && i2) { const q = b + (j - 1) * n, i1 = (i + 1) % n; i2.push(q + i, q + n + i1, q + n + i, q + i, q + i1, q + n + i1); } } }); }
    if (S) { const b = p2.length / 3, K = [-1, -.62, 0, .62, 1]; S.song.forEach(([z, y], j) => { const zl = z / DAO_W, r = (.56 + (zl > 4.2 ? (zl - 4.2) * .24 : 0)) * DAO_W; for (const k of K) { const x = daoWX(daoSuoiX(zl)) + k * r; p2.push(x, y, z); d2.push(2, 1 - Math.abs(k), sang(x, z)); } if (j) for (let i = 0; i < 4; i++) { const q = b + (j - 1) * 5 + i; i2.push(q, q + 5, q + 1, q + 1, q + 5, q + 6); } });
      if (S.thac) { const c = p2.length / 3; S.thac.forEach(([x, y, z, r], j) => { for (const k of [-1, -.35, .35, 1]) { p2.push(x + k * r, y, z); d2.push(3, k * .5 + .5, j * .9); } if (j) for (let i = 0; i < 3; i++) { const q = c + (j - 1) * 4 + i; i2.push(q, q + 4, q + 1, q + 1, q + 4, q + 5); } }); } }
    this.ho = lam(p2, d2, i2, 2);
  }

  // mây che chỗ chưa mở: mỗi cụm một lưới, tan ra bằng một số uP trong mã vẽ
  _cum(puffs, cx, cz) {
    const ds = puffs.map(([x, y, z, sx, sy], i) => ['dao_may' + i % 2, x - cx, y, z - cz, i * 1.9, sx, sy]), co = this.S && typeof LUOI !== 'undefined' && LUOI.dao_may0, mat = this._m(new THREE.MeshLambertMaterial({ color: 0xffffff })); let g;
    if (co) g = daoGop(ds); else { g = new THREE.BufferGeometry(); const b = new THREE.SphereGeometry(1, 10, 7), n = b.attributes.position.count, P = new Float32Array(n * 3 * ds.length), N = new Float32Array(n * 3 * ds.length), I = []; ds.forEach((d, k) => { for (let i = 0; i < n; i++) { P.set([d[1] + b.attributes.position.getX(i) * d[5], d[2] + b.attributes.position.getY(i) * d[6], d[3] + b.attributes.position.getZ(i) * d[5]], (k * n + i) * 3); N.set([b.attributes.normal.getX(i), b.attributes.normal.getY(i), b.attributes.normal.getZ(i)], (k * n + i) * 3); } for (const q of b.index.array) I.push(q + k * n); }); b.dispose(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(I); g.computeBoundingSphere(); }
    const n = g.attributes.position.count, moi = n / ds.length, A = new Float32Array(n * 3); let v = 0; ds.forEach((d, k) => { const m = co ? hinhLuoi(d[0]).attributes.position.count : moi; for (let i = 0; i < m; i++, v++) A.set([d[1], d[2], d[3]], v * 3); }); g.setAttribute('tam', new THREE.BufferAttribute(A, 3)); g.boundingSphere.radius += 9;
    const uP = { value: 0 }; mat.onBeforeCompile = s => { s.uniforms.uP = uP; s.uniforms.gio = CL.gio; s.uniforms.demK = this.U.demK; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 tam; uniform float uP, gio; varying float vY;').replace('#include <begin_vertex>', `#include <begin_vertex>
vec3 l = position - tam; vY = l.y; float e = 1. - pow(1. - uP, 3.), a = atan(tam.z, tam.x + .01) + e * .95; transformed = tam + l * (1. + sin(gio * .9 + tam.x + tam.z) * .03) * max(.02, 1. + sin(uP * 3.14) * .2 - e); transformed += vec3(cos(a), .42, sin(a)) * e * 7.5; transformed.y += sin(gio * .8 + tam.x * .7 + tam.z) * .12;`); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vY; uniform float demK;').replace('#include <color_fragment>', 'diffuseColor.rgb *= mix(vec3(.72, .78, .9), vec3(1.), smoothstep(-.9, .5, vY)) * mix(vec3(1.), vec3(1.5, 1.05, .5), demK);'); }; mat.customProgramCacheKey = () => 'daomay';
    const q = new THREE.Mesh(this._g(g), mat); q.position.set(cx, 0, cz); q.userData = { uP, mat, k: 1 }; this.s.add(q); return q;
  }
  _dungMay() {
    const y = (x, z) => Math.max(.3, daoWY(x, z)); for (const m of this.moc) { const P = []; for (let i = 0; i < 7; i++) { const a = i * 2.4, r = i ? 1.5 + (i % 3) * .55 : 0; P.push([m.wx + Math.cos(a) * r, m.wy + 1.35 + (i % 3) * .55 + (i ? 0 : 1), m.wz + .5 + Math.sin(a) * r * .8, 1.8 + (i % 2) * .4, 1.2 + (i % 3) * .2]); } this.suong.push(this._cum(P, m.wx, m.wz)); }
    const d = this.daPos, Q = []; for (let i = 0; i < 12; i++) { const a = i * 2.1, r = i ? 2 + (i % 4) * 1.3 : 0; Q.push([d.wx + Math.cos(a) * r, d.wy + 1.5 + (i % 5) * 1.7, d.wz + Math.sin(a) * r * .8, 2.4 + (i % 2) * .6, 1.7]); } this.suongDa = this._cum(Q, d.wx, d.wz);
    const V = [null, [[1.6, 4.3], [3.6, 1.7], [5.8, 4.1], [7.1, 5.0], [7.9, .6], [4.4, 3.2], [6.6, 2.2], [2.4, 3.0], [4.2, 5.1], [9.2, .9], [2.6, .6], [5.1, .8]], [[5.0, -2.4], [1.8, -3.5], [-2.5, -4.6], [1.4, -6.3], [-.5, -3.6], [3.6, -4.4], [-4.2, -5.6], [4.4, -6.2], [6.6, -4.4], [-2.6, -6.6], [3.2, -2.4], [-.6, -5.4]]];
    for (let v = 1; v < 3; v++) { const P = []; V[v].forEach(([x, z], i) => { for (let k = 0; k < 2; k++) P.push([daoWX(x) + (k ? 1.7 : -.8), y(x, z) + 1.5 + (i % 3) * .9 + k * .8, daoWZ(z) + (k ? 1.1 : -.5), 3.3 + (i % 2) * .7, 2.1]); }); const c = DAO_VUNG[v]; this.suongVung[v] = this._cum(P, daoWX(c.x), daoWZ(c.z)); }
  }

  // hạt bay: cánh hoa, đom đóm, bụi nắng. Đường bay tính trong mã vẽ, chạm đất theo ảnh cao độ
  _dungHat() {
    let sd = 4242; const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; }, lam = (n, f, vs, fs, u) => { const P = new Float32Array(n * 3), D = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const [p, d] = f(i); P.set(p, i * 3); D.set(d, i * 4); } const g = this._g(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('d', new THREE.BufferAttribute(D, 4)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4); const U = Object.assign({ gio: CL.gio, anhCao: { value: this.anhCao }, o: this.nuocU.o, moV: { value: new THREE.Vector3(1, 1, 1) }, man: { value: 1 }, op: { value: 1 } }, u), m = new THREE.Points(g, this._m(new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: u && u.cong ? THREE.AdditiveBlending : THREE.NormalBlending, vertexShader: `uniform sampler2D anhCao; uniform vec4 o; uniform vec3 moV; uniform float gio, man, op; attribute vec4 d; varying vec4 vC; varying float vQ; float dat(vec2 p) { return max(0., texture2D(anhCao, (p - o.xy) * o.zw).r); } void main() { ${vs} vec4 mv = viewMatrix * vec4(p, 1.); float mo = d.x < .5 ? moV.x : d.x < 1.5 ? moV.y : moV.z; vC.a *= op * mo; gl_PointSize = vC.a < .01 ? 0. : co * man / max(-mv.z, 10.); gl_Position = projectionMatrix * mv; }`, fragmentShader: `varying vec4 vC; varying float vQ; void main() { vec2 q = gl_PointCoord - .5; ${fs}
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }))); m.renderOrder = 6; this.s.add(m); m.U = U; return m; };
    const nhe = this.nhe ? .5 : 1, cho = i => { const v = i % 3, b = DAO_BAI[v]; return [v, daoWX(b.x0 - .6 + R() * (b.x1 - b.x0 + 1.2)), daoWZ(b.z0 - .5 + R() * (b.z1 - b.z0 + 1))]; };
    for (let i = 0; i < 120; i++) this.ttInfo.push({ v: i % 3, ph: R() * 6.28, sp: .35 + R() * .55 });
    // cánh đào (hồng) và cánh mai (vàng) rơi nghiêng theo gió
    this.hoaBay = lam(210 * nhe | 0, i => { const [v, x, z] = cho(i); return [[x, R(), z], [v, R(), v === 1 ? 1 : R() < .12 ? 1 : 0, R()]]; }, `float s = fract(position.y + gio * (.045 + d.w * .035)); vec3 p = vec3(position.x + sin(gio * .8 + d.y * 40.) * .7 + s * 2.2, 0., position.z + cos(gio * .6 + d.y * 23.) * .5); p.y = dat(p.xz) + .15 + (1. - s) * 7.5; vC = vec4(d.z > .5 ? vec3(1., .66, .08) : mix(vec3(.93, .22, .4), vec3(1., .5, .62), d.w), smoothstep(0., .08, s) * (1. - smoothstep(.93, 1., s))); vQ = gio * (1.5 + d.w * 2.) + d.y * 30.; float co = 185.;`, `float c = cos(vQ), s = sin(vQ); q = mat2(c, -s, s, c) * q; q.y /= .45 + .4 * abs(sin(vQ * .7)); float r = length(q * vec2(1., 1.)) + q.x * .28; if (r > .36) discard; gl_FragColor = vec4(vC.rgb * (.8 + q.x), vC.a * .95);`);
    this.ttMesh = lam(150 * nhe | 0, i => { const [v, x, z] = cho(i); return [[x, R(), z], [v, R(), R(), R()]]; }, `vec3 p = position; p.xz += vec2(sin(gio * (.3 + d.y * .4) + d.z * 30.), cos(gio * (.25 + d.w * .4) + d.y * 20.)) * 1.3; p.y = dat(p.xz) + .5 + position.y * 3.2 + sin(gio * .7 + d.z * 9.) * .4; float nh = pow(.5 + .5 * sin(gio * (1.1 + d.w) + d.y * 50.), 3.); vC = vec4(d.x > 1.5 ? vec3(1., .5, .15) : vec3(.72, 1., .28), nh); vQ = 0.; float co = 150.;`, `float r = length(q); float a = (1. - smoothstep(.02, .16, r)) + (1. - smoothstep(.05, .5, r)) * .28; gl_FragColor = vec4(vC.rgb * a * vC.a * 1.4, 1.);`, { cong: 1 });
    // đèn trời thả lên đêm Tết
    this.denTroi = lam(26, i => { const [v, x, z] = cho(i); return [[x, R(), z], [v, R(), R(), R()]]; }, `float s = fract(position.y + gio * (.016 + d.w * .01)); vec3 p = vec3(position.x + sin(gio * .25 + d.y * 20.) * 1.5 + s * 5., 0., position.z + cos(gio * .2 + d.z * 20.) * 1.2); p.y = 1.5 + d.z * 2. + s * 19.; vC = vec4(vec3(1., .46, .13), smoothstep(0., .1, s) * (1. - smoothstep(.75, 1., s))); vQ = d.y; float co = 620.;`, `vec2 e = q * vec2(1.25, 1.); float th = (1. - smoothstep(.17, .2, length(vec2(e.x * (1. + e.y * .5), e.y * .82)))); float a = (1. - smoothstep(.1, .5, length(q))) * .3; vec3 c = mix(vec3(1.3, .62, .2), vec3(1.5, 1.05, .5), smoothstep(.02, .17, q.y)) * th + vC.rgb * a * (1. - th); gl_FragColor = vec4(c, max(th, a) * vC.a);`);
  }

  // bầu trời chỉ dùng khi đứng dưới gốc đa nhìn lên: một tấm phủ kín, trăng sao mây tính trong mã vẽ
  _dungTroi() {
    const n = this.nuocU, u = this.troiU = { tren: n.troi, chan: n.suongM, demK: this.U.demK, trangV: { value: new THREE.Vector4(.3, .56, .04, 1) }, nangH: n.nangH, nangM: n.nangM, gio: CL.gio, anhVan: { value: vanDat() }, phaoP: this.U.phaoP, phaoM: this.U.phaoM, mat: { value: this.cam.matrixWorld }, cx: { value: new THREE.Vector2(1, 1) }, goc: { value: this.cam.position } };
    const m = new THREE.Mesh(this._g(new THREE.PlaneGeometry(2, 2)), this._m(new THREE.ShaderMaterial({ uniforms: u, depthWrite: false, vertexShader: 'uniform mat4 mat; uniform vec2 cx; uniform vec4 trangV; varying vec3 vD; varying float vT; void main() { vD = (mat * vec4(position.x * cx.x, position.y * cx.y, -1., 0.)).xyz; vT = dot(vD, trangV.xyz * 2. - 1.); gl_Position = vec4(position.xy, .99999, 1.); }', fragmentShader: `varying vec3 vD; varying float vT; uniform vec3 tren, chan, nangH, nangM, goc; uniform float demK, gio; uniform sampler2D anhVan; uniform vec4 phaoP[2]; uniform vec3 phaoM[2];
#define NH (nangH * 2. - 1.)
void main() { vec3 d = normalize(vD); float h = max(0., d.y); vec3 c = mix(chan, tren, 1. - exp(-h * 4.2)); float t = vT / length(vD);
  c += nangM * (pow(max(0., dot(d, normalize(vec3(NH.x, .16, -abs(NH.z))))), 9.) * .16) * (1. - demK);
  if (demK > .3) { vec2 g = vec2(atan(d.x, -d.z), d.y) * 62., k = floor(g); float q = fract(sin(dot(k, vec2(12.99, 78.23))) * 43758.5); vec2 f = fract(g) - .5 - (vec2(fract(q * 91.), fract(q * 53.)) - .5) * .6; c += vec3(.85, .92, 1.) * step(.86, q) * (1. - smoothstep(.02, .11 + .08 * fract(q * 17.), length(f))) * smoothstep(.02, .16, d.y) * demK * (.55 + .45 * sin(gio * (1. + q * 2.) + q * 80.)); float dia = smoothstep(.99925, .9994, t), l = texture2D(anhVan, d.xy * 2.4, 1.).b; c = mix(c, vec3(1., .95, .8) * (.6 + l * .62), dia * demK); float gt = acos(clamp(t, -1., 1.)), nt = texture2D(anhVan, d.xy * .6 + gio * .004, 1.5).b, vt = gt + (nt - .5) * .1; c += (vec3(.62, .76, 1.) * exp(-gt * gt * 60.) * .3 + vec3(.05, .085, .2) * exp(-gt * 5.) + vec3(.5, .26, .1) * smoothstep(.07, 0., abs(vt - .19)) * .2) * demK * (1. - dia); }
  vec2 m = d.xz / (d.y + .22); float a = texture2D(anhVan, m * .05 + gio * .0012, 2.5).b * .6 + texture2D(anhVan, m * .13 - gio * .0008, 1.5).b * .4, may = smoothstep(.5, .74, a) * smoothstep(.03, .2, d.y); c = mix(c, mix(vec3(1.), vec3(.24, .3, .5), demK) * mix(.9, 1.05, a), may * mix(.62, .4, demK));
  for (int i = 0; i < 2; i++) if (phaoP[i].w > .01) { float q = max(0., dot(d, normalize(phaoP[i].xyz - goc))); c += phaoM[i] * phaoP[i].w * (pow(q, 40.) * .22 + pow(q, 8.) * .07) * (1. + may * 1.2); }
  gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` }))); m.frustumCulled = false; m.renderOrder = -10; m.visible = false; this.s.add(m); this.troi = m;
  }

  _dungDau() { // vòng chỉ ải nên đánh, ngôi sao trên ải, bóng chân thú
    const vg = this._g(new THREE.PlaneGeometry(1, 1)), vm = this._m(new THREE.ShaderMaterial({ uniforms: { gio: CL.gio }, transparent: true, depthWrite: false, vertexShader: 'varying vec2 u; void main() { u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 u; uniform float gio; void main() { float r = length(u), a = atan(u.y, u.x), v = (1. - smoothstep(0., .1, abs(r - .8))) * (.55 + .45 * smoothstep(-.2, .5, sin(a * 8. - gio * 2.2))), s = (1. - smoothstep(.2, 1., r)) * .22; gl_FragColor = vec4(mix(vec3(1., .5, .06), vec3(1., .86, .36), v), max(v, s)); }' }));
    const g = new THREE.Group(), vong = new THREE.Mesh(vg, vm); vong.rotation.x = -Math.PI / 2; vong.scale.setScalar(4.4); vong.position.y = .3; vong.renderOrder = 4; g.add(vong); let sao; if (this.S && LUOI.dao_sao) { sao = new THREE.Mesh(hinhLuoi('dao_sao'), this._m(matDat({ vai: 1.4, rung: 0 }))); } else sao = new THREE.Mesh(this._g(new THREE.SphereGeometry(.4, 10, 8)), this._m(new THREE.MeshLambertMaterial({ color: 0xffc83a, emissive: 0xc07a10 }))); g.add(sao); this.goi = { g, vong, sao }; this.s.add(g);
    this._gVong = this._g(new THREE.RingGeometry(.24, .36, 24)); this._mVong = this._m(new THREE.MeshBasicMaterial({ color: 0xe6ffff, transparent: true, opacity: .58, side: THREE.DoubleSide, depthWrite: false })); this._gBong = this._g(new THREE.PlaneGeometry(1.15, 1.15));
    this._mBong = this._m(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 u; void main() { u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 u; void main() { float a = max(0., 1. - length(u)); gl_FragColor = vec4(.1, .07, .12, a * (2. - a) * .5); }' }));
  }
  _taoThuTam(i) { const m = new THREE.Mesh(this._gTam || (this._gTam = this._g(new THREE.SphereGeometry(.24, 12, 10))), this._m(new THREE.MeshLambertMaterial({ color: [0xe8643c, 0x3eb0d4, 0x5cb848, 0xf2c238, 0x9b6ed8, 0xd98448][i % 6] }))), g = new THREE.Group(); m.position.y = .22; g.add(m); return g; }
  _caoMatNuoc(x, z) { const f = daoNuocInfo(x, z); if (f.loai === 'ao') return this._yAo || .8; if (f.loai === 'sen') return this._ySen || .9; if (f.loai === 'song' && this.S) { const S = this.S.song, i = daoKep((z * DAO_W - S[0][0]) / (S[1][0] - S[0][0]), 0, S.length - 1) | 0; return S[i][1]; } return Math.max(-.04, daoWY(x, z) + .22); }

  nangCapThu3D() {
    if (!this.mo_) return;
    this.thuDi.forEach((p, idx) => { if (!p.con) this._ganCon3D(p, idx); });
  }

  _loaiDiaHinhThu(p) {
    const id = p.id || '', el = p.el || '';
    if (['thung', 'roinuoc', 'thoiloi', 'muc', 'trau', 'rua', 'gieng'].includes(id) || el === 'nuoc') return 'nuoc';
    if (['dieu', 'co', 'vere', 'den', 'matna', 'loa', 'phongdat'].includes(id) || el === 'gio' || el === 'ma') return 'bay';
    return 'dat';
  }

  _ganBacThang(wx, wz) {
    for (let i = 0; i < this._bacThangPts.length; i++) {
      const bt = this._bacThangPts[i];
      if (Math.hypot(wx - bt[0], wz - bt[1]) < 1.25) return true;
    }
    return false;
  }

  _viTriThuTot(x, z, boId = null, giuDuong = true, kieu = 'dat') {
    const wx = daoWX(x), wz = daoWZ(z);
    if (kieu === 'bay') {
      // Thú bay lượn tự do trên mọi địa hình trong phạm vi đảo (chỉ tránh chồng nhau)
      if (Math.abs(x) > 9.4 || z < -6.8 || z > 6.2) return false;
      for (const o of this.thuDi) {
        if (o.id === boId) continue;
        if (Math.hypot(wx - daoWX(o.x), wz - daoWZ(o.z)) < 2.6) return false;
      }
      return true;
    }
    if (kieu === 'nuoc') {
      // Thú thủy tự do bơi lội khắp 2 hồ lớn thoáng đãng (Ao Làng, Đầm Sen) và Sông Làng!
      const inf = daoNuocInfo(x, z);
      if (!inf.nuoc || inf.loai === 'bien') return false;
      for (const o of this.thuDi) {
        if (o.id === boId) continue;
        if (Math.hypot(wx - daoWX(o.x), wz - daoWZ(o.z)) < 1.8) return false;
      }
      return true;
    }
    // Thú đất / núi: đứng vững trên đất liền, TUYỆT ĐỐI tránh vách núi dựng đứng (> 36 độ) trừ khi đi đúng trên đường bậc thang!
    if (!datLienAnToan(wx, wz, 0.82, 0.16)) return false;
    const onStairs = this._ganBacThang(wx, wz);
    if (!onStairs && daoDoDoc(x, z) > 0.58) return false;
    for (const v of this.vatDat) {
      if (v.loai === 'bui') continue;
      if (Math.hypot(wx - v.wx, wz - v.wz) < v.r + 0.85) return false;
    }
    if (giuDuong && !onStairs) {
      for (let i = 0; i < this._duongPts.length; i += 2) {
        const dp = this._duongPts[i];
        if (Math.hypot(wx - dp[0], wz - dp[1]) < 1.05) return false;
      }
    }
    for (const o of this.thuDi) {
      if (o.id === boId) continue;
      if (Math.hypot(wx - daoWX(o.x), wz - daoWZ(o.z)) < 3.0) return false;
      if (Math.hypot(wx - daoWX(o.gx), wz - daoWZ(o.gz)) < 2.5) return false;
    }
    return true;
  }

  _duongThuAnToan(ax, az, bx, bz, id, kieu) {
    if (kieu === 'bay') return this._viTriThuTot(bx, bz, id, false, 'bay');
    const steps = 5;
    for (let k = 1; k <= steps; k++) {
      const u = k / steps;
      const mx = ax + (bx - ax) * u, mz = az + (bz - az) * u;
      if (!this._viTriThuTot(mx, mz, id, false, kieu)) return false;
    }
    return true;
  }

  dongBoThu(ds) {
    if (!this.mo_) return;
    const chon = ds.slice(0, 8);
    const key = chon.map(p => p.id + '_' + (p.evo || 0) + '_' + (p.el || '')).join(',');
    if (key === this.thuKey) {
      this.nangCapThu3D();
      return;
    }
    this.thuKey = key;

    for (const p of this.thuDi) {
      if (p.con) { try { p.con.huy(); } catch (_) {} }
      this.s.remove(p.grp);
    }
    this.thuDi = [];

    const BAI_DEP = [
      [[-7.3, 3.6], [-5.9, 2.3], [-4.8, 4.7], [-6.4, -1.7], [-2.9, 2.9]],
      [[2.4, 4.0],  [4.9, 2.4],  [6.9, 3.5],  [5.4, 4.8],   [7.5, 0.9]],
      [[4.6, -2.2], [1.4, -3.2], [-2.0, -4.4],[1.4, -5.6],  [2.6, -3.3]],
    ];
    const HO_DEP = [
      [[-1.3, 0.8], [-2.6, 1.4], [-0.1, 2.0], [0.1, 4.2]],
      [[2.7, 1.3],  [4.1, 1.9],  [3.5, 2.3],  [0.2, 0.8]],
      [[2.8, 1.8],  [-1.4, 1.5], [0.0, 1.0],  [4.0, 1.3]],
    ];
    const demV = [0, 0, 0];

    chon.forEach((p, idx) => {
      const q = p.que == null ? 0 : p.que;
      const kieu = this._loaiDiaHinhThu(p);
      const b = DAO_BAI[q] || DAO_BAI[0];
      const presets = kieu === 'nuoc' ? (HO_DEP[q] || HO_DEP[0]) : (BAI_DEP[q] || BAI_DEP[0]);
      let x = presets[demV[q] % presets.length][0], z = presets[demV[q] % presets.length][1];
      demV[q]++;
      if (!this._viTriThuTot(x, z, p.id, kieu === 'dat', kieu)) {
        let found = false;
        if (kieu === 'nuoc') {
          for (const pt of presets) {
            if (this._viTriThuTot(pt[0], pt[1], p.id, false, 'nuoc')) { x = pt[0]; z = pt[1]; found = true; break; }
          }
          if (!found) { x = daoSuoiX(1.2 + idx * 0.45); z = 1.2 + idx * 0.45; found = true; }
        } else {
          for (let tr = 0; tr < 48; tr++) {
            const rx = b.x0 + 0.5 + ((tr * 19 + idx * 7) % 37) / 37 * (b.x1 - b.x0 - 1.0);
            const rz = b.z0 + 0.5 + ((tr * 13 + idx * 11) % 31) / 31 * (b.z1 - b.z0 - 1.0);
            if (this._viTriThuTot(rx, rz, p.id, tr < 24, kieu)) { x = rx; z = rz; found = true; break; }
          }
          if (!found) {
            for (let tr = 0; tr < 36; tr++) {
              const rx = b.x0 + 0.5 + ((tr * 17 + idx * 5) % 29) / 29 * (b.x1 - b.x0 - 1.0);
              const rz = b.z0 + 0.5 + ((tr * 11 + idx * 3) % 23) / 23 * (b.z1 - b.z0 - 1.0);
              if (datLienAnToan(daoWX(rx), daoWZ(rz), 0.7, 0.16) && daoDoDoc(rx, rz) < 0.85) { x = rx; z = rz; break; }
            }
          }
        }
      }
      const wx = daoWX(x), wz = daoWZ(z);
      const wy = kieu === 'nuoc' ? this._caoMatNuoc(x, z) : Math.max(0.24, daoWY(x, z));

      const grp = new THREE.Group();
      grp.position.set(wx, wy, wz);

      // thú nước có vòng gợn, thú cạn và thú bay có bóng mềm dưới chân (lưới và ảnh dùng chung)
      let bong = null, vongNuoc = null;
      if (kieu === 'nuoc') { vongNuoc = new THREE.Mesh(this._gVong, this._m(this._mVong.clone())); vongNuoc.rotation.x = -Math.PI / 2; vongNuoc.position.y = 0.03; grp.add(vongNuoc); }
      else { bong = new THREE.Mesh(this._gBong, this._mBong); bong.rotation.x = -Math.PI / 2; bong.position.y = 0.06; grp.add(bong); }

      const holder = new THREE.Group();
      holder.position.y = kieu === 'bay' ? 1.15 : 0;
      grp.add(holder);
      this.s.add(grp);

      const rec = {
        id: p.id, evo: p.evo || 0, que: q, el: p.el || '', kieu,
        x, z, wx, wz, wy, gx: x, gz: z,
        cho: 0.6 + (idx % 4) * 0.55,
        buoc: idx * 1.3,
        nhay: 0,
        yaw: 20 + idx * 45,
        grp, holder, bong, vongNuoc, con: null, tam: null,
      };
      if (!this._ganCon3D(rec, idx)) {
        rec.tam = this._taoThuTam(idx);
        holder.add(rec.tam);
      }
      this.thuDi.push(rec);
    });
  }

  _ganCon3D(p, idx) {
    const k = p.id + (p.evo || '');
    if (p.con || typeof Con === 'undefined' || typeof LUOI === 'undefined' || !LUOI[k]) return false;
    try {
      if (p.tam) { p.holder.remove(p.tam); p.tam = null; }
      const con = new Con({ id: p.id, evo: p.evo, side: 0, i: idx % 3, lv: 1 }, p.holder, 3);
      con.g.position.set(0, 0, 0);
      con.yaw = p.yaw;
      con.apTu();
      p.con = con;
      p.holder.scale.setScalar(0.54);
      return true;
    } catch (e) {
      console.warn('thu3d map', k, e);
      return false;
    }
  }

  co(w, h) {
    if (!this.mo_) return;
    w = Math.max(8, Math.round(w));
    h = Math.max(8, Math.round(h));
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.r.setSize(w, h, false);
    this.cam.aspect = w / h;
    this.cam.updateProjectionMatrix();
  }

  keo(dx, dy, vw, vh) {
    const he = this.c.dist / Math.max(240, vh) * 0.92;
    this.c.gx = Math.min(8.6, Math.max(-8.6, this.c.gx - dx * he));
    this.c.gz = Math.min(6.6, Math.max(-6.8, this.c.gz - dy * he));
    this.c.tx = this.c.gx;
    this.c.tz = this.c.gz;
    this.c.vx = -dx * he;
    this.c.vz = -dy * he;
  }

  thaKeo() { this.c.keo = 0; }

  phong(he) { this.c.gDist = Math.min(24.5, Math.max(10.2, this.c.gDist * he)); }

  toi(x, z, dist) {
    this.c.gx = Math.min(8.6, Math.max(-8.6, x));
    this.c.gz = Math.min(6.6, Math.max(-6.8, z));
    this.c.vx = this.c.vz = 0;
    if (dist != null) this.c.gDist = Math.min(24.5, Math.max(10.2, dist));
  }

  ngay(x, z, dist) {
    this.toi(x, z, dist);
    this.c.tx = this.c.gx;
    this.c.tz = this.c.gz;
    this.c.dist = this.c.gDist;
  }

  nhayThu(id) { const p = this.thuDi.find(u => u.id === id); if (p) p.nhay = 1; }

  // ---- mây tan khi mở ải ----
  xuaMay(req = {}) {
    if (!this.mo_) return; const ais = Array.isArray(req.ais) ? req.ais : [], vs = Array.isArray(req.vungs) ? req.vungs : []; let f = null, xa = 15.2;
    const them = (k, id, m, x, y, z, big) => { if (!m || this.xuaList.some(q => q.k === k && q.id === id)) return; m.visible = true; m.userData.k = 1; m.userData.uP.value = 0; this.xuaList.push({ k, id, m, t: 0, dur: big ? 2.15 : 1.75 }); this.xuaFx.push({ t: 0, dur: big ? 2.1 : 1.7 }); if (this.tet) for (let i = 0; i < (big ? 3 : 1); i++) this.phao3D.ban(x + (i - 1) * (big ? 3 : 0), y + 6 + i, z - 1, { R: big ? 3.4 : 2.4, cao: 5, song: 2 }); };
    for (const v of vs) if (this.suongVung[v] && DAO_VUNG[v]) { const d = DAO_VUNG[v]; them('vung', v, this.suongVung[v], daoWX(d.x), Math.max(.6, daoWY(d.x, d.z)), daoWZ(d.z), true); f = d; xa = 17.5; }
    for (const i of ais) { const m = this.moc[i]; if (m) { them('ai', i, this.suong[i], m.wx, m.wy, m.wz, false); if (!f) f = m; } }
    if (req.da) { them('da', 'da', this.suongDa, this.daPos.wx, this.daPos.wy, this.daPos.wz, false); if (!f) f = this.daPos; } if (f) this.toi(f.x, f.z, xa);
  }
  _buocMay(s) {
    const L = this.xuaList; for (let i = L.length - 1; i >= 0; i--) { const x = L[i]; x.t += s; const p = Math.min(1, x.t / x.dur); x.m.userData.uP.value = p; x.m.visible = p < .99; if (p >= 1) { x.m.visible = false; x.m.userData.k = 0; L.splice(i, 1); } } for (let i = this.xuaFx.length - 1; i >= 0; i--) { const f = this.xuaFx[i]; f.t += s; if (f.t >= f.dur) this.xuaFx.splice(i, 1); }
    const dang = m => L.some(x => x.m === m), dat = (m, che) => { if (!m || dang(m)) return; const u = m.userData; u.k += ((che ? 1 : 0) - u.k) * Math.min(1, s * 6); u.uP.value = 1 - u.k; m.visible = u.k > .03; }; for (let i = 0; i < 12; i++) dat(this.suong[i], !this._moAi[i]); dat(this.suongDa, !this._daMo); for (let v = 1; v < 3; v++) dat(this.suongVung[v], !this._moVung[v]);
  }

  _apTroi(tr, ngay) {
    const k = ngay ? 1 : .1, c = this._c, lc = (a, h) => { a.lerp(c.setHex(h), k); }, n = this.nuocU; lc(this.s.background, tr.fog); lc(this.s.fog.color, tr.fog); n.suongM.value.copy(this.s.fog.color); lc(n.sau.value, tr.sea); lc(n.nong.value, tr.sea2); lc(n.bot.value, tr.foam); lc(n.troi.value, tr.sky); lc(this.hemi.color, tr.hSky); lc(this.hemi.groundColor, tr.hGnd); lc(this.sun.color, tr.sCol); lc(this.rim.color, tr.rimCol); this.hemi.intensity += (tr.hI - this.hemi.intensity) * k; this.sun.intensity += (tr.sI - this.sun.intensity) * k; this.rim.intensity += (tr.rimI - this.rim.intensity) * k; this.nightF += (tr.night - this.nightF) * k; if (Math.abs(this.nightF - tr.night) < .004) this.nightF = tr.night;
    const p = this.sun.position, [x, y, z] = tr.sPos, d = Math.hypot(p.x - x, p.y - y, p.z - z); if (d > .05 || ngay) { const q = ngay || d < .6 ? 1 : .12; p.x += (x - p.x) * q; p.y += (y - p.y) * q; p.z += (z - p.z) * q; this.r.shadowMap.needsUpdate = true; n.nangH.value.copy(p).normalize().multiplyScalar(.5).addScalar(.5); } n.nangM.value.copy(this.sun.color).multiplyScalar(this.sun.intensity * .32 * (1 - this.nightF * .8)); this.U.demK.value = Math.max(this.nightF, tr.lantern * .18);
  }

  buoc(dt, st = {}) {
    if (!this.mo_) return; const ms = Math.min(dt, 50), s = ms * .001, c = this.c; this.t += s; CL.gio.value = this.t; this.dem = st.dem ? 1 : 0; this.gio = st.gio != null ? st.gio : 12; this.tet = st.tet == null ? 1 : st.tet ? 1 : 0;
    if (!c.keo) { if (Math.abs(c.vx) + Math.abs(c.vz) > .002) { c.gx = daoKep(c.gx + c.vx * s * 14, -8.6, 8.6); c.gz = daoKep(c.gz + c.vz * s * 14, -6.8, 6.6); const d = Math.pow(.86, dt / 16); c.vx *= d; c.vz *= d; } const k = 1 - Math.pow(.001, s); c.tx += (c.gx - c.tx) * k; c.tz += (c.gz - c.tz) * k; } c.dist += (c.gDist - c.dist) * (1 - Math.pow(.0005, s));
    const leo = this.leo = st.leo != null ? Math.max(0, st.leo) : -1; let x, y, z, D; this.troi.visible = leo >= 0; if (this.goi) this.goi.g.visible = leo < 0; if (leo >= 0 && !this.laDa) this._dungLaDa(); if (this.laDa) this.laDa.visible = leo >= 0;
    if (leo >= 0) { // leo Cây Đa: máy quay đi vòng lên theo từng cụm cành
      const dp = this.daPos, c2 = this.cd || (this.cd = { a: -.5, h: 1.2, moi: 1 }), k = c2.moi ? .6 : 1 - Math.pow(.02, s), an = -.1 + .5 * Math.sin(leo * 1.1), hn = 1.75 + Math.min(leo, 11) * .58; c2.a += (an - c2.a) * k; c2.h += (hn - c2.h) * k; c2.moi = 0;  x = dp.wx; z = dp.wz - .5; y = dp.wy + 3.15 + (c2.h - 1.75) * .62; D = 13.2 * Math.max(1, 1.62 / this.cam.aspect); const a = c2.a + Math.sin(this.t * .13) * .02; this.cam.position.set(x + Math.sin(a) * D, dp.wy + c2.h + .55, z + Math.cos(a) * D); this.cam.lookAt(x + .35, y, z); this.cam.updateMatrixWorld(); const e = this.cam.projectionMatrix.elements; this.troiU.cx.value.set(1 / e[0], 1 / e[5]);
      { const sa = Math.sin(an), ca = Math.cos(an), q = -hn + 2.6 + (hn - 1.75) * .62, l = Math.hypot(D, q), R = -.84 / e[0], V = .6 / e[5], fx = -sa * D / l, fy = q / l, fz = -ca * D / l; const tx = fx + ca * R + sa * fy * V, ty = fy + D / l * V, tz = fz - sa * R + ca * fy * V, tl = Math.hypot(tx, ty, tz); this.troiU.trangV.value.set(tx / tl * .5 + .5, ty / tl * .5 + .5, tz / tl * .5 + .5, 1); } // trăng treo góc trái trên, cạnh tán
    } else { const pitch = .74; x = daoWX(c.tx); z = daoWZ(c.tz); const yd = Math.max(.3, daoWY(c.tx, c.tz)) * .82 + .45; D = c.dist * 1.58; this._yc = this._yc == null || Math.abs(yd - this._yc) > 9 ? yd : this._yc + (yd - this._yc) * (1 - Math.pow(.002, s)); y = this._yc; this.cam.position.set(x, y + Math.sin(pitch) * D, z + Math.cos(pitch) * D); this.cam.lookAt(x, y, z); this.cam.updateMatrixWorld(); }
    this._apTroi(daoTroi(this.gio, this.dem), false); const nf = this.nightF, mo = st.mo || [], co = Array.isArray(st.mo) && st.mo.length >= 12; for (let i = 0; i < 12; i++) this._moAi[i] = co ? !!mo[i] : true; this._moVung[1] = co ? !!(mo[4] || mo[5] || mo[6] || mo[7]) : true; this._moVung[2] = co ? !!(mo[8] || mo[9] || mo[10] || mo[11]) : true; this._daMo = st.daMo != null ? !!st.daMo : true; this._buocMay(s);
    const may = nf > .5 ? 0x8ea4d6 : 0xffffff; for (const m of [...this.suong, this.suongDa, this.suongVung[1], this.suongVung[2]]) if (m.visible) m.material.color.lerp(this._c.setHex(may), .12);
    for (let v = 0; v < 3; v++) this.tetVung[v].visible = !!this.tet && this._moVung[v]; this.U.tetK.value = this.tet; for (const m of [this.hoaBay, this.ttMesh, this.denTroi]) { m.U.moV.value.set(1, this._moVung[1] ? 1 : 0, this._moVung[2] ? 1 : 0); m.U.man.value = this.h / 418 / Math.tan(this.cam.fov * Math.PI / 360) * .32; }
    this.hoaBay.visible = !!this.tet; this.hoaBay.U.op.value = 1 - nf * .35; this.ttMesh.visible = nf > .3; this.ttMesh.U.op.value = nf; this.denTroi.visible = !!this.tet && nf > .4; this.denTroi.U.op.value = nf;
    // pháo hoa: đêm Tết bắn từng đợt phía trên chỗ đang nhìn; ngày thì thôi
    const ph = this.phao3D; ph.u.man.value.set(this.w, this.h); ph.u.net.value = 1.5 * this.h / 418; if (this.tet && !st.it && nf > (leo >= 0 ? .1 : .45)) { ph.cho -= s; if (ph.cho <= 0) { const dot = (this._dot = (this._dot || 0) + 1) % 9; ph.cho = dot === 0 ? 2.6 : dot % 3 === 0 ? .32 : .75 + Math.random() * .9; if (leo >= 0) { const r = this.cd.a, e = (Math.random() - .42) * 15, f = 7 + Math.random() * 12; ph.ban(x + Math.cos(r) * e - Math.sin(r) * f, this.daPos.wy + 5.2 + Math.random() * 3.6 + Math.min(leo, 8) * .5, z - Math.sin(r) * e - Math.cos(r) * f, { R: 2.3 + Math.random() * 2, cao: 8, song: 2 + Math.random() * .7 }); } else { const a = (Math.random() - .5) * D * .62, b = -(.05 + Math.random() * .42) * D; ph.ban(x + a, y + 4.5 + Math.random() * 3 - b * .1, z + b, { R: 2.2 + Math.random() * 1.9 + D * .03, cao: 7, song: 1.9 + Math.random() * .7 }); } } } ph.buoc(s);
    const m = this.moc[st.cur != null ? st.cur : 0]; if (m) { const g = this.goi; g.g.position.set(m.cx, m.wy, m.cz); g.vong.scale.setScalar(4.2 + .4 * Math.sin(this.t * 3)); g.sao.position.y = (this.S && this.S.moc && this.S.moc[m.i][3] || 3.9) + Math.sin(this.t * 2.6) * .2; g.sao.rotation.y = this.t * 1.5; }
    this.nangCapThu3D();
    for (const p of this.thuDi) {
      p.grp.visible = !!this._moVung[p.que];
      if (!p.grp.visible) continue;
      if (p.nhay > 0) p.nhay = Math.max(0, p.nhay - s * 2.1);
      const dx = p.gx - p.x, dz = p.gz - p.z, d = Math.hypot(dx, dz);
      let hop = 0, nghieng = 0, pitchT = 0;

      if (d > 0.08) {
        const sp = (p.kieu === 'bay' ? 0.85 : p.kieu === 'nuoc' ? 0.42 : 0.48) * s;
        const k = Math.min(1, sp / d);
        const nx = p.x + dx * k, nz = p.z + dz * k;
        if (this._viTriThuTot(nx, nz, p.id, false, p.kieu)) {
          const prevY = p.wy;
          p.x = nx; p.z = nz;
          const tgtYaw = Math.atan2(dx, dz) * (180 / Math.PI);
          const diff = ((tgtYaw - p.yaw + 540) % 360) - 180;
          p.yaw += diff * Math.min(1, s * 6.5);
          p.buoc += s * (p.kieu === 'bay' ? 4.5 : p.kieu === 'nuoc' ? 5.2 : 9.2);

          if (p.kieu === 'bay') {
            nghieng = Math.max(-18, Math.min(18, -diff * 0.35)); // nghiêng cánh khi lượn vòng
          } else if (p.kieu === 'nuoc') {
            hop = Math.sin(p.buoc) * 0.04; // bồng bềnh trên sóng nước
            nghieng = Math.sin(p.buoc * 0.8) * 5.0;
          } else {
            const onStairs = this._ganBacThang(daoWX(nx), daoWZ(nz));
            const newY = Math.max(0.24, daoWY(nx, nz));
            const dh = newY - prevY;
            hop = Math.abs(Math.sin(p.buoc)) * (onStairs ? 0.16 : 0.09);
            nghieng = Math.sin(p.buoc) * (onStairs ? 6.5 : 4.2);
            pitchT = Math.max(-18, Math.min(18, -dh * 110));
          }
        } else {
          p.gx = p.x; p.gz = p.z; p.cho = 0.45;
        }
      } else {
        p.cho -= s;
        if (p.cho <= 0) {
          const b = DAO_BAI[p.que] || DAO_BAI[0];
          for (let tr0 = 0; tr0 < 18; tr0++) {
            const ang = Math.random() * Math.PI * 2;
            const rad = p.kieu === 'bay' ? (1.4 + Math.random() * 2.4) : p.kieu === 'nuoc' ? (0.45 + Math.random() * 1.1) : (0.75 + Math.random() * 1.5);
            const nx = Math.min(b.x1 - 0.4, Math.max(b.x0 + 0.4, p.x + Math.cos(ang) * rad));
            const nz = Math.min(b.z1 - 0.4, Math.max(b.z0 + 0.4, p.z + Math.sin(ang) * rad));
            if (this._duongThuAnToan(p.x, p.z, nx, nz, p.id, p.kieu)) {
              p.gx = nx; p.gz = nz; break;
            }
          }
          p.cho = p.kieu === 'bay' ? (0.5 + Math.random() * 1.1) : (1.5 + Math.random() * 2.2);
        }
      }
      const nhayH = p.nhay > 0 ? Math.sin(p.nhay * Math.PI) * (p.kieu === 'nuoc' ? 0.72 : 0.62) : 0;
      p.wx = daoWX(p.x); p.wz = daoWZ(p.z);
      p.wy = p.kieu === 'nuoc' ? this._caoMatNuoc(p.x, p.z) : Math.max(0.24, daoWY(p.x, p.z));
      p.grp.position.set(p.wx, p.wy, p.wz);

      if (p.kieu === 'bay') {
        const hoverH = 1.15 + Math.sin(this.t * 2.4 + p.buoc * 0.4) * 0.24;
        p.holder.position.y = hoverH + nhayH;
        if (p.bong) p.bong.scale.setScalar(0.85 - Math.sin(this.t * 2.4 + p.buoc * 0.4) * 0.12);
      } else if (p.kieu === 'nuoc') {
        p.holder.position.y = -0.04 + hop + nhayH;
        if (p.vongNuoc) {
          const rp = (this.t * 0.65 + p.buoc * 0.15) % 1;
          p.vongNuoc.scale.setScalar(0.75 + rp * 0.95);
          p.vongNuoc.material.opacity = Math.sin(rp * Math.PI) * 0.62;
        }
      } else {
        p.holder.position.y = hop + nhayH;
      }

      if (p.con) {
        p.con.yaw = p.yaw + (p.nhay > 0 ? (1 - p.nhay) * 360 : 0);
        p.con.ng[2] = nghieng;
        if (p.kieu === 'dat') p.con.ng[0] = pitchT * 0.4;
        p.con.buoc(ms);
      } else if (p.tam) {
        p.holder.rotation.y = p.yaw * (Math.PI / 180);
        p.holder.rotation.z = nghieng * (Math.PI / 180);
      }
    }
  }

  ve() { if (this.mo_) this.r.render(this.s, this.cam); }

  chieu(wx, wy, wz, vw, vh) {
    this._v.set(wx, wy, wz).project(this.cam);
    const sx = (this._v.x * 0.5 + 0.5) * vw;
    const sy = (-this._v.y * 0.5 + 0.5) * vh;
    const ok = this._v.z >= -1 && this._v.z <= 1 && sx >= -40 && sx <= vw + 40 && sy >= -40 && sy <= vh + 40;
    return { x: sx, y: sy, ok };
  }

  diem(vw, vh) {
    const ai = this.moc.map(m => Object.assign({ i: m.i, boss: m.boss }, this.chieu(m.wx, m.wy + (m.loai === 'ao' || m.loai === 'sen' ? 1.35 : 2.35), m.wz, vw, vh)));
    const da = Object.assign({ id: 'da' }, this.chieu(this.daPos.wx, this.daPos.wy + 3.5, this.daPos.wz, vw, vh));
    const bat = Object.assign({ id: 'bat' }, this.chieu(this.batPos.wx, this.batPos.wy + 1.45, this.batPos.wz, vw, vh));
    const thu = this.thuDi.map(p => Object.assign({ id: p.id, evo: p.evo, que: p.que }, this.chieu(p.wx, p.wy + (p.kieu === 'bay' ? 1.55 : 0.58), p.wz, vw, vh)));
    return { ai, da, bat, thu };
  }

  dong() {
    if (!this.mo_ && !this.r) return; this.mo_ = 0;
    try { for (const p of this.thuDi) if (p.con) { try { p.con.huy(); } catch (_) {} } if (this.phao3D) this.phao3D.huy(); for (const l of [this.geos, this.mats, this.texs]) for (const x of l) x.dispose(); if (this.sun) this.sun.dispose(); if (this.r) { this.r.renderLists.dispose(); const gl = this.r.getContext && this.r.getContext(); this.r.dispose(); const e = gl && gl.getExtension && gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); } } catch (e) { console.warn('đóng bando3d', e); }
    Object.assign(this, { r: null, cv: null, s: null, cam: null, geos: [], mats: [], texs: [], moc: [], suong: [], thuDi: [], thuKey: '', suongDa: null, suongVung: [null, null, null], tetVung: [null, null, null], xuaList: [], xuaFx: [], hoaBay: null, phao3D: null, ttMesh: null, denTroi: null, troi: null, cd: null, manh: [], _gTam: null, vatDat: [], _duongPts: [], _bacThangPts: [], goi: null });
  }
}
