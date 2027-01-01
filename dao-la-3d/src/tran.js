// ===== Trận thử 3 đấu 3: luồng lượt đánh, bảng điều khiển, nhật ký, màn kết quả =====
const DOI_TA = ['cualo', 'mang', 'nghe'], DOI_DICH = ['coc', 'heo', 'nieu'], CAP_THU = 10, DICH_MANH = 1.08, DICH_MAU = .82; // hai số này chỉnh cho người mới chơi thắng cỡ sáu trên mười, máy tự đánh giỏi thì gần chín
const TEN_SAN = 'Sân Gốc Đa';
const doiThu = () => { const mk = id => ({ id, lv: CAP_THU, evo: 0, gears: [] }); return [DOI_TA.map(mk), DOI_DICH.map(id => Object.assign(mk(id), { manh: DICH_MANH, hpm: DICH_MAU }))]; };
// thông báo kiểu mách nước: bấm sang việc khác là tắt. Chuyện quan trọng (nắng gắt, máy tự hạ nét) thì đứng đủ giờ
const meo = s => { toast(s); toastS.meo = 1; };
const khoMinh = k => 'aAs'.includes(KN[k].to); // kỹ năng cho phe mình
let BT = null; // trận đang diễn ra, hoặc đang đứng chờ ở màn đầu
function dungTran() { const b = BT; BT = null; if (b) b.dung(); }
// dựng một trận mới và cho thú ra sân, chưa đánh
function taoTran() { dungTran(); sanGoi('nghi'); BT = new Tran3(); BT.ra = Promise.resolve(sanGoi('vao', BT.b.units)); BT.ra.catch(vuong); return BT; }
// vẽ nháp sáu lượt vào một canvas bỏ đi để tranh và biểu tượng nằm sẵn trong bộ nhớ đệm, vào trận khỏi khựng
async function hamNong(bt) {
  await wait(500); for (const u of bt.b.units) { if (BT !== bt || bt.chayRoi) return; const cu = [G, zones, scrollers, KV.fo, KV.fs, bt.actU, bt.x, bt.e]; try { G = mkCanvas(8, 8).getContext('2d'); zones = []; bt.actU = u; bt.e = 1; bt.chup(); bt.draw(); } finally { [G, zones, scrollers, KV.fo, KV.fs, bt.actU, bt.x, bt.e] = cu; } await wait(70); }
}
function vaoTran3() { if (!BT || BT.dead || BT.chayRoi) taoTran(); modals = []; scr = BT; datChe(); BT.run(); khungBan(); }
function danhLai(chat) { if (chat) datMuc(chat); taoTran(); vaoTran3(); }

// ---- sổ các trận trong lần mở trang này ---- chỉ nằm trong bộ nhớ, để so xem đánh liền mấy trận máy nóng lên có tụt khung hình không
// một trận: { n: số thứ tự, tk: số đo theo mức, tb, thap, giat, giay: gộp cả trận, ha: game tự hạ nét mấy lần, nac: nấc nét lúc vào trận, bo: bỏ dở, win, vong }
const SO_TRAN = [], BO_DO = 15; // bỏ dở mà đo được chừng này giây thì vẫn tính
function gopDo(tk) { const l = CHAT.map(c => tk[c[0]]).filter(p => p && p.giay > 0 && p.tb > 0), giay = l.reduce((a, p) => a + p.giay, 0); return giay ? { giay, tb: l.reduce((a, p) => a + p.tb * p.giay, 0) / giay, thap: Math.min(...l.map(p => p.thap)), giat: l.reduce((a, p) => a + (p.giat || 0), 0) } : { giay: 0, tb: 0, thap: 0, giat: 0 }; }

