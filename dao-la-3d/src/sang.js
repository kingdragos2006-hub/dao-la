// ===== Lớp ánh sáng mức 2 (v2.5): quầng, tia, khói, lửa, sét, băng tinh thể, dấu vết hữu cơ trên sàn =====
// Mọi hạt và vết đều nằm trong MỘT InstancedMesh (vẽ 1 lượt), không tải ảnh ngoài, không vẽ vòng tròn trên sàn.
const SK = { quang: 0, tia: 1, khoi: 2, vong: 3, sao: 4, lua: 5, nut: 6, vung: 7, luoi: 8, set: 9, giot: 10, mui: 11, bong: 12, liem: 13, tinh: 14, vet: 15 };
const SM = { cam: 0, truc: 1, san: 2 };
const sMau = {};
const sM = h => Array.isArray(h) ? h : sMau[h] || (sMau[h] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255));

// ảnh nhiễu lặp lại 256x256: R mây mềm, G khoảng cách khe nứt Voronoi, B mây mịn
function anhNhieu() {
  const n = 256, c = mkCanvas(n, n), g = c.getContext('2d'), im = g.createImageData(n, n);
  let s = 911;
  const R = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  const lop = [4, 8, 16, 32, 64].map(k => { const a = new Float32Array(k * k); for (let i = 0; i < a.length; i++) a[i] = R(); return [k, a]; });
  const no = ([k, a], x, y) => {
    x = x / n * k; y = y / n * k;
    const X = x | 0, Y = y | 0, u = x - X, v = y - Y, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v);
    const t = (i, j) => a[(i % k) + (j % k) * k];
    return (t(X, Y) * (1 - p) + t(X + 1, Y) * p) * (1 - q) + (t(X, Y + 1) * (1 - p) + t(X + 1, Y + 1) * p) * q;
  };
  const o = 9, P = [];
  for (let j = 0; j < o; j++) for (let i = 0; i < o; i++) P.push([(i + .15 + .7 * R()) / o, (j + .15 + .7 * R()) / o]);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const m = no(lop[0], x, y) * .42 + no(lop[1], x, y) * .3 + no(lop[2], x, y) * .18 + no(lop[3], x, y) * .1;
    const f = no(lop[2], x, y) * .5 + no(lop[3], x, y) * .32 + no(lop[4], x, y) * .18;
    const wx = x / n + (no(lop[2], x, y) - .5) * .035, wy = y / n + (no(lop[2], y, x) - .5) * .035;
    const ci = Math.floor(wx * o), cj = Math.floor(wy * o);
    let a = 9, b = 9;
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
      const q = P[((ci + i + o) % o) + ((cj + j + o) % o) * o];
      const dx = q[0] + Math.floor((ci + i) / o) - wx, dy = q[1] + Math.floor((cj + j) / o) - wy;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < a) { b = a; a = d; } else if (d < b) b = d;
    }
    const k = (x + y * n) * 4;
    im.data[k] = clamp((m - .5) * 1.7 + .5, 0, 1) * 255;
    im.data[k + 1] = Math.min(1, (b - a) * o * 1.6) * 255;
    im.data[k + 2] = clamp((f - .5) * 1.5 + .5, 0, 1) * 255;
    im.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.NoColorSpace;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

const HOA = { transparent: true, depthWrite: false, blending: THREE.NormalBlending, premultipliedAlpha: true, side: THREE.DoubleSide, toneMapped: false };
const GL_LUA = `vec3 daiLua(float v, vec3 a, vec3 b) { vec3 c = mix(a * vec3(.8, .55, .5), a, smoothstep(.02, .1, v)); c = mix(c, b, smoothstep(.2, .27, v)); c = mix(c, mix(b, vec3(1., .97, .8), .75), smoothstep(.42, .5, v)); return c; }`;

