// ===== Khung của trận thử 3D: lớp chữ trong suốt nằm trên sân, chỉ vẽ lại khi có gì đổi =====
// Trận thử không lưu gì. S chỉ sống trong bộ nhớ, tắt trang là hết
if (typeof S === 'undefined') window.S = {};
S.opt = Object.assign({ snd: 0, spd: 1, ct: 1, auto: 0 }, S.opt); S.tut = S.tut || {}; S.nk = S.nk || {}; S.qua = S.qua || {};

let scr = { name: 'boot', draw() {} }, modals = [];
// ban: có gì đổi, phải vẽ lại. hd: số chuyển động của riêng lớp chữ đang chạy. ky: dấu ngón tay lần vẽ trước. fo: ô số khung hình đang nằm đâu. hm: số lần sân tự hạ nét tính tới lúc người chơi tự chọn mức gần nhất
const KV = { ban: true, hd: 0, ky: '', ft: 0, fs: '', fo: null, dt: 0, lan: 0, hm: 0 };
const khungBan = () => { KV.ban = true; };
// chuyển động của lớp chữ: chỉ loại này mới bắt vẽ lại từng khung hình, còn sân 3D diễn thì lớp chữ đứng yên
const twH = (d, f, e, real) => { KV.hd++; const p = tw(calm() ? 1 : d, f, e, real); anims[anims.length - 1].chu = 1; return p.then(() => { KV.hd--; }); };
// gọi sang phần 3D, chưa có thì thôi
const sanGoi = (k, ...a) => { try { if (typeof SAN !== 'undefined' && SAN && typeof SAN[k] === 'function') return SAN[k](...a); } catch (e) { vuong(e); } };
const sanCo = k => typeof SAN !== 'undefined' && SAN ? SAN[k] : undefined;

// ---- thay vài hàm của goc/ui.js ----
const datGoc = () => { const q = DPR * U; if (ROT) G.setTransform(0, q, -q, 0, CV.width, 0); else G.setTransform(q, 0, 0, q, 0, 0); G.translate(OX, OY); };
datKhung = function () { G.setTransform(1, 0, 0, 1, 0, 0); G.globalAlpha = 1; G.clearRect(0, 0, CV.width, CV.height); datGoc(); };
const TOAST = 3500; // thông báo đứng bao lâu
drawToast = function () {
  if (!toastS) return; const t = toastS.t, k = calm() ? 1 : Math.min(1, t / 160) * Math.min(1, (TOAST - t) / 200), [a, b, y0, be] = scr.choTin ? scr.choTin(toastS.meo) : [0, W, 58], z = be ? 12.5 : 14, lh = be ? 15 : 18, m = Math.min(b - a - (be ? 20 : 46), 460); let ls = lines(toastS.s, m, z, 'x');
  if (ls.length > 1) for (const c of [.55, .65, .75, .85]) { const l = lines(toastS.s, m * c, z, 'x'); if (l.length === ls.length) { ls = l; break; } } // ngắt dòng cho cân, khỏi rớt một chữ
  const w = be ? b - a - 4 : Math.max(...ls.map(l => tw_(l, z))) + 30, h = be ? Math.max(33, ls.length * lh + 3) : ls.length * lh + 11, x = (a + b - w) / 2, y = y0 - (be ? 0 : (1 - k) * 12); G.globalAlpha = clamp(k, 0, 1);
  rr(x, y, w, h, 12, INK, GOLD, 2.5); ls.forEach((l, i) => tx(l, (a + b) / 2, y + (h - ls.length * lh) / 2 + lh * (i + .5), z, PAPER, { al: 'center', max: w - 10 })); G.globalAlpha = 1;
};
// như bản gốc, thêm sang: hộp nằm trên giấy sáng thì thanh trượt màu sẫm, và mờ dần ở mép còn chữ
scrollBox = function (sc, x, y, w, vh, full, draw, sang) {
  sc.x0 = x; sc.y0 = y; sc.vw = w; sc.vh = vh; sc.max = Math.max(0, full - vh); sc.y = clamp(sc.y || 0, 0, sc.max); scrollers.push(sc); G.save(); G.beginPath(); G.rect(x - 4, y, w + 8, vh); G.clip(); G.translate(0, -sc.y); scrollNow = sc; draw(); scrollNow = null; G.restore(); if (sc.max <= 0) return;
  if (sang) { const mo = (a, b) => { const g = G.createLinearGradient(0, a, 0, b); g.addColorStop(0, PAPER); g.addColorStop(1, PAPER.length === 7 ? PAPER + '00' : PAPER); G.fillStyle = g; G.fillRect(x - 3, Math.min(a, b), w + 2, Math.abs(b - a)); }; if (sc.y < sc.max - 2) mo(y + vh, y + vh - 16); if (sc.y > 2) mo(y, y + 12); }
  const k = vh * vh / full; rr(x + w + 1, y + (vh - k) * sc.y / sc.max, 4, k, 2, sang ? 'rgba(42,24,32,.42)' : 'rgba(255,255,255,.55)');
};
// lớp chữ phủ cả màn: quá 2.5 lần nét thì mắt không thấy thêm mà máy phải trộn nhiều điểm ảnh hơn
const NET_CHU = 2.5, resizeGoc = resize; resize = function () { const a = SZ; resizeGoc(); if (SZ !== a) { if (DPR > NET_CHU) { DPR = NET_CHU; CV.width = Math.round(PW * DPR); CV.height = Math.round(PH * DPR); } khungBan(); datChe(); if (khungKhiDoi) khungKhiDoi(khungCo()); } };
// xoay bằng game: không ghi vào máy như datXoay của bản gốc
const xoayMan = v => { XOAYV = v ? 1 : 0; SZ = ''; resize(); };

