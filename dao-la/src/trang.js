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
  const sp = SPECIES[id], z = chuMin(13.8), hd = 54, noi = 'Máu, Công, Phép, Giáp, Kháng nhân (16 + cấp)/26 và +20% khi tiến hoá; Tốc nhân (0,8 + 0,02×cấp) và +10% khi tiến hoá. Chí mạng cơ bản là 8%. Đồ và duyên nhân theo %, Sưu tập cộng thẳng sau cùng.';
  openModal(sheet(520, w => 58 + ds.length * hd + 6 + 40 + lines(noi, w - 40, z).length * z * 1.38 + 52, '', (x, y, w, h) => {
    bh('{can}' + DIEM_ST, x + 18, y + 28, 25, RED, { f: 'd', cau: 'Thú nào, dạng nào cũng đúng ' + DIEM_ST + ' điểm chỉ số' }); bh('{mau}5 = {can}1', x + w - 62, y + 28, 16, '#5d4a48', { al: 'right', cau: 'Máu tính 5 ăn 1' });
    let q = y + 56; const X = x + 20, X1 = X + 50, bw = w - 40 - 50; for (const n of ds) {
      const st = n === 2 && sp.st2 ? sp.st2 : sp.st, d = DIEM_CHIA.map(c => c[1] ? st[c[1]] : st[0] / 5), t = d.reduce((a, v) => a + v, 0); mat(id, n, X, q, 42, { lw: 2.4 }); goi(X, q, 42, 42, tenThu(id, n), 'Điểm gốc chia ra như bên cạnh'); let A = X1;
      G.save(); G.beginPath(); G.roundRect(X1, q, bw, 42, 11); G.clip(); DIEM_CHIA.forEach((c, i) => { const k = bw * d[i] / t; G.fillStyle = c[2]; G.fillRect(A, q, k + 1, 42); if (i) { G.fillStyle = INK; G.fillRect(A - 1, q, 2, 42); } A += k; }); G.restore(); rr(X1, q, bw, 42, 11, null, INK, 3); A = X1;
      DIEM_CHIA.forEach((c, i) => { const k = bw * d[i] / t, v = so(r2(d[i])), tv = tw_(v, 14.5), i1 = Math.min(20, k - tv - 7), a0 = A + (k - Math.max(0, i1) - 2 - tv) / 2; if (i1 > 8) ico(G, hinhBT(c[0]), a0, q + 21 - i1 / 2, i1); tx(v, a0 + Math.max(0, i1) + 2, q + 21, 14.5, INK); goi(A, q - 3, k, 48, tenBT(c[0]) + ' ' + v + ' điểm', BTG[c[0]][2], hinhBT(c[0])); A += k; }); q += hd; }
    bh('{can} × {cap}{lon}' + (co ? '  +  {do_}  +  {duyen}  +  {suu}' : ''), x + w / 2, q + 20, 18.5, INK, { al: 'center', cau: 'Chỉ số ở trang này tính từ điểm gốc nhân theo cấp và tiến hoá' + (co ? ', rồi cộng % từ đồ/duyên và cộng thẳng Sưu tập' : '') }); q += 44; para(noi, X, q, w - 40, z, '#4b3a3c', { lh: z * 1.38 });
    btn('xemct', x + w / 2 - 96, y + h - 44, 192, 34, 'Xem bảng công thức', () => { closeModal(); help(2); }, { k: 'so', size: 13.5, is: 18, chu: 1, c: '#2b6a78' });
  }));
}
// tổng điểm gốc, có dấu hỏi tròn ở cuối: chạm được để đọc thêm. cx: giữa dòng
function canNho(cx, y, z = 14, c = '#dfeeee') { const s = '{can}' + DIEM_ST, w = bhW(s, z), X = cx - (w + z + 10) / 2, k = z * .62; bh(s, X, y, z, c, { goi: 0 }); rr(X + w + 7, y - k, k * 2, k * 2, k, null, c, 1.6); tx('?', X + w + 7 + k, y + .2, chuMin(12), c, { al: 'center' }); return w + z + 10; }
// ===== Khung đọc: kỹ năng và bị động viết thành đoạn văn liền mạch, số và tên hiệu ứng tô màu, dài thì cuộn =====
const khucNho = new Map(), GIAN = 1.42, KHIT = 1.34; // giãn dòng thường, và mức khít nhất để khỏi phải cuộn vì dư đúng một dòng
// hiệu ứng mà kỹ năng (hay bị động) này có: đầu câu chữ nào cũng viết hoa, nên "Hồi", "Chậm" ở đó chỉ tô màu khi đúng là hiệu ứng của nó
const fxVan = k => fxCo(k);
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
const docNet = (id, f) => ({ ten: netOf(id, f).ten, nhan: ['Bị động, tự chạy, không phải bấm', ['Áp dụng: ' + apInfo(netOf(id, f)).ten, apInfo(netOf(id, f)).bg]], van: vanNet(netK(id, f)), co: fxVan(netK(id, f)) });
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
  const isUlt = !!(k && KN[k] && KN[k].ult && !o.khoa);
  const c = Math.min(h - 12, w - 12), cx = x + (w - c) / 2, cy = y + (h - c) / 2 + (isP(id) ? 1.5 : 0);
  if (isUlt) veHaoQuangUlt(x, y, w, h, 12, on, 6.5, 11, 7, { gon: w < 54 });
  rr(x, y, w, h, 12, on ? PAPER : '#24525f', on ? GOLD : 'rgba(248,236,210,.42)', on ? 3.5 : 2);
  if (k) oKN(cx, cy, c, k, el, { toi: o.khoa, ultFx: 0 }); else { rr(cx, cy, c, c, c * .2, '#fff6dd', INK, 2.5); ico(G, 'net', cx + c * .08, cy + c * .08, c * .84); }
  if (isUlt) veVienUlt(x, y, w, h, h, 12, { padX: 6.5, padTop: 11, padBot: 7, gon: w < 54, noCrest: h < 50 });
  if (o.khoa) { ico(G, 'khoa', cx + c * .27, cy - 1, c * .46); const z = chuMin(12), wl = bhW('{cap}' + o.khoa, z) + 8; rr(cx + (c - wl) / 2, cy + c - z - 9, wl, z + 6, 7, INK); bh('{cap}' + o.khoa, cx + c / 2, cy + c - z / 2 - 6, z, '#ffe9a3', { al: 'center', goi: 0 }); } if (o.khac) ico(G, 'i_khac', x + w - 14, y - 7, 20);
  zone(id, x - 2, y - 2, w + 4, h + 4, fn, { ten, cau: [k ? '' : 'Bị động, tự chạy, không phải bấm', o.khoa ? 'Mở ở cấp ' + o.khoa : '', o.khac || ''].filter(Boolean).join('. ') });
}
// chấm bậc: b bậc đã có trong n bậc
const chamMuc = (x, y, b, n, z = 9) => { for (let i = 0; i < n; i++) { G.save(); G.translate(x + z / 2 + i * (z + 3), y); G.rotate(.785); rr(-z * .38, -z * .38, z * .76, z * .76, 2, i < b ? GOLD : 'rgba(255,255,255,.3)', INK, 1.6); G.restore(); } return n * (z + 3); };
// ===== Xem trước thả kỹ năng trên sân khấu thú: 19 nhóm động tác 3D xương + 2D + hiệu ứng riêng phủ đủ 144 kỹ năng =====
const CHIEU_ACT = {};
for (const [act, ds] of Object.entries({
  kep:   'kepthan cangdo kepphoi catkhoanh tayao',
  can:   'cangom menran nghienhat gionrum caymoi mo modong',
  luoi:  'luoidai',
  huc:   'hucnhe huccuon trauve batduoc uimom vachda cayruong chammuc phongdat_vovai phongdat_quyenphap',
  lan:   'lanvuong lanlongloc xayhai xaytoiben taudien_chayngang',
  nhay:  'nhaytrieu giamsan dapmai biado dethot giatoi dapheo nungchay ngarom dungneu kientroi roinuoc_teucuoi',
  lo:    'monaplo demruc phahoi soiuc rotnuoc batnut nuongmuc sieuthuoc_rotnuoc sieuthuoc_doba',
  song:  'songbuom quangluoi lacthung matthuyen maicheo thagau quaybun muatrut phongvay roinuoc_quatnuoc roinuoc_rongphun gioman',
  xoay:  'baove thoidat quatnguoc phephay chintrau quatla bayday giatkep vaymuc kemdao_giolanh matna_latmat quatnan',
  canh:  'saicanh luonvong danchim muathao canhphuong ganhgao',
  ban:   'nemtan nemvo votron phonggiay xepgiay xuban rangno rungbuong rutrom ramrom voianda dovoi xinchu bongngua demram kemdao_phahoi kemdao_dongthung kemdao_kemong matna_cuoimim loakinh',
  but:   'muabut khacten quetduoi quetvoi quettrau',
  set:   'samdau setsung nhieusong nhieuhat dutsong votivi vongkhoi khoimu tebuot taudien_xetdien taudien_luongdien matna_tuongco',
  trong: 'trongtroi trongdong tiengsao_2 govung gonap aloalo caphuong tiendien rere ranhe hatkhuya tiengvong taudien_chuong roinuoc_haoman kemdao_bopken matna_muadem',
  sao:   'tiengsao namgio banhkhuc anten lenden chonoi bangvang congthap taudien_lenben matna_hoadia',
  re:    'requan bemang buoclat roinuoc_giatday',
  hoi:   'nhumam nuocmat gautrong vottrang ralo mobanh daynieu xoicom moitrau keomo phongdat_daptay sieuthuoc_hamthuoc sieuthuoc_xonghoi sieuthuoc_sacba',
  khien: 'luytre giucua upthung goila trumrom mimmieng dambun chemua giunhiet phongdat_dungtan phongdat_tuongdat',
  gong:  'trungmat napsung omthan nghienrang boong nghiengnon thapnen',
})) for (const k of ds.split(' ')) CHIEU_ACT[k] = act;
const actCua = k => CHIEU_ACT[k] || CHIEU_ACT[muonKN(k)] || (KN[k] && (KN[k].hoi || KN[k].hoiT && !KN[k].suc) ? 'hoi' : KN[k] && (KN[k].khien || KN[k].khienT && !KN[k].suc) ? 'khien' : 'ban');
const nhatCua = k => { const d = KN[k]; if (!d) return 1; if (d.lan) return d.lan; if (d.to && d.to[0] === 'r') return +d.to[1] || 3; if (d.to === '2') return 2; return 1; };
// nội suy mượt theo mốc thời gian [[t0, v0], [t1, v1], ...]
function noiSuy(p, pts) {
  if (p <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (p <= pts[i][0]) {
      const a = pts[i - 1], b = pts[i], u = (p - a[0]) / Math.max(1e-4, b[0] - a[0]);
      const e = u * u * (3 - 2 * u);
      return a[1] + (b[1] - a[1]) * e;
    }
  }
  return pts[pts.length - 1][1];
}
function chieuMoi(id, f, idx = null, lastK = -1) {
  const sp = SPECIES[id], kn = knOf(id, f);
  let i = idx;
  if (i == null) { const ds = [0, 1, 2, 3].filter(j => j !== lastK); i = ds[(Math.random() * ds.length) | 0]; }
  const k = kn[i], d = KN[k]; if (!d) return null;
  const el = (d.el && EC[d.el]) ? d.el : (EC[sp.el] ? sp.el : 'x'), elAm = TiengThu.TEP[sp.el] ? sp.el : 'dat';
  const act = actCua(k), nhat = nhatCua(k);
  const loai = typeof loaiKN === 'function' ? loaiKN(k) : [];
  try {
    TG.can(elAm);
    const treKy = KY_SOM.has(muonKN(k)) ? .06 : d.ult ? .26 : .14;
    if (KY[muonKN(k)]) { TiengThu.san(['ky_' + KY[muonKN(k)][0]]); TG.phat('ky_' + KY[muonKN(k)][0], { v: KY[muonKN(k)][1] * .95, tre: treKy, uu: 1 }); }
    if (d.ult) { TG.phat('chieucuoi', { v: .65, uu: 1 }); TG.keu(id, { v: .8, tre: .1 }); TG.phat('cuoi_' + elAm, { v: .82, tre: .38, uu: 1 }); }
    else if (d.suc) TG.phat('trung_' + (d.n ? 'x' : elAm), { v: .75, tre: .24, uu: 1 });
    else if (d.hoi || d.hoiT && !d.suc) TG.phat('hoi', { v: .82, tre: .16, uu: 1 });
    else if (d.khien || d.khienT && !d.suc) TG.phat('khien', { v: .82, tre: .16, uu: 1 });
    else if (d.gay) TG.phat('xau', { v: .78, tre: .16, uu: 1 });
    else TG.phat('tot', { v: .78, tre: .16, uu: 1 });
  } catch (e) {}
  const dur = d.ult ? 1680 : nhat >= 3 ? 1480 : 1260;
  nudge(dur + 250);
  return { id, k, i, f, el, d, act, nhat, ult: !!d.ult, loai, t: 0, dur, seed: Math.random() * 10 };
}
// tính chuyển động 2D lẫn bộ xương 3D (p3) riêng biệt cho từng loại kỹ năng
function chieuDong(c, as) {
  if (!c || calm()) return null;
  const p = clamp(c.t / c.dur, 0, 1), act = c.act, nhat = c.nhat, cols = Array.isArray(EC[c.el]) ? EC[c.el] : [EC[c.el] || GOLD, '#fff6dd', GOLD], col = cols[0], k = c.k;
  const tail = p > .82 ? Math.max(0, 1 - (p - .82) / .18) : 1; // trả êm về 0 ở cuối chiêu
  let dx = 0, dy = 0, sc = 1, sx = 1, sy = 1, rot = 0, yaw = 0, cao = 0;
  const b = {}, pos = [0, 0, 0], ng = [0, 0, 0];
  let nham = 0, mau = null, mk = 0, loe = 0;
  const nhun = v => { const s = 1 / Math.sqrt(Math.max(.45, v)); b.goc = { s: [s, v, s] }; };

  if (act === 'kep') {
    // kéo rộng hai càng/tay rồi lao chém xoẹt (nhiều nhát thì đảo trái-phải liên tiếp)
    const w = noiSuy(p, [[0, 0], [.22, -1], [.44, 1.15], [.72, .25], [1, 0]]);
    const n2 = nhat > 1 && p >= .24 && p <= .78 ? Math.sin((p - .24) / .54 * Math.PI * nhat * 2) : 0;
    const chop = clamp(noiSuy(p, [[0, 0], [.22, 0], [.36, 1], [.6, .8], [.85, 0]]), 0, 1);
    dx = as * (.19 * w + .04 * n2); dy = -as * .05 * Math.max(0, w);
    rot = .22 * w + .14 * n2; sx = 1 + .1 * Math.abs(w); sy = 1 - .06 * Math.max(0, -w);
    yaw = 24 * w + 22 * n2;
    pos[2] = .55 * Math.max(0, w) - .18 * Math.max(0, -w);
    b.than = { r: [26 * w, -24 * Math.max(0, -w) + 28 * n2, -10 * n2] };
    b.dau = { r: [-12 * w, 12 * n2, 0] };
    b.tayP = { r: [-58 * Math.max(0, -w) + 64 * chop + 36 * n2, -25 * chop, -38 * Math.max(0, -w) + 28 * chop], s: 1 + .18 * chop };
    b.tayT = { r: [-52 * Math.max(0, -w) + 56 * chop - 36 * n2, 25 * chop, 38 * Math.max(0, -w) - 28 * chop], s: 1 + .16 * chop };
    b.kepP = { r: [0, 0, -34 * Math.max(0, -w) + 24 * chop] };
    b.kepT = { r: [0, 0, 34 * Math.max(0, -w) - 24 * chop] };
    if (k === 'cangdo' || k === 'kepthan') { b.lua = { s: [1 + .7 * chop, 1 + 1.1 * chop, 1 + .7 * chop] }; mau = '#ff5a18'; mk = .32 * chop; }
    nhun(1 - .14 * Math.max(0, -w) + .08 * chop);
    if (chop > .85) loe = .35 * tail;
  } else if (act === 'can') {
    // ngửa đầu há ngoác hàm rồi lao phập tới cắn và lắc đầu xé
    const open = noiSuy(p, [[0, 0], [.22, 1], [.36, -.15], [.72, 0], [1, 0]]);
    const lunge = noiSuy(p, [[0, 0], [.2, -.6], [.38, 1.2], [.58, .85], [.82, 0], [1, 0]]);
    const shake = p > .38 && p < .68 ? Math.sin((p - .38) * 58) * (1 - (p - .38) / .3) : 0;
    dx = as * .22 * lunge; dy = -as * .09 * Math.max(0, open) + as * .04 * Math.max(0, lunge);
    rot = -.2 * open + .26 * Math.max(0, lunge) + .12 * shake;
    sx = 1 + .14 * Math.max(0, lunge); sy = 1 + .1 * open - .08 * Math.max(0, lunge);
    yaw = 18 * lunge + 22 * shake;
    pos[2] = .62 * Math.max(0, lunge) - .15 * open; pos[1] = .22 * Math.max(0, open);
    b.than = { r: [-20 * open + 30 * Math.max(0, lunge), 16 * shake, 12 * shake] };
    b.dau = { r: [-32 * open + 24 * Math.max(0, lunge), 22 * shake, 16 * shake], s: 1 + .14 * Math.max(0, lunge) };
    b.ham = { r: [48 * Math.max(0, open) - 10 * Math.max(0, lunge), 0, 0] };
    b.tayT = { r: [-26 * open + 34 * lunge, 0, -24 * lunge] }; b.tayP = { r: [-26 * open + 34 * lunge, 0, 24 * lunge] };
    nhun(1 - .14 * Math.max(0, -lunge) + .1 * open);
    if (p > .34 && p < .48) loe = .4;
  } else if (act === 'luoi') {
    // cóc cúi phồng má, há rộng miệng phóng dài lưỡi tới mục tiêu rồi giật về
    const charge = noiSuy(p, [[0, 0], [.22, 1], [.32, 0], [1, 0]]);
    const whip = noiSuy(p, [[0, 0], [.24, 0], [.4, 1], [.56, .95], [.74, 0], [1, 0]]);
    dx = -as * .07 * charge + as * .08 * whip; dy = as * .07 * charge - as * .04 * whip;
    sx = 1 + .14 * charge + .08 * whip; sy = 1 - .14 * charge + .06 * whip;
    rot = -.14 * charge + .12 * whip; yaw = 14 * whip;
    b.than = { r: [-14 * charge + 22 * whip, 0, 0] };
    b.dau = { r: [-22 * charge + 8 * whip, 0, 0], s: [1 + .16 * charge, 1 + .1 * charge, 1 + .12 * charge] };
    b.ham = { r: [52 * whip + 12 * charge, 0, 0] };
    b.luoi = { r: [8 * whip, 0, 0], p: [0, 0, .68 * whip], s: [1 + .2 * whip, 1 + .2 * whip, 1 + 3.4 * whip] };
    b.tayT = { r: [22 * charge - 18 * whip, 0, -28 * whip] }; b.tayP = { r: [22 * charge - 18 * whip, 0, 28 * whip] };
    nhun(1 - .18 * charge + .08 * whip);
  } else if (act === 'huc') {
    // cào chân lấy đà cúi sừng rồi húc lao thấp cực mạnh và hất ngược lên
    const paw = p < .24 ? Math.sin(p / .24 * Math.PI * 3) : 0;
    const rush = noiSuy(p, [[0, 0], [.22, -.55], [.46, 1.25], [.62, 1.05], [.84, 0], [1, 0]]);
    const gore = noiSuy(p, [[0, 0], [.44, 0], [.58, 1], [.76, 0], [1, 0]]);
    const hop4 = nhat > 1 && p > .25 && p < .8 ? Math.abs(Math.sin((p - .25) / .55 * Math.PI * nhat)) : 0;
    dx = as * (.26 * rush); dy = -as * (.06 * gore + .14 * hop4);
    rot = .26 * Math.max(0, rush) - .34 * gore - .1 * Math.max(0, -rush);
    sx = 1 + .15 * Math.max(0, rush); sy = 1 - .1 * Math.max(0, rush) + .12 * gore;
    yaw = 22 * rush;
    pos[2] = .78 * Math.max(0, rush) - .2 * Math.max(0, -rush); pos[1] = .35 * hop4 + .18 * gore;
    b.than = { r: [28 * Math.max(0, rush) - 24 * gore, 0, 0] };
    b.dau = { r: [38 * Math.max(0, rush) - 42 * gore, 0, 0] };
    b.mom = { r: [16 * Math.max(0, rush) - 24 * gore, 0, 0] };
    b.chanT = { r: [38 * paw - 28 * Math.max(0, rush), 0, 0] }; b.chanP = { r: [-38 * paw + 34 * Math.max(0, rush), 0, 0] };
    b.tayT = { r: [-35 * gore, 0, -25 * gore] }; b.tayP = { r: [-35 * gore, 0, 25 * gore] };
    nhun(1 - .14 * Math.max(0, -rush) + .12 * gore);
    if (gore > .5) loe = .42 * gore;
  } else if (act === 'lan') {
    // cuộn tròn lộn nhào 360°-720° lao tới mục tiêu (hoặc xoay cối đá tít mù)
    const spin = k === 'xayhai' || k === 'xaytoiben';
    const rollP = clamp((p - .16) / .58, 0, 1);
    const arc = Math.sin(rollP * Math.PI);
    const turns = spin ? (nhat >= 4 ? 3 : 2) : (k === 'lanlongloc' ? 2 : 1.5);
    if (spin) {
      dx = as * .14 * arc; dy = -as * .04 * Math.abs(Math.sin(rollP * Math.PI * turns));
      sx = 1 + .1 * arc; sy = 1 - .07 * arc;
      ng[1] = rollP * 360 * turns * tail;
      b.thot = { r: [0, rollP * 720 * tail, 0] };
      b.than = { r: [12 * arc, 0, 0] };
      b.tayT = { r: [0, 0, -52 * arc] }; b.tayP = { r: [0, 0, 52 * arc] };
      pos[2] = .42 * arc;
    } else {
      dx = as * (.28 * arc - .08 * noiSuy(p, [[0, 0], [.16, 1], [.24, 0]]));
      dy = -as * .12 * Math.abs(Math.sin(rollP * Math.PI * 2)) * arc;
      rot = rollP * Math.PI * 2 * turns;
      ng[0] = rollP * 360 * turns * tail;
      pos[2] = .75 * arc; pos[1] = .28 * Math.abs(Math.sin(rollP * Math.PI * 2));
      b.dau = { r: [35 * arc, 0, 0] }; b.tayT = { r: [45 * arc, 0, 25 * arc] }; b.tayP = { r: [45 * arc, 0, -25 * arc] };
    }
    nhun(1 - .18 * noiSuy(p, [[0, 0], [.14, 1], [.22, 0], [.72, 0], [.78, .8], [1, 0]]));
    if (rollP > .45 && rollP < .62) loe = .35;
  } else if (act === 'nhay') {
    // nhún thấp bật nhảy vọt lên cao rồi giáng trời đập nát mặt đất
    const crouch = noiSuy(p, [[0, 0], [.18, 1], [.26, 0], [1, 0]]);
    const air = noiSuy(p, [[0, 0], [.2, 0], [.44, 1], [.58, 0], [1, 0]]);
    const slam = noiSuy(p, [[0, 0], [.54, 0], [.62, 1], [.78, .2], [1, 0]]);
    const multi = k === 'giatoi' && p > .22 && p < .76 ? Math.abs(Math.sin((p - .22) / .54 * Math.PI * 2)) : 0;
    const yAir = multi || air;
    dx = as * (.18 * noiSuy(p, [[0, 0], [.2, 0], [.58, 1], [.78, .6], [1, 0]]));
    dy = as * .1 * crouch - as * .34 * yAir + as * .12 * slam;
    rot = -.14 * crouch - .24 * yAir + .32 * slam;
    sx = 1 + .16 * crouch - .1 * yAir + .24 * slam;
    sy = 1 - .18 * crouch + .18 * yAir - .22 * slam;
    cao = 16 * yAir - 8 * slam; yaw = 18 * yAir + 22 * slam;
    pos[1] = 1.18 * yAir; pos[2] = .65 * noiSuy(p, [[0, 0], [.22, 0], [.58, 1], [.82, 0]]);
    ng[0] = -18 * yAir + 26 * slam;
    b.than = { r: [18 * crouch - 22 * yAir + 36 * slam, 0, 0] };
    b.dau = { r: [-14 * yAir + 20 * slam, 0, 0] };
    b.tayT = { r: [-92 * yAir + 72 * slam, 0, -28 * yAir - 20 * slam] };
    b.tayP = { r: [-92 * yAir + 72 * slam, 0, 28 * yAir + 20 * slam] };
    b.bia = { r: [48 * slam, 0, 0] }; b.lua = { s: [1 + .9 * yAir + .8 * slam, 1 + 1.4 * slam, 1 + .9 * slam] };
    nhun(1 - .26 * crouch + .18 * yAir - .32 * slam);
    if (slam > .35) { mau = col; mk = .35 * slam; loe = .65 * slam; }
  } else if (act === 'lo') {
    // phồng ngực đỏ rực, bật nắp lò/vung/nút rồi phun trào luồng lửa/hơi nóng
    const puff = noiSuy(p, [[0, 0], [.28, 1], [.4, .2], [1, 0]]);
    const blast = noiSuy(p, [[0, 0], [.28, 0], [.42, 1], [.74, .85], [.9, 0], [1, 0]]);
    const vib = Math.sin(p * 85) * (puff * .018 + blast * .012);
    dx = as * (vib + .09 * blast); dy = as * .04 * puff - as * .05 * blast;
    sx = 1 + .14 * puff + .12 * blast; sy = 1 + .12 * puff - .06 * blast;
    rot = -.16 * puff + .2 * blast; yaw = -16 * puff + 26 * blast;
    b.than = { r: [-24 * puff + 28 * blast, 0, 0] };
    b.dau = { r: [-18 * puff + 12 * blast, 0, 0] };
    b.ham = { r: [44 * blast, 0, 0] };
    b.lo = { r: [-12 * puff + 26 * blast, 0, 0], s: [1 + .16 * puff, 1 + .18 * blast, 1 + .16 * puff] };
    b.vung = { r: [-36 * blast, 0, 22 * blast], p: [0, .38 * blast, 0] };
    b.nut = { p: [0, .55 * blast, .15 * blast], r: [45 * blast, 0, 0] };
    b.lua = { s: [1 + .9 * puff + 1.2 * blast, 1 + .9 * puff + 1.8 * blast, 1 + .9 * puff + 1.2 * blast] };
    b.khoi = { s: [1 + 1.2 * blast, 1 + 1.5 * blast, 1 + 1.2 * blast], p: [0, .28 * blast, 0] };
    b.tayT = { r: [-28 * puff + 32 * blast, 0, -52 * blast] }; b.tayP = { r: [-28 * puff + 32 * blast, 0, 52 * blast] };
    nhun(1 + .14 * puff - .08 * blast);
    mau = k === 'phahoi' || k === 'rotnuoc' || k === 'batnut' ? '#ff9848' : '#ff4214'; mk = .42 * Math.max(puff * .6, blast); loe = .45 * blast;
  } else if (act === 'song') {
    // chòng chành lắc sóng như thuyền/cá rồi dâng trào quăng sóng/lưới tới mục tiêu
    const rock = Math.sin(p * Math.PI * 3.5) * noiSuy(p, [[0, 0], [.18, 1], [.72, 1], [1, 0]]);
    const surge = noiSuy(p, [[0, 0], [.26, -.4], [.48, 1.1], [.72, .5], [1, 0]]);
    dx = as * .17 * surge; dy = -as * .09 * Math.abs(rock) - as * .05 * Math.max(0, surge);
    rot = .2 * rock + .15 * surge; yaw = 26 * rock;
    ng[2] = 24 * rock; pos[2] = .48 * Math.max(0, surge); pos[1] = .22 * Math.abs(rock);
    b.than = { r: [18 * surge, 18 * rock, 16 * rock] };
    b.tayT = { r: [45 * rock + 35 * surge, 0, -45 * Math.abs(surge)] };
    b.tayP = { r: [-45 * rock + 35 * surge, 0, 45 * Math.abs(surge)] };
    b.duoi = { r: [0, 42 * rock, 0] }; b.vay = { r: [0, 35 * rock, 0] };
    b.may = { s: [1 + .45 * Math.abs(surge), 1 + .35 * Math.abs(surge), 1 + .45 * Math.abs(surge)] };
    b.mua = { p: [0, -.25 * Math.max(0, surge), 0], s: [1 + .4 * Math.max(0, surge), 1 + .8 * Math.max(0, surge), 1 + .4 * Math.max(0, surge)] };
    nhun(1 + .08 * Math.abs(rock));
    mau = '#3ba6d8'; mk = .22 * Math.max(0, surge);
  } else if (act === 'xoay') {
    // xoay tít tạo cơn lốc hoặc quạt lia mạnh liên hồi đẩy gió ào ạt
    const whirl = k === 'baove' || k === 'chintrau' || k === 'giatkep';
    const actP = clamp((p - .12) / .68, 0, 1);
    const wave = Math.sin(actP * Math.PI);
    const fan = Math.sin(actP * Math.PI * 5);
    if (whirl) {
      dx = as * .08 * Math.sin(actP * Math.PI * 3) * wave; dy = -as * .15 * wave;
      rot = .12 * fan * wave;
      ng[1] = actP * 720 * tail; pos[1] = .48 * wave;
      b.tayT = { r: [-15 * wave, 0, -72 * wave] }; b.tayP = { r: [-15 * wave, 0, 72 * wave] };
      b.canhT = { r: [0, -35 * wave, -55 * wave] }; b.canhP = { r: [0, 35 * wave, 55 * wave] };
    } else {
      dx = as * .1 * wave; dy = -as * .05 * wave; rot = .22 * fan * wave; yaw = 38 * fan * wave;
      b.than = { r: [16 * wave, 34 * fan * wave, 14 * fan * wave] };
      b.tayP = { r: [-35 + 75 * fan * wave, 30 * fan * wave, 45 * wave] };
      b.tayT = { r: [-20 - 55 * fan * wave, -20 * fan * wave, -35 * wave] };
      b.quat = { r: [0, 58 * fan * wave, 28 * fan * wave] }; b.quatT = { r: [0, 52 * fan * wave, 0] }; b.quatP = { r: [0, -52 * fan * wave, 0] };
    }
    mau = '#66d6c6'; mk = .22 * wave;
  } else if (act === 'canh') {
    // dang rộng cánh vỗ bay vút lên rồi lượn chéo bổ nhào đẹp mắt
    const wing = noiSuy(p, [[0, 0], [.22, 1], [.68, 1], [.9, 0], [1, 0]]);
    const flap = Math.sin(p * Math.PI * 7) * wing;
    const dive = noiSuy(p, [[0, 0], [.28, -.6], [.54, 1.15], [.76, .3], [1, 0]]);
    dx = as * .22 * dive; dy = -as * (.22 * wing - .09 * Math.max(0, dive));
    rot = -.16 * wing + .28 * Math.max(0, dive); yaw = 24 * dive;
    pos[1] = .75 * wing - .22 * Math.max(0, dive); pos[2] = .55 * Math.max(0, dive);
    ng[0] = 22 * Math.max(0, dive) - 14 * wing; ng[2] = -18 * dive;
    b.canhT = { r: [18 * flap, -20 * wing, -64 * wing + 36 * flap] };
    b.canhP = { r: [18 * flap, 20 * wing, 64 * wing - 36 * flap] };
    b.tayT = { r: [-25 * wing + 42 * flap, 0, -68 * wing + 34 * flap] };
    b.tayP = { r: [-25 * wing + 42 * flap, 0, 68 * wing - 34 * flap] };
    b.quaiT = { r: [0, 0, -35 * flap] }; b.quaiP = { r: [0, 0, 35 * flap] };
    b.duoi = { r: [-24 * wing, 25 * flap, 0] };
  } else if (act === 'ban') {
    // vặn vai kéo tay lấy đà rồi vung ném/phóng vật (nhiều phát thì ném lia lịa liên tiếp!)
    const vol = nhat > 1 ? nhat : 1;
    let thr = 0, alt = 1;
    if (vol > 1 && p >= .16 && p <= .82) {
      const sp0 = (p - .16) / .66 * vol, u = sp0 % 1;
      alt = (sp0 | 0) % 2 ? -1 : 1;
      thr = noiSuy(u, [[0, -.8], [.36, 1.1], [.75, .1], [1, -.6]]);
    } else {
      thr = noiSuy(p, [[0, 0], [.24, -1], [.44, 1.15], [.66, .35], [1, 0]]);
    }
    dx = as * .12 * thr; dy = -as * .04 * Math.abs(thr);
    rot = .18 * thr; yaw = 32 * thr * alt;
    b.than = { r: [18 * Math.max(0, thr) - 14 * Math.max(0, -thr), 34 * thr * alt, 0] };
    b.dau = { r: [0, -14 * thr * alt, 0] };
    const arm = { r: [-76 * Math.max(0, -thr) + 68 * Math.max(0, thr), -28 * thr * alt, 36 * alt] };
    if (alt > 0) b.tayP = arm; else b.tayT = arm;
    b.xu = { p: [0, .3 * Math.max(0, thr), .4 * Math.max(0, thr)] };
    nhun(1 - .1 * Math.max(0, -thr) + .06 * Math.max(0, thr));
  } else if (act === 'but') {
    // múa bút / quệt đuôi / khắc chữ theo nét uốn chữ S thanh thoát
    const sw = clamp((p - .12) / .68, 0, 1), env = Math.sin(sw * Math.PI);
    const s1 = Math.sin(sw * Math.PI * 2.5), s2 = Math.cos(sw * Math.PI * 2);
    dx = as * (.11 * env + .07 * s1 * env); dy = -as * (.07 * s2 * env);
    rot = .16 * s1 * env; yaw = 36 * s1 * env;
    b.than = { r: [14 * env, 32 * s1 * env, 12 * s2 * env] };
    b.dau = { r: [10 * s2 * env, -12 * s1 * env, 0] };
    b.tayP = { r: [-45 + 62 * s2 * env, 48 * s1 * env, 40 * env] };
    b.tayT = { r: [-25 * env, -22 * s1 * env, -32 * env] };
    b.but = { r: [38 * s2 * env, 55 * s1 * env, 24 * s1 * env] };
    b.duoi = { r: [18 * s2 * env, 62 * s1 * env, 0] };
    nhun(1 + .06 * env);
  } else if (act === 'set') {
    // ngẩng đầu giơ tay/sừng/ăng-ten gọi sấm sét, người rung giật lóe sáng rồi giáng xuống
    const charge = noiSuy(p, [[0, 0], [.32, 1], [.46, .2], [1, 0]]);
    const strike = noiSuy(p, [[0, 0], [.36, 0], [.48, 1], [.7, .4], [1, 0]]);
    const jit = (charge + strike * .7) * Math.sin(p * 130);
    dx = as * .022 * jit; dy = -as * .11 * charge + as * .05 * strike;
    rot = -.12 * charge + .18 * strike; cao = 12 * charge;
    b.than = { r: [-22 * charge + 28 * strike, 0, 0] };
    b.dau = { r: [-32 * charge + 18 * strike, 0, 0] };
    b.tayT = { r: [-86 * charge + 48 * strike, 0, -34 * charge] };
    b.tayP = { r: [-86 * charge + 48 * strike, 0, 34 * charge] };
    b.rauT = { r: [0, 0, 26 * jit] }; b.rauP = { r: [0, 0, -26 * jit] };
    nhun(1 + .12 * charge - .12 * strike);
    mau = k === 'tebuot' ? '#7ae4ff' : k === 'vongkhoi' || k === 'khoimu' ? '#b894d8' : '#ffe14a';
    mk = .45 * Math.max(charge * .7, strike); loe = .7 * strike;
  } else if (act === 'trong') {
    // 3 nhịp gõ trống/vung hoặc phát loa vang dội đầy tiết tấu
    const actP = clamp((p - .08) / .74, 0, 1);
    const beat = Math.sin(actP * Math.PI * 3);
    const hit = Math.pow(Math.max(0, beat), 1.6);
    const alt = ((actP * 3) | 0) % 2 ? 1 : -1;
    dx = as * .05 * hit; dy = -as * .07 * hit;
    sx = 1 + .1 * hit; sy = 1 - .07 * hit;
    rot = .12 * hit * alt; yaw = 14 * hit * alt;
    b.than = { r: [16 * hit, 14 * hit * alt, 0] };
    b.dau = { r: [-12 * hit, 0, 8 * hit * alt] };
    b.ham = { r: [38 * hit, 0, 0] };
    b.tayT = { r: [-58 * (1 - hit) + 42 * hit, 0, -22 * hit] };
    b.tayP = { r: [-58 * hit + 42 * (1 - hit), 0, 22 * hit] };
    b.trong = { s: 1 + .26 * hit }; b.vung = { r: [0, 0, 26 * hit * alt], p: [0, .14 * hit, 0] };
    b.loaT = { s: 1 + .3 * hit }; b.loaP = { s: 1 + .3 * hit };
    nhun(1 - .14 * hit);
    mau = col; mk = .24 * hit; loe = .38 * hit;
  } else if (act === 'sao') {
    // nghiêng mình đung đưa vui tươi thổi sáo / rước đèn / giương bảng vàng
    const env = noiSuy(p, [[0, 0], [.18, 1], [.78, 1], [1, 0]]);
    const sway = Math.sin(p * Math.PI * 4) * env;
    dx = as * .06 * sway; dy = -as * (.12 * env + .04 * Math.abs(sway));
    rot = .14 * sway; yaw = 22 * sway;
    pos[1] = .32 * env + .08 * Math.abs(sway);
    b.than = { r: [-10 * env, 18 * sway, 16 * sway] };
    b.dau = { r: [-14 * env, 14 * sway, -12 * sway] };
    b.tayT = { r: [-48 * env, 16 * sway, -38 * env] }; b.tayP = { r: [-48 * env, 16 * sway, 38 * env] };
    b.sao = { r: [0, 22 * sway, 14 * sway], s: 1 + .2 * env };
    b.den = { s: 1 + .3 * env, r: [0, p * 360 * tail, 0] };
    b.chuong = { r: [0, 0, 32 * sway] };
    nham = env > .5 ? 1 : 0; mau = GOLD; mk = .26 * env;
  } else if (act === 're') {
    // dậm mạnh chân xuống đất rồi giật ngược tay trói rễ/bẹ măng/buộc lạt
    const stomp = noiSuy(p, [[0, 0], [.22, 1], [.36, 0], [1, 0]]);
    const yank = noiSuy(p, [[0, 0], [.32, 0], [.52, 1], [.76, .4], [1, 0]]);
    dx = as * .09 * yank; dy = -as * .09 * stomp + as * .07 * (1 - stomp) * yank;
    rot = -.12 * stomp + .16 * yank;
    b.chanP = { r: [-58 * stomp + 18 * yank, 0, 0], p: [0, .22 * stomp, 0] };
    b.than = { r: [-16 * stomp + 22 * yank, 0, 0] };
    b.tayT = { r: [42 * stomp - 64 * yank, 0, -32 * yank] }; b.tayP = { r: [42 * stomp - 64 * yank, 0, 32 * yank] };
    nhun(1 + .1 * stomp - .18 * noiSuy(p, [[0, 0], [.3, 0], [.38, 1], [.48, 0]]));
    mau = '#58b84c'; mk = .22 * yank;
  } else if (act === 'hoi') {
    // bay nhẹ êm ái, nhắm mắt mỉm cười, hai tay nở rộng toả ánh sáng hồi phục
    const env = noiSuy(p, [[0, 0], [.25, 1], [.72, 1], [1, 0]]);
    const pulse = Math.sin(p * Math.PI * 3) * env;
    dy = -as * (.13 * env + .03 * pulse); sx = 1 + .06 * env; sy = 1 + .08 * env;
    rot = .06 * Math.sin(p * Math.PI * 2) * env;
    pos[1] = .36 * env + .06 * pulse;
    b.than = { r: [-14 * env, 0, 8 * Math.sin(p * Math.PI * 2) * env] };
    b.dau = { r: [-16 * env, 0, 0] };
    b.tayT = { r: [-44 * env, 0, -58 * env] }; b.tayP = { r: [-44 * env, 0, 58 * env] };
    b.com = { p: [0, .2 * env, 0], s: 1 + .25 * env }; b.gau = { p: [0, .25 * env, 0] };
    nham = env > .35 ? 1 : 0; mau = '#66e088'; mk = .28 * env; loe = .24 * Math.max(0, pulse);
  } else if (act === 'khien') {
    // xuống tấn chéo tay trước ngực phòng thủ rồi bung mạnh dựng vòm khiên kiên cố
    const brace = noiSuy(p, [[0, 0], [.3, 1], [.46, 0], [1, 0]]);
    const burst = noiSuy(p, [[0, 0], [.38, 0], [.54, 1], [.82, .6], [1, 0]]);
    dy = as * .08 * brace - as * .04 * burst;
    sx = 1 + .12 * brace + .08 * burst; sy = 1 - .14 * brace + .08 * burst;
    b.than = { r: [16 * brace - 10 * burst, 0, 0] };
    b.dau = { r: [14 * brace - 8 * burst, 0, 0] };
    b.tayT = { r: [42 * brace - 18 * burst, 48 * brace, 28 * brace - 64 * burst] };
    b.tayP = { r: [42 * brace - 18 * burst, -48 * brace, -28 * brace + 64 * burst] };
    nhun(1 - .2 * brace + .1 * burst);
    mau = '#78dcf0'; mk = .32 * burst; loe = .45 * burst;
  } else {
    // 'gong': thu mình tụ lực gồng gân rồi bung hào quang bùng nổ!
    const gather = noiSuy(p, [[0, 0], [.34, 1], [.46, 0], [1, 0]]);
    const roar = noiSuy(p, [[0, 0], [.4, 0], [.56, 1], [.84, .5], [1, 0]]);
    const jit = gather * Math.sin(p * 110);
    dx = as * .018 * jit; dy = as * .09 * gather - as * .1 * roar;
    sx = 1 + .1 * gather + .12 * roar; sy = 1 - .16 * gather + .16 * roar;
    rot = .05 * jit;
    b.than = { r: [22 * gather - 24 * roar, 0, 0] };
    b.dau = { r: [20 * gather - 28 * roar, 0, 0] };
    b.ham = { r: [46 * roar, 0, 0] };
    b.non = { r: [28 * gather - 18 * roar, 0, 18 * gather] };
    b.tayT = { r: [32 * gather - 48 * roar, 0, 26 * gather - 58 * roar] };
    b.tayP = { r: [32 * gather - 48 * roar, 0, -26 * gather + 58 * roar] };
    nhun(1 - .22 * gather + .16 * roar);
    nham = gather > .45 ? 1 : 0; mau = GOLD; mk = .38 * roar; loe = .6 * roar;
  }
  return { dx, dy, sc, sx, sy, rot, yaw, cao, p3: { b, pos, ng, nham, mau, mk, loe } };
}
// vẽ hình nhân rơm mục tiêu bên phải sân khấu để nhìn rõ đường đạn bay và lực va chạm của các kỹ năng tấn công
function veDichThu(tx0, ty0, as, fade, hit, col) {
  if (fade <= .02) return;
  const r = as * .16, shk0 = hit > 0 && !calm() ? Math.sin(now * .09) * 8 * hit : 0;
  G.save(); G.translate(tx0 + shk0, ty0); G.rotate(hit * .16); G.globalAlpha *= fade * .92;
  // cọc rơm + bia vòng tròn dân gian
  G.fillStyle = 'rgba(20,16,22,.24)'; G.beginPath(); G.ellipse(0, r * 1.48, r * .95, r * .24, 0, 0, 7); G.fill();
  rr(-r * .14, r * .4, r * .28, r * 1.1, 4, '#8d5b32', INK, 2);
  G.beginPath(); G.arc(0, 0, r, 0, 7); G.fillStyle = '#f4dfb0'; G.fill(); G.lineWidth = 2.6; G.strokeStyle = INK; G.stroke();
  G.beginPath(); G.arc(0, 0, r * .66, 0, 7); G.fillStyle = '#d94836'; G.fill(); G.lineWidth = 1.6; G.stroke();
  G.beginPath(); G.arc(0, 0, r * .32, 0, 7); G.fillStyle = '#fbd15c'; G.fill(); G.stroke();
  if (hit > .05) {
    G.fillStyle = '#fffef4'; G.globalAlpha = hit * .75; G.beginPath(); G.arc(0, 0, r * (1.05 + hit * .35), 0, 7); G.fill();
    G.strokeStyle = col; G.lineWidth = 3.5 * hit; G.globalAlpha = hit * .9;
    G.beginPath(); G.arc(0, 0, r * (1.1 + (1 - hit) * 1.1), 0, 7); G.stroke();
  }
  G.restore();
}
// vẽ hiệu ứng đa pha đặc trưng theo từng kỹ năng (không còn 2 kiểu chung chung)
function veChieu(c, dt, cx0, cy, as, X0, W0, Y0, H0) {
  if (!c) return null;
  c.t += dt; if (c.t >= c.dur) return null;
  const p = clamp(c.t / c.dur, 0, 1), d = c.d, act = c.act, nhat = c.nhat, k = c.k;
  const cols = Array.isArray(EC[c.el]) ? EC[c.el] : [EC[c.el] || GOLD, '#fff6dd', GOLD], col = cols[0], colS = cols[1] || '#fff6dd', colD = cols[2] || col;
  const pf = petFxOf(c.id, c.f), c2 = pf.c[2] || GOLD;
  const fade = p < .1 ? p / .1 : p > .84 ? (1 - p) / .16 : 1;
  const tx0 = Math.min(X0 + W0 - as * .22, cx0 + Math.max(as * .56, W0 * .28)), ty0 = cy + as * .04;
  const coDich = !!d.suc;
  // tính độ rung trúng đích theo từng loại kỹ năng
  let hit = 0;
  if (coDich) {
    if (nhat > 1 && p >= .24 && p <= .84) { const u = ((p - .24) / .6 * nhat) % 1; hit = u > .45 && u < .9 ? Math.sin((u - .45) / .45 * Math.PI) : 0; }
    else if (act === 'nhay') hit = p > .54 && p < .84 ? Math.sin((p - .54) / .3 * Math.PI) : 0;
    else if (act === 'set' || act === 'lo' || act === 'song') hit = p > .38 && p < .8 ? Math.sin((p - .38) / .42 * Math.PI) : 0;
    else hit = p > .32 && p < .72 ? Math.sin((p - .32) / .4 * Math.PI) : 0;
  }

  G.save();
  G.beginPath(); G.rect(X0, Y0, W0, H0); G.clip();

  // 1) nền uy lực cho chiêu cuối
  const aPeak = Math.sin(clamp((p - .12) / .78, 0, 1) * Math.PI);
  if (c.ult && aPeak > .02) {
    G.fillStyle = 'rgba(10,16,30,' + (.3 * aPeak) + ')'; G.fillRect(X0, Y0, W0, H0);
    G.save(); G.translate(cx0, cy);
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8 + (calm() ? 0 : p * 1.1);
      G.strokeStyle = i % 2 ? GOLD : col; G.globalAlpha = .52 * aPeak; G.lineWidth = i % 2 ? 3.5 : 2.2;
      G.beginPath(); G.moveTo(Math.cos(a) * as * .36, Math.sin(a) * as * .36);
      G.lineTo(Math.cos(a) * as * (.76 + .38 * aPeak), Math.sin(a) * as * (.76 + .38 * aPeak)); G.stroke();
    }
    G.restore();
  }

  // 2) bia rơm mục tiêu cho các chiêu đánh (hiện mượt bên phải để thấy rõ đòn trúng đích)
  if (coDich) veDichThu(tx0, ty0, as, fade, hit, col);

  // 3) hiệu ứng chuyên biệt theo đúng từng động tác kỹ năng!
  const q = clamp((p - .18) / .68, 0, 1), al = Math.sin(q * Math.PI);
  if (p >= .14 && p <= .9 && al > .01) {
    G.save(); G.lineCap = 'round'; G.lineJoin = 'round';

    if (act === 'kep') {
      // hai gọng kìm khép chặt + nhát chém chữ X đỏ rực tại mục tiêu
      for (let s = 0; s < Math.max(2, nhat); s++) {
        const u = clamp((q * Math.max(1, nhat * .75) - s * .22) / .55, 0, 1); if (u <= 0 || u >= 1) continue;
        const a1 = Math.sin(u * Math.PI), ang = (s % 2 ? -.65 : .65) + (s >= 2 ? .2 : 0);
        G.save(); G.translate(tx0, ty0); G.rotate(ang);
        G.strokeStyle = INK; G.lineWidth = 11 * a1; G.globalAlpha = .7 * a1;
        G.beginPath(); G.moveTo(-as * .32, -as * .18); G.quadraticCurveTo(0, as * .08, as * .34, as * .22); G.stroke();
        G.strokeStyle = s === 0 ? '#fff6dd' : col; G.lineWidth = 6 * a1; G.globalAlpha = .95 * a1; G.stroke();
        G.restore();
      }
      // càng kẹp bóng mờ khép vào
      const cl = Math.sin(clamp(q * 1.4, 0, 1) * Math.PI);
      G.save(); G.translate(tx0, ty0); G.globalAlpha = .85 * cl;
      for (const sy of [-1, 1]) {
        G.save(); G.scale(1, sy); G.rotate((1 - cl) * .6);
        G.fillStyle = col; G.strokeStyle = INK; G.lineWidth = 2.6;
        G.beginPath(); G.moveTo(-as * .18, -as * .22); G.quadraticCurveTo(as * .1, -as * .28, as * .18, -as * .04); G.quadraticCurveTo(0, -as * .12, -as * .18, -as * .22); G.fill(); G.stroke();
        G.restore();
      }
      G.restore();
    } else if (act === 'can') {
      // hai hàm răng cắn phập xuống mục tiêu + mảnh gốm/tia lửa văng ra
      const bite = Math.sin(clamp(q * 1.45, 0, 1) * Math.PI), gap = as * (.24 - .2 * bite);
      G.save(); G.translate(tx0, ty0); G.globalAlpha = .92 * al;
      for (const sy of [-1, 1]) {
        G.save(); G.translate(0, sy * gap); G.scale(1, sy);
        G.fillStyle = '#fff9e6'; G.strokeStyle = INK; G.lineWidth = 2.6;
        G.beginPath(); G.moveTo(-as * .24, -as * .08);
        for (let i = 0; i < 4; i++) { G.lineTo(-as * .18 + i * as * .12, as * .09); G.lineTo(-as * .12 + i * as * .12, -as * .04); }
        G.closePath(); G.fill(); G.stroke();
        G.restore();
      }
      for (let i = 0; i < 6; i++) {
        const a = i * 1.05 + c.seed, r0 = as * (.1 + q * .34);
        G.fillStyle = i % 2 ? col : '#fff6dd'; G.beginPath(); G.arc(Math.cos(a) * r0, Math.sin(a) * r0, 4.5 * (1 - q * .5), 0, 7); G.fill();
      }
      G.restore();
    } else if (act === 'luoi') {
      // lưỡi hồng dài đàn hồi bắn thẳng từ miệng cóc tới mục tiêu rồi rút về + giọt nước bắn tung
      const ext = noiSuy(q, [[0, 0], [.25, 1], [.6, 1], [1, 0]]);
      const sx0 = cx0 + as * .12, sy0 = cy + as * .02, ex = sx0 + (tx0 - sx0) * ext, ey = sy0 + (ty0 - sy0) * ext;
      G.strokeStyle = INK; G.lineWidth = 14; G.beginPath(); G.moveTo(sx0, sy0); G.quadraticCurveTo((sx0 + ex) / 2, (sy0 + ey) / 2 - as * .08 * (1 - ext), ex, ey); G.stroke();
      G.strokeStyle = '#ee6d86'; G.lineWidth = 9; G.stroke();
      G.fillStyle = '#ff9cb0'; G.strokeStyle = INK; G.lineWidth = 2.4; G.beginPath(); G.arc(ex, ey, 9.5, 0, 7); G.fill(); G.stroke();
      if (ext > .88) for (let i = 0; i < 6; i++) { const a = i * 1.05 + q * 4, d0 = as * (.08 + (q - .25) * .35); G.fillStyle = '#7ad4f0'; G.beginPath(); G.arc(tx0 + Math.cos(a) * d0, ty0 + Math.sin(a) * d0, 4.5, 0, 7); G.fill(); }
    } else if (act === 'huc') {
      // vệt tốc độ lao sừng + bụi đất bốc lên dưới chân + đất đá văng tung ở điểm húc
      G.save(); G.globalAlpha = .86 * al;
      for (let i = 0; i < 5; i++) {
        const yy = cy - as * .18 + i * as * .1, x1 = cx0 - as * .1 + q * as * .45;
        G.strokeStyle = i % 2 ? '#fff6dd' : col; G.lineWidth = 4 - i * .3;
        G.beginPath(); G.moveTo(x1 - as * .28, yy); G.lineTo(x1 + as * .14, yy); G.stroke();
      }
      for (let i = 0; i < 6; i++) {
        const px = tx0 + Math.cos(-2.4 + i * .45) * as * (.1 + q * .38), py = ty0 + as * .18 - Math.sin(.3 + i * .35) * as * (.14 + q * .36);
        G.fillStyle = i % 2 ? '#b8834c' : col; G.strokeStyle = INK; G.lineWidth = 2;
        G.beginPath(); G.arc(px, py, 6.5 * (1 - q * .45), 0, 7); G.fill(); G.stroke();
      }
      G.restore();
    } else if (act === 'lan') {
      // vòng quay gió cuốn + vệt lăn tròn nhiều vòng
      G.save(); G.translate(cx0 + (tx0 - cx0) * Math.sin(q * Math.PI) * .72, cy + as * .05); G.globalAlpha = .86 * al;
      for (let i = 0; i < 3; i++) {
        G.strokeStyle = i === 0 ? '#fff6dd' : i === 1 ? col : GOLD; G.lineWidth = 5 - i;
        G.beginPath(); G.arc(0, 0, as * (.34 + i * .09), q * 14 + i * 2, q * 14 + i * 2 + 2.4); G.stroke();
      }
      G.restore();
      // bụi tung dọc đường lăn
      for (let i = 0; i < 5; i++) {
        const px = cx0 + (tx0 - cx0) * (i / 4) * q, py = cy + as * .32 - Math.sin(q * Math.PI + i) * 14;
        G.fillStyle = 'rgba(235,212,170,' + (.75 * al) + ')'; G.beginPath(); G.arc(px, py, 8 * (1 - q * .3), 0, 7); G.fill();
      }
    } else if (act === 'nhay') {
      // cột năng lượng / vết nứt đất / mưa xu / cột lửa / cây nêu giáng trời tại điểm đập
      const imp = clamp((p - .48) / .38, 0, 1), aI = Math.sin(imp * Math.PI);
      if (imp > 0) {
        G.save(); G.globalAlpha = .94 * aI;
        // sóng xung kích ngang mặt đất
        G.strokeStyle = c.ult ? GOLD : col; G.lineWidth = 6 * (1 - imp * .5);
        G.beginPath(); G.ellipse(tx0, ty0 + as * .2, as * (.16 + imp * .48), as * (.07 + imp * .16), 0, 0, 7); G.stroke();
        if (k === 'nungchay') {
          // cột lửa rơm dân gian uốn lượn nhiều lưỡi lửa + tàn lửa bay rực
          const fh = as * (.48 + imp * .62), fw = as * (.2 + .07 * Math.sin(imp * 12)), sw0 = Math.sin(imp * 18) * 7, yb = ty0 + as * .22;
          G.fillStyle = '#e54724'; G.strokeStyle = INK; G.lineWidth = 3;
          G.beginPath();
          G.moveTo(tx0 - fw, yb);
          G.bezierCurveTo(tx0 - fw * 1.15, yb - fh * .32, tx0 - fw * .45 + sw0, yb - fh * .58, tx0 - fw * .62, yb - fh * .78);
          G.quadraticCurveTo(tx0 - fw * .25, yb - fh * .68, tx0 + sw0 * .6, yb - fh);
          G.quadraticCurveTo(tx0 + fw * .32, yb - fh * .7, tx0 + fw * .65, yb - fh * .76);
          G.bezierCurveTo(tx0 + fw * .52 - sw0, yb - fh * .54, tx0 + fw * 1.15, yb - fh * .3, tx0 + fw, yb);
          G.closePath(); G.fill(); G.stroke();
          // lưỡi lửa cam vàng bên trong + lõi trắng nóng
          G.fillStyle = '#f8a52c';
          G.beginPath(); G.moveTo(tx0 - fw * .62, yb - 2);
          G.bezierCurveTo(tx0 - fw * .72, yb - fh * .34, tx0 - fw * .12 - sw0 * .5, yb - fh * .54, tx0 - sw0 * .4, yb - fh * .76);
          G.bezierCurveTo(tx0 + fw * .22 + sw0 * .5, yb - fh * .5, tx0 + fw * .72, yb - fh * .32, tx0 + fw * .62, yb - 2);
          G.closePath(); G.fill();
          G.fillStyle = '#fff3b8';
          G.beginPath(); G.moveTo(tx0 - fw * .28, yb - 3); G.quadraticCurveTo(tx0 + sw0 * .3, yb - fh * .46, tx0 + fw * .28, yb - 3); G.closePath(); G.fill();
          // tàn lửa bốc quanh cột lửa
          for (let i = 0; i < 6; i++) {
            const ex1 = tx0 + Math.sin(i * 2.1 + imp * 7) * fw * 1.15, ey1 = yb - ((imp * 1.2 + i * .18) % 1) * fh * 1.1;
            G.fillStyle = i % 2 ? '#ffe57a' : '#ff6830'; G.beginPath(); G.arc(ex1, ey1, 4.2 * (1 - imp * .3), 0, 7); G.fill();
          }
        } else if (k === 'dapheo') {
          // đài phun xu vàng bắn tung toé
          for (let i = 0; i < 10; i++) {
            const ang = -Math.PI + .35 + i * .26, dist = as * (.18 + imp * .52);
            const xx = tx0 + Math.cos(ang) * dist, yy = ty0 + Math.sin(ang) * dist + imp * imp * as * .24;
            ico(G, 'xu', xx - 11, yy - 11, 22);
          }
        } else if (k === 'kientroi') {
          // tia sét trời giáng thẳng xuống điểm đập
          G.strokeStyle = INK; G.lineWidth = 12 * aI; G.beginPath(); G.moveTo(tx0 - 12, Y0); G.lineTo(tx0 + 18, ty0 - as * .32); G.lineTo(tx0 - 14, ty0 - as * .1); G.lineTo(tx0 + 4, ty0 + as * .18); G.stroke();
          G.strokeStyle = '#ffe552'; G.lineWidth = 6 * aI; G.stroke();
        } else {
          // vẽ chính biểu tượng kỹ năng (Bia Đổ / Đè Thớt / Dựng Nêu / Đổ Cây Rơm...) giáng xuống + tia nứt đất
          const iz = as * .42;
          G.save(); G.translate(tx0, ty0 - as * .24 * (1 - imp)); G.rotate(-.25 * (1 - imp));
          ico(G, k, -iz / 2, -iz / 2, iz);
          G.restore();
          for (let i = 0; i < 6; i++) {
            const a = -Math.PI + i * Math.PI / 5;
            G.strokeStyle = i % 2 ? '#fff6dd' : col; G.lineWidth = 3.5;
            G.beginPath(); G.moveTo(tx0 + Math.cos(a) * as * .12, ty0 + as * .14); G.lineTo(tx0 + Math.cos(a) * as * (.22 + imp * .32), ty0 + as * .14 + Math.sin(a) * as * .26); G.stroke();
          }
        }
        G.restore();
      }
    } else if (act === 'lo') {
      // luồng lửa/hơi nước nóng hình nón phun từ thú sang mục tiêu
      const steam = k === 'phahoi' || k === 'rotnuoc' || k === 'batnut' || k === 'soiuc';
      const x1 = cx0 + as * .14, y1 = cy - as * .04;
      G.save(); G.globalAlpha = .88 * al;
      const gr = G.createLinearGradient(x1, y1, tx0 + as * .18, ty0);
      if (steam) { gr.addColorStop(0, colS); gr.addColorStop(.5, col); gr.addColorStop(1, 'rgba(255,255,255,0)'); }
      else { gr.addColorStop(0, colS); gr.addColorStop(.45, col); gr.addColorStop(1, 'rgba(180,30,18,0)'); }
      G.fillStyle = gr;
      G.beginPath(); G.moveTo(x1, y1 - 8); G.lineTo(tx0 + as * .15, ty0 - as * (.16 + q * .16)); G.lineTo(tx0 + as * .15, ty0 + as * (.18 + q * .14)); G.lineTo(x1, y1 + 10); G.closePath(); G.fill();
      for (let i = 0; i < 9; i++) {
        const pr = (q * 1.5 + i * .13) % 1, px = x1 + (tx0 - x1) * pr, py = y1 + (ty0 - y1) * pr + Math.sin(i * 2.1 + q * 12) * as * .13 * pr;
        G.fillStyle = i % 3 === 0 ? colS : i % 3 === 1 ? col : colD;
        G.beginPath(); G.arc(px, py, (steam ? 9 : 6.5) * (.5 + .7 * pr), 0, 7); G.fill();
      }
      G.restore();
    } else if (act === 'song') {
      // sóng biển cuộn / mưa như trút / lưới cá tung rộng / bùn văng
      G.save(); G.globalAlpha = .9 * al;
      if (k === 'muatrut') {
        // mây đen + mưa xối xả khắp sân khấu
        for (let i = 0; i < 16; i++) {
          const rx = X0 + ((i * 53 + q * 90) % Math.max(40, W0)), ry = Y0 + ((i * 37 + q * H0 * 1.9) % Math.max(40, H0));
          G.strokeStyle = i % 3 === 0 ? '#d8f4ff' : '#4aa8dc'; G.lineWidth = 2.8;
          G.beginPath(); G.moveTo(rx, ry); G.lineTo(rx - 9, ry + 22); G.stroke();
        }
      } else if (k === 'quangluoi') {
        // lưới đánh cá bung tròn chụp lên mục tiêu
        const nr = as * (.12 + q * .28);
        G.save(); G.translate(cx0 + (tx0 - cx0) * Math.min(1, q * 1.35), ty0);
        G.strokeStyle = '#e7d29b'; G.lineWidth = 2.6;
        G.beginPath(); G.arc(0, 0, nr, 0, 7); G.stroke();
        for (let i = -2; i <= 2; i++) { G.beginPath(); G.moveTo(-nr * .85, i * nr * .34); G.lineTo(nr * .85, i * nr * .34); G.moveTo(i * nr * .34, -nr * .85); G.lineTo(i * nr * .34, nr * .85); G.stroke(); }
        G.restore();
      } else {
        // con sóng mang màu chủ đạo đúng hệ lao từ thú tới mục tiêu
        const wx = cx0 + (tx0 - cx0) * q, wy = ty0 + as * .14, wcol = k === 'quaybun' ? '#8a6540' : col;
        G.fillStyle = wcol; G.strokeStyle = INK; G.lineWidth = 3;
        G.beginPath(); G.moveTo(wx - as * .28, wy + as * .14); G.quadraticCurveTo(wx - as * .08, wy - as * .34, wx + as * .22, wy - as * .18);
        G.quadraticCurveTo(wx + as * .05, wy - as * .05, wx + as * .26, wy + as * .14); G.closePath(); G.fill(); G.stroke();
        G.strokeStyle = colS; G.lineWidth = 3.5; G.beginPath(); G.arc(wx + as * .08, wy - as * .14, as * .12, 3.4, 5.8); G.stroke();
      }
      G.restore();
    } else if (act === 'xoay') {
      // lốc xoáy mang màu chủ đạo đúng hệ cuồn cuộn
      const mx = coDich ? cx0 + (tx0 - cx0) * Math.min(1, q * 1.15) : cx0;
      G.save(); G.translate(mx, cy); G.globalAlpha = .88 * al;
      for (let i = 0; i < 6; i++) {
        const yy = as * .36 - i * as * .14, rx = as * (.14 + i * .055 + .04 * Math.sin(q * 16 + i));
        G.strokeStyle = i % 2 ? colS : col; G.lineWidth = 4 - i * .3;
        G.beginPath(); G.ellipse(Math.sin(q * 14 + i) * 7, yy, rx, rx * .28, 0, 0, Math.PI * 1.6); G.stroke();
      }
      for (let i = 0; i < 6; i++) {
        const a = q * 9 + i * 1.05, r0 = as * (.2 + (i % 3) * .12);
        G.fillStyle = i % 2 ? col : colS; G.beginPath(); G.ellipse(Math.cos(a) * r0, Math.sin(a) * r0 * .55, 7, 3.5, a, 0, 7); G.fill();
      }
      G.restore();
    } else if (act === 'canh') {
      // luồng cánh chim / lông vũ / dải lụa quai thao bay lượn chéo qua mục tiêu
      G.save(); G.globalAlpha = .9 * al;
      for (let i = 0; i < Math.max(3, nhat); i++) {
        const pr = clamp((q * 1.4 - i * .14) / .7, 0, 1); if (pr <= 0 || pr >= 1) continue;
        const bx = cx0 + (tx0 - cx0) * pr, by = cy - as * .22 + Math.sin(pr * Math.PI) * as * .28 + (i - 1) * 18;
        G.strokeStyle = i % 2 ? '#fff6dd' : col; G.lineWidth = 5;
        G.beginPath(); G.moveTo(bx - 22, by - 10); G.quadraticCurveTo(bx, by + 6, bx + 20, by - 8); G.stroke();
        G.fillStyle = k === 'muathao' || k === 'canhphuong' ? '#e55c82' : '#fffdf4';
        G.beginPath(); G.ellipse(bx, by, 9, 4, .4, 0, 7); G.fill();
      }
      G.restore();
    } else if (act === 'ban') {
      // phóng vật thể (icon thật của kỹ năng!) theo đường vòng cung từ thú sang mục tiêu — nhiều phát bắn liên tiếp!
      const cnt = Math.max(1, nhat);
      for (let s = 0; s < cnt; s++) {
        const t0 = s * (.46 / cnt), pr = clamp((q - t0) / .52, 0, 1); if (pr <= 0 || pr >= 1) continue;
        const px = cx0 + as * .1 + (tx0 - cx0 - as * .1) * pr;
        const py = cy - as * .05 + (ty0 - cy + as * .05) * pr - Math.sin(pr * Math.PI) * as * (.22 + (s % 2) * .1);
        const iz = Math.min(46, as * (cnt >= 4 ? .22 : .28));
        // vệt đuôi đạn
        G.save(); G.strokeStyle = col; G.lineWidth = 5 * (1 - pr * .4); G.globalAlpha = .68 * Math.sin(pr * Math.PI);
        G.beginPath(); G.moveTo(px - 22, py + 8); G.lineTo(px, py); G.stroke();
        G.translate(px, py); G.rotate(pr * 9 + s);
        ico(G, k === 'xuban' ? 'xu' : k, -iz / 2, -iz / 2, iz);
        G.restore();
      }
    } else if (act === 'but') {
      // nét bút thư pháp uốn lượn dày đậm quét ngang sân + dấu ấn son
      G.save(); G.globalAlpha = .92 * al;
      const sw = clamp(q * 1.3, 0, 1), colB = k === 'quettrau' || k === 'quetduoi' ? '#cf352b' : k === 'quetvoi' ? '#fffef2' : '#241a24';
      G.strokeStyle = colB; G.lineWidth = 11 * al;
      G.beginPath();
      const segs = 14;
      for (let i = 0; i <= segs * sw; i++) {
        const u = i / segs, bx = cx0 + (tx0 - cx0) * u, by = cy + Math.sin(u * Math.PI * 2.5) * as * .22;
        if (i === 0) G.moveTo(bx, by); else G.lineTo(bx, by);
      }
      G.stroke();
      G.strokeStyle = GOLD; G.lineWidth = 3; G.stroke();
      if (sw > .75) { rr(tx0 - 14, ty0 - 14, 28, 28, 5, '#c83428', GOLD, 2.2); tx('Ấn', tx0, ty0, 13, '#ffe9a3', { al: 'center' }); }
      G.restore();
    } else if (act === 'set') {
      // sét giáng từ trời / tia điện song sừng / sóng nhiễu tivi / sương khói băng
      G.save(); G.globalAlpha = .94 * al;
      if (k === 'vongkhoi' || k === 'khoimu') {
        for (let i = 0; i < 4; i++) {
          const pr = clamp(q * 1.3 - i * .15, 0, 1);
          G.strokeStyle = i % 2 ? '#e2d8ea' : '#9486a0'; G.lineWidth = 7 * (1 - pr * .5);
          G.beginPath(); G.ellipse(cx0 + (tx0 - cx0) * pr, cy + (i - 1.5) * 14, as * (.1 + pr * .2), as * (.07 + pr * .12), 0, 0, 7); G.stroke();
        }
      } else if (k === 'tebuot') {
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4 + q * 1.4, dist = as * (.1 + q * .34);
          G.save(); G.translate(tx0 + Math.cos(a) * dist, ty0 + Math.sin(a) * dist); G.rotate(a);
          G.fillStyle = i % 2 ? '#9eeeff' : '#fff'; G.strokeStyle = INK; G.lineWidth = 2;
          G.beginPath(); G.moveTo(0, -10); G.lineTo(6, 0); G.lineTo(0, 10); G.lineTo(-6, 0); G.closePath(); G.fill(); G.stroke();
          G.restore();
        }
      } else {
        const bolts = k === 'setsung' ? 2 : 1;
        for (let b0 = 0; b0 < bolts; b0++) {
          const xStart = k === 'samdau' ? tx0 + (b0 ? 18 : -10) : cx0 + as * .1, yStart = k === 'samdau' ? Y0 + 10 : cy - as * .22;
          G.beginPath(); G.moveTo(xStart, yStart);
          for (let i = 1; i <= 5; i++) {
            const u = i / 5, lx = xStart + (tx0 - xStart) * u + (i < 5 ? Math.sin(i * 4.2 + b0 * 2 + q * 22) * 18 : 0), ly = yStart + (ty0 - yStart) * u + (i < 5 ? (i % 2 ? -12 : 12) : 0);
            G.lineTo(lx, ly);
          }
          G.strokeStyle = INK; G.lineWidth = 11 * al; G.stroke();
          G.strokeStyle = b0 ? '#fff9c4' : '#f7c52e'; G.lineWidth = 5.5 * al; G.stroke();
        }
      }
      G.restore();
    } else if (act === 'trong') {
      // 3 vòng sóng âm / mặt trống đồng dội vang toả mạnh sang mục tiêu
      G.save(); G.globalAlpha = .9 * al;
      for (let i = 0; i < 3; i++) {
        const pr = (q * 1.45 + i * .33) % 1, rx = cx0 + (tx0 - cx0) * pr * (coDich ? .85 : 0);
        G.strokeStyle = i === 0 ? GOLD : col; G.lineWidth = (5.5 - i) * (1 - pr * .5); G.globalAlpha = .9 * (1 - pr) * al;
        G.beginPath(); G.arc(rx, cy, as * (.16 + pr * .44), coDich ? -1.05 : 0, coDich ? 1.05 : 7); G.stroke();
      }
      if (k === 'tiendien') {
        // tia hút nộ ngược về phía thú
        const pr = 1 - q;
        G.fillStyle = GOLD; G.beginPath(); G.arc(cx0 + (tx0 - cx0) * pr, cy - Math.sin(pr * Math.PI) * 26, 8, 0, 7); G.fill();
      }
      G.restore();
    } else if (act === 'sao') {
      // nốt nhạc / đèn lồng / bảng vàng bay lên rực rỡ quanh thú
      G.save(); G.globalAlpha = .92 * al;
      for (let i = 0; i < 6; i++) {
        const px = cx0 + Math.sin(i * 1.8 + c.seed + q * 2.2) * as * .52, py = cy + as * .26 - ((q * 1.15 + i * .16) % 1) * as * .82;
        if (k === 'lenden') {
          rr(px - 8, py - 10, 16, 20, 7, '#e2462c', GOLD, 2); G.fillStyle = GOLD; G.fillRect(px - 2, py + 10, 4, 7);
        } else {
          // nốt nhạc dân gian lấp lánh
          G.fillStyle = i % 2 ? GOLD : '#fff6dd'; G.strokeStyle = INK; G.lineWidth = 2;
          G.beginPath(); G.ellipse(px, py, 6, 4.5, -.3, 0, 7); G.fill(); G.stroke();
          G.beginPath(); G.moveTo(px + 5, py); G.lineTo(px + 5, py - 15); G.lineTo(px + 13, py - 12); G.stroke();
        }
      }
      if (k === 'bangvang' || k === 'congthap') {
        const iz = as * .36; G.globalAlpha = .88 * al; ico(G, k, cx0 - iz / 2, cy - as * .56 - q * 10, iz);
      }
      G.restore();
    } else if (act === 're') {
      // rễ cây / bẹ măng / dây lạt trồi mạnh từ đất quấn lấy mục tiêu
      G.save(); G.globalAlpha = .92 * al;
      const hR = as * (.16 + q * .42);
      for (let i = -2; i <= 2; i++) {
        const rx = tx0 + i * 11, sway = Math.sin(q * 10 + i) * 7;
        G.strokeStyle = INK; G.lineWidth = 9; G.beginPath(); G.moveTo(rx, ty0 + as * .24); G.quadraticCurveTo(rx + sway, ty0 + as * .1 - hR * .5, tx0 + i * 5, ty0 + as * .2 - hR); G.stroke();
        G.strokeStyle = k === 'buoclat' ? '#f0cf88' : i % 2 ? '#59a643' : '#946d3d'; G.lineWidth = 5; G.stroke();
      }
      G.restore();
    } else if (act === 'hoi') {
      // vòng ánh sáng chủ đạo đúng hệ + dấu cộng hồi máu xanh ấm bay lên quanh thú
      G.save(); G.translate(cx0, cy); G.globalAlpha = .9 * al;
      G.strokeStyle = col; G.lineWidth = 4.2;
      G.beginPath(); G.ellipse(0, as * (.35 - q * .18), as * (.48 + q * .1), as * .14, 0, 0, 7); G.stroke();
      for (let i = 0; i < 8; i++) {
        const px = Math.sin(i * 1.9 + c.seed) * as * .46, py = as * .3 - ((q * 1.25 + i * .14) % 1) * as * .78;
        G.fillStyle = i % 3 === 0 ? col : i % 3 === 1 ? '#8ef5aa' : colS;
        G.fillRect(px - 2.2, py - 6.5, 4.4, 13); G.fillRect(px - 6.5, py - 2.2, 13, 4.4);
      }
      if (k === 'vottrang') { G.fillStyle = '#fff3ad'; G.beginPath(); G.arc(0, -as * .42, as * .14, 0, 7); G.fill(); }
      G.restore();
    } else if (act === 'khien') {
      // dựng luỹ tre / cửa đình / vòm khiên tinh thể bọc quanh thú theo màu hệ
      G.save(); G.translate(cx0, cy); G.globalAlpha = .92 * al;
      if (k === 'luytre') {
        const grow = Math.min(1, q * 1.55);
        for (let i = -2; i <= 2; i++) {
          const bx = i * as * .19, hMul = .66 - Math.abs(i) * .055, bh1 = as * hMul * grow, ty1 = as * .34 - bh1;
          rr(bx - 5.5, ty1, 11, bh1, 4.5, '#6cb848', INK, 2.2);
          // vệt sáng dọc thân tre + các đốt tre đậm nét
          G.fillStyle = 'rgba(225,250,180,.36)'; G.fillRect(bx - 3, ty1 + 3, 2.5, Math.max(0, bh1 - 6));
          G.strokeStyle = '#2a5620'; G.lineWidth = 2;
          for (let ny = as * .34 - 18; ny > ty1 + 10; ny -= 20) { G.beginPath(); G.moveTo(bx - 5, ny); G.lineTo(bx + 5, ny); G.stroke(); }
          // lá tre xanh mơn mởn ở ngọn
          if (grow > .45) {
            for (const sd of [-1, 1]) {
              G.save(); G.translate(bx + sd * 3, ty1 + 6); G.rotate(sd * (.55 + Math.sin(q * 7 + i) * .08));
              G.fillStyle = sd > 0 ? '#86d458' : '#4fa038'; G.strokeStyle = INK; G.lineWidth = 1.6;
              G.beginPath(); G.ellipse(sd * 7, 0, 8.5, 3.3, 0, 0, 7); G.fill(); G.stroke();
              G.restore();
            }
          }
        }
      } else {
        G.save(); G.globalAlpha = .24 * al; G.fillStyle = col; G.beginPath(); G.arc(0, 0, as * (.48 + q * .08), 0, 7); G.fill(); G.restore();
        G.strokeStyle = col; G.lineWidth = 4.4;
        G.beginPath(); G.arc(0, 0, as * (.48 + q * .08), 0, 7); G.stroke();
        G.strokeStyle = colS; G.lineWidth = 2.6; G.setLineDash([12, 8]);
        G.beginPath(); G.arc(0, 0, as * (.42 + q * .05), q * 3, q * 3 + 5.2); G.stroke(); G.setLineDash([]);
      }
      G.restore();
    } else {
      // 'gong': hào quang tụ lực bùng nổ (tia mắt sáng / xu rơi bỏ ống / vòng gai / ngọn nến)
      G.save(); G.translate(cx0, cy); G.globalAlpha = .92 * al;
      for (let i = 0; i < 4; i++) {
        const yy = as * .34 - ((q * 1.5 + i * .25) % 1) * as * .72;
        G.strokeStyle = i % 2 ? GOLD : col; G.lineWidth = 3.8;
        G.beginPath(); G.moveTo(-as * .36, yy + 12); G.lineTo(-as * .2, yy - 8); G.moveTo(as * .36, yy + 12); G.lineTo(as * .2, yy - 8); G.stroke();
      }
      if (k === 'boong') { for (let i = 0; i < 4; i++) ico(G, 'xu', (i - 1.5) * 18 - 10, -as * .58 + q * as * .55 - i * 8, 20); }
      else if (k === 'trungmat') { sao4(as * .12, -as * .12, 22 * al, '#fff6dd', .95, q * 5); }
      else { G.strokeStyle = GOLD; G.lineWidth = 3.5; G.beginPath(); G.arc(0, 0, as * (.3 + q * .35), 0, 7); G.stroke(); }
      G.restore();
    }

    // tia nổ sắc nét tại điểm trúng đích cho mọi chiêu đánh
    if (hit > .25 && !calm()) {
      sao4(tx0, ty0, (c.ult ? 22 : 15) * hit, '#fffdf0', .95 * hit, q * 6);
      sao4(tx0 + 12, ty0 - 12, 10 * hit, col, .85 * hit, -q * 5);
    }
    G.restore();
  }

  // 4) biển tên kỹ năng nổi mượt phía trên sân khấu (chữ luôn >= 12px)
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

