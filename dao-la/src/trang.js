// ===== Trang từng con (có rồi hay chưa có đều mở được), hai nhánh, màn tiến hoá =====
const LV_THU = [1, 2, 5, 8, 10, 15, 20, 25, 30]; // các nấc cấp để tính thử cho con chưa có
const capThu = () => Math.max(1, ...S.team.map(t => S.own[t] ? S.own[t].lv : 1)); // mặc định: bằng con cao nhất trong đội
// bản lưu GIẢ ĐỊNH để hỏi đúng các hàm của trận đấu: như thể con này đã về đội, ở cấp và dạng đang xem. Không bao giờ ghi lại
const nhuCo = (id, lv, evo) => { const o = S.own[id]; if (o && o.lv === lv && o.evo === evo) return S; return Object.assign({}, S, { own: Object.assign({}, S.own, { [id]: Object.assign({ exp: 0, tm: 0, g: {} }, o, { lv, evo }) }) }); };
const tuToi = h => so(h[0]) + (h.length > 1 ? ' tới ' + so(h[h.length - 1]) : ''); // "4 tới 17"
// vùng đang có con này trong ván trốn tìm, chưa có thì -1
const vungTim = id => SPECIES[id].mot ? -1 : [0, 1, 2].findIndex(a => tronMo(S, a) && tronAi(S, a)[id]);
// dạng f khác dạng goc ở đâu, lấy thẳng từ dữ liệu
const khacDang = (id, goc, f) => 'Khác ' + tenThu(id, goc) + ': chỉ số (số nhỏ là phần chênh)' + (netOf(id, goc) !== netOf(id, f) ? ', bị động' : '') + (ultOf(id, goc) !== ultOf(id, f) ? ', chiêu cuối' : '') + '. Còn lại y như nhau.';
const gach = h => so(h[0]) + (h.length > 1 ? '–' + so(h[h.length - 1]) : ''); // "4–17", cho dòng hình
// Điểm gốc: con nào, dạng nào cũng DIEM_ST điểm, máu tính 5 ăn 1. Tờ này bày điểm của từng dạng ra cho thấy chỉ khác cách chia
const DIEM_CHIA = [['mau', 0, '#f4b5a8'], ['cong', 1, '#f1cf8c'], ['phep', 2, '#d3c3ee'], ['giap', 3, '#c5d5da'], ['khang', 4, '#b9caee'], ['toc', 5, '#b0dfd4']];
function diemSheet(id, ds, co) {
  const sp = SPECIES[id], z = chuMin(14.5), hd = 54, noi = 'Cùng cấp, cùng bước lớn thì con nào cũng ngang sức, chỉ khác cách chia điểm và cách đánh.';
  openModal(sheet(500, w => 58 + ds.length * hd + 6 + 40 + lines(noi, w - 40, z).length * z * 1.38 + 16, '', (x, y, w) => {
    bh('{can}' + DIEM_ST, x + 18, y + 28, 25, RED, { f: 'd', cau: 'Con nào, dạng nào cũng đúng ' + DIEM_ST + ' điểm chỉ số' }); bh('{mau}5 = {can}1', x + w - 62, y + 28, 16, '#5d4a48', { al: 'right', cau: 'Máu tính 5 ăn 1' });
    let q = y + 56; const X = x + 20, X1 = X + 50, bw = w - 40 - 50; for (const n of ds) {
      const st = n === 2 && sp.st2 ? sp.st2 : sp.st, d = DIEM_CHIA.map(c => c[1] ? st[c[1]] : st[0] / 5), t = d.reduce((a, v) => a + v, 0); mat(id, n, X, q, 42, { lw: 2.4 }); goi(X, q, 42, 42, tenThu(id, n), 'Điểm gốc chia ra như bên cạnh'); let A = X1;
      G.save(); G.beginPath(); G.roundRect(X1, q, bw, 42, 11); G.clip(); DIEM_CHIA.forEach((c, i) => { const k = bw * d[i] / t; G.fillStyle = c[2]; G.fillRect(A, q, k + 1, 42); if (i) { G.fillStyle = INK; G.fillRect(A - 1, q, 2, 42); } A += k; }); G.restore(); rr(X1, q, bw, 42, 11, null, INK, 3); A = X1;
      DIEM_CHIA.forEach((c, i) => { const k = bw * d[i] / t, v = so(r2(d[i])), tv = tw_(v, 14.5), i1 = Math.min(20, k - tv - 7), a0 = A + (k - Math.max(0, i1) - 2 - tv) / 2; if (i1 > 8) ico(G, hinhBT(c[0]), a0, q + 21 - i1 / 2, i1); tx(v, a0 + Math.max(0, i1) + 2, q + 21, 14.5, INK); goi(A, q - 3, k, 48, tenBT(c[0]) + ' ' + v + ' điểm', BTG[c[0]][2], hinhBT(c[0])); A += k; }); q += hd; }
    bh('{can} × {cap}{lon}' + (co ? '  +  {do_}  +  {duyen}' : ''), x + w / 2, q + 20, 19, INK, { al: 'center', cau: 'Số ở trang này là điểm gốc nhân lên theo cấp và bước lớn' + (co ? ', rồi cộng đồ và phần nó được cộng riêng' : '') }); q += 46; para(noi, X, q, w - 40, z, '#4b3a3c');
  }));
}
// tổng điểm gốc, có dấu hỏi tròn ở cuối: chạm được để đọc thêm. cx: giữa dòng
function canNho(cx, y, z = 14, c = '#dfeeee') { const s = '{can}' + DIEM_ST, w = bhW(s, z), X = cx - (w + z + 10) / 2, k = z * .62; bh(s, X, y, z, c, { goi: 0 }); rr(X + w + 7, y - k, k * 2, k * 2, k, null, c, 1.6); tx('?', X + w + 7 + k, y + .2, chuMin(12), c, { al: 'center' }); return w + z + 10; }
// ===== Khung đọc: kỹ năng và bị động viết thành đoạn văn liền mạch, số và tên hiệu ứng tô màu, dài thì cuộn =====
const khucNho = new Map(), GIAN = 1.42, KHIT = 1.34; // giãn dòng thường, và mức khít nhất để khỏi phải cuộn vì dư đúng một dòng
// hiệu ứng mà kỹ năng (hay bị động) này có: đầu câu chữ nào cũng viết hoa, nên "Hồi", "Chậm" ở đó chỉ tô màu khi đúng là hiệu ứng của nó
const fxVan = k => KN[k] ? [...KN[k].gay || [], ...KN[k].cho || [], ...KN[k].tu || [], KN[k].neu || []].map(l => l[0]) : Object.keys(FX).filter(f => NET[k].mo.includes(FX[f].ten));
// ngắt đoạn văn thành dòng, mỗi dòng là các khúc cùng màu [chữ, màu, x]; số đi liền với đơn vị, tên hiệu ứng hai chữ không bẻ đôi. Khung hình nào cũng hỏi nên nhớ lại
function khucVan(s, w, z, co) {
  const key = [Math.round(z * 10), Math.round(w), Math.round(tw_('Khiên', 20, 'b') * 9), s].join('|'); let v = khucNho.get(key); if (v) return v;
  const ws = s.split(' '), mau = toMau(ws, co), dai = t => G.measureText(t).width, so1 = i => /^\(?\d/.test(ws[i] || ''), dinh = i => so1(i) ? /^(lượt|điểm|nộ|nhát|máu|địch|con|vòng|đòn)([^\p{L}]|$)/u.test(ws[i + 1] || '') : mau[i] && mau[i] === mau[i + 1] && !so1(i + 1) && !/[.,]$/.test(ws[i]); let d = [], k = null, x = 0; v = []; G.font = FONT.b(z);
  ws.forEach((t, i) => { if (d.length && x + dai(' ' + (dinh(i) ? t + ' ' + ws[i + 1] : t)) > w) { v.push(d); d = []; } const c = mau[i] || INK; if (d.length && k[1] === c) k[0] += ' ' + t; else d.push(k = [t, c, d.length ? k[2] + dai(k[0] + ' ') : 0]); x = k[2] + dai(k[0]); });
  v.push(d); if (khucNho.size > 300) khucNho.clear(); khucNho.set(key, v); return v;
}
const caoVan = (s, w, z, co) => khucVan(s, w, z, co).length * z * KHIT + 2;
// cỡ chữ to nhất mà mọi đoạn [ô, rộng, cao] trên trang đều hiện hết, để đổi ô thì chữ không nhảy cỡ. Có đoạn dài quá thì để 13 và cuộn đoạn ấy
const coVan = L => [18, 17.5, 17, 16.5, 16, 15.5, 15, 14.5, 14, 13.5, 13].map(chuMin).find(z => L.every(([o, w, h]) => caoVan(o.van, w, z, o.co) <= h)) || chuMin(13);
// chữ của một ô. nhan: các câu của nhanKN, khung đọc vẽ thành hình (nhanBH). Kỹ năng đã mở rồi thì khỏi nhắc cấp mở
const docNet = (id, f) => ({ ten: netOf(id, f).ten, nhan: ['Bị động, tự chạy, không phải bấm'], van: vanNet(netK(id, f)), co: fxVan(netK(id, f)) });
const docKN = (k, el, i, u, lv = LV_CAP) => ({ ten: KN[k].ten, nhan: nhanKN(k, el, KN_MO[i] > lv ? i : 0, u.nt), van: vanKN(k, u), co: fxVan(k) });
// nhãn nằm cùng hàng với tên, sát mép phải; tên dài quá thì nhãn mới xuống hàng dưới
const nhanW = ds => ds.reduce((a, d) => { const r = nhanBH(d); return r ? a + bhW(r[0], chuMin(12.5)) + 19 : a; }, 0), nhanXuong = (o, w) => o.xg != null ? o.xg : o.ten && o.nhan.length && tw_(o.ten, 15.5, 'd') + 8 + nhanW(o.nhan) > w;
const dauDoc = (o, w) => (o.ten ? 38 : 9) + (nhanXuong(o, w) ? hangNhan(0, 0, w, o.nhan, 0) + 6 : 0) + (o.y ? dayNhan(0, 0, w, o.y, 14, 0) + 9 : 0); // từ mép trên khung tới dòng chữ đầu
/* sc: chỗ đang đọc, đổi sang đoạn khác (key) thì về đầu. o: { ten, nhan, van, y (các ý bằng hình, chỉ màn cao mới có chỗ) } và size, key, nen, tro (x của mũi nhọn chỉ lên ô đang chọn), khac (câu nói khác dáng hiện tại ở đâu).
   Còn chữ bên dưới thì mờ dần ở đáy và có mũi tên; vuốt để cuộn, chạm vào khung là xuống một đoạn, hết thì về đầu */
const LE_VAN = 14;
function khungDoc(id, sc, x, y, w, h, o) {
  const X = x + LE_VAN, w1 = w - LE_VAN * 2, z = o.size, nen = o.nen || PAPER, L = khucVan(o.van, w1, z, o.co), q = y + dauDoc(o, w1), vh = y + h - 8 - q, lh = caoVan(o.van, w1, z, o.co) <= vh ? Math.min(z * GIAN, (vh - 2) / L.length) : z * GIAN; if (sc.k !== o.key) { sc.k = o.key; sc.y = 0; } panel(x, y, w, h, { r: 12, fill: nen });
  if (o.tro) { G.beginPath(); G.moveTo(o.tro - 9, y + 2); G.lineTo(o.tro, y - 7); G.lineTo(o.tro + 9, y + 2); G.fillStyle = nen; G.fill(); G.beginPath(); G.moveTo(o.tro - 8, y); G.lineTo(o.tro, y - 7.5); G.lineTo(o.tro + 8, y); G.lineWidth = 3; G.lineJoin = 'round'; G.strokeStyle = INK; G.stroke(); }
  if (o.ten) { const xg = nhanXuong(o, w1), r = xg || !o.nhan.length ? 0 : nhanW(o.nhan); tx(o.ten, X, y + 21, 18, RED, { f: 'd', max: w1 - r }); if (xg) hangNhan(X, y + 38, w1, o.nhan); else if (r) hangNhan(X + w1 - r + 5, y + 9, r + 9, o.nhan); } if (o.y) dayNhan(X, q - 9 - dayNhan(0, 0, w1, o.y, 14, 0), w1, o.y, 14);
  scrollBox(sc, X, q, w1 + 5, vh, L.length * lh + 2, () => L.forEach((d, i) => { const Y = q + lh * (i + .5) + 1; if (Y + lh / 2 > q + sc.y && Y - lh / 2 < q + sc.y + vh) for (const [t, c, a] of d) tx(t, X + a, Y, z, c, { f: 'b' }); }));
  if (o.khac) { ico(G, 'i_khac', x + w - 17, y - 8, 22); goi(x + w - 28, y - 18, 44, 40, 'Khác dáng hiện tại', o.khac, 'i_khac'); } if (!sc.max) return;
  const k = vh * vh / (vh + sc.max), con = sc.y < sc.max - 2; rr(x + w - 8, q, 4, vh, 2, '#e3d2ab'); rr(x + w - 8, q + (vh - k) * sc.y / sc.max, 4, k, 2, '#a07a45');
  if (con) { const g = G.createLinearGradient(0, q + vh - 24, 0, q + vh); g.addColorStop(0, nen + '00'); g.addColorStop(1, nen); G.fillStyle = g; G.fillRect(X - 3, q + vh - 24, w1 + 6, 25); const a = x + w - 24, b = y + h - 16 + (calm() ? 0 : Math.sin(now * .005) * 1.5); rr(a - 10, b - 10, 20, 20, 10, '#24525f', INK, 2); G.beginPath(); G.moveTo(a - 4.5, b - 2); G.lineTo(a, b + 3); G.lineTo(a + 4.5, b - 2); G.lineWidth = 2.8; G.lineCap = G.lineJoin = 'round'; G.strokeStyle = '#ffe9a3'; G.stroke(); }
  zone(id, x, q, w, y + h - q, () => { const a = sc.y, b = con ? Math.min(sc.max, a + Math.max(lh, vh - lh * 1.5)) : 0; nudge(400); tw(220, t => { sc.y = a + (b - a) * t; }); });
}
// tên ngắt làm hai dòng cho đều nhau, vừa một dòng thì thôi
function tenDoc(t, w, z) { const k = t.split(' '); if (k.length < 2 || tw_(t, z) <= w) return [t]; let b, m = 1e9; for (let i = 1; i < k.length; i++) { const L = [k.slice(0, i).join(' '), k.slice(i).join(' ')], r = Math.max(tw_(L[0], z), tw_(L[1], z)); if (r < m) { m = r; b = L; } } return b; }
// ô chọn đoạn để đọc: chỉ có tranh, tên nằm ở khung đọc ngay dưới. k: khoá kỹ năng, bỏ trống là bị động. o: khoa (mở ở cấp mấy), khac (câu nói nó khác dáng hiện tại)
function oDoc(id, x, y, w, h, k, el, ten, on, fn, o = {}) {
  const c = Math.min(h - 12, w - 12), cx = x + (w - c) / 2, cy = y + (h - c) / 2 + (isP(id) ? 1.5 : 0); rr(x, y, w, h, 12, on ? PAPER : '#24525f', on ? GOLD : 'rgba(248,236,210,.42)', on ? 3.5 : 2);
  if (k) oKN(cx, cy, c, k, el, { toi: o.khoa }); else { rr(cx, cy, c, c, c * .2, '#fff6dd', INK, 2.5); ico(G, 'net', cx + c * .08, cy + c * .08, c * .84); }
  if (o.khoa) { ico(G, 'khoa', cx + c * .27, cy - 1, c * .46); const z = chuMin(12), wl = bhW('{cap}' + o.khoa, z) + 8; rr(cx + (c - wl) / 2, cy + c - z - 9, wl, z + 6, 7, INK); bh('{cap}' + o.khoa, cx + c / 2, cy + c - z / 2 - 6, z, '#ffe9a3', { al: 'center', goi: 0 }); } if (o.khac) ico(G, 'i_khac', x + w - 14, y - 7, 20);
  zone(id, x - 2, y - 2, w + 4, h + 4, fn, { ten, cau: [k ? '' : 'Bị động, tự chạy, không phải bấm', o.khoa ? 'Mở ở cấp ' + o.khoa : '', o.khac || ''].filter(Boolean).join('. ') });
}
// chấm bậc: b bậc đã có trong n bậc
const chamMuc = (x, y, b, n, z = 9) => { for (let i = 0; i < n; i++) { G.save(); G.translate(x + z / 2 + i * (z + 3), y); G.rotate(.785); rr(-z * .38, -z * .38, z * .76, z * .76, 2, i < b ? GOLD : 'rgba(255,255,255,.3)', INK, 1.6); G.restore(); } return n * (z + 3); };
// ===== Xem trước thả kỹ năng trên sân khấu thú (dùng chung cho Detail và màn Xem thú mở rộng) =====
function chieuMoi(id, f, idx = null, lastK = -1) {
  const sp = SPECIES[id], kn = knOf(id, f);
  let i = idx;
  if (i == null) { const ds = [0, 1, 2, 3].filter(j => j !== lastK); i = ds[(Math.random() * ds.length) | 0]; }
  const k = kn[i], d = KN[k]; if (!d) return null;
  const el = d.n ? 'x' : sp.el, elAm = TiengThu.TEP[sp.el] ? sp.el : 'dat';
  const loai = typeof loaiKN === 'function' ? loaiKN(k) : [];
  try {
    TG.can(elAm);
    if (KY[k]) { TiengThu.san(['ky_' + KY[k][0]]); TG.phat('ky_' + KY[k][0], { v: KY[k][1] * .92, tre: d.ult ? .26 : .12, uu: 1 }); }
    if (d.ult) { TG.phat('chieucuoi', { v: .62, uu: 1 }); TG.keu(id, { v: .78, tre: .12 }); TG.phat('cuoi_' + elAm, { v: .8, tre: .34, uu: 1 }); }
    else if (d.suc) TG.phat('trung_' + (d.n ? 'x' : elAm), { v: .74, tre: .18, uu: 1 });
    else if (d.hoi) TG.phat('hoi', { v: .82, tre: .14, uu: 1 });
    else if (d.khien) TG.phat('khien', { v: .82, tre: .14, uu: 1 });
    else if (d.gay) TG.phat('xau', { v: .78, tre: .14, uu: 1 });
    else TG.phat('tot', { v: .78, tre: .14, uu: 1 });
  } catch (e) {}
  const dur = d.ult ? 1480 : 1120;
  nudge(dur + 250);
  return { id, k, i, f, el, d, ult: !!d.ult, loai, t: 0, dur, no: 0, seed: Math.random() * 10 };
}
function chieuDong(c, as) {
  if (!c || calm()) return null;
  const p = clamp(c.t / c.dur, 0, 1), d = c.d, kieu = d.ult ? 'ult' : d.suc ? (d.k === 'c' ? 'c' : 'p') : d.hoi || d.khien ? 'h' : 'x';
  let dx = 0, dy = 0, sc = 1, rot = 0, yaw = 0, cao = 0;
  if (p < .26) {
    const u = p / .26;
    if (kieu === 'c') { dx = -as * .09 * u; dy = as * .04 * u; sc = 1 - .05 * u; rot = -.12 * u; yaw = -18 * u; }
    else if (kieu === 'ult') { dx = Math.sin(p * 110) * as * .018; dy = as * .04 * u; sc = 1 + .06 * u; cao = -6 * u; }
    else { dy = -as * .05 * u; sc = 1 + .05 * u; yaw = 12 * u; }
  } else if (p < .66) {
    const u = Math.sin((p - .26) / .4 * Math.PI);
    if (kieu === 'c') { dx = as * .16 * u; dy = -as * .08 * u; sc = 1 + .12 * u; rot = .17 * u; yaw = 30 * u; }
    else if (kieu === 'ult') { dy = -as * .15 * u; sc = 1 + .18 * u; rot = Math.sin((p - .26) * 18) * .08 * u; yaw = 36 * u; cao = 10 * u; }
    else if (kieu === 'p') { dy = -as * .1 * u; sc = 1 + .1 * u; rot = -.08 * u; yaw = -22 * u; }
    else { dy = -as * .09 * u; sc = 1 + .09 * u; yaw = 18 * u; }
  } else {
    const u = 1 - (p - .66) / .34;
    dy = -as * .02 * u; sc = 1 + .02 * u;
  }
  return { dx, dy, sc, rot, yaw, cao };
}
function veChieu(c, dt, cx0, cy, as, X0, W0, Y0, H0) {
  if (!c) return null;
  c.t += dt; if (c.t >= c.dur) return null;
  const p = clamp(c.t / c.dur, 0, 1), d = c.d, col = EC[c.el] || GOLD, pf = petFxOf(c.id, c.f);
  const fade = p < .14 ? p / .14 : p > .82 ? (1 - p) / .18 : 1;
  G.save();
  G.beginPath(); G.rect(X0, Y0, W0, H0); G.clip();
  // nền chớp uy lực cho chiêu cuối / đòn đánh
  const aPeak = Math.sin(Math.min(1, Math.max(0, (p - .16) / .74)) * Math.PI);
  if (c.ult && aPeak > .02) {
    G.fillStyle = 'rgba(12,18,32,' + (.26 * aPeak) + ')'; G.fillRect(X0, Y0, W0, H0);
    // tia tốc độ vàng-hệ toả quanh thú
    G.save(); G.translate(cx0, cy);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6 + (calm() ? 0 : p * .9);
      G.strokeStyle = i % 2 ? GOLD : col; G.globalAlpha = .58 * aPeak; G.lineWidth = 3;
      G.beginPath(); G.moveTo(Math.cos(a) * as * .34, Math.sin(a) * as * .34); G.lineTo(Math.cos(a) * as * (.7 + .34 * aPeak), Math.sin(a) * as * (.7 + .34 * aPeak)); G.stroke();
    }
    G.restore();
  }
  // hiệu ứng theo loại kỹ năng (vẽ quanh thú để không che mặt thú và nằm dưới biển tên kỹ năng)
  if (p >= .2 && p <= .88) {
    const q = (p - .2) / .68, al = Math.sin(q * Math.PI);
    G.save(); G.translate(cx0, cy);
    // sóng xung kích và tia hạt toả từ viền thân ra ngoài (giữ mặt thú rõ nét)
    if (!calm()) {
      const r0 = as * (.28 + q * (c.ult ? .46 : .34));
      G.strokeStyle = c.ult ? GOLD : col; G.lineWidth = (c.ult ? 6 : 4) * (1 - q * .6); G.globalAlpha = .72 * (1 - q);
      G.beginPath(); G.arc(0, 0, r0, 0, 7); G.stroke();
      const ns = c.ult ? 14 : 9;
      for (let i = 0; i < ns; i++) {
        const a = i * Math.PI * 2 / ns + c.seed + q * .5, dist = as * (.28 + q * (c.ult ? .52 : .38)) * (.86 + (i % 3) * .12);
        G.fillStyle = i % 3 === 0 ? '#fffef4' : i % 2 ? col : pf.c[2];
        G.globalAlpha = .85 * (1 - q * .85);
        G.beginPath(); G.arc(Math.cos(a) * dist, Math.sin(a) * dist, (c.ult ? 5.5 : 4) * (1 - q * .45), 0, 7); G.fill();
      }
    }
    if (d.suc && d.k === 'c') {
      // vệt chém sắc nét + tia nổ
      for (let s = 0; s < (c.ult ? 3 : 2); s++) {
        G.save(); G.rotate(-.55 + s * .5 + (calm() ? 0 : q * .35));
        G.strokeStyle = s === 0 ? '#fff' : col; G.lineWidth = (c.ult ? 7 : 5) * (1 - q * .45); G.lineCap = 'round'; G.globalAlpha = .9 * al;
        G.beginPath(); G.arc(0, 0, as * (.38 + s * .1 + q * .16), -1.1 + q * .6, .45 + q * .5); G.stroke();
        G.restore();
      }
      if (!calm()) sao4(as * .3 * (1 - q * .15), -as * .18, (c.ult ? 17 : 12) * al, '#fff6dd', .95 * al, q * 4);
    } else if (d.suc && d.k === 'p') {
      // vòng phép quay + cầu năng lượng toả ra
      G.strokeStyle = col; G.lineWidth = 3; G.globalAlpha = .72 * al; G.setLineDash([10, 6]);
      G.beginPath(); G.arc(0, 0, as * (.34 + q * .3), 0, 7); G.stroke(); G.setLineDash([]);
      const n = c.ult ? 7 : 5;
      for (let i = 0; i < n; i++) {
        const a = i * Math.PI * 2 / n + (calm() ? 0 : q * 3.2), rr0 = as * (.28 + q * .4);
        G.fillStyle = i % 2 ? '#fffef4' : col; G.globalAlpha = .88 * al;
        G.beginPath(); G.arc(Math.cos(a) * rr0, Math.sin(a) * rr0, (c.ult ? 7 : 5) * (1 - q * .3), 0, 7); G.fill();
      }
    } else if (d.hoi) {
      // vòng hồi máu xanh ngọc + dấu cộng bay lên
      G.strokeStyle = '#57c978'; G.lineWidth = 3.5; G.globalAlpha = .75 * al;
      G.beginPath(); G.ellipse(0, as * (.32 - q * .25), as * (.44 + q * .12), as * .14, 0, 0, 7); G.stroke();
      for (let i = 0; i < 6; i++) {
        const px = Math.sin(i * 1.9 + c.seed) * as * .44, py = as * .28 - q * as * .6 - (i % 3) * 14;
        G.fillStyle = i % 2 ? '#8ef0a8' : '#ffe9a3'; G.globalAlpha = .9 * al;
        G.fillRect(px - 2, py - 6, 4, 12); G.fillRect(px - 6, py - 2, 12, 4);
      }
    } else if (d.khien) {
      // vòm khiên tinh thể bọc quanh thú
      G.fillStyle = 'rgba(130,224,244,' + (.22 * al) + ')'; G.strokeStyle = '#e8fbff'; G.lineWidth = 3.5; G.globalAlpha = .9 * al;
      G.beginPath(); G.arc(0, 0, as * (.46 + q * .08), 0, 7); G.fill(); G.stroke();
      G.strokeStyle = GOLD; G.lineWidth = 2; G.beginPath(); G.arc(0, 0, as * (.4 + q * .05), -2.2, -.8); G.stroke();
    } else if (d.gay) {
      // vòng xoáy khống chế / bất lợi
      for (let k = 0; k < 2; k++) {
        G.strokeStyle = k ? col : '#9e4bc9'; G.lineWidth = 3.2; G.globalAlpha = .82 * al;
        G.beginPath(); G.arc(0, 0, as * (.32 + k * .14 + q * .24), q * 4 + k * 2, q * 4 + k * 2 + 4.4); G.stroke();
      }
    } else {
      // sóng tăng sức / hỗ trợ bay lên
      for (let k = 0; k < 3; k++) {
        const yy = as * .3 - ((q * 1.3 + k * .3) % 1) * as * .65;
        G.strokeStyle = k % 2 ? GOLD : col; G.lineWidth = 3.2; G.globalAlpha = .82 * al;
        G.beginPath(); G.moveTo(-as * .32, yy + 10); G.lineTo(-as * .18, yy - 6); G.moveTo(as * .32, yy + 10); G.lineTo(as * .18, yy - 6); G.stroke();
      }
    }
    if (c.ult && !calm()) {
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3 + q * 2.4, rr0 = as * (.38 + q * .22);
        sao4(Math.cos(a) * rr0, Math.sin(a) * rr0, 9 * al, i % 2 ? GOLD : '#fff', .92 * al, q * 3 + i);
      }
    }
    G.restore();
  }
  // biển tên kỹ năng nổi mượt phía trên sân khấu (luôn nằm trên cùng không bị che và chữ luôn >= 12px)
  {
    const zTen = chuMin(13.5), zTag = chuMin(12), tag = c.ult ? ['Chiêu cuối', '#c98412', '#fff'] : c.loai[0] || ['Kỹ năng', '#2b6a78', '#fff'];
    const iz = 26, twT = tw_(d.ten, zTen, 'd'), twG = tw_(tag[0], zTag) + 12, maxBw = W0 - 14;
    const showTag = iz + 16 + twT + 8 + twG + 10 <= maxBw;
    const bw = Math.min(maxBw, iz + 12 + twT + (showTag ? 8 + twG + 10 : 12)), bh0 = 34, bx = cx0 - bw / 2, by = Y0 + 4 + (1 - fade) * -6;
    G.globalAlpha = fade;
    rr(bx, by, bw, bh0, 12, 'rgba(20,42,50,.94)', c.ult ? GOLD : col, c.ult ? 3 : 2.4);
    oKN(bx + 4, by + 4, iz, c.k, c.el);
    tx(d.ten, bx + iz + 10, by + bh0 / 2, zTen, '#fffdf4', { f: 'd', max: bw - iz - 18 - (showTag ? twG + 6 : 0) });
    if (showTag) {
      rr(bx + bw - twG - 5, by + 7, twG, 20, 10, tag[1], INK, 1.5);
      tx(tag[0], bx + bw - twG / 2 - 5, by + 17, zTag, tag[2], { al: 'center' });
    }
  }
  G.restore();
  return c;
}