class Tran3 {
  constructor() {
    this.name = 'battle'; this.xoayDuoc = 1; this.b = new Battle(doiThu(), Math.random); this.auto = !!S.opt.auto; this.dead = false; this.input = null; this.used = 0; this.actU = null; this.sel = -1; this.im = 0; this.dien = 0; this.tin = ''; this.x = null; this.e = 0; this.mc = { y: 0 }; this.me = 1;
    this.nk = { mo: false, day: 1, ct: S.opt.ct !== 0, at: 0, sc: { y: 0 }, e: 0 }; this.chup();
  }
  dung() { this.ghiSo(1); this.dead = true; TS = 1; const r = this.input; this.input = null; if (r) r(); sanGoi('chon', null); sanGoi('uoc', null); }
  // ghi trận này vào sổ đúng một lần. bo: đang dở thì bị dừng
  ghiSo(bo) { if (!this.chayRoi || this.soGhi) return; const tk = sanGoi('tongKet') || {}; for (const k in tk) tk[k].thap = Math.min(tk[k].thap, tk[k].tb); /* giây lẻ không vào số thấp nhất nên nó có thể nhỉnh hơn trung bình */ const g = gopDo(tk); if (bo && g.giay < BO_DO) return; this.soGhi = Object.assign(g, { n: SO_TRAN.length + 1, tk, ha: (sanCo('haMuc') || 0) - this.ha0, nac: this.nac0, bo: !!bo && !this.het, win: this.b.over === 1, vong: this.b.round }); SO_TRAN.push(this.soGhi); }
  async run() { this.chayRoi = 1; sanGoi('xoaDo'); this.ha0 = sanCo('haMuc') || 0; this.nac0 = sanCo('nac') || 0; twH(320, k => { this.e = k; }); try { await this.chay(); } catch (e) { if (!this.dead) vuong(e); } }
  async xem(p) { this.dien++; try { await p; } finally { this.dien--; this.im = 0; } }
  async chay() {
    TS = S.opt.spd; const b = this.b; await this.xem(this.ra); if (this.dead) return;
    for (;;) {
      const u = b.next(), r0 = this.x.vong; await this.xem(sanGoi('dien', b.take())); if (this.dead) return; if (!u) break;
      this.actU = u; this.bao(1); this.chup(); if (this.x.vong !== r0 && b.round === HOT_ROUND) toast('Nắng gắt! Từ vòng này mỗi vòng mọi đòn đau thêm 20%'); sanGoi('luot', u); const mine = u.side === 0; if (mine) say(`Lượt của ${u.ten}`);
      if (!mine || this.auto) { await wait(mine ? 380 : 320); if (this.dead) return; }
      if (mine && !this.auto) { await new Promise(r => { this.input = r; khungBan(); }); if (this.dead) return; } else { const m = b.think(0); b.play(m.i, m.v); }
      this.bo(); this.bao(); khungBan(); await this.xem(sanGoi('dien', b.take())); if (this.dead) return;
      this.bao(1); this.chup(); await wait(150); if (this.dead) return;
    }
    await wait(420); if (!this.dead) await this.xong();
  }
  async xong() {
    const win = this.b.over === 1; this.het = 1; this.nk.mo = false; this.bo(); sanGoi('luot', null); TS = 1; twH(260, k => { this.e = 1 - k; }); const kq = new ManKet(this.b, win); this.kq = kq; datChe(); say(win ? 'Đội mình thắng' : 'Đội mình thua');
    await this.xem(sanGoi('ket', win)); if (this.dead) return; this.ghiSo(); this.dead = true; modals = []; scr = kq; kq.hien(this.soGhi); datChe();
  }
  quit() { khungDau(); }
  // chép lại những gì bảng điều khiển đang hiện: trong lúc sân 3D diễn thì bảng không nhảy trước
  chup() {
    const b = this.b, u = this.actU; this.x = { u, vong: b.round || 1, qv: b.over ? [] : b.q.filter(v => v.hp > 0), sau: b.over ? [] : b.sorted([...b.live(0), ...b.live(1)]) };
    if (u) Object.assign(this.x, { no: u.no, can: b.canNo(u), cd: u.cd.slice(), vi: u.kn.map((k, i) => b.vi(u, i)), nghen: u.fx.nghen, khac: u.kn.map(k => this.khac(u, k)) }); khungBan();
  }
  // dòng tin ngắn: hành động gần nhất; het 1 thì kèm luôn kết quả
  bao(het) { const L = this.b.log; let i = L.length - 1; while (i > 0 && L[i].t !== 'kn' && L[i].t !== 'luot') i--; const e = L[i]; if (!e || e.t !== 'kn' && e.t !== 'luot') return; const kq = new Map(); if (het) for (let j = i + 1; j < L.length && L[j].c; j++) if (L[j].t === 'hit') { const k = this.b.goi(L[j].v); kq.set(k, (kq.get(k) || 0) + L[j].real); } this.tin = e.s + (kq.size ? ' ' + [...kq].map(([k, n]) => n ? `${k} mất ${n} máu` : `${k} đỡ hết bằng khiên`).join(', ') + '.' : ''); }
  geo() { const g = {}; g.kh = clamp(H * .2, 64, 100); g.ky = H - g.kh - 8; g.ty = g.ky - 27; g.top = 38; return g; }
  che() { if (this.het) return this.kq.che(); return [36, this.geo().ty + 8]; }
  // chỗ đặt thông báo ngắn [trái, phải, y, nhỏ]: không đè lên tên và máu của thú. Màn thấp thì tên thú sát thanh trên, nên tin quan trọng nằm đè lên dãy thứ tự đi vài giây; màn cao thì ngay dưới thanh trên, né bảng kỹ năng đang mở
  choTin(meo) {
    if (this.het) return [0, W, 58]; if (this.nk.mo) return [0, W - (this.nk.rong || 0) * this.nk.e, 39]; if (H < 400 && !meo && this.xTd) return [144, this.xTd, 2, 1];
    const s = this.sel >= 0 && this.mine ? this.b.cur.kn[this.sel] : null; if (!s) return [0, W, 39]; const w = this.rongMo() + 8; return khoMinh(s) ? [0, W - w, 39] : [w, W, 39];
  }
  rongMo() { return Math.min(W * .46 - 8, 430); }
  // canh chừng: không chờ ai, không có gì chạy mà trận chưa xong thì là đứng
  nhip(dt) { { const c = sanCo('cam'), g = !!(c && c.daChinh); if (g !== this.gocKhac) { this.gocKhac = g; khungBan(); } } if (this.dead || !this.chayRoi || this.input || anims.length || modals.length) { this.im = 0; return; } if ((this.im += dt) > (this.dien ? 12000 : 6000)) { this.im = -1e9; vuong(new Error('tran dung im')); } }