const HAT_DAT = { quang: ['dom', 1.5, .7], tia: ['vet', 1], khoi: ['may', 1.5, .8], sao: ['sao', 1.3, .7], giot: ['vet', 1], tinh: ['dom', 1.6], bong: ['vong', 1.7], lua: ['vet', 2] }; // loại hạt -> [hình đất, cỡ, tỉ lệ giữ lại]
const TUC_DAT = { 1: [2, .7, .9], 2: [5, .8, .8], 3: [7, 1, 1], 4: [1, .8, .8], 5: [2, .9, .9], 9: [2, .42, 1.1], 10: [2, .9, 1], 12: [0, .95, .95], 14: [0, .8, .9] }; // kiểu ánh -> [hình đất, rộng, cao]
class LopSang {
  constructor(scene, max = 720) {
    this.max = max; this.hat = []; this.mi = []; this.n = 0; this.t = 0;
    this.U = { N: { value: anhNhieu() }, T: { value: 0 } }; CL.nh.value = this.U.N.value;
    this.nhe = 0; this.dem = 0; this.sang = .95; this.phep = 1;
    this.gio = { x: .6, z: .2, suc: .35, mua: 0, dem: 0 };
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.A = {};
    for (const k of ['iA', 'iB', 'iC', 'iD', 'iE']) {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4);
      a.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute(k, a);
      this.A[k] = a;
    }
    g.instanceCount = 0; this.g = g;
    const m = new THREE.ShaderMaterial({
      ...HOA, uniforms: this.U,
      vertexShader: `
attribute vec4 iA, iB, iC, iD, iE; varying vec2 u; varying vec4 vC, vD, vE; varying float vK;
void main() {
  u = position.xy; vC = iC; vD = iD; vE = iE; vK = iA.w; vec3 p = iA.xyz; float mo = iB.w, day = .26 * min(iC.x, iC.y);
  vec3 ph = vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x), le = vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y), w;
  if (mo < .5) { float c = cos(iB.x), s = sin(iB.x); vec2 q = u * iC.xy; q = vec2(q.x * c - q.y * s, q.x * s + q.y * c); w = p + ph * q.x + le * q.y; }
  else if (mo < 1.5) { vec3 d = iB.xyz, n = cross(d, cameraPosition - p); float l = length(n); n = l > 1e-4 ? n / l : ph; w = p + d * u.y * iC.y + n * u.x * iC.x; day = .2 * iC.x; }
  else { float c = cos(iB.x), s = sin(iB.x); vec2 q = u * iC.xy; w = p + vec3(q.x * c - q.y * s, 0., -(q.x * s + q.y * c)); day = .02; }
  vec4 v = viewMatrix * vec4(w, 1.), c = projectionMatrix * v; v.z += day; vec4 e = projectionMatrix * v; c.z = e.z / e.w * c.w; gl_Position = c; }`,
      fragmentShader: `
precision highp float; varying vec2 u; varying vec4 vC, vD, vE; varying float vK; uniform sampler2D N; uniform float T; ${GL_LUA}
void main() {
  float r = length(u), k = vC.z, s = vC.w, op = vD.a, a = 0., K = floor(vK + .5); vec3 c = vD.rgb, c2 = vE.rgb; float cong = vE.a;
  if (K < .5) { float d = max(0., 1. - r); a = d * d * (.55 + .45 * d); c = mix(c, c2, a * a); }
  else if (K < 1.5) { float y = u.y * .5 + .5, w = mix(.12, 1., smoothstep(0., .75, y)) * smoothstep(1., .86, y), x = abs(u.x) / max(w, .02), d = max(0., 1. - x); a = (d * d * .7 + smoothstep(.45, .1, x)) * smoothstep(0., .3, y); a = min(a, 1.); c = mix(c, c2, smoothstep(.5, .1, x)); }
  else if (K < 2.5) { vec2 q = u * .3 + s; float n = texture2D(N, q - vec2(0., k * .16)).r * .65 + texture2D(N, q * 2.1 + k * .1).b * .35, v = 1. - r + (n - .5) * 1.25 - k * k * .75; a = smoothstep(.12, .42, v); float l = smoothstep(-.7, .9, u.y * .75 - u.x * .35 + (n - .5) * 2.2); c = mix(c, c2, l); }
  else if (K < 3.5) { float th = mix(.22, .035, k), n = texture2D(N, u * .24 + s).r, R = .88 + (n - .5) * .12, d = R - r; a = smoothstep(-.012, .012, d) * smoothstep(th, 0., d); a = min(1., a * a * .8 + smoothstep(-.012, .008, d) * smoothstep(th * .32, th * .22, d) * .85); c = mix(c, c2, smoothstep(th * .3, 0., d)); }
  else if (K < 4.5) { vec2 q = abs(u); float p = exp(-q.x * 20.) * pow(max(0., 1. - q.y), 2.) + exp(-q.y * 20.) * pow(max(0., 1. - q.x), 2.), d = max(0., 1. - r); a = min(1., p + d * d * d * .7); c = mix(c, c2, min(1., p)); }
  else if (K < 5.5) { float y = u.y * .5 + .5, t = T * 1.5 + s * 7.; float n = texture2D(N, vec2(u.x * .2 + s, y * .3 - t * .38)).r, m = texture2D(N, vec2(u.x * .38 - s, y * .55 - t * .8)).b; float x = u.x + (n - .5) * 1.1 * y; float w = pow(max(0., 1. - y), .62) * smoothstep(-.06, .22, y) * .8, v = w - abs(x) + (m - .5) * .62 * (.25 + y) - k * k * .8; a = smoothstep(.0, .05, v); c = daiLua(v, c, c2); }
  else if (K < 6.5) { vec2 q = u * vE.a * .5 + s; float e = texture2D(N, q).g, n = texture2D(N, u * .34 + s).r, n2 = texture2D(N, u * .65 - s * 1.3).b; float m = smoothstep(.92, .38, r + (n - .5) * .72 + (n2 - .5) * .28), l = smoothstep(.2, .03, e), l2 = smoothstep(.52, .0, e) * .32, nong = 1. - k; c = mix(vD.rgb * .75, vD.rgb, smoothstep(.0, .5, nong)); c = mix(c, c2, l * smoothstep(.35, .9, nong) * (1. - r)); float sang = (l + l2 * nong) * m * smoothstep(0., .25, nong); float cha = m * (.6 - .28 * l) * smoothstep(0., .3, nong); gl_FragColor = vec4(c * sang * op + vec3(.09, .05, .04) * cha * op * (1. - l), cha * op); return; }
  else if (K < 7.5) { float n = texture2D(N, u * .32 + s).r, n2 = texture2D(N, u * .7 - s).b; float m = .88 - r + (n - .5) * .72 + (n2 - .5) * .26 - k * k * .55; float v = smoothstep(.06, .16, m), bo = v * smoothstep(.22, .11, m) * smoothstep(.42, .72, n2); float w1 = texture2D(N, u * .5 + vec2(T * .05, s)).g, w2 = texture2D(N, u * .42 - vec2(s, T * .06)).g, ca = smoothstep(.44, .0, w1 * .6 + w2 * .6 - .1); c = mix(c, c2, min(1., bo * .7 + ca * .42)); a = v * (.44 + bo * .28 + ca * .16); }
  else if (K < 8.5) { float b = floor(T * 15. + s * 9.), z = b * .37 + s; float e = abs(texture2D(N, u * .33 * vC.x * .6 + z).r - .5), f = abs(texture2D(N, u * .5 * vC.x * .6 - z * 1.7).b - .5), m = smoothstep(.92, .32, r + k * .5 + (texture2D(N, u * .3 + s).r - .5) * .45); a = (smoothstep(.028, .006, e) + smoothstep(.12, 0., e) * .28 + smoothstep(.03, .004, f) * .5) * m; c = mix(c, c2, smoothstep(.028, .0, e)); a = min(a, 1.); }
  else if (K < 9.5) { float x = abs(u.x) / mix(1., mix(1., .08, smoothstep(-.6, 1., u.y)), k), y = smoothstep(1., .93, abs(u.y)); a = smoothstep(.28, .12, x) + pow(max(0., 1. - x), 2.4) * .62; a = min(a, 1.) * y; c = mix(c, c2, smoothstep(.32, .12, x)); }
  else if (K < 10.5) { float y = u.y * .5 + .5; vec2 q = vec2(u.x / mix(1., .12, smoothstep(.35, 1., y)), u.y * 1.05 + .05); float d = length(q), v = smoothstep(1., .93, d); a = v * (.38 + .6 * smoothstep(.45, .98, d)); float h = smoothstep(.28, .12, length(u - vec2(-.3, -.05))); c = mix(c, c2, max(h, smoothstep(.72, .98, d) * .8)); a = max(a, h * v); }
  else if (K < 11.5) { float d = u.y + abs(u.x) * .95, b = smoothstep(-.12, -.02, d) * smoothstep(.62, .5, d) * smoothstep(1., .9, abs(u.x)); a = b; c = mix(c, c2, smoothstep(.1, .55, d)); }
  else if (K < 12.5) { float v = smoothstep(1., .97, r), f = pow(min(r, 1.), 4.), y = u.y; float e = texture2D(N, u * .62 / (1.3 - r * r * .55) + s).g, l = smoothstep(.09, .02, e) * (.25 + .75 * f), q = smoothstep(.09, .0, abs(fract(T * .33 + s) * 3.4 - 1.7 - (y + u.x * .5))) * .55, h = smoothstep(.17, .05, length((u - vec2(-.42, .5)) * vec2(1., 1.5))); a = v * min(1., .1 + f * .85 + l * .4 + q + h * .8); c = mix(c, c2, clamp(f * .55 + q + h + l * .4, 0., 1.)); }
  else if (K < 13.5) { vec2 q = u - vec2(0., -.42); float R = length(q), g = atan(q.x, q.y), ng = 1. - smoothstep(1.22, 1.28, R), day = .62 * smoothstep(1.35, .15, abs(g)), tr = smoothstep(1.28 - day - .02, 1.28 - day * .55, R), n = texture2D(N, vec2(g * .22 + s - k * .2, R * .5)).r, hien = smoothstep(0., .22, k * 3.1 - (g + 1.35)) * smoothstep(1.05, .5, k + (n - .5) * .5 + (1.35 - g) * .1); a = ng * tr * hien; float e = smoothstep(.55, 1., (R - (1.28 - day)) / max(day, .01)); c = mix(c, c2, max(e, smoothstep(.62, .72, n) * .6)); a *= .5 + .5 * e; }
  else if (K < 14.5) { vec2 q = abs(u); float d = q.x * 1.35 + q.y * .82; float v = smoothstep(.96, .88, d), edge = smoothstep(.66, .92, d); float fac = smoothstep(.02, .45, abs(u.x - u.y * .4)); a = v * (.62 + .36 * edge); c = mix(c, c2, clamp(edge * .75 + (1. - fac) * .45, 0., 1.)); }
  else { float n = texture2D(N, u * .35 + s).r, n2 = texture2D(N, u * .82 - s * 1.7).b, cr = texture2D(N, u * .58 + s * .5).g; float m = .84 - r + (n - .5) * .82 + (n2 - .5) * .35 - k * k * .45; float v = smoothstep(.08, .28, m); float khe = smoothstep(.24, .04, cr); c = mix(c, c2, clamp(khe * .65 + n2 * .35, 0., 1.)); a = v * (.45 + khe * .35); }
  a *= op; if (a < .004) discard; gl_FragColor = vec4(c * a, a * (1. - cong)); }`
    });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20; this.mesh.visible = false;
    scene.add(this.mesh);
  }
  datGio(tt) {
    if (!tt) return;
    this.gio.x = tt.gio ? tt.gio[0] : .6;
    this.gio.z = tt.gio ? tt.gio[1] : .2;
    this.gio.suc = tt.sucGio == null ? .35 : tt.sucGio;
    this.gio.mua = tt.mua || 0;
    this.gio.dem = tt.dem ? 1 : 0;
  }
  o(K, x, y, z, mo, bx, by, bz, w, h, k, s, c, c2, op, cong) {
    if (this.n >= this.max || op <= .003 || w <= .001) return;
    // vẽ ngay từng khung: hình nhỏ thành miếng đất, chỉ quầng loé và vết trên sàn còn là ánh sáng
    const T = mo === 2 ? null : TUC_DAT[K]; if (T && typeof HX !== 'undefined' && HX.tuc) { const q = Math.min(1, .35 + op * .65), t = Math.min(1, (cong || 0) * .5 + .15); HX.tuc(T[0], [x, y, z, bx, by, bz, mo, w * T[1] * q, h * T[2] * q, k, [c[0] + (c2[0] - c[0]) * t, c[1] + (c2[1] - c[1]) * t, c[2] + (c2[2] - c[2]) * t]]); return; }
    if (K === 0) op *= .5;
    const i = this.n++ * 4, { iA, iB, iC, iD, iE } = this.A;
    const A = iA.array, B = iB.array, C = iC.array, D = iD.array, E = iE.array;
    A[i] = x; A[i + 1] = y; A[i + 2] = z; A[i + 3] = K;
    B[i] = bx; B[i + 1] = by; B[i + 2] = bz; B[i + 3] = mo;
    C[i] = w; C[i + 1] = h; C[i + 2] = k; C[i + 3] = s;
    D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; D[i + 3] = op;
    E[i] = c2[0]; E[i + 1] = c2[1]; E[i + 2] = c2[2]; E[i + 3] = cong;
  }
  h(k, p, v, o = {}) {
    // hạt bay giờ là miếng đất nặn (v2.6): chỉ vết trên sàn và quầng loé lớn còn vẽ bằng ánh sáng
    const D = o.san || o.sang ? null : HAT_DAT[k]; if (D && typeof HX !== 'undefined' && HX.dat) { const l0 = (o.lon || [1, 1])[0], l1 = (o.lon || [1, 1])[1], c = k === 'tia' || k === 'giot' ? (o.h || o.w || .3) * 1.5 : (o.w || .3) * D[1]; if (k === 'quang' && (o.w || .3) > .5) { o.op = (o.op == null ? 1 : o.op) * .3; } else { if (D[2] && Math.random() > D[2]) return {}; const M = [o.mau || '#ffffff', o.mau || '#ffffff', o.mau2 || '#ffffff'], b = { p, v: [v[0], v[1], v[2]], mau: M.map(HX.hex), co: c * l0, co2: c * l1 * .8, song: (o.l || .5) * 1000, roi: o.g || 0, keo: o.can ? Math.exp(-o.can) : .6, oi: D[0], quay: o.xoay || 2, mo: o.giu || .45, xoay: o.cuon && o.tam ? { c: HX.V(o.tam[0], o.tam[1] || 0, o.tam[2]), w: o.cuon, len: 0 } : null }; if (o.tre) wait(o.tre * 1000).then(() => HX.mot(b)); else HX.mot(b); return b; } }
    if (k === 'liem') return {};
    if (this.hat.length >= this.max * .82) this.hat.shift();
    const q = {
      K: SK[k] == null ? 0 : SK[k], x: p[0], y: p[1], z: p[2], vx: v[0], vy: v[1], vz: v[2],
      t: -(o.tre || 0), l: o.l || .5, g: o.g || 0, can: o.can || 0, w: o.w || .3, h: o.h || o.w || .3,
      l0: (o.lon || [1, 1])[0], l1: (o.lon || [1, 1])[1], c: sM(o.mau || '#ffffff'), c2: sM(o.mau2 || '#ffffff'),
      op: o.op == null ? 1 : o.op, cong: o.cong == null ? 1 : o.cong, keo: o.keo || 0,
      r: o.r == null ? Math.random() * 6.28 : o.r, xoay: o.xoay || 0, s: Math.random(),
      vao: o.vao == null ? .12 : o.vao, san: o.san || 0, nhap: o.nhap || 0, cuon: o.cuon || 0,
      tam: o.tam, giu: o.giu || .45, dat: o.dat, gioK: o.gioK == null ? (k === 'khoi' || k === 'lua' || k === 'quang' ? 1 : .35) : o.gioK
    };
    this.hat.push(q); return q;
  }
  // vết hữu cơ nằm trên sàn (cấm vòng tròn)
  s(k, p, r, o = {}) {
    const kk = k === 'vong' ? 'vet' : k;
    return this.h(kk, [p[0], .042 + (o.y || 0), p[2]], [0, 0, 0], { san: 1, w: r, h: r, l: .6, gioK: 0, ...o });
  }
  xoa() { this.hat.length = 0; this.mi.length = 0; this.n = 0; this.g.instanceCount = 0; this.mesh.visible = false; }
  get ban() { return this.hat.length > 0; }
  mo(sang, phep) { this.sang = sang; this.phep = phep; }
  dau() { this.n = 0; }
  buoc(dt) {
    this.t += dt; this.U.T.value = this.t;
    const H = this.hat, S = this.sang, G = this.gio;
    const gx = G.x * G.suc, gz = G.z * G.suc, mua = G.mua;
    for (let v = 0; v < 2; v++) for (let i = H.length - 1; i >= 0; i--) {
      const h = H[i]; if (!!h.san === !!v) continue;
      h.t += dt; if (h.t < 0) continue;
      const k = h.t / h.l; if (k >= 1) { h.het = 1; continue; }
      const cn = h.can ? Math.exp(-h.can * dt) : 1;
      h.vx *= cn; h.vy = h.vy * cn - h.g * dt; h.vz *= cn;
      if (!h.san && h.gioK) { h.vx += gx * h.gioK * dt * 1.4; h.vz += gz * h.gioK * dt * 1.4; }
      if (h.cuon && h.tam) {
        const dx = h.x - h.tam[0], dz = h.z - h.tam[2], a = h.cuon * dt, cs = Math.cos(a), sn = Math.sin(a);
        h.x = h.tam[0] + dx * cs - dz * sn; h.z = h.tam[2] + dx * sn + dz * cs;
      }
      h.x += h.vx * dt; h.y += h.vy * dt; h.z += h.vz * dt; h.r += h.xoay * dt;
      if (!h.san && h.g > 0 && h.y < .04) { h.y = .04; h.vy *= -.32; h.vx *= .48; h.vz *= .48; }
      const e = 1 - (1 - k) * (1 - k);
      let z = h.l0 + (h.l1 - h.l0) * e;
      if (h.K === 5 && mua > .15) {
        z *= 1 - mua * .32;
        if (Math.random() < mua * dt * 2.2) this.h('khoi', [h.x, h.y + .2, h.z], [gx * .7, .9, gz * .7], { w: .26, lon: [.5, 1.5], l: .55, mau: '#c8d4dc', mau2: '#ffffff', cong: 0, op: .38, giu: .2 });
      }
      const mo = Math.min(1, k / h.vao) * (k > h.giu ? 1 - Math.pow((k - h.giu) / (1 - h.giu), 1.6) : 1);
      let op = h.op * S * mo;
      if (h.K >= 5 && h.K <= 7 || h.K === 2 || h.K === 15) {
        op = Math.min(1, h.op * Math.min(1, S * 1.15) * Math.min(1, k / h.vao) * (h.K === 5 ? 1 : k > h.giu ? 1 - (k - h.giu) / (1 - h.giu) : 1));
      }
      if (h.nhap && (Math.floor(this.t * 24 + h.s * 9) & 1)) op *= .35;
      if (h.san) this.o(h.K, h.x, h.y, h.z, 2, h.r, 0, 0, h.w * z, h.h * z, k, h.s, h.c, h.c2, op, h.cong);
      else if (h.keo) { const l = Math.hypot(h.vx, h.vy, h.vz) || 1e-3; this.o(h.K, h.x, h.y, h.z, 1, h.vx / l, h.vy / l, h.vz / l, h.w * z, h.h * z * (1 + Math.min(1.5, l * h.keo * .12)), k, h.s, h.c, h.c2, op, h.cong); }
      else if (h.dat) this.o(h.K, h.x, h.y, h.z, 1, h.dat[0], h.dat[1], h.dat[2], h.w * z, h.h * z, k, h.s, h.c, h.c2, op, h.cong);
      else this.o(h.K, h.x, h.y, h.z, 0, h.r, 0, 0, h.w * z, h.h * z, k, h.s, h.c, h.c2, op, h.cong);
    }
    let w = 0; for (let i = 0; i < H.length; i++) if (!H[i].het) H[w++] = H[i]; H.length = w;
  }
  cuoi() {
    const g = this.g; g.instanceCount = this.n; this.mesh.visible = this.n > 0; this.dem = this.n;
    if (!this.n) return;
    for (const k in this.A) { const a = this.A[k]; a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true; }
  }
}

