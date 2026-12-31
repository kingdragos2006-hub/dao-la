// ===== Trận 3D trong game: vẫn là Fight của game (luật, quà, bảo vật, kết toán, tự đánh, nhật ký), chỉ thay phần nhìn và phần chạm =====
SAN.rieng = 1;
// H3: nhịp vẽ. ban: có gì đổi, vẽ lại lớp chữ. nong: còn bao nhiêu ms phải vẽ liền tay. ky: dấu trạng thái lần vẽ trước. lam: máy làm tươi bao lâu một lần. ve: đã vẽ lớp chữ mấy lần
const H3 = { ban: 1, nong: 0, ky: '', kyX: '', sz: '', cu: 0, ds: [], lam: 16.7, le: 0, tich: 0, mt: 0, ct: 0, ve: 0, hong: 0, mat: 0, matN: 0, gac: 0, muc: 0, nghe: 0, cv: null };
const khungBan = () => { H3.ban = 1; }, nghi0 = () => new Promise(r => setTimeout(r, 0)), pxNgang = (x, y) => [(x + OX) * U, (y + OY) * U], khoMinh = (k, dang) => 'aAs'.includes(knEff(k, dang || 1).to);
const datGoc3 = () => { const q = DPR * U; if (ROT) G.setTransform(0, q, -q, 0, CV.width, 0); else G.setTransform(q, 0, 0, q, 0, 0); G.translate(OX, OY); };
// tô phần ngoài khung an toàn (tai thỏ, góc bo), nơi sân 3D vẫn ló ra
const phuVien = c => { const w = (ROT ? PH : PW) / U + 2, h = (ROT ? PW : PH) / U + 2; G.fillStyle = c; G.beginPath(); G.rect(-OX - 1, -OY - 1, w, h); G.rect(0, 0, W, H); G.fill('evenodd'); };

// ---- khung vẽ 3D ---- nằm ngay sau lớp chữ
function taoSan() { const c = document.createElement('canvas'); c.id = 'san'; Object.assign(c.style, { position: 'fixed', left: '0', top: '0', display: 'block', zIndex: '0', pointerEvents: 'none' }); c.setAttribute && c.setAttribute('aria-hidden', 'true'); CV.parentNode.insertBefore(c, CV); CV.style.position = 'relative'; CV.style.zIndex = '1'; c.addEventListener('webglcontextlost', e => { e.preventDefault(); if (H3.cv === c) mat3D('Máy vừa ngắt 3D, trận này đánh tiếp bằng 2D'); }); return H3.cv = c; }
function datCo3D() { if (!SAN.mo_) return; const w = ROT ? PH : PW, h = ROT ? PW : PH, s = H3.cv.style; s.width = w + 'px'; s.height = h + 'px'; s.transformOrigin = '0 0'; s.transform = ROT ? `translateX(${PW}px) rotate(90deg)` : 'none'; SAN.dprMay = window.devicePixelRatio || 1; SAN.co(w, h); H3.sz = SZ; datChe3(); H3.ban = 1; }
function datChe3() { const kh = clamp(Math.min(H * .215, (W - 140) / 4.6), 58, 86), y = H - kh - 18, h = ROT ? PW : PH; SAN.che(Math.round((OY + 36) * U), Math.round(h - (OY + y) * U)); }
// chuẩn bị cho trận f: nặn lưới, dựng sân, dịch bộ đổ màu, rồi biến f thành trận 3D
async function chuan([vung, dem], f, bao) {
  H3.chuan = 1;
  try {
    while (scr instanceof Fight3) await new Promise(r => setTimeout(r, 30)); // trận trước còn đang hiện thì chờ nó đi hẳn
    const L = f.b.units, hong = m => Object.assign(new Error(m), { gl: 1 }); let n = 0; for (const u of L) { if (daNan(u)) hinhLuoi(khoaDang(u)); bao(++n / 12); await nghi0(); }
    if (SAN.mo_ && SAN.xemThu) { SAN.xemThu = 0; SAN.xemOff = null; SAN.cam.xem = 0; SAN.cam.khoaNC = 0; SAN.cam.emVe = 0; SAN.nghi(); }
    if (!SAN.mo_) { SAN.canh = null; SAN.cons = []; const cv = taoSan(); SAN.cv = cv; let ok = false; try { ok = SAN.mo(cv, vung, dem); } catch (e) { console.error(e); } if (!ok) { cv.remove && cv.remove(); H3.cv = null; throw hong('không dựng được sân'); } if (S.opt.c3 === 'nhe') SAN.datChat('nhe'); H3.muc = SAN.haMuc || 0; } else { SAN.moLai(); SAN.doiSan(vung, dem); }
    SAN.xemThu = 0; SAN.xemOff = null; SAN.cam.xem = 0; SAN.cam.khoaNC = 0; SAN.cam.emVe = 0; SAN.cv.style.display = 'block';
    bao(.7); datCo3D(); nghe3(); await nghi0(); const cat = L.filter(u => !daNan(u)); if (cat.length) await CAT.chuan(cat); bao(.85); await nghi0(); SAN.ham(L); bao(1); H3.gac = 0; canhCua(); if (f.bo3 || H3.mat) return; Object.setPrototypeOf(f, Fight3.prototype); f.len3();
  } finally { H3.chuan = 0; }
}
// rời trận 3D: trả bộ nhớ hình, giấu khung
function dongSan() { SAN.ngoai = null; SAN.xemThu = 0; SAN.xemOff = null; if (SAN.cam) { SAN.cam.xem = 0; SAN.cam.khoaNC = 0; SAN.cam.emVe = 0; } if (SAN.mo_) SAN.cat(); H3.ky = ''; }
// phòng khi màn bị thay từ chỗ khác mà không ai báo
function canhCua() { clearInterval(H3.canh); H3.canh = setInterval(() => { if (scr instanceof Fight3 || H3.chuan || SAN.xemThu && (scr.name === 'detail' || scr.name === 'xemthu' || scr.name === 'xemht') || scr.f && scr.at != null && !scr.xg || trans) { H3.gac = 0; return; } if (++H3.gac < 3) return; clearInterval(H3.canh); if (SAN.mo_ && !SAN.dong_) dongSan(); }, 700); }
// mất 3D giữa chừng (máy thu bộ nhớ hình, hoặc vẽ hỏng liên tiếp): trận đang đánh chạy tiếp bằng 2D ở đúng chỗ đó
function mat3D(loi) { const cv = H3.cv; H3.cv = null; if (scr instanceof Fight3) H3.matN++; SAN.mo_ = false; SAN.dong_ = false; if (cv && cv.remove) cv.remove(); if (H3.matN > 1) Tran3D.loi = 9; if (scr instanceof Fight3) rut2D(scr, loi); try { SAN.r.dispose(); } catch (e) {} H3.hong = 0; }
function rut2D(f, loi) { Object.setPrototypeOf(f, Fight.prototype); SAN.ngoai = e => f.play([e]); f.the = null; f.dauM = 1; khop2D(f); if (loi) toast(loi); nudge(3000); }
const khop2D = f => f.v.forEach((v, u) => { const g = u.hp <= 0; Object.assign(v, { dx: 0, dy: g ? 8 : 0, sc: g ? .88 : 1, rot: g ? (u.side ? .14 : -.14) : 0, flash: 0, shk: 0, dk: g ? .72 : 0, a: 1, hp: u.hp, ghost: u.hp, sh: u.shield, no: u.no, fx: Object.assign({}, u.fx) }); });
function nghe3() {
  if (H3.nghe) return; H3.nghe = 1; CU.nghe(); const nong = () => { if (scr instanceof Fight3 && (modals.length || !P || !P.z || P.z.id !== 'san')) H3.nong = Math.max(H3.nong, 260); };
  for (const k of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) CV.addEventListener(k, nong); addEventListener('keydown', () => { H3.nong = 260; }); for (const k of ['pageshow', 'resize', 'orientationchange']) addEventListener(k, () => { H3.nong = 400; }); CV.addEventListener('contextrestored', () => { H3.nong = 400; }); document.addEventListener('visibilitychange', () => { H3.nong = 400; });
}