  // ---- thao tác của người chơi ----
  get mine() { return this.input && this.b.cur && this.b.cur.side === 0; }
  can1(i) { const t = KN[this.b.cur.kn[i]].to; return t === 'e' || t === 'a'; }
  bo() { if (this.sel >= 0) this.chonO(-1); else { sanGoi('chon', null); sanGoi('uoc', null); } }
  // bảng đọc kỹ năng mở bên nào thì đẩy sân sang bên kia, khỏi che con phải chạm
  dayGiua() { const s = this.sel >= 0 && this.mine ? this.b.cur.kn[this.sel] : null; sanGoi('lechNgang', s ? (khoMinh(s) ? 1 : -1) * this.rongMo() * U * .47 : 0); }
  // chọn ô i (-1 là bỏ chọn): sáng mục tiêu và hiện ước lượng bên sân 3D
  chonO(i) {
    this.sel = i; this.dayGiua(); if (toastS && toastS.meo) toastS = null; khungBan(); const b = this.b, k = i >= 0 && this.mine ? b.cur.kn[i] : null; if (!k || b.vi(b.cur, i)) { sanGoi('chon', null); sanGoi('uoc', null); if (!k) return; }
    this.mc.y = 0; this.me = 0; twH(150, e => { this.me = e; }); if (b.vi(b.cur, i)) return; const d = KN[k], tg = b.targets(b.cur, k); sanGoi('chon', tg, tg[0] && tg[0].side ? 'dich' : 'ban'); sanGoi('uoc', d.suc ? tg.map(v => this.est(v, k)) : null);
  }
  pick(i) {
    const u = this.actU; if (!u) return; if (!this.mine) { moKN(u.kn[i], u.el, i, u); return; }
    const c = this.b.cur, vi = this.b.vi(c, i); if (vi) { this.chonO(this.sel === i ? -1 : i); return; }
    if (this.sel === i) return this.can1(i) ? this.chonO(-1) : this.commit(i, null); this.chonO(i); say(KN[c.kn[i]].ten + '. ' + moTa(c.kn[i], c.el, i, c));
  }
  commit(i, v) { const r = this.input; if (!r || !this.mine || this.b.vi(this.b.cur, i)) return; this.input = null; this.bo(); sanGoi('lechNgang', 0); this.used++; try { this.b.play(i, v); } catch (e) { return vuong(e); } r(); }
  tapUnit(u) {
    if (this.mine && this.sel >= 0) { const c = this.b.cur, k = c.kn[this.sel], t = this.b.targets(c, k); if (this.b.vi(c, this.sel)) return this.chonO(-1); if (t.includes(u)) return this.commit(this.sel, this.can1(this.sel) ? u : null); if (u.side && this.can1(this.sel) && u.hp > 0 && KN[k].suc) return meo('Có con đang Chắn đòn, phải đánh nó trước'); return this.chonO(-1); }
    if (u.hp > 0) openUnit(this, u);
  }
  chamSan(x, y) { if (this.dead || this.het) return; const u = sanGoi('cham', ...pxNgang(x, y)); if (u) this.tapUnit(u); khungBan(); }
  toggleAuto() { this.auto = !this.auto; S.opt.auto = this.auto ? 1 : 0; khungBan(); if (this.auto && this.input) { const b = this.b, r = this.input; this.input = null; this.bo(); try { const m = b.think(0); b.play(m.i, m.v); } catch (e) { return vuong(e); } r(); } }
  moNK(on) { const K = this.nk; if (on) { this.bo(); K.mo = true; K.day = 1; twH(200, e => { K.e = e; }); } else if (K.mo) { K.dong = 1; twH(150, e => { K.e = 1 - e; }).then(() => { K.mo = false; K.dong = 0; khungBan(); }); } }
  // kỹ năng này gặp địch đang đứng thì sao: 1 có con bị khắc, -1 không con nào bị khắc mà có con kháng, 0 bình thường
  khac(u, k) { const d = KN[k]; if (!d.suc || !heKN(d, u)) return 0; const l = this.b.targets(u, k).map(v => elMul(heKN(d, u), v.el)); return l.some(m => m > 1) ? 1 : l.some(m => m < 1) ? -1 : 0; }
  // ước lượng sát thương lên một mục tiêu
  est(v, k) { const u = this.b.cur, d = KN[k], n = Math.round(this.b.calc(u, v, k)) * (d.lan || 1), m = elMul(heKN(d, u), v.el), rand = d.to[0] === 'r' || d.to === '2', kill = !rand && n >= v.hp + v.shield; return { u: v, t: 'khoảng ' + n + (d.to[0] === 'r' ? ' mỗi nhát' : ''), s: v.fx.ne ? 'Đang Né' : kill ? 'Hạ được' : m > 1 ? 'Khắc hệ' : m < 1 ? 'Bị kháng' : '', c: v.fx.ne ? '#8fa0a6' : kill ? GOLD : m > 1 ? '#ff9a6b' : '#8fa0a6' }; }