// ---- cho phần 3D ----
var khungKhiDoi = null; // gán hàm vào đây để biết khi khung đổi cỡ hoặc tự xoay
// khung nằm ngang theo px của trang. rot 1: canvas 3D cũng phải xoay, xem css
function khungCo() { const w = ROT ? PH : PW, h = ROT ? PW : PH; return { rot: ROT, doc: DOC, w, h, css: ROT ? `translateX(${PW}px) rotate(90deg)` : 'none' }; }
const pxNgang = (x, y) => [(x + OX) * U, (y + OY) * U]; // đơn vị vẽ sang px của khung ngang
function datChe() { const c = scr.che ? scr.che() : [0, H], h = ROT ? PW : PH; sanGoi('che', Math.round(c[0] > 0 ? (OY + c[0]) * U : 0), Math.round(c[1] < H ? h - (OY + c[1]) * U : 0)); }
const phu = c => { G.fillStyle = c; G.fillRect(-OX - 1, -OY - 1, (ROT ? PH : PW) / U + 2, (ROT ? PW : PH) / U + 2); }; // tô kín cả màn, kể cả viền tai thỏ
// đo thử một đoạn trước khi vẽ thật, khỏi phải vẽ hai lần mới đúng chiều cao
const doThu = f => { const a = G.globalAlpha; G.save(); G.globalAlpha = 0; const r = f(); G.restore(); G.globalAlpha = a; return r; };