// tuỳ chọn xem Ảnh 2D (tranh vẽ gốc) hay Mô hình 3D sống ngay trên sân khấu xem thú (lưu riêng trong localStorage)
let XEM_2D = (() => { try { return localStorage.getItem('daola.xem2d') === '1' ? 1 : 0; } catch (e) { return 0; } })();
const datXem2D = v => { XEM_2D = v ? 1 : 0; try { localStorage.setItem('daola.xem2d', XEM_2D ? '1' : '0'); } catch (e) {} };
const xemDung3D = () => !XEM_2D && typeof Xem3D !== 'undefined' && Xem3D.duoc();
function nutCheDoXem(xLeft, yBot, scr0) {
  const co3 = typeof Xem3D !== 'undefined' && Xem3D.duoc();
  const is3 = !XEM_2D && co3;
  const w = 96, h = 30, hw = w / 2, x = xLeft, y = yBot - h, d = isP('xem2d') || isP('xem3d') ? 1.5 : 0;
  rr(x, y + d, w, h, 11, 'rgba(18,42,52,.9)', 'rgba(248,236,210,.55)', 1.8);
  rr(is3 ? x + hw + 2 : x + 2, y + 2 + d, hw - 4, h - 4, 9, GOLD, INK, 1.8);
  tx('2D', x + hw / 2, y + h / 2 + d, chuMin(12.5), !is3 ? INK : '#dfeeee', { f: 'd', al: 'center' });
  tx('3D', x + hw + hw / 2, y + h / 2 + d, chuMin(12.5), is3 ? INK : co3 ? '#dfeeee' : 'rgba(220,232,232,.4)', { f: 'd', al: 'center' });
  zone('xem2d', x - 2, y - 4, hw + 2, h + 8, () => {
    if (XEM_2D) return;
    datXem2D(1);
    if (scr0) { scr0.song3 = 0; scr0.xoayDuoc = 0; scr0.chieu = null; }
    if (typeof Xem3D !== 'undefined') Xem3D.tha(scr0);
    if (typeof Thu3D !== 'undefined') Thu3D.tha(scr0);
    nudge(300);
  }, { snd: 'lat', ten: 'Xem ảnh 2D', cau: 'Hiển thị tranh vẽ 2D gốc của thú và hiệu ứng kỹ năng 2D' });
  zone('xem3d', x + hw, y - 4, hw + 2, h + 8, () => {
    if (!co3) { toast('Máy này đang tắt hoặc không hỗ trợ 3D — bật lại trong Cài đặt'); return; }
    if (!XEM_2D) return;
    datXem2D(0);
    if (scr0) scr0.chieu = null;
    nudge(400);
  }, { snd: 'lat', ten: 'Xem mô hình 3D', cau: co3 ? 'Hiển thị mô hình 3D sống xoay 360° và xem chiêu 3D thật' : '3D đang tắt hoặc máy không hỗ trợ WebGL2' });
}

