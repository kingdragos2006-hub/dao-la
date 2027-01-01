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
  const u = new Uint16Array(xaNen(new Uint8Array(b64(S.h)), S.nx * S.nz * 2).buffer), h = new Float32Array(u.length); for (let i = 0, p = 0; i < u.length; i++) { p = (i % S.nx ? p : 0) + (u[i] >> 1 ^ -(u[i] & 1)); h[i] = p / 80; }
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
  else if (kieu < 2.5) { float v2 = texture2D(anhVan, vec2(vW.x * .42, vW.z * .11 - gio * .2)).b; float ven = (1. - smoothstep(.02, .16, vTin.y + (a.b - .5) * .1)); c = mix(c, bot, clamp(ven * .6 + smoothstep(.6, .78, v2) * .34, 0., 1.)); al = mix(.72, .96, smoothstep(.0, .5, vTin.y)) * (1. - smoothstep(24.6, 27.8, vW.z)); }
  else { float d = texture2D(anhVan, vec2(vTin.y * .5, vTin.z * .22 + gio * .62)).b, e = texture2D(anhVan, vec2(vTin.y * 1.3 + .4, vTin.z * .4 + gio * .9)).b; float s = smoothstep(.34, .72, d * .6 + e * .5); c = mix(mix(nong, sau, .25), bot, s * .85 + .1); float ma = .1 + .22 * abs(d - .5); float mep = smoothstep(ma * .3, ma, vTin.y) * (1. - smoothstep(1. - ma, 1. - ma * .3, vTin.y)); al = mep * (.78 + .22 * s); }
  float sg = smoothstep(suong.x, suong.y, vF); c = mix(c, suongM, sg); gl_FragColor = vec4(c, al);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
};

class Bando3D {
  constructor() {
    Object.assign(this, { mo_: 0, r: null, cv: null, s: null, cam: null, w: 0, h: 0, t: 0, dem: 0, gio: 12, nightF: 0, moc: [], o: new Map(), xep: [], thuDi: [], thuKey: '', texs: [], geos: [], mats: [], vatDat: [], xuaList: [], xuaFx: [], tetVung: [null, null, null], hoaBay: null, phao3D: null, ttInfo: [], _bienMats: [], _duongPts: [], _bacThangPts: [], _moVung: [true, true, true], _moAi: new Array(12).fill(true), _daMo: true, goi: null, daPos: null, batPos: null, tet: 1, setT: 3, setLoe: 0 });
    this.c = { tx: -4.2, tz: 6.2, gx: -4.2, gz: 6.2, dist: 15.5, gDist: 15.5, vx: 0, vz: 0, keo: 0 }; this._v = new THREE.Vector3(); this._c = new THREE.Color();
  }
  _g(g) { this.geos.push(g); return g; }
  _m(m) { this.mats.push(m); return m; }
  _tx(t) { this.texs.push(t); return t; }

