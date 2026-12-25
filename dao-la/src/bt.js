/* ===== Biểu tượng thay chữ =====
   Mỗi nghĩa có đúng một hình, dùng ở mọi màn. Không có chữ cạnh hình thì phải có chỗ đọc ra tên:
   - giữ tay lên hình (hoặc chạm, nếu chỗ đó không phải nút) là hiện tên và một câu ngắn;
   - nút mới gặp vài lần đầu vẫn kèm tên; muốn lúc nào cũng có tên thì bật "Hiện tên" ở Cài đặt.
   Câu chữ dài vẫn viết bằng lời: tên thú, tên kỹ năng, mô tả kỹ năng, câu hỏi trước khi xoá.
   Dòng biểu tượng viết như chữ thường, hình để trong ngoặc nhọn: '{toc}+7%  {vd}1-2 {nhe}22%'. Hai dấu cách là ngăn giữa hai ý, xuống dòng ở đó */
// khoá: [hình, tên, một câu]
const BTG = {
  cap: ['i_cap', 'Cấp'], exp: ['i_exp', 'Kinh nghiệm'], lon: ['i_lon', 'Tiến hoá'], sao: ['sao', 'Bậc của món đồ'],
  mau: ['tim', 'Máu', 'Hết máu là gục'], cong: ['cong', 'Công', 'Sức đánh bằng tay chân, bị Giáp cản'], phep: ['phep', 'Phép', 'Sức đánh bằng phép, bị Kháng cản'], giap: ['giap', 'Giáp', 'Cản đòn Công'], khang: ['khang', 'Kháng', 'Cản đòn Phép'], toc: ['toc', 'Tốc', 'Cao thì đi trước'],
  chi: ['i_chi', 'Chí mạng', 'Tỉ lệ ra đòn đau gấp rưỡi'], no: ['no', 'Nộ', 'Đầy thì dùng được chiêu cuối'], khien: ['khien', 'Khiên', 'Chịu đòn thay cho máu'], hoi: ['i_hoi', 'Hồi máu'], hut: ['i_hut', 'Hút máu', 'Hồi theo máu địch vừa mất'], nhe: ['i_nhe', 'Ăn đòn nhẹ hơn'], ket: ['i_ket', 'Kết liễu', 'Địch dưới nửa máu thì đau hơn'],
  xuyen: ['i_xuyen', 'Xuyên giáp', 'Bỏ qua một phần Giáp, Kháng'], pha: ['i_pha', 'Phá khiên'], sach: ['i_sach', 'Gỡ hiệu ứng xấu'], xau: ['i_xau', 'Hiệu ứng xấu'], sat: ['i_sat', 'Sát thương'], guc: ['i_guc', 'Hạ gục'], cuoi: ['i_cuoi', 'Đẩy xuống đi cuối vòng'], dau: ['i_dau', 'Cho đi ngay'], set: ['i_set', 'Gọi sét'], net: ['net', 'Bị động', 'Tự chạy, không phải bấm'], luc: ['i_luc', 'Lực đội'], can: ['i_can', 'Tổng điểm chỉ số', 'Con nào cũng bằng nhau'],
  vd: ['i_vong', 'Vòng đấu', 'Mỗi vòng con nào cũng đi một lượt'], luot: ['i_luot', 'Số lượt'],
  dich: ['i_dich', 'Một con địch'], dich2: ['i_dich2', 'Hai con địch'], dich3: ['i_dich3', 'Cả ba con địch'], ngau: ['i_ngau', 'Con địch ngẫu nhiên'], ban: ['i_ban', 'Một con đội mình'], ban3: ['i_ban3', 'Cả đội mình'], minh: ['i_minh', 'Chính nó'], yeu: ['i_yeu', 'Con ít máu nhất đội mình'],
  len: ['i_len', 'Khắc hệ, đánh đau hơn'], xuong: ['i_xuong', 'Bị kháng, đánh nhẹ hơn'], vohe: ['i_vohe', 'Không tính hệ'], khoa: ['khoa', 'Chưa mở'],
  danh: ['i_danh', 'Vào trận'], lai: ['i_lai', 'Đánh lại'], vua: ['i_vua', 'Tốc độ vừa'], nhanh: ['i_nhanh', 'Tốc độ nhanh'], tu: ['i_tu', 'Tự đánh'], nk: ['nhatky', 'Nhật ký trận'], so: ['i_so', 'Cách tính'], dep: ['i_khoi', 'Hình đẹp'], nhehinh: ['i_khoinhe', 'Hình nhẹ, mát máy'], choi: ['i_choi', 'Chơi'],
  xu: ['xu', 'Xu'], la: ['la', 'Lá trắng', 'Thổi lúc trốn tìm, lá bay tới chỗ con đang trốn'], ho: ['ho', 'Hổ phách', 'Để tiến hoá, đổi nhánh và ghép đồ'], mai: ['mai', 'Đá mài', 'Để rèn đồ'], tui: ['tui', 'Quà quê'], qua: ['i_hop', 'Thưởng lần đầu'], do: ['ao', 'Đồ'], d_vong: ['vong', 'Vòng'], d_ao: ['ao', 'Áo'], d_guoc: ['guoc', 'Guốc'],
  dat_: ['dat', 'Đảo'], tron: ['tron', 'Trốn Tìm'], da: ['thap', 'Cây Đa'], thu: ['i_thu', 'Thú'], duyen: ['duyen', 'Duyên', 'Có đủ đôi thì hai con đó được cộng'], hoi3: ['hoi3', 'Hội', 'Có đủ số con thì cả hội được cộng'], vung: ['i_vung', 'Sức vùng', 'Con quê ở vùng nào được sức vùng đó'], v0: ['v_suong', 'Bãi Sương'], v1: ['v_nuoc', 'Vịnh Nồm'], v2: ['v_sam', 'Đỉnh Sấm Khan'], dem: ['trang', 'Đảo đêm'], ngay: ['nang', 'Đảo ban ngày'],
  tich: ['i_tich', 'Đã có'], chua: ['i_chua', 'Chưa có'], nha: ['i_nha', 'Đang ở nhà'], moi: ['i_moi', 'Mới'], meo: ['i_meo', 'Mẹo'], loc: ['i_loc', 'Lọc'], ds: ['i_ds', 'Mọi loại'], bua: ['i_bua', 'Rèn'], doi: ['i_doi', 'Đổi dòng phụ'], ghep: ['i_ghep', 'Ghép'], ban_: ['i_ban_', 'Bán hoặc rã'], tot: ['i_tot', 'Đeo đồ tốt nhất'], re: ['i_re', 'Nhánh tiến hoá'], an: ['i_an', 'Cho ăn'],
  cho0: ['i_cho0', 'Đứng bên trái'], cho1: ['i_cho1', 'Đứng ở giữa'], cho2: ['i_cho2', 'Đứng bên phải'], xep: ['i_xep', 'Xếp chỗ đứng'], than: ['i_than', 'Thân mật'], keu: ['i_keu', 'Tiếng kêu'], xx: ['i_xx', 'Khả năng gặp'], mat: ['mat', 'Dễ gặp hơn'], cup: ['i_cup', 'Thắng trận'], song: ['i_song', 'Không con nào gục'], vui: ['i_nui', 'Về đảo'],
  nhac: ['i_nhac', 'Nhạc'], loa: ['i_loa', 'Tiếng'], man: ['i_man', 'Toàn màn hình'], xoa: ['i_xoa', 'Xoá hết, chơi lại'], sach_: ['i_sach_', 'Cách chơi'], chu: ['i_chu', 'Hiện tên cạnh hình'], xoay: ['xoay', 'Tự nằm ngang', 'Khi máy không tự xoay'], st: ['guong', 'Cài đặt'], giu: ['i_tay', 'Giữ tay để đọc tên'],
  trum: ['i_trum', 'Trùm', 'Máu dày, cưỡng lại Tê và Ngủ gật một nửa số lần'], mo: ['i_mo', 'Qua rồi thì mở ra'], son: ['i_son', 'Ấn son', 'Mỗi ải đêm có ba ấn'],
  cau: ['cau', 'Câu đố', 'Giải được thì nó ra gặp'], trongdoi: ['i_co', 'Đang trong đội'], do_: ['i_ao', 'Đồ đang đeo'], vaodoi: ['i_vaodoi', 'Cho vào đội'], ve: ['i_ve', 'Về dáng hiện tại'], khac: ['i_khac', 'Khác dáng hiện tại'],
  kho: ['i_gio', 'Món đang có'], dongm: ['i_dongm', 'Thêm một dòng phụ'], dongt: ['i_dongt', 'Tăng một dòng phụ'], deo: ['i_deo', 'Đeo'], thao: ['i_thao', 'Tháo ra'],
  kn_: ['i_kn', 'Dùng một kỹ năng'], trung: ['i_trung', 'Bị đánh trúng'], thua: ['i_thua', 'Thua trận'], thoat: ['i_thoat', 'Để nó chạy thoát'],
  thi: ['i_thi', 'Thì được', 'Đủ điều kiện bên trái thì được thứ bên phải'],
};
for (const e of RING) BTG[e] = [e, 'Hệ ' + EL[e].ten]; for (const f in FX) BTG['f_' + f] = [FXI[f], FX[f].ten, FX[f].mo];
BTG.xuongcuoi = ['i_xuongcuoi', 'Xuống mới nhất']; BTG.hoso = ['i_hoso', 'Hồ sơ', 'Hai nhánh, chiêu cuối và duyên của nó'];
const tenBT = k => (BTG[k] || [0, ''])[1], hinhBT = k => BTG[k] ? BTG[k][0] : k[0] === 'k' && k[1] === '_' ? k.slice(2) : k;
// [hình, tên, câu] của một khoá: ngoài bảng BTG còn {k_<kỹ năng>}, {m0_<thú>_<dáng>} mặt thú phe mình, {m1_...} mặt thú phe địch, quà quê, bảo vật
function nghiaBT(k) { if (BTG[k]) return BTG[k]; if (k[0] === 'k' && KN[k.slice(2)]) return [k.slice(2), KN[k.slice(2)].ten]; const m = /^m([01])_(\w+)_(\d)$/.exec(k); if (m) return [null, tenThu(m[2], +m[3]), m[1] === '1' ? 'Phe địch' : 'Đội mình']; const h = QUA[k] || BAU[k]; return h ? [k, h.ten, moHT(h) + '.'] : null; }