// nút chỉnh tốc độ ngay trên sân khấu xem trước (Chậm 0.35× · Vừa 1× · Nhanh 1.9×)
function nutTocXem(xRight, yBot, scr0, xLeft = null) {
  if (typeof tocNay !== 'function') return;
  const t = tocNay(), on = t[0] !== 1;
  const lbl = t[1] + ' ' + (t[0] === 1 ? '1×' : t[0] + '×');
  const so = (t[0] === 1 ? '1' : String(t[0]).replace('.', ',')) + '×', z = chuMin(12), w = Math.ceil(tw_(so, z, 'x')) + 29, h = 24; // chỉ hình và số, tên đọc ở nhãn khi giữ tay
  const x = xLeft == null ? xRight - w : xLeft, y = yBot - 27, d = isP('xemt') ? 1.5 : 0;
  const bg = t[0] < 1 ? '#256c8a' : t[0] > 1 ? '#b85b18' : 'rgba(20,48,58,.88)';
  rr(x, y + d, w, h, 9, bg, on ? GOLD : 'rgba(248,236,210,.55)', on ? 2 : 1.6);
  ico(G, hinhBT(t[2]), x + 5, y + (h - 14) / 2 + d, 14);
  tx(so, x + 22, y + h / 2 + d, z, on ? '#fffdf0' : '#f2e6cc', { max: w - 27 });
  zone('xemt', x - 4, y - 8, Math.max(44, w + 8), h + 16, () => {
    tocKe();
    if ((scr0 && scr0.song3 && typeof Xem3D !== 'undefined' && Xem3D.dangDien()) || (scr0 && scr0.chieu)) TS = tocNay()[0];
  }, { snd: 'lat', ten: 'Tốc độ xem chiêu: ' + lbl, cau: 'Chạm đổi Chậm (0.35×), Vừa (1×) hoặc Nhanh (1.9×) để nhìn rõ động tác và hiệu ứng', ic: hinhBT(t[2]) });
}