class Detail {
  // xem: { f: dạng đang xem (0 lúc nhỏ, 1 và 2 là hai nhánh), lv: cấp tính thử } để mở thẳng một dạng
  constructor(id, ve, xem = {}) { this.name = 'detail'; this.id = id; this.t = 0; this.ve = ve || null; this.f = xem.f == null ? null : xem.f; this.lv = xem.lv || 0; this.chieu = null; this.lastK = -1; this.im = TG.con === id && now - TG.conT < 15000; TG.con = id; TG.conT = now; }
  thuChieu(idx = null) { const D = this.dang(); this.chieu = chieuMoi(this.id, D.f, idx, this.lastK); if (this.chieu) this.lastK = this.chieu.i; }
  // vua: thú câu đố ở đúng cấp nó tự lớn, chỉ số so với cấp ngay trước để thấy bước nhảy
  // mọi thứ của dạng đang xem. co: đã có, goc: dạng thật (chưa có thì lúc nhỏ), thu: đang xem thử một dạng khác
  dang() {
    const id = this.id, o = S.own[id], sp = SPECIES[id], co = !!o, goc = co ? o.evo : 0, f = sp.mot ? goc : this.f == null ? goc : this.f, thu = f !== goc, lv = co ? o.lv : this.lv || (this.lv = capThu()), gs = co ? gearOf(S, id) : [null, null, null], Sx = nhuCo(id, lv, f), B = sucCua(Sx, id);
    const s = statsOf(id, lv, f, gs, co ? B.them : null), vua = !!sp.mot && !co && lv === EVO_LV, s0 = thu ? statsOf(id, lv, goc, gs, co ? sucCua(S, id).them : null) : co ? statsOf(id, lv, f, gs) : vua ? statsOf(id, lv - 1, f, gs) : s; return { o, co, goc, f, thu, vua, lv, gs, Sx, B, s, s0, u: { atk: s.atk, mag: s.mag, nt: netK(id, f) } };
  }
  draw(dt) {
    this.t += dt; if (!this.im && this.t > 200) { this.im = 1; TG.keu(this.id, { v: .85 }); } const id = this.id, sp = SPECIES[id], E = EL[sp.el], D = this.dang(), { o, co, f, thu, lv, B } = D;
    if (this.chieu && this.chieu.f !== f) this.chieu = null;
    // bố cục 3 cột cân đối với khung xem thú ở giữa được mở rộng thoáng mắt
    const Cw = clamp(W * .335, Math.min(248, W * .35), 420), Sw = (W - Cw - 32) / 2, Lx = 8, Lw = Sw, Cx = Lx + Lw + 8, Rx = Cx + Cw + 8, Rw = Sw, cx0 = Cx + Cw / 2;
    const fh = H < 330 ? 58 : 68, fy = H - fh - 6, day = fy - (co ? 50 : 76), cy = 48 + (day - 48) * .5, as = Math.min(Cw * .9, day - 54);
    G.fillStyle = DEEP; G.fillRect(0, 0, W, H);
    // sân khấu thú ở giữa (pha đúng bảng màu đa sắc riêng của hình thái, hai nhánh tiến hoá ngang nhau)
    const bacD = bacThe(id, f, lv), pfD = petFxOf(id, f), [dc0, dc1, dc2, dc3] = pfD.c;
    G.save(); G.beginPath(); G.rect(Cx, 0, Cw, H); G.clip();
    const rgD = G.createRadialGradient(cx0, cy, 16, cx0, cy + 12, Math.max(Cw, H) * .72);
    rgD.addColorStop(0, '#fffef4'); rgD.addColorStop(.42, bacD ? dc3 : E.l); rgD.addColorStop(.82, bacD ? dc1 : dc3); rgD.addColorStop(1, bacD ? dc0 : E.l);
    G.fillStyle = rgD; G.fillRect(Cx, 0, Cw, H);
    G.fillStyle = bacD ? dc2 : E.c; G.globalAlpha = .34; for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7 + this.t * (calm() ? 0 : bacD ? .00024 : .00008), b = a + Math.PI / 14; G.beginPath(); G.moveTo(cx0, cy); G.lineTo(cx0 + Math.cos(a) * 900, cy + Math.sin(a) * 900); G.lineTo(cx0 + Math.cos(b) * 900, cy + Math.sin(b) * 900); G.fill(); } G.globalAlpha = 1;
    if (bacD && !calm()) { const tt = now * .001, ph = pfD.ph; G.save(); G.translate(cx0, cy); G.rotate(-tt * .38 + ph); G.strokeStyle = dc3; G.globalAlpha = .58; G.lineWidth = 2.6; G.setLineDash([12, 8]); G.beginPath(); G.arc(0, 0, as * .5, 0, 7); G.stroke(); G.setLineDash([]); G.restore(); }
    G.fillStyle = bacD ? dc0 : E.c; G.globalAlpha = .72; G.beginPath(); G.ellipse(cx0, cy + as * .49, Cw * .58, as * .16, 0, 0, 7); G.fill(); G.globalAlpha = 1; if (!co) { G.fillStyle = 'rgba(255,250,240,.42)'; G.fillRect(Cx, 0, Cw, H); }
    this.con(id, f, dt, Cx, Cw, cy, as, day, bacD);
    if (bacD && !calm()) { const tt = now * .001, ph = pfD.ph; for (let i = 0; i < (bacD >= 2 ? 7 : 5); i++) { const nh = Math.max(0, Math.sin(tt * (2 + (i % 3) * .5) + ph + i * 1.4)); if (nh > .2) { const g0 = i * 1.15 + ph + tt * .14; sao4(cx0 + Math.cos(g0) * Cw * .38, cy + Math.sin(g0) * as * .42, 6 + nh * 5, i % 2 ? dc3 : dc1, nh * .88, tt + i); } } }
    if (this.chieu) this.chieu = veChieu(this.chieu, dt, cx0, cy, as, Cx + 2, Cw - 4, 46, day - 46);
    G.restore(); G.fillStyle = INK; G.fillRect(Cx - 2, 0, 4, H); G.fillRect(Cx + Cw - 2, 0, 4, H);
    ibtn('bk', 10, 11, 32, 'la-chay', () => go(this.ve ? this.ve() : new ThuScr()));
    // hàng trên của khung thú ở giữa: bên trái là Cho ăn / chưa có, bên phải là Quê và Hệ (chạm Hệ mới hiện bảng khắc/bị khắc/kháng/vô hiệu)
    { const a = QUE[id], V = VUNG[a], v0 = co ? B.vung : null, ex = Cx + Cw - 41, ex2 = sp.el2 ? ex - 38 : ex, qx = ex2 - 38, cq = v0 ? 'Được đồng hương: ' + lc(V.ngan(v0.v)) : 'Có đủ ' + V.moc[0] + ' con cùng quê thì được: ' + lc(V.ngan(V.h[0])) + '. Giờ có ' + coVung(S, a);
      rr(ex, 8, 34, 34, 17, E.d, INK, 2.5); ico(G, sp.el, ex + 5, 13, 24); zone('he', ex - 3, 3, 40, 44, () => bangHeSheet(sp.el, sp.el2), { ten: 'Hệ ' + E.ten + (sp.el2 ? ' / ' + EL[sp.el2].ten : ''), cau: E.vi + '. Chạm xem khắc, bị khắc, kháng, vô hiệu (12 hệ)', ic: sp.el });
      if (sp.el2) { const E2 = EL[sp.el2]; rr(ex2, 8, 34, 34, 17, E2.d, INK, 2.5); ico(G, sp.el2, ex2 + 5, 13, 24); zone('he2', ex2 - 3, 3, 40, 44, () => bangHeSheet(sp.el2, sp.el), { ten: 'Hệ ' + E2.ten, cau: E2.vi + '. Chạm xem khắc, bị khắc, kháng, vô hiệu (12 hệ)', ic: sp.el2 }); }
      rr(qx, 8, 34, 34, 17, '#f6e7c4', INK, 2.5); ico(G, V.ic, qx + 4, 12, 26); zone('que', qx - 3, 3, 40, 44, () => toast('Quê ' + AREAS[a].ten + (v0 ? ', nên được đồng hương: ' + lc(V.ngan(v0.v)) : '. ' + cq)), { ten: 'Quê ' + AREAS[a].ten, cau: cq, ic: V.ic }); if (!co) hinh('chua', Cx + 8, 11, 28); }
    if (co && !thu) { const n = soTim(o), zt = chuMin(12), ht = bhW('{than}' + n + '/5', zt), maxW = Cw - (sp.el2 ? 128 : 92), wNut = 22 + tw_('Cho ăn', zt) + 12, m = nhanMoi('an') && wNut + ht + 14 <= maxW, w = m ? Math.min(maxW, wNut + ht + 16) : Math.min(maxW, 34 + ht + 12), d = isP('than') ? 1.5 : 0, tx0 = Cx + 6, bw = w - ht - 14; rr(tx0, 7, w, 36, 11, 'rgba(255,250,240,.92)', INK, 2.4); rr(tx0 + 3, 10 + d, bw, 30, 8, '#c98412', INK, 2); ico(G, 'i_an', tx0 + (m ? 6 : 3 + (bw - 22) / 2), 14 + d, 22); if (m) tx('Cho ăn', tx0 + 29, 25 + d, zt, '#fff', { max: bw - 31 }); bh('{than}' + n + '/5', tx0 + w - 6, 25, zt, '#a83a62', { al: 'right', goi: 0 }); zone('than', tx0 - 3, 2, w + 6, 45, () => thanSheet(id), { ten: 'Thân mật ' + n + '/5, cho ăn', cau: THAN_TEN[n], ic: 'i_than' }); }
    // nút mở rộng khung xem thú & thả chiêu (góc dưới phải sân khấu)
    nutHinh('phongto', Cx + Cw - 38, day - 34, 30, 'man', () => go(new XemThu(id, () => this, { f, lv })), { c: '#2b6a78', ten: 'Xem thú mở rộng', cau: 'Mở khung xem lớn, ngắm các nhánh tiến hoá và thử thả từng kỹ năng' });
    tx(tenThu(id, f), cx0, fy - (co ? 36 : 60), 22, PAPER, { al: 'center', f: 'd', out: INK, ow: 6, max: Cw - 16 }); if (!co) this.nacCap(lv, f, Cx, Cw, sp.mot, fy - 45); else { const wc = nhanCap(Cx + 10, fy - 24, lv, 15); if (!thu) { const het = o.lv >= LV_CAP, need = expNeed(o.lv), X = Cx + 10 + wc + 7, w = Cx + Cw - 10 - X; bar(X, fy - 21.5, w, 18, het ? 1 : o.exp / need, het ? '#e0a21e' : '#4f8fd0'); if (het) ico(G, 'i_tich', X + w / 2 - 10, fy - 22.5, 20); else tx(o.exp + '/' + need, X + w / 2, fy - 12.5, 12.5, '#fff', { al: 'center', out: INK, ow: 3 }); goi(X, fy - 30, w, 34, het ? 'Cấp cao nhất rồi' : 'Kinh nghiệm ' + o.exp + '/' + need, het ? '' : 'Đầy thì lên cấp ' + (o.lv + 1), 'i_exp'); } }
    // lời kể của nó: cỡ chữ to nhất mà vẫn đủ trong khung giữa
    { const t = f === 2 ? sp.ta2 : sp.ta, w = Cw - 22; let z, ls; for (z of [15, 14.5, 14, 13.5, 13, 12.6]) { ls = lines(t, w, chuMin(z)); if (ls.length * chuMin(z) * 1.24 <= fh - 6) break; } z = chuMin(z); const lh = Math.min(z * 1.32, (fh - 6) / ls.length); rr(Cx + 6, fy, Cw - 12, fh, 10, 'rgba(255,255,255,.58)'); ls.slice(0, 4).forEach((l, i) => tx(l, Cx + 12, fy + fh / 2 + (i - (Math.min(4, ls.length) - 1) / 2) * lh, z, INK, { f: 'b' })); }
    this.trai(D, Lx, Lw); this.phai(D, Rx, Rw);
  }
  // con thú: mô hình sống khi đã tới, 3D tắt thì là hình vẽ động; chạm vào thú là thả chiêu ngẫu nhiên để xem trước
  con(id, f, dt, Cx, Cw, cy, as, day, bacD = 0) {
    const cx0 = Cx + Cw / 2, co3 = Thu3D.o(), pf = petFxOf(id, f), dong = chieuDong(this.chieu, as);
    if (co3) { G.fillStyle = 'rgba(32,20,24,.2)'; G.beginPath(); G.ellipse(cx0 + (dong ? dong.dx * .5 : 0), cy + as * .455, as * .34, as * .06, 0, 0, 7); G.fill(); }
    this.song3 = Thu3D.song(this, id, f, dt, Cw, H, Cw / 2, cy, as, Cx, dong);
    if (!this.song3) {
      G.save();
      if (dong) { G.translate(cx0 + dong.dx, cy + dong.dy); G.rotate(dong.rot); G.scale(dong.sc, dong.sc); drawArt(G, id, f, -as / 2, -as * .5, as, { px: Math.min(as * RS(), co3 ? 340 : 1e4), bac: bacD, rim: bacD ? pf.c[3] : null }); }
      else drawArt(G, id, f, cx0 - as / 2, cy - as * .5, as, { px: Math.min(as * RS(), co3 ? 340 : 1e4), bac: bacD, rim: bacD ? pf.c[3] : null });
      G.restore();
      zone('xemthu', Cx + 4, 46, Cw - 8, Math.max(44, day - 46), () => this.thuChieu(), { snd: 0, ten: 'Thả chiêu ngẫu nhiên', cau: 'Chạm vào thú để xem nó thả kỹ năng ngẫu nhiên' });
    } else {
      if (!calm()) vePetFX(G, pf, now * .001, cx0 - as / 2 + (dong ? dong.dx : 0), cy - as * .5 + (dong ? dong.dy : 0), as, 1, 1 + bacD * .35);
      Thu3D.vungXoay(this, Cx + 4, 46, Cw - 8, Math.max(44, day - 46), () => this.thuChieu());
    }
    if (!this.chieu) {
      const z = chuMin(12), t = this.song3 ? 'Chạm thả chiêu · Xoay' : 'Chạm thú thả chiêu', maxW = Cw - 56, w = Math.min(maxW, tw_(t, z) + 18), X = Cx + 8, Y = day - z - 12;
      if (w >= 64) { rr(X, Y, w, z + 7, z / 2 + 4, 'rgba(34,24,32,.62)'); tx(t, X + w / 2, Y + z / 2 + 3.5, z, '#fff6dd', { al: 'center', max: w - 10 }); }
    }
  }
  huy() { this.song3 = 0; Thu3D.tha(this); }
  // con chưa có: chọn cấp để tính thử
  nacCap(lv, f, Cx, Cw, mot, y = H - 131) {
    const m = capThu(), N = [...new Set([...LV_THU, m, mot ? EVO_LV - 1 : m])].sort((a, b) => a - b), duoi = N.filter(n => n < lv).pop(), tren = N.find(n => n > lv), dat = n => () => { this.lv = n; }; rr(Cx + 8, y, Cw - 16, 40, 13, 'rgba(255,250,240,.92)', INK, 2.5);
    btn('lvb', Cx + 10, y + 1, 40, 38, '−', dat(duoi), { size: 20, c: '#4d7a8c', dis: !duoi, why: 'Cấp thấp nhất rồi' }); btn('lvt', Cx + Cw - 50, y + 1, 40, 38, '+', dat(tren), { size: 20, c: '#4d7a8c', dis: !tren, why: 'Cấp cao nhất rồi' });
    const lon = lv >= EVO_LV, s = '{cap}' + lv + ((mot || f) && lon ? ' {lon}' : ''); bh(s, Cx + Cw / 2, y + 20, 19, INK, { al: 'center', max: Cw - 112, cau: 'Tính thử ở cấp ' + lv + (mot ? lon ? ', nó tự lớn từ cấp ' + EVO_LV : ', tới cấp ' + EVO_LV + ' thì tự lớn' : f ? ', tiến hoá được từ cấp ' + EVO_LV : '') + (lv === m && S.team.length ? '. Bằng con cao nhất trong đội' : '') });
  }
  // trái: ba dạng (nằm cạnh nút lùi, dáng đang xem mở rộng hiện tên), bị động và bốn kỹ năng
  trai(D, Mx, Mw) {
    const id = this.id, sp = SPECIES[id], { co, goc, f, thu, lv, u } = D; let y = 8; const hd = 42, fx = Mx + 40, fw = Mw - 40, o3 = (X, w, on) => rr(X, y, w, hd, 12, on ? PAPER : '#24525f', on ? GOLD : 'rgba(248,236,210,.42)', on ? 3.5 : 2);
    // mỗi dáng một ô kiểu hangTab: dáng đang chọn hiện mặt và tên rõ ràng, hai dáng kia hiện mặt gọn; dáng hiện tại có dấu tích
    if (!sp.mot) { const g = 5, wOff = clamp(fw * .21, 38, 48), wOn = fw - wOff * 2 - g * 2, mz = Math.min(31, wOff - 8); let X = fx; [0, 1, 2].forEach(n => { const on = n === f, cw = on ? wOn : wOff, that = co && n === goc; o3(X, cw, on); if (on) { const w = cw - mz - 12, z = chuMin(12.8), t = tenDoc(tenThu(id, n), w, z); mat(id, n, X + 5, y + (hd - mz) / 2, mz, { lw: 2 }); t.forEach((l, i) => tx(l, X + mz + 8 + w / 2, y + hd / 2 + (i - (t.length - 1) / 2) * z * 1.12, z, RED, { al: 'center', max: w + 2 })); if (that) ico(G, 'i_tich', X + 5 + mz - 11, y + hd / 2 + mz / 2 - 13, 17); } else { const mx = X + (cw - mz) / 2; mat(id, n, mx, y + (hd - mz) / 2, mz, { lw: 2 }); if (that) ico(G, 'i_tich', mx + mz - 11, y + hd / 2 + mz / 2 - 13, 17); } zone('f' + n, X - 2, y - 4, cw + 4, hd + 8, () => { this.f = that ? null : n; this.chieu = null; }, { ten: tenThu(id, n), cau: ['Lúc nhỏ', 'Nhánh 1', 'Nhánh 2'][n] + (that ? ', là dáng hiện tại' : ''), snd: 'lat' }); X += cw + g; }); y += hd + 6; }
    else { // thú câu đố một dạng: hai bước, tới cấp là tự lớn
      const lon = lv >= EVO_LV, w1 = (fw - 18) / 2, X1 = fx + fw - w1, noi = 'Thú câu đố chỉ có một dạng. Tới cấp ' + EVO_LV + ' là tự lớn: chỉ số +' + Math.round((EVO_MUL - 1) * 100) + '%, riêng Tốc +10%. Đã giải câu đố nên không tốn hổ phách.';
      [[fx, !lon, '{cap}1–' + (EVO_LV - 1), 22, EVO_LV - 1], [X1, lon, '{lon}{cap}' + EVO_LV, 29, EVO_LV]].forEach(([X, on, t, mz, l], n) => { const zs = chuMin(13.5), wt = 30 + 6 + bhW(t, zs), A = X + Math.max(4, (w1 - wt) / 2); o3(X, w1, on); mat(id, 0, A + (30 - mz) / 2, y + (hd - mz) / 2, mz, { lw: 2 }); if (on && co) ico(G, 'i_tich', A + 15 + mz / 2 - 10, y + hd / 2 + mz / 2 - 12, 16); bh(t, A + 35, y + hd / 2, zs, on ? RED : '#fff', { goi: 0, max: w1 - 39 }); zone('lon' + n, X - 2, y - 4, w1 + 4, hd + 8, () => { if (co || on) toast(noi); else this.lv = l; }, { ten: n ? 'Tự lớn từ cấp ' + EVO_LV : 'Còn nhỏ, dưới cấp ' + EVO_LV, cau: noi }); });
      G.save(); G.translate(fx + fw / 2, y + hd / 2); G.beginPath(); G.moveTo(-3.5, -6); G.lineTo(3.5, 0); G.lineTo(-3.5, 6); G.strokeStyle = '#ffe58a'; G.lineWidth = 3.2; G.lineCap = G.lineJoin = 'round'; G.stroke(); G.restore(); y += hd + 6;
    }
    // ô chọn và khung đọc. xem: -1 bị động, 0 tới 3 là kỹ năng. Màn cao thì bị động có khung riêng, hiện sẵn ở trên
    const kn = knOf(id, f), el = sp.el, rong = H > 480, net = docNet(id, f), K = kn.map((k, i) => Object.assign(docKN(k, el, i, u, lv), { y: bhKN(k).map(t => [t]) })), khac = thu ? khacDang(id, goc, f) : '', moi = thu && netOf(id, f) !== netOf(id, goc) ? khac : '', w1 = Mw - LE_VAN * 2, oh = rong ? 72 : H > 390 ? 64 : 54, day = H - 8; if (this.xem == null) this.xem = 0; if (!this.xs) { this.xs = { y: 0 }; this.xb = { y: 0 }; }
    const dn = dauDoc(net, w1), xem = rong ? Math.max(0, this.xem) : this.xem; let size;
    if (rong) { const con = day - y - oh - 26; let hb = 0; for (const c of [18, 17.5, 17, 16.5, 16, 15.5, 15, 14.5, 14, 13.5, 13.5]) { size = chuMin(c); hb = Math.min(con * .46, dn + khucVan(net.van, w1, size, net.co).length * size * GIAN + 13); if (K.every((o, i) => dauDoc(o, w1) + caoVan(o.van, w1, size, o.co) + 8 <= con - hb)) break; }
      y += 5; khungDoc('docb', this.xb, Mx, y, Mw, hb, Object.assign(net, { size, key: id + f, nen: '#fff6dd', khac: moi })); zone('kb', Mx, y, Mw, 36, null); y += hb + 12; }
    else { y += 5; const con = day - y - oh - 9; const tinh = () => coVan([[net, w1, con - dn - 8], ...K.map(o => [o, w1, con - dauDoc(o, w1) - 8])]); size = tinh(); if (size < 14.5) { K.forEach(o => { o.y = null; }); size = tinh(); } } // khung thấp: phải thu chữ quá mới nhường chỗ dãy ý bằng hình cho đoạn văn
    const so_ = rong ? 4 : 5, g = 5, w = (Mw - g * (so_ - 1)) / so_; let X = Mx, tro = 0;
    for (let n = 0; n < so_; n++) { const i = rong ? n : n - 1, khoa = i >= 0 && KN_MO[i] > lv ? KN_MO[i] : 0; if (xem === i) tro = X + w / 2; oDoc(i < 0 ? 'kb' : 'k' + i, X, y, w, oh, i < 0 ? null : kn[i], el, i < 0 ? net.ten : KN[kn[i]].ten, xem === i, () => { const o = i < 0 ? net : K[i]; this.xem = i; if (i >= 0) this.thuChieu(i); say(o.ten + '. ' + o.van); }, { khoa, khac: i < 0 ? moi : i === 3 && thu && kn[3] !== ultOf(id, goc) ? khac : '' }); X += w + g; } y += oh + 9;
    khungDoc('doc', this.xs, Mx, y, Mw, day - y, Object.assign(xem < 0 ? net : K[xem], { size, key: id + f + xem, tro }));
  }
  // phải: chỉ số, đồ (chưa có thì chỗ rủ), được cộng gì, nút
  phai(D, Rx, Rw) {
    const id = this.id, sp = SPECIES[id], { o, co, goc, f, thu, vua, lv, gs, Sx, B, s, s0 } = D, cao = H > 480, cs = (Rw - 8) / 3, ch = cao ? 48 : 40, moi = nhanMoi('cs'), nc = chuMin(12); let y = 8; const Rm = Rx + 1, wR = Rw - 2;
    // sáu chỉ số: hình với số to, phần chênh ở dưới (xanh là hơn, đỏ là kém); mấy lần đầu có thêm tên
    const hon = thu ? 'dáng hiện tại' : vua ? 'cấp ' + (lv - 1) : 'lúc chưa được cộng riêng'; [['mau', 'hp'], ['cong', 'atk'], ['phep', 'mag'], ['toc', 'spd'], ['giap', 'def'], ['khang', 'res']].forEach(([k, n], i) => {
      const X = Rx + (i % 3) * (cs + 4), Y = y + (i / 3 | 0) * (ch + 4), d = s[n] - s0[n], len = d > 0, hai = moi || d, z = cao ? 19 : 18, c = d ? len ? '#1f5a3d' : '#8e2320' : INK, zi = cao ? 25 : 23, wn = tw_(s[n], z), A = X + Math.max(5, (cs - zi - 5 - wn) / 2), Yn = Y + ch / 2 - (hai ? 7 : 0); rr(X, Y, cs, ch, 10, d ? len ? '#e6f1cf' : '#f8dcc9' : PAPER, d ? len ? '#3d8b57' : '#c43d2b' : INK, 2.5); ico(G, hinhBT(k), A, Yn - zi / 2 + (hai ? 1 : 0), zi); tx(s[n], A + zi + 5, Yn, z, c, { max: X + cs - 5 - A - zi - 5 });
      if (hai) { const t1 = moi ? tenBT(k) : '', t2 = d ? (len ? '+' : '−') + Math.abs(d) : '', w1 = t1 ? tw_(t1, nc, 'b') + (t2 ? 4 : 0) : 0, B0 = X + (cs - w1 - (t2 ? tw_(t2, nc) : 0)) / 2; if (t1) tx(t1, B0, Y + ch - 10, nc, '#5d4a48', { f: 'b' }); if (t2) tx(t2, B0 + w1, Y + ch - 10, nc, len ? '#2d6b4f' : '#a82f1c'); }
      goi(X, Y - 2, cs, ch + 4, tenBT(k) + ' ' + s[n], BTG[k][2] + (d ? '. ' + (len ? 'Hơn ' : 'Kém ') + hon + ' ' + Math.abs(d) : ''), hinhBT(k)); }); y += ch * 2 + 6;
    canNho(Rx + Rw / 2, y + 11); zone('diem', Rx - 2, 2, Rw + 4, y + 20, () => diemSheet(id, [f], co), { ten: 'Tổng điểm chỉ số ' + DIEM_ST, cau: 'Con nào cũng bằng nhau, chỉ khác cách chia. Chạm để xem', ic: 'i_can' }); y += 25;
    // ba món đồ đang đeo: hình món (có viền bậc, shiny và tràn viền), chỉ số chính, cấp rèn ở góc
    if (co) { const sw = (Rw - 10) / 3, gh = cao ? 68 : H < 400 ? 53 : 58, gz = gh - 25; Object.keys(SLOT).forEach((sl, i) => { const X = Rx + i * (sw + 5), it = gs[i], ten = SLOT[sl].ten.toLowerCase(); if (it) { veKhungVat(X, y, sw, gh, it.q, QUAL[it.q].c, { c2: SETS[it.bo].c, gon: 1, chu: 1, ren: it.lv || 0, r: 11, seed: it.id * .7 }, (dy, sc) => { G.save(); G.translate(X + sw / 2, y + 3 + gz / 2 + dy); G.scale(sc, sc); ico(G, sl, -gz / 2, -gz / 2, gz, SETS[it.bo].c); G.restore(); }); const m = gearLines(it)[0]; bh(bhHK[m[0]](Math.round(m[1])), X + sw / 2, y + gh - 11.5, 12.8, INK, { al: 'center', max: sw - 6, goi: 0 }); if (it.lv) tx('+' + it.lv, X + 7, y + 12, 13, RED, { out: '#fff', ow: 3 }); } else { rr(X, y, sw, gh, 11, 'rgba(255,255,255,.08)', 'rgba(248,236,210,.42)', 3); G.save(); G.globalAlpha *= .5; ico(G, sl, X + sw / 2 - gz / 2, y + gh / 2 - gz / 2, gz, '#8fa4a6'); G.restore(); rr(X + sw - 21, y + gh - 21, 17, 17, 8.5, '#57a84c', INK, 1.8); tx('+', X + sw - 12.5, y + gh - 12.7, 14, '#fff', { al: 'center' }); }
      zone('g' + sl, X, y, sw, gh, () => go(new DoScr({ id, o: sl })), { ten: it ? SLOT[sl].ten + ' ' + SETS[it.bo].ten + (it.lv ? ' +' + it.lv : '') : 'Đeo ' + ten, cau: it ? gearLines(it).map(([k, v], j) => j ? lc(HK[k](so(v))) : HK[k](so(v))).join(', ') : 'Chưa đeo món nào ở ô này', ic: sl }); }); y += gh + 7; }
    // chưa có: chỗ rủ nó. Thú câu đố thì đọc luôn câu đố
    const tim = co ? -1 : vungTim(id); if (!co) { const cau = where(id), ra = raNay(id), i0 = sp.mot ? 0 : RA_AI[id][0], keu = '{keu}“' + TIENG[id] + '”'; if (sp.mot) { const z = chuMin(13.5), l = lines(CAU_DO[id].do, wR - 54, z, 'x'), h = Math.max(44, l.length * z * 1.3 + 14); rr(Rm, y, wR, h, 11, '#fff0c4', GOLD, 2.5); hinh('cau', Rm + 8, y + h / 2 - 15, 30); l.forEach((t, i) => tx(t, Rm + 46, y + h / 2 + (i - (l.length - 1) / 2) * z * 1.3, z, '#5b3f8c')); goi(Rm, y, wR, h, 'Câu đố', cau, 'cau'); y += h + 7; }
      else { const l = ra.length ? ['{tron} ' + ra.map(a => `{v${a}}`).join(''), keu] : [`{khoa}{danh}${i0 - S.clear}  {v${STAGES[i0].a}}`, keu], mot = bhW(l.join('   '), 15.5) <= wR - 18, h = mot ? 40 : 62; rr(Rm, y, wR, h, 11, '#fff0c4', GOLD, 2.5); if (mot) bh(l.join('   '), Rm + wR / 2, y + h / 2, 15.5, INK, { al: 'center', goi: 0 }); else l.forEach((t, i) => bh(t, Rm + wR / 2, y + 18 + i * 26, 15.5, INK, { al: 'center', goi: 0, max: wR - 14 })); goi(Rm, y, wR, h, ra.length ? 'Đang chơi trốn tìm' : 'Chưa ra chơi', cau, 'tron'); y += h + 7; } }
    // được cộng gì, rồi từng duyên, hội, quê của nó: đang có thì sáng, còn thiếu thì mờ. cau: câu đủ, đọc khi giữ tay. Dài quá thì vuốt
    const by = H - 54, veD = () => this, R = [], c3 = {}; gs.forEach(g => { if (g) c3[g.bo] = (c3[g.bo] || 0) + 1; }); const them = (ic, ten, dong, on, fn, cau, x = {}) => R.push(Object.assign({ ic, ten, dong, on, fn, cau }, x));
    for (const k of duyenCua(id)) { const Q = DUYEN[k], b = bacDuyen(Sx, k), kia = Q.c.find(c => c !== id), ok = S.own[kia], T = tenThu(kia, ok ? ok.evo : 0); them('duyen', Q.ten, bhHK[Q.k](co ? so(Q.h[Math.max(0, b - 1)]) : gach(Q.h)), b, () => go(new DuyenScr(0, k, veD)), co ? b ? Q.ten + ' bậc ' + b + ', với ' + T + ': ' + lc(HK[Q.k](so(Q.h[b - 1]))) : Q.ten + ': thiếu ' + T + ', đủ đôi thì ' + lc(HK[Q.k](so(Q.h[0]))) : 'Duyên ' + Q.ten + ' với ' + T + (ok ? ' (đã có): có con này là đủ đôi, mỗi con được ' : ' (cũng chưa có): đủ đôi thì mỗi con được ') + lc(HK[Q.k](tuToi(Q.h))), { kia, bac: co ? Q.h.length : 0 }); }
    for (const k of hoiCua(id)) { const n = coHoi(S, k), m = mucHoi(Sx, k), M = hoiMoc(k), A = HOI[k]; them('hoi3', A.ten, '{thu}' + (n + (co ? 0 : 1)) + '/' + (M[m] || M[2]) + '  ' + bhHK[A.k](so(A.h[Math.max(0, m - 1)])), m, () => go(new DuyenScr(1, k, veD)), co ? A.ten + (m ? ' mức ' + m + ', có ' + n + ' con: ' + lc(hoiMo(k, m)) : ': có ' + n + ' con, đủ ' + M[0] + ' thì ' + lc(hoiMo(k, 1))) : A.ten + ': đã có ' + n + ' con, ' + (m ? 'thêm con này là mức ' + m + ', nó được ' + lc(hoiMo(k, m)) : 'thêm con này thì còn thiếu ' + (M[0] - n - 1) + ', đủ thì được ' + lc(HK[A.k](tuToi(A.h)))), { bac: 3 }); }
    { const i = QUE[id], V = VUNG[i], m = B.vung ? B.vung.m : 0, n = coVung(S, i); them(V.ic, AREAS[i].ten, '{thu}' + (n + (co ? 0 : 1)) + '/' + (V.moc[m] || V.moc[2]) + '  ' + bhVung[i](so(V.h[Math.max(0, m - 1)])), m, () => go(new DuyenScr(2, QUE[id], veD)), co ? 'Quê ' + AREAS[i].ten + (m ? ' mức ' + m + ', có ' + n + ' con: ' + lc(V.ngan(B.vung.v)) : ': có ' + n + ' con, đủ ' + V.moc[0] + ' thì ' + lc(V.ngan(V.h[0]))) : 'Quê ' + AREAS[i].ten + ': đã có ' + n + ' con, ' + (m ? 'thêm con này là mức ' + m + ', nó được: ' + lc(V.ngan(B.vung.v)) : 'thêm con này thì còn thiếu ' + (V.moc[0] - n - 1) + ', đủ thì được: ' + lc(V.ngan(tuToi(V.h)))), { bac: 3 }); }
    for (const b in c3) if (c3[b] > 1) them('i_ao', 'Bộ ' + SETS[b].ten, bhBo[b].slice(0, c3[b] - 1).join('  '), 1, null, 'Bộ ' + SETS[b].ten + ' ' + c3[b] + ' món: ' + SETS[b].h2 + (c3[b] > 2 ? '; ' + lc(SETS[b].h3) : ''));
    const c = evoCost(id); if (!co) { if (sp.mot) { them('i_lon', '', `{cap}${EVO_LV}  {ho}0`, 1, null, 'Tới cấp ' + EVO_LV + ' là tự lớn, không tốn hổ phách vì đã giải câu đố'); them('i_co', '', '{cap}' + doLv(S) + (doLv(S) < EVO_LV ? '' : ' {lon}'), 1, null, 'Giờ mà về đội thì nó ở cấp ' + doLv(S) + (doLv(S) < EVO_LV ? '' : ', lớn sẵn rồi')); } else them('i_lon', '', `{cap}${EVO_LV} {ho}${c}  {re}{ho}${c}`, 1, () => go(new Nhanh(id, this)), 'Tiến hoá: cấp ' + EVO_LV + ' và ' + c + ' hổ phách, con nào cũng vậy, rồi chọn một trong hai nhánh. Đổi nhánh về sau tốn ' + c + ' hổ phách nữa'); }
    const vh = by - y - 5, tong = bhSuc(B); if (!this.sr) this.sr = { y: 0 }; scrollBox(this.sr, Rx, y, Rw, vh, this.rh || 60, () => {
      // phần khắc/bị khắc/kháng/vô hiệu đã ẩn vào ô hệ (chạm biểu tượng hệ trên sân khấu thú để xem chi tiết)
      let q = y + 1;
      // tổng những gì riêng con này được
      { const z = 14, w = wR - 40, l = tong ? bhDong((co ? '' : '{vaodoi}  ') + tong, w, z) : ['{duyen}0'], h = l.length * 21 + 11; rr(Rm, q, wR, h, 11, tong ? '#dcebc4' : '#ecdcb8', tong ? '#57a84c' : INK, 2.5); G.save(); if (!tong) G.globalAlpha *= .6; l.forEach((t, i) => bh(t, Rm + 10, q + 5.5 + 21 * (i + .5), z, tong ? '#23563f' : '#5d4a48', { goi: 0, max: w })); G.restore(); mui(Rm + wR - 24, q + h / 2 - 12); zone('suc', Rx, q - 1, Rw, Math.max(h + 3, 40), () => { if (typeof sucSheet === 'function') sucSheet(id); else go(new DuyenScr(0, null, veD)); }, { ten: co ? thu ? 'Ở dạng này được cộng' : 'Riêng con này được' : 'Về đội là được cộng ngay', cau: tong ? moCua(B) : co ? 'Chưa được cộng gì' : 'Chưa có gì ngay, bên dưới là thứ còn thiếu', ic: 'duyen' }); q += h + 6; }
      for (const r of R) {
        const h = 42, on = r.on, X = Rm + 40, mz = r.kia ? 32 : 0; rr(Rm, q, wR, h, 10, on ? 'rgba(255,255,255,.13)' : 'rgba(255,255,255,.05)', null); G.save(); if (!on) G.globalAlpha *= .5; ico(G, r.ic, Rm + 7, q + h / 2 - 13, 26, '#e6c497'); G.restore(); const c1 = on ? '#fff' : '#a9c6c9', y2 = r.ten ? q + 30 : q + h / 2; if (r.ten) tx(r.ten, X, q + 12.5, 13, c1, { max: wR - 48 - (mz ? mz + 6 : 0) });
        const wb = bhW(r.dong, 13.5), cb = r.bac ? r.bac * 12 + 6 : 0, mx = wR - 46 - (mz ? mz + 8 : 0); G.save(); if (!on) G.globalAlpha *= .6; bh(r.dong, X, y2, 13.5, on ? '#d5f2b0' : '#dfeeee', { goi: 0, max: mx - (wb + cb > mx + 14 ? 0 : cb) }); if (r.bac && wb + cb <= mx + 14) chamMuc(X + Math.min(wb, mx - cb) + 8, y2, on, r.bac); G.restore();
        if (mz) { const k = S.own[r.kia]; mat(r.kia, k ? k.evo : 0, Rm + wR - mz - 5, q + 5, mz, { lw: 2, toi: !k }); if (!k) ico(G, 'i_chua', Rm + wR - 20, q + h - 19, 17); } if (r.fn) zone('ln' + r.cau.slice(0, 5), Rx, q - 2, Rw, h + 5, r.fn, { ten: r.ten || 'Tiến hoá', cau: r.cau, ic: r.ic }); else goi(Rx, q - 2, Rw, h + 5, r.ten || tenBT(r.ic === 'i_co' ? 'vaodoi' : 'lon'), r.cau, r.ic); q += h + 5; } this.rh = q - y - 1;
    });
    const bw = (Rw - 8) / 2, nutRe = (l, k, so, cau, ok) => btn('ev', Rx + bw + 8, by, bw, 48, l, () => go(new Nhanh(id, this)), { k, so, cau, c: ok ? '#c98412' : '#4d7a8c', size: 14.5 });
    if (!co) { if (sp.mot) btn('cau', Rx, by, Rw, 48, S.cd[id] === 1 ? 'Ra gặp nó' : 'Xem câu đố', () => doSheet(id), { k: S.cd[id] === 1 ? 'danh' : 'cau', c: '#5b3f8c', size: 15.5 }); else { if (tim >= 0) btn('di', Rx, by, bw, 48, 'Đi trốn tìm', () => go(new BatScr(tim)), { k: 'tron', size: 14.5, c: '#3d8b57' }); else btn('di', Rx, by, bw, 48, 'Ra đảo', () => go(new MapScr()), { k: 'dat_', cau: 'Đánh ải tiếp thì nó ra chơi', size: 14.5, c: '#3d8b57' }); nutRe('So 2 nhánh', 're', ''); } return; }
    if (thu) btn('ven', Rx, by, bw, 48, 'Về hiện tại', () => { this.f = null; }, { k: 've', c: '#4b6a70', size: 14.5 }); else { const cho = S.team.indexOf(id), inT = cho >= 0; btn('tm', Rx, by, sp.mot ? Rw : bw, 48, inT ? 'Trong đội' : 'Cho vào đội', () => { if (inT) return toast('Nó đang đứng ' + lc(CHO_TEN[cho]) + '. Muốn thay thì mở con khác rồi bấm Cho vào đội'); this.swap(); }, { k: inT ? 'cho' + cho : 'vaodoi', nk: inT ? 'trongdoi' : 'vaodoi', cau: inT ? CHO_TEN[cho] : '', c: inT ? '#4b6a70' : '#3d8b57', size: 14.5 }); }
    if (!sp.mot) { const ok = canEvo(S, id), g = o.evo ? doiNhGia(S, id) : c; nutRe(o.evo ? 'Đổi nhánh' : ok ? 'Tiến hoá' : 'Xem 2 nhánh', o.evo || !ok ? 're' : 'lon', (!o.evo && o.lv < EVO_LV ? '{cap}' + EVO_LV + ' ' : '') + '{ho}' + g, o.evo ? g ? 'Tốn ' + g + ' hổ phách' : 'Lần này miễn phí' : 'Cần cấp ' + EVO_LV + ' và ' + c + ' hổ phách', ok); }
  }
  // thứ tự S.team là chỗ đứng: con mới vào đúng chỗ con cũ
  swap() {
    const cw = 104, ch = cw * 1.24, u0 = S.own[this.id], N = [['{do_}{nha}', 'Đồ của con cũ vẫn giữ, muốn dùng thì đeo lại'], ['{xep}', 'Nó đứng vào đúng chỗ của con cũ. Chỗ đứng chưa ảnh hưởng gì tới trận, sau này mới thêm']];
    openModal(sheet(580, 60 + ch + 50, 'Thay con nào?', (x, y, w) => {
      const Y = y + 58, X0 = x + (w - cw * 4 - 58 - 28) / 2; thuCard(X0, Y, cw, ch, { id: this.id, lv: u0.lv, evo: u0.evo }, { glow: GOLD, dong: 1 }); rr(X0 + cw + 11, Y + ch / 2 - 18, 36, 36, 18, '#2b7a6b', INK, 2.5); veDoi(X0 + cw + 29, Y + ch / 2, 11, '#ffe9a3');
      S.team.forEach((t, i) => { const X = X0 + cw + 58 + i * (cw + 14), u = S.own[t]; thuCard(X, Y, cw, ch, { id: t, lv: u.lv, evo: u.evo }, { dong: 1 }); rr(X + cw / 2 - 25, Y + ch + 7, 50, 28, 14, '#17363f', INK, 2.4); ico(G, 'i_cho' + i, X + cw / 2 - 13, Y + ch + 8, 26); zone('sw' + i, X - 4, Y - 6, cw + 8, ch + 44, () => { S.team[i] = this.id; commit(); closeModal(); toast(tenThu(this.id, S.own[this.id].evo) + ' vào đội, đứng ' + lc(CHO_TEN[i])); }, { ten: 'Thay ' + tenThu(t, u.evo), cau: CHO_TEN[i] }); });
      dayNhan(X0 + 1, Y + ch + 7, w, N, 13.5);
    }));
  }
}