// ---- nút nhỏ ----
const GLY = {
  'la-chay': g => { g.moveTo(15, 9); g.lineTo(8, 17); g.lineTo(15, 25); g.moveTo(8, 17); g.lineTo(26, 17); }, x: g => { g.moveTo(10, 10); g.lineTo(24, 24); g.moveTo(24, 10); g.lineTo(10, 24); },
};
function ibtn(id, x, y, s, k, fn, c = '#2b6a78') { const d = isP(id) ? 2 : 0; rr(x, y + 3, s, s, s * .3, shade(c, -.4), INK, 2.5); rr(x, y + d, s, s, s * .3, c, INK, 2.5); G.save(); G.translate(x, y + d); G.scale(s / 34, s / 34); G.beginPath(); GLY[k](G); G.strokeStyle = '#fff'; G.lineWidth = 3.6; G.lineCap = 'round'; G.lineJoin = 'round'; G.stroke(); G.restore(); zone(id, x - 7, y - 7, s + 14, s + 14, fn); }
function tbtn(id, x, y, w, t, on, fn) { const h = 30; rr(x, y, w, h, 10, on ? GOLD : '#2b5560', INK, 2.5); tx(t, x + w / 2, y + h / 2, 13.5, on ? INK : '#fff', { al: 'center', max: w - 8 }); zone(id, x - 3, y - 5, w + 6, h + 10, fn); }
const tick = (x, y, s = 20) => { rr(x, y, s, s, s * .3, '#57a84c', INK, 2); G.strokeStyle = '#fff'; G.lineWidth = s * .15; G.lineCap = 'round'; G.beginPath(); G.moveTo(x + s * .25, y + s * .5); G.lineTo(x + s * .45, y + s * .7); G.lineTo(x + s * .76, y + s * .3); G.stroke(); };

// ---- hộp thoại, chép của game gốc ----
function openModal(m) { m.k = calm() ? 1 : 0; modals.push(m); khungBan(); twH(170, e => { m.k = e; }, 'back', true); }
const closeModal = () => { modals.pop(); khungBan(); };
function sheet(w, h, title, body) { return { w, h, title, body, draw(dt) { const k = this.k; phu(`rgba(8,18,24,${.6 * clamp(k, 0, 1)})`); zones = []; scrollers = []; const w0 = Math.min(this.w, W - 16), h0 = Math.min(typeof this.h === 'function' ? this.h(w0) : this.h, H - 12), x = (W - w0) / 2, y = (H - h0) / 2 + (1 - k) * 40; zone('mbg', -OX, -OY, W + OX * 2 + 99, H + OY * 2 + 99, this.lock ? null : closeModal, { snd: 0 }); panel(x, y, w0, h0, { r: 18 }); zone('mbd', x, y, w0, h0, null); if (this.title) tx(this.title, x + 18, y + 26, 21, RED, { f: 'd', max: w0 - 76 }); if (!this.lock) ibtn('mx', x + w0 - 42, y + 9, 32, 'x', closeModal, '#7b6a5c'); this.body(x, y, w0, h0, dt); } }; }
function ask(t, s, yes, fn, o = {}) { const m = sheet(420, w => 116 + lines(s, w - 40, 15).length * 20.7, t, (x, y, w, h) => { para(s, x + 20, y + 48, w - 40, 15); btn('no', x + 16, y + h - 58, (w - 42) / 2, 46, o.no || 'Thôi', () => { closeModal(); if (o.onNo) o.onNo(); }, { c: '#7b6a5c' }); btn('yes', x + 26 + (w - 42) / 2, y + h - 58, (w - 42) / 2, 46, yes, () => { closeModal(); fn(); }, { c: o.c || RED }); }); m.lock = o.lock; openModal(m); }

// có lỗi giữa trận: báo ra và luôn chừa đường đi tiếp
let vuongN = 0;
function vuong(e) {
  console.error(e); if (vuongN++ > 20) return; const f = scr; if (!f.dung || f.dead) { toast('Có lỗi nhỏ, tải lại trang nếu thấy lạ'); return; }
  f.dung(); modals = []; ask('Trận bị vướng', 'Game vấp một cái giữa trận. Trận thử nên không mất gì, đánh lại là được.', 'Đánh lại', () => danhLai(), { no: 'Về đầu', lock: 1, onNo: khungDau });
}