class Detail {
  // xem: { f: dạng xem thử ở tab Tiến hoá, lv: cấp tính thử, tab: 0 Kỹ năng | 1 Bồi dưỡng | 2 Trang bị | 3 Tiến hoá, an: 1 ẩn bảng phải đưa thú ra giữa }
  constructor(id, ve, xem = {}) {
    this.name = 'detail'; this.id = id; this.t = 0; this.ve = ve || null;
    const sp = SPECIES[id], o = S.own[id], goc = o ? o.evo : 0;
    this.f = null; this.lv = xem.lv || 0;
    this.tab = clamp(xem.tab || 0, 0, 3);
    this.evoXem = this.tab === 3 ? (sp.mot ? 0 : (xem.f != null ? xem.f : (goc > 0 ? goc : 1))) : null;
    this.evoSk = -1; this.se = { y: 0 }; this.evoH = 0; this._evoKey = '';
    this.an = xem.an ? 1 : 0; this.anK = this.an;
    this.chieu = null; this.lastK = -1; this.xoayDuoc = 0; this.tapT = 0; this.tapTimer = 0; this.im = TG.con === id && now - TG.conT < 15000; TG.con = id; TG.conT = now;
  }
  chonTab(t) {
    if (this.tab === t) return;
    this.tab = t;
    const sp = SPECIES[this.id], o = S.own[this.id], goc = o ? o.evo : 0;
    if (t === 3) {
      this.evoXem = sp.mot ? 0 : (goc > 0 ? goc : 1);
      this.evoSk = -1;
      if (this.se) this.se.y = 0;
    } else {
      this.evoXem = null;
      this.f = null;
    }
    this.chieu = null;
  }
  thuChieu(idx = null) {
    const D = this.dang();
    if (xemDung3D()) {
      this.chieu = null;
      Xem3D.chieu(this, this.id, D.f, D.lv, idx);
      this.lastK = Xem3D.cuoi();
      return;
    }
    this.chieu = chieuMoi(this.id, D.f, idx, this.lastK); if (this.chieu) this.lastK = this.chieu.i;
  }
  chamSan() {
    if (typeof Xem3D === 'undefined' || !Xem3D.laCham()) return;
    if (now - this.tapT < 300) { clearTimeout(this.tapTimer); this.tapT = 0; Xem3D.gocDau(); return; }
    this.tapT = now;
    if (Xem3D.daChinh()) { clearTimeout(this.tapTimer); this.tapTimer = setTimeout(() => { if (scr === this) this.thuChieu(); }, 240); }
    else this.thuChieu();
  }
  doiAn(v) {
    const dich = v == null ? (this.an ? 0 : 1) : (v ? 1 : 0);
    if (dich === this.an) return;
    this.an = dich; const a = this.anK;
    if (calm()) { this.anK = dich; return; }
    tw(260, k => { this.anK = a + (dich - a) * k; }, 'io', true);
  }
  // mọi thứ của dạng đang xem. Trên tab 0/1/2 luôn hiện đúng dạng hiện tại (goc); chỉ tab 3 (Tiến hoá) mới xem trước dạng evoXem
  dang() {
    const id = this.id, o = S.own[id], sp = SPECIES[id], co = !!o, goc = co ? o.evo : 0;
    const f = (this.tab === 3 && !sp.mot) ? (this.evoXem != null ? this.evoXem : (goc > 0 ? goc : 1)) : goc;
    const thu = f !== goc, lv = co ? o.lv : this.lv || (this.lv = capThu()), gs = co ? gearOf(S, id) : [null, null, null], Sx = nhuCo(id, lv, f), B = sucCua(Sx, id), suu = suuTong(Sx);
    const s = statsOf(id, lv, f, gs, co ? B.them : null, co ? suu : null), vua = !!sp.mot && !co && lv === EVO_LV, s0 = thu ? statsOf(id, lv, goc, gs, co ? sucCua(S, id).them : null, co ? suuTong(S) : null) : co ? statsOf(id, lv, f, gs) : vua ? statsOf(id, lv - 1, f, gs) : s;
    const uLc = { id, lv, evo: f, gears: gs }, lc = lucChien(uLc, co ? B.them : null, co ? suu : null), lcPhan = lucChienPhan(uLc, co ? B.them : null, co ? suu : null);
    return { o, co, goc, f, thu, vua, lv, gs, Sx, B, suu, s, s0, lc, lcPhan, u: { atk: s.atk, mag: s.mag, nt: netK(id, f) } };
  }
  draw(dt) {
    this.t += dt; if (!calm()) nudge(80); if (!this.im && this.t > 200) { this.im = 1; TG.keu(this.id, { v: .85 }); }
    const id = this.id, sp = SPECIES[id], E = EL[sp.el], D = this.dang(), { o, co, goc, f, thu, lv, B } = D;
    if (this.chieu && this.chieu.f !== f) this.chieu = null;
    // Bố cục mới: nửa trái là sân khấu thú (có thể ẩn bảng phải để đẩy thú ra chính giữa toàn màn), nửa phải là bảng thông tin & bồi dưỡng chia 3 tab gọn mắt
    const splitX = clamp(W * .465, Math.min(300, W * .46), 560);
    const kAn = clamp(this.anK, 0, 1), stageW = splitX + (W - splitX) * kAn;
    const dockH = H < 330 ? 54 : 62, dockY = H - dockH - 6, day = dockY - 4 + (H - 24 - (dockY - 4)) * kAn, rong = kAn >= .55;
    const cx0 = stageW / 2, cy = 48 + (day - 48) * .51, as = Math.min(stageW * .78, (day - 48) * .92, kAn > .5 ? 410 : 340);
    G.fillStyle = DEEP; G.fillRect(0, 0, W, H);

    // ---- NỬA TRÁI (hoặc TOÀN MÀN khi ẩn bảng phải): SÂN KHẤU XEM THÚ ----
    const bacD = bacThe(id, f, lv), pfD = petFxOf(id, f), [dc0, dc1, dc2, dc3] = pfD.c, tt = now * .001;
    G.save(); G.beginPath(); G.rect(0, 0, stageW, H); G.clip();
    this.song3 = xemDung3D() ? Xem3D.ve(this, id, f, lv, dt, stageW, H, 0, 48, H - dockY + 4) : 0;
    this.xoayDuoc = this.song3 ? 1 : 0;
    if (this.song3) {
      this.chieu = null;
      if (!co) { G.fillStyle = 'rgba(255,250,240,.22)'; G.fillRect(0, 0, stageW, H); }
      if (chopS) veChop(dt, 0, 0, stageW, H);
      zone('san', 0, 46, stageW, Math.max(44, day - 46), () => this.chamSan(), { snd: 0, drag: k => { if (k === 'end' && Xem3D.laCham()) this.chamSan(); } });
      if (Xem3D.daChinh()) Xem3D.nutGoc(stageW - 42, 48, 30);
    } else {
      const rgD = G.createRadialGradient(cx0, cy, 18, cx0, cy + 14, Math.max(stageW, H) * .76);
      rgD.addColorStop(0, '#fffef4'); rgD.addColorStop(.4, bacD ? dc3 : E.l); rgD.addColorStop(.82, bacD ? dc1 : dc3); rgD.addColorStop(1, bacD ? dc0 : E.d);
      G.fillStyle = rgD; G.fillRect(0, 0, stageW, H);
      G.fillStyle = bacD ? dc2 : E.c; G.globalAlpha = .32;
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8 + this.t * (calm() ? 0 : bacD ? .00024 : .00009), b = a + Math.PI / 16;
        G.beginPath(); G.moveTo(cx0, cy); G.lineTo(cx0 + Math.cos(a) * 1400, cy + Math.sin(a) * 1400); G.lineTo(cx0 + Math.cos(b) * 1400, cy + Math.sin(b) * 1400); G.fill();
      }
      G.globalAlpha = 1;
      if (bacD && !calm()) {
        G.save(); G.translate(cx0, cy); G.rotate(-tt * .36 + pfD.ph); G.strokeStyle = dc3; G.globalAlpha = .56; G.lineWidth = 2.8; G.setLineDash([12, 8]);
        G.beginPath(); G.arc(0, 0, as * .5, 0, 7); G.stroke(); G.setLineDash([]); G.restore();
      }
      G.fillStyle = bacD ? dc0 : E.c; G.globalAlpha = .68; G.beginPath(); G.ellipse(cx0, cy + as * .47, Math.min(stageW * .44, as * .72), as * .14, 0, 0, 7); G.fill(); G.globalAlpha = 1;
      if (!co) { G.fillStyle = 'rgba(255,250,240,.36)'; G.fillRect(0, 0, stageW, H); }
      this.con(id, f, dt, 0, stageW, cy, as, day, bacD);
      if (bacD && !calm()) {
        for (let i = 0; i < (bacD >= 2 ? 8 : 5); i++) {
          const nh = Math.max(0, Math.sin(tt * (2 + (i % 3) * .5) + pfD.ph + i * 1.4));
          if (nh > .2) { const g0 = i * 1.15 + pfD.ph + tt * .14; sao4(cx0 + Math.cos(g0) * Math.min(stageW * .38, as * .62), cy + Math.sin(g0) * as * .42, 6 + nh * 5, i % 2 ? dc3 : dc1, nh * .88, tt + i); }
        }
      }
      if (this.chieu) this.chieu = veChieu(this.chieu, dt * (typeof tocNay === 'function' ? tocNay()[0] : 1), cx0, cy, as, 4, stageW - 8, 46, day - 46);
    }
    G.restore();

    // thanh trên sân khấu: nút lùi, Quê, Hệ (chạm mới hiện khắc/kháng/vô hiệu) và nút Ẩn/Hiện bảng phải
    ibtn('bk', 8, 9, 32, 'la-chay', () => go(this.ve ? this.ve() : new ThuScr()));
    const anW = 34, anX = stageW - anW - 8;
    const ex = anX - 36, ex2 = sp.el2 ? ex - 36 : ex, qx = ex2 - 36;
    // nút ẩn/hiện nửa bảng phải (đẩy thú ra chính giữa màn hình)
    {
      const dAn = isP('anphai') ? 1.5 : 0;
      rr(anX, 8 + dAn, anW, 32, 11, this.an ? GOLD : 'rgba(20,48,58,.86)', INK, 2.4);
      G.save(); G.strokeStyle = this.an ? INK : '#ffe9a3'; G.lineWidth = 2.8; G.lineCap = G.lineJoin = 'round';
      if (this.an) {
        G.beginPath(); G.moveTo(anX + 20, 18 + dAn); G.lineTo(anX + 14, 24 + dAn); G.lineTo(anX + 20, 30 + dAn); G.stroke();
      } else {
        G.beginPath(); G.moveTo(anX + 14, 18 + dAn); G.lineTo(anX + 20, 24 + dAn); G.lineTo(anX + 14, 30 + dAn); G.stroke();
      }
      G.restore();
      zone('anphai', anX - 3, 3, anW + 6, 42, () => this.doiAn(), { snd: 'lat', ten: this.an ? 'Hiện lại bảng thông tin' : 'Ẩn bảng phải · Đưa thú ra giữa', cau: this.an ? 'Mở lại bảng kỹ năng, bồi dưỡng, trang bị và tiến hoá bên phải' : 'Thu gọn nửa phải để ngắm thú và thả chiêu ở giữa màn hình' });
    }
    // Quê & Hệ
    {
      const a = QUE[id], A0 = AREAS[a], su = suuCua(id);
      rr(ex, 8, 32, 32, 16, E.d, INK, 2.4); ico(G, sp.el, ex + 5, 13, 22);
      zone('he', ex - 3, 3, 38, 42, () => bangHeSheet(sp.el, sp.el2), { ten: 'Hệ ' + E.ten + (sp.el2 ? ' / ' + EL[sp.el2].ten : ''), cau: E.vi + '. Chạm xem khắc, bị khắc, kháng, vô hiệu (12 hệ)', ic: sp.el });
      if (sp.el2) { const E2 = EL[sp.el2]; rr(ex2, 8, 32, 32, 16, E2.d, INK, 2.4); ico(G, sp.el2, ex2 + 5, 13, 22); zone('he2', ex2 - 3, 3, 38, 42, () => bangHeSheet(sp.el2, sp.el), { ten: 'Hệ ' + E2.ten, cau: E2.vi + '. Chạm xem khắc, bị khắc, kháng, vô hiệu (12 hệ)', ic: sp.el2 }); }
      rr(qx, 8, 32, 32, 16, '#f6e7c4', INK, 2.4); ico(G, A0.ic, qx + 4, 12, 24);
      zone('que', qx - 3, 3, 38, 42, () => toast('Quê ' + A0.ten + ' · Sưu tập góp ' + su.ten), { ten: 'Quê ' + A0.ten, cau: 'Sưu tập góp cho cả đàn: ' + su.ten, ic: A0.ic });
    }
    // viên lực chiến: cạnh nhãn vai trò khi có bảng phải, lên hàng trên cùng khi ẩn bảng
    const vienLuc = (x, y, h, cho) => {
      const t = '{luc}' + D.lc, z = chuMin(13), w = Math.min(Math.max(54, cho), bhW(t, z) + 16); if (w < 52) return 0;
      rr(x, y, w, h, h / 2, 'rgba(18,38,44,.9)', GOLD, 2); bh(t, x + w / 2, y + h / 2, z, '#ffe9a3', { al: 'center', max: w - 8, goi: 0 });
      zone('dluc', x - 2, y - 4, w + 4, h + 8, () => lucSheet('Lực chiến: ' + tenThu(id, f), D.lcPhan, co ? (thu ? 'Tính thử ở dạng ' + tenThu(id, f) + '.' : '') : 'Tính thử ở cấp ' + lv + ', chưa có đồ và duyên.'), { ten: 'Lực chiến ' + D.lc, cau: 'Chạm để xem phần cộng từ cấp, đồ, Sưu tập và duyên', ic: 'i_luc' }); return w;
    };
    if (rong) vienLuc(46, 8, 32, 110);
    if (!co) hinh('chua', 10, 48, 26);
    nutCheDoXem(10, rong ? H - 10 : dockY - 6, this);
    if (rong) nutTocXem(0, H - 10, this, 114); else nutTocXem(stageW - 8, dockY - 6, this);
    // nhãn vai trò chủ đạo (chạm hiện giải thích)
    {
      const vx = co ? 10 : 40, vt = vaiTroOf(id, f), maxV = Math.max(100, stageW - vx - 48);
      const wVai = vaiPill('vaitro', vx, 48, vt, { h: 26, size: 12.6, max: Math.max(84, maxV - 84) });
      if (!rong) vienLuc(vx + wVai + 6, 48, 26, stageW - (vx + wVai + 6) - 10);
    }

