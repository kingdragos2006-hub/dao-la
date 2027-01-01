// ===== Hieu2 (v2.5 mức 2): 12 hệ 12 chất riêng, không vòng tròn sàn, thời tiết chung, tương tác nước =====
const MUC = [{ dat: 1, sang: .5, hat: .55 }, { dat: .82, sang: .95, hat: 1 }, { dat: 0, sang: 1.12, hat: 1.4 }];
const HM = {
  lua:   ['#f7661e', '#ffd94a'],
  nuoc:  ['#248ae0', '#d8f6ff'],
  co:    ['#5eb83e', '#d2f58a'],
  dat:   ['#b8763e', '#f0c98e'],
  dien:  ['#ffca18', '#fff9c4'],
  dienX: ['#5896ff', '#eaf2ff'],
  gio:   ['#4cccb5', '#e8fff9'],
  bang:  ['#4ad4fa', '#f2feff'],
  sat:   ['#7d99b0', '#eef6fc'],
  doc:   ['#9634cc', '#b8ff5e'],
  vo:    ['#d62839', '#ffb8b0'],
  via:   ['#7c6ee6', '#f3f0ff'],
  dem:   ['#3c2668', '#bc8aff'],
  trang: ['#ffe2b0', '#ffffff'],
};
const h2R = (a, b) => a + Math.random() * (b - a);
const h2C = (at, r) => { const a = Math.random() * 6.283, q = r * Math.sqrt(Math.random()); return [at[0] + Math.cos(a) * q, at[1], at[2] + Math.sin(a) * q]; };