// ---- ô số khung hình ---- vẽ lại riêng một mẩu, nhiều nhất hai lần một giây
const FPS_W = 62, FPS_H = 22;
function oFps(x, y, nen) { KV.fo = { x, y, nen, lan: KV.lan }; const o = sanCo('so') || {}, n = o.fps > 0 ? Math.round(o.fps) : 0; KV.fs = n + (o.dangDo ? '+' : ''); if (!n && scr.name !== 'battle') return; rr(x, y, FPS_W, FPS_H, 11, 'rgba(20,14,18,.74)'); tx((n || '–') + ' FPS', x + FPS_W / 2, y + FPS_H / 2, 12.5, !n || !o.dangDo ? '#c9d2d6' : n >= 52 ? '#a8e88a' : n >= 34 ? '#ffd97a' : '#ff9a86', { al: 'center', max: FPS_W - 10 }); }
function veFps(dt) {
  if ((KV.ft += dt) < 500) return false; KV.ft = 0; const f = KV.fo, o = sanCo('so') || {}; if (!f || f.lan !== KV.lan || modals.length || scr.nk && scr.nk.mo) return false;
  if (KV.fs === (o.fps > 0 ? Math.round(o.fps) : 0) + (o.dangDo ? '+' : '')) return false;
  // cắt đúng mép điểm ảnh, không thì viền ô mòn dần sau mỗi lần vẽ
  const q = DPR * U, a = Math.floor((f.x - 2 + OX) * q), b = Math.floor((f.y - 2 + OY) * q), w = Math.ceil((FPS_W + 5) * q), h = Math.ceil((FPS_H + 5) * q), o4 = ROT ? [CV.width - b - h, a, h, w] : [a, b, w, h];
  G.save(); G.setTransform(1, 0, 0, 1, 0, 0); G.globalAlpha = 1; G.beginPath(); G.rect(...o4); G.clip(); G.clearRect(...o4); datGoc(); if (f.nen) f.nen(); oFps(f.x, f.y, f.nen); G.restore(); return true;
}

// ---- nhịp ---- vòng khung hình của trang gọi mỗi khung. Trả về true nếu lớp chữ vừa vẽ lại
function khungVe(t, dt) {
  dt = clamp(dt || 0, 0, 50); now += dt; if (!DOC) stepAnims(dt);
  if (scr.nhip && !DOC) scr.nhip(dt);
  if (toastS) { const a = toastS.t; if (a < 170 || a + dt > TOAST - 210) khungBan(); if ((toastS.t += dt) > TOAST) toastS = null; }
  const k = P && P.z && P.z.id !== 'san' ? pressed + '|' + P.moved + '|' + (P.sc ? P.sc.y.toFixed(1) : '') : ''; if (k !== KV.ky) { KV.ky = k; khungBan(); }
  if (DOC && scr.name !== 'loi') { if ((KV.dt += dt) < 32 && !KV.ban) return false; KV.dt = 0; }
  else if (!KV.ban && !KV.hd) return veFps(dt);
  KV.ban = false; KV.ft = 0; KV.lan++; zones = []; scrollers = []; scrollNow = null; datKhung();
  if (DOC && scr.name !== 'loi') { nhacXoay(); drawToast(); return true; }
  try { scr.draw(dt); if (modals.length) modals[modals.length - 1].draw(dt); drawToast(); } catch (e) { vuong(e); } return true;
}
// lớp chữ có đang cần khung hình không (chuyển động, ngón tay, thông báo đang hiện hoặc sắp tắt)
const khungCan = () => !!(KV.ban || KV.hd || P || DOC || toastS && (toastS.t < 170 || toastS.t > TOAST - 250));