    // chân sân khấu thú: thanh tên + cấp/EXP trải rộng hết chiều ngang dock; ẩn bảng phải thì chỉ còn 4 ô chiêu
    {
      const dx0 = 8, dw = stageW - 16;
      if (!rong) panel(dx0, dockY, dw, dockH, { r: 13, fill: 'rgba(16,40,48,.9)', bd: GOLD });
      if (rong) {
        // ẩn bảng phải: chỉ còn 4 ô kỹ năng ở góc dưới bên phải, chạm ô nào diễn ngay chiêu đó
        const kn = knOf(id, f), sz = clamp(H * .14, 46, 56), kg = 8, sk0X = stageW - 12 - 4 * sz - 3 * kg, skY = H - 10 - sz;
        kn.forEach((k, i) => {
          const X = sk0X + i * (sz + kg), on = this.chieu && this.chieu.i === i || this.song3 && Xem3D.dangDien() && Xem3D.cuoi() === i;
          if (on) rr(X - 3, skY - 3, sz + 6, sz + 6, sz * .24, null, GOLD, 3.2);
          oKN(X, skY, sz, k, sp.el, { sel: on });
          zone('pk' + i, X - 2, skY - 3, sz + 4, sz + 6, () => this.thuChieu(i), { snd: 0, ten: KN[k].ten, cau: 'Chạm xem thú thả kỹ năng ' + KN[k].ten });
        });
      } else {
        // chế độ chia đôi: tên + thanh cấp/EXP trải gọn toàn bộ chiều ngang dock
        const lw0 = Math.max(100, dw - 20);
        tx(tenThu(id, f), dx0 + 10, dockY + dockH * .32, 18.5, '#fffdf4', { f: 'd', max: lw0 });
        if (!co) {
          this.nacCap(lv, f, dx0 + 10, lw0, sp.mot, dockY + dockH - 29);
        } else {
          const wc = nhanCap(dx0 + 10, dockY + dockH - 26, lv, 13);
          if (!thu) {
            const het = o.lv >= LV_CAP, need = expNeed(o.lv), X = dx0 + 10 + wc + 6, bw = Math.max(36, dx0 + 10 + lw0 - X);
            bar(X, dockY + dockH - 22, bw, 15, het ? 1 : o.exp / need, het ? '#e0a21e' : '#4f8fd0');
            if (het) ico(G, 'i_tich', X + bw / 2 - 8, dockY + dockH - 22.5, 16);
            else tx(o.exp + '/' + need, X + bw / 2, dockY + dockH - 14.5, chuMin(12), '#fff', { al: 'center', out: INK, ow: 2.5, max: bw - 4 });
            goi(X, dockY + dockH - 28, bw, 28, het ? 'Cấp cao nhất rồi' : 'Kinh nghiệm ' + o.exp + '/' + need, het ? '' : 'Đầy thì lên cấp ' + (o.lv + 1), 'i_exp');
          } else {
            tx(['Dạng gốc', 'Nhánh 1', 'Nhánh 2'][f] + ' (xem trước)', dx0 + 10 + wc + 8, dockY + dockH - 16, chuMin(12.2), '#ffe9a3', { max: lw0 - wc - 10 });
          }
        }
      }
    }