  // ---- vẽ ----
  draw() {
    const g = this.geo(), mine = this.mine, sel = this.sel >= 0 && mine ? this.b.cur.kn[this.sel] : null; if (this.het) { if (this.e > 0) this.drawTop(g, (1 - this.e) * -60); return this.kq.tieuDe(1 - this.e); }
    // chạm vào sân: kéo ngón đi xa thì không tính là chạm
    zone('san', -OX, -OY, W + 2 * OX + 99, H + 2 * OY + 99, (x, y) => CU.laCham() && this.chamSan(x, y), { snd: 0, drag: (k, x, y) => { if (k === 'end' && CU.laCham()) this.chamSan(x, y); } });
    this.drawTop(g, (1 - this.e) * -60); this.drawSkills(g, mine, sel, (1 - this.e) * (g.kh + 50)); if (this.gocKhac && !(sel && khoMinh(sel))) nutGoc(W - 46, g.top + 6); if (sel) this.drawMo(g, sel, !this.b.vi(this.b.cur, this.sel)); if (this.nk.mo) veNhatKy(this);
  }
  drawTop(g, dy) {
    const b = this.b, X0 = this.x, n = X0.vong, hep = W < 850; const nen = () => { G.fillStyle = grad(G, -OY, 36, ['rgba(12,30,38,.78)', 'rgba(12,30,38,.5)', 'rgba(12,30,38,0)']); G.fillRect(-OX - 1, -OY - 1, (ROT ? PH : PW) / U + 2, 37 + OY); }; G.save(); G.translate(0, dy); nen();
    ibtn('bq', 9, 3, 28, 'la-chay', () => ask('Bỏ trận này?', 'Trận thử thôi, bỏ cũng không mất gì.', 'Bỏ trận', () => this.quit())); const w1 = 92; tx(TEN_SAN, 49, 11, 14, '#fff', { max: w1, out: INK, ow: 3.5 }); tx('Vòng ' + n, 49, 27.5, 12.5, n >= HOT_ROUND ? '#ffc07a' : '#dcebec', { max: w1, out: INK, ow: 3.5 }); if (n >= HOT_ROUND) ico(G, 'nang', 53 + tw_('Vòng ' + n, 12.5), 19, 17);
    let x = W - 8; const nut = (id, w, t, on, fn, ic, ha) => { x -= w; const d = isP(id) ? 1.5 : 0; const tr = ic ? x + (w - tw_(t, 13) - 22) / 2 : 0; rr(x, 4 + d, w, 27, 9, ha ? '#9a5426' : on ? GOLD : '#2b5560', INK, 2.5); if (ic) { if (ha) muiHa(tr + 9, 17.5 + d, 1, '#ffd97a'); else ico(G, ic, tr, 8.5 + d, 18); tx(t, tr + 22, 17.5 + d, 13, on ? INK : '#fff'); } else tx(t, x + w / 2, 17.5 + d, 13, on ? INK : '#fff', { al: 'center', max: w - 8 }); zone(id, x - 2.5, -4, w + 5, 44, fn); x -= 5; };
    nut('nk', hep ? 68 : 74, 'Nhật ký', this.nk.mo, () => this.moNK(!this.nk.mo)); nut('ba', hep ? 66 : 72, 'Tự đánh', this.auto, () => this.toggleAuto()); nut('bs', 77, S.opt.spd > 1 ? 'Nhanh' : 'Vừa', S.opt.spd > 1, () => { S.opt.spd = S.opt.spd > 1 ? 1 : 1.9; TS = S.opt.spd; khungBan(); }, 'toc');
    const m = mucNay(); nut('ch', m.ha && m.k === 'dep' ? 76 : 60, m.ten, m.k === 'dep' && !m.ha, bamMuc, 'mat', m.ha); x -= FPS_W; oFps(x, 6.5, dy ? null : nen); x -= 8; this.xTd = x + 4;
    // thứ tự đi
    const z = 25, xa = 150, all = [...X0.qv.map(u => [u, 0]), ['|'], ...X0.sau.map(u => [u, 1])]; let X = xa; for (let i = 0; i < all.length; i++) { const [u, nx] = all[i], w = u === '|' ? 11 : z + 4; if (X + w > x) break; if (u === '|') { rr(X + 1, 8, 4, 20, 2, 'rgba(255,255,255,.75)'); X += w; continue; } if (!nx && !i) rr(X - 3, 2.5, z + 6, z + 6, 10, GOLD, INK, 1.5); rr(X, 5.5, z, z, 7.5, EL[u.el].l, u.side ? '#d8573f' : '#3f8fd0', 3); G.save(); G.beginPath(); G.roundRect(X + 1.5, 7, z - 3, z - 3, 6); G.clip(); if (nx) G.globalAlpha = .55; drawArt(G, u.id, u.evo, X + 1, 6.5, z - 2); G.restore(); X += w; } zone('td', xa - 4, -4, Math.max(30, X - xa), 42, () => meo('Thứ tự đi: Tốc cao đi trước. Sau vạch là vòng kế tiếp.')); G.restore();
  }
  drawSkills(g, mine, sel, dy) {
    const b = this.b, X0 = this.x, u = X0.u, y = g.ky, h = g.kh, ty = g.ty; let t = '', col = '#eef6f5', vang = 0; if (mine && !sel) t = this.used < 1 ? `Lượt của [0${u.ten}]. Chạm một kỹ năng để đọc, rồi chạm con địch muốn đánh.` : `Lượt của [0${u.ten}]. ${this.tin ? 'Vừa rồi: ' + this.tin : ''}`; else if (sel) t = b.vi(b.cur, this.sel) ? (vang = 1, `${KN[sel].ten}: ${lc(b.vi(b.cur, this.sel))}.`) : this.can1(this.sel) ? (KN[sel].suc ? 'Chạm con địch muốn đánh.' : 'Chạm con bạn muốn giúp.') : 'Chạm lần nữa, hoặc bấm Dùng ngay.'; else t = this.tin || (this.auto ? 'Đang tự đánh, tắt ở góc trên.' : 'Đánh gục cả 3 con bên kia là thắng.');
    G.save(); G.translate(0, dy); const ls = gay(t, W - 60, 13, col); if (ls[0]) { const l = ls[0], c = l[l.length - 1]; const wt = c[2] + tw_(c[0], 13, c[3] ? 'x' : 'b') + (ls.length > 1 ? 16 : 0); rr(8, ty, wt + 22, 22, 11, vang ? '#7e2b33' : 'rgba(10,28,34,.8)', vang ? GOLD : null, 2); veGay([l], 19, ty + 1.5, 13, 19); if (ls.length > 1) tx('...', 19 + wt - 12, ty + 11, 13, col); zone('tin', 4, ty - 6, wt + 30, 30, () => this.moNK(true)); }
    if (!u || b.over && !this.dien) { G.restore(); return; } const own = u.side === 0, aw = Math.min(h, 92);
    // con đang đi
    rr(10, y + 4, aw, h, 12, 'rgba(12,20,24,.4)'); rr(8, y, aw, h, 12, own ? '#2b5560' : '#6b2f2a', INK, 3); G.save(); G.beginPath(); G.roundRect(10, y + 2, aw - 4, h - 4, 10); G.clip(); G.fillStyle = EL[u.el].l; G.fillRect(8, y, aw, h - 19); const za = Math.min(aw * .9, (h - 17) * 1.06); drawArt(G, u.id, u.evo, 8 + (aw - za) / 2, y + (h - 19 - za) / 2 + 2, za); G.fillStyle = own ? '#2b5560' : '#6b2f2a'; G.fillRect(8, y + h - 19, aw, 20); G.restore(); rr(8, y, aw, h, 12, null, own ? GOLD : '#ff9a6b', 3); tx(u.ten, 8 + aw / 2, y + h - 11, 12.5, '#fff', { al: 'center', max: aw - 10 }); zone('au', 6, y - 4, aw + 4, h + 12, () => openUnit(this, u), { snd: 0 });
    const x0 = 8 + aw + 8, w = (W - 8 - x0 - 24) / 4; if (!own) G.globalAlpha = .86;
    u.kn.forEach((k, i) => { const on = mine && this.sel === i, x = x0 + i * (w + 8), up = on ? 4 : 0, kh = KN_MO[i] > u.lv; oKy(x, y - up, w, h, k, u.el, i, { sel: on, cho: X0.vi[i], so: !kh && i < 3 ? X0.cd[i] : 0, khoa: kh ? KN_MO[i] : 0, no: X0.no, noMax: i === 3 ? X0.can : 0, mui: own && !kh ? X0.khac[i] : 0, nghen: X0.nghen && (i === 1 || i === 2) && !kh && !X0.cd[i] }); zone('k' + i, x - 4, y - 6, w + 8, h + 14, () => this.pick(i), { snd: 0 }); });
    G.globalAlpha = 1; G.restore();
  }
  // bảng đọc kỹ năng: nằm ở nửa sân không phải bấm. Đội mình đứng bên trái, địch bên phải
  drawMo(g, k, duoc) {
    const u = this.b.cur, d = KN[k], own = khoMinh(k), w = this.rongMo(), y = g.top + 2, bt = duoc && !this.can1(this.sel), e = this.me, x = (own ? W - w - 8 : 8) + (own ? 1 : -1) * (1 - e) * 30, cao = doThu(() => bangKN(x + 12, y + 30, w - 30, k, u.el, this.sel, u, 13)), h = Math.min(g.ty - y - 6, cao + 42 + (bt ? 44 : 0)), vh = h - 36 - (bt ? 44 : 0);
    G.globalAlpha = clamp(e, 0, 1); panel(x, y, w, h, { r: 12 }); zone('mo', x, y, w, h, null, { snd: 0 }); const o = O_TEN[this.sel], ow = tw_(o, 12.5); tx(d.ten, x + 12, y + 16, 17, RED, { f: 'd', max: w - ow - 34 }); tx(o, x + w - 12, y + 16, 12.5, '#5d4a48', { al: 'right' });
    scrollBox(this.mc, x + 12, y + 30, w - 26, vh, cao + 2, () => bangKN(x + 12, y + 30, w - 30, k, u.el, this.sel, u, 13), 1); if (bt) btn('dung', x + 12, y + h - 44, w - 24, 38, 'Dùng ngay', () => this.commit(this.sel, null), { size: 16, c: d.suc ? RED : '#3d8b57' }); G.globalAlpha = 1;
  }
}