// ---- cầm dọc: nhắc xoay, có nút cho game tự nằm ngang ----
function nhacXoay() {
  phu(DEEP); const cy = H * .36; G.save(); G.translate(W / 2, cy); G.rotate(calm() ? 1.57 : 1.57 * EASE.io(clamp((Math.sin(now * .0016) + 1) / 2, 0, 1))); rr(-62, -108, 124, 216, 20, PAPER, INK, 6); rr(-50, -90, 100, 180, 9, '#4fa79b', INK, 4); ico(G, 'la', -40, -40, 80); G.restore();
  tx('Đảo Lá 3D', W / 2, 46, 38, PAPER, { f: 'd', al: 'center', out: INK, max: W - 30 }); tx('Xoay ngang máy để chơi', W / 2, H * .64, 25, PAPER, { f: 'd', al: 'center', max: W - 30 }); para('Máy đang khoá xoay, hoặc ứng dụng không cho xoay? Bấm nút dưới rồi cầm ngang máy, game tự nằm ngang theo.', W / 2 - 150, H * .64 + 24, 300, 15, '#dfeeee', { al: 'center' });
  btn('ngang', W / 2 - 140, H - 96, 280, 58, 'Cho game nằm ngang', async () => { const r = await toanMan(); if (r < 2) setTimeout(() => { if (innerHeight > innerWidth) xoayMan(1); }, r ? 350 : 0); }, { size: 18, f: 'd' });
}