// ---- giữ tay để đọc tên ---- nằm chung mảng với vùng chạm nên thay màn hay mở bảng là tự hết
let BONG = null;
function goi(x, y, w, h, ten, cau, ic) { if (!ten) return; const z = { x, y, w, h, ten, cau, ic }; if (scrollNow) { z.y -= scrollNow.y; z.clip = scrollNow; } (zones.goi || (zones.goi = [])).push(z); }
const goiTai = (x, y) => { const l = zones.goi || []; for (let i = l.length - 1; i >= 0; i--) if (inZ(l[i], x, y)) return l[i]; return null; };
function hienBong(z, giu) { BONG = { ten: z.ten, cau: z.cau, ic: z.ic, x: z.x + z.w / 2, y: z.y, h: z.h, t: 0, giu }; say(z.ten + (z.cau ? '. ' + z.cau : '')); nudge(2600); }
// tay giữ yên một lúc: chỗ đó có tên thì hiện, và lần nhấc tay này không tính là bấm
function giuTay(p) { if (P !== p || p.moved || p.dragging || p.z && p.z.cham) return; const z = goiTai(p.x, p.y) || (p.z && p.z.ten ? p.z : null); if (!z) return; p.da = 1; pressed = null; hienBong(z, 1); }
function veBong(dt) {
  const b = BONG; if (!b) return; b.t += dt; if (b.giu && !P) { b.giu = 0; b.t = Math.max(b.t, 160); b.het = b.t + 700; } const het = b.giu ? 1e9 : b.het || (b.het = 1900); if (b.t > het) { BONG = null; return; } if (b.giu) nudge(300);
  const z1 = chuMin(14.5), z2 = chuMin(12.5), tw1 = tw_(b.ten, z1, 'x'), rong = Math.min(290, W - 40), ls = b.cau ? lines(b.cau, rong, z2, 'b') : [], ic = b.ic ? 30 : 0, w = Math.min(Math.max(tw1 + ic, ...ls.map(l => tw_(l, z2, 'b')), 34), rong + 6) + 24, h = 15 + z1 * 1.2 + ls.length * z2 * 1.32 + (ls.length ? 2 : 0), x = clamp(b.x - w / 2, 6, W - w - 6), k = Math.min(1, b.t / 110) * Math.min(1, (het - b.t) / 160); let y = b.y - h - 12; const duoi = y < 4; if (duoi) y = Math.min(b.y + b.h + 12, H - h - 4);
  G.save(); G.globalAlpha = clamp(k, 0, 1); rr(x + 1, y + 4, w, h, 11, 'rgba(8,14,18,.4)'); const mx = clamp(b.x, x + 16, x + w - 16); G.beginPath(); if (duoi) { G.moveTo(mx - 8, y + 2); G.lineTo(mx, y - 8); G.lineTo(mx + 8, y + 2); } else { G.moveTo(mx - 8, y + h - 2); G.lineTo(mx, y + h + 8); G.lineTo(mx + 8, y + h - 2); } G.closePath(); G.lineJoin = 'round'; G.lineWidth = 4; G.strokeStyle = GOLD; G.stroke(); rr(x, y, w, h, 11, INK, GOLD, 2.2); G.fillStyle = INK; G.fill(); G.beginPath(); if (duoi) { G.moveTo(mx - 8, y + 3); G.lineTo(mx, y - 6); G.lineTo(mx + 8, y + 3); } else { G.moveTo(mx - 8, y + h - 3); G.lineTo(mx, y + h + 6); G.lineTo(mx + 8, y + h - 3); } G.fill();
  if (ic) ico(G, b.ic, x + 9, y + 5, 24); tx(b.ten, x + 12 + ic, y + 8 + z1 * .55, z1, '#ffe9a3', { max: w - 22 - ic }); ls.forEach((l, i) => tx(l, x + 12, y + 11 + z1 * 1.2 + z2 * 1.32 * (i + .5), z2, PAPER, { f: 'b' })); G.restore();
}