// mũi tên ở góc ô kỹ năng: lên xanh là khắc hệ, xuống xám là bị kháng
function muiKhac(x, y, m) { G.save(); G.translate(x, y); if (m < 0) G.scale(1, -1); G.beginPath(); G.moveTo(0, -10); G.lineTo(9, 0); G.lineTo(4, 0); G.lineTo(4, 9); G.lineTo(-4, 9); G.lineTo(-4, 0); G.lineTo(-9, 0); G.closePath(); G.lineJoin = 'round'; G.lineWidth = 5; G.strokeStyle = INK; G.stroke(); G.fillStyle = m > 0 ? '#7fd05a' : '#b9c2c6'; G.fill(); G.restore(); }

// ---- nhật ký, trượt ra bên phải ---- f: màn có nk và b (trận đấu hoặc màn kết quả), và hàm moNK
function veNhatKy(f) {
  const K = f.nk, L = f.b.log, w = K.rong = Math.min(620, W * .66), x = W - w * K.e, h = H, OR = (ROT ? PH : PW) / U - W - OX, dong = () => f.moNK(false); phu(`rgba(8,20,26,${.35 * K.e})`); zone('nkx0', -OX, -OY, W + OX * 2, H + OY * 2, dong, { snd: 0 }); rr(x, -OY - 6, w + OR + 20, h + 12 + OY * 2 + 60, 0, '#101e26', INK, 3); zone('nkb', x, -OY, w + OR, h + OY * 2 + 60, null, { snd: 0 });
  tx('Nhật ký trận', x + 14, 21, 18, '#ffe9a3', { f: 'd' }); tbtn('nkct', x + w - 176, 5, 118, K.ct ? 'Ẩn cách tính' : 'Hiện cách tính', K.ct, () => { K.ct = !K.ct; S.opt.ct = K.ct ? 1 : 0; K.at = 0; K.kw = 0; K.day = 1; }); ibtn('nkx', x + w - 44, 5, 30, 'x', dong, '#7b6a5c');
  // đo chiều cao từng dòng một lần, chỉ vẽ dòng đang thấy
  const kw = Math.round(w) + (K.ct ? 'c' : '') + Math.round(RS() * 100); if (K.kw !== kw) { K.kw = kw; K.at = 0; K.hs = []; K.tot = 0; }
  const cuoi = K.sc.y >= (K.sc.max || 0) - 6 || K.day;
  for (; K.at < L.length; K.at++) { const e = L[K.at], v = {}; if (e.t === 'vong') v.h = 30; else { const dau = e.t === 'kn' || e.t === 'luot' || e.t === 'ht', z = dau ? 13.8 : 13; v.z = z; v.x = e.c ? 24 : 0; v.dau = dau; v.ls = gay(e.s, w - 40 - v.x, z, e.t === 'ht' ? '#ffd970' : dau ? '#fff' : e.t === 'net' ? '#ffe58a' : e.t === 'hoi' ? '#b7f08c' : e.t === 'khien' ? '#bfe9f7' : e.t === 'ko' ? '#ff8f7a' : e.t === 'no' ? '#f3b27c' : '#d5e2e3', dau ? 'x' : 'b'); v.ct = e.ct && K.ct ? gay(e.ct, w - 56 - v.x, 12.3, '#9db7bb') : null; v.h = v.ls.length * 18 + (v.ct ? v.ct.length * 16 + 1 : 0) + (dau ? 6 : 1); } v.y = K.tot; K.tot += v.h; K.hs.push(v); }
  const sc = K.sc, vh = h - 46, max = Math.max(0, K.tot + 8 - vh); if (cuoi && !(P && P.sc === sc)) sc.y = max; K.day = 0;
  scrollBox(sc, x + 12, 42, w - 26, vh, K.tot + 8, () => { for (let i = 0; i < K.hs.length; i++) { const v = K.hs[i], e = L[i], y = 42 + v.y; if (v.y + v.h < sc.y - 4 || v.y > sc.y + vh + 4) continue; if (e.t === 'vong') { rr(x + 12, y + 5, w - 34, 22, 7, '#2b5560'); tx(e.s, x + 24, y + 16, 14, '#ffe9a3'); continue; } if (v.dau) { rr(x + 12, y + 3, 4, v.h - 4, 2, e.t === 'ht' ? GOLD : e.u && e.u.side ? '#d8573f' : '#3f8fd0'); } const n = veGay(v.ls, x + 22 + v.x, y + (v.dau ? 4 : 0), v.z, 18, v.dau ? 'x' : 'b'); if (v.ct) veGay(v.ct, x + 34 + v.x, y + n + (e.t === 'kn' ? 4 : 0), 12.3, 16); } });
  if (!L.length) tx('Chưa có gì', x + 20, 70, 14, '#d5e2e3'); if (sc.max > 0 && sc.y < sc.max - 60) btn('nkd', x + w / 2 - 70, h - 46, 140, 36, 'Xuống mới nhất', () => { K.day = 1; }, { size: 13.5, c: '#2b6a78' });
}