// ---- màn đầu: chữ ở góc và mép dưới, chừa giữa cho mấy con đang đứng ----
const CHAT = [['dep', 'Đẹp', 'đất có vân tay, bóng mềm, nét hơn'], ['nhe', 'Nhẹ', 'bớt nét, cho máy yếu hoặc đang nóng']];
const chatNay = () => sanCo('chat') === 'nhe' ? 'nhe' : 'dep';
// mức đang chạy thật. ha: sân tự hạ vì máy đuối, chứ không phải người chơi chọn
function mucNay() { const k = chatNay(), n = sanCo('nac') || 0, ha = (sanCo('haMuc') || 0) > KV.hm && n > 0; return { k, ha, ten: k === 'nhe' ? 'Nhẹ' : ha ? 'Đẹp −' + n : 'Đẹp' }; }
const datMuc = k => { sanGoi('datChat', k); KV.hm = sanCo('haMuc') || 0; khungBan(); };
const doiChat = k => { if (chatNay() !== k || mucNay().ha) datMuc(k); };
const bamMuc = () => datMuc(mucNay().ha || chatNay() === 'nhe' ? 'dep' : 'nhe'); // đang bị hạ thì lên lại Đẹp đủ nét, còn không thì đổi qua đổi lại
class ManDau {
  constructor() { this.name = 'dau'; this.e = calm() ? 1 : 0; this.xoayDuoc = 1; this.chonU = null; this.loi = ''; twH(380, k => { this.e = k; }); }
  che() { return [84, H - 86]; }
  nhip() { const c = sanCo('cam'), g = !!(c && c.daChinh); if (g !== this.g) { this.g = g; khungBan(); } }
  // chạm hai con đội mình để đổi chỗ đứng cho nhau
  chamSan(x, y) { const u = sanGoi('cham', ...pxNgang(x, y)); khungBan(); if (!u || !BT) { this.chonU = null; this.loi = ''; sanGoi('chon', null); return; } if (u.side) { openUnit(BT, u); return; } const v = this.chonU; if (v && v !== u) { this.loi = doiChoThu(v, u); this.chonU = null; sanGoi('chon', null); sfx('leaf'); return; } if (v === u) { this.chonU = null; this.loi = ''; sanGoi('chon', null); openUnit(BT, u); return; } this.chonU = u; this.loi = `[0${u.ten}] đang đứng ${lc(TEN_CHO[u.i])}. Chạm con khác của đội để đổi chỗ, chạm lại nó để đọc.`; sanGoi('chon', [u], 'ban'); say(this.loi.replace(/\[0|\]/g, '')); }
  draw() {
    zone('san', -OX, -OY, W + 2 * OX + 99, H + 2 * OY + 99, (x, y) => CU.laCham() && this.chamSan(x, y), { snd: 0, drag: (k, x, y) => { if (k === 'end' && CU.laCham()) this.chamSan(x, y); } });
    const e = this.e, x = 18, d = (1 - e) * 40; G.globalAlpha = clamp(e, 0, 1);
    tx('Đảo Lá 3D', x - d, 32, 38, PAPER, { f: 'd', out: INK, ow: 9 }); { const s = 'Trận thử, không ảnh hưởng gì tới bản lưu.', xt = x + tw_('Đảo Lá 3D', 38, 'd') + 16 - d; rr(xt, 21, tw_(s, 13.5) + 24, 26, 13, 'rgba(20,14,18,.72)'); tx(s, xt + 12, 34, 13.5, PAPER); } oFps(W - 8 - FPS_W, 8); { const l = gay(this.loi || 'Kéo để xoay sân, chụm hai ngón để phóng. Chạm hai con đội mình để đổi chỗ đứng.', W - 60, 13.5, '#ffe9a3')[0], c = l[l.length - 1], w = c[2] + tw_(c[0], 13.5, c[3] ? 'x' : 'b') + 24; rr(18 - d, 56, w, 25, 12.5, 'rgba(20,14,18,.72)'); veGay([l], 30 - d, 59, 13.5, 19); } if (this.g) nutGoc(W - 46, 40);
    const h = 60, y = H - 12 - h + d, bw = clamp(W * .27, 200, 260), w = Math.min(268, (W - 32 - bw - 26) / 2), nay = mucNay();
    CHAT.forEach(([k, t, s], i) => { const X = 16 + i * (w + 10), on = nay.k === k, dn = isP('ch' + k) ? 2 : 0, Y = y + dn; if (on) glowBox(X, Y, w, h, GOLD, .9); rr(X + 2, Y + 4 - dn, w, h, 14, 'rgba(12,20,24,.42)'); rr(X, Y, w, h, 14, on ? '#fff3d3' : '#d8ccb2', on ? GOLD : INK, on ? 4 : 3); tx(t, X + 15, Y + 20, 19, on ? RED : '#4a4540', { f: 'd' }); tx(on && nay.ha ? (k === 'dep' ? 'đang bị hạ nét, chạm để lên lại' : 'game tự hạ lúc nãy vì máy đuối') : s, X + 15, Y + 42, 12.5, INK, { f: 'b', max: w - 26 }); if (on) tick(X + w - 31, Y + 9, 21); else rr(X + w - 31, Y + 9, 21, 21, 7, '#efe6d0', '#8a7f70', 2); zone('ch' + k, X - 4, y - 8, w + 8, h + 18, () => doiChat(k)); });
    btn('vao', W - 16 - bw, y - 3, bw, h + 6, 'Vào trận', () => vaoTran3(), { size: 24, f: 'd' }); G.globalAlpha = 1;
  }
}
// đổi chỗ đứng của hai con: đội hình cho các trận sau cũng đổi theo. Chỗ đứng chưa có tác dụng gì trong luật
function doiChoThu(a, b) { const i = a.i, j = b.i; [DOI_TA[i], DOI_TA[j]] = [DOI_TA[j], DOI_TA[i]]; const x = SAN.con(a), y = SAN.con(b); if (x && y) { x.doiCho(j); y.doiCho(i); } else { a.i = j; b.i = i; } return `[0${a.ten}] sang ${lc(TEN_CHO[a.i])}, [0${b.ten}] sang ${lc(TEN_CHO[b.i])}.`; }
function khungDau() { modals = []; toastS = null; TS = 1; dungTran(); const b = taoTran(); scr = new ManDau(); datChe(); khungBan(); hamNong(b).catch(() => {}); }