    // ---- NỬA PHẢI: BẢNG THÔNG TIN & BỒI DƯỠNG CHIA 3 TAB (trượt ẩn gọn khi bấm Ẩn bảng) ----
    if (kAn < .98) {
      const Rx = stageW + 6, Rw = W - splitX - 14;
      G.save();
      if (kAn > .02) G.globalAlpha = 1 - kAn;
      G.fillStyle = INK; G.fillRect(stageW - 2, 0, 4, H);
      this.bangPhai(D, Rx, Rw, kAn > .15);
      G.restore();
    }
  }
  // con thú (chế độ 2D khi người chơi chọn ảnh 2D, khi tắt/không mở được 3D, hoặc lúc sân 3D đang tải xong)
  con(id, f, dt, Cx, Cw, cy, as, day, bacD = 0) {
    const cx0 = Cx + Cw / 2, ve2d = !!XEM_2D, co3 = !ve2d && Thu3D.o(), pf = petFxOf(id, f), dong = chieuDong(this.chieu, as);
    G.save();
    if (dong) {
      G.translate(cx0 + dong.dx, cy + dong.dy);
      G.rotate(dong.rot || 0);
      G.scale((dong.sc || 1) * (dong.sx || 1), (dong.sc || 1) * (dong.sy || 1));
      drawArt(G, id, f, -as / 2, -as * .5, as, { ve2d, px: Math.min(as * RS(), co3 ? 380 : 1e4), bac: bacD, rim: bacD ? pf.c[3] : null });
    } else {
      drawArt(G, id, f, cx0 - as / 2, cy - as * .5, as, { ve2d, px: Math.min(as * RS(), co3 ? 380 : 1e4), bac: bacD, rim: bacD ? pf.c[3] : null });
    }
    G.restore();
    zone('xemthu', Cx + 4, 46, Cw - 8, Math.max(44, day - 46), () => this.thuChieu(), { snd: 0, ten: 'Thả chiêu ngẫu nhiên', cau: 'Chạm vào thú để xem nó thả kỹ năng ngẫu nhiên' });
  }
  huy() { clearTimeout(this.tapTimer); this.song3 = 0; this.xoayDuoc = 0; if (typeof Xem3D !== 'undefined') Xem3D.tha(this); Thu3D.tha(this); }
  // con chưa có: chọn cấp để tính thử (gọn ngay trong thanh chân sân khấu)
  nacCap(lv, f, Cx, Cw, mot, y) {
    const m = capThu(), N = [...new Set([...LV_THU, m, mot ? EVO_LV - 1 : m])].sort((a, b) => a - b), duoi = N.filter(n => n < lv).pop(), tren = N.find(n => n > lv), dat = n => () => { this.lv = n; };
    const h = 24, bw = 28;
    rr(Cx, y, Cw, h, 9, 'rgba(255,250,240,.92)', INK, 2);
    btn('lvb', Cx + 1, y + 1, bw, h - 2, '−', dat(duoi), { size: 16, c: '#4d7a8c', dis: !duoi, why: 'Cấp thấp nhất rồi' });
    btn('lvt', Cx + Cw - bw - 1, y + 1, bw, h - 2, '+', dat(tren), { size: 16, c: '#4d7a8c', dis: !tren, why: 'Cấp cao nhất rồi' });
    const lon = lv >= EVO_LV, s = '{cap}' + lv + ((mot || f) && lon ? ' {lon}' : '');
    bh(s, Cx + Cw / 2, y + h / 2, 14.5, INK, { al: 'center', max: Cw - bw * 2 - 8, cau: 'Tính thử ở cấp ' + lv + (mot ? lon ? ', nó tự lớn từ cấp ' + EVO_LV : ', tới cấp ' + EVO_LV + ' thì tự lớn' : f ? ', tiến hoá được từ cấp ' + EVO_LV : '') + (lv === m && S.team.length ? '. Bằng con cao nhất trong đội' : '') });
  }
  // bảng phải chia 4 tab (Kỹ năng | Bồi dưỡng | Trang bị | Tiến hoá): tab không mở chỉ hiện biểu tượng gọn, tab đang mở bung rộng hiện biểu tượng + chữ; kèm nút Duyên chỉ biểu tượng
  bangPhai(D, Rx, Rw, anDang) {
    const id = this.id, sp = SPECIES[id], { o, co, f, thu, lv, B } = D, veD = () => this;
    const inT = co && S.team.indexOf(id) >= 0;
    const hasBottom = this.tab !== 3 && (!co || !inT);
    const by = H - 52, topY = 48, bodyH = hasBottom ? (by - topY - 6) : (H - topY - 8);
    // hàng 4 tab mở rộng + nút Duyên chỉ biểu tượng (tất cả 5 nút vừa khít bề ngang bảng phải, không chồng lấp)
    const zTab = chuMin(13), th1 = 34, gap = 5, gapS = 6;
    const wOff = clamp(Math.round(Rw * .085), 36, 44), sucW = wOff;
    const tabMax = Rw - sucW - gapS;
    const wOn = Math.max(88, tabMax - wOff * 3 - gap * 3);
    const tong = [bhSuu(D.suu), bhSuc(B)].filter(Boolean).join('  ');
    const evoSan = canEvo(S, id);
    {
      const tabs = [
        { id: 'dt0', k: 'kn_', ten: 'Kỹ năng', on: this.tab === 0, fn: () => this.chonTab(0) },
        { id: 'dt1', k: 'lon', ten: 'Bồi dưỡng', on: this.tab === 1, fn: () => this.chonTab(1) },
        { id: 'dt2', k: 'do', ten: 'Trang bị', on: this.tab === 2, fn: () => this.chonTab(2) },
        { id: 'dt3', k: 're', ten: 'Tiến hoá', on: this.tab === 3, fn: () => this.chonTab(3), cham: evoSan && this.tab !== 3 },
      ];
      const iz = 20;
      let tx0 = Rx;
      tabs.forEach(tb => {
        const tw1 = tb.on ? wOn : wOff, dT = isP(tb.id) && !tb.on ? 1.5 : 0;
        rr(tx0, 7 + dT, tw1, th1, 11, tb.on ? PAPER : '#1c4450', tb.on ? GOLD : 'rgba(248,236,210,.42)', tb.on ? 2.8 : 2);
        if (tb.on) {
          veTuyetNut(tx0, 7 + dT, tw1, th1, 11, .72);
          const maxL = Math.max(24, tw1 - iz - 14), lw = Math.min(tw_(tb.ten, zTab), maxL), tot = iz + 6 + lw, x0 = tx0 + Math.max(6, (tw1 - tot) / 2);
          ico(G, hinhBT(tb.k), x0, 7 + (th1 - iz) / 2 + dT, iz);
          tx(tb.ten, x0 + iz + 6, 7 + th1 / 2 + dT, zTab, RED, { max: maxL });
        } else {
          ico(G, hinhBT(tb.k), tx0 + (tw1 - iz) / 2, 7 + (th1 - iz) / 2 + dT, iz);
          if (tb.cham) { G.beginPath(); G.arc(tx0 + tw1 - 5, 12 + dT, 4.5, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 1.6; G.strokeStyle = INK; G.stroke(); }
        }
        if (!anDang) zone(tb.id, tx0 - 2, 3, tw1 + 4, th1 + 8, tb.fn, { snd: 'lat', ten: tb.ten, ic: hinhBT(tb.k) });
        tx0 += tw1 + gap;
      });
    }
    {
      const sx = Rx + Rw - sucW, dS = isP('suc') ? 1.5 : 0, izS = 20;
      rr(sx, 7 + dS, sucW, th1, 11, tong ? '#dcebc4' : '#24525f', tong ? '#57a84c' : 'rgba(248,236,210,.45)', 2.4);
      ico(G, 'duyen', sx + (sucW - izS) / 2, 7 + (th1 - izS) / 2 + dS, izS);
      if (tong) { G.beginPath(); G.arc(sx + sucW - 5, 12 + dS, 4.5, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 1.6; G.strokeStyle = INK; G.stroke(); }
      if (!anDang) zone('suc', sx - 2, 3, sucW + 4, 42, () => { if (typeof sucSheet === 'function') sucSheet(id); else go(new DuyenScr(0, null, veD)); }, { ten: co ? thu ? 'Ở dạng này được cộng' : 'Duyên và Sưu tập' : 'Về đội là được cộng ngay', cau: [D.suu.n ? 'Sưu tập: ' + moSuu(D.suu) : '', bhSuc(B) ? 'Duyên: ' + moCua(B) : ''].filter(Boolean).join('. ') || 'Chưa được cộng gì', ic: 'duyen' });
    }

    // nội dung từng tab
    if (this.tab === 0) this.tabKyNang(D, Rx, topY, Rw, bodyH);
    else if (this.tab === 1) this.tabBoiDuong(D, Rx, topY, Rw, bodyH);
    else if (this.tab === 2) this.tabTrangBi(D, Rx, topY, Rw, bodyH);
    else this.tabTienHoa(D, Rx, topY, Rw, bodyH);

    // thanh hành động dưới đáy cho tab 0/1/2: chỉ hiện Cho vào đội (khi chưa trong đội) hoặc chỗ tìm / câu đố (khi chưa sở hữu); không hiện Đổi chỗ và không trùng nút Tiến hoá
    if (!hasBottom) return;
    if (!co) {
      const tim = vungTim(id);
      if (sp.mot) btn('cau', Rx, by, Rw, 46, S.cd[id] === 1 ? 'Ra gặp nó' : 'Xem câu đố', () => doSheet(id), { k: S.cd[id] === 1 ? 'danh' : 'cau', c: '#5b3f8c', size: 15.5 });
      else if (tim >= 0) btn('di', Rx, by, Rw, 46, 'Đi trốn tìm', () => go(new BatScr(tim)), { k: 'tron', size: 14.5, c: '#3d8b57' });
      else btn('di', Rx, by, Rw, 46, 'Ra đảo', () => go(new MapScr()), { k: 'dat_', cau: 'Đánh ải tiếp thì nó ra chơi', size: 14.5, c: '#3d8b57' });
      return;
    }
    btn('tm', Rx, by, Rw, 46, 'Cho vào đội', () => this.swap(), { k: 'vaodoi', nk: 'vaodoi', c: '#3d8b57', size: 14.5 });
  }
  // Tab 0: Bị động, 4 kỹ năng (chạm để đọc VÀ xem thú bên trái diễn đúng kỹ năng đó!) + lời kể thú
  tabKyNang(D, Mx, y0, Mw, H0) {
    const id = this.id, sp = SPECIES[id], { goc, f, thu, lv, u } = D;
    const kn = knOf(id, f), el = sp.el, rong = H0 > 380, net = docNet(id, f);
    const K = kn.map((k, i) => Object.assign(docKN(k, el, i, u, lv), { y: bhKN(k).map(t => [t]) }));
    const khac = thu ? khacDang(id, goc, f) : '', moi = thu && netOf(id, f) !== netOf(id, goc) ? khac : '';
    const w1 = Mw - LE_VAN * 2, oh = rong ? 70 : H0 > 240 ? 58 : 50;
    const keH = H0 > 300 ? 54 : 0, day = y0 + H0 - (keH ? keH + 6 : 0);
    if (this.xem == null) this.xem = 0; if (!this.xs) { this.xs = { y: 0 }; this.xb = { y: 0 }; }
    const dn = dauDoc(net, w1), xem = rong ? Math.max(0, this.xem) : this.xem;
    let y = y0, size;
    if (rong) {
      const con = day - y - oh - 22; let hb = 0;
      for (const c of [17.5, 17, 16.5, 16, 15.5, 15, 14.5, 14, 13.5, 13.5]) {
        size = chuMin(c);
        hb = Math.min(con * .42, dn + khucVan(net.van, w1, size, net.co).length * size * GIAN + 13);
        if (K.every(o => dauDoc(o, w1) + caoVan(o.van, w1, size, o.co) + 8 <= con - hb)) break;
      }
      khungDoc('docb', this.xb, Mx, y, Mw, hb, Object.assign(net, { size, key: id + f, nen: '#fff6dd', khac: moi }));
      zone('kb', Mx, y, Mw, 36, null);
      y += hb + 10;
    } else {
      const con = day - y - oh - 9;
      const tinh = () => coVan([[net, w1, con - dn - 8], ...K.map(o => [o, w1, con - dauDoc(o, w1) - 8])]);
      size = tinh();
      if (size < 14.5) { K.forEach(o => { o.y = null; }); size = tinh(); }
    }
    const so_ = rong ? 4 : 5, g = 6, w = (Mw - g * (so_ - 1)) / so_; let X = Mx, tro = 0;
    for (let n = 0; n < so_; n++) {
      const i = rong ? n : n - 1, khoa = i >= 0 && KN_MO[i] > lv ? KN_MO[i] : 0;
      if (xem === i) tro = X + w / 2;
      oDoc(i < 0 ? 'kb' : 'k' + i, X, y, w, oh, i < 0 ? null : kn[i], el, i < 0 ? net.ten : KN[kn[i]].ten, xem === i, () => {
        const o = i < 0 ? net : K[i]; this.xem = i; if (i >= 0) this.thuChieu(i); say(o.ten + '. ' + o.van);
      }, { khoa, khac: i < 0 ? moi : i === 3 && thu && kn[3] !== ultOf(id, goc) ? khac : '' });
      X += w + g;
    }
    y += oh + 9;
    khungDoc('doc', this.xs, Mx, y, Mw, Math.max(84, day - y), Object.assign(xem < 0 ? net : K[xem], { size, key: id + f + xem, tro }));
    if (keH) {
      const ty = day + 6, t = f === 2 ? sp.ta2 : sp.ta, z = chuMin(13), ls = lines(t, Mw - 22, z), lh = Math.min(z * 1.28, (keH - 8) / Math.max(1, ls.length));
      rr(Mx, ty, Mw, keH, 10, 'rgba(255,248,232,.14)', 'rgba(248,236,210,.28)', 1.5);
      ls.slice(0, 3).forEach((l, i) => tx(l, Mx + 11, ty + keH / 2 + (i - (Math.min(3, ls.length) - 1) / 2) * lh, z, '#f2e8d4', { f: 'b' }));
    }
  }
  // Tab 1: 6 chỉ số, 340 điểm cân bằng, Thân mật & Cho ăn (hoặc Chỗ tìm), Duyên / Hội / Đồng hương
  tabBoiDuong(D, Rx, y0, Rw, H0) {
    const id = this.id, sp = SPECIES[id], { o, co, f, thu, vua, lv, gs, Sx, B, s, s0 } = D;
    const cao = H0 > 380, cs = (Rw - 10) / 3, ch = cao ? 48 : 37, moi = nhanMoi('cs'), nc = chuMin(12);
    let y = y0; const Rm = Rx + 1, wR = Rw - 2, veD = () => this;
    const hon = thu ? 'dáng hiện tại' : vua ? 'cấp ' + (lv - 1) : 'lúc chưa được cộng riêng';
    [['mau', 'hp'], ['cong', 'atk'], ['phep', 'mag'], ['toc', 'spd'], ['giap', 'def'], ['khang', 'res']].forEach(([k, n], i) => {
      const X = Rx + (i % 3) * (cs + 5), Y = y + (i / 3 | 0) * (ch + 4), d = r2(s[n] - s0[n]), len = d > 0, hai = moi || d, vs = so(s[n]), ad = so(Math.abs(d));
      const z = cao ? 19 : 17.5, c = d ? len ? '#1f5a3d' : '#8e2320' : INK, zi = cao ? 24 : 21, wn = tw_(vs, z), A = X + Math.max(6, (cs - zi - 5 - wn) / 2), Yn = Y + ch / 2 - (hai ? 6.5 : 0);
      rr(X, Y, cs, ch, 10, d ? len ? '#e6f1cf' : '#f8dcc9' : PAPER, d ? len ? '#3d8b57' : '#c43d2b' : INK, 2.4);
      ico(G, hinhBT(k), A, Yn - zi / 2 + (hai ? 1 : 0), zi);
      tx(vs, A + zi + 5, Yn, z, c, { max: X + cs - 5 - A - zi - 5 });
      if (hai) {
        const t1 = moi ? tenBT(k) : '', t2 = d ? (len ? '+' : '−') + ad : '', w1 = t1 ? tw_(t1, nc, 'b') + (t2 ? 4 : 0) : 0, B0 = X + (cs - w1 - (t2 ? tw_(t2, nc) : 0)) / 2;
        if (t1) tx(t1, B0, Y + ch - 9.5, nc, '#5d4a48', { f: 'b' });
        if (t2) tx(t2, B0 + w1, Y + ch - 9.5, nc, len ? '#2d6b4f' : '#a82f1c');
      }
      goi(X, Y - 2, cs, ch + 4, tenBT(k) + ' ' + vs, BTG[k][2] + (d ? '. ' + (len ? 'Hơn ' : 'Kém ') + hon + ' ' + ad : ''), hinhBT(k));
    });
    y += ch * 2 + 7;
    canNho(Rx + Rw * .28, y + 9, 13.5);
    zone('diem', Rx, y - 2, Rw * .54, 24, () => diemSheet(id, [f], co), { ten: 'Tổng điểm chỉ số ' + DIEM_ST, cau: 'Thú nào cũng bằng nhau, chỉ khác cách chia. Chạm để xem', ic: 'i_can' });
    { const tL = '{luc}' + D.lc, zL = chuMin(13.5), wL = Math.min(Rw * .42, bhW(tL, zL) + 16), xL = Rx + Rw - wL; rr(xL, y - 2, wL, 22, 11, 'rgba(18,38,44,.86)', GOLD, 1.8); bh(tL, xL + wL / 2, y + 9, zL, '#ffe9a3', { al: 'center', max: wL - 8, goi: 0 }); zone('dluc2', xL - 2, y - 4, wL + 4, 26, () => lucSheet('Lực chiến: ' + tenThu(id, f), D.lcPhan, co ? (thu ? 'Tính thử ở dạng ' + tenThu(id, f) + '.' : '') : 'Tính thử ở cấp ' + lv + ', chưa có đồ và duyên.'), { ten: 'Lực chiến ' + D.lc, cau: 'Chạm để xem phần cộng từ cấp, đồ, Sưu tập và duyên', ic: 'i_luc' }); }
    y += 23;

    // phần dưới cuộn mượt: Thân mật/Cho ăn (hoặc Chỗ tìm) + một dòng tổng Sưu tập & Duyên bấm vào được + từng Duyên đôi
    const vh = Math.max(60, y0 + H0 - y), R = [], su = suuCua(id), suu = D.suu;
    const them = (ic, ten, dong, on, fn, cau, x = {}) => R.push(Object.assign({ ic, ten, dong, on, fn, cau }, x));
    for (const k of duyenCua(id)) { const Q = DUYEN[k], b = bacDuyen(Sx, k), kia = Q.c.find(c => c !== id), ok = S.own[kia], T = tenThu(kia, ok ? ok.evo : 0); them('duyen', Q.ten, bhHK[Q.k](co ? so(Q.h[Math.max(0, b - 1)]) : gach(Q.h)), b, () => go(new DuyenScr(0, k, veD)), co ? b ? Q.ten + ' bậc ' + b + ', với ' + T + ': ' + lc(HK[Q.k](so(Q.h[b - 1]))) : Q.ten + ': thiếu ' + T + ', đủ đôi thì ' + lc(HK[Q.k](so(Q.h[0]))) : 'Duyên ' + Q.ten + ' với ' + T + (ok ? ' (đã có): có thú này là đủ đôi, mỗi thú được ' : ' (cũng chưa có): đủ đôi thì mỗi thú được ') + lc(HK[Q.k](tuToi(Q.h))), { kia, bac: co ? Q.h.length : 0 }); }
    if (!this.sr) this.sr = { y: 0 };
    scrollBox(this.sr, Rx, y, Rw, vh, this.rh || 120, () => {
      let q = y + 1;
      // thẻ bồi dưỡng Thân mật / Cho ăn (hoặc Chỗ tìm / Câu đố khi chưa có)
      if (co) {
        const n = soTim(o), hT = 46;
        rr(Rm, q, wR, hT, 11, '#fff4d8', GOLD, 2.4);
        ico(G, 'i_than', Rm + 9, q + 10, 26);
        tx('Thân mật ' + n + '/5 · ' + THAN_TEN[n], Rm + 42, q + 15, 13.5, '#8c2848', { max: wR - 152 });
        for (let i = 0; i < 5; i++) { G.save(); if (i >= n) G.globalAlpha *= .26; ico(G, 'tim', Rm + 42 + i * 19, q + 25, 16); G.restore(); }
        btn('than2', Rm + wR - 104, q + 7, 98, 32, 'Cho ăn', () => thanSheet(id), { k: 'an', is: 18, chu: 1, c: '#c98412', size: 12.5 });
        q += hT + 6;
      } else {
        const cau = where(id), ra = raNay(id), i0 = sp.mot ? 0 : RA_AI[id][0], keu = '{keu}“' + TIENG[id] + '”';
        if (sp.mot) {
          const z = chuMin(13.2), l = lines(CAU_DO[id].do, wR - 54, z, 'x'), h = Math.max(44, l.length * z * 1.3 + 12);
          rr(Rm, q, wR, h, 11, '#fff0c4', GOLD, 2.4); hinh('cau', Rm + 8, q + h / 2 - 15, 30);
          l.forEach((t, i) => tx(t, Rm + 46, q + h / 2 + (i - (l.length - 1) / 2) * z * 1.3, z, '#5b3f8c'));
          goi(Rm, q, wR, h, 'Câu đố', cau, 'cau'); q += h + 6;
        } else {
          const l = ra.length ? ['{tron} ' + ra.map(a => `{v${a}}`).join(''), keu] : [`{khoa}{danh}${i0 - S.clear}  {v${STAGES[i0].a}}`, keu];
          const mot = bhW(l.join('   '), 15) <= wR - 18, h = mot ? 38 : 58;
          rr(Rm, q, wR, h, 11, '#fff0c4', GOLD, 2.4);
          if (mot) bh(l.join('   '), Rm + wR / 2, q + h / 2, 15, INK, { al: 'center', goi: 0 });
          else l.forEach((t, i) => bh(t, Rm + wR / 2, q + 16 + i * 24, 15, INK, { al: 'center', goi: 0, max: wR - 14 }));
          goi(Rm, q, wR, h, ra.length ? 'Đang chơi trốn tìm' : 'Chưa ra chơi', cau, 'tron'); q += h + 6;
        }
      }
      // tổng cộng hưởng (sưu tập cả đàn + duyên riêng)
      const tong = [co ? bhSuu(suu) : su.bh, bhSuc(B)].filter(Boolean).join('  ');
      {
        const z = 13.5, w = wR - 40, l = tong ? bhDong((co ? '' : '{vaodoi}  ') + tong, w, z) : ['{duyen}0'], h = l.length * 20 + 10;
        rr(Rm, q, wR, h, 10, tong ? '#dcebc4' : '#ecdcb8', tong ? '#57a84c' : INK, 2.2);
        G.save(); if (!tong) G.globalAlpha *= .6;
        l.forEach((t, i) => bh(t, Rm + 10, q + 5 + 20 * (i + .5), z, tong ? '#23563f' : '#5d4a48', { goi: 0, max: w }));
        G.restore(); mui(Rm + wR - 22, q + h / 2 - 12);
        zone('suc2', Rx, q - 1, Rw, Math.max(h + 3, 38), () => { if (typeof sucSheet === 'function') sucSheet(id); else go(new DuyenScr(0, null, veD)); }, { ten: co ? 'Duyên và Sưu tập' : 'Về đội là được cộng ngay', cau: [suu.n ? 'Sưu tập: ' + moSuu(suu) : '', bhSuc(B) ? 'Duyên: ' + moCua(B) : ''].filter(Boolean).join('. ') || 'Chưa được cộng gì', ic: 'duyen' });
        q += h + 6;
      }
      for (const r of R) {
        const h = 42, on = r.on, X = Rm + 40, mz = r.kia ? 32 : 0;
        rr(Rm, q, wR, h, 10, on ? 'rgba(255,255,255,.13)' : 'rgba(255,255,255,.05)', null);
        G.save(); if (!on) G.globalAlpha *= .5; ico(G, r.ic, Rm + 7, q + h / 2 - 13, 26, '#e6c497'); G.restore();
        const c1 = on ? '#fff' : '#a9c6c9', y2 = r.ten ? q + 30 : q + h / 2;
        if (r.ten) tx(r.ten, X, q + 12.5, 13, c1, { max: wR - 48 - (mz ? mz + 6 : 0) });
        const wb = bhW(r.dong, 13.5), cb = r.bac ? r.bac * 12 + 6 : 0, mx = wR - 46 - (mz ? mz + 8 : 0);
        G.save(); if (!on) G.globalAlpha *= .6;
        bh(r.dong, X, y2, 13.5, on ? '#d5f2b0' : '#dfeeee', { goi: 0, max: mx - (wb + cb > mx + 14 ? 0 : cb) });
        if (r.bac && wb + cb <= mx + 14) chamMuc(X + Math.min(wb, mx - cb) + 8, y2, on, r.bac);
        G.restore();
        if (mz) { const k = S.own[r.kia]; mat(r.kia, k ? k.evo : 0, Rm + wR - mz - 5, q + 5, mz, { lw: 2, toi: !k }); if (!k) ico(G, 'i_chua', Rm + wR - 20, q + h - 19, 17); }
        if (r.fn) zone('ln' + r.cau.slice(0, 5), Rx, q - 2, Rw, h + 5, r.fn, { ten: r.ten, cau: r.cau, ic: r.ic });
        else goi(Rx, q - 2, Rw, h + 5, r.ten, r.cau, r.ic);
        q += h + 5;
      }
      this.rh = q - y + 4;
    });
  }
  // Tab 2: 3 ô Trang bị lớn rõ (hiện tranh bộ đồ mới + hiệu ứng động theo bộ) + hiệu ứng Bộ đồ kích hoạt + mở Kho đồ / Lò rèn
  tabTrangBi(D, Rx, y0, Rw, H0) {
    const id = this.id, sp = SPECIES[id], { co, gs } = D;
    const gap = 10, sw = (Rw - gap * 2) / 3, gh = clamp(H0 * .56, 118, 220), gz = clamp(Math.min(sw * .62, gh * .46), 44, 88);
    let y = y0 + 2;
    Object.keys(SLOT).forEach((sl, i) => {
      const X = Rx + i * (sw + gap), it = co ? gs[i] : null, tenO = SLOT[sl].ten;
      if (it) {
        const s = SETS[it.bo];
        veKhungVat(X, y, sw, gh, it.q, QUAL[it.q].c, { c2: s.c, bo: it.bo, noi: gh >= 150, gon: gh < 150, chu: 1, ren: it.lv || 0, r: 12, seed: it.id * .73 }, (dy, sc) => {
          G.save(); G.translate(X + sw / 2, y + 14 + gz / 2 + dy); G.scale(sc, sc);
          ico(G, doIco(sl, it.bo), -gz / 2, -gz / 2, gz, s.c);
          G.restore();
        });
        if (it.lv) tx('+' + it.lv, X + sw - 7, y + 13, 13.5, RED, { al: 'right', out: '#fff', ow: 3 });
        saoBac(it.q, X + sw / 2 - it.q * 6.5, y + 14 + gz + 8, 13);
        tx(tenO + ' ' + s.ten, X + sw / 2, y + 14 + gz + 24, chuMin(12.2), RED, { al: 'center', max: sw - 10 });
        const gl = gearLines(it);
        bh(bhHK[gl[0][0]](so(gl[0][1])), X + sw / 2, y + gh - (gl.length > 1 && gh >= 155 ? 26 : 13), chuMin(13), INK, { al: 'center', max: sw - 10, goi: 0 });
        if (gl.length > 1 && gh >= 155) {
          const subT = gl.slice(1, 3).map(([k, v]) => bhHK[k](so(v))).join(' ');
          bh(subT, X + sw / 2, y + gh - 11, chuMin(12), '#5d4a48', { al: 'center', max: sw - 10, goi: 0 });
        }
      } else {
        rr(X, y, sw, gh, 12, 'rgba(255,255,255,.07)', 'rgba(248,236,210,.42)', 2.6);
        G.save(); G.globalAlpha *= .48; ico(G, sl, X + sw / 2 - gz / 2, y + 16, gz, '#9db4b6'); G.restore();
        tx(tenO, X + sw / 2, y + 18 + gz + 12, chuMin(13), '#dfeeee', { al: 'center' });
        tx(co ? 'Chưa đeo' : SLOT[sl].mains.map(k => LINE[k].ten).join('/'), X + sw / 2, y + gh - 14, chuMin(12), '#a9c6c9', { al: 'center', f: 'b', max: sw - 10 });
        if (co) { rr(X + sw - 24, y + 8, 18, 18, 9, '#57a84c', INK, 1.8); tx('+', X + sw - 15, y + 16.5, 14, '#fff', { al: 'center' }); }
      }
      if (co) zone('g' + sl, X, y, sw, gh, () => go(new DoScr({ id, o: sl })), { ten: it ? tenO + ' ' + SETS[it.bo].ten + (it.lv ? ' +' + it.lv : '') : 'Đeo ' + tenO.toLowerCase(), cau: it ? gearLines(it).map(([k, v], j) => j ? lc(HK[k](so(v))) : HK[k](so(v))).join(', ') : 'Chưa đeo món nào ở ô này, chạm để chọn đồ', ic: it ? doIco(sl, it.bo) : sl });
      else goi(X, y, sw, gh, tenO, 'Dòng chính: ' + SLOT[sl].mains.map(k => LINE[k].ten).join(' hoặc '), sl);
    });
    y += gh + 10;

    // khung Hiệu ứng Bộ đồ đang đeo + nút mở Kho đồ / Lò rèn
    const conH = Math.max(58, y0 + H0 - y), c3 = {};
    if (co) gs.forEach(g => { if (g) c3[g.bo] = (c3[g.bo] || 0) + 1; });
    const bos = Object.keys(c3).sort((a, b) => c3[b] - c3[a]);
    rr(Rx, y, Rw, conH, 12, 'rgba(255,248,232,.1)', 'rgba(248,236,210,.28)', 2);
    const btnW = Math.min(132, Rw * .34);
    if (co) btn('modo', Rx + Rw - btnW - 8, y + (conH - 40) / 2, btnW, 40, 'Kho đồ', () => go(new DoScr({ id, o: 'vong' })), { k: 'bua', chu: 1, c: '#c98412', size: 13.5, cau: 'Mở kho đồ và lò rèn cho ' + tenThu(id, D.f) });
    else btn('modo', Rx + Rw - btnW - 8, y + (conH - 40) / 2, btnW, 40, 'Xem bộ đồ', () => go(new DoScr()), { k: 'do', chu: 1, c: '#2b6a78', size: 13.5 });
    const tw0 = Rw - btnW - 22;
    if (!co) {
      tx('Bộ đồ & Tiến hoá', Rx + 12, y + 18, chuMin(13.5), '#ffe9a3');
      const gt = sp.mot ? 'Tới cấp ' + EVO_LV + ' tự lớn, không tốn hổ phách.' : 'Lên cấp ' + EVO_LV + ' và ' + evoCost(id) + ' hổ phách để chọn nhánh.';
      para(gt, Rx + 12, y + 30, tw0, chuMin(12.2), '#dfeeee');
    } else if (!bos.length) {
      tx('Hiệu ứng bộ đồ', Rx + 12, y + 20, chuMin(13.5), '#ffe9a3');
      tx('Đeo 2 hoặc 3 món cùng bộ để kích hoạt thêm sức mạnh.', Rx + 12, y + 40, chuMin(12.2), '#dfeeee', { f: 'b', max: tw0 });
    } else {
      const b0 = bos[0], s0 = SETS[b0], n0 = c3[b0], on2 = n0 >= 2, on3 = n0 >= 3;
      const cap0 = on3 ? 3 : on2 ? 2 : 0;
      const icZ = clamp(Math.min(conH - 22, bos.length === 1 ? 54 : 44), 34, 54);
      const ix = Rx + 12 + icZ / 2, iy = y + (bos.length === 1 ? conH / 2 : 12 + icZ / 2);
      if (typeof veBoDong === 'function') veBoDong(b0, ix, iy, icZ, { on: on2, cap: cap0 });
      else veBo(b0, ix - icZ / 2, iy - icZ / 2, icZ);
      const txX = Rx + 22 + icZ, txW = Math.max(80, Rx + Rw - btnW - 14 - txX);
      const fs = chuMin(conH >= 120 ? 13 : 11.8), lh = fs * 1.32;
      let qy = y + 12;
      tx('Bộ ' + s0.ten + ' (' + n0 + '/3)', txX, qy + 6, chuMin(13.8), on2 ? '#c9f0a8' : '#ffe9a3', { max: txW });
      qy += 20;
      const l2 = lines('2 món: ' + s0.h2, txW, fs, 'b');
      const l3 = lines('3 món: ' + s0.h3, txW, fs, 'b');
      const maxL = conH >= 120 ? 4 : 2;
      l2.slice(0, maxL).forEach(t => { tx(t, txX, qy + lh * .5, fs, on2 ? '#d5f2b0' : '#dfeeee', { f: 'b' }); qy += lh; });
      if (qy + lh <= y + conH - 6) {
        qy += 2;
        l3.slice(0, maxL).forEach(t => {
          if (qy + lh <= y + conH - 4) { tx(t, txX, qy + lh * .5, fs, on3 ? '#ffe9a3' : '#a9c6c9', { f: 'b' }); qy += lh; }
        });
      }
      if (bos.length > 1 && qy + 24 <= y + conH - 4) {
        const b1 = bos[1], s1 = SETS[b1], n1 = c3[b1];
        qy += 4;
        if (typeof veBoDong === 'function') veBoDong(b1, Rx + 26, qy + 12, 24, { on: n1 >= 2, cap: n1 >= 2 ? 2 : 0 });
        else veBo(b1, Rx + 14, qy, 24);
        tx('Bộ ' + s1.ten + ' (' + n1 + '/3): ' + s1.h2, Rx + 44, qy + 12, chuMin(11.8), '#a9c6c9', { f: 'b', max: tw0 - 34 });
      }
    }
  }
  // Tab 3: Tiến hoá — chọn dạng xem trước trực tiếp trên sân khấu bên trái, so sánh chỉ số sau tiến hoá, xem Bị động + đủ 4 kỹ năng, và nút Tiến hoá / Đổi nhánh
  tabTienHoa(D, Rx, y0, Rw, H0) {
    const id = this.id, sp = SPECIES[id], E = EL[sp.el], { o, co, goc, f, thu, lv, gs, B, suu } = D;
    const cao = H0 >= 460;
    const selH = sp.mot ? (cao ? 50 : 38) : (cao ? 54 : 40);
    const botH = cao ? 46 : 40;
    const gapTop = cao ? 8 : 5, gapBot = cao ? 8 : 5;
    let y = y0;

    // 1) Dải chọn dạng (Dạng gốc 0 + Nhánh 1 + Nhánh 2, hoặc banner đơn cho thú câu đố)
    if (!sp.mot) {
      const g = 6, cw = (Rw - g * 2) / 3, mz = cao ? 38 : 28, zN = chuMin(cao ? 13 : 12), zSub = chuMin(12);
      [0, 1, 2].forEach(n => {
        const X = Rx + n * (cw + g), on = n === f, that = co && n === goc, dP = isP('ef' + n) && !on ? 1.5 : 0;
        rr(X, y + dP, cw, selH, 11, on ? PAPER : '#1c4450', on ? GOLD : 'rgba(248,236,210,.42)', on ? 3 : 2);
        if (on) veTuyetNut(X, y + dP, cw, selH, 11, .65);
        mat(id, n, X + 5, y + (selH - mz) / 2 + dP, mz, { lw: 1.8 });
        if (that) ico(G, 'i_tich', X + mz - 7, y + selH - 16 + dP, 14);
        const txX = X + mz + 10, txW = Math.max(24, cw - mz - 14);
        const lblSub = ['Dạng gốc', 'Nhánh 1', 'Nhánh 2'][n] + (that ? ' · Hiện tại' : '');
        if (cao) {
          tx(tenThu(id, n), txX, y + selH * .34 + dP, zN, on ? RED : '#fffdf4', { f: 'd', max: txW });
          tx(lblSub, txX, y + selH * .72 + dP, zSub, on ? '#5d4a48' : '#b7d4d6', { f: 'b', max: txW });
        } else {
          tx(tenThu(id, n), txX, y + selH * .35 + dP, zN, on ? RED : '#fffdf4', { max: txW });
          tx(['Gốc', 'Nhánh 1', 'Nhánh 2'][n] + (that ? ' ✓' : ''), txX, y + selH * .74 + dP, zSub, on ? '#5d4a48' : '#b7d4d6', { f: 'b', max: txW });
        }
        zone('ef' + n, X - 2, y - 2, cw + 4, selH + 4, () => {
          this.evoXem = n;
          this.chieu = null;
          if (this.se) this.se.y = 0;
          TG.keu(id, { v: .55 });
        }, { snd: 'lat', ten: tenThu(id, n), cau: ['Dạng gốc', 'Nhánh 1', 'Nhánh 2'][n] + (that ? ' (dạng hiện tại)' : ' — chạm để xem trước trên sân khấu') });
      });
    } else {
      const lon = lv >= EVO_LV, mz = cao ? 36 : 28;
      rr(Rx, y, Rw, selH, 11, '#fff6dd', GOLD, 2.6);
      mat(id, 0, Rx + 7, y + (selH - mz) / 2, mz, { lw: 1.8 });
      const txX = Rx + mz + 14, txW = Rw - mz - 22;
      tx(tenThu(id, 0) + ' · Thú câu đố (1 dạng)', txX, y + selH * .34, chuMin(cao ? 14 : 12.5), RED, { f: 'd', max: txW });
      const subM = lon
        ? 'Đã tự lớn từ cấp ' + EVO_LV + ' (+' + Math.round((EVO_MUL - 1) * 100) + '% chỉ số, +10% Tốc · miễn phí hổ phách)'
        : 'Tự lớn ở cấp ' + EVO_LV + ' (+' + Math.round((EVO_MUL - 1) * 100) + '% chỉ số, +10% Tốc · không tốn hổ phách)';
      tx(subM, txX, y + selH * .72, chuMin(12), '#5d4a48', { f: 'b', max: txW });
    }
    y += selH + gapTop;

    // 2) Khu vực giữa cuộn mượt: thông tin dạng, so sánh 6 chỉ số, Bị động + 4 kỹ năng (chạm xem mô tả & thả chiêu!)
    const by = y0 + H0 - botH, midH = Math.max(70, by - gapBot - y);
    const evoKey = id + '|' + f + '|' + lv;
    if (this._evoKey !== evoKey) { this._evoKey = evoKey; if (this.se) this.se.y = 0; }
    if (!this.se) this.se = { y: 0 };

    const sNow = co ? statsOf(id, lv, goc, gs, sucCua(S, id).them, suuTong(S)) : statsOf(id, lv, goc, gs);
    const sXem = (sp.mot && lv < EVO_LV) ? statsOf(id, EVO_LV, 0, gs, co ? B.them : null, co ? suu : null) : D.s;
    const lcNow = lucChien({ id, lv, evo: goc, gears: gs }, co ? sucCua(S, id).them : null, co ? suuTong(S) : null);
    const lcXem = (sp.mot && lv < EVO_LV) ? lucChien({ id, lv: EVO_LV, evo: 0, gears: gs }, co ? B.them : null, co ? suu : null) : D.lc;
    const dLc = r2(lcXem - lcNow);

    const kn = knOf(id, f), el = sp.el, net = docNet(id, f);
    const K = kn.map((k, i) => Object.assign(docKN(k, el, i, D.u, lv), { y: cao ? bhKN(k).map(t => [t]) : null }));
    const khac = thu ? khacDang(id, goc, f) : '', moiNet = thu && netOf(id, f) !== netOf(id, goc) ? khac : '';
    const rong = midH >= 380;
    const xem = rong ? (this.evoSk < 0 ? 3 : this.evoSk) : this.evoSk;

    // hàm vẽ khung văn bản trực tiếp (không lồng scrollBox để cuộn mượt cả khu giữa trên màn nhỏ)
    const veHopVan = (x, yy, w, oV, zV, troX = 0, nenV = PAPER, khacV = '') => {
      const X = x + LE_VAN, w1 = w - LE_VAN * 2, L = khucVan(oV.van, w1, zV, oV.co), topH = dauDoc(oV, w1), lh = zV * GIAN, h = topH + L.length * lh + 10;
      panel(x, yy, w, h, { r: 12, fill: nenV });
      if (troX) {
        G.beginPath(); G.moveTo(troX - 9, yy + 2); G.lineTo(troX, yy - 7); G.lineTo(troX + 9, yy + 2); G.fillStyle = nenV; G.fill();
        G.beginPath(); G.moveTo(troX - 8, yy); G.lineTo(troX, yy - 7.5); G.lineTo(troX + 8, yy); G.lineWidth = 3; G.lineJoin = 'round'; G.strokeStyle = INK; G.stroke();
      }
      if (oV.ten) {
        const xg = nhanXuong(oV, w1), r = xg || !oV.nhan.length ? 0 : nhanW(oV.nhan);
        tx(oV.ten, X, yy + 21, cao ? 17 : 15.5, RED, { f: 'd', max: w1 - r });
        if (xg) hangNhan(X, yy + 38, w1, oV.nhan);
        else if (r) hangNhan(X + w1 - r + 5, yy + 9, r + 9, oV.nhan);
      }
      if (oV.y) dayNhan(X, yy + topH - 9 - dayNhan(0, 0, w1, oV.y, 14, 0), w1, oV.y, 14);
      L.forEach((d, i) => { const Y = yy + topH + lh * (i + .5); for (const [t, c, a] of d) tx(t, X + a, Y, zV, c, { f: 'b' }); });
      if (khacV) { ico(G, 'i_khac', x + w - 17, yy - 8, 22); goi(x + w - 28, yy - 18, 44, 40, 'Khác dạng hiện tại', khacV, 'i_khac'); }
      return h;
    };

    const zDoc = chuMin(cao ? 14.5 : 13);
    scrollBox(this.se, Rx, y, Rw, midH, this.evoH || midH, () => {
      let q = y + 1;
      // 2a) Thanh thông tin dạng: Tên + Hệ + Vai trò + Lối đánh + Lực chiến (kèm phần chênh)
      const infoH = cao ? 34 : 28;
      rr(Rx, q, Rw, infoH, 10, 'rgba(255,248,232,.14)', 'rgba(248,236,210,.32)', 1.8);
      const tLc = '{luc}' + lcXem + (dLc ? ' (' + (dLc > 0 ? '+' : '−') + so(Math.abs(dLc)) + ')' : '');
      const zLc = chuMin(12.2), wLc = Math.min(Rw * .34, bhW(tLc, zLc) + 12);
      bh(tLc, Rx + Rw - 6, q + infoH / 2, zLc, dLc > 0 ? '#c9f0a8' : dLc < 0 ? '#ffb39c' : '#ffe9a3', { al: 'right', max: wLc, goi: 0 });
      let ix = Rx + 8;
      const eSz = cao ? 20 : 18;
      ico(G, sp.el, ix, q + (infoH - eSz) / 2, eSz); ix += eSz + 4;
      if (sp.el2) { ico(G, sp.el2, ix, q + (infoH - eSz) / 2, eSz); ix += eSz + 4; }
      const vt = vaiTroOf(id, f), wVai = vaiPill('evt', ix, q + (infoH - 22) / 2, vt, { h: 22, size: 12, max: Math.min(126, Rw * .28) });
      ix += wVai + 6;
      const titleMax = Math.max(40, Rx + Rw - wLc - 12 - ix);
      const danhHieu = sp.vai ? (sp.mot ? sp.vai[0] : (f > 0 ? sp.vai[f - 1] : 'Dạng gốc')) : '';
      const infoTxt = tenThu(id, f) + (danhHieu && titleMax > 130 ? ' · ' + danhHieu : '');
      tx(infoTxt, ix, q + infoH / 2, chuMin(cao ? 13.5 : 12.4), '#fffdf4', { f: 'd', max: titleMax });
      q += infoH + (cao ? 8 : 5);

      // 2b) So sánh 6 chỉ số theo đúng thứ tự: Máu, Công, Phép, Giáp, Kháng, Tốc (làm tròn sạch bằng r2/so)
      const cs = (Rw - 10) / 3, ch = cao ? 44 : 28, nc = chuMin(12);
      const honTxt = sp.mot && lv < EVO_LV ? 'cấp ' + lv : 'dạng hiện tại';
      [['mau', 'hp'], ['cong', 'atk'], ['phep', 'mag'], ['giap', 'def'], ['khang', 'res'], ['toc', 'spd']].forEach(([k, n], i) => {
        const X = Rx + (i % 3) * (cs + 5), Y = q + (i / 3 | 0) * (ch + 4);
        const d = r2(sXem[n] - sNow[n]), len = d > 0, vs = so(sXem[n]), ad = so(Math.abs(d));
        const bg = d ? (len ? '#e6f1cf' : '#f8dcc9') : PAPER, bd = d ? (len ? '#3d8b57' : '#c43d2b') : INK;
        const cVal = d ? (len ? '#1f5a3d' : '#8e2320') : INK;
        rr(X, Y, cs, ch, 9, bg, bd, 2);
        if (cao) {
          const zi = 20, zV = 16.5, wn = tw_(vs, zV), A = X + Math.max(6, (cs - zi - 5 - wn) / 2);
          ico(G, hinhBT(k), A, Y + 5, zi);
          tx(vs, A + zi + 5, Y + 15, zV, cVal, { max: X + cs - 5 - A - zi - 5 });
          const t1 = tenBT(k), t2 = d ? (len ? '+' : '−') + ad : '', w1 = tw_(t1, nc, 'b') + (t2 ? 5 : 0), w2 = t2 ? tw_(t2, nc) : 0, B0 = X + (cs - w1 - w2) / 2;
          tx(t1, B0, Y + ch - 10, nc, '#5d4a48', { f: 'b' });
          if (t2) tx(t2, B0 + w1, Y + ch - 10, nc, len ? '#2d6b4f' : '#a82f1c');
        } else {
          const zi = 16, zV = chuMin(12.5), t2 = d ? (len ? '+' : '−') + ad : '', w2 = t2 ? tw_(t2, nc) : 0;
          ico(G, hinhBT(k), X + 5, Y + (ch - zi) / 2, zi);
          const showLbl = cs >= 132, lbl = showLbl ? tenBT(k) + ' ' : '', txX = X + 5 + zi + 4, valMax = cs - (5 + zi + 4) - (w2 ? w2 + 8 : 6);
          if (showLbl) {
            const wLbl = tw_(lbl, nc, 'b');
            tx(tenBT(k), txX, Y + ch / 2, nc, '#5d4a48', { f: 'b' });
            tx(vs, txX + wLbl, Y + ch / 2, zV, cVal, { max: Math.max(24, valMax - wLbl) });
          } else {
            tx(vs, txX, Y + ch / 2, zV, cVal, { max: Math.max(24, valMax) });
          }
          if (t2) tx(t2, X + cs - 5, Y + ch / 2, nc, len ? '#2d6b4f' : '#a82f1c', { al: 'right' });
        }
        goi(X, Y - 2, cs, ch + 4, tenBT(k) + ' ' + vs, BTG[k][2] + (d ? '. ' + (len ? 'Tăng ' : 'Giảm ') + ad + ' so với ' + honTxt : '. Ngang ' + honTxt), hinhBT(k));
      });
      q += ch * 2 + (cao ? 12 : 8);

      // 2c) Bị động + đủ 4 kỹ năng của dạng đang chọn (chạm từng kỹ năng để đọc mô tả và xem diễn chiêu trên sân khấu trái!)
      if (rong) {
        const hb = veHopVan(Rx, q, Rw, net, zDoc, 0, '#fff6dd', moiNet);
        zone('eb', Rx, q, Rw, Math.min(40, hb), () => { say(net.ten + '. ' + net.van); }, { ten: net.ten, cau: 'Bị động của ' + tenThu(id, f) });
        q += hb + 10;
      }
      const so_ = rong ? 4 : 5, gK = 6, wK = (Rw - gK * (so_ - 1)) / so_, oh = cao ? 62 : 46;
      let Xk = Rx, tro = 0;
      for (let n = 0; n < so_; n++) {
        const i = rong ? n : n - 1, khoa = i >= 0 && KN_MO[i] > lv ? KN_MO[i] : 0;
        if (xem === i) tro = Xk + wK / 2;
        const khacO = i < 0 ? moiNet : (thu && kn[i] !== knOf(id, goc)[i] ? khac : '');
        oDoc(i < 0 ? 'eb' : 'ek' + i, Xk, q, wK, oh, i < 0 ? null : kn[i], el, i < 0 ? net.ten : KN[kn[i]].ten, xem === i, () => {
          const obj = i < 0 ? net : K[i];
          this.evoSk = i;
          if (i >= 0) this.thuChieu(i);
          say(obj.ten + '. ' + obj.van);
        }, { khoa, khac: khacO });
        Xk += wK + gK;
      }
      q += oh + 8;
      const curDoc = xem < 0 ? net : K[xem];
      const hd = veHopVan(Rx, q, Rw, curDoc, zDoc, tro, xem < 0 ? '#fff6dd' : PAPER, xem < 0 ? moiNet : (thu && kn[xem] !== knOf(id, goc)[xem] ? khac : ''));
      q += hd + 4;
      this.evoH = q - y + 2;
    });

    // 3) Thanh hành động Tiến hoá / Đổi nhánh cố định dưới đáy tab 3 (zone id 'ev')
    const g0 = evoCost(id);
    if (sp.mot) {
      if (!co) {
        btn('ev', Rx, by, Rw, botH, S.cd[id] === 1 ? 'Ra gặp nó' : 'Xem câu đố', () => doSheet(id), { k: S.cd[id] === 1 ? 'danh' : 'cau', c: '#5b3f8c', size: 14.5 });
      } else {
        const lon = lv >= EVO_LV;
        rr(Rx, by, Rw, botH, 12, lon ? '#dcebc4' : '#ecdcb8', lon ? '#57a84c' : INK, 2.4);
        const msg = lon ? 'Đã tự lớn từ cấp ' + EVO_LV + ' (+20% chỉ số, +10% Tốc)' : 'Tự lớn ở cấp ' + EVO_LV + ' (hiện cấp ' + lv + ' · không tốn hổ phách)';
        tx(msg, Rx + Rw / 2, by + botH / 2, chuMin(13), lon ? '#23563f' : INK, { al: 'center', max: Rw - 16 });
        zone('ev', Rx, by, Rw, botH, () => toast(msg), { ten: 'Thú câu đố tự lớn', cau: msg, ic: 'i_lon' });
      }
      return;
    }

    // Thú thường có 2 nhánh tiến hoá
    if (!co) {
      btn('ev', Rx, by, Rw, botH, 'So 2 nhánh', () => go(new Nhanh(id, this)), { k: 're', so: '{cap}' + EVO_LV + ' {ho}' + g0, c: '#4d7a8c', size: 14, cau: 'Cần cấp ' + EVO_LV + ' và ' + g0 + ' hổ phách sau khi sở hữu' });
      return;
    }

    const showSo = Rw >= 430, wSo = showSo ? 96 : 0, evX = Rx + (showSo ? wSo + 6 : 0), evW = Rw - (showSo ? wSo + 6 : 0);
    if (showSo) btn('ev_so', Rx, by, wSo, botH, 'So sánh', () => go(new Nhanh(id, this)), { k: 're', chu: 1, c: '#2b6a78', size: 12.8, cau: 'Mở bảng so sánh song song 2 nhánh' });

    if (f === o.evo) {
      if (o.evo === 0) {
        if (o.lv < EVO_LV) {
          btn('ev', evX, by, evW, botH, 'Cần cấp ' + EVO_LV, () => {}, { k: 'lon', so: '{ho}' + g0, c: '#4d7a8c', size: 14, dis: 1, why: 'Cần cấp ' + EVO_LV + ', hiện mới cấp ' + o.lv + ' (tốn ' + g0 + ' hổ phách)' });
        } else {
          btn('ev', evX, by, evW, botH, 'Chọn nhánh tiến hoá', () => go(new Nhanh(id, this)), { k: 're', so: '{ho}' + g0, c: '#c98412', size: 14, cau: 'Chọn Nhánh 1 hoặc Nhánh 2 để tiến hoá' });
        }
      } else {
        rr(evX, by, evW, botH, 12, '#e9d08a', INK, 2.4);
        bh('{tich} Đang ở dạng này', evX + evW / 2, by + botH / 2, chuMin(14), INK, { al: 'center', max: evW - 14, goi: 0 });
        zone('ev', evX, by, evW, botH, () => toast('Đang ở dạng ' + tenThu(id, f) + '. Chọn nhánh còn lại ở trên để đổi nhánh.'), { ten: 'Đang ở dạng này', cau: 'Chọn nhánh còn lại để xem và đổi nhánh', ic: 'i_tich' });
      }
      return;
    }

    if (f === 0 && o.evo > 0) {
      const kia = o.evo === 1 ? 2 : 1;
      btn('ev', evX, by, evW, botH, 'Xem Nhánh ' + kia + ' để đổi', () => { this.evoXem = kia; this.chieu = null; }, { k: 're', c: '#4b6a70', size: 13.5, cau: 'Thú đã tiến hoá; chọn Nhánh ' + kia + ' nếu muốn đổi nhánh' });
      return;
    }

    // f > 0 && f !== o.evo -> tiến hoá thẳng vào nhánh f hoặc đổi sang nhánh f
    const tenDich = tenThu(id, f);
    if (!o.evo) {
      if (o.lv < EVO_LV) {
        btn('ev', evX, by, evW, botH, 'Cần cấp ' + EVO_LV, () => {}, { k: 'lon', so: '{ho}' + g0, c: '#4d7a8c', size: 14, dis: 1, why: 'Cần cấp ' + EVO_LV + ', hiện mới cấp ' + o.lv + ' (và ' + g0 + ' hổ phách)' });
      } else {
        const lbl = evW >= 250 ? 'Tiến hoá · ' + tenDich : 'Tiến hoá';
        btn('ev', evX, by, evW, botH, lbl, () => ask('Thành ' + tenDich + '?', 'Tốn ' + g0 + ' hổ phách, đang có ' + S.ho + '. Sau này đổi sang nhánh kia được, nhưng lại tốn ' + g0 + ' hổ phách nữa.', 'Tiến hoá', () => {
          const c = chupBo(S);
          if (!evolve(S, id, f)) return;
          commit();
          go(new Evo(id, 0, f, moiBo(S, c), this.ve));
        }, { c: '#c98412' }), { k: 'lon', so: '{ho}' + g0, c: '#c98412', size: 14, dis: S.ho < g0, why: 'Cần ' + g0 + ' hổ phách, đang có ' + S.ho + '. Qua ải mới, hạ trùm hoặc úp trùng thì có.' });
      }
    } else {
      const g1 = doiNhGia(S, id), lbl = evW >= 250 ? 'Đổi nhánh · ' + tenDich : 'Đổi nhánh';
      btn('ev', evX, by, evW, botH, lbl, () => ask('Đổi thành ' + tenDich + '?', (g1 ? 'Tốn ' + g1 + ' hổ phách, đang có ' + S.ho + '.' : 'Lần này miễn phí, vì thú này lớn từ trước khi có nhánh.') + ' Cấp và đồ giữ nguyên.', 'Đổi', () => {
        const cu = o.evo;
        if (!doiNhanh(S, id)) return;
        commit();
        go(new Evo(id, cu, f, null, this.ve));
      }, { c: '#c98412' }), { k: 're', so: g1 ? '{ho}' + g1 : 'Miễn phí', c: '#c98412', size: 14, dis: S.ho < g1, why: 'Cần ' + g1 + ' hổ phách, đang có ' + S.ho });
    }
  }
  // thứ tự S.team là chỗ đứng: con mới vào đúng chỗ con cũ
  swap() {
    const cw = 96, ch = Math.round(cw * 1.18), u0 = S.own[this.id], N = [['{do_}{nha}', 'Đồ của con cũ vẫn giữ, muốn dùng thì đeo lại'], ['{xep}', 'Nó đứng vào đúng chỗ của con cũ. Chỗ đứng chưa ảnh hưởng gì tới trận, sau này mới thêm']];
    openModal(sheet(Math.min(W - 18, 620), Math.min(H - 14, 66 + ch + 128), 'Thay đồng đội nào?', (x, y, w) => {
      const Y = y + 62, X0 = x + (w - cw * 4 - 58 - 28) / 2; thuCard(X0, Y, cw, ch, { id: this.id, lv: u0.lv, evo: u0.evo }, { glow: GOLD, dong: 1 }); rr(X0 + cw + 11, Y + ch / 2 - 18, 36, 36, 18, '#2b7a6b', INK, 2.5); veDoi(X0 + cw + 29, Y + ch / 2, 11, '#ffe9a3');
      S.team.forEach((t, i) => { const X = X0 + cw + 58 + i * (cw + 14), u = S.own[t]; thuCard(X, Y, cw, ch, { id: t, lv: u.lv, evo: u.evo }, { dong: 1 });
        rr(X + cw / 2 - 22, Y + ch + 4, 44, 21, 10.5, '#17363f', INK, 2); ico(G, 'i_cho' + i, X + cw / 2 - 10, Y + ch + 4.5, 20);
        const r = soDoi(S, i, this.id), py = Y + ch + 28, zMin = chuMin(12), cD = r.d > 0 ? '#2d6b4f' : r.d < 0 ? '#a82f1c' : '#5d4a48';
        rr(X - 4, py, cw + 8, 86, 9, '#fff6dd', r.d > 0 ? '#57a84c' : r.d < 0 ? '#c94331' : '#c9b07c', 1.8);
        bh('{luc}' + r.lc0 + ' > ' + r.lc1, X + cw / 2, py + 14, zMin, INK, { al: 'center', max: cw + 2, goi: 0 });
        if (r.d !== 0) {
          const td = (r.d > 0 ? '+' : '−') + Math.abs(r.d), wd = tw_(td, zMin);
          veMui(X + cw / 2 - wd / 2 - 5, py + 32, r.d > 0, cD, 3.6);
          tx(td, X + cw / 2 + 4, py + 32, zMin, cD, { al: 'center' });
        } else tx('Lực giữ nguyên', X + cw / 2, py + 32, zMin, '#5d4a48', { al: 'center', f: 'b', max: cw + 2 });
        if (r.them.length || r.mat.length) {
          let qy = py + 52;
          if (r.them.length) { tx('+' + r.them.map(d => d.ten).join(', '), X + cw / 2, qy, zMin, '#2d6b4f', { al: 'center', max: cw + 2 }); qy += 18; }
          if (r.mat.length) tx('−' + r.mat.map(d => d.ten).join(', '), X + cw / 2, qy, zMin, '#a82f1c', { al: 'center', max: cw + 2 });
        } else tx('Duyên giữ nguyên', X + cw / 2, py + 56, zMin, '#5d4a48', { al: 'center', f: 'b', max: cw + 2 }); zone('sw' + i, X - 5, Y - 6, cw + 10, ch + 124, () => { S.team[i] = this.id; commit(); closeModal(); toast(tenThu(this.id, S.own[this.id].evo) + ' vào đội, đứng ' + lc(CHO_TEN[i])); }, { ten: 'Thay ' + tenThu(t, u.evo), cau: CHO_TEN[i] }); });
      dayNhan(X0 + 1, Y + ch + 10, cw + 46, N, 12.5);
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
    this.chieu = null; this.lastK = -1; this.song3 = 0; this.xoayDuoc = 0; this.tapT = 0; this.tapTimer = 0;
  }
  thuChieu(idx = null) {
    if (xemDung3D()) {
      this.chieu = null;
      Xem3D.chieu(this, this.id, this.f, this.lv, idx);
      this.lastK = Xem3D.cuoi();
      return;
    }
    this.chieu = chieuMoi(this.id, this.f, idx, this.lastK); if (this.chieu) this.lastK = this.chieu.i;
  }
  chamSan() {
    if (typeof Xem3D === 'undefined' || !Xem3D.laCham()) return;
    if (now - this.tapT < 300) { clearTimeout(this.tapTimer); this.tapT = 0; Xem3D.gocDau(); return; }
    this.tapT = now;
    if (Xem3D.daChinh()) { clearTimeout(this.tapTimer); this.tapTimer = setTimeout(() => { if (scr === this) this.thuChieu(); }, 240); }
    else this.thuChieu();
  }
  huy() { clearTimeout(this.tapTimer); this.song3 = 0; this.xoayDuoc = 0; if (typeof Xem3D !== 'undefined') Xem3D.tha(this); Thu3D.tha(this); }
  draw(dt) {
    this.t += dt; if (!calm()) nudge(80);
    const id = this.id, sp = SPECIES[id], E = EL[sp.el], o = S.own[id], co = !!o, f = sp.mot ? 0 : this.f, lv = co ? o.lv : this.lv;
    if (this.chieu && this.chieu.f !== f) this.chieu = null;
    const bacD = bacThe(id, f, lv), pf = petFxOf(id, f), [c0, c1, c2, c3] = pf.c, tt = now * .001;
    const dockH = H < 330 ? 60 : 70, dockY = H - dockH - 8, stTop = 50, stH = dockY - stTop - 4;
    const cx0 = W / 2, cy = stTop + stH * .51, as = Math.min(W * .56, stH * .94, 420);

    // sân khấu 3D thật (dùng đúng SAN như trong trận) hoặc ảnh 2D khi người chơi chọn 2D / máy không mở được 3D
    this.song3 = xemDung3D() ? Xem3D.ve(this, id, f, lv, dt, W, H, 0, stTop, H - dockY + 4) : 0;
    this.xoayDuoc = this.song3 ? 1 : 0;
    if (this.song3) {
      this.chieu = null;
      if (chopS) veChop(dt, 0, 0, W, H);
      zone('san', 0, stTop, W, Math.max(44, stH), () => this.chamSan(), { snd: 0, drag: k => { if (k === 'end' && Xem3D.laCham()) this.chamSan(); } });
      if (Xem3D.daChinh()) Xem3D.nutGoc(W - 44, stTop + 6, 32);
    } else {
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

      const dong = chieuDong(this.chieu, as), ve2d = !!XEM_2D, co3 = !ve2d && Thu3D.o();
      G.save();
      if (dong) {
        G.translate(cx0 + dong.dx, cy + dong.dy);
        G.rotate(dong.rot || 0);
        G.scale((dong.sc || 1) * (dong.sx || 1), (dong.sc || 1) * (dong.sy || 1));
        drawArt(G, id, f, -as / 2, -as * .5, as, { ve2d, px: Math.min(as * RS(), co3 ? 420 : 1e4), bac: bacD, rim: bacD ? c3 : null });
      } else drawArt(G, id, f, cx0 - as / 2, cy - as * .5, as, { ve2d, px: Math.min(as * RS(), co3 ? 420 : 1e4), bac: bacD, rim: bacD ? c3 : null });
      G.restore();
      zone('xemthu', 12, stTop, W - 24, Math.max(44, stH), () => this.thuChieu(), { snd: 0, ten: 'Thả chiêu ngẫu nhiên', cau: 'Chạm vào thú để xem nó thả kỹ năng ngẫu nhiên' });
      if (bacD && !calm()) {
        for (let i = 0; i < (bacD >= 2 ? 9 : 6); i++) {
          const nh = Math.max(0, Math.sin(tt * (2 + (i % 3) * .5) + pf.ph + i * 1.3));
          if (nh > .2) { const g0 = i * 1.05 + pf.ph + tt * .14; sao4(cx0 + Math.cos(g0) * as * .64, cy + Math.sin(g0) * as * .42, 7 + nh * 6, i % 2 ? c3 : c1, nh * .9, tt + i); }
        }
      }
      if (this.chieu) this.chieu = veChieu(this.chieu, dt * (typeof tocNay === 'function' ? tocNay()[0] : 1), cx0, cy, as, 10, W - 20, stTop, stH);
    }

    // thanh trên: lùi, chuyển sang chi tiết, đổi dạng lúc nhỏ / 2 nhánh tiến hoá, Quê & Hệ (chạm Hệ mở Bảng khắc hệ)
    ibtn('bk', 10, 9, 32, 'la-chay', () => go(this.ve ? this.ve() : new Detail(id, null, { f, lv })));
    nutHinh('thunho', 50, 9, 32, 'thu', () => { const v = this.ve && this.ve(); if (v && v.name === 'detail' && v.id === id) { v.f = sp.mot ? null : (co && f === o.evo ? null : f); v.an = 0; v.anK = 0; go(v); } else go(new Detail(id, this.ve, { f, lv })); }, { c: '#2b6a78', ten: 'Xem bảng chi tiết', cau: 'Quay lại trang chi tiết đủ chỉ số, đồ và kỹ năng' });
    const a = QUE[id], A0 = AREAS[a], ex = W - 44, ex2 = sp.el2 ? ex - 40 : ex, qx = ex2 - 40;
    rr(ex, 8, 34, 34, 17, E.d, INK, 2.5); ico(G, sp.el, ex + 5, 13, 24);
    zone('he', ex - 3, 3, 40, 44, () => bangHeSheet(sp.el, sp.el2), { ten: 'Hệ ' + E.ten + (sp.el2 ? ' / ' + EL[sp.el2].ten : ''), cau: E.vi + '. Chạm xem khắc, bị khắc, kháng, vô hiệu (12 hệ)', ic: sp.el });
    if (sp.el2) { const E2 = EL[sp.el2]; rr(ex2, 8, 34, 34, 17, E2.d, INK, 2.5); ico(G, sp.el2, ex2 + 5, 13, 24); zone('he2', ex2 - 3, 3, 40, 44, () => bangHeSheet(sp.el2, sp.el), { ten: 'Hệ ' + E2.ten, cau: E2.vi + '. Chạm xem khắc, bị khắc, kháng, vô hiệu (12 hệ)', ic: sp.el2 }); }
    rr(qx, 8, 34, 34, 17, '#f6e7c4', INK, 2.5); ico(G, A0.ic, qx + 4, 12, 26);
    zone('que', qx - 3, 3, 40, 44, () => toast('Quê ' + A0.ten + ' · Sưu tập góp ' + suuCua(id).ten), { ten: 'Quê ' + A0.ten, cau: 'Thú sinh ra tại ' + A0.ten + '. Sưu tập góp ' + suuCua(id).ten, ic: A0.ic });
    {
      const vt = vaiTroOf(id, f), vaiS = sp.vai ? (sp.mot ? sp.vai[0] : sp.vai[f ? f - 1 : 0]) : '';
      vaiPill('xvaitro', 12, stTop + 6, vt, { h: 26, size: 12.6, max: W - 70 });
      if (vaiS) {
        const zv = chuMin(12), vw = Math.min(W - 70, tw_(vaiS, zv, 'b') + 16);
        rr(12, stTop + 36, vw, zv + 8, (zv + 8) / 2, 'rgba(18,38,44,.78)', 'rgba(248,236,210,.32)', 1.4);
        tx(vaiS, 20, stTop + 36 + (zv + 8) / 2, zv, '#f6ebd2', { f: 'b', max: vw - 16 });
      }
    }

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

    nutCheDoXem(10, dockY - 6, this);
    nutTocXem(W - 10, dockY - 6, this);
    panel(10, dockY, W - 20, dockH, { r: 14, fill: 'rgba(18,44,54,.92)', bd: GOLD });
    const kn = knOf(id, f), sz = Math.min(50, dockH - 12), kg = 6, randW = clamp(W * .16, 104, 138);
    const randX = W - 18 - randW, sk0X = randX - 10 - 4 * sz - 3 * kg, skY = dockY + (dockH - sz) / 2;
    kn.forEach((k, i) => {
      const X = sk0X + i * (sz + kg), on = this.chieu && this.chieu.i === i || this.song3 && Xem3D.dangDien() && Xem3D.cuoi() === i;
      if (on) rr(X - 3, skY - 3, sz + 6, sz + 6, sz * .24, null, GOLD, 3.5);
      oKN(X, skY, sz, k, sp.el, { sel: on });
      zone('xsk' + i, X - 2, skY - 4, sz + 4, sz + 8, () => this.thuChieu(i), { snd: 0, ten: KN[k].ten, cau: 'Chạm xem thú thả kỹ năng ' + KN[k].ten });
    });
    btn('ngauchieu', randX, skY, randW, sz, 'Thả chiêu', () => this.thuChieu(), { k: 'danh', chu: 1, size: 14.5, c: '#c98412' });
    const infoW = Math.max(80, sk0X - 28), dangTen = sp.mot ? 'Thú câu đố' : ['Lúc nhỏ', 'Nhánh 1', 'Nhánh 2'][f];
    const vai = f && sp.vai ? sp.vai[f - 1] : sp.vai ? sp.vai[0] : '';
    tx(tenThu(id, f), 22, dockY + dockH * .34, 20, '#fffdf4', { f: 'd', max: infoW });
    { const nc = nhanCap(22, dockY + dockH * .72 - 9.5, lv, 11, { goi: 0 }) + 6; tx(dangTen + (vai ? ' · ' + vai : ''), 22 + nc, dockY + dockH * .72, chuMin(12.2), '#ffe9a3', { f: 'b', max: infoW - nc }); }
  }
}

// ===== Hai nhánh tiến hoá =====
class Nhanh {
  // tr: trang của con này để quay lại đúng chỗ đang xem. Con chưa có thì chỉ so hai nhánh, không có nút chọn
  constructor(id, tr) { this.name = 'nhanh'; this.id = id; this.t = 0; this.tr = tr || null; }
  draw(dt) {
    this.t += dt; if (!calm()) nudge(80); const id = this.id, that = S.own[id], sp = SPECIES[id], o = that || { lv: this.tr && this.tr.lv || capThu(), evo: 0 }, gs = that ? gearOf(S, id) : [], lv = Math.max(o.lv, EVO_LV), them = that ? sucCua(nhuCo(id, lv, o.evo || 1), id).them : null, suu = that ? suuTong(S) : null, st = [1, 2].map(n => statsOf(id, lv, n, gs, them, suu)); drawScene(G, 'nom', 0, 0, W, H); G.fillStyle = 'rgba(12,47,58,.8)'; G.fillRect(0, 0, W, H); const tt = tenThu(id, 0), rx = thanh(tt, () => go(this.tr || new Detail(id)), ['ho']);
    nhanCap(48 + tw_(tt, 18, 'd') + 12, 9, lv, 14); canNho(rx - 48, 20, 15); zone('diem', rx - 94, 0, 90, 44, () => diemSheet(id, [1, 2], !!that), { ten: 'Tổng điểm chỉ số ' + DIEM_ST, cau: 'Hai nhánh bằng nhau, chỉ khác cách chia. Chạm để xem', ic: 'i_can' });
    // mỗi nhánh một cột: bên trái là thẻ và chỉ số (xanh là hơn nhánh kia, đỏ là kém), bên phải là nhãn vai trò + lối đánh, hai ô chọn và khung đọc. Hai cột cùng mở một thứ (xem: 3 chiêu cuối, -1 bị động) nên đọc đoạn nào là so được ngay với đoạn bên kia
    const cong = KN[sp.bo[0]].k === 'c', cw = (W - 30) / 2, y0 = 46, h = H - y0 - 8, by = y0 + h - 52, rong = H > 480, tz = rong ? 52 : W < 860 ? 42 : 46, S2 = [['mau', 'hp'], cong ? ['cong', 'atk'] : ['phep', 'mag'], ['giap', 'def'], ['khang', 'res'], ['toc', 'spd']];
    const a = rong ? 138 : clamp((by - y0 - 122) / 1.24, 80, W < 860 ? 90 : 108), ys = y0 + 11 + a * 1.24 + 9, dg = Math.min(36, (by - 8 - ys) / 5), f = clamp(dg * .7, chuMin(12.5), 19), wc = f * 1.34 + 6 + tw_('9999', f) + 5 + tw_('+99%', chuMin(f * .84)), cl = Math.max(a, wc), x2 = 12 + cl + 13, wd = cw - x2 - 12, wv = wd - tz * 2 - 18, yt = y0 + 10;
    const zv = [14.5, 13.5, 13, 12.2].map(chuMin).find(z => sp.vai.every(t => tenDoc(t, wv, z).every(l => tw_(l, z) <= wv))) || chuMin(12);
    const vMaxL = Math.max(...sp.vai.map(t => tenDoc(t, wv, zv).length)), headH = Math.max(tz, 24 + vMaxL * zv * 1.22), yd = yt + headH + 8, hd = by - 7 - yd;
    if (this.xem == null) this.xem = 3; const ut = [1, 2].map(n => ({ atk: st[n - 1].atk, mag: st[n - 1].mag, nt: netK(id, n) })), DOC = [1, 2].map((n, k) => { const o = this.xem < 0 ? docNet(id, n) : docKN(ultOf(id, n), sp.el, 3, ut[k]); if (rong && this.xem > 0) o.y = bhKN(ultOf(id, n)).map(t => [t]); return o; }), xg = DOC.some(o => tw_(o.ten, rong ? 15.5 : 12.5, 'd') + 8 + nhanW(o.nhan) > wd - LE_VAN * 2), size = coVan(DOC.map(o => Object.assign(o, { xg })).map(o => [o, wd - LE_VAN * 2, hd - dauDoc(o, wd - LE_VAN * 2) - 8])); // hệ thì thẻ đã có rồi; một bên phải xuống hàng nhãn thì cả hai cùng xuống cho thẳng
    [1, 2].forEach((n, k) => {
      const x = 10 + k * (cw + 10), on = o.evo === n, X2 = x + x2, xt = x + 12 + (cl - a) / 2; panel(x, y0, cw, h, { fill: on ? '#fff6dd' : PAPER }); if (on) rr(x, y0, cw, h, 14, null, GOLD, 5); thuCard(xt, y0 + 11, a, a * 1.24, { id, evo: n, lv }, { dong: 1, lc: lucChien({ id, lv, evo: n, gears: gs }, them, suu) }); zone('nx' + n, xt, y0 + 12, a, a * 1.24, () => go(new XemThu(id, () => this, { f: n, lv })), { ten: 'Xem trước ' + tenThu(id, n), cau: 'Chạm mở khung xem lớn, ngắm tiến hoá và xem thả chiêu' });
      S2.forEach(([ic, key], i) => { const v = st[k][key], v2 = st[1 - k][key], d = Math.round((v / v2 - 1) * 100), co = Math.abs(v / v2 - 1) > .02, X = x + 12 + (cl - wc) / 2, Y = ys + dg * (i + .5), m = co ? d > 0 ? '#2d6b4f' : '#b0331f' : '#5d4a48', z = f * 1.34; ico(G, hinhBT(ic), X, Y - z / 2, z); tx(v, X + z + 6, Y, f, co ? m : INK); if (co) tx((d > 0 ? '+' : '−') + Math.abs(d) + '%', X + wc, Y, chuMin(f * .84), m, { al: 'right' }); goi(X - 4, Y - dg / 2, wc + 8, dg, tenBT(ic) + ' ' + v, co ? (d > 0 ? 'Hơn' : 'Kém') + ' nhánh kia ' + Math.abs(d) + '%' : 'Ngang nhánh kia', hinhBT(ic)); });
      vaiPill('nvt' + n, X2, yt, vaiTroOf(id, n), { h: 22, size: 12, max: wv });
      const V2 = tenDoc(sp.vai[k], wv, zv); V2.forEach((l, i) => tx(l, X2 + 2, yt + 25 + zv * .55 + i * zv * 1.18, zv, '#2d6b4f', { max: wv }));
      const xo = j => X2 + wd - tz * (2 - j) - 8 * (1 - j); [[-1, 'nb', null], [3, 'nu', ultOf(id, n)]].forEach(([i, z, q], j) => oDoc(z + n, xo(j), yt, tz, tz, q, sp.el, i < 0 ? 'Bị động' : 'Chiêu cuối', this.xem === i, () => { this.xem = i; }));
      khungDoc('dn' + n, this['s' + n] || (this['s' + n] = { y: 0 }), X2, yd, wd, hd, Object.assign(DOC[k], { size, key: this.xem, nen: '#fffaf0', tro: xo(this.xem < 0 ? 0 : 1) + tz / 2 }));
      const g0 = evoCost(id), g1 = that ? doiNhGia(S, id) : 0, ten = tenThu(id, n), X = x + 12, w = cw - 24, bang = (nen, s, z, cau) => { rr(X, by, w, 44, 13, nen, INK, 2.5); bh(s, x + cw / 2, by + 22, z, INK, { al: 'center' }); goi(X, by - 2, w, 48, cau); };
      if (!that) bang('#ecdcb8', '{khoa}  {cap}' + EVO_LV + '  {ho}' + g0, 17, 'Chưa có, lớn ở cấp ' + EVO_LV + ' với ' + g0 + ' hổ phách');
      else if (on) bang('#e9d08a', '{tich}', 22, 'Đang theo nhánh này');
      else if (!o.evo) btn('nh' + n, X, by, w, 46, 'Chọn ' + ten, () => ask('Thành ' + ten + '?', 'Tốn ' + g0 + ' hổ phách, đang có ' + S.ho + '. Sau này đổi sang nhánh kia được, nhưng lại tốn ' + g0 + ' hổ phách nữa.', 'Tiến hoá', () => { const c = chupBo(S); if (!evolve(S, id, n)) return; commit(); go(new Evo(id, 0, n, moiBo(S, c), this.tr && this.tr.ve)); }, { c: '#c98412' }), { k: 'lon', so: (o.lv < EVO_LV ? '{cap}' + EVO_LV + '  ' : '') + '{ho}' + g0, c: '#c98412', size: 16, f: 'd', dis: !canEvo(S, id), why: o.lv < EVO_LV ? 'Cần cấp ' + EVO_LV + ', giờ mới cấp ' + o.lv : 'Cần ' + g0 + ' hổ phách, đang có ' + S.ho + '. Qua ải mới, hạ trùm hoặc úp trùng thì có.' });
      else btn('nh' + n, X, by, w, 46, 'Đổi sang ' + ten, () => ask('Đổi thành ' + ten + '?', (g1 ? 'Tốn ' + g1 + ' hổ phách, đang có ' + S.ho + '.' : 'Lần này miễn phí, vì thú này lớn từ trước khi có nhánh.') + ' Cấp và đồ giữ nguyên.', 'Đổi', () => { const cu = o.evo; if (!doiNhanh(S, id)) return; commit(); go(new Evo(id, cu, n, null, this.tr && this.tr.ve)); }, { c: '#c98412' }), { k: 're', so: '{ho}' + g1, cau: g1 ? 'Tốn ' + g1 + ' hổ phách' : 'Lần này miễn phí', c: '#c98412', size: 16, f: 'd', dis: S.ho < g1, why: 'Cần ' + g1 + ' hổ phách, đang có ' + S.ho });
    });
  }
}

// ===== Tiến hoá =====
// một thứ mới được cộng nhờ con này lớn lên (từ moiBo): hình, tên, được gì, bậc mấy, mặt hai con của duyên. s: câu đủ
const boMoi = l => { const D = DUYEN[l.k], v = so(D.h[l.b - 1]); return { ic: 'duyen', ten: D.ten, dong: bhHK[D.k](v), b: l.b, n: D.h.length, c: D.c, s: l.s }; };
class Evo {
  constructor(id, tu, den, len, ve) { TG.can('tron'); this.name = 'evo'; this.ve = ve || null; this.len = len || []; this.id = id; this.tu = tu; this.den = den; this.t = 0; this.p = 0; this.am = 0; this.fl = 0; this.done = 0; this.cx = W / 2; const o0 = S.own[id], gs0 = gearOf(S, id), suu0 = suuTong(S), thTu = sucCua(nhuCo(id, o0.lv, tu), id).them, thDen = sucCua(S, id).them; this.lc0 = lucChien({ id, lv: o0.lv, evo: tu, gears: gs0 }, thTu, suu0); this.lc1 = lucChien({ id, lv: o0.lv, evo: den, gears: gs0 }, thDen, suu0); this.lcP = lucChienPhan({ id, lv: o0.lv, evo: den, gears: gs0 }, thDen, suu0); this.lcV = this.lc0; this.cy = H * .53; this.m3 = 0; this.vao = 0; this.roi = 0; this.bo = 0; this.daNoi = 0; this._boP = new Promise(r => { this._boR = r; }); this.run(); }
  song() { return !this.roi && (!this.vao || scr === this); }
  ngung() { return this.bo || !this.song(); }
  cho(p) { return Promise.race([p, this._boP]); }
  xongEvo() { if (this.daNoi) return; this.daNoi = 1; this.done = 1; if (calm() || this.bo) this.lcV = this.lc1; else tw(700, k => { if (this.song()) this.lcV = Math.round(this.lc0 + (this.lc1 - this.lc0) * k); }, 'out'); say(tenThu(this.id, this.tu) + ' thành ' + tenThu(this.id, this.den)); }
  boQua() { if (this.bo || this.done >= 1) return; this.bo = 1; if (this._boR) this._boR(); this.m3 = 0; Thu3D.tha(this); this.p = 1; this.am = 0; this.crack = 0; this.fl = 0; this.xongEvo(); nudge(200); }
  dong3() { if (this.p) return null; const k = this.am || 0, cr = this.crack || 0, E = EL[SPECIES[this.id].el]; return { dx: k > .02 ? Math.sin(this.t * .055) * (3 + cr * 2.2) * k : 0, yaw: k > .02 ? Math.sin(this.t * .009) * 16 * k : 0, sc: 1 + (cr ? Math.sin(this.t * .025) * .04 * cr : 0) + k * .06, p3: { mau: E.c, mk: clamp(k * .78, 0, .82), loe: clamp(k * k * .32 + cr * .22, 0, .95) } }; }
  async run() {
    const id = this.id, kTu = id + (this.tu || ''), kDen = id + (this.den || ''), co3 = !calm() && Tran3D.duoc() && Thu3D.hong <= 1 && Tran3D.TEP.ma && Tran3D.TEP['thu/' + kTu] && Tran3D.TEP['thu/' + kDen];
    if (!co3) return this.run2D();
    const tai = Promise.all([Tran3D.tep('ma'), Tran3D.tep('thu/' + kTu), Tran3D.tep('thu/' + kDen)]).then(() => 1, () => 0);
    let cv = 0; while (scr !== this && cv < 1200) { if (this.bo || this.roi || (trans && trans.next !== this && scr !== this)) { Thu3D.tha(this); return; } await this.cho(wait(25)); cv += 25; }
    if (this.ngung()) { Thu3D.tha(this); return; }
    const t0 = now; let ok = await this.cho(Promise.race([tai, wait(900).then(() => 0)]));
    if (this.ngung()) { Thu3D.tha(this); return; }
    if (ok) { Thu3D.goi(this, id, this.tu); while (!(Thu3D.S && Thu3D.S.chu === this && Thu3D.S.k === kTu && Thu3D.S.o)) { if (this.ngung()) { Thu3D.tha(this); return; } if (now - t0 >= 900 || (Thu3D.S && Thu3D.S.hong)) { ok = 0; break; } await this.cho(wait(25)); } }
    if (this.ngung()) { Thu3D.tha(this); return; }
    if (!ok) { Thu3D.tha(this); return this.run2D(); }
    this.m3 = 1; const el = SPECIES[id].el, cols = EC[el] || [EL[el].c, '#fff'];
    try {
      sfx('tienhoa', { nhanh: 1.15, uu: 1 });
      await this.cho(tw(1650, k => { if (this.ngung()) return; this.am = k; if (Math.random() < .22) { const a = Math.random() * 6.283, r = 90 + (1 - k) * 55; burst(this.cx + Math.cos(a) * r, this.cy + Math.sin(a) * r * .72, 2, { c: cols, v: 90 + k * 70, g: -60, s: 5, life: 520 }); } }, 'io'));
      if (this.ngung()) return; await this.cho(wait(120)); if (this.ngung()) return;
      for (let i = 1; i <= 3; i++) { this.crack = i; shk = 4 + i * 2; sfx('nut', { nhanh: .9 + i * .08, v: .7 + i * .14, uu: 1 }); burst(this.cx, this.cy, 12 + i * 5, { c: [...cols, '#fff'], v: 170 + i * 45 }); ring(this.cx, this.cy, EL[el].l || EL[el].c, 175 - i * 24, 12); await this.cho(wait(310)); if (this.ngung()) return; }
      sfx('xonghoa', { uu: 1 }); TG.keu(id, { tre: .22, uu: 1 }); this.fl = 1; this.p = 1; this.am = 0; this.crack = 0;
      const sMoi = Thu3D.goi(this, id, this.den); burst(this.cx, this.cy, 60, { c: ['#f2992b', '#fde2a0', '#fff', EL[el].c], v: 380, k: 'card', s: 11, life: 1300 }); ring(this.cx, this.cy, '#fff', 220, 24);
      const pFl = this.cho(tw(460, k => { if (!this.ngung()) this.fl = 1 - k; }));
      if (sMoi && sMoi.o && sMoi.o.c) { const c = sMoi.o.c; c.loe(.9, 380); await this.cho(c.nhun(.8, 100)); if (this.ngung()) return; await this.cho(c.nhay(.32, 340)); if (this.ngung()) return; await this.cho(c.dong({ goc: { s: [.92, 1.13, .92] }, dau: { r: [-12, 0, 0] }, tayT: { r: [0, 0, 24] }, tayP: { r: [0, 0, -24] }, duoi: { r: [15, 0, 0] } }, 220, 'back')); if (this.ngung()) return; await this.cho(wait(280)); if (this.ngung()) return; await this.cho(c.ve(240, 'io')); if (this.ngung()) return; }
      await pFl; if (this.ngung()) return; this.m3 = 0; Thu3D.tha(this);
      await this.cho(tw(400, k => { if (!this.ngung()) this.done = k; }, 'io')); if (this.ngung()) return; this.xongEvo();
    } finally { if (!this.song() || this.bo || !this.m3) Thu3D.tha(this); }
  }
  async run2D() { sfx('tienhoa', { nhanh: 1.15, uu: 1 }); await this.cho(wait(500)); if (this.ngung()) return; await this.cho(tw(1500, k => { if (!this.ngung()) this.am = k; }, 'io')); if (this.ngung()) return; await this.cho(wait(150)); if (this.ngung()) return; for (let i = 1; i <= 3; i++) { this.crack = i; shk = calm() ? 0 : 6 + i * 2; sfx('nut', { nhanh: .9 + i * .08, v: .7 + i * .14, uu: 1 }); burst(this.cx, this.cy, 10 + i * 5, { c: ['#f2992b', '#fde2a0', '#c5641a'], v: 180 + i * 50 }); await this.cho(wait(330)); if (this.ngung()) return; } sfx('xonghoa', { uu: 1 }); TG.keu(this.id, { tre: .95, uu: 1 }); this.fl = 1; this.p = 1; this.am = 0; this.crack = 0; burst(this.cx, this.cy, 60, { c: ['#f2992b', '#fde2a0', '#fff', EL[SPECIES[this.id].el].c], v: 380, k: 'card', s: 11, life: 1300 }); ring(this.cx, this.cy, '#fff', 220, 24); await this.cho(tw(500, k => { if (!this.ngung()) this.fl = 1 - k; })); if (this.ngung()) return; await this.cho(tw(400, k => { if (!this.ngung()) this.done = k; }, 'io')); if (this.ngung()) return; this.xongEvo(); }
  draw(dt) {
    this.vao = 1; this.t += dt; const id = this.id, E = EL[SPECIES[id].el], o = S.own[id], d = this.done; G.fillStyle = shade(E.d.length === 7 ? E.d : '#333333', -.35); G.fillRect(0, 0, W, H); const Lh = this.len.slice(0, 2).map(boMoi), hl = Lh.length * 52; this.cy = H * .53 - hl * .47 * d; this.cx = W / 2 - W * .22 * d; const X0 = this.cx; G.save(); if (shk > .2) { G.translate((Math.random() - .5) * shk, (Math.random() - .5) * shk); shk *= .88; }
    G.fillStyle = E.c; G.globalAlpha = .28 + d * .25; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + this.t * (calm() ? 0 : .00016), b = a + Math.PI / 16; G.beginPath(); G.moveTo(X0, this.cy); G.lineTo(X0 + Math.cos(a) * 1400, this.cy + Math.sin(a) * 1400); G.lineTo(X0 + Math.cos(b) * 1400, this.cy + Math.sin(b) * 1400); G.fill(); } G.globalAlpha = 1;
    const c0 = Math.min(H * .74, 380), ch = c0 + (Math.min(c0, H - 56 - hl) - c0) * d, cw = ch / 1.24, x = X0 - cw / 2, y = this.cy - ch / 2, j = this.am > .05 && this.am < 1 && !calm() ? Math.sin(this.t * .05) * 3 * this.am : 0; let ve3 = 0; if (this.m3) { nudge(120); const as = ch * .92, Lm = Math.min(W, Math.ceil(as * 2)), x0 = clamp(Math.round(X0 - Lm / 2), 0, Math.max(0, W - Lm)); if (this.am > 0 && !this.p) { const rA = as * (.58 + this.am * .22), rg = G.createRadialGradient(X0, this.cy, as * .08, X0, this.cy, rA); rg.addColorStop(0, E.l || E.c); rg.addColorStop(.55, E.c); rg.addColorStop(1, 'rgba(0,0,0,0)'); G.save(); G.globalAlpha = .25 + this.am * .55; G.fillStyle = rg; G.beginPath(); G.arc(X0, this.cy, rA, 0, 7); G.fill(); G.restore(); } ve3 = Thu3D.song(this, id, this.p ? this.den : this.tu, dt, Lm, H, X0 - x0, this.cy + as * .04, as, x0, this.dong3()); } if (!ve3) thuCard(x + j, y, cw, ch, { id, lv: o.lv, evo: this.p ? this.den : this.tu }, { glow: this.p ? GOLD : null, dong: 1, px: c0 / 1.24 * 1.12 * RS() }); if (!this.p) Thu3D.hinh(id, this.den, c0 / 1.24 * 1.12 * RS(), null, 1);
    if (this.am && !ve3) { G.save(); G.beginPath(); G.roundRect(x + j - 4, y - 4, cw + 8, ch + 8, 18); G.clip(); const t = y + ch + 8 - (ch + 20) * this.am; G.fillStyle = 'rgba(242,153,43,.86)'; G.beginPath(); G.moveTo(x - 20, y + ch + 20); G.lineTo(x - 20, t); for (let i = 0; i <= 12; i++) G.lineTo(x - 10 + (cw + 20) * i / 12, t + Math.sin(i * 1.3 + this.t * .006) * 6 * (this.am < 1 ? 1 : 0)); G.lineTo(x + cw + 20, y + ch + 20); G.fill(); G.fillStyle = 'rgba(253,226,160,.5)'; G.beginPath(); G.ellipse(x + cw * .25, y + ch * .3, cw * .06, ch * .2 * this.am, .15, 0, 7); G.fill(); if (this.crack) { G.strokeStyle = '#fff7df'; G.lineWidth = 5; const cr = ['M.5 .5L.38 .36L.44 .2L.3 0', 'M.5 .5L.66 .44L.72 .28L1 .22M.5 .5L.4 .66L.18 .7L0 .86', 'M.5 .5L.6 .68L.56 .84L.7 1M.5 .5L.24 .46L0 .4']; G.beginPath(); for (let i = 0; i < this.crack; i++) cr[i].replace(/([ML])([\d.]+) ([\d.]+)/g, (_, c, a, b) => G[c === 'M' ? 'moveTo' : 'lineTo'](x + cw * a, y + ch * b)); G.stroke(); } G.restore(); }
    G.restore(); if (this.fl > 0) { G.fillStyle = `rgba(255,250,235,${this.fl})`; G.fillRect(0, 0, W, H); }
    if (d) { G.globalAlpha = d; const X = W * .5 + 6, w = W - X - 16, u = ultOf(id, this.den), th = sucCua(S, id).them, suu = suuTong(S), a = statsOf(id, o.lv, this.tu, gearOf(S, id), th, suu), b = statsOf(id, o.lv, this.den, gearOf(S, id), th, suu), u2 = { atk: b.atk, mag: b.mag, nt: netK(id, this.den) }, D2 = [docNet(id, this.den), docKN(u, SPECIES[id].el, 3, u2)], tz = 48, w1 = w - LE_VAN * 2, ht = H - 12 - tz - 10 - 62 - 62, size = coVan(D2.map(o => [o, w1, ht - dauDoc(o, w1) - 8])), hd = Math.min(ht, Math.max(...D2.map(o => dauDoc(o, w1) + khucVan(o.van, w1, size, o.co).length * size * GIAN + 12))); let q = Math.max(10, (H - hd - tz - 10 - 62 - 56) / 2);
      // tên mới, hai ô chọn bị động hay chiêu cuối, khung đọc, sáu chỉ số kèm phần hơn, rồi nút
      if (this.xem == null) { this.xem = 1; this.xs = { y: 0 }; } const xo = i => X + w - tz * (2 - i) - 8 * (1 - i); tx(tenThu(id, this.den), X, q + tz / 2, 29, PAPER, { f: 'd', out: INK, max: w - tz * 2 - 22 }); [['kb', null, 'Bị động'], ['ku', u, 'Chiêu cuối']].forEach(([z, k, t], i) => oDoc(z, xo(i), q, tz, tz, k, SPECIES[id].el, t, this.xem === i, () => { this.xem = i; })); q += tz + 10; khungDoc('doc', this.xs, X, q, w, hd, Object.assign(D2[this.xem], { size, key: this.xem, tro: xo(this.xem) + tz / 2 })); q += hd + 10;
      [['mau', 'hp'], ['cong', 'atk'], ['phep', 'mag'], ['toc', 'spd'], ['giap', 'def'], ['khang', 'res']].forEach(([k, n], i) => { const p = a[n], v = b[n], c3 = w / 3, A = X + (i % 3) * c3, B = q + (i / 3 | 0) * 26 + 12, wv = tw_(v, 16.5); ico(G, hinhBT(k), A, B - 11, 22); tx(v, A + 28, B, 16.5, '#fff'); if (v !== p) tx((v > p ? '+' : '−') + Math.abs(v - p), A + 34 + wv, B, 13.5, v > p ? '#c9f0a8' : '#ffb39c'); goi(A - 2, B - 13, c3, 26, tenBT(k) + ' ' + v, v === p ? 'Như cũ' : 'Trước là ' + p, hinhBT(k)); }); const byE = Math.min(H - 58, q + 58), bwE = w >= 250 ? Math.min(180, w - 134) : Math.min(w, 160);
      btn('k', X, byE, bwE, 48, 'Đẹp!', () => { this.roi = 1; Thu3D.tha(this); go(new Detail(id, this.ve)); }, { k: 'tich', c: '#2b7a6b', size: 18, f: 'd' });
      { const lxE = X + bwE + 8, lwE = w - bwE - 8, dE = this.lc1 - this.lc0; if (lwE >= 88) { rr(lxE, byE, lwE, 48, 12, 'rgba(18,38,44,.9)', GOLD, 2.4); bh('{luc}' + this.lcV, lxE + lwE / 2, byE + (dE ? 17 : 24), 16.5, '#ffe9a3', { al: 'center', max: lwE - 10, goi: 0 }); if (dE) tx((dE > 0 ? '+' : '−') + Math.abs(dE), lxE + lwE / 2, byE + 36, chuMin(13.5), dE > 0 ? '#8cf08c' : '#ff9a8a', { al: 'center' }); zone('evlc', lxE - 2, byE - 2, lwE + 4, 52, () => lucSheet('Lực chiến: ' + tenThu(id, this.den), this.lcP), { ten: 'Lực chiến ' + this.lc1, cau: dE > 0 ? 'Vừa tăng thêm ' + dE + '. Chạm để xem chi tiết' : 'Chạm để xem chi tiết lực chiến', ic: 'i_luc' }); } } let ly = H - 6 - hl; const wl = W * .5 - 18; Lh.forEach(l => { rr(12, ly, wl, 46, 11, '#dcebc4', '#57a84c', 2.5); ico(G, l.ic, 20, ly + 8, 30, '#b5713c'); const nm = l.c.length * 34; tx(l.ten, 60, ly + 14, 14.5, '#2d5b2f', { max: wl - 62 - nm }); const wb = bh(l.dong, 60, ly + 33, 14, '#23563f', { goi: 0 }); chamMuc(60 + wb + 9, ly + 33, l.b, l.n); l.c.forEach((c, j) => mat(c, S.own[c] ? S.own[c].evo : 0, 12 + wl - 6 - nm + j * 34, ly + 8, 30, { lw: 2 })); goi(12, ly, wl, 46, l.ten, l.s, l.ic); ly += 52; }); G.globalAlpha = 1; }
    if (this.done < 1) { tx('Chạm để bỏ qua', W / 2, H - 18, chuMin(12.5), 'rgba(248,236,210,.82)', { al: 'center', f: 'b', out: INK, ow: 3 }); zone('evskip', 0, 0, W, H, null, { snd: 0, cham: () => this.boQua() }); }
  }
}