// ---- tờ thông tin một con trong trận, chép của game gốc ----
function openUnit(f, u) {
  const sp = SPECIES[u.id], nt = netOf(u.id, u.evo), b = f.b, sc = { y: 0 }, mo = nt.mo.replace(/ Có nó trong đội.*$/, ''); openModal(sheet(Math.min(720, W - 24), Math.min(H - 16, 360), u.ten + (u.side ? ' (địch)' : ''), (x, y, w, h) => {
    const w1 = Math.min(300, w * .42), X2 = x + w1 + 18, W2 = w - w1 - 34; let q = y + 50; chip(x + 16, q, EL[sp.el].ten, EL[sp.el].d, { ic: sp.el }); tx('Cấp ' + u.lv, x + 110, q + 12, 14, INK, { max: w1 - 100 }); q += 32;
    const st = [['tim', Math.ceil(u.hp) + '/' + u.max], ['no', Math.round(u.no) + '/' + b.canNo(u)], ['cong', u.atk], ['phep', u.mag], ['giap', u.def + (u.fx.nut ? ' −30%' : '')], ['khang', u.res + (u.fx.nut ? ' −30%' : '')], ['toc', Math.round(b.speed(u))], ['sao', so(b.critOf(u, {})) + '% chí mạng']], cw = (w1 - 8) / 2; st.forEach(([k, t], i) => { const X = x + 16 + (i % 2) * cw, Y = q + (i / 2 | 0) * 25; ico(G, k, X, Y, 21); tx(t, X + 26, Y + 11, 14, INK, { max: cw - 30 }); }); q += 106; if (u.shield) { ico(G, 'khien', x + 16, q, 20); tx('Khiên ' + u.shield, x + 42, q + 10, 14); q += 24; }
    const ve = () => { let r = q; const fx = Object.keys(u.fx); if (!fx.length) { tx('Không dính hiệu ứng nào', x + 16, r + 10, 13, '#6d5a55', { f: 'b' }); r += 20; } for (const k of fx) { ico(G, FXI[k], x + 14, r, 19); r += Math.max(22, para(FX[k].ten + (u.fx[k] < 9 ? ' ' + u.fx[k] + ' lượt: ' : ': ') + lc(FX[k].mo) + '.', x + 38, r, w1 - 34, 13, FX[k].xau ? '#8e2320' : '#2d6b4f') + 3); } return r - q; }, full = doThu(ve), vh = y + h - q - 10;
    scrollBox(sc, x + 14, q, w1 - 6, vh, full, ve, 1);
    let r = y + 48; ico(G, 'net', X2 - 2, r, 22); tx('Bị động: ' + nt.ten, X2 + 24, r + 11, 14.5, RED, { max: W2 - 30 }); r += 23; r += para(mo, X2, r, W2, 13, '#4b3a3c') + 6; tx('Bốn kỹ năng, chạm để đọc đủ số', X2, r + 8, 13, '#5d4a48', { f: 'b' }); r += 20; const kh = clamp((y + h - 12 - r - 8) / 2, 56, 92), kw = (W2 - 8) / 2;
    u.kn.forEach((k, i) => { const X = X2 + (i % 2) * (kw + 8), Y = r + (i / 2 | 0) * (kh + 8), kh0 = KN_MO[i] > u.lv; oKy(X, Y, kw, kh, k, u.el, i, { cho: b.vi(u, i), so: !kh0 && i < 3 ? u.cd[i] : 0, khoa: kh0 ? KN_MO[i] : 0, no: u.no, noMax: i === 3 ? b.canNo(u) : 0 }); zone('uk' + i, X, Y, kw, kh, () => moKN(k, u.el, i, u)); });
  }));
}

// ---- đọc số đo máy chạy ---- p: { tb, thap, giay, giat }. 2 mượt, 1 chưa mượt hẳn, 0 nặng quá, -1 đo chưa đủ
const docMay = p => !p || !(p.giay >= 4) || !(p.tb > 0) ? -1 : Math.round(p.tb) >= 54 && p.thap >= 42 && (p.giat || 0) / p.giay <= .1 ? 2 : p.tb >= 38 && p.thap >= 22 ? 1 : 0;
const DOC_MAY = [['Nặng quá', '#b0331f'], ['Tạm ổn', '#a86400'], ['Mượt', '#2d6b4f']], CHUA_DO = ['Đo chưa đủ', '#6d5a55'];
function loiMay(tk) {
  const n = tk.nhe ? docMay(tk.nhe) : null, d = tk.dep ? docMay(tk.dep) : null; if ((n == null || n < 0) && (d == null || d < 0)) return 'Đo chưa đủ lâu, đánh thêm một trận nữa mới biết máy chạy êm không.';
  if (d == null || d < 0) return ['Nặng quá so với máy này, mức Nhẹ mà còn vậy. Báo t để t gọt bớt.', 'Mức Nhẹ mà chưa mượt hẳn. Tắt bớt ứng dụng chạy nền rồi thử lại xem.', 'Mượt. Thử mức Đẹp xem máy còn gánh nổi không.'][n];
  if (n == null || n < 0) return ['Mức Đẹp nặng quá so với máy này. Qua mức Nhẹ đi.', 'Mức Đẹp chưa mượt hẳn. Thử mức Nhẹ xem có êm hơn không.', 'Mượt ở mức Đẹp. Đánh liền thêm vài trận xem máy nóng lên có tụt không.'][d];
  if (n === 2 && d === 2) return 'Mượt cả hai mức. Cứ để Đẹp mà chơi.'; if (n === 2) return d ? 'Mức Nhẹ mượt, mức Đẹp chưa mượt hẳn. Để Nhẹ chơi cho sướng.' : 'Mức Nhẹ mượt, mức Đẹp nặng quá so với máy này. Để Nhẹ thôi.';
  if (d > n) return 'Mức Đẹp lại êm hơn mức Nhẹ, chắc lúc đo Nhẹ máy đang bận việc khác. Đo lại thử.'; return n ? 'Cả hai mức đều chưa mượt hẳn. Tắt bớt ứng dụng chạy nền rồi thử lại xem.' : 'Nặng quá so với máy này, cả hai mức đều vậy. Báo t để t gọt bớt.';
}