// ---- nút đã quen chưa ---- ba lần đầu gặp ở một màn thì còn kèm tên. Bấm hay giữ đọc rồi cũng coi là quen dần
const QUEN = 3; let quenM = null, quenL = null;
function nhanMoi(k) { if (!S) return true; if (S.opt.ten) return true; if (quenM !== scr) { quenM = scr; quenL = {}; } if (quenL[k] == null) { const m = S.tut.bt || (S.tut.bt = {}), n = m[k] | 0; quenL[k] = n < QUEN ? 1 : 0; if (n < QUEN) m[k] = n + 1; } return !!quenL[k]; }

// ---- một dòng có hình ----
const BDL = new Map();
function xepBH(s, size, f = 'x') {
  const key = f + Math.round(size * 20) + '|' + Math.round(tw_('Khiên', 20, f) * 9) + '|' + s; let v = BDL.get(key); if (v) return v; const z = size * 1.34, it = []; let x = 0, cuoi = '';
  for (const p of String(s).split(/(\{\w+\})/)) { if (!p) continue; const m = /^\{(\w+)\}$/.exec(p); if (m) { const w = m[1] === 'sang' ? z * .8 : z; if (cuoi === 'h') x -= z * .08; it.push({ k: m[1], x: x - (z - w) / 2, w: z }); x += w; cuoi = 'h'; } else { const t = p; if (cuoi === 'h' && t[0] !== ' ') x += size * .16; it.push({ t, x }); x += tw_(t, size, f); cuoi = 't'; } }
  v = { w: x, it, z }; if (BDL.size > 600) BDL.clear(); BDL.set(key, v); return v;
}
// hiệu ứng luôn nằm trong ô vuông, đỏ là xấu, xanh là tốt, đúng như trên thẻ thú: vì Bỏng với hệ Lửa dùng chung ngọn lửa
function veHinh(g, k, x, y, z, col) {
  if (k === 'sang') { const c = y + z / 2, a = x + z * .16, b = x + z * .84, d = z * .2; g.beginPath(); g.moveTo(a, c); g.lineTo(b - 1, c); g.moveTo(b - d, c - d); g.lineTo(b, c); g.lineTo(b - d, c + d); g.lineWidth = Math.max(1.8, z * .12); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = col || INK; return g.stroke(); }
  if (k[0] === 'm' && k[2] === '_') { const m = /^m([01])_(\w+)_(\d)$/.exec(k); if (m) { const p = z * .03, q = z - p * 2; rr(x + p, y + p, q, q, z * .28, EL[SPECIES[m[2]].el].l, null, 0, g); g.save(); g.beginPath(); g.roundRect(x + p, y + p, q, q, z * .28); g.clip(); drawArt(g, m[2], +m[3], x + p, y + p, q); g.restore(); return rr(x + p, y + p, q, q, z * .28, null, m[1] === '1' ? '#e4674f' : '#4a9be0', Math.max(1.6, z * .1), g); } }
  if (k[0] !== 'f' || k[1] !== '_') return ico(g, hinhBT(k), x, y, z); const f = k.slice(2), p = z * .06; rr(x + p, y + p, z - p * 2, z - p * 2, z * .26, FX[f].xau ? '#7e2b33' : '#2d6b4f', '#fff', Math.max(1, z * .07), g); ico(g, FXI[f], x + z * .15, y + z * .15, z * .7);
}
const bhW = (s, size, f) => xepBH(s, size, f).w;
/* Vẽ một dòng, y là giữa dòng như tx(). o: f, al, max (chật thì thu nhỏ), out/ow (viền chữ), g, cau (câu đầy đủ, giữ tay ở đâu trên dòng cũng đọc được), goi = 0 (không gắn tên) */
function bh(s, x, y, size, col = INK, o = {}) {
  let v = xepBH(s, size, o.f); if (o.max && v.w > o.max) { size *= o.max / v.w; v = xepBH(s, size, o.f); } if (o.al === 'center') x -= v.w / 2; else if (o.al === 'right') x -= v.w; const g = o.g || G;
  for (const i of v.it) if (i.t) tx(i.t, x + i.x, y, size, col, { f: o.f, out: o.out, ow: o.ow, g }); else { veHinh(g, i.k, x + i.x, y - v.z / 2, v.z, col); if (!o.cau && o.goi !== 0) { const b = nghiaBT(i.k); if (b) goi(x + i.x - 5, y - v.z / 2 - 6, v.z + 10, v.z + 12, b[1], b[2], b[0]); } }
  if (o.cau) goi(x - 4, y - v.z / 2 - 5, v.w + 8, v.z + 10, o.cau); return v.w;
}
// ngắt dòng ở chỗ có hai dấu cách; một ý dài quá khung thì mới bẻ ở dấu cách đơn
function bhDong(s, w, size, f) { const out = []; let cur = ''; for (const p of String(s).split('  ')) { const c = cur ? cur + '  ' + p : p; if (cur && bhW(c, size, f) > w) { out.push(cur); cur = p; } else cur = c; if (!cur.includes('  ') && bhW(cur, size, f) > w) { let d = ''; for (const q of cur.split(' ')) { const e = d ? d + ' ' + q : q; if (d && bhW(e, size, f) > w) { out.push(d); d = q; } else d = e; } cur = d; } } if (cur) out.push(cur); return out; }
// nhiều dòng. o.n: tối đa mấy dòng, o.lh, o.ve = 0 chỉ đo. Trả về chiều cao
function bhDoan(s, x, y, w, size, col, o = {}) { const lh = o.lh || size * 1.5; let ls = bhDong(s, w, size, o.f); if (o.n) ls = ls.slice(0, o.n); if (o.ve !== 0) { const p = Object.assign({}, o, { cau: null, goi: o.cau ? 0 : o.goi, max: w }); ls.forEach((l, i) => bh(l, o.al === 'center' ? x + w / 2 : x, y + lh * (i + .5), size, col, p)); if (o.cau) goi(x - 3, y, w + 6, lh * ls.length, o.cau); } return ls.length * lh; }
// một hình đứng riêng, có tên khi giữ tay. kt: khung trắng mờ phía sau cho dễ thấy trên nền tối
function hinh(k, x, y, z, ten, cau) { const b = BTG[k]; ico(G, hinhBT(k), x, y, z); goi(x - 4, y - 4, z + 8, z + 8, ten || b && b[1], cau || b && !ten && b[2], hinhBT(k)); }