// ===== Màn Xem thú mở rộng: ngắm toàn khung, chuyển qua lại lúc nhỏ và các nhánh tiến hoá, chạm thú thả chiêu ngẫu nhiên hoặc thử từng kỹ năng =====
class XemThu {
  constructor(id, ve, xem = {}) {
    this.name = 'xemthu'; this.id = id; this.ve = ve || null; this.t = 0;
    const sp = SPECIES[id], o = S.own[id];
    this.f = sp.mot ? 0 : xem.f != null ? xem.f : (o ? o.evo : 0);
    this.lv = xem.lv || (o ? o.lv : capThu());
    this.chieu = null; this.lastK = -1; this.song3 = 0;
  }
  thuChieu(idx = null) { this.chieu = chieuMoi(this.id, this.f, idx, this.lastK); if (this.chieu) this.lastK = this.chieu.i; }
  huy() { this.song3 = 0; Thu3D.tha(this); }
  draw(dt) {
    this.t += dt;
    const id = this.id, sp = SPECIES[id], E = EL[sp.el], o = S.own[id], co = !!o, f = sp.mot ? 0 : this.f, lv = co ? o.lv : this.lv;
    if (this.chieu && this.chieu.f !== f) this.chieu = null;
    const bacD = bacThe(id, f, lv), pf = petFxOf(id, f), [c0, c1, c2, c3] = pf.c, tt = now * .001;
    const dockH = H < 330 ? 60 : 70, dockY = H - dockH - 8, stTop = 50, stH = dockY - stTop - 4;
    const cx0 = W / 2, cy = stTop + stH * .51, as = Math.min(W * .56, stH * .94, 420);

    // sân khấu rộng tràn màn hình mang sắc riêng của hình thái
    const rg = G.createRadialGradient(cx0, cy, 24, cx0, cy + 16, Math.max(W, H) * .74);
    rg.addColorStop(0, '#fffef4'); rg.addColorStop(.38, bacD ? c3 : E.l); rg.addColorStop(.78, bacD ? c1 : c3); rg.addColorStop(1, bacD ? c0 : E.d);
    G.fillStyle = rg; G.fillRect(0, 0, W, H);
    G.fillStyle = bacD ? c2 : E.c; G.globalAlpha = .32;
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8 + this.t * (calm() ? 0 : bacD ? .00024 : .00009), b = a + Math.PI / 16;
      G.beginPath(); G.moveTo(cx0, cy); G.lineTo(cx0 + Math.cos(a) * 1400, cy + Math.sin(a) * 1400); G.lineTo(cx0 + Math.cos(b) * 1400, cy + Math.sin(b) * 1400); G.fill();
    }
    G.globalAlpha = 1;
    if (bacD && !calm()) {
      G.save(); G.translate(cx0, cy); G.rotate(-tt * .35 + pf.ph); G.strokeStyle = c3; G.globalAlpha = .56; G.lineWidth = 3; G.setLineDash([14, 9]);
      G.beginPath(); G.arc(0, 0, as * .52, 0, 7); G.stroke(); G.setLineDash([]); G.restore();
    }
    G.fillStyle = bacD ? c0 : E.c; G.globalAlpha = .68; G.beginPath(); G.ellipse(cx0, cy + as * .47, as * .74, as * .14, 0, 0, 7); G.fill(); G.globalAlpha = 1;