// ---- so các trận liền nhau ---- ds: các trận đang hiện, trận cuối là trận vừa xong. Chênh dưới 3 FPS thì coi như bằng
const CHENH = 3, SO_CHU = ['', 'Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu'], TEN_MUC = { dep: 'Đẹp', nhe: 'Nhẹ' };
const mucCua = r => CHAT.map(c => c[0]).filter(k => r.tk[k] && r.tk[k].giay > 0), tenMuc = r => { const l = mucCua(r); return l.length > 1 ? 'Cả hai' : l.length ? TEN_MUC[l[0]] : '–'; };
function loiSo(ds) {
  const r = ds[ds.length - 1], truoc = ds.slice(0, -1), k = mucCua(r).sort((a, b) => r.tk[b].giay - r.tk[a].giay)[0], f = x => x.tk[k] && x.tk[k].giay >= 4 ? Math.round(x.tk[k].tb) : 0; if (!k || !f(r)) return 'Trận này đo ngắn quá, chưa so được với mấy trận trước.';
  const cung = truoc.filter(f), nay = f(r); if (r.ha > 0) return `Trận ${r.n} máy đuối nên game tự hạ nét. ${truoc.some(x => !x.ha) ? 'Chắc máy nóng rồi, cho nghỉ chút đi.' : 'Mức Đẹp hơi quá sức máy này.'}`;
  if (!cung.length) { const o = k === 'dep' ? 'nhe' : 'dep', c = truoc.filter(x => x.tk[o]).pop(); return loiMay(c ? { [k]: r.tk[k], [o]: c.tk[o] } : r.tk); } // trận trước ở mức kia: so hai mức
  // mốc: trận êm nhất lúc trước, ngang nhau thì lấy trận sớm hơn
  const cao = Math.max(...cung.map(f)), moc = cung.find(x => f(x) >= cao - 1), d = f(moc) - nay, haNet = r.nac > moc.nac; if (d >= CHENH) return `Trận ${r.n} tụt ${d} FPS so với trận ${moc.n}, ${haNet ? 'dù đã hạ nét. Máy nóng thật rồi.' : 'chắc máy nóng rồi.'}`;
  if (d <= -CHENH) return `Trận ${r.n} lên ${-d} FPS so với trận ${moc.n}, ${haNet ? 'nhờ đã hạ nét.' : 'máy đang chạy êm hơn.'}`; if (haNet) return `Trận ${r.n} vẫn giữ ${nay} FPS, nhưng là nhờ đã hạ nét.`;
  if (cao - Math.min(...cung.map(f), nay) >= CHENH) return `Trận ${r.n} lại ngang trận ${moc.n}, không tụt.`; const m = docMay(r.tk[k]), dau = SO_CHU[cung.length + 1] + ' trận ' + (cung.length === truoc.length ? 'liền' : 'mức ' + TEN_MUC[k]) + ' vẫn đều';
  return dau + (m === 2 ? '.' : m === 1 ? ', chỉ là chưa mượt hẳn.' : k === 'dep' ? ', mà đều chậm. Thử mức Nhẹ đi.' : ', mà đều chậm. Báo t để t gọt bớt.');
}
// dãy chấm FPS trung bình từng trận, nhiều nhất sáu trận: chấm rỗng là bỏ dở, trận vừa xong nằm trên nền vàng, chỉ nối hai trận cùng mức
function veDay(x, y, w, h, ds) {
  const n = ds.length, cw = Math.min(w / n, 78), v = ds.map(r => r.tb).filter(t => t > 0), hi = Math.max(60, ...v), lo = Math.max(0, Math.min(46, ...v.map(t => t - 2))), y1 = y + 36, y2 = y + h - 37, Y = t => y2 - (y2 - y1) * (t - lo) / (hi - lo), X = i => x + cw * (i + .5), coHa = ds.some(r => r.ha > 0);
  tx('FPS từng trận', x + 3, y + 6, 13, INK); { const s = coHa ? 'game tự hạ nét' : hi < 63 ? 'tối đa 60' : ''; tx(s, x + w, y + 6, 12.5, '#5d4a48', { f: 'b', al: 'right' }); if (coHa) muiHa(x + w - tw_(s, 12.5, 'b') - 9, y + 6, .85, '#a34a16'); }
  rr(X(n - 1) - cw / 2 + 1, y + 16, cw - 2, h - 14, 8, '#ffe0a0'); G.fillStyle = 'rgba(42,24,32,.16)'; G.fillRect(x, Y(hi) - .5, cw * n, 1);
  G.lineWidth = 2.5; G.lineCap = 'round'; G.strokeStyle = '#8fa9ad'; for (let i = 1; i < n; i++) if (ds[i].tb && ds[i - 1].tb && tenMuc(ds[i]) === tenMuc(ds[i - 1])) { G.beginPath(); G.moveTo(X(i - 1), Y(ds[i - 1].tb)); G.lineTo(X(i), Y(ds[i].tb)); G.stroke(); }
  ds.forEach((r, i) => {
    const on = i === n - 1, a = X(i), so = r.tb ? Math.round(r.tb) : '–', cs = on ? 15 : 13, ys = (r.tb ? Y(r.tb) : y2) - (on ? 14.5 : 13); if (r.tb) { G.beginPath(); G.arc(a, Y(r.tb), on ? 6 : 5, 0, 7); G.fillStyle = r.bo ? PAPER : on ? RED : '#2b6a78'; G.fill(); G.lineWidth = r.bo ? 2.5 : 2; G.strokeStyle = r.bo ? '#2b6a78' : INK; G.stroke(); }
    tx(so, a, ys, cs, INK, { al: 'center' }); if (r.ha > 0) muiHa(a + tw_(so, cs) / 2 + 7, ys, .85, '#a34a16'); tx('Trận ' + r.n, a, y + h - 21, 12.5, on ? '#a3271a' : INK, { al: 'center', max: cw - 4 }); tx(r.bo ? 'bỏ dở' : tenMuc(r), a, y + h - 6, 12, '#5d4a48', { f: 'b', al: 'center', max: cw - 4 });
  });
}

