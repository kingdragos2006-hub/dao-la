// ===== Các màn ngoài trận và vòng lặp chính: khung ngang, thanh kho ở trên =====
let scr = { name: 'boot', draw() {} }, modals = [], trans = null;
function go(next) { if (typeof Nhac !== 'undefined' && Nhac.sanSang) try { Nhac.sanSang(next); } catch (_) {} if (trans && !trans.done) { trans.next = next; return; } modals = []; trans = { t: 0, next, done: false }; sfx('trang'); nudge(1200); }
function openModal(m) { m.k = 0; modals.push(m); sfx('mo'); tw(170, e => { m.k = e; }, 'back', true); if (m && m.nyModal && typeof Nhac !== 'undefined' && Nhac.may) try { Nhac.buoc(); } catch (_) {} }
const closeModal = () => { const m = modals.pop(); sfx('dong'); nudge(); if (m && m.nyModal && typeof Nhac !== 'undefined' && Nhac.may) try { Nhac.buoc(); } catch (_) {} };
// cảnh nền và màn quay về của từng loại trận
const scOf = at => at.canh ? daSc(at.canh) : at.do ? 'dao_d' : AREAS[STAGES[at.dem != null ? at.dem : at].a].sc + (at.dem != null ? '_d' : '');
const veScr = at => at.canh ? new DaScr() : at.do ? new ThuScr() : at.dem != null ? new MapScr(at.dem, 1) : new MapScr(at);
// chưa mở thì không vào trận được, dù bấm từ đâu; trả về câu nói còn thiếu gì, hoặc chuỗi rỗng
const chuaMo = at => at == null ? '' : at.canh ? (S.clear < DA_MO ? 'Cây Đa mở sau ải ' + STAGES[DA_MO - 1].ten : at.canh > S.tang + 1 ? 'Qua cành ' + (at.canh - 1) + ' trước đã' : '') : at.do ? (S.cd[at.do] ? '' : 'Giải câu đố của nó trước đã') : at.dem != null ? (demMo(S, at.dem) ? '' : 'Đêm ở đây chưa mở') : at > S.clear ? 'Qua ải ' + STAGES[at - 1].ten + ' trước đã' : '';
function vaoTran(at) { const c = chuaMo(at); if (c) return toast(c); try { go(NOI.man(at)); } catch (e) { vuong(e, at); } }
// có lỗi: ghi lại vài chữ để lần sau sửa, và luôn chừa đường cho người chơi đi tiếp
let vuongN = 0;
function vuong(e, at) {
  console.error(e); if (vuongN++ > 20) return;
  try { if (S) { S.nk.n++; S.nk.loi = (String(e && e.message || e) + ' @' + scr.name + ' ' + String(e && e.stack || '').split('\n').slice(1, 3).map(k => k.trim().replace(/https?:[^ )]*\//g, '')).join(' ')).slice(0, 220); commit(); } } catch (_) {}
  if (at == null && NOI.dang(scr)) at = scr.tran.at; if (at == null) { toast('Có lỗi nhỏ, tải lại trang nếu thấy lạ'); return; }
  const f = scr.tran ? scr : null; if (f) { f.dead = true; f.input = null; TS = 1; } modals = [];
  ask('Trận bị vướng', 'Game gặp lỗi giữa trận. Thú, đồ và lá đều còn nguyên.', 'Đánh lại', () => vaoTran(at), { no: 'Quay về', lock: 1, onNo: () => go(veScr(at)) });
}

// ---- nút nhỏ ----
const GLY = {
  // bánh răng cài đặt
  banhrang: g => { g.moveTo(23.5, 17); g.arc(17, 17, 6.5, 0, 6.29); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, c = Math.cos(a), d = Math.sin(a); g.moveTo(17 + c * 7.5, 17 + d * 7.5); g.lineTo(17 + c * 11, 17 + d * 11); } },
  'la-chay': g => { g.moveTo(15, 9); g.lineTo(8, 17); g.lineTo(15, 25); g.moveTo(8, 17); g.lineTo(26, 17); }, x: g => { g.moveTo(10, 10); g.lineTo(24, 24); g.moveTo(24, 10); g.lineTo(10, 24); }, plus: g => { g.moveTo(17, 9); g.lineTo(17, 25); g.moveTo(9, 17); g.lineTo(25, 17); },
  hoi: g => { g.moveTo(12, 13); g.bezierCurveTo(12, 6, 23, 6, 22.5, 13); g.bezierCurveTo(22, 17, 17, 16.5, 17, 20.5); g.moveTo(17, 25.6); g.lineTo(17, 25.8); }, rang: g => { for (const y of [10.5, 17, 23.5]) { g.moveTo(9, y); g.lineTo(25, y); } },
};
function ibtn(id, x, y, s, k, fn, c = '#2b6a78') { const d = isP(id) ? 2 : 0; rr(x, y + 3, s, s, s * .3, shade(c, -.4), INK, 2.5); rr(x, y + d, s, s, s * .3, c, INK, 2.5); veTuyetNut(x, y + d, s, s, s * .3, .72); G.save(); G.translate(x, y + d); G.scale(s / 34, s / 34); G.beginPath(); GLY[k](G); G.strokeStyle = '#fff'; G.lineWidth = 3.6; G.lineCap = 'round'; G.lineJoin = 'round'; G.stroke(); G.restore(); zone(id, x - 6, y - 6, s + 12, s + 12, fn); }
function tbtn(id, x, y, w, t, on, fn) { const h = 30; rr(x, y, w, h, 10, on ? GOLD : '#2b5560', INK, 2.5); tx(t, x + w / 2, y + h / 2, 13.5, on ? INK : '#fff', { al: 'center', max: w - 8 }); zone(id, x - 3, y - 5, w + 6, h + 10, fn, { snd: 'lat' }); }
const tick = (x, y, s = 20) => { rr(x, y, s, s, s * .3, '#57a84c', INK, 2); G.strokeStyle = '#fff'; G.lineWidth = s * .15; G.lineCap = 'round'; G.beginPath(); G.moveTo(x + s * .25, y + s * .5); G.lineTo(x + s * .45, y + s * .7); G.lineTo(x + s * .76, y + s * .3); G.stroke(); };
// khuôn mặt nhỏ của một con
function mat(id, evo, x, y, z, o = {}) { const pf = petFxOf(id, evo || 0); rr(x, y, z, z, z * .26, o.toi ? '#b9c4bd' : pf.c[3], o.v || INK, o.lw || 2.5); G.save(); G.beginPath(); G.roundRect(x + 1.5, y + 1.5, z - 3, z - 3, z * .22); G.clip(); if (!o.toi) { const rg = G.createRadialGradient(x + z / 2, y + z / 2, z * .06, x + z / 2, y + z / 2, z * .72); rg.addColorStop(0, '#fffef4'); rg.addColorStop(.55, pf.c[3]); rg.addColorStop(1, pf.c[1]); G.fillStyle = rg; G.fillRect(x, y, z, z); } if (o.toi) G.globalAlpha *= .55; drawArt(G, id, evo || 0, x + 1, y + 1, z - 2, { anim: !o.toi && z >= 34 ? 1 : 0, noFx: o.toi || z < 40, seed: x * .01 }); G.restore(); }

// ---- hộp thoại ----
function sheet(w, h, title, body) { return { w, h, title, body, draw(dt) { const k = this.k; G.fillStyle = `rgba(8,18,24,${.66 * clamp(k, 0, 1)})`; G.fillRect(0, 0, W, H); zones = []; scrollers = []; const w0 = Math.min(this.w, W - 16), h0 = Math.min(typeof this.h === 'function' ? this.h(w0) : this.h, H - 12), x = (W - w0) / 2, y = (H - h0) / 2 + (1 - k) * 40; this.box = { x, y, w: w0, h: h0 }; zone('mbg', 0, 0, W, H, this.lock ? null : closeModal, { snd: 0 }); panel(x, y, w0, h0, { r: 18, tet: 1 }); zone('mbd', x, y, w0, h0, null); if (this.title) tx(this.title, x + 18, y + 26, 21, RED, { f: 'd', max: w0 - 76 }); if (!this.lock) ibtn('mx', x + w0 - 42, y + 9, 32, 'x', closeModal, '#7b6a5c'); this.body(x, y, w0, h0, dt); } }; }
function ask(t, s, yes, fn, o = {}) { const m = sheet(420, w => 116 + lines(s, w - 40, 15).length * 20.7, t, (x, y, w, h) => { para(s, x + 20, y + 48, w - 40, 15); btn('no', x + 16, y + h - 58, (w - 42) / 2, 46, o.no || 'Thôi', () => { closeModal(); if (o.onNo) o.onNo(); }, { c: '#7b6a5c' }); btn('yes', x + 26 + (w - 42) / 2, y + h - 58, (w - 42) / 2, 46, yes, () => { closeModal(); fn(); }, { c: o.c || RED }); }); m.lock = o.lock; openModal(m); }
// ===== Bảng khắc hệ 12 hệ cân bằng: chạm một hệ xem khắc, bị khắc, kháng, vô hiệu =====
function veBangHe(x, y, w, h, st) {
  const co = new Set(heCo()), sel = BANG_HE[st.sel] ? st.sel : 'lua', E = EL[sel], zN = chuMin(12.2);
  const cot = w < 500 ? 2 : 3, lw = clamp(Math.round(w * (w < 620 ? .42 : .44)), 198, 336), rx = x + lw + 10, rw = w - lw - 10;
  // cột trái: 12 ô hệ gọn (6 hệ chưa có thú hiện mờ), xếp vừa vặn không cần cuộn trên hầu hết màn
  const gp = 5, hangL = Math.ceil(HE_IDS.length / cot), cw = (lw - 10 - gp * (cot - 1)) / cot, rh = clamp(Math.floor((h - 8 - gp * (hangL - 1)) / hangL), 38, 56), iz = Math.min(26, rh - 12);
  const fullL = hangL * (rh + gp) + 4;
  scrollBox(st.scL, x, y, lw, h, fullL, () => {
    HE_IDS.forEach((e, i) => {
      const X = x + 3 + (i % cot) * (cw + gp), Y = y + 3 + (i / cot | 0) * (rh + gp), on = sel === e, ok = co.has(e), ee = EL[e];
      G.save(); if (!ok && !on) G.globalAlpha *= .52;
      rr(X, Y, cw, rh, 10, on ? ee.l : ok ? '#f7ecd1' : '#ddd5c2', on ? GOLD : ok ? INK : '#8e8270', on ? 3.5 : 2);
      ico(G, e, X + 5, Y + (rh - iz) / 2, iz);
      tx(ee.ten, X + 9 + iz, Y + rh / 2, zN, on ? ee.d : INK, { max: cw - iz - 13 });
      G.restore();
      zone('bh_' + e, X - 1, Y - 1, cw + 2, rh + 2, () => { st.sel = e; st.el2 = null; st.scR.y = 0; say('Hệ ' + ee.ten + '. ' + ee.vi); }, { snd: 'lat', ten: 'Hệ ' + ee.ten, cau: ee.vi + (ok ? '' : ' (chưa có thú)'), ic: e });
    });
  });
  // cột phải: chi tiết hệ đang chọn (nếu mở từ thú song hệ thì hiện luôn bảng phòng thủ song hệ)
  rr(rx, y, rw, h, 12, '#fff6dd', INK, 2.5);
  const coSel = co.has(sel), hz = 40;
  rr(rx + 8, y + 5, 30, 30, 15, E.d, INK, 2.2); ico(G, sel, rx + 11.5, y + 8.5, 23);
  const nThu = coSel ? SP_IDS.filter(id => SPECIES[id].el === sel || SPECIES[id].el2 === sel).length : 0;
  const tagT = coSel ? nThu + ' thú' : 'Chưa có thú', tagW = tw_(tagT, zN) + 14;
  rr(rx + rw - tagW - 8, y + 9, tagW, 22, 11, coSel ? '#dcebc4' : '#e0d6c2', coSel ? '#57a84c' : '#9c8f78', 1.6);
  tx(tagT, rx + rw - tagW / 2 - 8, y + 20, zN, coSel ? '#23563f' : '#6b5d52', { al: 'center' });
  tx('Hệ ' + E.ten + (st.el2 ? ' / ' + EL[st.el2].ten : ''), rx + 45, y + 20, 17.5, E.d, { f: 'd', max: rw - 60 - tagW });
  G.fillStyle = 'rgba(42,24,32,.14)'; G.fillRect(rx + 10, y + hz, rw - 20, 1.5);
  const danhKhac = BANG_HE[sel].khac;
  const biKhac = HE_IDS.filter(a => el1(a, sel) > 1);
  const doKhang = HE_IDS.filter(a => { const m = el1(a, sel); return m < 1 && m > 0; });
  const danhKhang = BANG_HE[sel].khang;
  const mienVo = HE_IDS.filter(a => el1(a, sel) === 0);
  const danhVo = BANG_HE[sel].vo;
  const muc = (tieu, mau, ds, rong, q, idP) => {
    tx(tieu, rx + 11, q + 8, zN, mau, { max: rw - 22 }); q += 17.5;
    if (!ds.length) { tx(rong, rx + 15, q + 8, zN, '#7b6a5c', { f: 'b' }); return q + 19; }
    let X = rx + 11; const ch = 23.5, ic = 15;
    for (const e of ds) {
      const ee = EL[e], ok = co.has(e), pw = Math.ceil(ic + 13 + tw_(ee.ten, zN));
      if (X > rx + 11 && X + pw > rx + rw - 13) { X = rx + 11; q += ch + 3.5; }
      G.save(); if (!ok) G.globalAlpha *= .56;
      rr(X, q, pw, ch, 8.5, ee.l, ok ? INK : '#8e8270', ok ? 1.8 : 1.4);
      ico(G, e, X + 4, q + (ch - ic) / 2, ic);
      tx(ee.ten, X + ic + 6.5, q + ch / 2, zN, ee.d);
      G.restore();
      zone(idP + e, X - 1, q - 1, pw + 2, ch + 2, () => { st.sel = e; st.el2 = null; st.scR.y = 0; }, { snd: 'lat', ten: 'Hệ ' + ee.ten, cau: ee.vi + (ok ? '' : ' (chưa có thú)'), ic: e });
      X += pw + 4.5;
    }
    return q + ch + 5.5;
  };
  scrollBox(st.scR, rx + 2, y + hz + 3, rw - 6, h - hz - 7, st.full || 240, () => {
    let q = y + hz + 5;
    if (st.el2 && BANG_HE[st.el2]) { q += veKhacThu(null, rx + 10, q, rw - 20, sel, st.el2, { all: 1 }) + 8; }
    q = muc('Đánh khắc (×1,25):', '#2d6b4f', danhKhac, 'Không khắc hệ nào', q, 'bh1_');
    q = muc('Bị khắc (×1,25):', '#b0331f', biKhac, 'Không bị hệ nào khắc', q, 'bh2_');
    q = muc('Kháng khi đỡ (×0,8):', '#245a70', doKhang, 'Không kháng hệ nào', q, 'bh3_');
    q = muc('Đánh bị kháng (×0,8):', '#6d5748', danhKhang, 'Không bị hệ nào kháng', q, 'bh4_');
    if (mienVo.length || danhVo.length) {
      if (mienVo.length) q = muc('Miễn nhiễm khi đỡ (×0):', '#6e2c4a', mienVo, '', q, 'bh5_');
      if (danhVo.length) q = muc('Đánh vô hiệu (×0):', '#6e2c4a', danhVo, '', q, 'bh6_');
    } else {
      tx('Vô hiệu (×0):', rx + 11, q + 8, zN, '#6e2c4a'); tx('Không có', rx + 11 + tw_('Vô hiệu (×0): ', zN), q + 8, zN, '#7b6a5c', { f: 'b' }); q += 19;
    }
    const lu = 'Song hệ khi đỡ: khắc cả 2 hệ ×2, kháng cả 2 hệ ×0,5, 1 khắc 1 kháng ×1, chỉ cần 1 hệ vô hiệu là ×0. Tính theo hệ ghi trên chiêu: một con có thể có chiêu thuộc nhiều hệ.';
    const lh = lines(lu, rw - 32, zN, 'b').length * (zN * 1.32) + 10;
    rr(rx + 10, q + 2, rw - 20, lh, 9, '#ecdcb8', '#c9b07c', 1.5);
    para(lu, rx + 16, q + 7, rw - 32, zN, '#4b3a3c', { lh: zN * 1.32 });
    q += lh + 8;
    st.full = q - (y + hz + 3);
  });
  if (st.scR.max > 0) { const vh = h - hz - 7, k = vh * vh / (vh + st.scR.max); rr(rx + rw - 7, y + hz + 3 + (vh - k) * st.scR.y / st.scR.max, 3.5, k, 2, 'rgba(90,60,40,.45)'); }
}
function bangHeSheet(chon, el2 = null) {
  const st = { sel: BANG_HE[chon] ? chon : 'lua', el2: BANG_HE[el2] ? el2 : null, scL: { y: 0 }, scR: { y: 0 }, full: 240 };
  openModal(sheet(780, 520, 'Bảng khắc hệ (12 hệ)', (x, y, w, h) => {
    veBangHe(x + 12, y + 48, w - 24, h - 58, st);
  }));
}
/* Cách chơi: sáu tab, có riêng tab Bảng khắc hệ 12 hệ và tab Công thức chi tiết. Tab cuối là bảng nghĩa của mọi hình trong game */
const GIUP = () => [
  { id: 'gp0', k: 'danh', ten: 'Trận', tat: 'Trận', d: [
    ['vd', 'Mỗi thú tự chờ tới lượt mình. Tốc càng cao thì chờ càng ngắn, tỉ lệ thuận trực tiếp với Tốc (Tốc gấp đôi thì số lượt gấp đôi). Cột hình bên trái là thứ tự các lượt sắp tới.'], ['kn_', 'Chạm icon kỹ năng ở góc dưới phải để chọn ra đòn; nhấn giữ lên icon để xem mô tả chi tiết và loại kỹ năng. Bị động tự chạy, không cần bấm.'], ['khoa', `Kỹ năng ô 1 dùng tự do mỗi lượt; ô 2 mở ở cấp ${KN_MO[1]}, ô 3 mở ở cấp ${KN_MO[2]}. Tuỳ loài, kỹ năng có lượt chờ hồi, dùng theo suất nạp, trả máu/tốn nộ, đổi dáng, gài bẫy, tích/xả dấu hoặc nối chuỗi.`], ['no', `Đủ 100 nộ sẽ tung được chiêu cuối (riêng Mực Một Nắng chỉ cần 75 nộ), dùng xong nộ về 0. Mỗi lần dùng kỹ năng khác hoặc Nghỉ được +${NO_DUNG} nộ, bị đánh trúng được +${NO_BI} nộ.`],
    ['len', 'Khắc hệ 12 hệ cân bằng: khắc ×1,25 (song hệ khắc cả 2 là ×2), kháng ×0,8 (cả 2 là ×0,5), 1 khắc 1 kháng là ×1, vô hiệu là ×0 (0 sát thương và không gây hiệu ứng xấu). Đòn mở đầu (ô 1) không tính hệ nên luôn ×1.'], ['tui', 'Mỗi lượt được dùng 1 món quà quê mà không mất lượt đánh. Bảo vật làng tự nạp theo điều kiện riêng, đủ mức sẽ tự kích hoạt cho cả đội.'], ['dep', 'Trên sân 3D, kéo tay để xoay góc nhìn, chụm hai ngón để phóng to/thu nhỏ. Máy nóng có thể chuyển hình nhẹ hoặc tắt 3D trong Cài đặt.'], ['nk', 'Nhật ký trận ghi rõ từng đòn đánh, hiệu ứng và phép tính chi tiết để bạn dễ theo dõi.'],
    ['sat', 'Mỗi chiêu ghi rõ đánh bằng chỉ số nào: Công, Phép, Giáp, Kháng, Tốc, Máu, có khi hai thứ cộng lại. Đòn bị Giáp hoặc Kháng của địch cản bớt, sau đó nhân dồn khắc hệ, chí mạng (×1,5), các hiệu ứng và dao động ±5%. Xem đầy đủ ở tab Công thức.'], ['ngay', `Từ lượt thứ ${HOT} của trận (Nắng gắt), cứ mỗi ${HOT_BUOC} lượt mọi đòn gây thêm 20% sát thương để trận sớm ngã ngũ.`]] },
  { id: 'gp4', k: 'len', ten: 'Khắc hệ', tat: 'Hệ' },
  { id: 'gp5', k: 'so', ten: 'Công thức', tat: 'Tính', d: [
    ['sat', 'Sát thương gốc cộng từ mọi chỉ số ghi trong chiêu. Ví dụ “80% Công + 30% Tốc” thì lấy 80% Công + 30% Tốc của thú ra chiêu, tính theo chỉ số lúc đánh (đang Chậm thì phần Tốc cũng giảm). Hồi máu và khiên ghi kèm chỉ số thì cũng cộng thêm như vậy.'], ['giap', 'Chiêu ghi “trừ theo Giáp” bị Giáp cản, ghi “trừ theo Kháng” bị Kháng cản: phần lọt qua = Sức / (Sức + Giáp), với Sức là chỉ số chiêu dùng (nhiều chỉ số thì lấy trung bình theo tỉ lệ góp). Hai số ngang nhau thì sát thương còn một nửa. Nứt giáp và Xuyên giáp được trừ trước khi chia.'],
    ['chi', 'Sau Giáp/Kháng, sát thương nhân nối tiếp Khắc hệ, Hăng, Cay mắt (mức tuỳ con gây ra), bị động, bộ đồ, duyên, luật ải và Nắng gắt. Tỉ lệ chí mạng cơ bản là 8%, nổ chí mạng nhân ×1,5. Mỗi nhát dao động ngẫu nhiên ±5% (×0,95 tới ×1,05), tối thiểu 1 (trừ Vô hiệu ×0 hoặc Né là 0).'],
    ['khien', `Khiên đỡ sát thương trước khi trừ máu, cộng dồn tối đa ${KHIEN_TRAN}% máu tối đa. Kỹ năng Phá khiên và Xoá hiệu ứng tốt chạy trước khi tính sát thương. Hút máu tính theo máu mất thật (không tính phần bị khiên đỡ); Bỏng (mức tuỳ con gây ra, có Phích Hoa thì thêm 3%) và Độc (4% mỗi lớp, tối đa 3 lớp) đốt xuyên qua khiên, cộng cả lại mỗi lượt mất tối đa ${MAT_TRAN}% máu.`],
    ['f_uot', 'Đòn hệ Điện đánh địch đang Ướt tăng thêm +30% sát thương. Ướt dập tắt Bỏng ngay; đang Ướt dính Bỏng thì mất Ướt và không bị Bỏng. Sau khi mất lượt vì Tê hoặc tỉnh Ngủ gật, mục tiêu miễn Tê và Ngủ gật 2–3 lượt; Trùm có sẵn 50% kháng Tê và Ngủ gật. Đẩy cuối hàng chờ không thể đẩy 2 lần liên tiếp.'],
    ['toc', 'Tốc hiệu dụng = Tốc × (100% − mức Chậm) × (100% + mức Lộng gió). Khoảng chờ giữa hai lượt tỉ lệ nghịch trực tiếp với Tốc hiệu dụng, nên Tốc gấp đôi sẽ đi số lượt gấp đôi (luật Gió ngược đảo ngược tỉ lệ cho thú chậm đi nhiều hơn).'],
    ['no', `Trần nộ là ${NO_MAX} (Tàu Đêm Sáng Đèn gom bể nộ chung lên 150). Chiêu cuối tốn ${NO_MAX} nộ (riêng Mực Một Nắng chỉ cần 75 nộ). Dùng kỹ năng ô 1–3 hoặc Nghỉ được +${NO_DUNG} nộ; bị đánh trúng được +${NO_BI} nộ (mỗi lượt kỹ năng trúng tính 1 lần).`],
    ['can', `Mọi thú đều có ${DIEM_ST} điểm gốc (Máu 5 đổi 1). Máu, Công, Phép, Giáp, Kháng nhân (16 + cấp) / 26 và tăng thêm +20% khi tiến hoá; riêng Tốc nhân (0,8 + 0,02 × cấp) và tăng +10% khi tiến hoá. Thú câu đố đạt cấp ${EVO_LV} tự lớn ngang thú tiến hoá.`],
    ['suu', 'Thứ tự cộng chỉ số: tổng % từ trang bị, thưởng bộ, duyên và bị động đội được cộng dồn rồi nhân vào chỉ số theo cấp; Sưu tập được cộng thẳng sau cùng. Ở Đảo Đêm, thưởng duyên còn một nửa (nộ làm tròn lên), còn Sưu tập giữ nguyên 100%.'],
    ['do', `Trang bị có 4 bậc phẩm chất (mỗi bậc tăng thêm 20% dòng chính), rèn tối đa +${GEAR_CAP}. Cứ mỗi ${GEAR_MOC} cấp (+3, +6, +9, +12) sẽ mở thêm dòng phụ (tối đa ${SUB_CAP} dòng) hoặc tăng một dòng đang có; từ +${GEAR_DA + 1} cần đá mài.`],
    ['luc', 'Lực chiến = (Máu / 5 + Công + Phép + Giáp + Kháng + Tốc) × (1 + 3% cho mỗi mốc thưởng bộ đồ ngoài chỉ số). Với Trùm, mọi hiệu ứng tính theo % máu (hồi máu, khiên, Bỏng, Độc, luật ải) đều tính theo máu gốc chưa nhân hệ số trùm.']] },
  { id: 'gp1', k: 'thu', ten: 'Nuôi thú', tat: 'Thú', d: [
    ['can', `Mọi thú, mọi nhánh tiến hoá đều có đúng ${DIEM_ST} điểm chỉ số gốc (máu tính 5 đổi 1), nên thú nào cũng mạnh ngang nhau, chỉ khác lối đánh.`], ['exp', 'Thắng hay thua trận đều có kinh nghiệm lên cấp; các thú đang ở nhà vẫn nhận một nửa kinh nghiệm.'], ['lon', `Đạt cấp ${EVO_LV} và có ${GIA_LON} hổ phách sẽ tiến hoá (tăng ${Math.round((EVO_MUL - 1) * 100)}% chỉ số chính và 10% Tốc; thú câu đố đạt cấp ${EVO_LV} tự lớn). Bạn được chọn 1 trong 2 nhánh với bị động và chiêu cuối khác nhau, sau này vẫn đổi nhánh được.`], ['duyen', 'Duyên đôi: chỉ cần sở hữu đủ cặp 2 thú (ngồi nhà cũng tính), cả 2 thú đó lập tức được cộng sức mạnh. Cả 2 cùng nâng cấp/thân mật/tiến hoá sẽ tăng bậc duyên (ở Đảo Đêm duyên còn một nửa).'], ['suu', 'Sưu tập: mỗi loài thú bạn đã có cộng thẳng cho toàn bộ thú của bạn (Máu +5, Công và Phép +1, Giáp và Kháng +1, hoặc Tốc +1), cộng cố định sau khi tính đồ và duyên, giữ nguyên ở Đảo Đêm.'], ['vt_muinhon', 'Nhãn vai trò: mỗi dạng thú có một nhãn (Mũi Nhọn, Quét Sân, Phá Đám, Lá Chắn, Chăm Đàn, Tiếp Lửa) giúp lọc và xếp đội nhanh hơn, không đổi sức mạnh.'],
    ['than', 'Thân mật tăng lên khi đi trận, chơi Trốn Tìm hoặc cho ăn quà quê (chạm hoặc kéo thả quà vào mặt thú; trúng món mê tăng gấp đôi).'], ['xep', 'Đội hình có 3 chỗ đứng (trái, giữa, phải): có thể kéo thả trực tiếp thú, đồ và quà quê để xếp đội hình nhanh. Hiện tại chỗ đứng chưa ảnh hưởng tới kết quả trận.'], ['do', 'Mỗi thú đeo 3 món (Vòng, Áo, Guốc), đủ 2 hoặc 3 món cùng bộ có thêm sức mạnh. Rèn mỗi 3 cấp (+3, +6, +9, +12) sẽ thêm hoặc tăng dòng phụ; từ +7 cần đá mài. Ghép 3 món cùng bậc để lên bậc cao hơn.']] },
  { id: 'gp2', k: 'dat_', ten: 'Khắp đảo', tat: 'Đảo', d: [
    ['tron', `Chế độ bắt thú gồm 3 bước: úp mặt đếm (hé lá nhìn trộm lúc con canh nhắm mắt), nghe tiếng kêu đi tìm, rồi bấm dấu guốc chạy đua về gốc đa (${AREAS.map((A, i) => A.ten + ' ' + tronBuoc(i)).join(', ')} bước). Bắt trúng con đã có sẽ đổi thành hổ phách.`], ['loa', 'Khi chơi Trốn Tìm nên bật tiếng: âm thanh kêu lệch trái hay phải giúp bạn đoán đúng vị trí con thú đang nấp.'], ['cau', `Có ${DO_IDS.length} thú câu đố (xem trong mục Thú). Thắng 1 trận đáp ứng đúng điều kiện câu đố thì nó sẽ chịu ra đấu; thắng nó là về đội.`], ['dem', 'Hạ trùm của vùng nào thì mở Đảo Đêm vùng đó: mỗi ải có 1 luật riêng, giới hạn cấp/đồ của đội, duyên còn một nửa (Sưu tập giữ nguyên), chỉ mang 1 món quà và có 3 ấn son để chinh phục.'], ['da', `Qua ải ${DA_MO} sẽ mở Cây Đa leo cành vô hạn. Mỗi cành có một kiểu thời tiết gồm cả mặt lợi và mặt hại cho hai bên, thua không mất gì.`], ['chua', 'Thú, đồ hay bảo vật chưa sở hữu đều có thể bấm xem trước đầy đủ chỉ số và chỗ kiếm ngay trong mục của nó.']] },
  { id: 'gp3', k: 'chu', ten: 'Nghĩa của hình', tat: 'Hình' }];
const NGHIA = { ten: ['Chỉ số', 'Trong trận', 'Đánh ai', 'Đồ và quà', 'Trên đảo'], l: [['cap', 'exp', 'lon', 'mau', 'cong', 'phep', 'giap', 'khang', 'toc', 'chi', 'can', 'luc', 'than'], ['no', 'khien', 'hoi', 'hut', 'sat', 'nhe', 'ket', 'xuyen', 'pha', 'sach', 'xau', 'guc', 'cuoi', 'dau', 'set', 'net', 'vd', 'luot', 'len', 'xuong', 'vohieu', 'vohe', ...Object.keys(FX).map(f => 'f_' + f)], ['dich', 'dich2', 'dich3', 'ngau', 'minh', 'ban', 'ban3', 'yeu'], ['xu', 'ho', 'la', 'mai', 'tui', 'd_vong', 'd_ao', 'd_guoc', 'bua', 'doi', 'ghep', 'ban_', 'tot', 'dongm', 'dongt'], ['tron', 'da', 'duyen', 'suu', ...VT_IDS.map(vtBT), 'v0', 'v1', 'v2', 'dem', 'trum', 'cau', 'son', 'xx', 'mat', 're', 'keu']] };
function help(tab = 0, chonHe = 'lua') {
  const T = GIUP(), sc = T.map(() => ({ y: 0 })), bhSt = { sel: BANG_HE[chonHe] ? chonHe : 'lua', scL: { y: 0 }, scR: { y: 0 }, full: 240 }; let cur = Number.isInteger(tab) && tab >= 0 && tab < T.length ? tab : 0;
  openModal(sheet(780, 560, '', (x, y, w, h) => {
    hangTab(x + 14, y + 10, T.map((t, i) => ({ id: t.id, k: t.k, ten: t.ten, tat: t.tat, on: i === cur, fn: () => { cur = i; } })), { h: 38, max: w - 76 });
    const Y = y + 58, hh = h - 68, m = sc[cur], curId = T[cur].id;
    if (curId === 'gp4') { veBangHe(x + 12, Y, w - 24, hh, bhSt); return; }
    if (curId !== 'gp3') {
      const cw = w - 36;
      scrollBox(m, x + 6, Y, cw + 18, hh, m.full || 900, () => { let q = Y + 2; for (const [k, t] of T[cur].d) { const n = Math.max(36, para(t, x + 62, q + 3, cw - 56, 14.5) + 6); rr(x + 16, q, 36, 36, 10, '#ecdcb8', INK, 2); veHinh(G, k, x + 20, q + 4, 28, INK); q += n + 8; } m.full = q - Y + 8; });
    } else scrollBox(m, x + 6, Y, w - 14, hh, m.full || 900, () => {
      const n = Math.max(2, Math.floor((w - 40) / 176)), o = (w - 40) / n; let q = Y;
      NGHIA.l.forEach((l, j) => { tx(NGHIA.ten[j], x + 18, q + 12, 16, '#8e2320', { f: 'd' }); q += 28; l.forEach((k, i) => { const X = x + 18 + (i % n) * o, B = nghiaBT(k), Q = q + (i / n | 0) * 34; veHinh(G, k, X, Q, 27, INK); tx(B[1], X + 34, Q + 14, 13.5, INK, { f: 'b', max: o - 40 }); if (B[2]) goi(X - 2, Q - 3, o - 4, 34, B[1], B[2], hinhBT(k)); }); q += Math.ceil(l.length / n) * 34 + 12; }); m.full = q - Y + 6;
    });
  }));
}
const NHO_AM = { nh: 6, tg: 8 }; // mức để bật lại khi chạm vào hình loa
/* Cài đặt: hai thanh tiếng, năm công tắc, ba nút. f: màn trận đang đánh (nếu mở trong trận), lúc đó hàng nút dưới là Cách chơi, Đánh tiếp, Thoát trận */
function settings(f) {
  openModal(sheet(620, 300, 'Cài đặt', (x, y, w, h) => {
    const w2 = (w - 50) / 2, w3 = (w - 36 - 24) / 3, O = (i, n, ww, Y, hh) => [x + 18 + (i % n) * (ww + (n === 2 ? 14 : 12)), Y + (i / n | 0) * hh];
    // thanh kéo to nhỏ: kéo hoặc chạm vào thanh để chỉnh, chạm vào hình để tắt hay bật lại; cuối hàng Nhạc là nút tròn đổi bộ nhạc Đông Ấm / Gió Đảo
    const keo = (i, k, bt, v) => {
      const [X, q] = O(i, 2, w2, y + 48, 50), coBn = k === 'nh', rw = coBn ? w2 - 50 : w2, a = X + 58, b = X + rw - 44, cy = q + 22, dat = X1 => { const n = clamp(Math.round((X1 - a) / (b - a) * 10), 0, 10); if (n === (k === 'nh' ? Am.mucNhac() : Am.mucTieng())) return; Am.dat(k, n); if (k === 'tg') sfx('chon'); };
      rr(X, q, rw, 44, 12, '#ecdcb8', INK, 2); G.save(); if (!v) G.globalAlpha = .45; ico(G, hinhBT(bt), X + 9, cy - 15, 30); G.restore(); if (!v) { G.strokeStyle = '#c43d2b'; G.lineWidth = 4; G.lineCap = 'round'; G.beginPath(); G.moveTo(X + 11, cy + 13); G.lineTo(X + 37, cy - 13); G.stroke(); }
      rr(a - 6, cy - 6, b - a + 12, 12, 6, '#a69a88', INK, 2.5); if (v) rr(a - 6, cy - 6, (b - a) * v / 10 + 12, 12, 6, '#57a84c', INK, 2.5); G.beginPath(); G.arc(a + (b - a) * v / 10, cy, 12, 0, 7); G.fillStyle = '#fff'; G.fill(); G.lineWidth = 2.5; G.strokeStyle = INK; G.stroke(); tx(v, X + rw - 21, cy, 15, v ? INK : '#8e2320', { al: 'center' });
      zone('am' + k, X, q, rw, 44, X1 => { if (X1 < a - 10) { if (v) NHO_AM[k] = v; Am.dat(k, v ? 0 : NHO_AM[k]); if (k === 'tg') sfx('chon'); } else dat(X1); commit(); }, { snd: k === 'nh' ? 'tap' : 0, ten: BTG[bt][1], cau: v ? 'Mức ' + v + ' trên 10' : 'Đang tắt', ic: hinhBT(bt), drag: (viec, X1) => { if (viec !== 'cancel') dat(X1); if (viec === 'end' || viec === 'cancel') commit(); } });
      if (coBn) {
        const bx = X + w2 - 44, bn = typeof Nhac !== 'undefined' ? Nhac.boNhac() : 'thu', dn = isP('ambn') ? 1.5 : 0;
        const bg = bn === 'thu' ? '#c98412' : bn === 'dg' ? '#2b5d7a' : '#3d8b57';
        G.save(); if (!v) G.globalAlpha = .48;
        rr(bx, q + dn, 44, 44, 22, bg, INK, 2.5);
        if (bn === 'thu') {
          // nốt nhạc đôi màu kem sáng (Hòa Tấu CC0)
          const cx0 = bx + 22, cy0 = q + 22 + dn;
          G.strokeStyle = '#fff9e6'; G.fillStyle = '#fff9e6'; G.lineWidth = 2.6; G.lineCap = 'round'; G.lineJoin = 'round';
          G.beginPath(); G.moveTo(cx0 - 4, cy0 + 6); G.lineTo(cx0 - 4, cy0 - 7); G.lineTo(cx0 + 8, cy0 - 10); G.lineTo(cx0 + 8, cy0 + 3); G.stroke();
          G.beginPath(); G.ellipse(cx0 - 7.5, cy0 + 6.5, 4.2, 3.1, -.3, 0, 7); G.fill();
          G.beginPath(); G.ellipse(cx0 + 4.5, cy0 + 3.5, 4.2, 3.1, -.3, 0, 7); G.fill();
        } else if (bn === 'dg') {
          // bông tuyết 6 cánh (Đông Ấm)
          const cx0 = bx + 22, cy0 = q + 22 + dn;
          G.strokeStyle = '#e8f7ff'; G.lineWidth = 2.4; G.lineCap = 'round';
          for (let g = 0; g < 6; g++) {
            const an = g * Math.PI / 3, dx = Math.cos(an), dy = Math.sin(an);
            G.beginPath(); G.moveTo(cx0, cy0); G.lineTo(cx0 + dx * 12, cy0 + dy * 12);
            const mx = cx0 + dx * 7.2, my = cy0 + dy * 7.2;
            G.moveTo(mx, my); G.lineTo(mx + Math.cos(an + .65) * 4.4, my + Math.sin(an + .65) * 4.4);
            G.moveTo(mx, my); G.lineTo(mx + Math.cos(an - .65) * 4.4, my + Math.sin(an - .65) * 4.4);
            G.stroke();
          }
          G.fillStyle = '#fff'; G.beginPath(); G.arc(cx0, cy0, 2.3, 0, 7); G.fill();
        } else ico(G, 'la', bx + 7, q + 7 + dn, 30);
        G.restore();
        const ke = bn === 'thu' ? 'dg' : bn === 'dg' ? 'goc' : 'thu';
        const tenBn = bn === 'thu' ? 'Nhạc: Hòa Tấu' : bn === 'dg' ? 'Nhạc: Đông Ấm' : 'Nhạc: Gió Đảo';
        const cauBn = bn === 'thu' ? 'Bộ nhạc thu thật kết hợp tiếng chim dế. Chạm để đổi sang Đông Ấm' : bn === 'dg' ? 'Bộ nhạc mùa đông tự soạn. Chạm để đổi sang Gió Đảo' : 'Bộ nhạc gốc tự soạn. Chạm để đổi sang Hòa Tấu';
        zone('ambn', bx, q, 44, 44, () => {
          S.opt.bn = ke; commit();
          if (typeof Nhac !== 'undefined' && Nhac.doiBo) try { Nhac.doiBo(); } catch (e) {}
          toast(ke === 'thu' ? 'Bộ nhạc: Hòa Tấu' : ke === 'dg' ? 'Bộ nhạc: Đông Ấm' : 'Bộ nhạc: Gió Đảo');
        }, { ten: tenBn, cau: cauBn, ic: bn === 'goc' ? 'la' : 'i_nhac' });
      }
    };
    keo(0, 'nh', 'nhac', Am.mucNhac()); keo(1, 'tg', 'loa', Am.mucTieng());
    // công tắc. id giữ số cũ, bộ thử đang gọi theo
    const cong = (i, id, bt, ten, cau, on, fn, hu) => {
      const [X, q] = O(i, 3, w3, y + 100, 54); rr(X, q, w3, 46, 12, on && !hu ? '#d9ebc4' : '#ecdcb8', INK, 2); G.save(); if (hu) G.globalAlpha = .45; ico(G, hinhBT(bt), X + 9, q + 8, 30); G.restore(); const X1 = X + w3 - 58;
      const l = lines(ten, w3 - 108, 12.5, 'b').slice(0, 2); l.forEach((t, j) => tx(t, X + 45, q + 23 + (j - (l.length - 1) / 2) * 15, 12.5, INK, { f: 'b', max: w3 - 106 }));
      if (hu) ico(G, 'khoa', X1 + 15, q + 10, 26); else { rr(X1, q + 9, 50, 28, 14, on ? '#57a84c' : '#a69a88', INK, 2.5); G.beginPath(); G.arc(X1 + (on ? 36 : 14), q + 23, 9.5, 0, 7); G.fillStyle = '#fff'; G.fill(); G.lineWidth = 2.5; G.strokeStyle = INK; G.stroke(); }
      zone(id, X, q - 2, w3, 50, hu ? () => toast(hu) : fn, { ten, cau: hu || cau, ic: hinhBT(bt) });
    };
    const d3 = Tran3D.coGL();
    cong(0, 'st2', tocNay()[2], 'Tốc độ: ' + tocNay()[1], 'Chạm để đổi Chậm, Vừa, Nhanh', S.opt.spd !== 1, f ? () => NOI.tocDo() : tocKe);
    cong(1, 'st3', 'tu', 'Tự đánh', 'Đội tự chọn kỹ năng', f ? f.auto : S.opt.auto, f ? () => f.toggleAuto() : () => { S.opt.auto = S.opt.auto ? 0 : 1; commit(); });
    cong(2, 'st6', 'dep', 'Hình 3D', d3 && Tran3D.loi > 1 ? Tran3D.chu() : 'Bản đồ đảo, trận đánh và mục Thú, tắt nếu máy nóng', d3 && S.opt.b3 !== 0, () => { S.opt.b3 = S.opt.b3 === 0 ? 1 : 0; Tran3D.loi = Thu3D.hong = Xem3D.hong = Dao3D.hong = 0; if (S.opt.b3 === 0) Dao3D.dong(); commit(); }, !d3 ? Tran3D.chu() : f ? 'Đang đánh dở, ra khỏi trận rồi mới đổi được' : 0);
    cong(3, 'st4', 'so', 'Nhật ký có cách tính', 'Mỗi dòng nhật ký kèm phép tính', S.opt.ct !== 0, () => { S.opt.ct = S.opt.ct === 0 ? 1 : 0; commit(); });
    cong(4, 'st5', 'xoay', 'Tự nằm ngang', 'Khi máy không tự xoay', XOAYV, () => datXoay(!XOAYV));
    cong(5, 'st7', 'tet_', 'Không khí Tết', 'Hoa đào, đèn lồng, pháo hoa trên đảo và các màn. Tắt thì game như thường, không đổi luật', tetOn(), () => { S.opt.tet = tetOn() ? 0 : 1; commit(); });
    const am = Am.hong > 2, coLog = !f && typeof moCapNhat === 'function'; ico(G, am ? 'i_loa' : 'i_luu', x + 20, y + 210, 18); tx(am ? 'Máy này không mở được tiếng, thử tải lại trang.' : saveNote(), x + 43, y + 219, 12.5, am ? '#8e2320' : '#5d4a48', { f: 'b', max: w - (coLog ? 196 : 66) });
    if (coLog) {
      const lw0 = 122, lx0 = x + w - 18 - lw0, ly0 = y + 205, d0 = isP('cnlog') ? 1.5 : 0;
      rr(lx0, ly0 + d0, lw0, 28, 9, '#c98412', INK, 2);
      ico(G, 'nhatky', lx0 + 6, ly0 + 4 + d0, 20);
      tx('Cập nhật', lx0 + 30, ly0 + 14 + d0, 13, '#fff', { max: lw0 - 36 });
      zone('cnlog', lx0 - 4, ly0 - 6, lw0 + 8, 40, () => { closeModal(); moCapNhat(CAP_NHAT[0], 1); }, { ten: 'Nhật ký cập nhật', cau: 'Đọc bản cập nhật mới nhất và tất cả các bản trước', ic: 'nhatky' });
    }
    const by = y + h - 60; btn('hp2', x + 18, by, w3, 48, 'Cách chơi', () => { closeModal(); help(); }, { k: 'sach_', size: 15, c: '#3d8b57' });
    if (f) { btn('tiep', x + 30 + w3, by, w3, 48, 'Đánh tiếp', closeModal, { k: 'danh', size: 15, c: '#2b6a78' }); btn('thoat', x + 42 + w3 * 2, by, w3, 48, 'Thoát trận', () => { closeModal(); NOI.hoiBo(f.tran, () => f.quit()); }, { k: hinhBT('thua'), size: 15, c: '#c43d2b' }); return; }
    btn('fs', x + 30 + w3, by, w3, 48, 'Toàn màn hình', async () => { const r = await toanMan(); if (!r) toast('Chỗ này không cho mở toàn màn hình'); }, { k: 'man', size: 15, c: '#2b6a78' });
    btn('rs', x + 42 + w3 * 2, by, w3, 48, 'Xoá hết', () => { closeModal(); ask('Xoá hết?', 'Mất toàn bộ thú, đồ và ải đã qua, trên mọi máy dùng tài khoản này. Không lấy lại được.', 'Xoá', () => { S = null; try { localStorage.removeItem(LSK); localStorage.removeItem('daola.dasel'); localStorage.removeItem('daola.maymo'); } catch (e) {} modals.length = 0; trans = null; scr = new Starter(); nudge(1200); }); }, { k: 'xoa', chu: 1, size: 15, c: '#7b6a5c' });
  }));
}
function buyLeaf() { openModal(sheet(400, 214, 'Mua lá trắng', (x, y, w, h) => { ico(G, 'la', x + 20, y + 50, 70); para('Thổi lá trắng lúc chơi Trốn Tìm, lá bay tới chỗ có thú đang trốn. Đang có ' + S.la + ' lá và ' + S.xu + ' xu.', x + 104, y + 54, w - 122, 14.5); const b = (n, i) => btn('bl' + n, x + 20 + i * ((w - 50) / 2 + 10), y + h - 66, (w - 50) / 2, 54, 'Mua ' + n, () => { S.xu -= n * LA_GIA; S.la += n; commit(); sfx('xu'); toast(`Thêm ${n} lá trắng`); }, { sub: n * LA_GIA + ' xu', c: '#3d8b57', dis: S.xu < n * LA_GIA, why: 'Chưa đủ xu, đánh thêm vài trận nhé' }); b(1, 0); b(5, 1); })); }

// ---- khung chung: thanh trên; nút mở mục nằm ở fab.js ----
function thanh(title, back, kho = ['xu', 'ho', 'la'], x0 = 0) {
  G.fillStyle = 'rgba(12,30,38,.88)'; G.fillRect(x0, 0, W - x0, 40); if (typeof tetOn === 'function' && tetOn()) { G.fillStyle = 'rgba(240,180,46,.38)'; G.fillRect(x0, 38.5, W - x0, 1.5); } veDayDen(x0 + 6, 39, W - x0 - 12, now * .001); let x = x0 + 12; if (back) { ibtn('bk', x0 + 8, 4, 30, 'la-chay', back); x = x0 + 48; }
  let rx = W - 8; const R = (ic, n, fn) => { const t = String(n), w = tw_(t, 14.5) + 32 + (fn ? 22 : 0); rx -= w; rr(rx, 6, w, 28, 14, 'rgba(255,255,255,.12)', null); ico(G, ic, rx + 3, 7.5, 25); tx(t, rx + 29, 20, 14.5, '#fff'); if (!fn && BTG[ic]) goi(rx, 2, w, 36, BTG[ic][1], BTG[ic][2], ic); if (fn) { rr(rx + w - 24, 9, 21, 21, 7, '#3d8b57', INK, 2); tx('+', rx + w - 13.5, 19, 16, '#fff', { al: 'center' }); zone('r' + ic, rx - 2, 0, w + 4, 40, fn, { ten: BTG[ic][1], cau: BTG[ic][2], ic }); } rx -= 5; }; for (const k of kho) R(k, S[k], k === 'la' ? buyLeaf : null);
  if (title) tx(title, x, 20, 18, '#fff', { f: 'd', max: rx - x - 4 }); thanh.rx = rx; return rx;
}
// tên mục trên thanh: chỉ còn hình của mục, mới gặp thì kèm chữ. Trả về chỗ bắt đầu còn trống
function khung(cur, title, kho) {
  thanh('', null, kho); fab.cur = cur; if (!title) return 12; const k = cur === 'map' && title !== 'Đảo Lá' ? 'dem' : MUC.find(m => m[0] === cur)[2]; hinh(k, 11, 5, 30, title); if (!nhanMoi('tt_' + k)) return 50; tx(title, 49, 20, 18, '#fff', { f: 'd', max: W * .3 }); return 60 + Math.min(tw_(title, 18, 'd'), W * .3);
}
const lucMau = r => r > 1.05 ? '#3d8b57' : r > .85 ? '#b8730c' : '#c43d2b';

// ===== Mở đầu (lễ hội Đông – Xuân, nút Bắt đầu nằm chính giữa) =====
class Title {
  constructor() { this.name = 'title'; this.t = 0; this.wait = 0; }
  start() { const f = () => S ? go(new MapScr()) : go(new Starter()); if (S || cloud.st !== 'wait') return f(); this.wait = 1; const t0 = Date.now(), k = () => { if (scr !== this) return; if (S || cloud.st !== 'wait' || Date.now() - t0 > 5000) return f(); setTimeout(k, 120); }; k(); }
  draw(dt) {
    this.t += dt; drawScene(G, 'dao', 0, 0, W, H);
    if (typeof veSanhNamMoiNen === 'function') veSanhNamMoiNen(dt, this);
    const tt = now * .001, s = Math.min(W * .56, H * .94), by = H * .86, cx = W / 2, ny = typeof tetOn === 'function' && tetOn(), bob = i => calm() ? 0 : Math.sin(this.t * (ny ? .0028 : .002) + i * 2) * (ny ? 4.2 : 3);
    // cặp đèn lồng Tết đung đưa hai bên đầu màn + dây đèn lễ hội
    veDayDen(16, 8, W - 32, tt);
    const dlX = clamp(W * .14, 86, 140), dlR = clamp(H * .072, 20, 32);
    veDenLong(dlX, 24, dlR, tt);
    veDenLong(W - dlX, 24, dlR, tt + 1.2);
    // ba thú đội hình đứng đối xứng quanh khung giữa, nhường trung tâm cho nút Bắt đầu
    const trio = S ? S.team.map(id => [id, S.own[id].evo]) : [['cualo', 0], ['mang', 0], ['dieu', 0]];
    const ls = Math.min(clamp(H * .19, 54, 96), W * .092), ly = clamp(H * .145, 48, 92);
    const toan = !document.fullscreenElement && document.documentElement && document.documentElement.requestFullscreen, bw = clamp(W * .32, 210, 268);
    const btnY = clamp(H * .61, ly + ls * .55 + 54, H - 114);
    const qSide = Math.min(W * .23, H * .46, 225), qMid = clamp(btnY - (ly + ls * .48) - 12, 82, 178);
    // hào quang xuân nhẹ dưới chân ba linh thú
    if (typeof veSanhHaoQuangThu === 'function') {
      veSanhHaoQuangThu(cx, btnY + 4, qMid * .44);
      veSanhHaoQuangThu(W * .185, by - 6, qSide * .42);
      veSanhHaoQuangThu(W * .815, by - 6, qSide * .42);
    }
    // con giữa đứng sau/trên nút bắt đầu, hai con hai bên đứng nổi bật trái phải
    drawArt(G, trio[1][0], trio[1][1], cx - qMid / 2, btnY + 8 - qMid * .93 + bob(1), qMid, { bac: trio[1][1] ? 1 : 0, seed: 1.7 });
    drawArt(G, trio[0][0], trio[0][1], W * .185 - qSide / 2, by - qSide * .9 + bob(0), qSide, { bac: trio[0][1] ? 1 : 0, seed: .4 });
    drawArt(G, trio[2][0], trio[2][1], W * .815 - qSide / 2, by - qSide * .9 + bob(2), qSide, { bac: trio[2][1] ? 1 : 0, seed: 3.1 });
    // hoa đào/hoa mai, pháo giấy vàng và tuyết rơi nhẹ trong không khí lễ hội
    if (!calm() && Math.random() < (ny ? .12 : .09)) {
      const snow = Math.random() < (ny ? .24 : .62);
      parts.push({ x: Math.random() * W, y: -10, vx: 14 - Math.random() * 28, vy: snow ? 22 + Math.random() * 16 : 24 + Math.random() * 14, g: snow ? 1.5 : 3.5, t: 0, life: 9500, s: snow ? 7 + Math.random() * 5 : 8.5, c: snow ? '#fff' : ['#f79ab2', '#ffd94a', '#ff6e5a', '#ffe78a'][Math.random() * 4 | 0], k: snow ? 'snow' : 'card', r: Math.random() * 6, vr: snow ? .8 : 2.1 });
    }
    // tên game và dải lễ hội Năm Mới 2027 nằm chính giữa
    tx('Đảo Lá', cx, ly + 4, ls, INK, { f: 'd', al: 'center', out: INK, ow: ls * .2 });
    tx('Đảo Lá', cx, ly, ls, ny ? '#fff6d4' : '#fffdf6', { f: 'd', al: 'center', out: INK, ow: ls * .16 });
    { const rt = ny ? 'Chúc Mừng Năm Mới 2027' : 'Đông Ấm · Đón Xuân', rz = chuMin(12.2), rw = tw_(rt, rz) + 38, ry = ly + ls * .52 + 4;
      rr(cx - rw / 2, ry, rw, 23, 11.5, '#8e2320', GOLD, 2.2);
      if (typeof veAnhKimNut === 'function') veAnhKimNut(cx - rw / 2, ry, rw, 23, 11.5, 2.1);
      veHoaTet(cx - rw / 2 + 11, ry + 11.5, 5.4, 0); veHoaTet(cx + rw / 2 - 11, ry + 11.5, 5.4, 1);
      tx(rt, cx, ry + 11.5, rz, '#ffe9a3', { al: 'center' }); }
    // nút Bắt đầu đặt CHÍNH GIỮA màn hình
    btn('go', cx - bw / 2, btnY, bw, 62, this.wait ? 'Đang tìm bản lưu' : S ? 'Chơi tiếp' : 'Chơi', () => { if (!this.wait) this.start(); }, { size: 22, f: 'd', k: 'choi', chu: 1, is: 26, tet: 1 });
    if (typeof moCapNhat === 'function') nutHinh('cn', 12, 10, 34, 'nk', () => moCapNhat(CAP_NHAT[0], 1), { c: '#8e2320', ten: 'Nhật ký cập nhật', cau: 'Xem bản cập nhật mới nhất và các bản trước' });
    if (typeof PvpScr === 'function' && S) btn('pvp_t', 54, 10, 128, 36, 'Đấu Online', () => go(new PvpScr()), { k: 'pvp_dau', c: '#8e2320', size: 13.5, is: 20, chu: 1 });
    if (toan) nutHinh('fs', W - 46, 10, 34, 'man', async () => { if (!await toanMan()) toast('Chỗ này không cho mở toàn màn hình, chơi luôn vẫn được'); }, { c: '#2b6a78', ten: 'Toàn màn hình', cau: 'Mở rộng game đầy màn hình' });
    if (S) { const t = `{cup}${S.clear}/${STAGES.length}  {thu}${Object.keys(S.own).length}/${SP_IDS.length}`, tw0 = bhW(t, 17); rr(cx - tw0 / 2 - 13, btnY + 70, tw0 + 26, 30, 15, 'rgba(18,40,46,.78)', 'rgba(240,180,46,.65)', 1.8); bh(t, cx, btnY + 85, 17, '#fff', { al: 'center', cau: 'Qua ' + S.clear + ' trên ' + STAGES.length + ' ải, có ' + Object.keys(S.own).length + ' trên ' + SP_IDS.length + ' thú' }); }
    if (S) tx(saveNote(), W - 14, H - 14, 12.5, '#e6f3f0', { f: 'b', al: 'right', max: W * .46, out: 'rgba(18,40,46,.7)', ow: 3 });
  }
}
// ===== Chọn đội đầu: chọn trước đứng bên trái, rồi tới giữa, rồi bên phải =====
class Starter {
  constructor() { this.name = 'start'; this.pick = []; this.cur = 'cualo'; this.ids = SP_IDS.filter(i => SPECIES[i].starter); }
  draw() {
    drawScene(G, 'suong', 0, 0, W, H); G.fillStyle = 'rgba(12,40,46,.55)'; G.fillRect(0, 0, W, H); const pw = Math.min(400, W * .46), L = W - pw - 10; tx('Chọn 3 thú đồng hành', 16, 22, 22, PAPER, { f: 'd', out: INK, max: L - 24 }); bh('{cho0} {cho1} {cho2}', 16, 46, 17, '#ffe9a3');
    const top = 62, gap = 10, cw = Math.min((L - 16 - gap * 3) / 3, (H - top - 14 - gap) / 2 / 1.22), chh = cw * 1.22, x0 = (L + 6 - cw * 3 - gap * 2) / 2, y0 = top + Math.max(0, (H - top - 10 - chh * 2 - gap) / 2);
    this.ids.forEach((id, i) => { const x = x0 + (i % 3) * (cw + gap), y = y0 + (i / 3 | 0) * (chh + gap), n = this.pick.indexOf(id); thuCard(x, y - (n >= 0 ? 3 : 0), cw, chh, { id, evo: 0 }, { glow: n >= 0 ? GOLD : null, dong: 1 }); if (this.cur === id && n < 0) rr(x - 3, y - 3, cw + 6, chh + 6, 12, null, '#fff', 3); if (n >= 0) { rr(x - 6, y - 9, 36, 28, 11, RED, INK, 2.5); ico(G, 'i_cho' + n, x + .5, y - 6.5, 23); goi(x - 6, y - 9, 36, 28, CHO_TEN[n]); } zone('s' + id, x, y, cw, chh, () => { this.cur = id; TG.keu(id, { v: .85, tre: .05 }); const k = this.pick.indexOf(id); if (k >= 0) this.pick.splice(k, 1); else if (this.pick.length < 3) this.pick.push(id); else toast('Đủ 3 rồi, chạm thú đã chọn để bỏ ra'); }, {}); });
    const x = L, y = 8, w = pw, h = H - 74, id = this.cur, sp = SPECIES[id], s = statsOf(id, 1, 0); panel(x, y, w, h); tx(tenThu(id, 0), x + 14, y + 20, 19, RED, { f: 'd' }); rr(x + w - 42, y + 6, 30, 30, 9, EL[sp.el].l, INK, 2.5); hinh(sp.el, x + w - 39, y + 9, 24); let q = y + 38; ico(G, 'net', x + 12, q - 1, 19); q += Math.max(20, para(NET[id].ten + ': ' + lc(netChu(NET[id].mo)), x + 36, q, w - 50, 13, '#4b3a3c')) + 6;
    const kh = clamp((y + h - q - 40) / 2 - 4, 54, 86), kw = (w - 32) / 2; knOf(id, 0).forEach((k, i) => { const X = x + 12 + (i % 2) * (kw + 8), Y = q + (i / 2 | 0) * (kh + 7); theKN(X, Y, kw, kh, k, sp.el, i, { khoa: KN_MO[i] > 1 ? KN_MO[i] : 0, noMax: i === 3 ? 100 : 0, no: 0, cho: KN_MO[i] > 1 || i === 3 ? 'x' : '' }); zone('sk' + i, X, Y, kw, kh, () => { if (h > 420) this.xem = i; else moKN(k, sp.el, i, { atk: s.atk, mag: s.mag }); }); }); q += kh * 2 + 13; if (h > 420) { const i = this.xem || 0, k = knOf(id, 0)[i]; rr(x + 12, q + 2, w - 24, y + h - q - 38, 11, '#ecdcb8', INK, 2); tx(KN[k].ten, x + 24, q + 18, 16, RED, { f: 'd' }); tx(O_TEN[i], x + w - 24, q + 18, 12.5, '#5d4a48', { al: 'right' }); if (!this.sk || this.sk.k !== k) this.sk = { y: 0, k }; hopKN('skd', this.sk, x + 24, q + 31, w - 50, y + h - q - 71, k, sp.el, i, { atk: s.atk, mag: s.mag }, 13.5, '#ecdcb8'); }
    const cw2 = (w - 24) / 6; if (h > 420 || q < y + h - 16) [['tim', s.hp], ['cong', s.atk], ['phep', s.mag], ['giap', s.def], ['khang', s.res], ['toc', s.spd]].forEach(([k, v], i) => { hinh(k, x + 12 + i * cw2, y + h - 26, 18); tx(v, x + 33 + i * cw2, y + h - 17, 13, INK, { max: cw2 - 22 }); });
    btn('ok', x, H - 58, w, 50, 'Lên đường', () => { S = newSave(); S.tut.v2 = S.tut.v3 = S.tut.v4 = S.tut.v5 = S.tut.v6 = S.tut.v7 = S.tut.v8 = 1; for (const p of this.pick) { addThu(S, p, 1); S.team.push(p); } commit(); go(new MapScr()); }, this.pick.length < 3 ? { k: 'thu', so: this.pick.length + '/3', size: 18, dis: 1, why: 'Chạm vào thẻ thú để chọn', chu: 0, nk: 'lenduong' } : { k: 'danh', chu: 1, size: 18, f: 'd' });
  }
}

// ===== Vòng lặp =====
let last = 0, raf = null, lastDraw = 0;
// máy đang cầm dọc: nhắc xoay, và có nút cho game tự nằm ngang khi máy không chịu xoay
function nhacXoay(dt) {
  G.fillStyle = DEEP; G.fillRect(0, 0, W, H); const cy = H * .36; G.save(); G.translate(W / 2, cy); G.rotate(calm() ? 1.57 : 1.57 * EASE.io(clamp((Math.sin(now * .0016) + 1) / 2, 0, 1))); rr(-62, -108, 124, 216, 20, PAPER, INK, 6); rr(-50, -90, 100, 180, 9, '#4fa79b', INK, 4); ico(G, 'la', -40, -40, 80); G.restore();
  tx('Đảo Lá', W / 2, 46, 40, PAPER, { f: 'd', al: 'center', out: INK }); tx('Xoay ngang máy để chơi', W / 2, H * .64, 25, PAPER, { f: 'd', al: 'center', max: W - 30 }); para('Máy đang khoá xoay, hoặc ứng dụng không cho xoay? Bấm nút dưới rồi cầm ngang máy, game tự nằm ngang theo.', W / 2 - 150, H * .64 + 24, 300, 15, '#dfeeee', { al: 'center' }); btn('ngang', W / 2 - 140, H - 96, 280, 58, 'Cho game nằm ngang', async () => { const r = await toanMan(); if (r < 2) setTimeout(() => { if (innerHeight > innerWidth) datXoay(1); }, r ? 350 : 0); }, { size: 18, f: 'd' }); nudge(200);
}
function step(dt) {
  now += dt; if (!DOC) stepAnims(dt); zones = []; scrollers = []; scrollNow = null; datKhung(); fab.cur = null;
  if (DOC) { fab.mo = fab.k = 0; nhacXoay(dt); drawToast(dt); return; }
  scr.draw(dt); { const k = scr.nk && scr.nk.mo ? scr.nk.rong || 0 : 0; if (k) { G.save(); G.beginPath(); G.rect(0, 0, W - k, H); G.clip(); } drawParts(dt); if (k) G.restore(); } veFab(dt); if (modals.length) modals[modals.length - 1].draw(dt); else if (cloud.pend && scr.name !== 'battle' && scr.name !== 'evo' && scr.name !== 'tron' && !trans && S) conflict();
  if (trans) { if (typeof veChuyenCanh === 'function') veChuyenCanh(trans, dt); else { trans.t += dt; const T = 230, n = 9, cw = W / n; if (trans.t >= T && !trans.done) { trans.done = true; const x = trans.next, cu = scr; scr = x; if (cu.huy) try { cu.huy(); } catch (e) { console.error(e); } parts = []; floats = []; shk = dungMs = 0; chopS = null; if (x.tran) x.run(); } if (trans.t > T * 2.05) { trans = null; } else { const back = trans.done, k0 = back ? (trans.t - T) / T : trans.t / T; zones = []; for (let i = 0; i < n; i++) { const k = clamp(k0 * 1.7 - i / n * .7, 0, 1), s = back ? 1 - k : k; if (s <= 0) continue; const w = cw * s + 1; G.fillStyle = i % 2 ? DEEP : DEEP2; G.fillRect(i * cw + (cw - w) / 2, 0, w, H); if (s > .55) ico(G, 'la', i * cw + cw / 2 - 20 * s, H / 2 - 20, 40 * s); } } nudge(100); } }
  giuLui(); drawToast(dt); veBong(dt);
}