    // con thú lớn (3D xoay được hoặc 2D động riêng + chuyển động thả chiêu)
    const dong = chieuDong(this.chieu, as), co3 = Thu3D.o();
    if (co3) { G.fillStyle = 'rgba(32,20,24,.22)'; G.beginPath(); G.ellipse(cx0 + (dong ? dong.dx * .5 : 0), cy + as * .455, as * .34, as * .058, 0, 0, 7); G.fill(); }
    this.song3 = Thu3D.song(this, id, f, dt, W, H, cx0, cy, as, 0, dong);
    if (!this.song3) {
      G.save();
      if (dong) { G.translate(cx0 + dong.dx, cy + dong.dy); G.rotate(dong.rot); G.scale(dong.sc, dong.sc); drawArt(G, id, f, -as / 2, -as * .5, as, { px: Math.min(as * RS(), co3 ? 420 : 1e4), bac: bacD, rim: bacD ? c3 : null }); }
      else drawArt(G, id, f, cx0 - as / 2, cy - as * .5, as, { px: Math.min(as * RS(), co3 ? 420 : 1e4), bac: bacD, rim: bacD ? c3 : null });
      G.restore();
      zone('xemthu', 12, stTop, W - 24, Math.max(44, stH), () => this.thuChieu(), { snd: 0, ten: 'Thả chiêu ngẫu nhiên', cau: 'Chạm vào thú để xem nó thả kỹ năng ngẫu nhiên' });
    } else {
      if (!calm()) vePetFX(G, pf, tt, cx0 - as / 2 + (dong ? dong.dx : 0), cy - as * .5 + (dong ? dong.dy : 0), as, 1, 1 + bacD * .4);
      Thu3D.vungXoay(this, 12, stTop, W - 24, Math.max(44, stH), () => this.thuChieu());
    }
    if (bacD && !calm()) {
      for (let i = 0; i < (bacD >= 2 ? 9 : 6); i++) {
        const nh = Math.max(0, Math.sin(tt * (2 + (i % 3) * .5) + pf.ph + i * 1.3));
        if (nh > .2) { const g0 = i * 1.05 + pf.ph + tt * .14; sao4(cx0 + Math.cos(g0) * as * .64, cy + Math.sin(g0) * as * .42, 7 + nh * 6, i % 2 ? c3 : c1, nh * .9, tt + i); }
      }
    }
    if (this.chieu) this.chieu = veChieu(this.chieu, dt, cx0, cy, as, 10, W - 20, stTop, stH);

