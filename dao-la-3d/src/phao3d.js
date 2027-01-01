// ===== Pháo hoa ba chiều: vệt bay lên có tàn rơi, nổ thành tia, tắt dần, khói bắt màu, hắt sáng xuống cảnh (v Tết) =====
// Mọi chuyển động tính trong mã vẽ, mỗi khung chỉ gửi vài số. Một lưới dùng lại mãi, không sinh rác.
// Kiểu nổ: 0 cúc tròn, 1 liễu rủ, 2 vòng, 3 dừa (ít tia to), 4 lách tách, 5 hai tầng, 6 đào năm cánh.
const PHAO_O = 6, PHAO_TIA = 150;
const PHAO_MAU = [['#ff3b30', '#ffd36b'], ['#ffb52e', '#fff1b8'], ['#ff6fa8', '#ffe1ee'], ['#4fe08a', '#f4ffb0'], ['#5ab8ff', '#e9f6ff'], ['#c77bff', '#ffd0f5'], ['#ff7a2a', '#ffe9a0']];
class PhaoHoa3D {
  constructor(o = {}) {
    this.o = o; this.t = 0; this.k = 0; this.cho = .6; const n = PHAO_O * PHAO_TIA, P = new Float32Array(n * 12), D = new Float32Array(n * 16), I = new Uint16Array(n * 6); let sd = 90210; const R = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    for (let s = 0, q = 0; s < PHAO_O; s++) for (let i = 0; i < PHAO_TIA; i++, q++) { const y = 1 - 2 * (i + .5) / PHAO_TIA, a = i * 2.39996 + R() * .3, r = Math.sqrt(1 - y * y), h = R(); for (let c = 0; c < 4; c++) { const o4 = (q * 4 + c) * 4; P.set([Math.cos(a) * r, y, Math.sin(a) * r], (q * 4 + c) * 3); D[o4] = s; D[o4 + 1] = i / PHAO_TIA; D[o4 + 2] = h; D[o4 + 3] = c; } const b = q * 4; I.set([b, b + 1, b + 2, b + 2, b + 1, b + 3], q * 6); }
    const g = this.geo = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('tia', new THREE.BufferAttribute(D, 4)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    const v4 = () => Array.from({ length: PHAO_O }, () => new THREE.Vector4(0, -99, 0, 0)), v3 = () => Array.from({ length: PHAO_O }, () => new THREE.Vector3()); this.u = { noi: { value: v4() }, tt: { value: v4() }, mA: { value: v3() }, mB: { value: v3() }, man: { value: new THREE.Vector2(900, 400) }, net: { value: o.net || 2.2 } };
    this.mat = new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, depthTest: o.cheDo !== 0, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: `#define SO ${PHAO_O}
uniform vec4 noi[SO], tt[SO]; uniform vec3 mA[SO], mB[SO]; uniform vec2 man; uniform float net; attribute vec4 tia; varying vec3 vM; varying float vS, vL;
vec3 cho(vec3 d, float t, float kieu, float R0, float h, float i, vec3 g0, float cao) {
  if (t < 0.) { float s = max(t, -1.) + 1., e = clamp(s - i * .9, 0., 1.); return vec3(g0.x + sin(s * 7. + g0.x) * .12 * (1. - s), g0.y - cao * (1. - s) * (1. - s), g0.z); }
  float v = R0 * (1. + (h - .5) * .22), k = 2.3, gr = .9; if (kieu > .5 && kieu < 1.5) { k = 1.7; gr = 1.7; v *= .92; } if (kieu > 1.5 && kieu < 2.5) { float a = i * 6.2832; d = normalize(vec3(cos(a), sin(a) * .5 + .12, sin(a) * .86)); v *= 1.05; } if (kieu > 2.5 && kieu < 3.5) { float a = floor(i * 11.) * 2.39996, y = .35 + .6 * fract(floor(i * 11.) * .618); d = normalize(vec3(cos(a) * (1. - y * .4), y, sin(a) * (1. - y * .4))); v *= .55 + .55 * fract(i * 11.); gr = 1.5; }
  if (kieu > 4.5 && kieu < 5.5) v *= i < .4 ? .5 : 1.08; if (kieu > 5.5) { float a = i * 6.2832, r5 = .62 + .38 * abs(cos(a * 2.5)); d = vec3(cos(a) * r5, sin(a) * r5, (h - .5) * .12); v *= .55 + .5 * fract(i * 37.); }
  float e = (1. - exp(-k * t)) / k * 2.3; return g0 + d * v * e - vec3(0., gr * t * t * (1. - .25 * exp(-t)), 0.); }
void main() {
  int s = int(tia.x + .5); vec4 N = noi[s], T = tt[s]; float t = T.x, kieu = T.y, R0 = T.z, song = T.w, i = tia.y, h = tia.z; vS = 0.; vL = 0.; vM = vec3(0.); gl_Position = vec4(2., 2., 2., 1.); if (R0 <= 0. || t > song) return;
  float duoi = t < 0. ? .05 : (kieu > .5 && kieu < 1.5 ? .34 : .17) * (1. + t * .3), tau = t; vec3 a, b;
  if (t < 0.) { if (i > .22) return; float q = i / .22, tr = q * .5; float s0 = t - tr * .55; if (s0 < -1.) return; a = cho(position, s0, kieu, R0, h, 0., N.xyz, N.w); b = cho(position, max(-1., s0 - .035), kieu, R0, h, 0., N.xyz, N.w); a.y -= tr * tr * 1.6; b.y -= tr * tr * 1.6; a.xz += (position.xz) * tr * .35; b.xz += position.xz * tr * .33; vS = (1. - q) * (.5 + .5 * sin(h * 40. + t * 60.)); vM = mix(vec3(1., .85, .5), vec3(1., .35, .08), q) * (q < .03 ? 2.2 : 1.); }
  else { float tl = t * (1. - h * .18); a = cho(position, tl, kieu, R0, h, i, N.xyz, N.w); b = cho(position, max(0., tl - duoi), kieu, R0, h, i, N.xyz, N.w); float p = t / song, sang = (1. - smoothstep(.45 + h * .3, 1., p)) * (t < .12 ? 2.4 : 1.); if (kieu > 3.5 && kieu < 4.5 && p > .4) { sang *= step(.55, fract(sin(h * 91. + floor(t * 22.) * 7.13) * 43.7)) * 2.1; } if (p > .6) sang *= .65 + .35 * sin(h * 50. + t * 30.); vS = sang; vec3 m1 = mA[s], m2 = mB[s]; if (kieu > 4.5 && kieu < 5.5 && i < .4) { m1 = mB[s]; m2 = mA[s]; } vM = mix(mix(vec3(1.), m2, smoothstep(0., .1, p)), m1, smoothstep(.06, .42, p)); if (kieu > .5 && kieu < 1.5) vM = mix(vM, vec3(1., .62, .2), smoothstep(.35, .8, p)); }
  vec4 A = projectionMatrix * viewMatrix * vec4(a, 1.), B = projectionMatrix * viewMatrix * vec4(b, 1.); if (A.w < .1 || B.w < .1) return; vec2 pa = A.xy / A.w * man, pb = B.xy / B.w * man, d = pa - pb; float l = length(d); d = l > .5 ? d / l : vec2(0., 1.); vec2 nn = vec2(-d.y, d.x); float dau = tia.w < 1.5 ? 1. : 0., ben = mod(tia.w, 2.) < .5 ? -1. : 1.; vec4 C = dau > .5 ? A : B; float w = net * (dau > .5 ? 1.5 : .5) * clamp(28. / C.w, .7, 2.6) * (kieu > 2.5 && kieu < 3.5 ? 1.7 : 1.); C.xy += (nn * ben * w + d * (dau > .5 ? w : -w)) / man * C.w; vL = ben; vS *= dau > .5 ? 1. : .06; gl_Position = C; }`,
      fragmentShader: 'varying vec3 vM; varying float vS, vL; void main() { float a = 1. - vL * vL; gl_FragColor = vec4(vM * vS * a * 1.25, 1.); }' });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 9; this.mesh.visible = false;
    // khói: mỗi phát một cụm mờ bắt màu pháo
    const kg = this.kgeo = new THREE.BufferGeometry(), kp = new Float32Array(PHAO_O * 12), kd = new Float32Array(PHAO_O * 12), ki = []; for (let s = 0; s < PHAO_O; s++) { for (let c = 0; c < 4; c++) kd.set([s, c % 2 * 2 - 1, (c >> 1) * 2 - 1], (s * 4 + c) * 3); const b = s * 4; ki.push(b, b + 1, b + 2, b + 2, b + 1, b + 3); } kg.setAttribute('position', new THREE.BufferAttribute(kp, 3)); kg.setAttribute('o', new THREE.BufferAttribute(kd, 3)); kg.setIndex(ki); kg.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    this.kmat = new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, depthTest: o.cheDo !== 0, blending: THREE.AdditiveBlending,
      vertexShader: `#define SO ${PHAO_O}
uniform vec4 noi[SO], tt[SO]; uniform vec3 mA[SO]; attribute vec3 o; varying vec2 vU; varying vec3 vM; void main() { int s = int(o.x + .5); vec4 T = tt[s]; float p = T.x / max(.01, T.w * 1.25); vU = o.yz; vM = vec3(0.); gl_Position = vec4(2., 2., 2., 1.); if (T.z <= 0. || p < 0. || p > 1.) return; vec4 m = viewMatrix * vec4(noi[s].xyz - vec3(0., p * 1.6, 0.), 1.); m.xy += o.yz * T.z * (1.1 + p * 1.2); vM = mA[s] * (1. - p) * (1. - p) * smoothstep(0., .03, p) * .3; gl_Position = projectionMatrix * m; }`,
      fragmentShader: 'varying vec2 vU; varying vec3 vM; void main() { float r = length(vU), a = max(0., 1. - r); a *= a * (.8 + .2 * sin(vU.x * 9. + sin(vU.y * 7.) * 2.)); gl_FragColor = vec4(vM * a, 1.); }' });
    this.khoi = new THREE.Mesh(kg, this.kmat); this.khoi.frustumCulled = false; this.khoi.renderOrder = 8; this.khoi.visible = false;
    this.den = [new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0)]; this.denMau = [new THREE.Vector3(), new THREE.Vector3()]; this.nghe = null;
  }
  them(s) { s.add(this.mesh, this.khoi); return this; }
  // bắn một quả: nổ ở (x, y, z), cao: quãng bay lên, R: bán kính chùm
  ban(x, y, z, o = {}) { const s = this.k = (this.k + 1) % PHAO_O, m = PHAO_MAU[o.mau == null ? Math.random() * PHAO_MAU.length | 0 : o.mau % PHAO_MAU.length], c = new THREE.Color(); this.u.noi.value[s].set(x, y, z, o.cao == null ? y * .8 : o.cao); this.u.tt.value[s].set(-1, o.kieu == null ? Math.random() * 7 | 0 : o.kieu, o.R || 3, o.song || 2.2); c.set(m[0]); this.u.mA.value[s].set(c.r, c.g, c.b); c.set(m[1]); this.u.mB.value[s].set(c.r, c.g, c.b); return s; }
  buoc(s) { // s: giây
    let co = 0; const T = this.u.tt.value, N = this.u.noi.value, M = this.u.mA.value, d = this.den, dm = this.denMau; d[0].w = d[1].w = 0; for (let i = 0; i < PHAO_O; i++) { const t = T[i]; if (t.z <= 0) continue; const cu = t.x; t.x += s * (t.x < 0 ? 1.15 : 1); if (t.x > t.w * 1.3) { t.z = 0; continue; } co = 1; if (cu < 0 && t.x >= 0) { t.x = .001; if (this.nghe) this.nghe(i, N[i]); }
      if (t.x >= 0) { const e = Math.exp(-t.x * 2.1) * Math.min(1, t.x * 14 + .2) * t.z / 3, j = d[0].w <= d[1].w ? 0 : 1; if (e > d[j].w) { d[j].set(N[i].x, N[i].y, N[i].z, e); dm[j].copy(M[i]); } } }
    this.mesh.visible = this.khoi.visible = !!co; return co; }
  tat() { for (const t of this.u.tt.value) t.z = 0; this.mesh.visible = this.khoi.visible = false; this.den[0].w = this.den[1].w = 0; }
  huy() { this.geo.dispose(); this.kgeo.dispose(); this.mat.dispose(); this.kmat.dispose(); }
}