  mo(w = 400, h = 320, chat = 'thuong') {
    if (this.mo_) return true;
    const nhe = this.nhe = chat === 'nhe', S = daoNap(), cv = document.createElement('canvas'); cv.id = 'bando3d'; cv.width = Math.max(4, w); cv.height = Math.max(4, h); let r;
    try { r = new THREE.WebGLRenderer({ canvas: cv, antialias: !nhe, alpha: false, stencil: false, powerPreference: 'high-performance' }); } catch (e) { console.warn('bando3d', e); return false; }
    r.setPixelRatio(1); r.setSize(cv.width, cv.height, false); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.12; r.shadowMap.enabled = !nhe; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false;
    const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, cv.width / Math.max(1, cv.height), 1.5, 460); Object.assign(this, { r, cv, s, cam, w: cv.width, h: cv.height, S });
    this.hemi = new THREE.HemisphereLight(0xffffff, 0xbf9560, 1.6); this.sun = new THREE.DirectionalLight(0xffffff, 3); this.rim = new THREE.DirectionalLight(0xffffff, .5); this.rim.position.set(26, 18, -26); this.sun.castShadow = !nhe; this.sun.shadow.mapSize.set(2048, 2048); this.nangV = new THREE.Vector3(-20, 38, 24); this.bong = { x: 1e9, z: 0, y: 0, k: 0, cho: 0 }; this.sun.shadow.bias = -.0008; this.sun.shadow.normalBias = .06; s.add(this.hemi, this.sun, this.sun.target, this.rim);
    s.background = new THREE.Color(); s.fog = new THREE.Fog(0xffffff, 62, 150); const gD = this.gD = new THREE.Group(); s.add(gD);
    this.phao3D = new PhaoHoa3D({ net: 2 }).them(s);
    const U = this.U = { gio: CL.gio, demK: { value: 0 }, tetK: { value: 1 }, vanK: { value: nhe ? 0 : 1 }, denMau: { value: new THREE.Color('#ffa24a') }, phaoP: { value: this.phao3D.den }, phaoM: { value: this.phao3D.denMau } }; this.matDat = this._m(matDao(U));
    for (const a of DAO_AI) { const wx = daoWX(a.x), wz = daoWZ(a.z), c = S && S.moc && S.moc[a.i]; this.moc.push({ ...a, wx, wz, wy: c ? c[1] : Math.max(.3, daoWY(a.x, a.z)), cx: c ? c[0] : wx, cz: c ? c[2] : wz }); }
    const dc = k => { const d = DAO_DAC[k]; return { x: d.x, z: d.z, wx: daoWX(d.x), wz: daoWZ(d.z), wy: Math.max(.3, daoWY(d.x, d.z)) }; }; this.daPos = dc('da'); this.batPos = dc('bat');
    if (S) { this._duongPts = S.duong; this._bacThangPts = S.bac; this.vatDat = S.vat.map(([wx, wz, r]) => ({ wx, wz, r, loai: 'vat' })); this._yAo = S.yAo; this._ySen = S.ySen; } else { for (const [, p] of DAO_TUYEN) for (const q of daoCong(p, .6)) { this._duongPts.push(q); if (this._bacThangPts.length < 60) this._bacThangPts.push(q); } }
    this._dungDao(); this._dungNuoc(); this.may = new DaoMay(this); if (S) this._dungGiong(); this._dungHat(); this._dungTroi(); this._dungDau();
    this.troiCur = null; this._apTroi(daoTroi(12, 0), true); cv.addEventListener('webglcontextlost', e => { if (e.preventDefault) e.preventDefault(); this.mo_ = 0; }); this.mo_ = 1; return true;
  }

  // đất, nhà, cây, đồ Tết: gom theo ô. Ô nào gần chỗ đang xem thì dựng trước, còn lại mỗi khung dựng một ít; ô còn phủ mây thì chưa dựng đồ.
  _dungDao() {
    const S = this.S, nhe = this.nhe, den = S ? S.den : [], LD = new Map(), kd = (x, z) => Math.floor(x / 4) + ',' + Math.floor(z / 4); for (const d of den) { const R = Math.ceil(d[3] / 4); for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) { const k = kd(d[0] + i * 4, d[2] + j * 4); if (!LD.has(k)) LD.set(k, []); LD.get(k).push(d); } }
    const dd = [0, 0]; this._chieuDen = (x, y, z, a, b, c) => { dd[0] = dd[1] = 0; const l = LD.get(kd(x, z)); if (l) for (const d of l) { const u = d[0] - x, v = d[1] - y, w = d[2] - z, q = u * u + v * v + w * w; if (q > d[3] * d[3]) continue; const e = Math.sqrt(q) + .001, f = 1 - e / d[3]; dd[d[4] ? 1 : 0] += f * f * (.3 + .7 * Math.max(0, (a * u + b * v + c * w) / e)) * d[5]; } dd[0] = Math.min(255, dd[0] * 255); dd[1] = Math.min(255, dd[1] * 255); return dd; };
    this.tetVung = [0, 1, 2].map(() => { const q = new THREE.Group(); this.gD.add(q); return q; }); this.nho = new THREE.Group(); this.gD.add(this.nho); this.manh = [];
    if (!S) { const g = this._g(new THREE.PlaneGeometry(98, 80, 98, 80)); g.rotateX(-Math.PI / 2); g.translate(13, 0, -4); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, daoWY(p.getX(i) / DAO_W, p.getZ(i) / DAO_W)); g.computeVertexNormals(); this.gD.add(new THREE.Mesh(g, this._m(new THREE.MeshLambertMaterial({ color: 0x86a850 })))); return; }
    const lay = (X, Z) => { const k = daoO(X, Z); let q = this.o.get(k); if (!q) { const i = k % DAO_OX, j = Math.floor(k / DAO_OX); q = { k, x: DAO_TO.x0 + (i + .5) * DAO_O, z: DAO_TO.z0 + (j + .5) * DAO_O, dat: [], vat: [], nho: [], tet: [], m: [], xong: 0, xongV: 0 }; this.o.set(k, q); } return q; };
    for (const [k, x, z] of S.oD) lay(x, z).dat.push([k, 0, 0, 0]); for (const d of S.cho) if (!(nhe && d[7])) lay(d[1], d[3])[/dao_(co|lua|hoa|rakho|codam|lau|sen|beo|lan)/.test(d[0]) ? 'nho' : 'vat'].push(d); for (const d of S.tet) if (!(nhe && d[7])) lay(d[1], d[3]).tet.push(d);
    const xa = new Map(); for (const k of S.oX || []) { const m = k.slice(6).split('_').map(Number); xa.set(m[0] + '_' + m[1], [[k, 0, 0, 0]]); } for (const d of S.xa || []) { const k = Math.floor((d[1] - DAO_TO.x0) / 51) + '_' + Math.floor((d[3] - DAO_TO.z0) / 48); if (!xa.has(k)) xa.set(k, []); xa.get(k).push(d); } this.xepXa = [...xa.values()];
    this.xep = [...this.o.values()];
  }
  _luoiO(l, cha) { const g = l.length && daoGop(l, this._chieuDen); if (!g) return null; const m = new THREE.Mesh(this._g(g), this.matDat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; (cha || this.gD).add(m); return m; }
  // dựng dần: n ô mỗi lần gọi, ưu tiên gần (x, z) thế giới. R: dựng hết trong bán kính
  _dungO(x, z, n, R = 0) {
    if (!this.S) return; let moi = 0; const che = q => this.may && this.may.ds && [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [0, -1], [1, 0], [-1, 0]].every(([a, b]) => this.may.che((q.x + a * DAO_O * .5) / DAO_W, (q.z + b * DAO_O * .5) / DAO_W) > .93 || daoWY((q.x + a * DAO_O * .5) / DAO_W, (q.z + b * DAO_O * .5) / DAO_W) < -.3);
    for (let v = 0; v < 400; v++) { let t = null, dt = 1e9; for (const q of this.xep) { if (q.cho) continue; const d = Math.hypot(q.x - x, q.z - z); if (d < dt) { dt = d; t = q; } } if (!t || dt > R && n <= 0) break; if (dt > R) n--;
      if (!t.xong) { t.xong = 1; if (t.dat.length) { const m = this._luoiO(t.dat); t.m.push(m); this.manh.push(m); moi = 1; } }
      if (che(t)) { t.cho = 1; continue; } const mv = this._luoiO(t.vat); if (mv) { t.m.push(mv); this.manh.push(mv); moi = 1; } this._luoiO(t.nho, this.nho); for (let v = 0; v < 3; v++) { const l = t.tet.filter(d => d[8] === v); if (l.length) this._luoiO(l, this.tetVung[v]); } this.xep.splice(this.xep.indexOf(t), 1); moi = 1; }
    if (n > 0 && this.xepXa.length) { this._luoiO(this.xepXa.shift()); } if (moi) this.bong.ve = 1;
  }

  // mây giông ôm Đỉnh Sấm và tia sét nặn, chớp từng cái
  _dungGiong() {
    const S = this.S.giong; if (!S || !S.length || !LUOI.dao_giong) return; const g = daoGop(S.map(d => ['dao_giong', d[0], d[1], d[2], d[3], d[4]])), m = this.giong = new THREE.Mesh(this._g(g), this.matDat); m.castShadow = false; this.gD.add(m); this.set = []; S.slice(0, 3).forEach((d, i) => { const q = new THREE.Mesh(this._g(daoGop([['dao_set', 0, 0, 0, i * 1.3, 1.25]])), this._m(new THREE.MeshBasicMaterial({ color: 0xfff0b0 }))); q.position.set(d[0], d[1] - 3.6 * d[4] / 1.6, d[2] + 1.2); q.visible = false; this.gD.add(q); this.set.push(q); }); this.tSet = 2;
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
    const mat = this._m(new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: DAO_NUOC_MA.v, fragmentShader: DAO_NUOC_MA.f })), lam = (P, D, I, ro) => { const g = this._g(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('tin', new THREE.BufferAttribute(new Float32Array(D), 3)); g.setIndex(I); g.computeBoundingSphere(); const m = new THREE.Mesh(g, mat); m.renderOrder = ro; this.gD.add(m); return m; };
    const P = [], D = [], I = []; for (const z of [-420, -130, -20, 60, 300]) for (const x of [-420, -110, 0, 110, 420]) { P.push(x, -.06, z); D.push(0, 1, 0); } for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const a = i + j * 5; I.push(a, a + 5, a + 1, a + 1, a + 5, a + 6); } this.bien = lam(P, D, I, 1);
    const p2 = [], d2 = [], i2 = [], den = S ? S.den : [], sang = (x, z) => { let q = 0; for (const e of den) { const d = Math.hypot(e[0] - x, e[2] - z); if (d < e[3] * 1.3) q += (1 - d / e[3] / 1.3) * e[5] * (e[4] ? this.U.tetK.value : 1); } return Math.min(1, q); };
    const mat2 = [[DAO_HO.ao, S ? S.yAo : 1.5], [DAO_HO.sen, S ? S.ySen : 1.3]]; if (S && S.bun) mat2.push([{ x: S.bun[0], z: S.bun[1], rx: S.bun[2], rz: S.bun[3], rf: () => 1 }, S.bun[4], 1]);
    for (const [h, y, bun] of mat2) { const b = p2.length / 3, n = 52, V = [0, .45, .8, .96, 1.07]; V.forEach((k, j) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, R = h.rf(a) * k, x = daoWX(h.x + Math.cos(a) * h.rx * R), z = daoWZ(h.z + Math.sin(a) * h.rz * R); p2.push(x, y, z); d2.push(1, bun ? .12 : Math.max(0, 1.04 - k), sang(x, z)); if (j) { const q = b + (j - 1) * n, i1 = (i + 1) % n; i2.push(q + i, q + n + i1, q + n + i, q + i, q + i1, q + n + i1); } } }); }
    if (S) { const b = p2.length / 3, K = [-1, -.62, 0, .62, 1]; S.song.forEach(([z, y], j) => { const zl = z / DAO_W, r = daoSuoiR(zl) * 1.06 * DAO_W; for (const k of K) { const x = daoWX(daoSuoiX(zl)) + k * r; p2.push(x, y, z); d2.push(2, 1 - Math.abs(k), sang(x, z)); } if (j) for (let i = 0; i < 4; i++) { const q = b + (j - 1) * 5 + i; i2.push(q, q + 5, q + 1, q + 1, q + 5, q + 6); } });
      if (S.thac) { const c = p2.length / 3; S.thac.forEach(([x, y, z, r], j) => { for (const k of [-1, -.35, .35, 1]) { p2.push(x + k * r, y, z); d2.push(3, k * .5 + .5, j * .9); } if (j) for (let i = 0; i < 3; i++) { const q = c + (j - 1) * 4 + i; i2.push(q, q + 4, q + 1, q + 1, q + 4, q + 5); } }); } }
    this.ho = lam(p2, d2, i2, 2);
  }

  // hạt bay: cánh hoa, đom đóm, bụi nắng. Đường bay tính trong mã vẽ, chạm đất theo ảnh cao độ
  _dungHat() {
    let sd = 4242; const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; }, lam = (n, f, vs, fs, u) => { const P = new Float32Array(n * 3), D = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const [p, d] = f(i); P.set(p, i * 3); D.set(d, i * 4); } const g = this._g(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('d', new THREE.BufferAttribute(D, 4)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4); const U = Object.assign({ gio: CL.gio, anhCao: { value: this.anhCao }, o: this.nuocU.o, moV: { value: new THREE.Vector3(1, 1, 1) }, man: { value: 1 }, op: { value: 1 } }, u), m = new THREE.Points(g, this._m(new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: u && u.cong ? THREE.AdditiveBlending : THREE.NormalBlending, vertexShader: `uniform sampler2D anhCao; uniform vec4 o; uniform vec3 moV; uniform float gio, man, op; attribute vec4 d; varying vec4 vC; varying float vQ; float dat(vec2 p) { return max(0., texture2D(anhCao, (p - o.xy) * o.zw).r); } void main() { ${vs} vec4 mv = viewMatrix * vec4(p, 1.); float mo = d.x < .5 ? moV.x : d.x < 1.5 ? moV.y : moV.z; vC.a *= op * mo; gl_PointSize = vC.a < .01 ? 0. : co * man / max(-mv.z, 10.); gl_Position = projectionMatrix * mv; }`, fragmentShader: `varying vec4 vC; varying float vQ; void main() { vec2 q = gl_PointCoord - .5; ${fs}
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }))); m.renderOrder = 6; this.gD.add(m); m.U = U; return m; };
    const nhe = this.nhe ? .5 : 1, cho = i => { const v = i % 3, b = DAO_BAI[v]; return [v, daoWX(b.x0 - .6 + R() * (b.x1 - b.x0 + 1.2)), daoWZ(b.z0 - .5 + R() * (b.z1 - b.z0 + 1))]; };
    for (let i = 0; i < 120; i++) this.ttInfo.push({ v: i % 3, ph: R() * 6.28, sp: .35 + R() * .55 });
    // cánh đào (hồng) và cánh mai (vàng) rơi nghiêng theo gió
    this.hoaBay = lam(420 * nhe | 0, i => { const [v, x, z] = cho(i); return [[x, R(), z], [v, R(), v === 1 ? 1 : R() < .12 ? 1 : 0, R()]]; }, `float s = fract(position.y + gio * (.045 + d.w * .035)); vec3 p = vec3(position.x + sin(gio * .8 + d.y * 40.) * .7 + s * 2.2, 0., position.z + cos(gio * .6 + d.y * 23.) * .5); p.y = dat(p.xz) + .15 + (1. - s) * 7.5; vC = vec4(d.z > .5 ? vec3(1., .66, .08) : mix(vec3(.93, .22, .4), vec3(1., .5, .62), d.w), smoothstep(0., .08, s) * (1. - smoothstep(.93, 1., s))); vQ = gio * (1.5 + d.w * 2.) + d.y * 30.; float co = 185.;`, `float c = cos(vQ), s = sin(vQ); q = mat2(c, -s, s, c) * q; q.y /= .45 + .4 * abs(sin(vQ * .7)); float r = length(q * vec2(1., 1.)) + q.x * .28; if (r > .36) discard; gl_FragColor = vec4(vC.rgb * (.8 + q.x), vC.a * .95);`);
    this.ttMesh = lam(300 * nhe | 0, i => { const [v, x, z] = cho(i); return [[x, R(), z], [v, R(), R(), R()]]; }, `vec3 p = position; p.xz += vec2(sin(gio * (.3 + d.y * .4) + d.z * 30.), cos(gio * (.25 + d.w * .4) + d.y * 20.)) * 1.3; p.y = dat(p.xz) + .5 + position.y * 3.2 + sin(gio * .7 + d.z * 9.) * .4; float nh = pow(.5 + .5 * sin(gio * (1.1 + d.w) + d.y * 50.), 3.); vC = vec4(d.x > 1.5 ? vec3(1., .5, .15) : vec3(.72, 1., .28), nh); vQ = 0.; float co = 150.;`, `float r = length(q); float a = (1. - smoothstep(.02, .16, r)) + (1. - smoothstep(.05, .5, r)) * .28; gl_FragColor = vec4(vC.rgb * a * vC.a * 1.4, 1.);`, { cong: 1 });
    // đèn trời thả lên đêm Tết
    this.denTroi = lam(44, i => { const [v, x, z] = cho(i); return [[x, R(), z], [v, R(), R(), R()]]; }, `float s = fract(position.y + gio * (.016 + d.w * .01)); vec3 p = vec3(position.x + sin(gio * .25 + d.y * 20.) * 1.5 + s * 5., 0., position.z + cos(gio * .2 + d.z * 20.) * 1.2); p.y = 1.5 + d.z * 2. + s * 19.; vC = vec4(vec3(1., .46, .13), smoothstep(0., .1, s) * (1. - smoothstep(.75, 1., s))); vQ = d.y; float co = 620.;`, `vec2 e = q * vec2(1.25, 1.); float th = (1. - smoothstep(.17, .2, length(vec2(e.x * (1. + e.y * .5), e.y * .82)))); float a = (1. - smoothstep(.1, .5, length(q))) * .3; vec3 c = mix(vec3(1.3, .62, .2), vec3(1.5, 1.05, .5), smoothstep(.02, .17, q.y)) * th + vC.rgb * a * (1. - th); gl_FragColor = vec4(c, max(th, a) * vC.a);`);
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
    const g = new THREE.Group(), vong = new THREE.Mesh(vg, vm); vong.rotation.x = -Math.PI / 2; vong.scale.setScalar(4.4); vong.position.y = .3; vong.renderOrder = 4; g.add(vong); let sao; if (this.S && LUOI.dao_sao) { sao = new THREE.Mesh(hinhLuoi('dao_sao'), this._m(matDat({ vai: 1.4, rung: 0 }))); } else sao = new THREE.Mesh(this._g(new THREE.SphereGeometry(.4, 10, 8)), this._m(new THREE.MeshLambertMaterial({ color: 0xffc83a, emissive: 0xc07a10 }))); g.add(sao); this.goi = { g, vong, sao }; this.gD.add(g);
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
      if (x < -11 || x > 16.8 || z < -9 || z > 10 || this.may && this.may.che(x, z) > .25) return false;
      for (const o of this.thuDi) {
        if (o.id === boId) continue;
        if (Math.hypot(wx - daoWX(o.x), wz - daoWZ(o.z)) < 2.6) return false;
      }
      return true;
    }
    if (kieu === 'nuoc') {
      // Thú thủy tự do bơi lội khắp 2 hồ lớn thoáng đãng (Ao Làng, Đầm Sen) và Sông Làng!
      const inf = daoNuocInfo(x, z);
      if (!inf.nuoc || inf.loai === 'bien' || this.may && this.may.che(x, z) > .25) return false;
      for (const o of this.thuDi) {
        if (o.id === boId) continue;
        if (Math.hypot(wx - daoWX(o.x), wz - daoWZ(o.z)) < 1.8) return false;
      }
      return true;
    }
    // Thú đất / núi: đứng vững trên đất liền, TUYỆT ĐỐI tránh vách núi dựng đứng (> 36 độ) trừ khi đi đúng trên đường bậc thang!
    if (!datLienAnToan(wx, wz, 0.82, 0.12) || this.may && this.may.che(x, z) > .25) return false;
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
      this.gD.remove(p.grp);
    }
    this.thuDi = [];

    const BAI_DEP = [
      [[-8.9, 8.6], [-2.9, 7.3], [-3.3, 3.4], [-0.5, 8.5], [-5.3, -0.2]],
      [[11.0, 5.2], [13.0, 7.2], [7.3, 7.0],  [15.2, 5.4], [6.2, 2.6]],
      [[12.2, -0.9], [6.6, -3.9], [14.6, -0.6], [9.6, -1.4], [8.7, -4.0]],
    ];
    const HO_DEP = [
      [[0.3, 3.6],  [1.9, 2.5],  [4.3, 1.2],  [3.1, 7.4]],
      [[7.4, 3.6],  [9.9, 3.2],  [8.8, 4.4],  [4.1, 3.6]],
      [[2.9, -2.6], [3.5, -0.6], [8.2, 2.4],  [0.6, 2.4]],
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
          if (!found) { z = idx * 0.9; x = daoSuoiX(z); found = true; }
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
      this.gD.add(grp);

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

  // xa: 0 nhìn gần như thường, 1 nhìn trọn cả đảo lớn
  get xaK() { return daoEm(26, 88, this.c.dist); }
  _kep(x, z) { const K = DAO_KHUNG, c = this.c, k = daoEm(26, 88, c.gDist); return [Math.min(K.x1 - k * 19, Math.max(K.x0 + k * 10, x)), Math.min(K.z1 - k * 18, Math.max(K.z0 + k * 3.5, z))]; }
  keo(dx, dy, vw, vh) { const c = this.c, he = c.dist / Math.max(240, vh) * .92; [c.gx, c.gz] = this._kep(c.gx - dx * he, c.gz - dy * he); c.tx = c.gx; c.tz = c.gz; c.vx = -dx * he; c.vz = -dy * he; }
  thaKeo() { this.c.keo = 0; }
  phong(he) { const c = this.c; c.gDist = Math.min(DAO_KHUNG.xa, Math.max(DAO_KHUNG.gan, c.gDist * he)); [c.gx, c.gz] = this._kep(c.gx, c.gz); }
  toi(x, z, dist) { const c = this.c; if (dist == null && c.gDist > 30) dist = 20; if (dist != null) c.gDist = Math.min(DAO_KHUNG.xa, Math.max(DAO_KHUNG.gan, dist)); [c.gx, c.gz] = this._kep(x, z); c.vx = c.vz = 0; }
  ngay(x, z, dist) { const c = this.c; this.toi(x, z, dist); c.tx = c.gx; c.tz = c.gz; c.dist = c.gDist; this._yc = null; }

  nhayThu(id) { const p = this.thuDi.find(u => u.id === id); if (p) p.nhay = 1; }

  // ---- mây tan khi mở ải ----
  // req: { ais: [...], vungs: [...], da }. Trước khi gọi, biển mây lùi về lúc các chỗ ấy chưa mở rồi mới tan dần
  xuaMay(req = {}) {
    if (!this.mo_) return; const ais = (Array.isArray(req.ais) ? req.ais : []).filter(i => this.moc[i]), vs = (Array.isArray(req.vungs) ? req.vungs : []).filter(v => DAO_VUNG[v]); let f = null, xa = 17; const them = (k, id, x, y, z, to) => { if (this.xuaList.some(q => q.k === k && q.id === id)) return; this.xuaList.push({ k, id, t: 0, dur: to ? 2.15 : 1.9 }); if (this.tet) for (let i = 0; i < (to ? 3 : 1); i++) this.phao3D.ban(x + (i - 1) * (to ? 3 : 0), y + 6 + i, z - 1, { R: to ? 3.4 : 2.4, cao: 5, song: 2 }); };
    for (const i of ais) { const m = this.moc[i]; them('ai', i, m.wx, m.wy, m.wz, false); f = f || m; } for (const v of vs) { const d = DAO_VUNG[v]; them('vung', v, daoWX(d.x), Math.max(.6, daoWY(d.x, d.z)), daoWZ(d.z), true); f = f || d; xa = 20; } if (req.da) { them('da', 'da', this.daPos.wx, this.daPos.wy, this.daPos.wz, false); f = f || this.daPos; }
    if (f) { const a = f.cx != null ? DAO_AI[f.i] : f; this.toi(a.x, a.z, xa); const cu = Object.assign({}, this._mo || {}), moi = Object.assign({}, cu, { bat: 1 }); for (const i of ais) { cu[i] = 0; moi[i] = 1; } if (req.da) { cu.da = 0; moi.da = 1; } this.may.dat(cu, 0); this.may.dat(moi, 1); this._mo = moi; this.khoaMay = 2.2; this._moiO(); }
  }
  _moiO() { for (const q of this.xep) q.cho = 0; }
  _buocMay(s, mo) {
    for (let i = this.xuaList.length - 1; i >= 0; i--) { const x = this.xuaList[i]; x.t += s; if (x.t >= x.dur) this.xuaList.splice(i, 1); } this.may.buoc(s); if (this.khoaMay > 0) { this.khoaMay -= s; return; }
    const k = Object.keys(mo).filter(q => mo[q]).join(); if (k === this._moK) return; this._moK = k; const dau = !this._mo, them = !dau && Object.keys(mo).some(q => mo[q] && !this._mo[q]); if (!dau && !them && Object.keys(mo).every(q => !!mo[q] === !!this._mo[q])) return; this.may.dat(mo, dau ? 0 : 1); this._mo = mo; this._moiO();
  }

  _apTroi(tr, ngay) {
    const k = ngay ? 1 : .1, c = this._c, lc = (a, h) => { a.lerp(c.setHex(h), k); }, n = this.nuocU; lc(this.s.background, tr.fog); lc(this.s.fog.color, tr.fog); n.suongM.value.copy(this.s.fog.color); lc(n.sau.value, tr.sea); lc(n.nong.value, tr.sea2); lc(n.bot.value, tr.foam); lc(n.troi.value, tr.sky); lc(this.hemi.color, tr.hSky); lc(this.hemi.groundColor, tr.hGnd); lc(this.sun.color, tr.sCol); lc(this.rim.color, tr.rimCol); this.hemi.intensity += (tr.hI - this.hemi.intensity) * k; this.sun.intensity += (tr.sI - this.sun.intensity) * k; this.rim.intensity += (tr.rimI - this.rim.intensity) * k; this.nightF += (tr.night - this.nightF) * k; if (Math.abs(this.nightF - tr.night) < .004) this.nightF = tr.night;
    const p = this.nangV, [x, y, z] = tr.sPos, d = Math.hypot(p.x - x, p.y - y, p.z - z); if (d > .05 || ngay) { const q = ngay || d < .6 ? 1 : .12; p.x += (x - p.x) * q; p.y += (y - p.y) * q; p.z += (z - p.z) * q; this.bong.ve = 1; n.nangH.value.copy(p).normalize().multiplyScalar(.5).addScalar(.5); } n.nangM.value.copy(this.sun.color).multiplyScalar(this.sun.intensity * .32 * (1 - this.nightF * .8)); this.U.demK.value = Math.max(this.nightF, tr.lantern * .18);
  }

  // bóng nắng đi theo chỗ đang xem; chỉ vẽ lại khi đi đủ xa, đổi buổi hoặc vừa dựng thêm ô
  _bongTheo(x, y, z, s) { const b = this.bong; b.cho -= s; const k = Math.max(1, this.c.dist / 20), lech = Math.hypot(x - b.x, z - b.z); if (!(b.ve || lech > 5 * k || Math.abs(k / b.k - 1) > .12) || b.cho > 0 && lech < 16 * k) return; b.ve = 0; b.cho = .1; Object.assign(b, { x, z, k }); const sh = this.sun.shadow.camera, q = 30 * k; Object.assign(sh, { left: -q * 1.15, right: q * 1.15, top: q, bottom: -q, near: 2, far: 130 * k + 40 }); sh.updateProjectionMatrix(); this.sun.target.position.set(x, y * .5 + 1, z - 3 * k); this.sun.target.updateMatrixWorld(); this.sun.position.copy(this.nangV).normalize().multiplyScalar(62 * k + 12).add(this.sun.target.position); this.sun.shadow.normalBias = .06 * k; this.r.shadowMap.needsUpdate = true; }

  buoc(dt, st = {}) {
    if (!this.mo_) return; const ms = Math.min(dt, 50), s = ms * .001, c = this.c; this.t += s; CL.gio.value = this.t; this.dem = st.dem ? 1 : 0; this.gio = st.gio != null ? st.gio : 12; this.tet = st.tet == null ? 1 : st.tet ? 1 : 0;
    if (!c.keo) { if (Math.abs(c.vx) + Math.abs(c.vz) > .002) { [c.gx, c.gz] = this._kep(c.gx + c.vx * s * 14, c.gz + c.vz * s * 14); const d = Math.pow(.86, dt / 16); c.vx *= d; c.vz *= d; } const k = 1 - Math.pow(.001, s); c.tx += (c.gx - c.tx) * k; c.tz += (c.gz - c.tz) * k; } c.dist += (c.gDist - c.dist) * (1 - Math.pow(.0005, s));
    const leo = this.leo = st.leo != null ? Math.max(0, st.leo) : -1; let x, y, z, D; this.troi.visible = leo >= 0; if (this.goi) this.goi.g.visible = leo < 0; if (leo >= 0 && !this.laDa) this._dungLaDa(); if (this.laDa) this.laDa.visible = leo >= 0;
    if (leo >= 0) { // leo Cây Đa: máy quay đi vòng lên theo từng cụm cành
      const dp = this.daPos, c2 = this.cd || (this.cd = { a: -.5, h: 1.2, moi: 1 }), k = c2.moi ? .6 : 1 - Math.pow(.02, s), an = -.1 + .5 * Math.sin(leo * 1.1), hn = 1.75 + Math.min(leo, 11) * .58; c2.a += (an - c2.a) * k; c2.h += (hn - c2.h) * k; c2.moi = 0;  x = dp.wx; z = dp.wz - .5; y = dp.wy + 3.15 + (c2.h - 1.75) * .62; D = 13.2 * Math.max(1, 1.62 / this.cam.aspect); const a = c2.a + Math.sin(this.t * .13) * .02; this.cam.position.set(x + Math.sin(a) * D, dp.wy + c2.h + .55, z + Math.cos(a) * D); this.cam.lookAt(x + .35, y, z); this.cam.updateMatrixWorld(); const e = this.cam.projectionMatrix.elements; this.troiU.cx.value.set(1 / e[0], 1 / e[5]);
      { const sa = Math.sin(an), ca = Math.cos(an), q = -hn + 2.6 + (hn - 1.75) * .62, l = Math.hypot(D, q), R = -.84 / e[0], V = .6 / e[5], fx = -sa * D / l, fy = q / l, fz = -ca * D / l; const tx = fx + ca * R + sa * fy * V, ty = fy + D / l * V, tz = fz - sa * R + ca * fy * V, tl = Math.hypot(tx, ty, tz); this.troiU.trangV.value.set(tx / tl * .5 + .5, ty / tl * .5 + .5, tz / tl * .5 + .5, 1); } // trăng treo góc trái trên, cạnh tán
    } else { const pitch = .74 + .22 * this.xaK; x = daoWX(c.tx); z = daoWZ(c.tz); const hd = Math.max(.3, daoWY(c.tx, c.tz)), yd = (hd * .82 + Math.max(0, hd - 6) * .17) * (1 - this.xaK * .8) + .45 + (3.4 * Math.exp(-((c.tx - 13.5) ** 2 + (c.tz + 1.7) ** 2) / 5) + 2.6 * Math.exp(-((c.tx + 6.5) ** 2 + (c.tz + 2.5) ** 2) / 5)) * (1 - this.xaK); D = c.dist * 1.58; this._yc = this._yc == null || Math.abs(yd - this._yc) > 9 ? yd : this._yc + (yd - this._yc) * (1 - Math.pow(.002, s)); y = this._yc; this.cam.position.set(x, y + Math.sin(pitch) * D, z + Math.cos(pitch) * D); this.cam.lookAt(x, y, z); this.cam.updateMatrixWorld(); }
    { const k = Math.max(1, D / 30), F = this.s.fog; F.near = 62 * k; F.far = 150 * k; this.nuocU.suong.value.set(F.near, F.far); }
    const mo = st.mo || [], co = Array.isArray(st.mo) && st.mo.length >= 12; for (let i = 0; i < 12; i++) this._moAi[i] = co ? !!mo[i] : true; this._moVung[1] = co ? !!(mo[4] || mo[5] || mo[6] || mo[7]) : true; this._moVung[2] = co ? !!(mo[8] || mo[9] || mo[10] || mo[11]) : true; this._daMo = st.daMo != null ? !!st.daMo : true;
    if (leo < 0) { const m = { bat: 1, da: this._daMo ? 1 : 0 }; for (let i = 0; i < 12; i++) m[i] = this._moAi[i] ? 1 : 0; this._buocMay(s, m); const moi = !this._dauO; this._dauO = 1; this._dungO(x, z - 4, moi ? 0 : 1, moi ? 34 : 0); this._bongTheo(x, y, z, s); this.nho.visible = c.dist < 34; if (this.giong) { const hien = this._moAi[11]; this.giong.visible = hien; this.tSet -= s; if (this.tSet < -.5) this.tSet = 2.5 + Math.random() * 3.5; const q = this.tSet, sang = q < 0 && (q > -.14 || q < -.24 && q > -.42); this.set.forEach((m, i) => { m.visible = hien && sang && !st.it && i === (this._iSet | 0) % this.set.length; }); if (q < -.45 && !this._dSet) { this._iSet = (this._iSet | 0) + 1; this._dSet = 1; } if (q > 0) this._dSet = 0; } }
    this._apTroi(daoTroi(this.gio, this.dem), false); const nf = this.nightF; this.may.mat.color.setHex(0xffffff);
    for (let v = 0; v < 3; v++) this.tetVung[v].visible = !!this.tet && this._moVung[v]; this.U.tetK.value = this.tet; for (const m of [this.hoaBay, this.ttMesh, this.denTroi]) { m.U.moV.value.set(1, this._moVung[1] ? 1 : 0, this._moVung[2] ? 1 : 0); m.U.man.value = this.h / 418 / Math.tan(this.cam.fov * Math.PI / 360) * .32; }
    this.hoaBay.visible = !!this.tet; this.hoaBay.U.op.value = 1 - nf * .35; this.ttMesh.visible = nf > .3; this.ttMesh.U.op.value = nf; this.denTroi.visible = !!this.tet && nf > .4; this.denTroi.U.op.value = nf;
    // pháo hoa: đêm Tết bắn từng đợt phía trên chỗ đang nhìn; ngày thì thôi
    const ph = this.phao3D; ph.u.man.value.set(this.w, this.h); ph.u.net.value = 1.5 * this.h / 418; if (this.tet && !st.it && nf > (leo >= 0 ? .1 : .45)) { ph.cho -= s; if (ph.cho <= 0) { const dot = (this._dot = (this._dot || 0) + 1) % 9; ph.cho = dot === 0 ? 2.6 : dot % 3 === 0 ? .32 : .75 + Math.random() * .9; if (leo >= 0) { const r = this.cd.a, e = (Math.random() - .42) * 15, f = 7 + Math.random() * 12; ph.ban(x + Math.cos(r) * e - Math.sin(r) * f, this.daPos.wy + 5.2 + Math.random() * 3.6 + Math.min(leo, 8) * .5, z - Math.sin(r) * e - Math.cos(r) * f, { R: 2.3 + Math.random() * 2, cao: 8, song: 2 + Math.random() * .7 }); } else { const a = (Math.random() - .5) * D * .62, b = -(.05 + Math.random() * .42) * D; ph.ban(x + a, y + 4.5 + Math.random() * 3 - b * .1, z + b, { R: 2.2 + Math.random() * 1.9 + D * .03, cao: 7, song: 1.9 + Math.random() * .7 }); } } } ph.buoc(s);
    const m = this.moc[st.cur != null ? st.cur : 0]; if (m) { const g = this.goi; g.g.position.set(m.cx, m.wy, m.cz); g.vong.scale.setScalar(4.2 + .4 * Math.sin(this.t * 3)); g.sao.position.y = (this.S && this.S.moc && this.S.moc[m.i][3] || 3.9) + Math.sin(this.t * 2.6) * .2; g.sao.rotation.y = this.t * 1.5; }
    this.nangCapThu3D(); if (leo >= 0) return;
    for (const p of this.thuDi) {
      p.grp.visible = !!this._moVung[p.que] && this.may.che(p.x, p.z) < .6;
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
    return { ai, da, bat, thu, xa: this.xaK };
  }

  dong() {
    if (!this.mo_ && !this.r) return; this.mo_ = 0;
    try { for (const p of this.thuDi) if (p.con) { try { p.con.huy(); } catch (_) {} } if (this.phao3D) this.phao3D.huy(); for (const l of [this.geos, this.mats, this.texs]) for (const x of l) x.dispose(); if (this.sun) this.sun.dispose(); if (this.r) { this.r.renderLists.dispose(); const gl = this.r.getContext && this.r.getContext(); this.r.dispose(); const e = gl && gl.getExtension && gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); } } catch (e) { console.warn('đóng bando3d', e); }
    Object.assign(this, { r: null, cv: null, s: null, cam: null, geos: [], mats: [], texs: [], moc: [], thuDi: [], thuKey: '', o: new Map(), xep: [], xepXa: [], may: null, giong: null, set: null, gD: null, nho: null, _mo: null, _moK: null, _dauO: 0, tetVung: [null, null, null], xuaList: [], xuaFx: [], hoaBay: null, phao3D: null, ttMesh: null, denTroi: null, troi: null, cd: null, manh: [], _gTam: null, vatDat: [], _duongPts: [], _bacThangPts: [], goi: null });
  }
}