    // thanh trên: lùi, chuyển sang chi tiết, đổi dạng lúc nhỏ / 2 nhánh tiến hoá, Quê & Hệ (chạm Hệ mở Bảng khắc hệ)
    ibtn('bk', 10, 9, 32, 'la-chay', () => go(this.ve ? this.ve() : new Detail(id, null, { f, lv })));
    nutHinh('thunho', 50, 9, 32, 'thu', () => { const v = this.ve && this.ve(); if (v && v.name === 'detail' && v.id === id) { v.f = sp.mot ? null : (co && f === o.evo ? null : f); go(v); } else go(new Detail(id, this.ve, { f, lv })); }, { c: '#2b6a78', ten: 'Xem bảng chi tiết', cau: 'Quay lại trang chi tiết đủ chỉ số, đồ và kỹ năng' });
    const a = QUE[id], V = VUNG[a], ex = W - 44, ex2 = sp.el2 ? ex - 40 : ex, qx = ex2 - 40;
    rr(ex, 8, 34, 34, 17, E.d, INK, 2.5); ico(G, sp.el, ex + 5, 13, 24);
    zone('he', ex - 3, 3, 40, 44, () => bangHeSheet(sp.el, sp.el2), { ten: 'Hệ ' + E.ten + (sp.el2 ? ' / ' + EL[sp.el2].ten : ''), cau: E.vi + '. Chạm xem khắc, bị khắc, kháng, vô hiệu (12 hệ)', ic: sp.el });
    if (sp.el2) { const E2 = EL[sp.el2]; rr(ex2, 8, 34, 34, 17, E2.d, INK, 2.5); ico(G, sp.el2, ex2 + 5, 13, 24); zone('he2', ex2 - 3, 3, 40, 44, () => bangHeSheet(sp.el2, sp.el), { ten: 'Hệ ' + E2.ten, cau: E2.vi + '. Chạm xem khắc, bị khắc, kháng, vô hiệu (12 hệ)', ic: sp.el2 }); }
    rr(qx, 8, 34, 34, 17, '#f6e7c4', INK, 2.5); ico(G, V.ic, qx + 4, 12, 26);
    zone('que', qx - 3, 3, 40, 44, () => toast('Quê ' + AREAS[a].ten), { ten: 'Quê ' + AREAS[a].ten, cau: 'Thú sinh ra tại ' + AREAS[a].ten, ic: V.ic });