// ---- nút bằng hình ----
/* Hàng tab: cái đang mở có hình và tên, cái khác chỉ có hình; mới gặp mà đủ chỗ thì cái nào cũng có tên.
   ds: [{ id, k, ten, on, fn, so (chữ nhỏ sau hình, như '2/18'), mo (nền khi mở), chu (màu chữ khi mở), nen, dis, cham }]. o: h, max (bề ngang được dùng), khe, deu = 1 chia đều cho hết chỗ. Trả về bề ngang đã dùng */
function hangTab(x, y, ds, o = {}) {
  const h = o.h || 34, z = Math.min(h * .74, 27), khe = o.khe == null ? 7 : o.khe, cs = 13.5, nho = Math.max(h * 1.32, 46), wc = (d, t) => Math.max(nho, 18 + z + (d.so ? tw_(d.so, 13) + 5 : 0) + (t ? tw_(d.ten, cs) + 6 : 0)), moi = ds.map(d => nhanMoi(d.nk || d.k)).some(Boolean);
  let ws = ds.map(d => wc(d, 1)), tong = l => l.reduce((a, b) => a + b, 0) + khe * (ds.length - 1); const du = moi && tong(ws) <= (o.max || 1e9); if (!du) ws = ds.map(d => wc(d, d.on && !o.goncahai)); if (tong(ws) > (o.max || 1e9)) ws = ds.map(d => wc(d, 0)); const cong = o.deu && o.max ? Math.max(0, (o.max - tong(ws)) / ds.length) : 0; let X = x;
  ds.forEach((d, i) => { const w = ws[i] + cong, chu = wc(d, 1) <= ws[i] + .1, nen = d.on ? d.mo || GOLD : d.nen || '#2b5560', mau = d.on ? d.chu || INK : '#fff', dn = isP(d.id) ? 1.5 : 0, rong = z + (d.so ? tw_(d.so, 13) + 5 : 0) + (chu ? tw_(d.ten, cs) + 6 : 0); rr(X, y + dn, w, h, 11, nen, INK, 2.5); let q = X + (w - rong) / 2; G.save(); if (d.dis) G.globalAlpha = .55; ico(G, hinhBT(d.k), q, y + dn + (h - z) / 2, z); q += z; if (chu) { tx(d.ten, q + 6, y + dn + h / 2, cs, mau); q += tw_(d.ten, cs) + 6; } if (d.so) tx(d.so, q + 5, y + dn + h / 2, 13, mau); G.restore(); if (d.cham) { G.beginPath(); G.arc(X + w - 5, y + 5, 5.5, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 2; G.strokeStyle = INK; G.stroke(); } zone(d.id, X - khe / 2, y - 6, w + khe, h + 12, d.fn, { snd: d.snd == null ? 'lat' : d.snd, ten: d.ten + (d.so ? ' ' + d.so : ''), cau: d.cau, ic: hinhBT(d.k) }); X += w + khe; });
  return X - x - khe;
}
// nút vuông nhỏ chỉ có hình. o: c nền, on đang bật, ten, cau, so (góc dưới phải), cham (chấm vàng), mo (mờ đi), snd
function nutHinh(id, x, y, z, k, fn, o = {}) { const d = isP(id) ? 2 : 0, c = o.on ? GOLD : o.c || '#2b6a78', b = BTG[k] || [k, o.ten || '']; rr(x, y + 3, z, z, z * .28, shade(c, -.4), INK, 2.5); rr(x, y + d, z, z, z * .28, c, INK, 2.5); G.save(); if (o.mo) G.globalAlpha = .5; ico(G, b[0], x + z * .15, y + d + z * .15, z * .7); G.restore(); if (o.so != null) { const s = String(o.so), w = tw_(s, 12) + 9; rr(x + z - w + 4, y + z - 13 + d, w, 17, 8, INK); tx(s, x + z - w / 2 + 4, y + z - 4.5 + d, 12, '#fff', { al: 'center' }); } if (o.cham) { G.beginPath(); G.arc(x + z - 3, y + 3, 5.5, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 2; G.strokeStyle = INK; G.stroke(); } const p = Math.max(4, (44 / Math.min(1, U) - z) / 2); zone(id, x - p, y - p, z + p * 2, z + p * 2 + 3, fn, { snd: o.snd, ten: o.ten || b[1], cau: o.cau || b[2], ic: b[0] }); }
// nhãn cấp: hai mũi tên lên và con số
function nhanCap(x, y, lv, s = 13, o = {}) { const w = s * 1.15 + tw_(lv, s) + 11, h = s + 8; rr(x, y, w, h, 7, o.c || INK, o.v || null, 2); ico(G, 'i_cap', x + 4, y + h / 2 - s * .57, s * 1.14); tx(lv, x + 6 + s * 1.15, y + h / 2, s, o.col || '#fff'); if (o.goi !== 0) goi(x - 3, y - 3, w + 6, h + 6, 'Cấp ' + lv, o.boss ? 'Trùm, nhiều máu hơn' : null, 'i_cap'); return w; }

// ---- số liệu thành dòng biểu tượng ---- cùng số với câu chữ ở data.js, data3.js, skills.js
const bhHK = { mau: v => `{mau}+${v}%`, thu: v => `{giap}{khang}+${v}%`, toc: v => `{toc}+${v}%`, cong: v => `{cong}{phep}+${v}%`, chi: v => `{chi}+${v}%`, khien: v => `{khien}${v}%`, nang: v => `{no}+${v}`, hoi: v => `{vd}{hoi}${v}%`, giam: v => `{nhe}${v}%` };
const bhVung = [v => `{vd}1-2 {nhe}${v}%`, v => `{vd}3·6·9 {hoi}${v}%`, v => `{vd}2·5·8 {set}${v}%`];
// mọi thứ một con được cộng: them là { mau: 4, ... }, vung là { i, v }
const bhSuc = b => [...Object.keys(HK).filter(k => b.them && b.them[k]).map(k => bhHK[k](so(r2(b.them[k])))), ...b.vung ? [bhVung[b.vung.i](so(b.vung.v))] : []].join('  ');
const bhFx = (l, p) => l.map(m => { const [f, n] = m.length > 2 ? [m[0], m[2]] : m, c = m.length > 2 && m[1] < 100 ? m[1] + '%' : ''; return `{f_${f}}${c}${c ? ' ' : ''}{luot}${n}`; });
const BH_AI = { e: 'dich', E: 'dich3', 2: 'dich2', a: 'ban', A: 'ban3', s: 'minh' }, bhAi = to => '{' + (BH_AI[to] || 'ngau') + '}';
// các ý của một kỹ năng, mỗi ý một dòng
function bhKN(k) {
  const d = KN[k], L = [], ai = bhAi(d.to), nhat = d.lan ? '×' + d.lan : d.to[0] === 'r' ? '×' + d.to[1] : '';
  if (d.suc) L.push(`{${d.k === 'c' ? 'cong' : 'phep'}}${d.suc}%${nhat} ${ai}`); if (d.hoi) L.push(`{hoi}${d.hoi}% ${ai}`); if (d.khien) L.push(`{khien}${d.khien}% ${d.suc ? '{minh}' : ai}`);
  L.push(...bhFx(d.gay || []).map(s => s), ...bhFx(d.cho || []).map(s => s + (d.suc ? '' : ' ' + ai)), ...bhFx(d.tu || []).map(s => s + ' {minh}'));
  if (d.cuop) L.push(`{no}−${d.cuop} {minh}{no}+${d.cuop}`); if (d.hut) L.push(`{hut}${d.hut}%`); if (d.neu) L.push(`{f_${d.neu[0]}}+${d.neu[1]}%`); if (d.ket) L.push(`{ket}+${d.ket}%`); if (d.xuyen) L.push(`{xuyen}${d.xuyen}%`); if (d.pha) L.push('{pha}'); if (d.tan) L.push('{sach}{dich}'); if (d.day) L.push('{cuoi}'); if (d.nhanh) L.push('{dau}'); if (d.sach) L.push('{sach}' + ai); if (d.chi) L.push(`{chi}+${d.chi}%`); if (d.hoiM) L.push(`{hoi}${d.hoiM}% {minh}`); if (d.hoiY) L.push(`{hoi}${d.hoiY}% {yeu}`); if (d.no) L.push(`{no}+${d.no} ${d.to === 'a' ? '{ban}' : '{ban3}'}`); if (d.noM) L.push(`{no}+${d.noM} {minh}`);
  return L;
}
// tác dụng của quà quê, bảo vật
function bhHT(d) { const ai = { a: '{ban}', A: '{ban3}', e: '{dich}', E: '{dich3}', g: '{ban}' }[d.to], l = []; if (d.sach) l.push('{sach}'); if (d.hoi) l.push(`{hoi}${d.hoi}%`); if (d.khien) l.push(`{khien}${d.khien}%`); if (d.no) l.push(`{no}+${d.no}`); if (d.mat) l.push(`{mau}−${d.mat}%`); l.push(...bhFx(d.cho || []), ...bhFx(d.gay || [])); if (d.day) l.push('{cuoi}'); if (d.dung) l.push(`{song}{mau}${d.dung}%`); return ai + ' ' + l.join('  '); }
// món đồ: từng dòng chỉ số, và tác dụng khi đủ bộ
const bhDo = g => gearLines(g).map(([k, v]) => bhHK[k](so(v)));
const bhBo = { rom: ['{sat}+8%', '{vd}1-2 {sat}+20%'], gom: ['{mau}+10%', '{khien}18%'], bac: ['{toc}+8%', '{chi}+15%'], luavan: ['{giap}{khang}+10%', '{luot}{hoi}4%'], suong: ['{xau}+15%', '{xau}{sat}+18%'], dong: ['{cong}{phep}+6%', '{guc}{hoi}20%'] };
// giá phải trả: { xu, mai, ho, la }
const bhGia = o => ['xu', 'mai', 'ho', 'la'].filter(k => o[k]).map(k => `{${k}}${o[k]}`).join(' ');