// ---- không mở được 3D ---- kieu 'mat': đang chơi thì máy ngắt 3D, còn lại: máy không có WebGL2
class ManLoi {
  constructor(kieu) { this.name = 'loi'; this.mat = kieu === 'mat'; }
  draw() {
    const w = Math.min(W - 24, 500), s = this.mat ? 'Đang chơi thì máy lấy lại bộ nhớ hình, hay gặp khi mở nhiều ứng dụng một lúc. Bấm Thử lại để dựng lại sân, trận thử thì đánh lại từ đầu.' : 'Máy hoặc ứng dụng này không mở được 3D (nó cần WebGL2). Game 2D thì vẫn chơi bình thường.', m = this.mat ? 'Vẫn bị thì tắt bớt ứng dụng đang chạy, rồi mở trang này bằng Chrome.' : 'Muốn xem 3D thì mở trang này bằng Chrome, bản mới càng tốt.';
    drawScene(G, 'dao', 0, 0, W, H); phu('rgba(12,30,38,.5)'); const n1 = lines(s, w - 112, 15).length, n2 = lines(m, w - 112, 14, 'x').length, h = 60 + n1 * 21 + n2 * 20 + 78, x = (W - w) / 2, y = (H - h) / 2; panel(x, y, w, h, { r: 18 }); tx(this.mat ? '3D vừa bị ngắt' : 'Chưa mở được 3D', x + 20, y + 28, 23, RED, { f: 'd', max: w - 40 });
    ico(G, this.mat ? 'dien' : 'matnham', x + 18, y + 54, 58); let q = y + 52; q += para(s, x + 92, q, w - 112, 15, INK, { lh: 21 }) + 6; para(m, x + 92, q, w - 112, 14, '#2d6b4f', { f: 'x', lh: 20 });
    const hai = !this.mat && typeof veGame2D === 'function', bw = hai ? (w - 42) / 2 : w - 32; btn('lai', x + 16, y + h - 62, bw, 50, 'Thử lại', () => { if (typeof thuLai3D === 'function') thuLai3D(); else location.reload(); }, { size: 17, c: hai ? '#7b6a5c' : RED }); if (hai) btn('ve2d', x + 26 + bw, y + h - 62, bw, 50, 'Về game 2D', () => veGame2D(), { size: 17 });
  }
}
function khungLoi(kieu) { if (!SZ) resize(); khungNghe(); { const b = document.getElementById('boot'); if (b) b.remove(); } dungTran(); modals = []; toastS = null; scr = new ManLoi(kieu); say(kieu === 'mat' ? '3D vừa bị ngắt' : 'Chưa mở được 3D'); khungBan(); }

// ---- khởi động ----
function khungNghe() {
  if (khungNghe.on) return; khungNghe.on = true; const thu = f => e => { f(e); khungBan(); };
  addEventListener('resize', resize); CV.addEventListener('pointerdown', onDown); CV.addEventListener('pointermove', onMove); CV.addEventListener('pointerup', thu(onUp)); CV.addEventListener('pointercancel', thu(onUp)); CV.addEventListener('lostpointercapture', onLost); CU.nghe(); CV.addEventListener('contextmenu', e => e.preventDefault());
  // máy thu hồi bộ nhớ hình lúc chuyển ứng dụng: quay lại thì vẽ lại từ đầu
  const lai = () => { buong(); SZ = ''; resize(); khungBan(); }; CV.addEventListener('contextrestored', lai); addEventListener('blur', thu(buong)); addEventListener('pageshow', e => { if (e.persisted) lai(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) buong(); else lai(); });
  addEventListener('unhandledrejection', e => vuong(e.reason || new Error('promise')));
  addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (modals.length) { if (!modals[modals.length - 1].lock) closeModal(); } else { const z = zones.find(k => k.id === 'nkx') || zones.find(k => k.id === 'bq'); if (z) z.fn(); } khungBan(); });
}
async function khungBoot() {
  if (khungBoot.on) return; khungBoot.on = true; resize(); khungNghe();
  try { await Promise.race([Promise.all([document.fonts.load('20px Dela', 'Đảo Lá ạ'), document.fonts.load('600 20px "Be Vi"', 'Đảo ạ'), document.fonts.load('800 20px "Be Vi"', 'Đảo ạ')]), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
  if (scr.name === 'loi') return; const b = document.getElementById('boot'); if (b) b.remove(); khungDau();
}