    // bộ chọn dạng tiến hoá ở giữa thanh trên (xem trước đủ 3 hình thái cho mọi thú thường, 2 bước cho thú câu đố)
    const fwMax = qx - 100, fw = Math.min(430, fwMax), fx0 = clamp(cx0 - fw / 2, 92, qx - 8 - fw), hd = 38;
    if (!sp.mot && fw >= 180) {
      const gp = 6, cw = (fw - gp * 2) / 3, mz = 28, zt = chuMin(12.2);
      [0, 1, 2].forEach(n => {
        const X = fx0 + n * (cw + gp), on = n === f, that = co && n === o.evo;
        rr(X, 6, cw, hd, 12, on ? PAPER : 'rgba(20,48,58,.82)', on ? GOLD : 'rgba(248,236,210,.5)', on ? 3.2 : 2);
        mat(id, n, X + 5, 6 + (hd - mz) / 2, mz, { lw: 1.8 });
        if (that) ico(G, 'i_tich', X + mz - 7, 6 + hd - 16, 15);
        tx(tenThu(id, n), X + mz + 9, 6 + hd / 2, zt, on ? RED : '#fff', { max: cw - mz - 14 });
        zone('xf' + n, X - 2, 2, cw + 4, hd + 8, () => { this.f = n; this.chieu = null; TG.keu(id, { v: .6 }); }, { snd: 'lat', ten: tenThu(id, n), cau: ['Lúc nhỏ', 'Nhánh 1', 'Nhánh 2'][n] + (that ? ' (dáng hiện tại)' : ' — xem trước tiến hoá') });
      });
    } else if (sp.mot && fw >= 160) {
      const lon = lv >= EVO_LV, cw = (fw - 8) / 2, zt = chuMin(12.5);
      [['Cấp 1–' + (EVO_LV - 1), !lon, EVO_LV - 1], ['Đã lớn (cấp ' + EVO_LV + '+)', lon, EVO_LV]].forEach(([t, on, l], n) => {
        const X = fx0 + n * (cw + 8);
        rr(X, 6, cw, hd, 12, on ? PAPER : 'rgba(20,48,58,.82)', on ? GOLD : 'rgba(248,236,210,.5)', on ? 3.2 : 2);
        tx(t, X + cw / 2, 6 + hd / 2, zt, on ? RED : '#fff', { al: 'center', max: cw - 12 });
        zone('xl' + n, X - 2, 2, cw + 4, hd + 8, () => { if (!co) this.lv = l; }, { snd: 'lat', ten: t });
      });
    }