// ---- màn kết quả: tấm giấy ở mép dưới, chừa trên cho mấy con ăn mừng ----
class ManKet {
  constructor(b, win) { this.name = 'ket'; this.b = b; this.win = win; this.r = null; this.ds = []; this.nhieu = SO_TRAN.length > 0; this.loi = ''; this.e = 0; this.nk = { mo: false, day: 0, ct: S.opt.ct !== 0, at: 0, sc: { y: 0 }, e: 0 }; }
  // r: trận vừa ghi vào sổ
  hien(r) { this.r = r; this.ds = SO_TRAN.slice(-6); this.loi = this.nhieu ? loiSo(this.ds) : r.ha > 0 ? 'Máy đuối nên game tự hạ nét giữa trận. ' + (chatNay() === 'nhe' ? 'Cứ để mức Nhẹ mà chơi.' : 'Đánh thêm trận nữa xem có êm lại không.') : loiMay(r.tk); say((this.win ? 'Thắng. ' : 'Thua. ') + this.loi); twH(300, k => { this.e = k; }); khungBan(); }
  get rong() { return Math.min(W - 16, 800); }
  get rongLoi() { return this.rong * (this.nhieu ? .29 : .33) - 26; }
  get dong() { return lines(this.loi.replace(/trận (\d)/gi, (m, n) => m[0] + 'rận\u00a0' + n), this.rongLoi, 13.5); } // số trận đi liền với chữ trận, không rớt dòng
  get hang() { return this.r ? CHAT.filter(c => this.r.tk[c[0]]) : []; }
  get cao() { const n = this.hang.length, l = this.loi ? this.dong.length : 2; return Math.max(this.nhieu ? H < 400 ? 102 : 116 : H < 400 ? n > 1 ? 80 : 66 : n > 1 ? 92 : 78, 30 + l * 18.5) + 74; }
  che() { return [52, H - this.cao - 12]; }
  choTin() { return [0, W, 58]; }
  tieuDe(k) { k = clamp(k, 0, 1); const z = 1 + (1 - EASE.back(k)) * .7; G.save(); G.translate(W / 2, 28); G.scale(z, z); G.globalAlpha = k; tx(this.win ? 'Thắng rồi!' : 'Thua mất rồi', 0, 0, 34, this.win ? GOLD : '#dfe6e8', { f: 'd', al: 'center', out: INK, ow: 9 }); G.restore(); G.globalAlpha = 1; }
  draw() {
    this.tieuDe(1); ibtn('bk', 9, 6, 30, 'la-chay', () => khungDau()); const h = this.cao, w = this.rong, x = (W - w) / 2, y = H - h - 8 + (1 - this.e) * (h + 20), w1 = this.rongLoi + 26, by = y + h - 60, trong = h - 74; panel(x, y, w, h, { r: 18 });
    const ls = this.dong, yh = y + 12 + (trong - (24 + ls.length * 18.5)) / 2; tx((this.win ? 'Thắng' : 'Thua') + ' sau ' + this.b.round + ' vòng', x + 18, yh + 11, 16.5, RED, { max: this.rongLoi }); ls.forEach((l, i) => tx(l, x + 18, yh + 24 + 18.5 * (i + .5), 13.5, INK, { f: 'b' })); const vach = X => { G.fillStyle = 'rgba(42,24,32,.18)'; G.fillRect(X, y + 14, 2, trong - 7); }; vach(x + w1 + 2);
    const X = x + w1 + 18, W2 = w - w1 - 34; if (this.nhieu) { const n0 = Math.min(212, W2 * .42); this.soTo(X, y + 12, n0, trong); vach(X + n0 + 8); veDay(X + n0 + 22, y + 11, W2 - n0 - 22, trong - 3, this.ds); } else this.soHang(X, y + 12, W2, trong);
    const khac = chatNay() === 'dep' ? 'nhe' : 'dep', L = [['lai', 'Đánh lại', () => danhLai(), RED], ['laik', 'Thử mức ' + TEN_MUC[khac], () => danhLai(khac), '#3d8b57'], ['xnk', 'Xem nhật ký', () => this.moNK(true), '#7b6a5c']], bw = (w - 32 - 20) / 3; L.forEach(([id, t, f, c], i) => btn(id, x + 16 + i * (bw + 10), by + 2, bw, 48, t, f, { c, size: 16.5 })); if (this.nk.mo) veNhatKy(this);
  }
  // trận đầu: mỗi mức một hàng số, trải rộng
  soHang(X, y, W2, trong) {
    const rows = this.hang, rh = Math.min(46, (trong + 2) / Math.max(1, rows.length)), q0 = y + (trong - rh * rows.length) / 2; if (!rows.length) tx('Chưa có số đo nào', X, y + trong / 2, 14, '#6d5a55', { f: 'b' });
    rows.forEach(([k, ten], i) => { const p = this.r.tk[k], c = q0 + rh * (i + .5), m = docMay(p), D = m < 0 ? CHUA_DO : DOC_MAY[m], n0 = Math.min(104, W2 * .24), cw = (W2 - n0) / 4; if (i) { G.fillStyle = 'rgba(42,24,32,.12)'; G.fillRect(X, c - rh / 2 - 1, W2, 2); } tx(ten, X, c - 9, 18, INK, { f: 'd', max: n0 - 8 }); tx(D[0], X, c + 11, 12.5, D[1], { max: n0 - 8 }); [[soTron(p.tb), 'FPS trung bình', 'FPS TB'], [soTron(p.thap), 'thấp nhất'], [soTron(p.giat || 0), 'lần khựng'], [soTron(p.giay) + 's', 'đo được']].forEach(([a, b1, b2], j) => { const A = X + n0 + cw * (j + .5); tx(a, A, c - 8, 20, j < 2 ? D[1] : '#4b3a3c', { al: 'center', max: cw - 6 }); tx(b2 && tw_(b1, 12, 'b') > cw - 6 ? b2 : b1, A, c + 11.5, 12, '#5d4a48', { f: 'b', al: 'center', max: cw - 4 }); }); });
  }
  // từ trận hai: số của trận này thật to, gộp cả hai mức nếu có đổi giữa chừng
  soTo(X, y, w, h) {
    const r = this.r, m = docMay(r), D = m < 0 ? CHUA_DO : DOC_MAY[m], q = y + (h - 92) / 2, s = soTron(r.tb), sw = tw_(s, 42, 'd'); tx(s, X, q + 25, 42, D[1], { f: 'd' }); tx('FPS trung bình', X + sw + 9, q + 15, 12.5, '#5d4a48', { f: 'b', max: w - sw - 9 }); tx(tenMuc(r) + (mucCua(r).length > 1 ? ' mức, ' : ', ') + lc(D[0]), X + sw + 9, q + 34, 14, D[1], { max: w - sw - 9 });
    [[soTron(r.thap), 'thấp nhất'], [soTron(r.giat), 'lần khựng'], [soTron(r.giay) + 's', 'đo được']].forEach(([a, b], j) => { const A = X + w / 3 * (j + .5); tx(a, A, q + 66, 18, j ? '#4b3a3c' : D[1], { al: 'center' }); tx(b, A, q + 84, 12, '#5d4a48', { f: 'b', al: 'center', max: w / 3 - 4 }); });
  }
}
const soTron = v => v > 0 || v === 0 ? Math.round(v) : '–';
ManKet.prototype.moNK = Tran3.prototype.moNK; ManKet.prototype.bo = () => {};