// ---- vỏ ba chiều: nón đèn rọi chiêu cuối, cột lửa/nước/gió, sóng nước ----
const voMat = (U, vs, fs, them = {}) => new THREE.ShaderMaterial({ ...HOA, uniforms: { ...U, k: { value: 0 }, op: { value: 1 }, ma: { value: new THREE.Vector3(1, 1, 1) }, mb: { value: new THREE.Vector3(1, 1, 1) }, ...them }, vertexShader: vs, fragmentShader: fs });
class VoSang {
  constructor(scene, U) {
    this.s = scene; this.U = U;
    const g = new THREE.CylinderGeometry(1, 1, 1, 36, 12, true); g.translate(0, .5, 0);
    // nón đèn rọi từ trên xuống con tung chiêu cuối (không vẽ đĩa tròn trên sàn)
    this.non = new THREE.Mesh(g, voMat(U, `varying vec2 v; varying float f; void main() { v = uv; vec3 p = position; p.xz *= mix(1., .18, p.y); vec3 n = normalize(normalMatrix * normal); vec4 q = modelViewMatrix * vec4(p, 1.); f = abs(dot(n, normalize(-q.xyz))); gl_Position = projectionMatrix * q; }`,
      `precision highp float; varying vec2 v; varying float f; uniform sampler2D N; uniform float T, op; uniform vec3 ma; void main() { float n = texture2D(N, vec2(v.x * 2., v.y * .05 + T * .012)).r; float a = pow(f, 1.8) * smoothstep(0., .16, v.y) * mix(.75, .32, v.y) * (.55 + .7 * n) * smoothstep(1., .75, v.y) * op; gl_FragColor = vec4(ma * a, 0.); }`));
    const vs = `varying vec2 v; varying float f, h; uniform float T, k, kieu, loe; uniform sampler2D N; void main() { v = uv; vec3 p = position; h = p.y; float n = texture2D(N, vec2(uv.x * 2., p.y * .35 - T * (kieu < .5 ? .7 : 1.1))).r - .5; float R = kieu < .5 ? mix(1.12, .5, pow(p.y, .8)) + .18 * sin(p.y * 9. - T * 11.) * p.y : mix(.62, .5, p.y) + .9 * pow(max(0., p.y - .62), 1.6) + .5 * pow(max(0., .22 - p.y), 1.); p.xz *= R * (1. + n * .5) + loe * p.y; vec3 m = normalize(normalMatrix * normal); vec4 q = modelViewMatrix * vec4(p, 1.); f = abs(dot(m, normalize(-q.xyz))); gl_Position = projectionMatrix * q; }`;
    const fs = `precision highp float; varying vec2 v; varying float f, h; uniform sampler2D N; uniform float T, op, k, kieu; uniform vec3 ma, mb; ${GL_LUA}
void main() { float xo = v.x + h * .22; float n = texture2D(N, vec2(xo * 2., h * .42 - T * .95)).r, m = texture2D(N, vec2(xo * 4. + .3, h * .8 - T * 1.7)).b;
  if (kieu < .5) { float w = .95 - h * .92 + (n - .5) * 1.25 + (m - .5) * .5 - k * k * 1.5; float a = smoothstep(.0, .07, w) * smoothstep(-.02, .06, h); vec3 c = daiLua(w * .72 - .02, ma, mb); a *= mix(.55, 1., f) * op; if (a < .01) discard; gl_FragColor = vec4(c * a, a * .45); }
  else { float w = .62 + (n - .5) * 1.1 + (m - .5) * .55 - k * k * 1.3 - smoothstep(.8, 1., h) * .5; float a = smoothstep(.0, .06, w), bo = smoothstep(.34, .2, w) + smoothstep(.62, .75, n) * .7 + pow(1. - f, 2.) * .7; vec3 c = mix(ma, mb, clamp(bo, 0., 1.)); a *= (.62 + .38 * clamp(bo, 0., 1.)) * op; if (a < .01) discard; gl_FragColor = vec4(c * a, a * .8); } }`;
    const cot = () => new THREE.Mesh(g, voMat(U, vs, fs, { kieu: { value: 0 }, loe: { value: 0 } }));
    this.cot = [cot(), cot()];
    const P = [[-1.75, 0], [-1.15, .2], [-.62, .6], [-.2, 1.02], [.14, 1.24], [.42, 1.22], [.6, 1.02], [.62, .8], [.5, .66]];
    const gs = new THREE.BufferGeometry(), nx = 40, nv = 28, V = [], I = [], Q = [];
    const cr = t => {
      const x = t * (P.length - 1), i = Math.min(P.length - 2, x | 0), f = x - i;
      const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
      return [0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * f * f + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * f * f * f));
    };
    for (let j = 0; j <= nv; j++) {
      const [z, y] = cr(j / nv);
      for (let i = 0; i <= nx; i++) {
        V.push(i / nx * 2 - 1, y, z); Q.push(i / nx, j / nv);
        if (i < nx && j < nv) { const a = i + j * (nx + 1); I.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1); }
      }
    }
    gs.setAttribute('position', new THREE.Float32BufferAttribute(V, 3));
    gs.setAttribute('uv', new THREE.Float32BufferAttribute(Q, 2));
    gs.setIndex(I);
    this.song = new THREE.Mesh(gs, voMat(U, `varying vec2 v; varying vec3 q0; varying float cc; uniform float T, k, W; uniform sampler2D N; void main() { v = uv; vec3 p = position; float x = p.x, n = texture2D(N, vec2(x * .35 + T * .1, T * .16)).r - .5; float c = (1. - .55 * x * x) * (1. + n * .5); c *= sqrt(max(0., 1. - pow(abs(x), 5.))); cc = c; p.y *= c; p.z = p.z * mix(1., c, .5) - x * x * .75 + n * .3; p.x = x * W; vec4 m = modelViewMatrix * vec4(p, 1.); q0 = -m.xyz; gl_Position = projectionMatrix * m; }`,
      `precision highp float; varying vec2 v; varying vec3 q0; varying float cc; uniform sampler2D N; uniform float T, op, k, dac; uniform vec3 ma, mb; void main() { vec3 n = normalize(cross(dFdx(q0), dFdy(q0))); float fr = pow(1. - abs(dot(n, normalize(q0))), 2.); float a1 = texture2D(N, vec2(v.x * 2.2, v.y * .8 - T * .75)).r, a2 = texture2D(N, vec2(v.x * 5., v.y * 1.6 - T * 1.2)).b, g = texture2D(N, vec2(v.x * 1.6 + T * .05, v.y * .9 - T * .5)).g; float so = smoothstep(.05, .5, v.y); vec3 c = mix(ma * vec3(.35, .5, .62), ma * .92, so); c = mix(c, mix(ma, mb, .55), smoothstep(.35, .62, v.y) * smoothstep(.4, .6, a1) * .8 + fr * .5); c = mix(c, mb, smoothstep(.16, .03, g) * .3 * so); float bot = smoothstep(.55, .62, v.y + (a2 - .5) * .6 + (a1 - .5) * .35); c = mix(c, vec3(.96, .98, 1.), bot * .9); if (!gl_FrontFacing) n = -n; float va = sin((v.y * 9. + a1 * 1.6 - T * .9) * 6.283); c *= (.66 + .42 * max(0., dot(n, normalize(vec3(.35, .85, .45))))) * (1. + .07 * va); float a = smoothstep(.0, .04, v.y + (a1 - .5) * .16) * smoothstep(0., .05, v.x + (a2 - .5) * .05) * smoothstep(1., .95, v.x + (a2 - .5) * .05) ; a *= smoothstep(-.05, .1, 1. - k * 1.1 + (a2 - .5) * .7) * op; if (a < .01) discard; gl_FragColor = vec4(c * a, a); }`, { W: { value: 3 }, dac: { value: .5 } }));
    for (const m of [this.non, ...this.cot, this.song]) { m.visible = false; m.frustumCulled = false; m.renderOrder = 18; scene.add(m); }
    this.song.renderOrder = 17;
  }
  tat() { for (const m of [this.non, ...this.cot, this.song]) m.visible = false; }
}

