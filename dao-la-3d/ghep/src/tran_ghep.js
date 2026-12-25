// ===== Trận 3D trong game: vẫn là Fight của game (luật, quà, bảo vật, kết toán, tự đánh, nhật ký), chỉ thay phần nhìn và phần chạm =====
SAN.rieng = 1;
// H3: nhịp vẽ. ban: có gì đổi, vẽ lại lớp chữ. nong: còn bao nhiêu ms phải vẽ liền tay. ky: dấu trạng thái lần vẽ trước. lam: máy làm tươi bao lâu một lần. ve: đã vẽ lớp chữ mấy lần
const H3 = { ban: 1, nong: 0, ky: '', kyX: '', sz: '', cu: 0, ds: [], lam: 16.7, le: 0, tich: 0, mt: 0, ve: 0, hong: 0, mat: 0, matN: 0, gac: 0, muc: 0, nghe: 0, cv: null };
const khungBan = () => { H3.ban = 1; }, nghi0 = () => new Promise(r => setTimeout(r, 0)), pxNgang = (x, y) => [(x + OX) * U, (y + OY) * U], khoMinh = k => 'aAs'.includes(KN[k].to);
const datGoc3 = () => { const q = DPR * U; if (ROT) G.setTransform(0, q, -q, 0, CV.width, 0); else G.setTransform(q, 0, 0, q, 0, 0); G.translate(OX, OY); };
// tô phần ngoài khung an toàn (tai thỏ, góc bo), nơi sân 3D vẫn ló ra
const phuVien = c => { const w = (ROT ? PH : PW) / U + 2, h = (ROT ? PW : PH) / U + 2; G.fillStyle = c; G.beginPath(); G.rect(-OX - 1, -OY - 1, w, h); G.rect(0, 0, W, H); G.fill('evenodd'); };