    // thanh điều khiển dưới cùng: tên + vai trò bên trái, 4 ô kỹ năng + nút Thả chiêu ngẫu nhiên bên phải
    panel(10, dockY, W - 20, dockH, { r: 14, fill: 'rgba(18,44,54,.92)', bd: GOLD });
    const kn = knOf(id, f), sz = Math.min(50, dockH - 12), kg = 6, randW = clamp(W * .16, 104, 138);
    const randX = W - 18 - randW, sk0X = randX - 10 - 4 * sz - 3 * kg, skY = dockY + (dockH - sz) / 2;
    kn.forEach((k, i) => {
      const X = sk0X + i * (sz + kg), on = this.chieu && this.chieu.i === i;
      if (on) rr(X - 3, skY - 3, sz + 6, sz + 6, sz * .24, null, GOLD, 3.5);
      oKN(X, skY, sz, k, sp.el);
      zone('xsk' + i, X - 2, skY - 4, sz + 4, sz + 8, () => this.thuChieu(i), { snd: 0, ten: KN[k].ten, cau: 'Chạm xem thú thả kỹ năng ' + KN[k].ten });
    });
    btn('ngauchieu', randX, skY, randW, sz, 'Thả chiêu', () => this.thuChieu(), { k: 'danh', chu: 1, size: 14.5, c: '#c98412' });
    const infoW = Math.max(80, sk0X - 28), dangTen = sp.mot ? 'Thú câu đố' : ['Lúc nhỏ', 'Nhánh 1', 'Nhánh 2'][f];
    const vai = f ? sp.vai[f - 1] : (this.song3 ? 'Chạm thú thả chiêu · Kéo xoay 3D' : 'Chạm vào thú để xem thả chiêu');
    tx(tenThu(id, f), 22, dockY + dockH * .34, 20, '#fffdf4', { f: 'd', max: infoW });
    tx(dangTen + ' · ' + vai, 22, dockY + dockH * .72, chuMin(12.2), '#ffe9a3', { f: 'b', max: infoW });
  }
}

// ===== Hai nhánh tiến hoá =====
class Nhanh {
  // tr: trang của con này để quay lại đúng chỗ đang xem. Con chưa có thì chỉ so hai nhánh, không có nút chọn
  constructor(id, tr) { this.name = 'nhanh'; this.id = id; this.t = 0; this.tr = tr || null; }
  draw(dt) {
    this.t += dt; const id = this.id, that = S.own[id], sp = SPECIES[id], o = that || { lv: this.tr && this.tr.lv || capThu(), evo: 0 }, gs = that ? gearOf(S, id) : [], lv = Math.max(o.lv, EVO_LV), them = that ? sucCua(nhuCo(id, lv, o.evo || 1), id).them : null, st = [1, 2].map(n => statsOf(id, lv, n, gs, them)); drawScene(G, 'nom', 0, 0, W, H); G.fillStyle = 'rgba(12,47,58,.8)'; G.fillRect(0, 0, W, H); const tt = tenThu(id, 0), rx = thanh(tt, () => go(this.tr || new Detail(id)), ['ho']);
    nhanCap(48 + tw_(tt, 18, 'd') + 12, 9, lv, 14); canNho(rx - 48, 20, 15); zone('diem', rx - 94, 0, 90, 44, () => diemSheet(id, [1, 2], !!that), { ten: 'Tổng điểm chỉ số ' + DIEM_ST, cau: 'Hai nhánh bằng nhau, chỉ khác cách chia. Chạm để xem', ic: 'i_can' });
    // mỗi nhánh một cột: bên trái là thẻ và chỉ số (xanh là hơn nhánh kia, đỏ là kém), bên phải là lối đánh, hai ô chọn và khung đọc. Hai cột cùng mở một thứ (xem: 3 chiêu cuối, -1 bị động) nên đọc đoạn nào là so được ngay với đoạn bên kia
    const cong = KN[sp.bo[0]].k === 'c', cw = (W - 30) / 2, y0 = 46, h = H - y0 - 8, by = y0 + h - 52, rong = H > 480, tz = rong ? 52 : W < 860 ? 42 : 46, S2 = [['mau', 'hp'], cong ? ['cong', 'atk'] : ['phep', 'mag'], ['giap', 'def'], ['khang', 'res'], ['toc', 'spd']];
    const a = rong ? 138 : clamp((by - y0 - 122) / 1.24, 80, W < 860 ? 90 : 108), ys = y0 + 11 + a * 1.24 + 9, dg = Math.min(36, (by - 8 - ys) / 5), f = clamp(dg * .7, chuMin(12.5), 19), wc = f * 1.34 + 6 + tw_('999', f) + 5 + tw_('+99%', chuMin(f * .84)), cl = Math.max(a, wc), x2 = 12 + cl + 13, wd = cw - x2 - 12, wv = wd - tz * 2 - 18, yt = y0 + 10, yd = yt + tz + 10, hd = by - 7 - yd;
    const zv = [16, 15, 14, 13, 12.5].map(chuMin).find(z => sp.vai.every(t => tenDoc(t, wv, z).every(l => tw_(l, z) <= wv))) || chuMin(12.5);
    if (this.xem == null) this.xem = 3; const ut = [1, 2].map(n => ({ atk: st[n - 1].atk, mag: st[n - 1].mag, nt: netK(id, n) })), DOC = [1, 2].map((n, k) => { const o = this.xem < 0 ? docNet(id, n) : docKN(ultOf(id, n), sp.el, 3, ut[k]); o.nhan = o.nhan.filter(t => !/^Hệ /.test(t)); if (rong && this.xem > 0) o.y = bhKN(ultOf(id, n)).map(t => [t]); return o; }), xg = DOC.some(o => tw_(o.ten, rong ? 15.5 : 12.5, 'd') + 8 + nhanW(o.nhan) > wd - LE_VAN * 2), size = coVan(DOC.map(o => Object.assign(o, { xg })).map(o => [o, wd - LE_VAN * 2, hd - dauDoc(o, wd - LE_VAN * 2) - 8])); // hệ thì thẻ đã có rồi; một bên phải xuống hàng nhãn thì cả hai cùng xuống cho thẳng
    [1, 2].forEach((n, k) => {
      const x = 10 + k * (cw + 10), on = o.evo === n, X2 = x + x2, xt = x + 12 + (cl - a) / 2; panel(x, y0, cw, h, { fill: on ? '#fff6dd' : PAPER }); if (on) rr(x, y0, cw, h, 14, null, GOLD, 5); thuCard(xt, y0 + 11, a, a * 1.24, { id, evo: n, lv }, { dong: 1 }); zone('nx' + n, xt, y0 + 12, a, a * 1.24, () => go(new XemThu(id, () => this, { f: n, lv })), { ten: 'Xem trước ' + tenThu(id, n), cau: 'Chạm mở khung xem lớn, ngắm tiến hoá và xem thả chiêu' });
      S2.forEach(([ic, key], i) => { const v = st[k][key], v2 = st[1 - k][key], d = Math.round((v / v2 - 1) * 100), co = Math.abs(v / v2 - 1) > .02, X = x + 12 + (cl - wc) / 2, Y = ys + dg * (i + .5), m = co ? d > 0 ? '#2d6b4f' : '#b0331f' : '#5d4a48', z = f * 1.34; ico(G, hinhBT(ic), X, Y - z / 2, z); tx(v, X + z + 6, Y, f, co ? m : INK); if (co) tx((d > 0 ? '+' : '−') + Math.abs(d) + '%', X + wc, Y, chuMin(f * .84), m, { al: 'right' }); goi(X - 4, Y - dg / 2, wc + 8, dg, tenBT(ic) + ' ' + v, co ? (d > 0 ? 'Hơn' : 'Kém') + ' nhánh kia ' + Math.abs(d) + '%' : 'Ngang nhánh kia', hinhBT(ic)); });
      const V2 = tenDoc(sp.vai[k], wv, zv); V2.forEach((l, i) => tx(l, X2 + 2, yt + tz / 2 + (i - (V2.length - 1) / 2) * zv * 1.24, zv, '#2d6b4f', { max: wv }));
      const xo = j => X2 + wd - tz * (2 - j) - 8 * (1 - j); [[-1, 'nb', null], [3, 'nu', ultOf(id, n)]].forEach(([i, z, q], j) => oDoc(z + n, xo(j), yt, tz, tz, q, sp.el, i < 0 ? 'Bị động' : 'Chiêu cuối', this.xem === i, () => { this.xem = i; }));
      khungDoc('dn' + n, this['s' + n] || (this['s' + n] = { y: 0 }), X2, yd, wd, hd, Object.assign(DOC[k], { size, key: this.xem, nen: '#fffaf0', tro: xo(this.xem < 0 ? 0 : 1) + tz / 2 }));
      const g0 = evoCost(id), g1 = that ? doiNhGia(S, id) : 0, ten = tenThu(id, n), X = x + 12, w = cw - 24, bang = (nen, s, z, cau) => { rr(X, by, w, 44, 13, nen, INK, 2.5); bh(s, x + cw / 2, by + 22, z, INK, { al: 'center' }); goi(X, by - 2, w, 48, cau); };
      if (!that) bang('#ecdcb8', '{khoa}  {cap}' + EVO_LV + '  {ho}' + g0, 17, 'Chưa có, lớn ở cấp ' + EVO_LV + ' với ' + g0 + ' hổ phách');
      else if (on) bang('#e9d08a', '{tich}', 22, 'Đang theo nhánh này');
      else if (!o.evo) btn('nh' + n, X, by, w, 46, 'Chọn ' + ten, () => ask('Thành ' + ten + '?', 'Tốn ' + g0 + ' hổ phách, đang có ' + S.ho + '. Sau này đổi sang nhánh kia được, nhưng lại tốn ' + g0 + ' hổ phách nữa.', 'Tiến hoá', () => { const c = chupBo(S); if (!evolve(S, id, n)) return; commit(); go(new Evo(id, 0, n, moiBo(S, c), this.tr && this.tr.ve)); }, { c: '#c98412' }), { k: 'lon', so: (o.lv < EVO_LV ? '{cap}' + EVO_LV + '  ' : '') + '{ho}' + g0, c: '#c98412', size: 16, f: 'd', dis: !canEvo(S, id), why: o.lv < EVO_LV ? 'Cần cấp ' + EVO_LV + ', giờ mới cấp ' + o.lv : 'Cần ' + g0 + ' hổ phách, đang có ' + S.ho + '. Qua ải mới, hạ trùm hoặc úp trùng thì có.' });
      else btn('nh' + n, X, by, w, 46, 'Đổi sang ' + ten, () => ask('Đổi thành ' + ten + '?', (g1 ? 'Tốn ' + g1 + ' hổ phách, đang có ' + S.ho + '.' : 'Lần này miễn phí, vì con này lớn từ trước khi có nhánh.') + ' Cấp và đồ giữ nguyên.', 'Đổi', () => { const cu = o.evo; if (!doiNhanh(S, id)) return; commit(); go(new Evo(id, cu, n, null, this.tr && this.tr.ve)); }, { c: '#c98412' }), { k: 're', so: '{ho}' + g1, cau: g1 ? 'Tốn ' + g1 + ' hổ phách' : 'Lần này miễn phí', c: '#c98412', size: 16, f: 'd', dis: S.ho < g1, why: 'Cần ' + g1 + ' hổ phách, đang có ' + S.ho });
    });
  }
}