class Hieu2 extends Hieu {
  constructor(scene) {
    super(scene);
    this.L = new LopSang(scene);
    this.V = new VoSang(scene, this.L.U);
    this.D = new DenChieu(scene);
    this.muc = 1; this.M = MUC[1]; this.ngoai = [];
    this.L.mo(this.M.sang, 1);
    this.muaT = 0; this.buiT = 0;
  }
  datMuc(i) { this.muc = i; this.M = MUC[i]; this.L.mo(this.M.sang, i); }
  get ban() { return this.so > 0 || this.hat.length > 0 || this.nong > 0 || !!(this.L && this.L.ban) || !!(this.D && this.D.kr > 0) || this.ngoai.some(x => x._tam); }
  xoa() {
    this.ngoai = this.ngoai.filter(x => !x._tam);
    this.songDat = null;
    if (this.L) { this.L.xoa(); this.V.tat(); this.D.tat(); }
    super.xoa();
    if (this.L) { this.L.dau(); this.L.cuoi(); }
  }
  n2(n) { return Math.max(1, Math.round(n * this.M.hat * (this.nhe ? .45 : 1))); }
  capNhat(dt) {
    if (typeof SAN !== 'undefined' && SAN.canh && SAN.canh.thoiTiet) {
      const tt = SAN.canh.thoiTiet;
      this.L.datGio(tt);
      this.D.dem = tt.dem ? 1 : 0;
      this._thoiTiet(dt, tt);
    }
    this.L.dau(); this.ghi_ = 1; this.vua = 1;
    super.capNhat(dt);
    this.ghi_ = 0;
    for (const f of this.ngoai) f(this.L, dt);
    this.L.buoc(dt);
    this.L.cuoi();
    this.D.buoc(dt * 1000, .55 + .45 * this.M.sang);
  }
  // thời tiết chung của sân: mưa bay theo gió, bụi hanh bay sát đất
  _thoiTiet(dt, tt) {
    if (calm() || this.nhe) return;
    const L = this.L, gx = tt.gio[0] * tt.sucGio, gz = tt.gio[1] * tt.sucGio;
    if (tt.mua > .18) {
      this.muaT += dt * tt.mua * 28;
      while (this.muaT >= 1) {
        this.muaT -= 1;
        const x = h2R(-7.5, 7.5), z = h2R(-5.5, 5.5);
        L.h('tia', [x, h2R(4.2, 6.2), z], [gx * 2.4, -10.5, gz * 2.4], { w: .018, h: .34, keo: 1, sang: 1, g: 0, l: .48, mau: '#a8d6f0', mau2: '#eefaff', op: .42, cong: .25, gioK: .5 });
      }
    } else if (tt.sucGio > .55 && tt.mua < .05) {
      this.buiT += dt * tt.sucGio * 5;
      while (this.buiT >= 1) {
        this.buiT -= 1;
        L.h('khoi', [h2R(-6.5, 3), h2R(.12, .55), h2R(-4.2, 4.2)], [gx * 2.6, h2R(.05, .25), gz * 2.6], { w: h2R(.35, .65), lon: [.6, 1.4], l: 1.1, mau: '#caa97e', mau2: '#efe0c2', cong: 0, op: .22, gioK: 1.2 });
      }
    }
  }
  _ghi(k, x, y, z, qx, qy, qz, qw, a, b, c, m) {
    const L = this.L;
    if (!this.ghi_ || this.nong > 0) return super._ghi(k, x, y, z, qx, qy, qz, qw, a, b, c, m);
    if (!(a * b * c)) return;
    let giu = this.M.dat, S = this.M.sang;
    const yx = 2 * (qx * qy - qw * qz), yy = 1 - 2 * (qx * qx + qz * qz), yz = 2 * (qy * qz + qw * qx);
    const mx = m ? Math.max(m[0], m[1], m[2]) : 1, mn = m ? Math.min(m[0], m[1], m[2]) : 1;
    const sac = m && (mx - mn > .18 || mx > .85), hs = v => Math.min(1, Math.pow(v, .4545));
    if (k === 'lua') {
      const s = (x * 3.1 + z * 1.7) % 1;
      L.o(5, x + yx * b * .52, y + yy * b * .52, z + yz * b * .52, 1, yx, yy, yz, a * .62, b * .74, 0, s, sM('#ff4a14'), sM('#ffb52a'), Math.min(1, S * .34), .6); giu = 1;
      L.o(0, x + yx * b * .4, y + yy * b * .4, z + yz * b * .4, 0, 0, 0, 0, a * .85, a * .85, 0, 0, sM('#ff6a1c'), sM('#ffb13a'), .12 * S, 1);
    } else if (k === 'giot') {
      const gm = m ? [hs(m[0]), hs(m[1]), hs(m[2])] : sM('#248ae0');
      giu = 1;
    } else if (k === 'con' && sac) {
      const h = [hs(m[0]), hs(m[1]), hs(m[2])];
      L.o(1, x, y, z, 1, yx, yy, yz, Math.max(a * .85, .05), b * .75, 0, 0, h, sM('#ffffff'), .16 * S, 1); giu = 1;
    } else if (k === 'vien' && sac) {
      const h = [hs(m[0]), hs(m[1]), hs(m[2])];
      L.o(0, x, y, z, 0, 0, 0, 0, a * 1.25, a * 1.25, 0, 0, h, sM('#ffffff'), .1 * S, 1); giu = 1;
    } else if (k !== 'sao' && k !== 'vet' && k !== 'set') giu = 1;
    else giu = 1;
    if (!giu) return;
    super._ghi(k, x, y, z, qx, qy, qz, qw, a * giu, b * giu, c * giu, m);
  }
  // ---- viên gạch hiệu ứng ----
  tan(at, mau, n, o = {}) { // tàn đất li ti bay lên
    const r = o.r || .5, v = o.v || 1.2; for (let i = 0; i < this.n2(n * .7); i++) { const a = h2R(0, 6.28), q = h2R(.2, 1) * r; HX.mot({ p: [at[0] + Math.cos(a) * q, at[1] + h2R(-.1, .3), at[2] + Math.sin(a) * q], v: [Math.cos(a) * v * h2R(.2, 1), h2R(.6, 1.6) * (o.len || 1.4), Math.sin(a) * v * h2R(.2, 1)], mau: mau, co: h2R(.16, .3) * (o.to || 1), co2: .04, song: h2R(500, 1150), roi: o.g == null ? -.9 : o.g, oi: 'dom' }); }
  }
  tia(at, mau, n, o = {}) { // mảnh đất dài văng thẳng
    const v = o.v || 6; for (let i = 0; i < this.n2(n * .7); i++) { const a = h2R(0, 6.28), b = h2R(o.b0 == null ? -.25 : o.b0, 1), c = Math.sqrt(1 - b * b * .8), s = v * h2R(.45, 1.1); HX.mot({ p: [at[0] + Math.cos(a) * .15, at[1], at[2] + Math.sin(a) * .15], v: [Math.cos(a) * c * s, b * s * .8, Math.sin(a) * c * s], mau, co: h2R(.24, .42) * (o.to || 1), co2: .1, song: h2R(260, 460) * (o.l || 1), roi: o.g == null ? 5 : o.g, keo: .06, oi: 'vet' }); }
  }
  // khói mềm dùng chung: cụm nào cũng bốc lên, cuộn, phình ra rồi tan
  khoi2(at, n, o = {}) {
    const M = [o.mau || '#3b2b33', o.mau2 || '#a08a80']; for (let i = 0; i < Math.max(1, Math.round(n * (this.nhe ? .5 : .85))); i++) { const p = h2C(at, o.r || .4), s = h2R(.55, .95) * (o.to || 1); p[1] += h2R(0, .25); HX.mot({ p, v: [h2R(-.55, .55), h2R(.45, 1.25) * (o.len || 1), h2R(-.55, .55)], keo: .22, roi: -.25, mau: M[i % 2], co: s, co2: s * 1.9, song: h2R(700, 1150) * (o.l || 1), oi: 'may', mo: .35 }); }
  }
  khoi(at, n = 8) { const p = Array.isArray(at) ? at : [at.x, at.y, at.z]; this.khoi2(p, n, { mau: HI_MAU.tro[0], mau2: HI_MAU.tro[2] || HI_MAU.tro[1], r: .3, to: .8 }); }
  // hạt khói ném hay bắn đi cũng là khói mềm
  _h(k, x, y, z, vx, vy, vz, s, mau, o = {}) { if (k !== 'khoi' || !o.mem) return super._h(k, x, y, z, vx, vy, vz, s, mau, o); HX.mot({ p: [x, y, z], v: [vx, vy, vz], keo: o.can ? .3 : .9, roi: o.g || 0, mau, co: s * 2, co2: s * 3.6, song: (o.l || .6) * 1250, oi: 'may', mo: .4 }); return {}; }
  luaLen(at, n, o = {}) { // lưỡi lửa đất nặn bùng lên
    const Y = this._nhin(at[0], at[2]); for (let i = 0; i < this.n2(n * .8); i++) { const p = h2C(at, o.r || .5), s = h2R(.7, 1.25) * (o.to || 1); this._h('lua', p[0], at[1], p[2], 0, h2R(.5, 1.4) * (o.len || 1), 0, .5 * s, o.mau && o.mau !== '#ff4a14' ? o.mau : null, { g: 0, l: h2R(.34, .58) * (o.l || 1), tre: h2R(0, o.tre || .16), nay: 0, xoay: 0, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Y + h2R(-.6, .6), h2R(-.25, .25))) }); }
  }
  loa(at, mau, to = 1, ms = 260) {
    const L = this.L, l = ms / 1000;
    L.h('quang', at, [0, 0, 0], { w: 1.45 * to, lon: [.6, 1.25], l, mau: mau[0], mau2: mau[1], op: .92, vao: .04, giu: .1 });
    L.h('sao', at, [0, 0, 0], { w: 1.2 * to, lon: [.7, 1.2], l: l * .8, mau: mau[0], mau2: '#ffffff', op: 1, vao: .04, giu: .2, r: h2R(-.3, .3) });
  }
  // ---- KHÔNG vẽ vòng tròn phẳng trên sàn: chỉ giữ vòng chấn động đứng trên không khi o.dung = 1; trên sàn thay bằng bụi/vết rạn hữu cơ ----
  vong(at, mau, r = 1.2, o = {}) {
    at = HI_V(at); const ms = o.ms || 380;
    const c = new THREE.Color(mau), sac = [c.r, c.g, c.b].map(v => Math.min(1, Math.pow(v, .4545)));
    if (o.dung) {
      this.L.h('vong', at.map((v, i) => v + this._truc().g[i] * (o.gan || 0)), [0, 0, 0], { w: r * 1.05, lon: [.2, 1], l: ms * .0011, mau: sac, mau2: '#ffffff', op: .82, vao: .03, giu: .35, cong: .7 });
      return this._cho(ms);
    }
    // trên sàn: bụi tỏa và vết hữu cơ mép rách, tuyệt đối không vẽ vòng tròn
    this.L.s('vet', at, r * .88, { l: ms * .0016, mau: sac, mau2: '#fff6dd', cong: .22, lon: [.45, 1.05], vao: .06, giu: .45, op: .45 });
    const n = this.nhe ? 5 : 9;
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.283 + h2R(-.2, .2), sp = r * 1.45;
      this.L.h('khoi', [at[0] + Math.cos(a) * r * .25, .14, at[2] + Math.sin(a) * r * .25], [Math.cos(a) * sp, h2R(.25, .65), Math.sin(a) * sp], { w: .28 + r * .08, lon: [.5, 1.4], l: .48, mau: '#9f8364', mau2: '#ead8b8', cong: 0, op: .38, can: 2.8, giu: .15 });
    }
    return this._cho(ms);
  }
  _sao(at, mau, to = 1, n = 5, o = {}) {
    const p = HI_V(at), h = mau[mau.length - 1], c = this._truc().g;
    this.loa(p.map((v, i) => v + c[i] * .5), [h, '#ffffff'], .55 * to, 220);
    return super._sao(at, mau, to, n, o);
  }
  vet(at, huong = [1, 0, 0], mau = '#f8ecd2', o = {}) {
    at = HI_V(at); const T = this._truc(), to = o.to || 1;
    let g;
    if (typeof huong === 'number') g = huong * Math.PI / 180;
    else { const h = HI_V(huong), d = v => h[0] * v[0] + h[1] * v[1] + h[2] * v[2]; g = Math.atan2(d(T.l), d(T.p)); }
    const c = sM(mau.length === 7 ? mau : '#ffffff');
    this.L.h('liem', at.map((v, i) => v + T.g[i] * .6), [0, 0, 0], { w: 1.25 * to, h: 1.25 * to, r: g, l: (o.ms || 260) * .0013, mau: c, mau2: '#ffffff', op: 1, vao: .02, giu: .95, cong: .55, lon: [.92, 1.08] });
    return super.vet(at, huong, mau, o);
  }
  bui(at, n = 7) {
    at = HI_V(at);
    this.khoi2([at[0], .12, at[2]], n * .45, { mau: '#a98a62', mau2: '#f0dcb4', r: .7, op: .42, to: .8, l: .7, len: .5 });
    return super.bui(at, n);
  }
  // ---- 12 hệ, 12 chất riêng ----
  no(at, loai, o = {}) {
    at = HI_V(at);
    if (loai === 'la') loai = 'co';
    super.no(at, loai, o);
    const n = o.n || 16, K = Math.min(1.75, Math.min(1.7, n / 16) * (o.to || 1)), L = this.L, lon = n >= 10, g = [at[0], 0, at[2]];
    const mau = HM[loai] || HM.trang;
    if (loai === 'lua') {
      this.tan(at, HM.lua, 7 * K + 2, { r: .35, v: 1.8, len: 1.8 });
      if (lon) {
        this.loa(at, ['#ff7a22', '#fff0b8'], K);
        this.luaLen([at[0], Math.max(.05, at[1] - .5), at[2]], 9 * K, { r: .6 * K, to: 1.1 * K, len: 1.6 });
        this.tia(at, HM.lua, 9 * K, { v: 5.5, g: 2 });
        this.khoi2([at[0], at[1] + .4, at[2]], 3 * K, { to: 1, tre: .2 });
        if (at[1] < 2.0) L.s('nut', at, 1.35 * K, { l: 1.7, mau: '#ff4a12', mau2: '#ffe28a', cong: 3.2, vao: .04, giu: .9, lon: [.55, 1] });
        this.D.chop(at, '#ff7a2c', 16 * K, 420);
      }
      // lửa gặp nước đang ngập -> xì hơi nước
      if (typeof SAN !== 'undefined' && SAN.luatN && SAN.luatN.k > .2) this.khoi2([at[0], .4, at[2]], 5 * K, { mau: '#d4e2ea', mau2: '#ffffff', op: .55, len: 1.5, to: 1.1 });
    } else if (loai === 'nuoc') {
      this.nuocVo(at, K, lon);
    } else if (loai === 'co') {
      // Cỏ: rễ đội gạch, lá xoáy, mầm mọc
      this.tan(at, HM.co, 7 * K, { r: .5, v: 1.5, len: 1.5, cuon: 4 });
      if (lon) {
        this.loa(at, HM.co, K * .72);
        L.s('vet', g, 1.3 * K, { l: 1.6, mau: '#3f8a36', mau2: '#b8e878', cong: .08, op: .62, lon: [.5, 1.05] });
        for (let i = 0; i < this.n2(7 * K); i++) {
          const a = h2R(0, 6.28), r = h2R(.2, .85) * K;
          L.h('tinh', [g[0] + Math.cos(a) * r, .15, g[2] + Math.sin(a) * r], [Math.cos(a) * .4, h2R(1.2, 2.4), Math.sin(a) * .4], { w: .12 * K, h: .28 * K, g: 3.5, l: .65, mau: '#4aa03e', mau2: '#d5f59c', cong: .15, xoay: h2R(-4, 4) });
        }
        this.D.chop(at, '#9be870', 11 * K, 260);
      }
    } else if (loai === 'dat') {
      // Đất: đá trồi, bụi dày, sân rung
      this.khoi2([g[0], .22, g[2]], 6 * K, { mau: '#8d6442', mau2: '#e2c499', r: .8 * K, to: 1.15 * K, op: .62, len: .75, l: 1.05 });
      if (lon) {
        L.s('nut', g, 1.45 * K, { l: 1.8, mau: '#5a3a22', mau2: '#c89b6e', cong: 2.6, vao: .04, giu: .85 });
        for (let i = 0; i < this.n2(7 * K); i++) {
          const a = h2R(0, 6.28), v = h2R(1.6, 3.8) * K;
          L.h('tinh', [g[0] + Math.cos(a) * .3, .2, g[2] + Math.sin(a) * .3], [Math.cos(a) * v, h2R(2.2, 4.4), Math.sin(a) * v], { w: .14 * K, h: .24 * K, g: 13, l: .65, mau: '#8b5732', mau2: '#e2be8f', cong: 0, xoay: h2R(-7, 7) });
        }
        if (typeof SAN !== 'undefined' && SAN.canh && SAN.canh.gach) SAN.canh.gach(g[0], g[2], .7 * K);
        this.D.chop(at, '#e0b078', 11 * K, 260);
      }
    } else if (loai === 'dien') {
      // Điện: chớp gãy khúc, nháy trắng, tia lan theo khe gạch & vũng nước
      this.tia(at, HM.dien, 8 * K, { v: 8.5, g: 0, can: 6, to: 1.1 });
      if (lon) {
        this.loa(at, ['#ffb81e', '#fff6cc'], K * .72);
        if (at[1] < 2.0) this.luoiSan(at, 1.6 * K, .65);
        this.D.chop(at, '#d8e6ff', 20 * K, 260);
        const wet = typeof SAN !== 'undefined' && SAN.luatN && SAN.luatN.k > .2 ? 1.55 : 1;
        for (let i = 0; i < this.n2(3 * wet); i++) {
          const a = h2R(0, 6.28), rad = (1.1 + (wet > 1 ? .7 : 0)) * K;
          this.set2(at, [at[0] + Math.cos(a) * rad, .08, at[2] + Math.sin(a) * rad], { ms: 200, day: .1, tre: i * 38 });
        }
      }
    } else if (loai === 'gio') {
      // Gió: luồng cuốn lá bụi theo hướng gió, cỏ rạp
      const gx = L.gio.x, gz = L.gio.z;
      for (let i = 0; i < this.n2(10 * K); i++) {
        const a = h2R(0, 6.28), r = h2R(.2, .9) * K;
        L.h('tia', [at[0] + Math.cos(a) * r, at[1] + h2R(-.3, .5), at[2] + Math.sin(a) * r], [gx * 3.5 - Math.sin(a) * 3.2, h2R(.4, 1.5), gz * 3.5 + Math.cos(a) * 3.2], { w: .06 * K, h: .48 * K, keo: 1, cuon: 6.5, tam: at, l: .52, mau: HM.gio[0], mau2: HM.gio[1], cong: .6 });
      }
      if (lon) {
        this.khoi2([g[0], .18, g[2]], 4 * K, { mau: '#9cdcd0', mau2: '#f4fffb', r: .9 * K, op: .38, to: .95 * K, len: .6 });
        L.s('vet', g, 1.3 * K, { l: .8, mau: '#a8e8dc', mau2: '#ffffff', cong: .3, op: .34, lon: [.6, 1.25] });
        this.D.chop(at, '#baf6ea', 10 * K, 220);
      }
    } else if (loai === 'bang') {
      // Băng: tinh thể mọc nhọn, hơi lạnh bò sát đất, vỡ vụn tinh thể
      for (let i = 0; i < this.n2(10 * K); i++) {
        const a = h2R(0, 6.28), v = h2R(1.6, 4.2) * K;
        L.h('tinh', [at[0] + Math.cos(a) * .2, at[1], at[2] + Math.sin(a) * .2], [Math.cos(a) * v, h2R(1.4, 3.6), Math.sin(a) * v], { w: h2R(.09, .18) * K, h: h2R(.22, .42) * K, g: 10, l: h2R(.48, .85), mau: HM.bang[0], mau2: HM.bang[1], cong: .45, xoay: h2R(-9, 9) });
      }
      if (lon) {
        this.loa(at, HM.bang, K * .85);
        this.khoi2([g[0], .14, g[2]], 5 * K, { mau: '#82d0eb', mau2: '#f2fcff', r: .95 * K, op: .48, to: 1.05 * K, len: .22, l: 1.2 });
        L.s('vet', g, 1.45 * K, { l: 2.0, mau: '#58bfe6', mau2: '#f0fdff', cong: .38, op: .72, lon: [.55, 1.08] });
        this.D.chop(at, '#9be8ff', 14 * K, 300);
      }
    } else if (loai === 'sat') {
      // Sắt: chủ đạo ánh thép bạc-lam lạnh sắc bén, điểm xuyết vài tia lửa mài vàng ấm
      this.tia(at, HM.sat, 10 * K, { v: 9.5, g: 5.5, can: 2.8, to: 1.1 });
      this.tia(at, ['#ffaa38', '#fff4cc'], 4 * K, { v: 8.5, g: 8, can: 2.6, to: .85 });
      for (let i = 0; i < this.n2(9 * K); i++) {
        const a = h2R(0, 6.28), v = h2R(1.8, 4.4) * K;
        L.h('tinh', [at[0], at[1], at[2]], [Math.cos(a) * v, h2R(1.2, 3.2), Math.sin(a) * v], { w: .12 * K, h: .3 * K, g: 12, l: .6, mau: '#7d99b0', mau2: '#eef6fc', cong: .35, xoay: h2R(-16, 16) });
      }
      if (lon) {
        this.loa(at, ['#8ea8be', '#ffffff'], K * .85, 220);
        L.s('nut', g, 1.2 * K, { l: 1.5, mau: '#43596b', mau2: '#d8e8f5', cong: 3.4, op: .82 });
        this.D.chop(at, '#c8e0f5', 15 * K, 220);
      }
    } else if (loai === 'doc') {
      // Độc: chủ đạo tím độc đậm, điểm xuyết xanh lục acid, bong bóng sền sệt
      for (let i = 0; i < this.n2(10 * K); i++) {
        const p = h2C(at, .65 * K);
        L.h('bong', p, [h2R(-.8, .8), h2R(.9, 2.2), h2R(-.8, .8)], { w: h2R(.12, .23) * K, lon: [.5, 1.25], g: -.3, can: 1.6, l: h2R(.55, 1.05), mau: '#9634cc', mau2: '#b8ff5e', cong: .32, op: .9 });
      }
      if (lon) {
        this.loa(at, HM.doc, K * .78, 240);
        this.khoi2([g[0], .26, g[2]], 6 * K, { mau: '#521875', mau2: '#b8ff5e', r: .8 * K, op: .62, to: 1.05 * K, len: .7, l: 1.25 });
        L.s('vung', g, 1.45 * K, { l: 2.0, mau: '#5a1e7d', mau2: '#b8ff5e', cong: .12, op: .84 });
        this.D.chop(at, '#a844e8', 13 * K, 300);
      }
    } else if (loai === 'vo') {
      // Võ: chủ đạo đỏ thắm võ khí mạnh mẽ + điểm xuyết tia vàng lực, tách biệt hoàn toàn với cam Lửa
      this.loa(at, HM.vo, K * 1.0, 220);
      this.tia(at, HM.vo, 9 * K, { v: 7.8, g: 2, can: 4, to: 1.15 });
      this.tia(at, ['#ffd56b', '#fff5cc'], 4 * K, { v: 6.5, g: 2, can: 4, to: .85 });
      if (lon) {
        this.vong(at, '#d62839', 1.4 * K, { dung: 1, ms: 260, gan: .25 });
        this.khoi2([g[0], .18, g[2]], 5 * K, { mau: '#942430', mau2: '#f2b8b0', r: .85 * K, op: .5, len: .45 });
        L.s('nut', g, 1.35 * K, { l: 1.6, mau: '#821220', mau2: '#ff8a92', cong: 3.0, op: .84 });
        if (typeof SAN !== 'undefined' && SAN.canh && SAN.canh.gach) SAN.canh.gach(g[0], g[2], .95 * K);
        this.D.chop(at, '#ff4d5a', 16 * K, 240);
      }
    } else if (loai === 'via') {
      // Vía: khói trắng mờ lệch nhịp, đốm hồn, mảnh đá tự nhấc bổng lên
      this.khoi2([at[0], at[1] - .1, at[2]], 5 * K, { mau: '#6a62ad', mau2: '#f4f2ff', r: .75 * K, op: .52, to: 1.05 * K, len: 1.25, l: 1.15 });
      this.tan(at, HM.via, 8 * K, { r: .65 * K, v: .9, len: 2.0, cuon: 3.5 });
      if (lon) {
        for (let i = 0; i < this.n2(6 * K); i++) {
          const a = h2R(0, 6.28), r = h2R(.35, 1.05) * K;
          L.h('tinh', [g[0] + Math.cos(a) * r, .12, g[2] + Math.sin(a) * r], [0, h2R(.7, 1.6), 0], { w: .11 * K, h: .14 * K, g: -.6, l: 1.05, mau: '#9d95dc', mau2: '#ffffff', cong: .35, xoay: h2R(-3, 3) });
        }
        L.s('vet', g, 1.35 * K, { l: 1.5, mau: '#5a5296', mau2: '#ebe8ff', cong: .28, op: .48 });
        this.D.chop(at, '#c8c2ff', 13 * K, 340);
      }
    } else if (loai === 'dem') {
      // Đêm: bóng đen trườn trên đất nuốt sáng, đốm mắt/sao lóe lên
      this.khoi2([g[0], .22, g[2]], 6 * K, { mau: '#160f26', mau2: '#46336b', r: .85 * K, op: .76, to: 1.15 * K, len: .45, l: 1.2 });
      for (let i = 0; i < this.n2(6 * K); i++) {
        const p = h2C(at, .75 * K);
        L.h('sao', [p[0], p[1] + h2R(-.1, .5), p[2]], [h2R(-.5, .5), h2R(.3, 1.1), h2R(-.5, .5)], { w: h2R(.14, .28) * K, l: .62, mau: '#c88aff', mau2: '#fff2a8', cong: 1, nhap: 1 });
      }
      if (lon) {
        L.s('vet', g, 1.65 * K, { l: 1.9, mau: '#140c24', mau2: '#6b49a8', cong: 0, op: .82 });
        this.D.chop(at, '#8858d8', 11 * K, 300);
      }
    } else {
      this.tan(at, mau, 5 * K, { r: .3, v: 1.6 });
      if (lon) { this.loa(at, mau, K * .8); this.tia(at, mau, 6 * K, { v: 4.5 }); this.D.chop(at, mau[1], 14 * K, 260); }
    }
  }
  // nước 1.2: bắn theo cung rơi, vỡ thành giọt, để lại vũng loang mép hữu cơ không vòng tròn; tương tác lửa/đất/băng/điện
  nuocVo(at, K = 1, lon = 1) {
    const L = this.L, den = typeof SAN !== 'undefined' && SAN && SAN.dangMuc, M = den ? ['#1e2240', '#7a88c8'] : HM.nuoc, g = [at[0], 0, at[2]], MM = den ? ['#07070f', '#1c2044', '#6a78b8'] : undefined; // đòn của Mực thì bắn ra mực đen, không ra nước
    for (let i = 0; i < this.n2(9 * K); i++) {
      const a = h2R(0, 6.28), v = h2R(.9, 2.6) * K;
      L.h('giot', [at[0] + Math.cos(a) * .2, at[1], at[2] + Math.sin(a) * .2], [Math.cos(a) * v, h2R(1.8, 4.2), Math.sin(a) * v], { w: h2R(.06, .12), h: h2R(.12, .22), keo: 1, g: 11.5, l: h2R(.5, .85), mau: M[0], mau2: '#ffffff', cong: .25, giu: .8 });
    }
    if (!lon) return;
    // vành nước nặn bật dựng quanh chỗ chạm, toè ra rồi trải mỏng
    if (typeof vanhNuoc !== 'undefined' && typeof SAN !== 'undefined' && SAN && SAN.s) vanhNuoc(SAN, { x: g[0], z: g[2] }, { k: Math.min(1.9, .85 * K), mau: MM });
    // vũng nước hữu cơ + bóng ướt đậm trên sàn (không vẽ vòng tròn đồng tâm)
    this.vung(g, 1.5 * K, 1.6, den ? { mau: '#0a0a18', mau2: '#3a4478' } : {});
    L.s('vet', g, 1.75 * K, { l: 2.3, mau: den ? '#05050c' : '#1a384c', mau2: den ? '#23284e' : '#3f84a8', cong: 0, op: .38, lon: [.7, 1.05] });
    // tương tác nguyên tố với thú gần chỗ chạm
    if (typeof SAN !== 'undefined' && SAN.cons) {
      for (const c of SAN.cons) {
        if (!c.song) continue;
        const p = c.g.position;
        if (Math.hypot(p.x - g[0], p.z - g[2]) > 2.2) continue;
        if (c.u.fx && c.u.fx.bong || c.u.el === 'lua') {
          this.khoi2([p.x, .65, p.z], 5, { mau: '#d4e2ea', mau2: '#ffffff', op: .58, len: 1.5, to: 1.05 });
        } else if (c.u.el === 'dat') {
          L.s('vung', [p.x, 0, p.z], 1.15, { l: 1.8, mau: '#6a482d', mau2: '#9a714c', cong: 0, op: .78 });
        } else if (c.u.el === 'bang') {
          L.s('vet', [p.x, 0, p.z], 1.25, { l: 2.1, mau: '#80d8f5', mau2: '#ffffff', cong: .35, op: .68 });
        } else if (c.u.el === 'dien') {
          this.luoiSan([p.x, 0, p.z], 1.4, .55);
        }
      }
    }
    this._hatNem('giot', [g[0], .3, g[2]], MM || HI_MAU.nuoc, this._sl(7), 1.8 * K, 4.2, .26, { keo: 1, nay: 0, l: .7 });
  }
  vung(p, r, l = 1.4, o = {}) { return this.L.s('vung', p, r, { l, mau: '#1d7ac2', mau2: '#c8f0ff', cong: .12, lon: [.5, 1.04], vao: .06, giu: .72, op: .88, ...o }); }
  luoiSan(p, r, l = .6, o = {}) { return this.L.s('luoi', p, r, { l, mau: '#ffb81e', mau2: '#fffce8', cong: .8, lon: [.55, 1], vao: .03, giu: .5, y: .015, ...o }); }
  set2(a, b, { ms = 240, day = .16, tre = 0, khuc = 0, lech = .22, mau = HM.dien, nhanh = 0 } = {}) {
    const L = this.L, P = v => HI_V(typeof v === 'function' ? v() : v);
    let nh = -1, O = [], n = khuc;
    const f = t => {
      t -= tre; if (t < 0) return;
      const A = P(a), B = P(b), d = [0, 1, 2].map(i => B[i] - A[i]), l = Math.hypot(...d) || 1;
      if (!n) n = Math.max(4, Math.min(11, Math.round(l / .36)));
      const e = t / 55 | 0;
      if (e !== nh) { nh = e; O = [...Array(n + 1)].map((_, i) => i && i < n ? [0, 1, 2].map(() => h2R(-1, 1) * lech * Math.min(1, l * .5)) : [0, 0, 0]); }
      const k = t / ms, op = (k < .65 ? 1 : 1 - (k - .65) / .35) * (e % 3 === 2 ? .62 : 1) * L.sang;
      const w = day * (1 + (k < .2 ? 1 - k * 5 : 0));
      let p = A;
      for (let i = 1; i <= n; i++) {
        const q = [0, 1, 2].map(j => A[j] + d[j] * i / n + O[i][j]);
        const v = q.map((x, j) => x - p[j]), m = Math.hypot(...v) || 1e-3;
        L.o(9, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2, 1, v[0] / m, v[1] / m, v[2] / m, w * 2.5, m * .56, i === n ? 1 : 0, 0, sM(mau[0]), sM(mau[1]), op, .45);
        p = q;
      }
      if (nhanh && e % 2 === 0) {
        const i = 1 + (e * 3) % (n - 1), q = [0, 1, 2].map(j => A[j] + d[j] * i / n + O[i][j]);
        const r = [q[0] + O[i][0] * 4, q[1] - .5, q[2] + O[i][2] * 4], v = r.map((x, j) => x - q[j]), m = Math.hypot(...v) || 1e-3;
        L.o(9, (r[0] + q[0]) / 2, (r[1] + q[1]) / 2, (r[2] + q[2]) / 2, 1, v[0] / m, v[1] / m, v[2] / m, w * 1.7, m * .55, 1, 0, sM(mau[0]), sM(mau[1]), op * .85, .45);
      }
    };
    return this.keoDai(ms + tre, f);
  }
  keoDai(ms, f) {
    let t = 0;
    const d = this.doi;
    const g = (L, dt) => {
      if (d !== this.doi) { this.ngoai = this.ngoai.filter(x => x !== g); return; }
      t += dt * 1000;
      if (t < ms) f(t, t / ms);
      else { this.ngoai = this.ngoai.filter(x => x !== g); f(ms, 1, 1); }
    };
    g._tam = 1;
    this.ngoai.push(g);
    return this._cho(ms);
  }
  // 1.5 Kiện Trời: mây giông đậm tối hơn, tia sét dày và sáng lõi hơn để không lẫn vào mây; không vẽ vòng tròn sàn
  set(at, o = {}) {
    at = HI_V(at);
    const lon = !!o.to, to = lon ? (o.to === true ? 1 : o.to) : 1, H = o.cao || (lon ? 5.4 : 4.7);
    const cho = lon ? 610 : 130, L = this.L, g = [at[0], 0, at[2]], dinh = [at[0], H + .15, at[2]];
    const cu = super.set(at, o);
    if (lon) {
      for (let i = 0; i < 5; i++) {
        const a = h2R(0, 6.28);
        this.set2([at[0] + Math.cos(a) * .7, H + h2R(-.1, .3), at[2] + Math.sin(a) * .7], [at[0] - Math.cos(a) * .6, H + h2R(-.2, .2), at[2] - Math.sin(a) * .6], { ms: 140, day: .08, tre: i * 100, lech: .2, mau: HM.dien });
      }
      // cụm mây giông tối đậm nổi rõ tia sét
      this.khoi2([at[0], H, at[2]], 7, { mau: '#17152b', mau2: '#3c3962', r: 1.05, to: 1.55, len: .08, op: .88, l: 1.15 });
      this.luoiSan(g, 1.15 * to, .62);
    }
    this._cho(cho).then(() => {
      const d = lon ? .31 * to : .23;
      // tia chính dày, lõi trắng rực nổi bật trên nền mây tối
      this.set2(dinh, [at[0], .05, at[2]], { ms: lon ? 460 : 270, day: d * 1.25, nhanh: 1, lech: .34, mau: ['#ffd84e', '#ffffff'] });
      this.set2([at[0] + .18, H, at[2]], [at[0], .05, at[2]], { ms: lon ? 350 : 200, day: d * .62, lech: .48, mau: HM.dienX });
      if (lon) this.set2([at[0] - .85, H, at[2] + .18], [at[0] - .08, .28, at[2]], { ms: 290, day: d * .7, tre: 65, lech: .34, mau: ['#ffc42a', '#ffffff'] });
    });
    this._cho(cho + 60).then(() => {
      const K = lon ? 1.75 * to : 1;
      this.luoiSan(g, 1.85 * K, lon ? 1.0 : .65);
      L.h('quang', [at[0], .55, at[2]], [0, 0, 0], { w: 1.9 * K, l: .26, mau: '#9bb4ff', mau2: '#ffffff', op: .68, vao: .03, giu: .12 });
      this.tia([at[0], .3, at[2]], HM.dien, 15 * K, { v: 9.5, g: 3, can: 5, b0: 0, to: 1.3 });
      this.D.chop([at[0], 1.6, at[2]], '#e8f0ff', lon ? 18 : 11, lon ? 380 : 240, .18);
      L.s('nut', g, 1.05 * K, { l: 1.5, mau: '#ff9d1e', mau2: '#fff3b0', cong: 3.1, giu: .9, vao: .03 });
    });
    return cu;
  }
  cotLua(at, o = {}) {
    at = HI_V(at); const to = o.to || 1, L = this.L, g = [at[0], 0, at[2]], T = 760, het = 330, V = this.V.cot;
    const cu = super.cotLua(at, o);
    L.s('nut', g, 2.5 * to, { l: 2.3, mau: '#ff3f0e', mau2: '#fff0a0', cong: 4.2, vao: .05, giu: .95, lon: [.45, 1] });
    this.D.chop([at[0], 1.5, at[2]], '#ff6a1e', 26, T + het + 150, .7);
    V.forEach((m, i) => {
      m.visible = true; m.position.set(at[0], 0, at[2]);
      const u = m.material.uniforms; u.kieu.value = 0; u.loe.value = 0;
      u.ma.value.set(...sM(i ? '#ff7a16' : '#f5380e')); u.mb.value.set(...sM(i ? '#ffe27a' : '#ffa51f'));
      m.rotation.y = i * 2;
    });
    this.keoDai(T + het, (t, k, xong) => {
      const e = Math.max(.001, hiBat(t / 420)), r = Math.max(0, (t - T) / het);
      V.forEach((m, i) => {
        const w = (i ? .62 : 1) * to;
        m.scale.set(w * (.55 + .45 * e), (i ? 2.7 : 3.5) * to * e, w * (.55 + .45 * e));
        m.material.uniforms.k.value = r;
        m.material.uniforms.op.value = Math.min(1, this.M.sang * 1.02) * .92;
        if (xong) m.visible = false;
      });
    });
    const lop = this.nhe ? 5 : 9;
    for (let i = 0; i < lop; i++) this._cho(i * 75).then(() => {
      this.tan([at[0], .2 + i * .2, at[2]], HM.lua, 4, { r: 1 * to, v: .6, len: 3.4, cuon: 5, to: 1.3 });
      this.luaLen(g, 2, { r: 1.05 * to, to: 1.15 * to, len: 2.4 });
      if (i > 2) this.khoi2([at[0], 2.3 * to, at[2]], 1, { r: .5, to: 1.35, len: 1.5 });
    });
    return cu;
  }
  khien(at, mau = '#4cccb5', o = {}) {
    const p = HI_V(at), h = (o.cao || 1.25) * .75, r = (o.beo || .9);
    // vỏ bọc quanh mình mang màu chủ đạo đúng hệ + làn khí tỏa sát đất cùng tông
    this.L.h('bong', [p[0], h, p[2]], [0, 0, 0], { w: r * 1.45, h: h * 1.35, l: .85, mau, mau2: '#ffffff', cong: .52, lon: [.7, 1.05], r: 0 });
    this.khoi2([p[0], .12, p[2]], 5, { mau, mau2: '#ffffff', r: r * 1.1, op: .42, to: .65, len: .25 });
    return super.khien(at, mau, o);
  }
  hoiMau(at, o = {}) {
    const p = HI_V(at), r = (o.beo || .85), mc = o.mau || '#5eb83e';
    this.tan([p[0], .15, p[2]], [mc, '#ffffff'], 13, { r: r * 1.1, v: .14, len: 2.2, tre: .35 });
    this.tan([p[0], .18, p[2]], HM.co, 7, { r: r * .95, v: .1, len: 1.9, tre: .3 });
    this.L.s('vet', p, r * 1.25, { l: 1.1, mau: mc, mau2: '#e8ffc8', cong: .16, op: .52 });
    return super.hoiMau(at, o);
  }
}
