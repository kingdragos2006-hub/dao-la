// ===== Hiệu ứng trận đánh: miếng đất nặn nhỏ bật ra, nảy một cái rồi teo đi. Không hào quang, không tấm trong suốt =====
// Mỗi hình đất (luoi/do_*.js, nướng từ models/do.mjs) là một InstancedMesh; mọi hạt và mọi đạo cụ đều là một ô trong đó.
// hạt: tự bay theo trọng lực. miếng: do từng chiêu điều khiển theo thời gian. Lúc rảnh không tốn lần vẽ nào.
const HI_MAU = {
  lua: ['#f7661e', '#ffd94a', '#d62e14', '#ff9b26'],
  la: ['#5eb83e', '#d2f58a', '#2d7826', '#88d458'],
  dat: ['#b8763e', '#f0c98e', '#73421e', '#9c5c2c'],
  nuoc: ['#248ae0', '#d8f6ff', '#135ba6', '#6bc0f2'],
  dien: ['#ffca18', '#fff9c4', '#e38c00', '#5896ff'],
  gio: ['#4cccb5', '#e8fff9', '#248f7e', '#8ce8d8'],
  bang: ['#4ad4fa', '#f2feff', '#1d8eb8', '#8ae8ff'],
  sat: ['#7d99b0', '#eef6fc', '#43596b', '#b8cddc'],
  doc: ['#9634cc', '#b8ff5e', '#521875', '#c870f0'],
  vo: ['#d62839', '#ffb8b0', '#821220', '#ffd56b'],
  via: ['#7c6ee6', '#f3f0ff', '#433699', '#b8b0ff'],
  dem: ['#3c2668', '#bc8aff', '#160e29', '#7048b8'],
  com: ['#fffaf0', '#f6ead0'], khoi: ['#efe3cb', '#d9cdb8', '#c2b5a0'], bui: ['#dcc296', '#cbb083', '#e8d5ae'], tro: ['#a89f9a', '#8c8484', '#c4bbb0'], trang: ['#ffffff', '#f8ecd2', '#eadfc8'], manh: ['#c9683c', '#b5542e', '#dd8a58'], xu: ['#ffffff'],
};
HI_MAU.co = HI_MAU.la;
// sức chứa nới đủ cho chiêu đánh cả ba con cùng lúc: trước đây 'set' chỉ 4 miếng nên đánh nhiều con thì mất tia
const HI_HINH = [['vien', 300], ['khoi', 130], ['con', 520], ['lua', 150], ['la', 200], ['hat', 200], ['giot', 200], ['manh', 120], ['com', 48, 1], ['xu', 100, 1], ['vet', 28], ['sao', 60], ['set', 16, 1], ['be', 8, 1], ['sen', 90, 1], ['gai', 110, 1], ['mam', 72, 1], ['nam', 30, 1], ['oc', 70, 1], ['giay', 80, 1], ['ngoi', 70, 1], ['bang', 80, 1], ['rom', 90], ['than', 80, 1], ['nan', 80], ['kep', 50, 1], ['bun', 110], ['chuz', 18], ['mui', 30], ['ocsen', 6, 1], ['khoac', 8, 1], ['mxich', 84], ['khiend', 18, 1], ['ot', 14], ['xuong', 8], ['canhg', 12], ['bom', 6, 1], ['re', 80, 1], ['tre', 20, 1], ['tru', 2, 1], ['mai', 1, 1], ['canh', 2, 1], ['du', 12, 1], ['tamgo', 12, 1], ['giapt', 12, 1], ['giapp', 12, 1], ['giayn', 200, 1], ['dauson', 14, 1], ['gachchan', 90, 1], ['laphuong', 110], ['hoaphuong', 170], ['canhphuong', 420]]; // tên, sức chứa, có đổ bóng
const HI_V = v => v && v.isVector3 ? [v.x, v.y, v.z] : v, hiR = (a, b) => a + Math.random() * (b - a), hiK = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, hiL = (a, b, t) => a + (b - a) * t;
const hiBat = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(2, -8 * t) * Math.cos(t * 10.5); // bật ra, quá đà rồi về: kiểu đất dẻo
const hiTeo = t => t <= 0 ? 1 : t >= 1 ? 0 : 1 - t * t * (2.6 * t - 1.6); // phồng nhẹ rồi teo về 0
const hiMem = t => { t = hiK(t); return t * t * (3 - 2 * t); };

function matHieu() { // vật liệu đất của trò chơi, thêm màu riêng từng miếng
  if (matHieu.m) return matHieu.m; const m = matDat({ vai: .9, luc: .5, rung: .055 }), cu = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => { cu(s, r); s.fragmentShader = s.fragmentShader.replace('vec3 sm = pow(vMau, vec3(2.2));', `vec3 sm = pow(vMau, vec3(2.2));
#ifdef USE_COLOR
sm *= vColor.rgb;
#endif
`); s.vertexShader = s.vertexShader.replace(/gio \* 7\. \+/, 'gio * 7. + HI_LECH +').replace(/gio \* 6\.1 \+/, 'gio * 6.1 + HI_LECH +').replace('#include <common>', `#include <common>
#ifdef USE_INSTANCING
#define HI_LECH instanceMatrix[3].x * 6.
#else
#define HI_LECH 0.
#endif`); };
  m.customProgramCacheKey = () => 'hieu'; return matHieu.m = m;
}