// ===== Tiến hoá =====
// một thứ mới được cộng nhờ con này lớn lên (từ moiBo): hình, tên, được gì, bậc mấy, mặt hai con của duyên. s: câu đủ
const boMoi = l => { const D = l.l === 'duyen' ? DUYEN[l.k] : l.l === 'hoi' ? HOI[l.k] : VUNG[l.k], v = so(D.h[l.b - 1]); return { ic: l.l === 'duyen' ? 'duyen' : l.l === 'hoi' ? 'hoi3' : l.ic, ten: l.l === 'vung' ? AREAS[l.k].ten : D.ten, dong: l.l === 'vung' ? bhVung[l.k](v) : bhHK[D.k](v), b: l.b, n: D.h.length, c: l.l === 'duyen' ? D.c : [], s: l.s }; };
class Evo {
  constructor(id, tu, den, len, ve) { TG.can('tron'); this.name = 'evo'; this.ve = ve || null; this.len = len || []; this.id = id; this.tu = tu; this.den = den; this.t = 0; this.p = 0; this.am = 0; this.fl = 0; this.done = 0; this.cx = W / 2; this.run(); }
  async run() { sfx('tienhoa', { nhanh: 1.15, uu: 1 }); await wait(500); await tw(1500, k => { this.am = k; }, 'io'); await wait(150); for (let i = 1; i <= 3; i++) { this.crack = i; shk = calm() ? 0 : 6 + i * 2; sfx('nut', { nhanh: .9 + i * .08, v: .7 + i * .14, uu: 1 }); burst(this.cx, this.cy, 10 + i * 5, { c: ['#f2992b', '#fde2a0', '#c5641a'], v: 180 + i * 50 }); await wait(330); } sfx('xonghoa', { uu: 1 }); TG.keu(this.id, { tre: .95, uu: 1 }); this.fl = 1; this.p = 1; this.am = 0; this.crack = 0; burst(this.cx, this.cy, 60, { c: ['#f2992b', '#fde2a0', '#fff', EL[SPECIES[this.id].el].c], v: 380, k: 'card', s: 11, life: 1300 }); ring(this.cx, this.cy, '#fff', 220, 24); await tw(500, k => { this.fl = 1 - k; }); await tw(400, k => { this.done = k; }, 'io'); say(tenThu(this.id, this.tu) + ' thành ' + tenThu(this.id, this.den)); }
  draw(dt) {
    this.t += dt; const id = this.id, E = EL[SPECIES[id].el], o = S.own[id], d = this.done; G.fillStyle = shade(E.d.length === 7 ? E.d : '#333333', -.35); G.fillRect(0, 0, W, H); const Lh = this.len.slice(0, 2).map(boMoi), hl = Lh.length * 52; this.cy = H * .53 - hl * .47 * d; this.cx = W / 2 - W * .22 * d; const X0 = this.cx; G.save(); if (shk > .2) { G.translate((Math.random() - .5) * shk, (Math.random() - .5) * shk); shk *= .88; }
    G.fillStyle = E.c; G.globalAlpha = .28 + d * .25; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + this.t * (calm() ? 0 : .00016), b = a + Math.PI / 16; G.beginPath(); G.moveTo(X0, this.cy); G.lineTo(X0 + Math.cos(a) * 1400, this.cy + Math.sin(a) * 1400); G.lineTo(X0 + Math.cos(b) * 1400, this.cy + Math.sin(b) * 1400); G.fill(); } G.globalAlpha = 1;
    const c0 = Math.min(H * .74, 380), ch = c0 + (Math.min(c0, H - 56 - hl) - c0) * d, cw = ch / 1.24, x = X0 - cw / 2, y = this.cy - ch / 2, j = this.am > .05 && this.am < 1 && !calm() ? Math.sin(this.t * .05) * 3 * this.am : 0; thuCard(x + j, y, cw, ch, { id, lv: o.lv, evo: this.p ? this.den : this.tu }, { glow: this.p ? GOLD : null, dong: 1, px: c0 / 1.24 * 1.12 * RS() }); if (!this.p) Thu3D.hinh(id, this.den, c0 / 1.24 * 1.12 * RS(), null, 1);
    if (this.am) { G.save(); G.beginPath(); G.roundRect(x + j - 4, y - 4, cw + 8, ch + 8, 18); G.clip(); const t = y + ch + 8 - (ch + 20) * this.am; G.fillStyle = 'rgba(242,153,43,.86)'; G.beginPath(); G.moveTo(x - 20, y + ch + 20); G.lineTo(x - 20, t); for (let i = 0; i <= 12; i++) G.lineTo(x - 10 + (cw + 20) * i / 12, t + Math.sin(i * 1.3 + this.t * .006) * 6 * (this.am < 1 ? 1 : 0)); G.lineTo(x + cw + 20, y + ch + 20); G.fill(); G.fillStyle = 'rgba(253,226,160,.5)'; G.beginPath(); G.ellipse(x + cw * .25, y + ch * .3, cw * .06, ch * .2 * this.am, .15, 0, 7); G.fill(); if (this.crack) { G.strokeStyle = '#fff7df'; G.lineWidth = 5; const cr = ['M.5 .5L.38 .36L.44 .2L.3 0', 'M.5 .5L.66 .44L.72 .28L1 .22M.5 .5L.4 .66L.18 .7L0 .86', 'M.5 .5L.6 .68L.56 .84L.7 1M.5 .5L.24 .46L0 .4']; G.beginPath(); for (let i = 0; i < this.crack; i++) cr[i].replace(/([ML])([\d.]+) ([\d.]+)/g, (_, c, a, b) => G[c === 'M' ? 'moveTo' : 'lineTo'](x + cw * a, y + ch * b)); G.stroke(); } G.restore(); }
    G.restore(); if (this.fl > 0) { G.fillStyle = `rgba(255,250,235,${this.fl})`; G.fillRect(0, 0, W, H); }
    if (d) { G.globalAlpha = d; const X = W * .5 + 6, w = W - X - 16, u = ultOf(id, this.den), th = sucCua(S, id).them, a = statsOf(id, o.lv, this.tu, gearOf(S, id), th), b = statsOf(id, o.lv, this.den, gearOf(S, id), th), u2 = { atk: b.atk, mag: b.mag, nt: netK(id, this.den) }, D2 = [docNet(id, this.den), docKN(u, SPECIES[id].el, 3, u2)], tz = 48, w1 = w - LE_VAN * 2, ht = H - 12 - tz - 10 - 62 - 62, size = coVan(D2.map(o => [o, w1, ht - dauDoc(o, w1) - 8])), hd = Math.min(ht, Math.max(...D2.map(o => dauDoc(o, w1) + khucVan(o.van, w1, size, o.co).length * size * GIAN + 12))); let q = Math.max(10, (H - hd - tz - 10 - 62 - 56) / 2);
      // tên mới, hai ô chọn bị động hay chiêu cuối, khung đọc, sáu chỉ số kèm phần hơn, rồi nút
      if (this.xem == null) { this.xem = 1; this.xs = { y: 0 }; } const xo = i => X + w - tz * (2 - i) - 8 * (1 - i); tx(tenThu(id, this.den), X, q + tz / 2, 29, PAPER, { f: 'd', out: INK, max: w - tz * 2 - 22 }); [['kb', null, 'Bị động'], ['ku', u, 'Chiêu cuối']].forEach(([z, k, t], i) => oDoc(z, xo(i), q, tz, tz, k, SPECIES[id].el, t, this.xem === i, () => { this.xem = i; })); q += tz + 10; khungDoc('doc', this.xs, X, q, w, hd, Object.assign(D2[this.xem], { size, key: this.xem, tro: xo(this.xem) + tz / 2 })); q += hd + 10;
      [['mau', 'hp'], ['cong', 'atk'], ['phep', 'mag'], ['toc', 'spd'], ['giap', 'def'], ['khang', 'res']].forEach(([k, n], i) => { const p = a[n], v = b[n], c3 = w / 3, A = X + (i % 3) * c3, B = q + (i / 3 | 0) * 26 + 12, wv = tw_(v, 16.5); ico(G, hinhBT(k), A, B - 11, 22); tx(v, A + 28, B, 16.5, '#fff'); if (v !== p) tx((v > p ? '+' : '−') + Math.abs(v - p), A + 34 + wv, B, 13.5, v > p ? '#c9f0a8' : '#ffb39c'); goi(A - 2, B - 13, c3, 26, tenBT(k) + ' ' + v, v === p ? 'Như cũ' : 'Trước là ' + p, hinhBT(k)); }); btn('k', X, Math.min(H - 58, q + 58), Math.min(w, 220), 48, 'Đẹp!', () => go(new Detail(id, this.ve)), { k: 'tich', c: '#2b7a6b', size: 18, f: 'd' }); let ly = H - 6 - hl; const wl = W * .5 - 18; Lh.forEach(l => { rr(12, ly, wl, 46, 11, '#dcebc4', '#57a84c', 2.5); ico(G, l.ic, 20, ly + 8, 30, '#b5713c'); const nm = l.c.length * 34; tx(l.ten, 60, ly + 14, 14.5, '#2d5b2f', { max: wl - 62 - nm }); const wb = bh(l.dong, 60, ly + 33, 14, '#23563f', { goi: 0 }); chamMuc(60 + wb + 9, ly + 33, l.b, l.n); l.c.forEach((c, j) => mat(c, S.own[c] ? S.own[c].evo : 0, 12 + wl - 6 - nm + j * 34, ly + 8, 30, { lw: 2 })); goi(12, ly, wl, 46, l.ten, l.s, l.ic); ly += 52; }); G.globalAlpha = 1; }
  }
}