class Fight3 extends Fight {
  len3() { this.xoayDuoc = 1; this.e3 = 0; this.xn = 0; this.im3 = 0; this.fn3 = null; this.het3 = 0; this.chup(); }
  // ---- luồng trận ----
  async run() {
    H3.ky = H3.kyX = ''; H3.nong = 500; H3.hong = 0; SAN.doLai(); SAN.ngoai = e => this.ngoaiSan(e); SAN.canNo = u => this.b.canNo(u); const c = SAN.cam; c.nc.x = c.nc.z = 0; c.nc.gan = Math.min(c.nc.gan, 1.2); datCo3D();
    const ra = this.ra = SAN.vao(this.b.units); ra.catch(() => {}); if (SAN.luatN) SAN.luatN.bat(this.luat === 'nuoc' || this.luat === 'ao' || (this.b && this.b.luat === 'nuoc')); if (!calm()) { const a = c.goc0(); c.canh({ nhin: [a.x, a.y, a.z], xa: a.xa * 1.22, goc: a.goc - 24, cao: Math.min(58, a.cao + 9), tranh: 0 }, 1); wait(60).then(() => c.ve(1250)); } tw(420, k => { this.e3 = k; });
    return super.run();
  }
  async banner(a, s, d, bo) { if (this.ra) { await this.ra; this.ra = null; if (this.dead) return; } return super.banner(a, s, d, bo); }
  // con được duyên giúp: tấm báo nổi ra rồi thu về chấm vàng trên biển tên
  quit() { if (this._boTrum) this._boTrum(); if (SAN.mo_ && !SAN.dong_ && SAN.catDien) SAN.catDien(); super.quit(); }
  async dienTrum() {
    if (calm() || this.dead || !(this instanceof Fight3) || !SAN.mo_ || SAN.dong_) return;
    const bu = this.b.units.find(u => u.boss); if (!bu || !daNan(bu)) return;
    const bc = SAN.con(bu); if (!bc) return;
    const danhLai = typeof this.i === 'number' && this.i >= 0 && this.i < S.clear;
    let resBo, bo = 0; const pBo = new Promise(r => { resBo = r; });
    this._boTrum = () => { if (!bo) { bo = 1; resBo(); } };
    const cho = p => Promise.race([p, pBo]), song = () => !this.dead && !bo && (this instanceof Fight3) && SAN.mo_ && !SAN.dong_;
    const mucToi = .58, xa = Math.max(5.8, bc.diem.cao * bc.to * 2.8), kieu = (typeof VA === 'object' && VA[bu.el]) || 'trang';
    this.trumTen = { ten: bu.ten, el: bu.el, k: 0 }; H3.ban = 1;
    try {
      const pDen = cho(tw(danhLai ? 180 : 320, k => { if (!song()) return; SAN.dimDen(k * mucToi); if (SAN.canh && SAN.canh.toi) SAN.canh.toi(k * .45); }));
      const pTen = cho(tw(danhLai ? 140 : 240, k => { if (this.trumTen && song()) this.trumTen.k = k; }, 'back'));
      await cho(SAN.cam.canh({ con: bc, y: .25, xa, goc: -72, cao: 4 }, danhLai ? 220 : 500, 'io'));
      await pDen; await pTen; if (!song()) return;
      if (danhLai) {
        await cho(bc.nhun(.84, 90)); if (!song()) return;
        TG.keu(bu.id, { uu: 1 }); SAN.cam.rung(.09); SAN.hieu.bui(bc.noi('chan'), 7); bc.loe(.3, 180);
        await cho(bc.nhun(1.12, 130, 'back')); if (!song()) return;
        await cho(wait(150)); if (!song()) return;
        bc.ve(140);
      } else {
        const nang = ['dat', 'sat', 'nuoc', 'bang'].includes(bu.el);
        if (nang) { await cho(bc.nhun(.74, 150)); if (!song()) return; TG.keu(bu.id, { uu: 1 }); SAN.cam.rung(.14); SAN.hieu.bui(bc.noi('chan'), 11); SAN.hieu.no(bc.noi('tam'), kieu, { n: 14, luc: 1.1, len: 1.3 }); bc.loe(.35, 240); await cho(bc.nhun(1.18, 170, 'back')); if (!song()) return; await cho(bc.dong({ dau: { r: [-14, 0, 0] }, tayT: { r: [0, 0, 26] }, tayP: { r: [0, 0, -26] } }, 220, 'back')); }
        else { await cho(bc.nhay(.48, 360)); if (!song()) return; TG.keu(bu.id, { uu: 1 }); SAN.cam.rung(.11); SAN.hieu.bui(bc.noi('chan'), 9); SAN.hieu.no(bc.noi('tam'), kieu, { n: 14, luc: 1.1, len: 1.3 }); bc.loe(.35, 240); await cho(bc.dong({ dau: { r: [-12, 0, 0] }, tayT: { r: [0, 0, 24] }, tayP: { r: [0, 0, -24] }, duoi: { r: [14, 0, 0] } }, 200, 'back')); }
        if (!song()) return; await cho(wait(420)); if (!song()) return;
        await cho(bc.ve(220, 'io'));
      }
      if (!song()) return;
      const msVe = danhLai ? 240 : 440;
      const pAn = cho(tw(danhLai ? 150 : 240, k => { if (this.trumTen && song()) this.trumTen.k = 1 - k; }));
      const pSang = cho(tw(msVe, k => { if (!song()) return; SAN.dimDen(mucToi * (1 - k)); if (SAN.canh && SAN.canh.toi) SAN.canh.toi(.45 * (1 - k)); }));
      await cho(SAN.cam.ve(msVe, 'io')); await pAn; await pSang;
    } finally {
      this.trumTen = null; this._boTrum = null;
      if (SAN.mo_ && !SAN.dong_) { SAN.dimDen(0); if (SAN.canh && SAN.canh.toi) SAN.canh.toi(0); if (bo || this.dead) { bc.ve(1); bc.di({ x: bc.nha.x, z: bc.nha.z, y: 0, yaw: bc.nha.yaw }, 1); bc.loe(0, 1); SAN.cam.ve(1); } }
      H3.ban = 1;
    }
  }
  veTrumTen() {
    const t = this.trumTen, k = clamp(t.k, 0, 1), w = Math.min(W - 40, Math.max(210, tw_(t.ten, 24, 'd') + 92)), y = H - 70;
    G.save(); G.globalAlpha = k; G.translate(W / 2, y + 20); G.scale(.9 + .1 * k, k || .01);
    rr(-w / 2, -21, w, 42, 14, 'rgba(18,14,22,.88)', GOLD, 3); ico(G, hinhBT('trum'), -w / 2 + 10, -13, 26); ico(G, t.el, -w / 2 + 40, -12, 24);
    tx(t.ten, 24, 0, 24, '#ffe9a3', { f: 'd', al: 'center', out: INK, max: w - 82 }); G.restore();
    G.save(); G.globalAlpha = k; tx('Chạm để bỏ qua', W / 2, H - 16, chuMin(12), 'rgba(248,236,210,.82)', { al: 'center', f: 'b', out: INK, ow: 3 }); G.restore();
  }
  async baoBo() { await this.dienTrum(); if (this.dead || !(this instanceof Fight3)) return; await super.baoBo(); if (this.dead || !(this instanceof Fight3)) return; for (const u of this.b.units) { const c = SAN.con(u); if (c) SAN.bien.dauVang(c, BTRO.dau(u)); } if (!S.tut.x3) { S.tut.x3 = 1; commit(); toast('Kéo để xoay sân, chụm hai ngón để phóng'); } }
  async play(evs) {
    if (this.dead) return; if (evs.length) await SAN.dien(evs); if (!(this instanceof Fight3)) { khop2D(this); this.actU = this.b.cur || this.actU; this.qv = this.b.hang(); return; } if (this.dead) return; this.bao(1); this.chup();
  }
  // việc của lớp chữ giữa lúc sân diễn: sang lượt, kéo/đẩy lượt, quà, bảo vật. Để đúng phần đó của game làm
  async ngoaiSan(e) {
    if (e.t === 'turn') { this.actU = e.u; this.doiLuot(e.hang || this.b.hang(), 'turn', e.u); this.chup(); return; }
    if (e.t === 'delay' || e.t === 'keo') { this.doiLuot(e.hang || this.b.hang(), e.t, e.v); this.chup(); H3.ban = 1; return; }
    await super.play([e]); this.chup();
  }
  async htAnim(e) {
    this.htk = e.k; this.lan = 0; this.multi = !e.v;
    if (typeof dienHanhTrang === 'function' && SAN.mo_ && !SAN.dong_) {
      const da = await dienHanhTrang(e, this);
      shk = 0;
      if (da || this.dead || !(this instanceof Fight3)) return;
    }
    const lon = !!BAU[e.k], s = SAN; if (lon) s.toi(.42, 180); await super.htAnim(e); shk = 0; if (this.dead || !(this instanceof Fight3)) return; const s0 = e.side != null ? e.side : 0, l = e.v ? [e.v] : lon ? this.b.live(BAU[e.k].to === 'E' ? 1 - s0 : s0) : []; for (const u of l) { const c = s.con(u); if (c) s.hieu.no(c.noi('tam'), 'la', { n: e.v ? 9 : 6, luc: .8, len: 1.4 }); } if (lon) { s.cam.rung(.1); s.toi(0, 520); }
  }
  async sangDot2(b2, gains = new Map()) {
    if (this.dead) return;
    if (!(this instanceof Fight3) || !SAN.mo_ || SAN.dong_) return super.sangDot2(b2, gains);
    this.b = b2; this.ht = this.tran.ht; this.bn = b2.bau ? b2.bau.n : 0;
    this.sel = -1; this.soi = -1; this.qs = -1; this.tuiMo = false; this.actU = null; this.tdAnim = null; this.tdPos = null;
    TG.sanTran(b2.units);
    this.v = new Map(b2.units.map(u => { const dead0 = u.hp <= 0; return [u, { dx: 0, dy: dead0 ? 8 : 0, sc: dead0 ? .88 : 1, rot: dead0 ? (u.side ? .14 : -.14) : 0, flash: 0, hp: u.hp, ghost: u.hp, sh: u.shield, no: u.no, fx: Object.assign({}, u.fx), dang: u.dang || 1, dau: Object.assign({}, u.dau), bay: u.bay ? Object.assign({}, u.bay) : null, dk: dead0 ? .72 : 0, a: 1, shk: 0 }]; }));
    // bảo đảm lưới quái đợt 2 đã sẵn sàng (thường đã tải sẵn từ lúc vào trận)
    const cat = b2.units.filter(u => u.side && !daNan(u));
    if (cat.length && typeof CAT !== 'undefined' && CAT.chuan) await CAT.chuan(cat);
    for (const u of b2.units) if (u.side && daNan(u)) hinhLuoi(khoaDang(u));
    if (this.dead || !(this instanceof Fight3)) return;
    const banP = this.banner('Đợt 2!', '', 560, 1);
    H3.ban = 1;
    await SAN.sangDot2(b2.units, gains);
    if (this.dead || !(this instanceof Fight3)) return;
    for (const u of b2.units) if (!u.side) { const c = SAN.con(u); if (c) SAN.bien.dauVang(c, BTRO.dau(u)); }
    this.qv = b2.hang();
    this.chup();
    H3.ban = 1;
    await banP;
  }
  finish() {
    const go0 = go; let kq = null; go = x => { kq = x; }; try { super.finish(); } finally { go = go0; } if (!kq) return; this.het3 = 1; this.nk.mo = false; this.tuiMo = false; this.sel = this.soi = this.qs = -1; tw(260, k => { this.e3 = 1 - k; });
    const di = this.di3 = () => { if (kq) { const k = kq; kq = null; go(k); } }; const ketWin = (this.b.over === 1 && this.mySide === 0) || (this.b.over === 2 && this.mySide === 1); Promise.race([SAN.ket(ketWin).catch(e => console.error(e)), wait(2400)]).then(di); return wait(3200).then(di);
  }
  // dòng tin ngắn: lúc đang diễn chỉ nói con nào làm gì, diễn xong mới thêm kết quả
  bao(het) { super.bao(); if (!het) { const L = this.b.log; let i = L.length - 1; while (i > 0 && L[i].t !== 'kn' && L[i].t !== 'luot') i--; if (L[i] && (L[i].t === 'kn' || L[i].t === 'luot')) { this.tin = L[i].s; this.tinH = LOIH.tin(this.b, 0); } } }
  // chép lại những gì bảng dưới đang hiện, để sân diễn tới đâu chữ theo tới đó
  chup() {
    const b = this.b, u = this.actU; this.xn++; const qv = this.qv && this.qv.length && !b.over ? this.qv : b.hang(); this.x = { u, luot: b.luotSo, qv }; if (u) Object.assign(this.x, { no: u.no, can: b.canNo(u), cd: u.cd.slice(), vi: u.kn.map((k, i) => b.vi(u, i)), nghen: u.fx.nghen, khac: u.kn.map(k => this.khac(u, k)), dang: u.dang, suat: u.kn.map((k, i) => u.suat && u.suat[i] ? Object.assign({}, u.suat[i]) : null), dau: u.kn.map(k => { const d = knEff(k, u.dang), l = d && (d.tich || d.xa); return l ? u.dau[l[0]] || 0 : null; }), dk: u.kn.map((k, i) => !b.over && !b.vi(u, i) && b.duDK(u, i)) });
  }
  // ---- chỗ đứng trên màn hình ----
  geo() { const g = {}, K = this.khungKy(); g.kh = K.z; g.ky = K.y; g.ty = g.ky - 10; g.top = 40; g.cx = W / 2; g.cy = g.top + (g.ty - g.top) / 2; g.uw = clamp(W * .125, 98, 126); g.uh = g.uw * 1.08; g.pos = (s, i) => this.choThe(s, i, g); return g; }
  pos(u) { const g = this.geo(), c = SAN.con(u); if (!c) return [g.cx, g.cy, g]; const p = SAN.chieu(c.noi('tam')); return [p.x / U - OX, p.y / U - OY, g]; }
  // tấm báo đầu trận: xếp theo chỗ đứng của từng con, dạt ra cho khỏi đè nhau
  choThe(s, i, g) {
    const T = this.the; if (!T) { const u = this.b.units.find(v => v.side === s && v.i === i), p = u ? this.pos(u) : [g.cx, g.cy]; return [p[0] - g.uw / 2, p[1] - g.uh / 2]; } if (!T.cho) { const w = g.uw + 15, l = T.ds.map(o => { const p = this.pos(o.u); return { u: o.u, x: p[0], y: p[1] }; }).sort((a, b) => a.x - b.x); for (let n = 0; n < 12; n++) for (let j = 1; j < l.length; j++) { const h = w - (l[j].x - l[j - 1].x); if (h > 0) { l[j].x += h / 2; l[j - 1].x -= h / 2; } } const d = Math.max(0, 8 + g.uw / 2 - l[0].x) - Math.max(0, l[l.length - 1].x + g.uw / 2 + 8 - W); T.cho = new Map(l.map(o => [o.u, [o.x + d - g.uw / 2, clamp(o.y - g.uh * .5, g.top + 4, g.ty - g.uh - 2)]])); }
    const u = T.ds.map(o => o.u).find(v => v.side === s && v.i === i); return T.cho.get(u) || [0, 0];
  }
  oDau(u) { const c = SAN.con(u), p = c && SAN.bien.tim(c), z = 16; if (!p) { const [x, y] = this.pos(u); return [x - z / 2, y - 40, z, z]; } const f = SAN.bien.f, x = p.X + (p.K.W / 2 - 5.5) * f, y = p.Y + (p.K.yC - 3.5 - p.K.dinh) * f; return [x / U - OX - z / 2, y / U - OY - z / 2, z, z]; }
  // ---- chạm ----
  chamSan(x, y) { if (this.het3) return this.di3 && this.di3(); if (this.dead) return; const u = SAN.cham(...pxNgang(x, y)); if (u) this.tapUnit(u); H3.ban = 1; }
  // vòng sáng dưới chân và ước lượng sát thương (không còn đẩy lệch máy quay khi chọn kỹ năng)
  theo3() {
    const b = this.b, mine = this.mine, ky = [mine ? b.luotSo + '.' + this.xn : -1, this.sel, this.qs].join(); if (ky === H3.kyX) return; H3.kyX = ky; const k = mine && this.sel >= 0 ? b.cur.kn[this.sel] : null, ok = k && !b.vi(b.cur, this.sel), q = mine && this.qs >= 0 ? b.qua[this.qs] : null, tg = ok ? b.targets(b.cur, k) : q ? b.anAi(this.qs, this.mySide) : null;
    SAN.chon(tg, tg && tg[0] && tg[0].side !== this.mySide ? 'dich' : 'ban'); SAN.uoc(ok && knEff(k, b.cur.dang).suc ? tg.map(v => this.uoc3(v, k)) : null); SAN.lechNgang(0);
  }
  uoc3(v, k) { const o = LOI.uoc(this.b, v, k); return { u: v, t: o.s, s: '', c: o.ne ? '#c3ced2' : o.kill ? '#ffc93c' : o.m > 1 ? '#ff9a6b' : o.m < 1 ? '#aab8bd' : '#f6e8c8' }; }
  // ---- nhịp ---- game.js gọi mỗi khung hình thay cho vòng của nó
  nhip3d(t) {
    const N = H3, d = t - N.cu; N.cu = t; if (!(d > 0) || d > 1000) { N.tich = N.le = 0; last = lastDraw = t; if (d > 1000) N.nong = 300; return; } if (d < 40) { N.ds.push(d); if (N.ds.length > 40) { N.ds.sort((a, b) => a - b); N.lam = N.ds[20]; N.ds = []; } }
    // màn 120 Hz thì vẽ cách nhịp, 60 hình một giây là đủ. Đứng chờ hay có bảng mở vẫn giữ 30 hình để cảnh phía sau sống
    N.tich += d; N.le++; const co = SAN.mo_ && !DOC, dien = co && SAN.ban, can = trans || N.nong > 0 || P || this.hien || this.ban || this.the || this.trumTen; if (N.le < Math.max(1, Math.round((dien || can ? 16.6 : 33) / N.lam))) return; const dt = N.tich, b = Math.min(dt, 50); N.tich = N.le = 0; last = lastDraw = t;
    try { if (this.phaiVe(b)) { N.ve++; N.ct = 0; const cu = drawToast; drawToast = toast3; try { step(b); } finally { drawToast = cu; } } else { now += b; this.t += b; stepAnims(b); if (toastS && (toastS.t += b) > 2400) toastS = null; if ((N.ct += b) >= 33) { N.ct = 0; this.veRiengConDi(); } } } catch (e) { fail(e); }
    if (scr !== this) return dongSan(); if (!(this instanceof Fight3)) return; // vừa sang màn khác, hoặc vừa rơi về 2D
    // canh chừng như bản 2D: không chờ ai, không có gì chạy mà trận chưa xong thì là đứng
    if (this.dead || this.input || this.pvpWait || anims.length || modals.length || trans) this.im3 = 0; else if ((this.im3 += b) > (SAN.dangDien ? 12000 : 6000)) { this.im3 = -1e9; vuong(new Error('dung tran 3d')); }
    if (!co) return; if (N.sz !== SZ) datCo3D(); SAN.ghiKhung(dt, dien && !trans && !modals.length); try { this.theo3(); SAN.buoc(b); SAN.ve(); N.hong = 0; } catch (e) { console.error(e); if (++N.hong > 3) mat3D('3D gặp lỗi, trận này đánh tiếp bằng 2D'); }
  }
  phaiVe(dt) {
    const N = H3, h = this.hien, n = this.ban, ch = P && P.z && P.z.id !== 'san'; let ve = trans || BONG || chopS || N.ban || N.nong > 0 || parts.length || floats.length || shk > .2; if (this.tdAnim) { if (this.t - this.tdAnim.t0 >= this.tdAnim.dur) this.tdAnim = null; ve = 1; } if (toastS && (toastS.t < 180 || toastS.t > 2180)) ve = 1; if (N.nong > 0) N.nong -= dt; if (trans) N.nong = Math.max(N.nong, 60); N.ban = 0; if (DOC || modals.length) { if ((N.mt += dt) > 33) { N.mt = 0; ve = 1; } }
    const ky = [this.sel, this.soi, this.qs, this.tuiMo, this.mine ? 1 : 0, this.pvpWait ? 1 : 0, Math.ceil(this.pvpSec || 0), this.auto, S.opt.spd, this.bn, this.t - (this.bnT || -9e9) < 300, this.xn, this.tin, this.nk.mo, this.nk.ct, this.dauM, this.e3, this.dead, SAN.cam && SAN.cam.daChinh, SAN.nac, SAN.haMuc, modals.length, toastS ? toastS.s : '', h ? [h.e, h.a, h.x, h.y, h.z] : '', n ? n.k : '', this.the ? this.the.t : '', this.trumTen ? this.trumTen.k : '', this.mc ? this.mc.y : '', this.nk.mo ? this.nk.sc.y + '.' + this.b.log.length : '', SZ, ch ? pressed + P.moved : ''].join('|'); if (ky !== N.ky) { N.ky = ky; N.nong = Math.max(N.nong, 40); ve = 1; } return !!ve;
  }