// ---- đèn thật: hai đèn chớp cho đòn (ban đêm rọi rõ cảnh quanh nó), một đèn rọi cho con tung chiêu cuối ----
class DenChieu {
  constructor(scene) {
    this.p = [0, 1].map(() => { const l = new THREE.PointLight('#ffffff', 0, 8.2, 1.45); l.position.set(0, 1, 0); scene.add(l); return { l, t: 0, ms: 1, i: 0 }; });
    this.n = 0;
    this.r = new THREE.PointLight('#fff0cf', 0, 6.2, 1); this.r.position.set(0, 3.6, 0); scene.add(this.r);
    this.ai = null; this.kr = 0; this.muc = 0; this.mau = '#fff0cf'; this.dem = 0;
  }
  chop(p, mau, luc = 30, ms = 320, giu = 0) {
    const q = this.p[this.n = 1 - this.n];
    q.l.color.set(mau); q.l.position.set(p[0], Math.max(.7, p[1]), p[2]);
    q.i = luc * (this.dem ? 1.45 : 1); q.t = q.ms = ms; q.giu = giu;
    return q;
  }
  roi(con, mau = '#fff0cf') { this.ai = con || this.ai; this.muc = con ? 1 : 0; if (con) { this.mau = mau; this.r.color.set(mau); } }
  tat() { for (const q of this.p) { q.t = 0; q.l.intensity = 0; } this.kr = this.muc = 0; this.r.intensity = 0; }
  buoc(ms, sang) {
    for (const q of this.p) {
      if (q.t > 0) {
        q.t -= ms;
        const k = Math.max(0, q.t / q.ms), g = q.giu;
        q.l.intensity = q.i * sang * (g && k > 1 - g ? 1 : Math.pow(k / (1 - (g || 0)), 1.7));
      } else q.l.intensity = 0;
    }
    this.kr += (this.muc - this.kr) * Math.min(1, ms / 90);
    if (this.kr < .01 && !this.muc) this.kr = 0;
    if (this.kr > 0 && this.ai) { const p = this.ai.g.position; this.r.position.set(p.x - .4, p.y + 3.4, p.z + .7); }
    this.r.intensity = this.kr * 7.8;
  }
}