// ---- khung vẽ 3D ---- nằm ngay sau lớp chữ
function taoSan() { const c = document.createElement('canvas'); c.id = 'san'; Object.assign(c.style, { position: 'fixed', left: '0', top: '0', display: 'block', zIndex: '0', pointerEvents: 'none' }); c.setAttribute && c.setAttribute('aria-hidden', 'true'); CV.parentNode.insertBefore(c, CV); CV.style.position = 'relative'; CV.style.zIndex = '1'; c.addEventListener('webglcontextlost', e => { e.preventDefault(); if (H3.cv === c) mat3D('Máy vừa ngắt 3D, trận này đánh tiếp bằng 2D'); }); return H3.cv = c; }
function datCo3D() { if (!SAN.mo_) return; const w = ROT ? PH : PW, h = ROT ? PW : PH, s = H3.cv.style; s.width = w + 'px'; s.height = h + 'px'; s.transformOrigin = '0 0'; s.transform = ROT ? `translateX(${PW}px) rotate(90deg)` : 'none'; SAN.dprMay = window.devicePixelRatio || 1; SAN.co(w, h); H3.sz = SZ; datChe3(); H3.ban = 1; }
function datChe3() { const kh = clamp(H * .2, 64, 100), y = H - kh - 27, h = ROT ? PW : PH; SAN.che(Math.round((OY + 36) * U), Math.round(h - (OY + y) * U)); }
// chuẩn bị cho trận f: nặn lưới, dựng sân, dịch bộ đổ màu, rồi biến f thành trận 3D
async function chuan([vung, dem], f, bao) {
  while (scr instanceof Fight3) await new Promise(r => setTimeout(r, 30)); // trận trước còn đang hiện thì chờ nó đi hẳn
  const L = f.b.units, hong = m => Object.assign(new Error(m), { gl: 1 }); let n = 0; for (const u of L) { if (daNan(u)) hinhLuoi(khoaDang(u)); bao(++n / 12); await nghi0(); }
  if (!SAN.mo_) { SAN.canh = null; SAN.cons = []; const cv = taoSan(); SAN.cv = cv; let ok = false; try { ok = SAN.mo(cv, vung, dem); } catch (e) { console.error(e); } if (!ok) { cv.remove && cv.remove(); H3.cv = null; throw hong('không dựng được sân'); } if (S.opt.c3 === 'nhe') SAN.datChat('nhe'); H3.muc = SAN.haMuc || 0; } else { SAN.moLai(); SAN.doiSan(vung, dem); }
  bao(.7); datCo3D(); nghe3(); await nghi0(); const cat = L.filter(u => !daNan(u)); if (cat.length) await CAT.chuan(cat); bao(.85); await nghi0(); SAN.ham(L); bao(1); H3.gac = 0; canhCua(); if (f.bo3 || H3.mat) return; Object.setPrototypeOf(f, Fight3.prototype); f.len3();
}
// rời trận 3D: trả bộ nhớ hình, giấu khung
function dongSan() { SAN.ngoai = null; if (SAN.mo_) SAN.cat(); H3.ky = ''; }
// phòng khi màn bị thay từ chỗ khác mà không ai báo
function canhCua() { clearInterval(H3.canh); H3.canh = setInterval(() => { if (scr instanceof Fight3 || scr.f && scr.at != null && !scr.xg || trans) { H3.gac = 0; return; } if (++H3.gac < 3) return; clearInterval(H3.canh); if (SAN.mo_ && !SAN.dong_) dongSan(); }, 700); }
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
    const ra = this.ra = SAN.vao(this.b.units); ra.catch(() => {}); if (!calm()) { const a = c.goc0(); c.canh({ nhin: [a.x, a.y, a.z], xa: a.xa * 1.22, goc: a.goc - 24, cao: Math.min(58, a.cao + 9), tranh: 0 }, 1); wait(60).then(() => c.ve(1250)); } tw(420, k => { this.e3 = k; }); const q = this.b.units.filter(u => u.vung && !u.vung.i); if (q.length) wait(700).then(() => { if (scr === this && !this.dead) SAN.suong(q); });
    return super.run();
  }
  async banner(a, s, d) { if (this.ra) { await this.ra; this.ra = null; if (this.dead) return; } return super.banner(a, s, d); }
  // con được duyên, hội, quê nhà giúp: tấm báo nổi ra rồi thu về chấm vàng trên biển tên
  async baoBo() { await super.baoBo(); if (this.dead || !(this instanceof Fight3)) return; for (const u of this.b.units) { const c = SAN.con(u); if (c) SAN.bien.dauVang(c, BTRO.dau(u)); } if (!S.tut.x3) { S.tut.x3 = 1; commit(); toast('Kéo để xoay sân, chụm hai ngón để phóng'); } }
  async play(evs) {
    if (this.dead) return; if (evs.length) await SAN.dien(evs); if (!(this instanceof Fight3)) { khop2D(this); this.actU = this.b.cur || this.actU; this.qv = this.b.q.slice(); return; } if (this.dead) return; this.bao(1); this.chup();
  }
  // việc của lớp chữ giữa lúc sân diễn: sang lượt, sang vòng, quà, bảo vật, sức vùng. Để đúng phần đó của game làm
  async ngoaiSan(e) {
    if (e.t === 'round' && e.n > 2) SAN.suong(null); if (e.t === 'turn') { this.actU = e.u; this.qv = this.b.q.slice(); this.chup(); return; } await super.play([e]); this.chup();
  }
  async htAnim(e) {
    const lon = !!BAU[e.k], s = SAN; if (lon) s.toi(.42, 180); await super.htAnim(e); shk = 0; if (this.dead || !(this instanceof Fight3)) return; const l = e.v ? [e.v] : lon ? this.b.live(BAU[e.k].to === 'E' ? 1 : 0) : []; for (const u of l) { const c = s.con(u); if (c) s.hieu.no(c.noi('tam'), 'la', { n: e.v ? 9 : 6, luc: .8, len: 1.4 }); } if (lon) { s.cam.rung(.1); s.toi(0, 520); }
  }
  finish() {
    const go0 = go; let kq = null; go = x => { kq = x; }; try { super.finish(); } finally { go = go0; } if (!kq) return; this.het3 = 1; this.nk.mo = false; this.tuiMo = false; this.sel = this.qs = -1; SAN.suong(null); tw(260, k => { this.e3 = 1 - k; });
    const di = this.di3 = () => { if (kq) { const k = kq; kq = null; go(k); } }; Promise.race([SAN.ket(this.b.over === 1).catch(e => console.error(e)), wait(2400)]).then(di); return wait(3200).then(di);
  }
  // dòng tin ngắn: lúc đang diễn chỉ nói con nào làm gì, diễn xong mới thêm kết quả
  bao(het) { super.bao(); if (!het) { const L = this.b.log; let i = L.length - 1; while (i > 0 && L[i].t !== 'kn' && L[i].t !== 'luot') i--; if (L[i] && (L[i].t === 'kn' || L[i].t === 'luot')) this.tin = L[i].s; } }
  // chép lại những gì bảng dưới đang hiện, để sân diễn tới đâu chữ theo tới đó
  chup() {
    const b = this.b, u = this.actU; this.xn++; this.x = { u, vong: b.round || 1, qv: b.over ? [] : b.q.filter(v => v.hp > 0), sau: b.over ? [] : b.sorted([...b.live(0), ...b.live(1)]) }; if (u) Object.assign(this.x, { no: u.no, can: b.canNo(u), cd: u.cd.slice(), vi: u.kn.map((k, i) => b.vi(u, i)), nghen: u.fx.nghen, khac: u.kn.map(k => this.khac(u, k)) });
  }
  // ---- chỗ đứng trên màn hình ----
  geo() { const g = {}; g.kh = clamp(H * .2, 64, 100); g.ky = H - g.kh - 8; g.ty = g.ky - 27; g.top = 40; g.cx = W / 2; g.cy = g.top + (g.ty - g.top) / 2; g.uw = clamp(W * .125, 98, 126); g.uh = g.uw * 1.08; g.pos = (s, i) => this.choThe(s, i, g); return g; }
  pos(u) { const g = this.geo(), c = SAN.con(u); if (!c) return [g.cx, g.cy, g]; const p = SAN.chieu(c.noi('tam')); return [p.x / U - OX, p.y / U - OY, g]; }
  // tấm báo đầu trận: xếp theo chỗ đứng của từng con, dạt ra cho khỏi đè nhau
  choThe(s, i, g) {
    const T = this.the; if (!T) { const u = this.b.units.find(v => v.side === s && v.i === i), p = u ? this.pos(u) : [g.cx, g.cy]; return [p[0] - g.uw / 2, p[1] - g.uh / 2]; } if (!T.cho) { const w = g.uw + 15, l = T.ds.map(o => { const p = this.pos(o.u); return { u: o.u, x: p[0], y: p[1] }; }).sort((a, b) => a.x - b.x); for (let n = 0; n < 12; n++) for (let j = 1; j < l.length; j++) { const h = w - (l[j].x - l[j - 1].x); if (h > 0) { l[j].x += h / 2; l[j - 1].x -= h / 2; } } const d = Math.max(0, 8 + g.uw / 2 - l[0].x) - Math.max(0, l[l.length - 1].x + g.uw / 2 + 8 - W); T.cho = new Map(l.map(o => [o.u, [o.x + d - g.uw / 2, clamp(o.y - g.uh * .5, g.top + 4, g.ty - g.uh - 2)]])); }
    const u = T.ds.map(o => o.u).find(v => v.side === s && v.i === i); return T.cho.get(u) || [0, 0];
  }
  oDau(u) { const c = SAN.con(u), p = c && SAN.bien.tim(c), z = 16; if (!p) { const [x, y] = this.pos(u); return [x - z / 2, y - 40, z, z]; } const f = SAN.bien.f, x = p.X + (p.K.W / 2 - 5.5) * f, y = p.Y + (p.K.yC - 3.5 - p.K.dinh) * f; return [x / U - OX - z / 2, y / U - OY - z / 2, z, z]; }
  // ---- chạm ----
  chamSan(x, y) { if (this.het3) return this.di3 && this.di3(); if (this.dead) return; const u = SAN.cham(...pxNgang(x, y)); if (u) this.tapUnit(u); H3.ban = 1; }
  // vòng sáng dưới chân, ước lượng, và đẩy sân tránh bảng đọc: soi theo trạng thái chọn nên không cần biết ai vừa đổi nó
  theo3() {
    const b = this.b, mine = this.mine, ky = [mine ? b.luotSo + '.' + this.xn : -1, this.sel, this.qs].join(); if (ky === H3.kyX) return; H3.kyX = ky; const k = mine && this.sel >= 0 ? b.cur.kn[this.sel] : null, ok = k && !b.vi(b.cur, this.sel), q = mine && this.qs >= 0 ? b.qua[this.qs] : null, tg = ok ? b.targets(b.cur, k) : q ? b.anAi(this.qs) : null;
    SAN.chon(tg, tg && tg[0] && tg[0].side ? 'dich' : 'ban'); SAN.uoc(ok && KN[k].suc ? tg.map(v => this.uoc3(v, k)) : null); SAN.lechNgang(k ? (khoMinh(k) ? 1 : -1) * Math.min(W / 2 - 14, 470) * U * .47 : 0);
  }
  uoc3(v, k) { const u = this.b.cur, d = KN[k], n = Math.round(this.b.calc(u, v, k)) * (d.lan || 1), m = elMul(d.n ? null : u.el, v.el), rand = d.to[0] === 'r' || d.to === '2', kill = !rand && n >= v.hp + v.shield; return { u: v, t: 'khoảng ' + n + (d.to[0] === 'r' ? ' mỗi nhát' : ''), s: v.fx.ne ? 'Đang Né' : kill ? 'Hạ được' : m > 1 ? 'Khắc hệ' : m < 1 ? 'Bị kháng' : '', c: v.fx.ne ? '#8fa0a6' : kill ? GOLD : m > 1 ? '#ff9a6b' : '#8fa0a6' }; }
  // ---- nhịp ---- game.js gọi mỗi khung hình thay cho vòng của nó
  nhip3d(t) {
    const N = H3, d = t - N.cu; N.cu = t; if (!(d > 0) || d > 1000) { N.tich = N.le = 0; last = lastDraw = t; if (d > 1000) N.nong = 300; return; } if (d < 40) { N.ds.push(d); if (N.ds.length > 40) { N.ds.sort((a, b) => a - b); N.lam = N.ds[20]; N.ds = []; } }
    // màn 120 Hz thì vẽ cách nhịp, 60 hình một giây là đủ. Đứng chờ thì 30, đang đọc một tờ giấy thì 15 cho mát máy
    N.tich += d; N.le++; const co = SAN.mo_ && !DOC, dien = co && SAN.ban, can = trans || N.nong > 0 || P || this.hien || this.ban || this.the; if (N.le < Math.max(1, Math.round((dien || can ? 16.6 : modals.length && !SAN.dangDien ? 66 : 33) / N.lam))) return; const dt = N.tich, b = Math.min(dt, 50); N.tich = N.le = 0; last = lastDraw = t;
    try { if (this.phaiVe(b)) { N.ve++; const cu = drawToast; drawToast = toast3; try { step(b); } finally { drawToast = cu; } } else { now += b; this.t += b; stepAnims(b); if (toastS && (toastS.t += b) > 2400) toastS = null; } } catch (e) { fail(e); }
    if (scr !== this) return dongSan(); if (!(this instanceof Fight3)) return; // vừa sang màn khác, hoặc vừa rơi về 2D
    // canh chừng như bản 2D: không chờ ai, không có gì chạy mà trận chưa xong thì là đứng
    if (this.dead || this.input || anims.length || modals.length || trans) this.im3 = 0; else if ((this.im3 += b) > (SAN.dangDien ? 12000 : 6000)) { this.im3 = -1e9; vuong(new Error('dung tran 3d')); }
    if (!co) return; if (N.sz !== SZ) datCo3D(); SAN.ghiKhung(dt, dien && !trans && !modals.length); try { this.theo3(); SAN.buoc(b); SAN.ve(); N.hong = 0; } catch (e) { console.error(e); if (++N.hong > 3) mat3D('3D gặp lỗi, trận này đánh tiếp bằng 2D'); }
  }
  phaiVe(dt) {
    const N = H3, h = this.hien, n = this.ban, ch = P && P.z && P.z.id !== 'san'; let ve = trans || N.ban || N.nong > 0 || parts.length || floats.length || shk > .2; if (toastS && (toastS.t < 180 || toastS.t > 2180)) ve = 1; if (N.nong > 0) N.nong -= dt; if (trans) N.nong = Math.max(N.nong, 60); N.ban = 0; if (DOC || modals.length) { if ((N.mt += dt) > (DOC ? 30 : 140)) { N.mt = 0; ve = 1; } }
    const ky = [this.sel, this.qs, this.tuiMo, this.mine ? 1 : 0, this.auto, S.opt.spd, this.bn, this.t - (this.bnT || -9e9) < 300, this.xn, this.tin, this.nk.mo, this.nk.ct, this.dauM, this.e3, this.dead, SAN.cam && SAN.cam.daChinh, SAN.nac, SAN.haMuc, modals.length, toastS ? toastS.s : '', h ? [h.e, h.a, h.x, h.y, h.z] : '', n ? n.k : '', this.the ? this.the.t : '', this.mc ? this.mc.y : '', this.nk.mo ? this.nk.sc.y + '.' + this.b.log.length : '', SZ, ch ? pressed + P.moved : ''].join('|'); if (ky !== N.ky) { N.ky = ky; N.nong = Math.max(N.nong, 40); ve = 1; } return !!ve;
  }

  // ---- vẽ lớp chữ ---- trong suốt, sân 3D nằm dưới
  draw(dt) {
    G.setTransform(1, 0, 0, 1, 0, 0); G.globalAlpha = 1; G.clearRect(0, 0, CV.width, CV.height); datGoc3(); this.t += dt; if (shk > .2) { SAN.cam.rung(shk * .016); shk = 0; }
    const g = this.geo(), b = this.b, mine = this.mine, sel = this.sel >= 0 && mine ? b.cur.kn[this.sel] : null, duoc = sel && !b.vi(b.cur, this.sel), e = 1 - this.e3;
    // nền sân: chạm vào thú, kéo để xoay. Kéo ngón đi xa thì không tính là chạm
    zone('san', -OX, -OY, W + 2 * OX + 99, H + 2 * OY + 99, (x, y) => CU.laCham() && this.chamSan(x, y), { snd: 0, drag: (k, x, y) => { if (k === 'end' && CU.laCham()) this.chamSan(x, y); } });
    if (this.the) this.veThe(g); if (e < .98) { G.save(); G.translate(e * 90, 0); if (!sel) this.drawGiua(Object.assign({}, g, { cx: W - 34 }), mine); G.restore(); this.drawTop(g, -60 * e); G.save(); G.translate(0, e * (g.kh + 50)); if (this.tuiMo && !b.over) { const h = clamp(H * .23, 84, 112); this.drawTui(Object.assign({}, g, { kh: h, ky: H - h - 8, ty: H - h - 33 }), mine); } else this.drawSkills(g, mine, sel); G.restore(); }
    const xoay = SAN.cam.daChinh && !this.het3 && !sel; if (xoay) nutGoc(W - 104, g.top + 8, 32); this.vatChu(g, xoay, sel); // đang chọn mục tiêu thì cất cột bên phải, nhường chỗ cho tên và máu của địch
    if (this.hien) this.veHien(); if (sel) this.drawMo(g, sel, duoc); if (this.ban) this.veBan(g); if (this.nk.mo) this.drawLog(); { const m = modals[modals.length - 1]; if (m) phuVien(`rgba(8,18,24,${.66 * clamp(m.k == null ? 1 : m.k, 0, 1)})`); }
  }
  // báo cho lớp biển tên biết nút nào đang chiếm chỗ trên sân (px)
  vatChu(g, xoay, sel) { const l = [], o = (x, y, w, h) => { const [a, b] = pxNgang(x, y); l.push([a, b, a + w * U, b + h * U]); }; if (this.b.bau && !sel) o(W - 62, g.top, 62 + OX, 62); if (this.ht.qua.some(Boolean) && !sel) o(W - 62, g.top + 84, 62 + OX, 62); if (xoay) o(W - 110, g.top, 46, 46); SAN.vatChu = l; }
  // quà, bảo vật, sức vùng hiện to giữa sân
  veHien() { const n = this.hien, z = n.z * n.e; G.save(); G.globalAlpha = clamp(n.a, 0, 1); glowBox(n.x - z / 2, n.y - z / 2, z, z, '#ffe58a', .9); rr(n.x - z / 2, n.y - z / 2, z, z, z * .26, '#fff6dd', INK, 3.5); ico(G, n.k, n.x - z * .41, n.y - z * .41, z * .82); if (n.z > 60) tx(n.ten, n.x, n.y + z / 2 + 15, 19, '#ffe9a3', { f: 'd', al: 'center', out: INK, ow: 6, max: W - 40 }); G.restore(); }
  veBan(g) { const k = this.ban.k, ls = lines(this.ban.s, W - 80, 15, 'x').slice(0, 4), hh = 42 + (ls.length - 1) * 10, w = W / 2 + OX + 60; G.save(); G.translate(W / 2, g.cy); G.scale(1, clamp(k, 0, 1.1)); G.fillStyle = 'rgba(18,16,24,.86)'; G.fillRect(-w, -hh, w * 2, hh * 2); G.fillStyle = RED; G.fillRect(-w, -hh - 4, w * 2, 5); G.fillRect(-w, hh - 1, w * 2, 5); tx(this.ban.a, 0, -hh + 30, 28, PAPER, { f: 'd', al: 'center', max: W - 30 }); ls.forEach((l, i) => tx(l, 0, -hh + 61 + i * 20, 15, '#ffd9a0', { al: 'center', max: W - 60 })); G.restore(); }
  // việc của các nút trên cùng: mượn đúng hàm của bản 2D (vẽ thử một lần vào chỗ không ai thấy rồi nhặt vùng chạm ra)
  nut2D(id) { if (!this.fn3) { const z0 = zones; zones = []; G.save(); G.beginPath(); G.rect(0, 0, 0, 0); G.clip(); try { super.drawTop(this.geo()); } finally { G.restore(); this.fn3 = {}; for (const z of zones) this.fn3[z.id] = z.fn; zones = z0; } } return this.fn3[id]; }
  drawTop(g, dy = 0) {
    const b = this.b, X0 = this.x, n = X0.vong, hot = n >= HOT_ROUND, hep = W < 850, vao = id => () => { const f = this.nut2D(id); if (f) f(); H3.ban = 1; }; this.nut2D('bq'); G.save(); G.translate(0, dy); G.fillStyle = grad(G, -OY, 38, ['rgba(12,30,38,.82)', 'rgba(12,30,38,.56)', 'rgba(12,30,38,0)']); G.fillRect(-OX - 1, -OY - 1, (ROT ? PH : PW) / U + 2, 39 + OY);
    ibtn('bq', 9, 3, 28, 'la-chay', vao('bq')); const w1 = hep ? 116 : 142, s2 = 'Vòng ' + n + (this.luat ? ', ' + this.luat.ten : '') + (hot ? ', nắng gắt' : ''); tx(this.st.ten, 49, 11, 14, '#fff', { max: w1, out: INK, ow: 3.5 }); tx(s2, 49, 27.5, 12.5, hot ? '#ffc07a' : this.luat ? '#ffe9a3' : '#dcebec', { max: w1, out: INK, ow: 3.5 }); if (this.luat) zone('lt', 44, -4, w1 + 6, 44, vao('lt'));
    let x = W - 8; const nut = (id, w, t, on, fn, ic, ha) => { x -= w; const d = isP(id) ? 1.5 : 0, tr = ic ? x + (w - tw_(t, 13) - 22) / 2 : 0; rr(x, 4 + d, w, 27, 9, ha ? '#9a5426' : on ? GOLD : '#2b5560', INK, 2.5); if (ic) { if (ha) muiHa(tr + 9, 17.5 + d, 1, '#ffd97a'); else ico(G, ic, tr, 8.5 + d, 18); tx(t, tr + 22, 17.5 + d, 13, on ? INK : '#fff'); } else tx(t, x + w / 2, 17.5 + d, 13, on ? INK : '#fff', { al: 'center', max: w - 8 }); zone(id, x - 2.5, -4, w + 5, 44, fn); x -= 5; };
    nut('nk', hep ? 68 : 74, 'Nhật ký', this.nk.mo, vao('nk')); nut('ba', hep ? 66 : 72, 'Tự đánh', this.auto, vao('ba')); nut('bs', 77, S.opt.spd > 1 ? 'Nhanh' : 'Vừa', S.opt.spd > 1, vao('bs'), 'toc'); const nhe = SAN.chat === 'nhe', ha = !nhe && SAN.nac > 0 && (SAN.haMuc || 0) > H3.muc; nut('ch', ha ? 76 : 60, nhe ? 'Nhẹ' : ha ? 'Đẹp −' + SAN.nac : 'Đẹp', !nhe && !ha, () => this.doiMuc(), 'mat', ha); this.xTd = x;
    // thứ tự đi
    const z = 25, xa = 49 + w1 + 14, all = [...X0.qv.map(u => [u, 0]), ['|'], ...X0.sau.map(u => [u, 1])]; let X = xa; for (let i = 0; i < all.length; i++) { const [u, nx] = all[i], w = u === '|' ? 11 : z + 4; if (X + w > x) break; if (u === '|') { rr(X + 1, 8, 4, 20, 2, 'rgba(255,255,255,.75)'); X += w; continue; } if (!nx && !i) rr(X - 3, 2.5, z + 6, z + 6, 10, GOLD, INK, 1.5); rr(X, 5.5, z, z, 7.5, EL[u.el].l, u.side ? '#d8573f' : '#3f8fd0', 3); G.save(); G.beginPath(); G.roundRect(X + 1.5, 7, z - 3, z - 3, 6); G.clip(); if (nx) G.globalAlpha = .55; drawArt(G, u.id, u.evo, X + 1, 6.5, z - 2); G.restore(); X += w; } zone('td', xa - 4, -4, Math.max(30, X - xa), 42, vao('td')); G.restore();
  }
  // mức hình: chạm là đổi, đang bị máy hạ nét thì chạm để lên lại. Nhớ cho các trận sau
  doiMuc() { const ha = SAN.chat !== 'nhe' && SAN.nac > 0; SAN.datChat(ha || SAN.chat === 'nhe' ? 'dep' : 'nhe'); H3.muc = SAN.haMuc || 0; S.opt.c3 = SAN.chat; commit(); H3.ban = 1; }
  drawSkills(g, mine, sel) {
    const b = this.b, X0 = this.x, u = X0.u, y = g.ky, h = g.kh, ty = g.ty; let t = '', col = '#eef6f5', vang = 0; const vi0 = sel && b.vi(b.cur, this.sel);
    if (mine && !sel) t = this.used < 1 && !S.tut.kn ? `Lượt của [0${u.ten}]. Chạm một kỹ năng để đọc, rồi chạm con địch muốn đánh.` : `Lượt của [0${u.ten}]. ${this.tin ? 'Vừa rồi: ' + this.tin : ''}`; else if (sel) t = vi0 ? (vang = 1, `${KN[sel].ten}: ${lc(vi0)}.`) : this.can1(this.sel) ? (KN[sel].suc ? 'Chạm con địch muốn đánh.' : 'Chạm con bạn muốn giúp.') : 'Chạm lần nữa, hoặc bấm Dùng ngay.'; else t = this.tin || (this.auto ? 'Đang tự đánh, tắt ở góc trên.' : '');
    const ls = t ? gay(t, W - 60, 13, col) : []; if (ls[0]) { const l = ls[0], c = l[l.length - 1], wt = c[2] + tw_(c[0], 13, c[3] ? 'x' : 'b') + (ls.length > 1 ? 16 : 0); rr(8, ty, wt + 22, 22, 11, vang ? '#7e2b33' : 'rgba(10,28,34,.8)', vang ? GOLD : null, 2); veGay([l], 19, ty + 1.5, 13, 19); if (ls.length > 1) tx('...', 19 + wt - 12, ty + 11, 13, col); zone('tin', 4, ty - 6, wt + 30, 30, () => { this.nk.mo = true; this.nk.day = 1; }); }
    if (!u || b.over && !SAN.dangDien) return; const own = u.side === 0, aw = Math.min(h, 92);
    // con đang đi
    rr(10, y + 4, aw, h, 12, 'rgba(12,20,24,.4)'); rr(8, y, aw, h, 12, own ? '#2b5560' : '#6b2f2a', INK, 3); G.save(); G.beginPath(); G.roundRect(10, y + 2, aw - 4, h - 4, 10); G.clip(); G.fillStyle = EL[u.el].l; G.fillRect(8, y, aw, h - 19); const za = Math.min(aw * .9, (h - 17) * 1.06); drawArt(G, u.id, u.evo, 8 + (aw - za) / 2, y + (h - 19 - za) / 2 + 2, za); G.fillStyle = own ? '#2b5560' : '#6b2f2a'; G.fillRect(8, y + h - 19, aw, 20); G.restore(); rr(8, y, aw, h, 12, null, own ? GOLD : '#ff9a6b', 3); tx(u.ten, 8 + aw / 2, y + h - 11, 12.5, '#fff', { al: 'center', max: aw - 10 }); zone('au', 6, y - 4, aw + 4, h + 12, () => openUnit(this, u), { snd: 0 });
    const x0 = 8 + aw + 8, w = (W - 8 - x0 - 24) / 4; if (!own) G.globalAlpha = .86;
    u.kn.forEach((k, i) => { const on = mine && this.sel === i, x = x0 + i * (w + 8), kh = KN_MO[i] > u.lv; oKy(x, y - (on ? 4 : 0), w, h, k, u.el, i, { sel: on, cho: X0.vi[i], so: !kh && i < 3 ? X0.cd[i] : 0, khoa: kh ? KN_MO[i] : 0, no: X0.no, noMax: i === 3 ? X0.can : 0, mui: own && !kh ? X0.khac[i] : 0, nghen: X0.nghen && (i === 1 || i === 2) && !kh && !X0.cd[i] }); zone('k' + i, x - 4, y - 6, w + 8, h + 14, () => this.pick(i), { snd: 0 }); }); G.globalAlpha = 1;
  }
  drawLog() { G.fillStyle = 'rgba(8,20,26,.35)'; G.fillRect(-OX - 1, -OY - 1, OX + 1, H + 2 * OY + 60); G.fillStyle = '#101e26'; G.fillRect(W, -OY - 6, OX + 60, H + 2 * OY + 70); super.drawLog(); }
  // chỗ đặt thông báo ngắn [trái, phải, đáy]: đè lên dòng tin phía trên ô kỹ năng, chỗ không có con nào đứng. Né nhật ký và bảng đọc đang mở
  choTin() { const y = this.geo().ty + 23; if (this.nk.mo) return [0, W - (this.nk.rong || 0), y]; const k = this.sel >= 0 && this.mine ? this.b.cur.kn[this.sel] : null, w = k ? Math.min(W / 2 - 14, 470) + 8 : 0; return !k ? [0, W, y] : khoMinh(k) ? [0, W - w, y] : [w, W, y]; }
}
function toast3(dt) {
  if (!toastS) return; const t = toastS.t += dt; if (t > 2400) { toastS = null; return; } const k = calm() ? 1 : Math.min(1, t / 160) * Math.min(1, (2400 - t) / 200), [a, b, day] = scr.choTin && !modals.length ? scr.choTin() : [0, W, 0], ls = lines(toastS.s, Math.min(b - a - 46, 460), 14, 'x'), w = Math.max(...ls.map(l => tw_(l, 14))) + 30, h = ls.length * 18 + 13, x = (a + b - w) / 2, y = day ? day - h + (1 - k) * 10 : 48 - (1 - k) * 12;
  G.globalAlpha = clamp(k, 0, 1); rr(x, y, w, h, 13, INK, GOLD, 2.5); ls.forEach((l, i) => tx(l, (a + b) / 2, y + 6.5 + 18 * (i + .5), 14, PAPER, { al: 'center' })); G.globalAlpha = 1;
}