  // vẽ lại riêng ô con đang tới lượt (và ô chiêu cuối khi đủ nộ) 30 lần/giây, không vẽ lại cả lớp chữ và không đụng tới các ô khác hay hộp thoại
  veRiengConDi() {
    const b = this.b, X0 = this.x, u = X0 && X0.u;
    if (!u || calm() || DOC || trans || modals.length || this.tuiMo || this.nk.mo || this.ban || this.the || this.trumTen || (b.over && !SAN.dangDien)) return;
    const e = 1 - this.e3; if (e >= .98) return;
    const K = this.khungKy(), dy = e * (K.z + 50), rx = 8, ry = K.y - 2, rw = K.aw + 6, rh = K.z + 8;
    G.save();
    datGoc3();
    G.globalAlpha = 1;
    G.translate(0, dy);
    G.beginPath(); G.rect(rx, ry, rw, rh); G.clip();
    G.clearRect(rx, ry, rw, rh);
    this.veConDi(K, u, u.side === this.mySide, 1);
    G.restore();
    // khi chiêu cuối đủ nộ, chỉ vẽ lại riêng ô số 4 trong đúng khung hào quang của nó
    const k3 = u.kn && u.kn[3], kh3 = KN_MO[3] > u.lv;
    if (k3 && !kh3 && X0.can > 0 && X0.no >= X0.can && !X0.vi[3] && this.soi < 0) {
      const own = u.side === this.mySide, mine = this.mine, kw = K.w || K.z, ix3 = K.ix(3), on3 = mine && this.sel === 3, iy3 = K.y - (on3 ? 5 : 0);
      const padX = Math.min(8.5, Math.max(5.5, K.gp - .2)), padTop = on3 ? 8.5 : 19;
      const ml = Math.min(K.gp - .2, padX + .8), mt = on3 ? 8.5 : padTop + 1;
      const ux = ix3 - ml, uy = Math.max(0, iy3 - mt), uw = kw + ml + 12, uh = K.z + mt + 11.5;
      G.save();
      datGoc3();
      G.globalAlpha = 1;
      G.translate(0, dy);
      G.beginPath(); G.rect(ux, uy, uw, uh); G.clip();
      G.clearRect(ux, uy, uw, uh);
      rr(K.x0 - 8, K.y - 6, K.dockW + 16, K.z + 12, 16, 'rgba(10,26,34,.58)', 'rgba(248,236,210,.24)', 1.5);
      if (mine && this.sel === 2) glowBox(K.ix(2), K.y - 5, kw, K.z, GOLD, 1);
      if (!own) G.globalAlpha = .86;
      theIcon(ix3, iy3, K.z, k3, u.el, 3, { w: kw, gp: K.gp, sel: on3, soi: false, cho: X0.vi[3], so: 0, khoa: 0, no: X0.no, noMax: X0.can, mui: own ? X0.khac[3] : 0, nghen: false, dang: X0.dang, suat: X0.suat[3], dau: X0.dau[3], dk: own && X0.dk[3] });
      G.restore();
    }
  }
  // ---- vẽ lớp chữ ---- trong suốt, sân 3D nằm dưới
  draw(dt) {
    G.setTransform(1, 0, 0, 1, 0, 0); G.globalAlpha = 1; G.clearRect(0, 0, CV.width, CV.height); datGoc3(); this.t += dt; if (shk > .2) { SAN.cam.rung(shk * .016); shk = 0; }
    const g = this.geo(), b = this.b, mine = this.mine, sel = this.sel >= 0 && mine ? b.cur.kn[this.sel] : null, duoc = sel && !b.vi(b.cur, this.sel), e = 1 - this.e3;
    // nền sân: chạm vào thú, kéo để xoay. Kéo ngón đi xa thì không tính là chạm
    zone('san', -OX, -OY, W + 2 * OX + 99, H + 2 * OY + 99, (x, y) => CU.laCham() && this.chamSan(x, y), { snd: 0, drag: (k, x, y) => { if (k === 'end' && CU.laCham()) this.chamSan(x, y); } });
    if (chopS) veChop(dt, -OX - 1, -OY - 1, (ROT ? PH : PW) / U + 2, (ROT ? PW : PH) / U + 2); if (this.the) this.veThe(g); if (e < .98 && !this.trumTen) { G.save(); G.translate(e * 90, 0); this.drawGiua(Object.assign({}, g, { cx: W - 34 }), mine); G.restore(); this.drawTop(g, -60 * e); this.veThanhLuot(g, (this.x && this.x.qv) || this.qv || [], -90 * e, () => { toast('Thanh hành động (từ trên xuống dưới). ' + TOC_CAU); H3.ban = 1; }); G.save(); G.translate(0, e * (g.kh + 50)); if (this.tuiMo && !b.over) { const h = clamp(H * .23, 84, 112); this.drawTui(Object.assign({}, g, { kh: h, ky: H - h - 8, ty: H - h - 33 }), mine); } else this.drawSkills(g, mine, sel); G.restore(); }
    const xoay = SAN.cam.daChinh && !this.het3; if (xoay) nutGoc(W - 104, g.top + 8, 32); this.vatChu(g, xoay);
    if (this.hien) this.veHien();
    if (duoc && !this.can1(this.sel) && this.soi < 0 && !this.tuiMo && !this.nk.mo) this.veNutDung(g, this.sel, sel);
    if (this.soi >= 0 && this.x && this.x.u && !this.tuiMo && !this.nk.mo) this.veMoGiu(g, this.x.u, this.soi);
    if (this.ban) this.veBan(g); if (this.trumTen) { this.veTrumTen(); zone('tskip', -OX, -OY, W + 2 * OX + 99, H + 2 * OY + 99, null, { snd: 0, cham: () => this._boTrum && this._boTrum() }); } if (this.nk.mo) this.drawLog(); { const m = modals[modals.length - 1]; if (m) phuVien(`rgba(8,18,24,${.66 * clamp(m.k == null ? 1 : m.k, 0, 1)})`); }
  }
  // báo cho lớp biển tên biết nút nào đang chiếm chỗ trên sân (px)
  vatChu(g, xoay) { const l = [], o = (x, y, w, h) => { const [a, b] = pxNgang(x, y); l.push([a, b, a + w * U, b + h * U]); }; if (this.b.bau) o(W - 62, g.top, 62 + OX, 62); if (this.ht.qua.some(Boolean)) o(W - 62, g.top + 84, 62 + OX, 62); if (xoay) o(W - 110, g.top, 46, 46); const tdR = this.khungLuot(g, (this.x && this.x.qv) || this.qv || []); if (tdR) o(-OX, tdR.y - 4, tdR.x + tdR.w + OX + 8, tdR.h + 8); SAN.vatChu = l; }
  // quà, bảo vật, sức vùng: khi diễn 3D thì hiện băng tên gọn ở trên cao để nhường trọn sân khấu cho đạo cụ 3D
  veHien() {
    const n = this.hien, e = clamp(n.e, 0, 1.15);
    G.save(); G.globalAlpha = clamp(n.a, 0, 1);
    if (n.tren3d) {
      const lon = !!BAU[n.k], ic = lon ? 34 : 30, zT = lon ? 18 : 16.5;
      const w = clamp(tw_(n.ten, zT, 'd') + ic + 38, 160, W - 40), h = ic + 12;
      G.translate(n.x, n.y); G.scale(.86 + .14 * e, Math.max(.01, e));
      glowBox(-w / 2, -h / 2, w, h, lon ? '#ffd84a' : '#ffe99c', .85);
      rr(-w / 2, -h / 2, w, h, h / 2, lon ? 'rgba(42,18,16,.92)' : 'rgba(14,32,38,.9)', lon ? GOLD : '#ffe28a', lon ? 3 : 2.5);
      rr(-w / 2 + 6, -ic / 2, ic, ic, ic * .35, '#fff6dd', INK, 2);
      ico(G, n.k, -w / 2 + 6 + ic * .1, -ic * .4, ic * .8);
      tx(n.ten, -w / 2 + ic + 18, .5, zT, '#ffe9a3', { f: 'd', out: INK, ow: 4.5, max: w - ic - 28 });
      G.restore();
      return;
    }
    const z = n.z * n.e;
    glowBox(n.x - z / 2, n.y - z / 2, z, z, '#ffe58a', .9); rr(n.x - z / 2, n.y - z / 2, z, z, z * .26, '#fff6dd', INK, 3.5); ico(G, n.k, n.x - z * .41, n.y - z * .41, z * .82); if (n.z > 60) tx(n.ten, n.x, n.y + z / 2 + 15, 19, '#ffe9a3', { f: 'd', al: 'center', out: INK, ow: 6, max: W - 40 }); G.restore();
  }
  veBan(g) { G.save(); G.translate(W / 2, g.cy); this.veBang(W + 2 * OX + 120, 'rgba(18,16,24,.86)'); G.restore(); if (this.ban && this.ban.bo) zone('ban', -OX, -OY, W + 2 * OX, H + 2 * OY, () => { this.ban && this.ban.bo && this.ban.bo(); H3.ban = 1; }, { snd: 0 }); }
  // việc của các nút trên cùng: mượn đúng hàm của bản 2D (vẽ thử một lần vào chỗ không ai thấy rồi nhặt vùng chạm ra)
  nut2D(id) { if (!this.fn3) { const z0 = zones; zones = []; G.save(); G.beginPath(); G.rect(0, 0, 0, 0); G.clip(); try { super.drawTop(this.geo()); } finally { G.restore(); this.fn3 = {}; for (const z of zones) this.fn3[z.id] = z.fn; zones = z0; } } return this.fn3[id]; }
  drawTop(g, dy = 0) {
    const b = this.b, X0 = this.x, n = X0.luot, hot = n >= HOT, hep = W < 850, vao = id => () => { const f = this.nut2D(id); if (f) f(); H3.ban = 1; }; this.nut2D('bq'); G.save(); G.translate(0, dy); G.fillStyle = grad(G, -OY, 38, ['rgba(12,30,38,.82)', 'rgba(12,30,38,.56)', 'rgba(12,30,38,0)']); G.fillRect(-OX - 1, -OY - 1, (ROT ? PH : PW) / U + 2, 39 + OY);
    ibtn('bq', 9, 3, 28, 'banhrang', vao('bq')); const w1 = hep ? 116 : 142; tx(this.st.ten, 49, 11, 14, '#fff', { max: w1, out: INK, ow: 3.5 }); const hd = this.tran.tongDot === 2, vw = bh(LOIH.dong(this.tran, n), 49, 27.5, 12.5, hot ? '#ffc07a' : this.luat ? '#ffe9a3' : '#dcebec', { max: hd ? w1 - 24 : w1, out: INK, ow: 3.5 }); if (this.luat) zone('lt', 44, -4, w1 + 6, 44, vao('lt')); if (hd) { const dx = 49 + Math.min(vw, w1 - 24) + 9, td = 'Đợt ' + this.tran.dot + ' trên ' + this.tran.tongDot, cd = 'Đội mình thắng cả hai đợt mới qua ải'; for (let k = 0; k < 2; k++) { G.beginPath(); G.arc(dx + k * 11, 27.5, 3.5, 0, 7); G.fillStyle = k + 1 === this.tran.dot ? GOLD : 'rgba(255,255,255,.32)'; G.fill(); G.lineWidth = 1.5; G.strokeStyle = INK; G.stroke(); } zone('dot', dx - 8, 14, 28, 26, () => { toast(td + ': ' + cd); H3.ban = 1; }, { ten: td, cau: cd }); }
    const td = tocNay();
    this.xTd = nutTran([{ id: 'nk', k: 'nk', ten: 'Nhật ký', on: this.nk.mo, fn: vao('nk') }, { id: 'ba', k: 'tu', ten: 'Tự đánh', on: this.auto, fn: vao('ba') }, { id: 'bs', k: td[2], ten: td[1], on: td[0] !== 1, fn: vao('bs') }], W - 8, 4, 30, W - w1 - 63) - 5;
    if (this.tran.pvp) this.veThanhPvp();
    G.restore();
  }
  // mức hình: chạm là đổi, đang bị máy hạ nét thì chạm để lên lại. Nhớ cho các trận sau
  doiMuc() { const ha = SAN.chat !== 'nhe' && SAN.nac > 0; SAN.datChat(ha || SAN.chat === 'nhe' ? 'dep' : 'nhe'); H3.muc = SAN.haMuc || 0; S.opt.c3 = SAN.chat; commit(); H3.ban = 1; }
  drawSkills(g, mine, sel) {
    const b = this.b, X0 = this.x, u = X0.u, K = this.khungKy(), vi0 = sel && b.vi(b.cur, this.sel), tx0 = u && (!b.over || SAN.dangDien) ? 10 + K.aw + 10 : 10, maxTin = Math.max(80, K.x0 - 18 - tx0);
    veTin(LOIH.nhac(b, { mine, i: sel ? this.sel : -1, tin: this.tinH, moi: this.used < 1 && !S.tut.kn, auto: this.auto }), this, H - 34, !!vi0, tx0, maxTin);
    if (!u || b.over && !SAN.dangDien) return; const own = u.side === this.mySide;
    this.veConDi(K, u, own);
    rr(K.x0 - 8, K.y - 6, K.dockW + 16, K.z + 12, 16, 'rgba(10,26,34,.58)', 'rgba(248,236,210,.24)', 1.5);
    zone('kbar', K.x0 - 12, K.y - 10, K.dockW + 24, K.z + 24, null, { snd: 0 });
    if (!own) G.globalAlpha = .86;
    u.kn.forEach((k, i) => {
      const kw = K.w || K.z, ix = K.ix(i), on = mine && this.sel === i, soi = this.soi === i, kh = KN_MO[i] > u.lv;
      theIcon(ix, K.y - (on || soi ? 5 : 0), K.z, k, u.el, i, { w: kw, gp: K.gp, sel: on, soi, cho: X0.vi[i], so: !kh && i < 3 ? X0.cd[i] : 0, khoa: kh ? KN_MO[i] : 0, no: X0.no, noMax: i === 3 ? X0.can : 0, mui: own && !kh ? X0.khac[i] : 0, nghen: X0.nghen && (i === 1 || i === 2) && !kh && !X0.cd[i], dang: X0.dang, suat: kh ? null : X0.suat[i], dau: X0.dau[i], dk: own && X0.dk[i] });
      zone('k' + i, ix - K.gp / 2, K.y - 6, kw + K.gp, K.z + 16, () => this.pick(i), {
        snd: 0, giuMs: 240,
        giu: () => { this.soi = i; sfx('tap', { v: .35 }); say(LOI.doc(u.kn[i], u, i)); H3.ban = 1; },
        giuKeo: (mx, my) => { const cu = this.soi; this.keoSoi(g, u, mx, my); if (this.soi !== cu) H3.ban = 1; },
        tha: () => { this.soi = -1; H3.ban = 1; },
      });
    });
    G.globalAlpha = 1;
    if (mine && !b.coO(u) && !this.nk.mo) this.nutNghi(K);
  }
  drawLog() { G.fillStyle = 'rgba(8,20,26,.35)'; G.fillRect(-OX - 1, -OY - 1, OX + 1, H + 2 * OY + 60); G.fillStyle = '#101e26'; G.fillRect(W, -OY - 6, OX + 60, H + 2 * OY + 70); super.drawLog(); }
  // chỗ đặt thông báo ngắn [trái, phải, đáy]: né nhật ký đang mở
  choTin() { const y = this.geo().ty + 6; return [0, this.nk.mo ? W - (this.nk.rong || 0) : W, y]; }
}
function toast3(dt) {
  if (!toastS) return; const t = toastS.t += dt; if (t > 2400) { toastS = null; return; } const k = calm() ? 1 : Math.min(1, t / 160) * Math.min(1, (2400 - t) / 200), [a, b, day] = scr.choTin && !modals.length ? scr.choTin() : [0, W, 0], ls = lines(toastS.s, Math.min(b - a - 46, 460), 14, 'x'), w = Math.max(...ls.map(l => tw_(l, 14))) + 30, h = ls.length * 18 + 13, x = (a + b - w) / 2, y = day ? day - h + (1 - k) * 10 : 48 - (1 - k) * 12;
  G.globalAlpha = clamp(k, 0, 1); rr(x, y, w, h, 13, INK, GOLD, 2.5); ls.forEach((l, i) => tx(l, (a + b) / 2, y + 6.5 + 18 * (i + .5), 14, PAPER, { al: 'center' })); G.globalAlpha = 1;
}