class Hieu {
  constructor(scene) {
    this.s = scene; this.hat = []; this.mi = []; this.so = 0; this.doi = 0; this.nhe = 0; this.t = 0; this.vua = 0; this.nong = 2; this.cam = null; /* gán máy quay vào đây thì luôn đúng hướng; không gán thì lấy từ khung vẽ trước */ this.mm = {};
    this.qC = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.3, 0, 0)); this.pC = new THREE.Vector3(0, 3, 9); this.kho = {}; const mat = matHieu();
    for (const [k, n, bong] of HI_HINH) { const im = new THREE.InstancedMesh(hinhLuoi('do_' + k), mat, n); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); im.instanceColor.setUsage(THREE.DynamicDrawUsage); im.count = 0; im.visible = false; im.frustumCulled = false; im.castShadow = !!bong; im.receiveShadow = true; im.onBeforeRender = (r, s, c) => this._cam(c); im.max = n; im.n = 0; this.kho[k] = im; scene.add(im); }
  }
  get ban() { return this.so > 0 || this.hat.length > 0 || this.nong > 0; }
  datChat(k) { this.nhe = k === 'nhe' ? 1 : 0; for (const [k2, , bong] of HI_HINH) this.kho[k2].castShadow = !!bong && (!this.nhe || k2 === 'tre' || k2 === 'tru' || k2 === 'mai' || k2 === 'canh'); }
  xoa() { this.doi++; this.so = 0; this.hat.length = this.mi.length = 0; this.vua = 1; this.capNhat(0); }
  _cam(c) { c.getWorldPosition(this.pC); c.getWorldQuaternion(this.qC); }
  // ---- nền ----
  _mau(h, k = 1) { if (Array.isArray(h)) return h; const id = h + k; if (this.mm[id]) return this.mm[id]; const c = new THREE.Color(h); return this.mm[id] = [c.r * k, c.g * k, c.b * k]; }
  _sl(n) { return this.nhe ? Math.ceil(n * .5) : n; }
  // chạy f(ms đã qua) trong ms, theo tốc độ trận; xoa() thì thôi
  _chay(ms, f) { const d = this.doi; this.so++; return new Promise(r => tw(ms, k => { if (d === this.doi) f(k * ms, k); }, 'lin').then(() => { if (d === this.doi) { this.so--; this.vua = 1; r(); } })); }
  _cho(ms) { const d = this.doi; this.so++; return new Promise(r => wait(ms).then(() => { if (d === this.doi) { this.so--; r(); } })); }
  _m(k, mau, sang) { const m = { k, x: 0, y: 0, z: 0, q: new THREE.Quaternion(), a: 0, b: 0, c: 0, m: mau ? this._mau(mau, sang) : null, soi: 0, ph: Math.random() * 9 }; this.mi.push(m); return m; }
  _bo(ds) { for (const m of [].concat(ds)) m.chet = 1; }
  // một hạt bay. o: g trọng lực, l đời (giây), can cản gió, xoay tốc độ quay, lon phồng dần, nay số lần nảy, keo kéo dài theo hướng bay, tre chậm (giây), d [dài, dày, dày]
  _h(k, x, y, z, vx, vy, vz, s, mau, o = {}) {
    const cap = this.nhe ? 160 : 420;
    if (this.hat.length + this.mi.length * .5 >= cap) { if (this.hat.length) this.hat.shift(); else return null; }
    const a = hiR(0, 6.28), b = hiR(-1, 1), c = Math.sqrt(1 - b * b), d = o.d || [1, 1, 1]; const h = { k, x, y, z, vx, vy, vz, s, m: this._mau(mau || '#ffffff', o.sang), g: o.g == null ? 10 : o.g, t: -(o.tre || 0), l: o.l || .7, can: o.can || 0, w: o.xoay == null ? hiR(-9, 9) : o.xoay, goc: hiR(0, 6.28), ax: c * Math.cos(a), ay: b, az: c * Math.sin(a), lon: o.lon || 0, nay: o.nay == null ? 1 : o.nay, keo: o.keo || 0, ep: 0, d, dam: 0 };
    if (o.q) { h.q = o.q; } this.hat.push(h); return h;
  }
  _ghi(k, x, y, z, qx, qy, qz, qw, a, b, c, m) {
    const im = this.kho[k], i = im.n; if (i >= im.max || !(a * b * c)) return; im.n++; const e = im.instanceMatrix.array, o = i * 16, x2 = qx + qx, y2 = qy + qy, z2 = qz + qz, xx = qx * x2, xy = qx * y2, xz = qx * z2, yy = qy * y2, yz = qy * z2, zz = qz * z2, wx = qw * x2, wy = qw * y2, wz = qw * z2;
    e[o] = (1 - yy - zz) * a; e[o + 1] = (xy + wz) * a; e[o + 2] = (xz - wy) * a; e[o + 3] = 0; e[o + 4] = (xy - wz) * b; e[o + 5] = (1 - xx - zz) * b; e[o + 6] = (yz + wx) * b; e[o + 7] = 0; e[o + 8] = (xz + wy) * c; e[o + 9] = (yz - wx) * c; e[o + 10] = (1 - xx - yy) * c; e[o + 11] = 0; e[o + 12] = x; e[o + 13] = y; e[o + 14] = z; e[o + 15] = 1;
    const f = im.instanceColor.array, j = i * 3; if (m) { f[j] = m[0]; f[j + 1] = m[1]; f[j + 2] = m[2]; } else f[j] = f[j + 1] = f[j + 2] = 1;
  }
  capNhat(dt) {
    if (this.cam) this._cam(this.cam); const ban = this.ban; if (!ban && !this.vua) return; this.vua = ban ? 1 : 0; this.t += dt; const H = this.hat, K = this.kho; for (const k in K) K[k].n = 0;
    for (let i = H.length - 1; i >= 0; i--) {
      const h = H[i]; h.t += dt; if (h.t < 0) continue; const k = h.t / h.l; if (k >= 1) { H[i] = H[H.length - 1]; H.pop(); continue; }
      const cn = h.can ? Math.exp(-h.can * dt) : 1; h.vx *= cn; h.vy = h.vy * cn - h.g * dt; h.vz *= cn; h.x += h.vx * dt; h.y += h.vy * dt; h.z += h.vz * dt; h.goc += h.w * dt;
      let s = h.s; const v = hiK(h.t / .1); s *= v * (1 + .5 * Math.sin(v * Math.PI)); if (h.lon) s *= .4 + .6 * Math.sqrt(k) * h.lon; if (k > .6) { const e = (k - .6) / .4; s *= 1 - e * e; }
      const r = s * .4; if (h.g > 0 && h.y < r && h.vy < 0) { h.y = r; if (h.nay > 0) { h.nay--; h.ep = hiK(-h.vy * .13, 0, .55); h.vy *= -.4; h.vx *= .55; h.vz *= .55; h.w *= .4; } else { h.vy = 0; h.vx *= .8; h.vz *= .8; h.w = 0; h.keo = 0; } }
      h.ep *= Math.exp(-13 * dt); let a = s * h.d[0], b = s * h.d[1], c = s * h.d[2], qx, qy, qz, qw;
      if (h.keo) { const l = Math.hypot(h.vx, h.vy, h.vz) || 1, ux = h.vx / l, uy = h.vy / l, uz = h.vz / l; qw = 1 + uy; qx = uz; qy = 0; qz = -ux; if (qw < .001) { qw = 0; qx = 1; qz = 0; } const n = Math.hypot(qx, qz, qw); qx /= n; qz /= n; qw /= n; const e = 1 + hiK(l * .09, 0, 1) * h.keo; b *= e; a /= Math.sqrt(e); c /= Math.sqrt(e); }
      else if (h.q) { qx = h.q.x; qy = h.q.y; qz = h.q.z; qw = h.q.w; } else { const g = h.goc * .5, sn = Math.sin(g); qx = h.ax * sn; qy = h.ay * sn; qz = h.az * sn; qw = Math.cos(g); }
      if (h.ep > .02) { a *= 1 + h.ep * .5; c *= 1 + h.ep * .5; b *= 1 - h.ep; } this._ghi(h.k, h.x, h.y, h.z, qx, qy, qz, qw, a, b, c, h.m);
    }
    let chet = 0; const nh = Math.floor(this.t * 13); for (const m of this.mi) { if (m.chet) { chet = 1; continue; } let a = m.a, b = m.b, c = m.c; if (m.soi) { const e = m.soi * Math.sin(nh * 2.4 + m.ph); a *= 1 - e; c *= 1 - e; b *= 1 + e * 1.4; } this._ghi(m.k, m.x, m.y, m.z, m.q.x, m.q.y, m.q.z, m.q.w, a, b, c, m.m); }
    if (chet) this.mi = this.mi.filter(m => !m.chet);
    if (this.nong > 0) { this.nong--; for (const k in K) { const im = K[k]; if (!im.n) { im.instanceMatrix.array.fill(0, 0, 16); im.instanceMatrix.array[15] = 1; im.n = 1; } } this.vua = 1; } // hai khung đầu: vẽ mỗi hình một miếng cỡ 0 để máy dịch sẵn, tránh khựng
    for (const k in K) { const im = K[k]; im.count = im.n; im.visible = im.n > 0; if (im.n) { im.instanceMatrix.clearUpdateRanges(); im.instanceMatrix.addUpdateRange(0, im.n * 16); im.instanceMatrix.needsUpdate = true; im.instanceColor.clearUpdateRanges(); im.instanceColor.addUpdateRange(0, im.n * 3); im.instanceColor.needsUpdate = true; } }
  }
  // ---- dụng cụ đặt miếng ----
  _dai(m, a, b, day, bu = .6) { const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], l = Math.hypot(x, y, z) || 1e-4; m.x = (a[0] + b[0]) / 2; m.y = (a[1] + b[1]) / 2; m.z = (a[2] + b[2]) / 2; HI_U.set(x / l, y / l, z / l); m.q.setFromUnitVectors(HI_Y, HI_U); m.a = m.c = day; m.b = l + day * bu; } // con đất nối từ a tới b
  _goc(m, ry, rx = 0, rz = 0) { m.q.setFromEuler(HI_E.set(rx, ry, rz, 'YXZ')); }
  _nhin(x, z) { return Math.atan2(this.pC.x - x, this.pC.z - z); } // góc quay để mặt hướng về máy quay
  _truc() { const q = this.qC, v = (x, y, z) => { HI_U.set(x, y, z).applyQuaternion(q); return [HI_U.x, HI_U.y, HI_U.z]; }; return { p: v(1, 0, 0), l: v(0, 1, 0), g: v(0, 0, 1) }; } // phải, lên, về phía máy quay
  _khung(ds, o = {}) { // đội hình: tâm c, hướng ra trước f, hướng ngang s, nửa bề ngang w, mép trước d
    const P = ds.map(HI_V), n = P.length, c = [0, 0, 0]; for (const p of P) { c[0] += p[0] / n; c[2] += p[2] / n; } let f = o.huong ? HI_V(o.huong) : [-c[0], 0, -c[2]], l = Math.hypot(f[0], f[2]); if (l < .3) { f = [this.pC.x - c[0], 0, this.pC.z - c[2]]; l = Math.hypot(f[0], f[2]) || 1; } f = [f[0] / l, 0, f[2] / l]; const s = [f[2], 0, -f[0]]; let w = 0, d = 0; for (const p of P) { w = Math.max(w, Math.abs((p[0] - c[0]) * s[0] + (p[2] - c[2]) * s[2])); d = Math.max(d, (p[0] - c[0]) * f[0] + (p[2] - c[2]) * f[2]); } return { c, f, s, w, d, P };
  }
  _nghieng(F, k) { const r = Math.atan2(F.f[0], F.f[2]); let e = this._nhin(F.c[0], F.c[2]) - r; e = Math.atan2(Math.sin(e), Math.cos(e)); if (Math.abs(e) > 1.5708) e -= Math.sign(e) * 3.1416; const g = r + e * k, f = [Math.sin(g), 0, Math.cos(g)], s = [f[2], 0, -f[0]]; let w = 0, d = 0; for (const p of F.P) { const x = p[0] - F.c[0], z = p[2] - F.c[2]; w = Math.max(w, Math.abs(x * s[0] + z * s[2])); d = Math.max(d, x * f[0] + z * f[2]); } return { c: F.c, f, s, w, d }; } // xoay hướng ra trước một phần về phía máy quay để không bị nhìn cạnh
  _hatNem(k, at, mau, n, v, len, s, o = {}) { for (let i = 0; i < n; i++) { const a = hiR(0, 6.28), r = v * hiR(.35, 1); this._h(k, at[0] + Math.cos(a) * .12, at[1] + hiR(-.1, .1), at[2] + Math.sin(a) * .12, Math.cos(a) * r, len * hiR(.45, 1.1), Math.sin(a) * r, s * hiR(.6, 1.35), mau[i % mau.length], { ...o, l: (o.l || .75) * hiR(.8, 1.2), d: o.d2 ? o.d2() : o.d }); } }
  _sao(at, mau, to = 1, n = 5, o = {}) { // ngôi sao va chạm: hai miếng đất dẹt dán chồng, bật ra trước mặt máy quay rồi teo, kèm mấy con đất văng
    n = this._sl(n); const T = this._truc(), gan = o.gan == null ? .55 : o.gan, p = at.map((v, i) => v + T.g[i] * gan), A = this._m('sao', mau[1] || mau[0], 1.25), B = this._m('sao', mau[0], 1.4), M = [], g0 = hiR(0, 6), z = new THREE.Quaternion(), lech = hiR(0, 6); for (let i = 0; i < n; i++) M.push([this._m('con', mau[i % mau.length], 1.2), lech + i / n * 6.283 + hiR(-.2, .2), hiR(.8, 1.15) * to]);
    return this._chay(270, (t, k) => { const e = 1 - Math.pow(1 - k, 3); [[A, 1.65, 0, 0], [B, 1.02, .35, .1]].forEach(([m, s, g, ra], j) => { const u = hiK((k - j * .04) / .3), h = s * to * (k < .42 ? .35 + .65 * hiBat(u) : hiTeo((k - .42) / .5)); m.q.copy(this.qC).multiply(z.setFromAxisAngle(HI_Z, g0 + g + e * .35 * (j ? -1 : 1))); m.x = p[0] + T.g[0] * ra; m.y = p[1] + T.g[1] * ra; m.z = p[2] + T.g[2] * ra; m.a = m.b = h; m.c = h * .9; });
      const th = .13 * to * (k < .4 ? 1 : 1 - Math.pow((k - .4) / .6, 1.6)); for (const [m, g, r] of M) { const c = Math.cos(g), s = Math.sin(g), q = d => p.map((v, i) => v + (T.p[i] * c + T.l[i] * s) * d); const g2 = hiK((k - .55) / .45); if (g2 > .9) { m.a = 0; continue; } this._dai(m, q(r * (.35 + e * .6 + g2 * .28)), q(r * (.5 + e * .75)), Math.max(th, .03)); } }).then(() => this._bo([A, B, ...M.map(x => x[0])]));
  }

  // ---- vụn bắn ----
  no(at, loai, o = {}) {
    at = HI_V(at); const n = this._sl(o.n || 16), v = o.luc || 2.8, l = o.len || 3.6, s = o.to || 1, M = HI_MAU[loai] || HI_MAU.trang, sao = (m, z) => o.sao !== 0 && this._sao(at, m, z), N = (k, a, sz, x) => this._hatNem(k, at, (x && x.mau) || M, Math.round(n * a), v, l, sz * s, x);
    if (loai === 'lua') { sao(['#ffd84e', '#f7992a', '#f0561f'], s); N('vien', .7, .17); for (let i = 0; i < n * .45; i++) { const a = hiR(0, 6.28), r = v * hiR(.2, .7), y = this._nhin(at[0], at[2]); this._h('lua', at[0] + Math.cos(a) * .2, at[1] - .15, at[2] + Math.sin(a) * .2, Math.cos(a) * r, l * hiR(.3, .75), Math.sin(a) * r, .42 * s * hiR(.7, 1.25), null, { g: 2.5, l: .55 * hiR(.8, 1.2), nay: 0, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, y + hiR(-.3, .3), -Math.cos(a - y) * .5, 'YXZ')) }); } }
    else if (loai === 'la' || loai === 'co') { sao(['#c4e09a', '#8fca5c'], s * .9); N('la', .75, .4, { g: 5.5, can: 1.6, l: 1 }); N('vien', .45, .12); }
    else if (loai === 'dat') { N('vien', .8, .2); N('khoi', .3, .42, { mau: HI_MAU.bui, g: .3, can: 3.5, lon: 1.3, l: .6 }); sao(['#e0b987', '#b87a48'], s * .85); }
    else if (loai === 'nuoc') { sao(['#d8f6ff', '#248ae0'], s * .88); N('giot', .8, .26, { keo: 1, nay: 0, l: .7 }); N('vien', .4, .11); }
    else if (loai === 'dien') { sao(['#fff9c4', '#ffca18'], s * 1.1); N('vien', .45, .14); N('con', .6, .36, { d: [.28, 1, .28], g: 7, l: .55, sang: 1.3 }); }
    else if (loai === 'gio') { sao(['#e8fff9', '#4cccb5'], s * .9); N('khoi', .45, .4, { g: -.4, can: 3, lon: 1.2, l: .6 }); N('vien', .5, .13); }
    else if (loai === 'bang') { sao(['#f2feff', '#4ad4fa'], s * .95); N('gai', .55, .3, { g: 8, l: .75, sang: 1.2 }); N('giot', .5, .2, { keo: 1, nay: 0, l: .65, sang: 1.15 }); }
    else if (loai === 'sat') { sao(['#eef6fc', '#7d99b0'], s * .92); N('manh', .7, .34, { l: .85, sang: 1.15 }); N('con', .45, .28, { d: [.25, 1, .25], g: 8, l: .5, mau: ['#eef6fc', '#7d99b0', '#ffd066'], sang: 1.25 }); }
    else if (loai === 'doc') { sao(['#b8ff5e', '#9634cc'], s * .92); N('vien', .65, .18, { g: 2, l: .75, sang: 1.18 }); N('khoi', .4, .4, { g: -.6, can: 2.2, lon: 1.25, l: .7, mau: ['#9634cc', '#521875', '#b8ff5e'] }); }
    else if (loai === 'vo') { sao(['#ffd56b', '#d62839'], s * 1.05); N('con', .55, .36, { d: [.3, 1.1, .3], g: 4, l: .48, sang: 1.25 }); N('vien', .6, .16, { sang: 1.2 }); }
    else if (loai === 'via') { sao(['#f3f0ff', '#7c6ee6'], s * .92); N('khoi', .5, .44, { g: -.9, can: 2, lon: 1.25, l: .75, mau: ['#7c6ee6', '#f3f0ff', '#433699'] }); N('vien', .5, .14, { g: -1, l: .7, sang: 1.25 }); }
    else if (loai === 'dem') { sao(['#bc8aff', '#3c2668'], s * .95); N('khoi', .55, .46, { g: -.4, can: 2.4, lon: 1.25, l: .75, mau: ['#160e29', '#3c2668', '#7048b8'] }); N('sao', .4, .22, { g: -.6, l: .6, mau: ['#bc8aff', '#fff2a8'], sang: 1.35 }); }
    else if (loai === 'com') { N('hat', 1.1, .24, { l: .85 }); N('vien', .25, .16); sao(['#fffaf0', '#f6e3b0'], s * .8); }
    else if (loai === 'xu') { N('xu', .8, .36, { l: 1 }); sao(['#fff3b8', '#ffd84e'], s * .85); }
    else if (loai === 'khoi') this.khoi(at, n * .7);
    else if (loai === 'manh') { N('manh', .75, .36, { l: 1, mau: o.mau }); N('vien', .45, .11); sao(['#f8ecd2', '#dd8a58'], s * .85); }
    else { sao(['#ffffff', '#f8ecd2'], s); N('vien', .8, .14); }
  }
  bui(at, n = 7) { at = HI_V(at); n = this._sl(n); for (let i = 0; i < n; i++) { const a = (i + hiR(-.3, .3)) / n * 6.283, r = hiR(1.5, 2.4); this._h('khoi', at[0] + Math.cos(a) * .4, .1, at[2] + Math.sin(a) * .4, Math.cos(a) * r, hiR(.35, .9), Math.sin(a) * r, hiR(.32, .52), HI_MAU.bui[i % 3], { g: -.2, can: 4.5, lon: 1.2, l: hiR(.42, .62), xoay: hiR(-3, 3) }); } this._hatNem('vien', [at[0], .12, at[2]], HI_MAU.dat, Math.ceil(n * .6), 1.9, 2.2, .1, { l: .5 }); }
  khoi(at, n = 8) { at = HI_V(at); n = this._sl(n); for (let i = 0; i < n; i++) { const a = hiR(0, 6.28), r = hiR(.2, .8); this._h('khoi', at[0] + Math.cos(a) * .25, at[1] + hiR(-.1, .3), at[2] + Math.sin(a) * .25, Math.cos(a) * r, hiR(.7, 1.5), Math.sin(a) * r, hiR(.4, .7), HI_MAU.tro[i % 3], { g: -.5, can: 1.6, lon: 1.3, l: hiR(.65, 1), xoay: hiR(-2, 2), tre: i * .025 }); } }
  vong(at, mau, r = 1.2, o = {}) {
    at = HI_V(at); const n = o.n || (this.nhe ? 12 : 18), ms = o.ms || 380, day = o.day || .13, T = this._truc(), u = o.dung ? T.p : [1, 0, 0], w = o.dung ? T.l : [0, 0, 1], c = o.dung ? at.map((v, i) => v + T.g[i] * (o.gan || 0)) : [at[0], Math.max(at[1], day * .4), at[2]], M = []; for (let i = 0; i < n; i++) M.push(this._m('con', mau, o.sang || 1.08)); const p = (g, q) => c.map((v, i) => v + (u[i] * Math.cos(g) + w[i] * Math.sin(g)) * q);
    return this._chay(ms, (t, k) => { const e = 1 - Math.pow(1 - k, 2.6), R = r * (.15 + .85 * e), th = day * (k < .3 ? hiBat(k / .3) : 1 - Math.pow((k - .3) / .7, 1.8)); M.forEach((m, i) => { const g = i / n * 6.283, d = 3.1416 / n * (1 - .85 * k * k * k); if (k > .96) { m.a = 0; return; } this._dai(m, p(g - d, R * (1 + .025 * Math.sin(i * 2.7))), p(g + d, R), Math.max(th * (.88 + .24 * ((i * 7) % 5) / 5), .025), .5); }); }).then(() => this._bo(M));
  }
  vet(at, huong = [1, 0, 0], mau = '#f8ecd2', o = {}) {
    at = HI_V(at); const T = this._truc(), to = o.to || 1, ms = o.ms || 260; let g; if (typeof huong === 'number') g = huong * Math.PI / 180; else { const h = HI_V(huong), d = v => h[0] * v[0] + h[1] * v[1] + h[2] * v[2]; g = Math.atan2(d(T.l), d(T.p)); }
    const p = at.map((v, i) => v + T.g[i] * .7), M = [[this._m('vet', mau, 1.35), 0, 1, 0], [this._m('vet', '#fff6dc', 1.25), .1, .74, .09]], z = new THREE.Quaternion(), lat = o.lat ? -1 : 1; const d0 = this.doi; if (o.sao !== 0) this._cho(50).then(() => d0 === this.doi && this._sao(at, ['#fffaf0', mau], to * .62, 4)); if (this.nhe) M.pop().map((m, i) => i || this._bo(m));
    return this._chay(ms, (t, k) => { const e = 1 - Math.pow(1 - k, 3.4); M.forEach(([q, tre, s, ra]) => { const kk = hiK((k - tre) / (1 - tre)), e2 = 1 - Math.pow(1 - kk, 3.4), a = g + lat * (-1.5 + 1.9 * e2), th = kk < .25 ? hiBat(kk / .25) : 1 - Math.pow((kk - .25) / .75, 1.7); q.q.copy(this.qC).multiply(z.setFromAxisAngle(HI_Z, a)); const r = (.02 + .3 * e) * to; for (let i = 0; i < 3; i++) q['xyz'[i]] = p[i] + (T.p[i] * Math.cos(a) + T.l[i] * Math.sin(a)) * r + T.g[i] * ra; q.a = 1.2 * to * s * Math.max(th, .001); q.b = 1.05 * to * s * (.35 + .75 * e2) * (kk > .7 ? 1 - (kk - .7) * 1.6 : 1); q.c = 1.2 * to * s * Math.max(th, .001); }); }).then(() => this._bo(M.map(x => x[0])));
  }
  // ---- đồ bay ----
  dan(loai, tu, den, o = {}) {
    tu = HI_V(tu); den = HI_V(den); const L = Math.hypot(...den.map((v, i) => v - tu[i])), ms = o.ms || hiK(150 + L * 38, 240, 420), cao = o.cao == null ? .5 : o.cao, to = o.to || 1, P = k => [hiL(tu[0], den[0], k), hiL(tu[1], den[1], k) + 4 * cao * k * (1 - k), hiL(tu[2], den[2], k)]; const kieu = { be: 'be', than: 'vien', com: 'com', giot: 'giot', hoi: 'khoi', xu: 'xu' }[loai] || 'vien';
    const M = []; let td = 0; const n = this._sl(16); const m = this._m(kieu, { than: '#ffb52e', giot: '#5fb4dc', hoi: '#fff6e6' }[loai], loai === 'than' ? 1.4 : 1); M.push(m); const s = to * ({ be: 1, than: .58, com: .7, giot: .78, hoi: .78, xu: .74 }[loai] || .5); let lu = []; if (loai === 'than') for (let i = 0; i < 3; i++) { const q = this._m('lua'); q.soi = .08; lu.push(q); M.push(q); } const T = this._truc(), w = new THREE.Quaternion(), w2 = new THREE.Quaternion();
    return this._chay(ms, (t, k) => {
      const p = P(k), a = P(Math.min(1, k + .02)), b = P(Math.max(0, k - .02)), d = a.map((v, i) => v - b[i]), l = Math.hypot(...d) || 1, u = d.map(v => v / l), nho = hiBat(k / .18) * s; m.x = p[0]; m.y = p[1]; m.z = p[2]; m.a = m.b = m.c = nho;
      if (loai === 'be' || loai === 'xu') { w.copy(this.qC).multiply(w2.setFromAxisAngle(HI_X, loai === 'be' ? .95 : t * .02)); m.q.copy(w).multiply(w2.setFromAxisAngle(HI_Y, -t * .032)); }
      else if (loai === 'giot') { HI_U.set(-u[0], -u[1], -u[2]); m.q.setFromUnitVectors(HI_Y, HI_U); m.b *= 1.3; m.a *= .9; m.c *= .9; } else this._goc(m, t * .011, t * .013);
      lu.forEach((q, i) => { HI_U.set(-u[0] + hiR(-.05, .05), -u[1] + .12, -u[2]).normalize(); q.q.setFromUnitVectors(HI_Y, HI_U).multiply(w2.setFromAxisAngle(HI_Y, i * 2.1)); q.x = p[0] - u[0] * .04; q.y = p[1] - u[1] * .04; q.z = p[2] - u[2] * .04; q.a = q.c = nho * 1.1; q.b = nho * [2.1, 1.7, 1.5][i]; });
      while (td < k * n) { td++; const v = [hiR(-.4, .4), hiR(-.1, .7), hiR(-.4, .4)].map((x, i) => x - u[i] * .5), q = (kk, c, sz, x) => this._h(kk, p[0], p[1], p[2], v[0], v[1], v[2], sz * to * 1.35, c, x); if (loai === 'be') td % 2 ? q('la', HI_MAU.la[td % 4], .26, { g: 4, l: .5 }) : q('vien', '#e0b987', .1, { g: 5, l: .4 }); else if (loai === 'than') { q('vien', HI_MAU.lua[td % 4], .14, { g: 3, l: .4 }); if (td % 3 === 0) q('khoi', '#8c8484', .3, { g: -1, lon: 1, l: .4 }); } else if (loai === 'com') q('hat', HI_MAU.com[td % 2], .2, { l: .5 }); else if (loai === 'giot') q('vien', HI_MAU.nuoc[td % 4], .12, { l: .4 }); else if (loai === 'hoi') q('khoi', HI_MAU.khoi[td % 3], .4, { g: -.8, lon: 1, l: .4 }); else if (loai === 'xu') q('vien', '#ffd84e', .09, { l: .35, sang: 1.3 }); }
    }).then(() => this._bo(M));
  }
  hoiNong(tu, den, o = {}) { // nón hơi: cụm đất trắng phình dần
    tu = HI_V(tu); den = HI_V(den); const ms = o.ms || 340, bay = .27, d = den.map((v, i) => v - tu[i]), L = Math.hypot(...d) || 1, n = this._sl(24); let da = 0; const M = ['#fffaf0', '#fbe6cd', '#ffffff', '#f7cfa6'];
    return this._chay(ms, t => { while (da < n && da / n * 210 <= t) { const k = da++ / n, toe = L * .17, lech = [0, 1, 2].map(() => hiR(-1, 1) * toe), v = d.map((x, i) => (x + lech[i]) / bay * (1.12 - k * .12)); this._h('khoi', tu[0], tu[1], tu[2], v[0], v[1], v[2], hiR(.62, .95), M[da % 4], { g: 0, can: 1.2, lon: 1.35, l: bay * hiR(1.45, 1.85), xoay: hiR(-5, 5), nay: 0 }); if (da % 4 === 0) this._h('vien', tu[0], tu[1], tu[2], v[0], v[1] + .5, v[2], .12, '#f7992a', { g: 2, l: .4, sang: 1.2 }); } });
  }
  // ---- hồi máu, khiên, mầm, gai ----
  hoiMau(at, o = {}) {
    at = HI_V(at); const n = this._sl(11), r = o.beo || .85, M = [], mChinh = o.mau || '#5eb83e'; for (let i = 0; i < n; i++) M.push([this._m('mam', o.mau && i % 2 === 0 ? o.mau : null, o.mau ? 1.12 : 1), i / n * 6.283 + hiR(-.2, .2), (i * 4 % n) * 38 * (11 / n), hiR(.5, .78)]); this.vong([at[0], 0, at[2]], mChinh, r * 1.35, { ms: 420 });
    const hatM = o.mau ? [o.mau, '#8fca5c', o.mau, '#fffaf0', '#c4e09a'] : ['#c4e09a', '#8fca5c', '#fffaf0', '#f3d56a'];
    for (let i = 0; i < this._sl(26); i++) { const a = hiR(0, 6.28), q = r * hiR(.7, 1.2); this._h('vien', at[0] + Math.cos(a) * q, .05, at[2] + Math.sin(a) * q, 0, hiR(1.5, 2.5), 0, hiR(.12, .2), hatM[i % hatM.length], { g: -.3, can: .5, l: hiR(.6, .95), tre: hiR(0, .4), xoay: 3, sang: 1.15 }); }
    return this._chay(960, t => { for (const [m, g, tre, s] of M) { const k = (t - tre) / 580; if (k <= 0 || k >= 1) { m.a = 0; continue; } const a = g + k * 1.7, e = 1 - Math.pow(1 - k, 1.7); m.x = at[0] + Math.cos(a) * r; m.z = at[2] + Math.sin(a) * r; m.y = .05 + e * 1.45; const z = s * hiBat(k / .4) * (k > .7 ? hiTeo((k - .7) / .3) : 1), mo = hiL(.35, 1, hiK((k - .15) / .3)); this._goc(m, this._nhin(m.x, m.z) + .3 * Math.sin(t * .012 + g), 0, .25 * Math.sin(t * .014 + g * 3)); m.a = z * mo; m.b = z * (1.25 - .25 * mo); m.c = z * mo; } }).then(() => this._bo(M.map(x => x[0])));
  }
  khien(at, mau = '#7fd0c2', o = {}) { // cánh sen đất: nở quanh chân, khép lại thành búp rồi lặn vào người
    at = HI_V(at); const n = this.nhe ? 7 : 9, r = o.beo || .9, cao = o.cao || 1.25, M = [], d = this.doi; for (let i = 0; i < n; i++) M.push([this._m('sen', mau, 1.12), i / n * 6.283, 0, cao]); if (!this.nhe) for (let i = 0; i < n; i++) M.push([this._m('sen', '#fffaf0'), (i + .5) / n * 6.283, 45, cao * .72]); this.vong(at, mau, r * 1.7, { ms: 420, day: .11 });
    let xong; const P = new Promise(q => { xong = q; }), T1 = 210, T2 = 400, T3 = 540, T4 = 760; this._cho(T2).then(xong); let da = 0;
    this._chay(T4, t => { M.forEach(([m, g, tre, h], i) => { const k1 = hiBat((t - tre - i % n * 12) / T1), k2 = hiMem((t - T1 - tre * .5) / (T2 - T1)), k3 = hiK((t - T3) / (T4 - T3)), ng = tre ? .86 : 1, R = hiL(hiL(r * 1.35, r * .92, k2), r * .15, k3 * k3) * ng, nga = hiL(hiL(1.05, -.2, k2), -.35, k3), a = g + .55 * (1 - k2) + k3 * .8, z = Math.max(k1, 0) * hiTeo(k3); m.x = at[0] + Math.sin(a) * R; m.z = at[2] + Math.cos(a) * R; m.y = .02 + k3 * .45; this._goc(m, a, nga); const bop = 1 + .1 * Math.sin(hiK((t - T2) / 120) * 3.14); m.a = z * h * .95 * bop; m.b = z * h * (2 - bop); m.c = z * h; }); if (!da && t > T3 + 70) { da = 1; this._hatNem('vien', [at[0], .75, at[2]], [mau, '#fffaf0'], this._sl(12), 2.4, 2.6, .12, { sang: 1.15, l: .5 }); } }).then(() => { if (d === this.doi) this._bo(M.map(x => x[0])); }); return P;
  }
  mam(at, o = {}) { // Nhú Mầm
    at = HI_V(at); const n = this._sl(9), r = o.beo || .85, M = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + hiR(-.2, .2), q = r * hiR(.85, 1.2); const m = this._m('mam'); m.x = at[0] + Math.cos(a) * q; m.z = at[2] + Math.sin(a) * q; m.y = 0; M.push([m, i * 5 % n * 26, hiR(.85, 1.25), this._nhin(m.x, m.z) + hiR(-.5, .5), 0]); }
    return this._chay(900, t => { for (const q of M) { const [m, tre, s, y] = q, k = hiBat((t - tre) / 260), mo = hiBat((t - tre - 110) / 320), h = hiTeo((t - 700 + tre * -.2) / 180); if (t > tre && !q[4]) { q[4] = 1; for (let i = 0; i < 2; i++) this._h('vien', m.x, .05, m.z, hiR(-.8, .8), hiR(1.2, 2), hiR(-.8, .8), .1, HI_MAU.dat[i], { l: .45 }); } m.a = m.c = s * hiL(.22, 1, mo) * Math.min(1, Math.max(k, 0)) * h; m.b = s * Math.max(k, 0) * h; this._goc(m, y, 0, .1 * Math.sin(t * .012 + y)); } }).then(() => this._bo(M.map(x => x[0])));
  }
  gai(at, mau = '#f8ecd2', o = {}) { // Nghiến Răng: vòng gai cụt
    at = HI_V(at); const n = this.nhe ? 8 : 11, r = o.beo || .88, M = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + hiR(-.08, .08), m = this._m('gai', mau); m.x = at[0] + Math.sin(a) * r; m.z = at[2] + Math.cos(a) * r; m.y = -.02; M.push([m, a, i * 9, hiR(.9, 1.2)]); } this.bui(at, 5);
    let xong; const P = new Promise(q => { xong = q; }); this._cho(280).then(xong); this._chay(780, t => { for (const [m, a, tre, s] of M) { const k = Math.max(0, hiBat((t - tre) / 260)), h = hiTeo((t - 600) / 180), ng = .5 * hiMem((t - tre) / 200) + .12 * Math.sin(t * .03 + a * 5) * hiK((600 - t) / 300); this._goc(m, a, ng); m.a = m.c = s * (.6 + .4 * k) * h * (k > 0 ? 1 : 0); m.b = s * k * h; } }).then(() => this._bo(M.map(x => x[0]))); return P;
  }
  gong(at, mau = '#f7c52e', o = {}) { // Gõ Vung: vòng tiếng kêu
    at = HI_V(at); const r = o.r || 1.35; const d = this.doi; [0, 90, 180].forEach((tre, i) => this._cho(tre).then(() => d === this.doi && this.vong(at, i === 1 ? '#fff3b8' : mau, r * (1 - i * .16), { dung: 1, gan: .5, ms: 400, day: .16 - i * .02 })));
    this._sao(at, ['#fff3b8', mau], .7, 6); return this._cho(260);
  }
  // ---- chiêu riêng ----
  re(at, o = {}) { // Rễ Quấn
    at = HI_V(at); const n = this.nhe ? 9 : 13, sr = 3, R = o.beo || .66, cao = o.cao || 1.15, A = [], v0 = hiR(0, 6), tre = 21, d = this.doi, giu = o.giu || 600; for (let r = 0; r < sr; r++) for (let i = 0; i < n; i++) A.push([this._m('re'), r, i]);
    const P = (r, u, bop) => { const a = v0 + r * 6.283 / sr + u * 4.4, q = (u < .22 ? hiL(R * 1.75, R * 1.08, hiMem(u / .22)) : hiL(R * 1.08, R * .84, (u - .22) / .78)) * bop; return [at[0] + Math.cos(a) * q, u < .22 ? Math.sin(u / .22 * 1.9) * .42 - .04 : hiL(.36, cao + r * .08, (u - .22) / .78), at[2] + Math.sin(a) * q]; };
    for (let r = 0; r < sr; r++) { const p = P(r, .01, 1); this._hatNem('vien', [p[0], .1, p[2]], HI_MAU.dat, this._sl(6), 1.3, 2.8, .16); this._h('khoi', p[0], .1, p[2], 0, .5, 0, .5, HI_MAU.bui[r], { g: 0, lon: 1.2, l: .5 }); }
    const T = n * tre + 130, dat = t => { const siet = hiMem((t - T * .7) / (T * .3)), bop = 1.12 - .12 * siet - .05 * Math.max(0, Math.sin((t - T) * .013)) * hiK((t - T) / 80); for (const [m, r, i] of A) { const k = Math.max(0, hiBat((t - i * tre) / 150)); if (!k) { m.a = 0; continue; } const u = i / n, a = P(r, u, bop), b = P(r, u + 1 / n, bop), l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); HI_U.set((b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l); m.q.setFromUnitVectors(HI_Y, HI_U); m.x = a[0]; m.y = a[1]; m.z = a[2]; const th = (.62 - .34 * u) * k; m.a = m.c = th; m.b = l * 1.08 * Math.min(k, 1.15); } };
    const q = this._chay(T, dat); q.then(() => { if (d !== this.doi) return; this._chay(giu, t => dat(T + t)).then(() => { if (d !== this.doi) return; A.forEach(([m], i) => { if (!this.nhe || i % 2) this._h('vien', m.x, m.y, m.z, hiR(-1.2, 1.2), hiR(.2, 1.6), hiR(-1.2, 1.2), hiR(.12, .2), ['#d8ac6c', '#9b6636', '#c39a67'][i % 3], { l: hiR(.45, .7) }); }); this._chay(170, (t, k) => { for (const [m] of A) { m.a = m.c = m.a * (1 - k * .35); m.b *= 1 - k * .3; m.y -= .02 * k; } }).then(() => this._bo(A.map(x => x[0]))); }); }); return q;
  }
  luy(ds, o = {}) { // Luỹ Tre
    const F = this._nghieng(this._khung(ds, o), o.nghieng == null ? .2 : o.nghieng), { c, f, s } = F, w = F.w + .8, n = this.nhe ? 9 : hiK(Math.round(w * 2 / .3), 10, 14), D = F.d + (o.xa || 1), d = this.doi, M = [], N = []; const cho = (v, q = 1) => { const g = v * 1.05, x = Math.sin(g) / Math.sin(1.05) * w * q, z = D - (1 - Math.cos(g)) * Math.min(w, 1.9) * .6; return [c[0] + s[0] * x + f[0] * z, 0, c[2] + s[2] * x + f[2] * z]; };
    for (let i = 0; i < n; i++) { const v = n > 1 ? i / (n - 1) * 2 - 1 : 0, p = cho(v), m = this._m('tre'), lui = i % 2 ? .16 : 0; m.x = p[0] - f[0] * lui; m.z = p[2] - f[2] * lui; M.push({ m, tre: Math.abs(v) * 260 + hiR(0, 70), y: hiR(0, 6.28), s: hiR(.86, 1.08) * (o.cao || 1), ng: hiR(-.07, .07), ng2: v * -.1 + hiR(-.03, .03), da: 0 }); }
    const buoc = this.nhe ? 8 : 14; for (const y of [.62, 1.12]) for (let i = 0; i < buoc; i++) { const v0 = i / buoc * 2 - 1, v1 = (i + 1) / buoc * 2 - 1, m = this._m('con', i % 2 ? '#dcb974' : '#cba35b'); const a = cho(v0 * 1.02), b = cho(v1 * 1.02), day = .13, lx = f[0] * .13, lz = f[2] * .13; a[1] = y + (i % 2) * .05; b[1] = y + ((i + 1) % 2) * .05; a[0] += lx; b[0] += lx; a[2] += lz; b[2] += lz; N.push({ m, a, b, day, tre: 430 + Math.abs(v0 + v1) * 90 + (y > 1 ? 50 : 0) }); }
    const T = 820, dat = (t, dung) => { for (const q of M) { const u = (t - q.tre) / 360, k = Math.max(0, hiBat(u)); if (u > 0 && !q.da && !dung) { q.da = 1; this._hatNem('vien', [q.m.x, .08, q.m.z], HI_MAU.dat, this.nhe ? 1 : 3, 1.3, 2.4, .15, { l: .55 }); if (Math.random() < .5) this._h('khoi', q.m.x, .1, q.m.z, hiR(-.5, .5), .4, hiR(-.5, .5), .5, HI_MAU.bui[1], { g: 0, lon: 1.2, l: .5 }); } const lac = Math.sin(t * .02 + q.y) * .09 * hiK(1 - (u - .3) / 1.4) * (u > 0 ? 1 : 0); this._goc(q.m, q.y, 0, 0); HI_Q.setFromAxisAngle(HI_U.set(f[0], 0, f[2]), q.ng2 + lac); q.m.q.premultiply(HI_Q); HI_Q.setFromAxisAngle(HI_U.set(s[0], 0, s[2]), q.ng + .5 * lac); q.m.q.premultiply(HI_Q); const map = q.s * hiL(1.5, 1, hiK(u * 1.6)); q.m.a = q.m.c = k > 0 ? map * 1.12 : 0; q.m.b = q.s * k; } for (const q of N) { const k = Math.max(0, hiBat((t - q.tre) / 200)); if (!k) { q.m.a = 0; continue; } this._dai(q.m, q.a, q.b, q.day * k); } };
    let roi = 0; const rut = () => { if (d !== this.doi || roi) return Promise.resolve(); roi = 1; return this._chay(430, t => { for (const q of N) { const k = hiTeo((t - (q.tre - 430) * .3) / 150); q.m.a = q.m.c = q.day * k; } for (const q of M) { const u = (t - 60 - q.tre * .4) / 230, k = hiTeo(u); q.m.b = q.s * k; q.m.a = q.m.c = q.s * 1.12 * (k > 0 ? hiL(1.25, 1, k) : 0); if (u > .6 && q.da < 2) { q.da = 2; this._h('khoi', q.m.x, .1, q.m.z, hiR(-.6, .6), .5, hiR(-.6, .6), .45, HI_MAU.bui[0], { g: 0, lon: 1.2, l: .45 }); } } }).then(() => this._bo([...M, ...N].map(q => q.m))); };
    return this._chay(T, t => dat(t)).then(() => { if (d === this.doi) for (let i = 0; i < this._sl(16); i++) { const p = cho(hiR(-1, 1)); this._h('la', p[0], hiR(1.6, 2.5), p[2], f[0] * hiR(.2, 1.2) + hiR(-.5, .5), hiR(.2, 1.2), f[2] * hiR(.2, 1.2) + hiR(-.5, .5), hiR(.26, .4), HI_MAU.la[i % 4], { g: 2.6, can: 1.4, l: hiR(.9, 1.4), xoay: hiR(-5, 5) }); } return { rut }; });
  }
  cotLua(at, o = {}) { // Nung Chảy
    at = HI_V(at); const to = o.to || 1, A = [], th = (r, n, sz, cao, t0, buoc, nga, y0 = 0) => { for (let i = 0; i < n; i++) A.push({ m: this._m('lua'), g: i / n * 6.283 + r * 3, r: r * to, s: sz * to * hiR(.88, 1.14), cao: cao * hiR(.9, 1.12), t0: t0 + i * buoc, nga, y0 }); };
    th(.98, this._sl(10), .78, .95, 0, 14, .42); th(.62, this._sl(8), 1.05, 1.25, 170, 18, .26); th(.3, this._sl(6), 1.25, 1.55, 370, 20, .12); th(.05, 2, 1.6, 1.95, 590, 60, 0); for (const q of A) q.m.soi = .06;
    const T = 760, het = 330; let nem = 0, dinh = 0; this.vong(at, '#f7992a', 1.7 * to, { ms: 520, day: .17, sang: 1.3 }); const d = this.doi;
    const q = this._chay(T, t => { while (nem < this._sl(22) && nem * 30 / (this.nhe ? .5 : 1) < t) { nem++; const a = hiR(0, 6.28), r = hiR(.3, .9) * to; this._h('vien', at[0] + Math.cos(a) * r, .1, at[2] + Math.sin(a) * r, Math.cos(a) * hiR(.3, 1.6), hiR(3, 6.2), Math.sin(a) * hiR(.3, 1.6), hiR(.12, .24), HI_MAU.lua[nem % 4], { l: hiR(.6, .95), g: 8, sang: 1.35 }); } this._cot(A, at, t, 0); });
    q.then(() => { if (d !== this.doi) return; this.no([at[0], 1.3 * to, at[2]], 'lua', { sao: 0, n: 18, luc: 3.4, len: 4.2, to: 1.15 * to }); this.khoi([at[0], 2.2 * to, at[2]], 7); this._chay(het, (t, k) => this._cot(A, at, T + t, k)).then(() => this._bo(A.map(x => x.m))); }); return q;
  }
  _cot(A, at, t, k) { const yaw = this._nhin(at[0], at[2]); for (const q of A) { const e = Math.max(0, hiBat((t - q.t0) / 300)), a = q.g + t * .0022, z = q.s * e, h = hiTeo((k - (1 - Math.min(1, q.r)) * .12) / .88), x = Math.sin(a), len = Math.sin(t * .013 + q.g * 4) * .07; q.m.x = at[0] + Math.sin(a + yaw) * q.r; q.m.z = at[2] + Math.cos(a + yaw) * q.r; q.m.y = -.06 + k * k * .5; this._goc(q.m, yaw + x * .5, Math.cos(a) * q.nga * .5, -x * q.nga + len); q.m.a = q.m.c = z * 1.05 * h; q.m.b = z * q.cao * h * (1 + len); } }
  songLua(tu, ds, o = {}) { // Mở Nắp Lò
    tu = HI_V(tu); const P = ds.map(HI_V), c = [0, 0]; for (const p of P) { c[0] += p[0] / P.length; c[1] += p[2] / P.length; } let f = [c[0] - tu[0], c[1] - tu[2]]; const L = Math.hypot(...f) || 1; f = f.map(v => v / L); const s = [f[1], -f[0]]; let w = 0; for (const p of P) w = Math.max(w, Math.abs((p[0] - c[0]) * s[0] + (p[2] - c[1]) * s[1])); w += .55;
    const A = [], n1 = this.nhe ? 7 : 11, n2 = this.nhe ? 8 : 18; // n1 ngọn đi đầu, n2 ngọn cháy sót lại trên đất
    for (let i = 0; i < n1; i++) { const m = this._m('lua'); m.soi = .07; A.push({ m, v: (i + .5) / n1 * 2 - 1 + hiR(-.04, .04), s: hiR(.86, 1.14), ph: i * 1.3 }); } for (let i = 0; i < n2; i++) { const m = this._m('lua'); m.soi = .09; A.push({ m, v: hiR(-.95, .95), o: (i + .7) / (n2 + 1), s: hiR(.5, .78), ph: i * 2.1 }); }
    const T = o.ms || 600, het = 280, d = this.doi, nhin = this._nhin((tu[0] + c[0]) / 2, (tu[2] + c[1]) / 2), hx = f[0] * Math.cos(nhin) - f[1] * Math.sin(nhin); let nem = 0;
    const tai = (k, v) => { const W = hiL(.45, w, Math.pow(k, .6)), x = L * k * (1 - v * v * .07); return [tu[0] + f[0] * x + s[0] * v * W, tu[2] + f[1] * x + s[1] * v * W]; };
    const dat = (t, k2) => { const kk = hiK(t / T), e = kk * (.45 + .55 * kk); for (const q of A) { const m = q.m; let h, k = e, ng = 1; if (q.o == null) { h = q.s * Math.max(0, hiBat(kk / .2)) * hiTeo((k2 - .2) / .8) * (1 + .35 * Math.sin(hiK(k2 * 1.6) * 3.14)); m.y = -.05 + Math.max(0, Math.sin(t * .02 + q.ph)) * .12; } else { k = q.o; const g = (t - T * (Math.sqrt(.2025 + 2.2 * k) - .45) / 1.1) / 330; h = g <= 0 || g >= 1 ? 0 : q.s * hiBat(g * 2.2) * hiTeo((g - .3) / .7); ng = .4; m.y = -.04; } if (!h) { m.a = 0; continue; } [m.x, m.z] = tai(k, q.v); this._goc(m, nhin + Math.sin(q.ph) * .3, 0, -hx * .5 * ng * (1 - k2) + .08 * Math.sin(t * .02 + q.ph)); m.a = m.c = h * 1.1; m.b = h * (1 + .15 * Math.sin(t * .018 + q.ph)); } return e; };
    const q = this._chay(T, t => { const e = dat(t, 0); while (nem < this._sl(26) && nem / this._sl(26) < e) { nem++; const v = hiR(-1, 1), W = hiL(.45, w, e); this._h('vien', tu[0] + f[0] * L * e + s[0] * v * W, .15, tu[2] + f[1] * L * e + s[1] * v * W, f[0] * hiR(.5, 2.5), hiR(1.6, 3.4), f[1] * hiR(.5, 2.5), hiR(.1, .2), HI_MAU.lua[nem % 4], { l: hiR(.45, .7), sang: 1.3 }); if (nem % 4 === 0) this._h('khoi', tu[0] + f[0] * L * e * .85 + s[0] * v * W, .3, tu[2] + f[1] * L * e * .85 + s[1] * v * W, 0, 1, 0, .42, HI_MAU.tro[nem % 3], { g: -.8, lon: 1.2, l: .55 }); } });
    q.then(() => { if (d === this.doi) this._chay(het, (t, k) => dat(T + t, k)).then(() => this._bo(A.map(x => x.m))); }); return q;
  }
  cong(ds, o = {}) { // Giữ Cửa: hai trụ gạch, mái ngói, hai cánh gỗ sập lại
    const F = this._nghieng(this._khung(ds, o), o.nghieng == null ? .4 : o.nghieng), { c, f } = F, d = this.doi, D = F.d + (o.xa || 1.2), at = [c[0] + f[0] * D, 0, c[2] + f[2] * D], sW = hiK((F.w * 2 + 1) / 2.6, .85, 1.3), sH = o.cao || 1; const ry = Math.atan2(f[0], f[2]);
    const vx = [Math.cos(ry), 0, -Math.sin(ry)], vz = [Math.sin(ry), 0, Math.cos(ry)], P = (x, y, z) => [at[0] + vx[0] * x + vz[0] * z, y, at[2] + vx[2] * x + vz[2] * z], dt = (m, x, y, z = 0) => { [m.x, m.y, m.z] = P(x, y, z); }; const X = 1.15 * sW, tr = [this._m('tru'), this._m('tru')], mai = this._m('mai'), ca = [this._m('canh'), this._m('canh')], lk = (X - .26) / .985, da = {}; const T = 860;
    const mot = (k, f2) => { if (!da[k]) { da[k] = 1; f2(); } }, buiO = (x, n = 4, z = 0) => { const p = P(x, .1, z); for (let i = 0; i < this._sl(n); i++) this._h('khoi', p[0] + hiR(-.3, .3), .12, p[2] + hiR(-.3, .3), hiR(-1.6, 1.6), hiR(.3, .9), hiR(-1.6, 1.6), hiR(.4, .6), HI_MAU.bui[i % 3], { g: 0, can: 3.5, lon: 1.3, l: hiR(.45, .65) }); this._hatNem('vien', p, ['#b9502f', '#d0713f', '#e6d3ab'], this._sl(n + 1), 1.8, 2.8, .16); };
    const dat = t => { tr.forEach((m, i) => { const u = (t - i * 70) / 380, k = Math.max(0, hiBat(u)), x = i ? X : -X; if (u > 0) mot('t' + i, () => buiO(x, 4)); dt(m, x, 0); this._goc(m, ry, 0, Math.sin(t * .03) * .03 * hiK(1 - u)); m.b = k * sH; m.a = m.c = k > 0 ? hiL(1.35, 1, hiK(u * 1.7)) : 0; });
      { const u = (t - 330) / 210, ep = u > 1 ? Math.sin(hiK((t - 540) / 170) * 3.14) : 0; if (u >= 1) mot('m', () => { for (const x of [-X, X]) { const p = P(x, 2 * sH, 0); this._hatNem('vien', p, ['#b9502f', '#e6d3ab', '#d0713f'], this._sl(6), 1.7, 1.6, .14); this._h('khoi', p[0], p[1], p[2], 0, .5, 0, .5, HI_MAU.bui[0], { g: 0, lon: 1.3, l: .5 }); } }); const k = hiK(u); dt(mai, 0, 1.97 * sH + (1 - k * k) * 1.7); this._goc(mai, ry, 0, (1 - k) * .16); const z = u > 0 ? hiMem(u * 2.4) : 0; mai.a = sW * z * (1 + ep * .06); mai.b = z * (1 - ep * .22); mai.c = z * (1 + ep * .1); }
      ca.forEach((m, i) => { const u = (t - 500) / 260, z = hiBat((t - 440) / 200), g = (1 - hiK(u) ** 2) * 1.9 + (u > 1 ? .16 * Math.sin(hiK((t - 760) / 100) * 3.14) : 0); if (u >= 1) mot('c', () => { buiO(0, 5, .1); }); const x = X - .26; dt(m, i ? x : -x, .02); this._goc(m, ry + (i ? 3.1416 + g : -g)); const zz = Math.max(z, 0); m.a = lk * Math.min(zz, 1.05); m.b = zz * sH; m.c = zz; }); };
    let roi = 0; const rut = () => { if (d !== this.doi || roi) return Promise.resolve(); roi = 1; buiO(-X, 4); buiO(X, 4); return this._chay(460, t => { const k = hiTeo((t - 60) / 340), h = hiTeo(t / 260); ca.forEach(m => { m.b = h * sH; m.a = lk * (h > 0 ? 1 : 0); m.c = h > 0 ? 1 : 0; }); tr.forEach(m => { m.b = k * sH; m.a = m.c = k > 0 ? hiL(1.2, 1, k) : 0; }); mai.y = 1.97 * sH * k; const q = hiTeo((t - 240) / 200); mai.a = sW * q; mai.b = mai.c = q; }).then(() => this._bo([...tr, mai, ...ca])); };
    return this._chay(T, dat).then(() => ({ rut }));
  }
  muaCom(ds, o = {}) { // Đầy Niêu: vòi cơm phun lên rồi rơi từng vốc xuống mỗi bạn
    const P = ds.map(HI_V), n = P.length, d = this.doi; let tu = o.tu && HI_V(o.tu); if (!tu) { const c = this._khung(ds); tu = [c.c[0], 1.5, c.c[2]]; } const M = [], moi = 2; P.forEach((p, i) => { for (let j = 0; j < moi; j++) M.push({ m: this._m('com'), p, x: p[0] + (j ? hiR(-.4, .4) : 0), z: p[2] + (j ? hiR(-.4, .4) : 0) + .1, y: p[1] + (o.cao || 1.55) - (j ? hiR(0, .3) : 0), t0: 60 + i * 40 + j * 80, l: 560, bx: hiR(-.7, .7), bz: hiR(-.2, .6), s: (j ? .46 : .64) * hiR(.9, 1.1), dinh: hiR(1.9, 2.5), da: 0 }); });
    let nem = 0, xong; const sn = this._sl(80), Q = new Promise(q => { xong = q; }); this._cho(800).then(xong); this._chay(1050, t => {
      while (nem < sn && nem / sn * 400 < t) { nem++; const a = hiR(0, 6.28), r = hiR(.3, 2.1); this._h('hat', tu[0], tu[1], tu[2], Math.cos(a) * r, hiR(3.6, 6.6), Math.sin(a) * r, hiR(.28, .4), HI_MAU.com[nem % 2], { l: hiR(.8, 1.1), g: 10 }); if (nem % 9 === 0) this._h('khoi', tu[0], tu[1], tu[2], hiR(-.4, .4), 2.2, hiR(-.4, .4), .55, '#fffaf0', { g: 0, can: 1, lon: 1.2, l: .6 }); }
      for (const q of M) { const k = (t - q.t0) / q.l; if (k <= 0) continue; const m = q.m; if (k < 1) { const bo = Math.sin(k * 3.14); m.x = hiL(tu[0], q.x, k) + q.bx * bo; m.z = hiL(tu[2], q.z, k) + q.bz * bo; m.y = hiL(tu[1], q.y, k) + 4 * q.dinh * k * (1 - k) * (1 - .25 * k); m.a = m.b = m.c = q.s * hiBat(k / .25); this._goc(m, k * 5 + q.x, k * 6); } else { if (!q.da) { q.da = 1; m.y = q.y; this._hatNem('hat', [q.x, q.y, q.z], HI_MAU.com, this._sl(9), 1.8, 2, .28, { l: .65 }); for (let i = 0; i < (this.nhe ? 1 : 2); i++) this._h('khoi', q.x, q.y, q.z, hiR(-.8, .8), hiR(.5, 1.1), hiR(-.2, .8), hiR(.3, .5) * (q.s > .6 ? 1.3 : 1), '#fffaf0', { g: -.6, can: 2.5, lon: 1.2, l: hiR(.45, .7) }); } const e = hiK((t - q.t0 - q.l) / 150), b = hiTeo(e); m.a = m.c = q.s * b * (1 + .6 * Math.sin(hiK(e * 2) * 1.57)); m.b = q.s * b * (1 - .5 * Math.sin(hiK(e * 2) * 1.57)); } }
    }).then(() => this._bo(M.map(q => q.m))); return Q;
  }
  muaXu(at, ds) { // Đập Heo
    at = HI_V(at); const P = ds.map(HI_V), M = [], moi = this.nhe ? 5 : Math.min(12, Math.floor(40 / P.length)), tu = [at[0], Math.max(at[1], .7), at[2]]; this._sao(tu, ['#fff3b8', '#f7c52e'], 1.3, 10); this._hatNem('vien', tu, HI_MAU.dien, this._sl(12), 2.6, 4, .13, { sang: 1.2 });
    P.forEach((p, i) => { for (let j = 0; j < moi; j++) { const a = hiR(0, 6.28), r = j ? hiR(.1, .75) : 0; M.push({ m: this._m('xu'), x: p[0] + Math.cos(a) * r, z: p[2] + Math.sin(a) * r, y: j % 3 === 2 ? .08 : p[1] + hiR(.7, 1.5), t0: j / moi * 230 + i * 25, l: hiR(560, 660), dinh: hiR(2, 3.2), s: hiR(.4, .56), w: hiR(6, 14), da: 0, u: hiR(0, 6) }); } });
    let xong; const Q = new Promise(q => { xong = q; }); this._cho(780).then(xong); this._chay(1000, t => { for (const q of M) { if (q.da) continue; const k = (t - q.t0) / q.l, m = q.m; if (k <= 0) continue; if (k >= 1) { q.da = 1; m.chet = 1; const a = hiR(0, 6.28), v = hiR(.6, 1.9); this._h('xu', q.x, q.y, q.z, Math.cos(a) * v, hiR(1.4, 2.8), Math.sin(a) * v, q.s, null, { l: hiR(.6, .9) }); if (Math.random() < .55) this._h('vien', q.x, q.y, q.z, hiR(-1.5, 1.5), hiR(1, 2.5), hiR(-1.5, 1.5), .11, '#ffd84e', { l: .4, sang: 1.3 }); continue; } m.x = hiL(tu[0], q.x, k); m.z = hiL(tu[2], q.z, k); m.y = hiL(tu[1], q.y, k) + 4 * q.dinh * k * (1 - k); m.a = m.b = m.c = q.s * hiBat(k / .2); this._goc(m, q.u + k * 2, q.u + k * q.w); } }).then(() => this._bo(M.map(q => q.m))); return Q;
  }
  set(at, o = {}) { // tia sét: con đất vê gãy khúc ba lớp cam, vàng, kem. o.to: bản kết liễu, có mây đất kéo tới và hai nhánh
    at = HI_V(at); const lon = !!o.to, to = lon ? (o.to === true ? 1 : o.to) : 1, H = o.cao || (lon ? 5.3 : 4.6), T = this._truc(), d = this.doi, cho = lon ? 610 : 130, danh = 90, giu = lon ? 270 : 150, tan = 190, g = T.g, ng = [T.p[0], 0, T.p[2]], may = [], ry = this._nhin(at[0], at[2]), y0 = Math.max(0, at[1]), day = lon ? 1.7 * to : 1.02;
    const A = [[this._m('set'), 0, 0, day, H - y0, 0, 0]]; if (lon) A.push([this._m('set'), -1.05 * to, .75, .8 * to, 2, -.5, 40], [this._m('set'), 1.1 * to, .5, .88 * to, 2.2, .5, 25]); // miếng, lệch ngang, độ cao mũi, dày, dài, nghiêng, trễ
    if (lon) { for (let i = 0; i < (this.nhe ? 6 : 10); i++) { const u = this.nhe ? i / 5 : i / 9, m = this._m('khoi', ['#77728c', '#948fa6', '#5f5a75'][i % 3]); m.soi = .03; may.push([m, (u - .5) * 2.8 + hiR(-.1, .1), hiR(-.2, .3), hiR(-.35, .35), hiR(1.05, 1.6) * (1 - Math.abs(u - .5) * .6), i * 28]); } this.vong(at, '#f7c52e', 1.5, { ms: cho, day: .1 }); }
    for (let i = 0; i < this._sl(lon ? 14 : 6); i++) { const a = hiR(0, 6.28), r = hiR(.5, 1); this._h('con', at[0] + Math.cos(a) * r, hiR(.1, 1.4), at[2] + Math.sin(a) * r, 0, hiR(1.5, 2.6), 0, hiR(.2, .32), HI_MAU.dien[i % 3], { g: -2, d: [.3, 1, .3], l: hiR(.22, .4), tre: lon ? i * .035 : 0, sang: 1.3 }); }
    let lat = hiR(0, 1) < .5 ? 0 : 1, rung = 0; const ve = (t, k) => { for (const [m, x, y, dy, dai, ngh, tre] of A) { const e = hiK((t - tre) / danh); if (e <= 0) { m.a = 0; continue; } const L = dai * e, my = y0 + y + (1 - e) * dai, sy = L / 3.6, th = dy * hiL(1.5, 1, e) * (1 + rung) * (1 - k * k); this._goc(m, ry + (lat ? 3.1416 : 0), 0, (lat ? 1 : -1) * -ngh + rung * .25); m.x = at[0] + ng[0] * x + g[0] * .35; m.y = my; m.z = at[2] + ng[2] * x + g[2] * .35; m.a = m.c = Math.max(th, 0); m.b = sy * (1 - k * .15); } };
    const mayO = (t, tat) => { for (const [m, x, y, z, s, tre] of may) { const k = Math.max(0, hiBat((t - tre) / 260)) * hiTeo(tat); m.x = at[0] + ng[0] * (x + .3) + g[0] * z; m.y = H + .1 + y; m.z = at[2] + ng[2] * (x + .3) + g[2] * z; this._goc(m, x * 3, y * 4); m.a = s * k * 1.15; m.b = s * k * .8; m.c = s * k; } };
    const xong = this._chay(cho + danh, t => { mayO(t, 0); ve(t - cho, 0); });
    xong.then(() => { if (d !== this.doi) return; this.no([at[0], Math.max(.55, at[1]), at[2]], 'dien', { n: lon ? 26 : 13, luc: lon ? 3.8 : 2.8, len: lon ? 4.6 : 3.4, to: lon ? 1.4 : 1 }); this.vong(at, '#fff3b8', lon ? 2.3 : 1.35, { ms: lon ? 460 : 340, day: lon ? .19 : .13, sang: 1.25 }); this.bui(at, lon ? 9 : 4); let tl = 0, vo = 0;
      this._chay(giu + tan, t => { if (t < giu && t - tl > 52) { tl = t; lat ^= 1; rung = hiR(-.12, .16); } const k = hiK((t - giu) / tan); mayO(9999, k * 1.1); ve(9999, k); if (k > .25 && !vo) { vo = 1; for (let i = 0; i < this._sl(lon ? 16 : 8); i++) { const u = hiR(.12, 1); this._h('con', at[0] + ng[0] * hiR(-.3, .3) + g[0] * .35, y0 + u * (H - y0), at[2] + ng[2] * hiR(-.3, .3) + g[2] * .35, hiR(-1, 1), hiR(-.5, 1.5), hiR(-1, 1), hiR(.24, .42) * (lon ? 1.3 : 1), HI_MAU.dien[i % 3], { d: [.36, 1, .36], l: hiR(.4, .6), sang: 1.25 }); } } }).then(() => this._bo([...A, ...may].map(x => x[0]))); }); return xong;
  }
}
const HI_X = new THREE.Vector3(1, 0, 0), HI_Y = new THREE.Vector3(0, 1, 0), HI_Z = new THREE.Vector3(0, 0, 1), HI_U = new THREE.Vector3(), HI_E = new THREE.Euler(), HI_Q = new THREE.Quaternion();
