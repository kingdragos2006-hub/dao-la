/* ===== Biểu tượng thay chữ =====
   Mỗi nghĩa có đúng một hình, dùng ở mọi màn. Không có chữ cạnh hình thì phải có chỗ đọc ra tên:
   - giữ tay lên hình (hoặc chạm, nếu chỗ đó không phải nút) là hiện tên và một câu ngắn;
   - nút mới gặp vài lần đầu vẫn kèm tên; muốn lúc nào cũng có tên thì bật "Hiện tên" ở Cài đặt.
   Câu chữ dài vẫn viết bằng lời: tên thú, tên kỹ năng, mô tả kỹ năng, câu hỏi trước khi xoá.
   Dòng biểu tượng viết như chữ thường, hình để trong ngoặc nhọn: '{toc}+7%  {vd}1-2 {nhe}22%'. Hai dấu cách là ngăn giữa hai ý, xuống dòng ở đó */
// khoá: [hình, tên, một câu]
const BTG = {
  cap: ['i_cap', 'Cấp', 'Cấp càng cao chỉ số càng lớn, tối đa cấp 30'], exp: ['i_exp', 'Kinh nghiệm', 'Đánh trận để lên cấp; thú ở nhà vẫn nhận một nửa kinh nghiệm'], lon: ['i_lon', 'Tiến hoá', 'Đạt cấp 8 và có 3 hổ phách để tiến hoá, chọn 1 trong 2 nhánh (+20% chỉ số chính, +10% Tốc)'], sao: ['sao', 'Bậc của món đồ', '5 bậc (Thường, Khá, Quý, Hiếm, Báu); bậc càng cao dòng chính càng lớn (+30% mỗi bậc) và nhiều dòng phụ hơn'],
  mau: ['tim', 'Máu', 'Lượng máu hiện có; hết máu là bị hạ gục'], cong: ['cong', 'Công', 'Sức đánh vật lý, bị Giáp cản theo tỉ lệ Công / (Công + Giáp)'], phep: ['phep', 'Phép', 'Sức đánh phép thuật, bị Kháng cản theo tỉ lệ Phép / (Phép + Kháng)'], giap: ['giap', 'Giáp', 'Giảm sát thương nhận từ đòn dùng Công theo tỉ lệ Công / (Công + Giáp)'], khang: ['khang', 'Kháng', 'Giảm sát thương nhận từ đòn dùng Phép theo tỉ lệ Phép / (Phép + Kháng)'], toc: ['toc', 'Tốc', 'Tốc càng cao thì lượt kế tiếp tới càng nhanh (Tốc gấp đôi thì số lượt gấp đôi)'],
  chi: ['i_chi', 'Chí mạng', 'Tỉ lệ ra đòn chí mạng (cơ bản 8%), gây sát thương gấp rưỡi (×1,5)'], no: ['no', 'Nộ', 'Đủ 100 nộ tung chiêu cuối (Mực Một Nắng 75 nộ); dùng chiêu hoặc Nghỉ +25, trúng đòn +10. Cộng dồn tối đa 100 (có Tàu Đêm Sáng Đèn thì cả đội chung thanh 150)'], khien: ['khien', 'Khiên', 'Lớp giáp ảo đỡ sát thương thay cho máu, cộng dồn tới tối đa ' + KHIEN_TRAN + '% máu tối đa (Bỏng và Độc xuyên qua khiên)'], hoi: ['i_hoi', 'Hồi máu', 'Khôi phục lại lượng máu đã mất'], hut: ['i_hut', 'Hút máu', 'Tự hồi lại máu theo phần trăm máu mất thật vừa gây cho địch (không tính phần khiên đỡ)'], nhe: ['i_nhe', 'Giảm sát thương', 'Giảm phần trăm sát thương khi bị địch đánh trúng'], ket: ['i_ket', 'Kết liễu', 'Gây thêm sát thương khi địch còn dưới nửa máu'],
  xuyen: ['i_xuyen', 'Xuyên giáp', 'Bỏ qua một phần Giáp hoặc Kháng của địch khi đánh'], pha: ['i_pha', 'Phá khiên', 'Đập vỡ toàn bộ khiên của địch trước khi tính sát thương'], sach: ['i_sach', 'Gỡ hiệu ứng xấu', 'Xoá sạch mọi hiệu ứng bất lợi như Bỏng, Chậm, Cay mắt, Nứt giáp'], xau: ['i_xau', 'Hiệu ứng xấu', 'Các trạng thái bất lợi dính trên người (nằm trong ô viền đỏ)'], sat: ['i_sat', 'Sát thương', 'Lượng máu hoặc khiên bị trừ khi trúng đòn (dao động ngẫu nhiên ±5%)'], guc: ['i_guc', 'Hạ gục', 'Khi hết máu thì rời khỏi trận đấu'], cuoi: ['i_cuoi', 'Đẩy xuống cuối hàng chờ', 'Đẩy mục tiêu xuống cuối hàng chờ (không thể đẩy 2 lần liên tiếp trước khi kịp đi lượt kế)'], dau: ['i_dau', 'Cho đi ngay', 'Kéo đồng đội lên đánh ngay sau lượt này'], set: ['i_set', 'Gọi sét', 'Tự động giáng sét vào mục tiêu nhiều máu nhất'], net: ['net', 'Bị động', 'Kỹ năng tự chạy trong trận, không cần bấm'], luc: ['i_luc', 'Lực đội', 'Tính từ Máu/5 + Công + Phép + Giáp + Kháng + Tốc, +3% cho mỗi mốc bộ đồ ngoài chỉ số'], can: ['i_can', 'Tổng điểm chỉ số', 'Mọi thú, mọi dạng đều có đúng 1000 điểm gốc nên công bằng ngang nhau'],
  vd: ['i_vong', 'Lượt của trận', 'Đếm chung lượt đi của cả hai bên. Tốc cao thì được đi nhiều lượt hơn'], luot: ['i_luot', 'Số lượt', 'Số lượt hiệu ứng còn tác dụng hoặc lượt chờ hồi kỹ năng'],
  dich: ['i_dich', 'Một kẻ địch'], dich2: ['i_dich2', 'Hai kẻ địch'], dich3: ['i_dich3', 'Cả ba con địch'], ngau: ['i_ngau', 'Kẻ địch ngẫu nhiên'], ban: ['i_ban', 'Một đồng đội'], ban3: ['i_ban3', 'Cả đội mình'], minh: ['i_minh', 'Bản thân'], yeu: ['i_yeu', 'Đồng đội ít máu nhất'],
  len: ['i_len', 'Khắc hệ', 'Hệ này khắc hệ địch: sát thương ×1,25 (khắc cả 2 hệ thì ×2)'], xuong: ['i_xuong', 'Bị kháng hệ', 'Địch kháng hệ này: sát thương ×0,8 (bị cả 2 hệ kháng thì ×0,5)'], vohieu: ['i_vohieu', 'Vô hiệu', 'Địch miễn nhiễm hệ này: gây 0 sát thương và không gây hiệu ứng xấu'], vohe: ['i_vohe', 'Không tính hệ', 'Đòn mở đầu (ô 1) không chịu ảnh hưởng khắc hay kháng hệ'], khoa: ['khoa', 'Chưa mở'],
  danh: ['i_danh', 'Vào trận'], lai: ['i_lai', 'Đánh lại'], vua: ['i_vua', 'Tốc độ vừa'], nhanh: ['i_nhanh', 'Tốc độ nhanh'], tu: ['i_tu', 'Tự đánh', 'Đội tự động chọn kỹ năng để đánh'], nk: ['nhatky', 'Nhật ký trận', 'Xem lại chi tiết từng lượt đánh và phép tính sát thương'], so: ['i_so', 'Cách tính', 'Hiện rõ từng bước tính ra con số sát thương trong nhật ký'], dep: ['i_khoi', 'Hình đẹp'], nhehinh: ['i_khoinhe', 'Hình nhẹ, mát máy'], choi: ['i_choi', 'Chơi'],
  xu: ['xu', 'Xu', 'Dùng để rèn đồ, mua quà quê và thổi lá Trốn Tìm'], la: ['la', 'Thổi lá', 'Thổi lá lúc chơi Trốn Tìm (' + LA_GIA + ' xu/lần) để lá bay chỉ đúng chỗ con thú đang nấp'], ho: ['ho', 'Hổ phách', 'Dùng để tiến hoá, đổi nhánh cho thú và ghép đồ lên bậc cao hơn'], mai: ['mai', 'Đá mài', 'Dùng để rèn đồ từ +7 trở lên và đổi dòng phụ'], tui: ['tui', 'Quà quê', 'Mang tối đa 3 món vào trận (dùng không mất lượt) hoặc cho thú ăn tăng thân mật'], qua: ['i_hop', 'Thưởng lần đầu'], do: ['ao', 'Đồ', 'Mỗi thú đeo tối đa 3 món (Vòng, Áo, Guốc); đeo cùng bộ được cộng thêm'], d_vong: ['vong', 'Vòng', 'Trang bị ô Vòng, dòng chính tăng Công và Phép'], d_ao: ['ao', 'Áo', 'Trang bị ô Áo, dòng chính tăng Máu hoặc Giáp và Kháng'], d_guoc: ['guoc', 'Guốc', 'Trang bị ô Guốc, dòng chính tăng Tốc'],
  dat_: ['dat', 'Đảo'], tron: ['tron', 'Trốn Tìm', 'Chế độ bắt thú mới bằng cách lắng nghe tiếng kêu và chạy đua về gốc đa'], da: ['thap', 'Cây Đa', 'Mở sau ải 4: leo cành vô hạn với thời tiết đổi liên tục, thua không mất gì'], thu: ['i_thu', 'Thú'], duyen: ['duyen', 'Duyên', 'Có đủ cặp 2 thú (ở nhà cũng tính) thì cả 2 thú đó được cộng sức mạnh'], suu: ['i_suu', 'Sưu tập', 'Mỗi loài thú đã có cộng thẳng chỉ số cho toàn bộ thú (cộng cố định sau đồ và duyên, giữ nguyên ở Đảo Đêm)'], v0: ['v_suong', 'Bãi Sương'], v1: ['v_nuoc', 'Vịnh Nồm'], v2: ['v_sam', 'Đỉnh Sấm Khan'], dem: ['trang', 'Đảo đêm', 'Mở sau khi hạ trùm vùng: mỗi ải có luật riêng, giới hạn cấp/đồ và 3 ấn son'], ngay: ['nang', 'Đảo ban ngày'],
  tich: ['i_tich', 'Đã có'], chua: ['i_chua', 'Chưa có'], nha: ['i_nha', 'Đang ở nhà'], moi: ['i_moi', 'Mới'], meo: ['i_meo', 'Mẹo'], loc: ['i_loc', 'Lọc'], ds: ['i_ds', 'Mọi loại'], bua: ['i_bua', 'Rèn', 'Nâng cấp đồ tăng dòng chính; cứ mỗi 3 cấp thêm hoặc tăng 1 dòng phụ'], doi: ['i_doi', 'Đổi dòng phụ', 'Đổi một dòng phụ sang dòng ngẫu nhiên khác, xong mới chọn giữ hay lấy'], ghep: ['i_ghep', 'Ghép', 'Gộp 3 món cùng bậc thành 1 món bậc cao hơn, giữ nguyên cấp rèn món chính'], ban_: ['i_ban_', 'Bán hoặc rã', 'Bán lấy xu hoặc rã lấy đá mài'], tot: ['i_tot', 'Đeo đồ tốt nhất', 'Tự động chọn và đeo đồ mạnh nhất cho 3 đồng đội trong đội'], re: ['i_re', 'Nhánh tiến hoá', 'Xem, so sánh hoặc đổi giữa 2 nhánh tiến hoá của thú'], an: ['i_an', 'Cho ăn', 'Cho thú ăn quà quê để tăng thân mật; trúng món mê tăng nhanh hơn gấp đôi'],
  cho0: ['i_cho0', 'Đứng bên trái'], cho1: ['i_cho1', 'Đứng ở giữa'], cho2: ['i_cho2', 'Đứng bên phải'], xep: ['i_xep', 'Xếp chỗ đứng', 'Đổi vị trí trái – giữa – phải của 3 đồng đội trong đội'], than: ['i_than', 'Thân mật', 'Tăng qua đánh trận, trốn tìm và cho ăn để mở các bậc Duyên đếm tim'], keu: ['i_keu', 'Tiếng kêu', 'Âm thanh thú phát ra lúc trốn để bạn nhận ra'], xx: ['i_xx', 'Khả năng gặp'], mat: ['mat', 'Dễ gặp hơn'], cup: ['i_cup', 'Thắng trận'], song: ['i_song', 'Không đồng đội nào gục'], vui: ['i_nui', 'Về đảo'],
  nhac: ['i_nhac', 'Nhạc'], loa: ['i_loa', 'Tiếng'], man: ['i_man', 'Toàn màn hình'], xoa: ['i_xoa', 'Xoá hết, chơi lại'], sach_: ['i_sach_', 'Cách chơi'], chu: ['i_chu', 'Hiện tên cạnh hình'], xoay: ['xoay', 'Tự nằm ngang', 'Khi máy không tự xoay'], st: ['guong', 'Cài đặt'], giu: ['i_tay', 'Giữ tay để đọc tên'],
  trum: ['i_trum', 'Trùm', 'Máu dày hơn, có 50% kháng lại hiệu ứng Tê và Ngủ gật'], mo: ['i_mo', 'Qua rồi thì mở ra'], son: ['i_son', 'Ấn son', 'Mỗi ải đảo đêm có 3 ấn: thắng trận, không ai gục và thắng nhanh'],
  cau: ['cau', 'Câu đố', 'Thắng một trận đúng điều kiện câu đố để thú đặc biệt chịu ra gặp'], trongdoi: ['i_co', 'Đang trong đội'], do_: ['i_ao', 'Đồ đang đeo'], vaodoi: ['i_vaodoi', 'Cho vào đội'], ve: ['i_ve', 'Về dáng hiện tại'], khac: ['i_khac', 'Khác dáng hiện tại'],
  kho: ['i_gio', 'Món đang có'], dongm: ['i_dongm', 'Thêm một dòng phụ'], dongt: ['i_dongt', 'Tăng một dòng phụ'], deo: ['i_deo', 'Đeo'], thao: ['i_thao', 'Tháo ra'],
  kn_: ['i_kn', 'Dùng một kỹ năng'], trung: ['i_trung', 'Bị đánh trúng'], thua: ['i_thua', 'Thua trận'], thoat: ['i_thoat', 'Để nó chạy thoát'],
  thi: ['i_thi', 'Thì được', 'Đạt điều kiện bên trái sẽ nhận phần thưởng bên phải'],
};
for (const e of HE_IDS) { BTG['he_' + e] = [e, 'Hệ ' + EL[e].ten, EL[e].vi]; if (!BTG[e]) BTG[e] = BTG['he_' + e]; } for (const f in FX) BTG['f_' + f] = [FXI[f], FX[f].ten, fxDu(f)]; for (const k of VT_IDS) BTG['vt_' + k] = ['vt_' + k, VAI_TRO[k].ten, VAI_TRO[k].mo];
BTG.tet_ = ['i_tet', 'Không khí Tết']; BTG.xuongcuoi = ['i_xuongcuoi', 'Xuống mới nhất']; BTG.hoso = ['i_hoso', 'Hồ sơ', 'Hai nhánh, chiêu cuối và duyên của nó']; BTG.pvp_dau = ['pvp_dau', 'Đấu Online', 'Thi đấu trực tuyến 3v3 có Cấm/Chọn, toàn bộ thú & đồ tối đa ngang nhau']; BTG.cho = ['i_cho', 'Phiên Chợ', 'Mua quà quê và đồ Thường/Khá, bán hoặc rã đồ thừa, và rèn đồ'];
const tenBT = k => (BTG[k] || [0, ''])[1], hinhBT = k => BTG[k] ? BTG[k][0] : k[0] === 'k' && k[1] === '_' ? k.slice(2) : k;
// [hình, tên, câu] của một khoá: ngoài bảng BTG còn {k_<kỹ năng>}, {m0_<thú>_<dáng>} mặt thú phe mình, {m1_...} mặt thú phe địch, quà quê, bảo vật
function nghiaBT(k) { if (BTG[k]) return BTG[k]; if (k[0] === 'k' && KN[k.slice(2)]) return [k.slice(2), KN[k.slice(2)].ten]; const m = /^m([01])_(\w+)_(\d)$/.exec(k); if (m) return [null, tenThu(m[2], +m[3]), m[1] === '1' ? 'Phe địch' : 'Đội mình']; const h = QUA[k] || BAU[k]; return h ? [k, h.ten, moHT(h) + '.'] : null; }

// ---- giữ tay để đọc tên ---- nằm chung mảng với vùng chạm nên thay màn hay mở bảng là tự hết
let BONG = null;
function goi(x, y, w, h, ten, cau, ic) { if (!ten) return; const z = { x, y, w, h, ten, cau, ic }; if (scrollNow) { z.y -= scrollNow.y; z.clip = scrollNow; } (zones.goi || (zones.goi = [])).push(z); }
const goiTai = (x, y) => { const l = zones.goi || []; for (let i = l.length - 1; i >= 0; i--) if (inZ(l[i], x, y)) return l[i]; return null; };
function hienBong(z, giu) { BONG = { ten: z.ten, cau: z.cau, ic: z.ic, x: z.x + z.w / 2, y: z.y, h: z.h, t: 0, giu }; say(z.ten + (z.cau ? '. ' + z.cau : '')); nudge(2600); }
// tay giữ yên một lúc: chỗ đó có xử lý giữ riêng (như xem mô tả kỹ năng) hoặc có tên thì hiện, và lần nhấc tay này không tính là bấm
function giuTay(p) { if (P !== p || p.moved || p.dragging || p.z && p.z.cham) return; if (p.z && p.z.giu) { p.da = 1; p.giu = 1; pressed = null; try { p.z.giu(p.x, p.y); } catch (e) { vuong(e); } nudge(400); return; } const z = goiTai(p.x, p.y) || (p.z && p.z.ten ? p.z : null); if (!z) return; p.da = 1; pressed = null; hienBong(z, 1); }
function veBong(dt) {
  const b = BONG; if (!b) return; b.t += dt; if (b.giu && !P) { b.giu = 0; b.t = Math.max(b.t, 160); b.het = b.t + 700; } const het = b.giu ? 1e9 : b.het || (b.het = 1900); if (b.t > het) { BONG = null; return; } if (b.giu) nudge(300);
  const z1 = chuMin(14.5), z2 = chuMin(12.5), tw1 = tw_(b.ten, z1, 'x'), rong = Math.min(290, W - 40), ls = b.cau ? lines(b.cau, rong, z2, 'b') : [], ic = b.ic ? 30 : 0, w = Math.min(Math.max(tw1 + ic, ...ls.map(l => tw_(l, z2, 'b')), 34), rong + 6) + 24, h = 15 + z1 * 1.2 + ls.length * z2 * 1.32 + (ls.length ? 2 : 0), x = clamp(b.x - w / 2, 6, W - w - 6), k = Math.min(1, b.t / 110) * Math.min(1, (het - b.t) / 160); let y = b.y - h - 12; const duoi = y < 4; if (duoi) y = Math.min(b.y + b.h + 12, H - h - 4);
  G.save(); G.globalAlpha = clamp(k, 0, 1); rr(x + 1, y + 4, w, h, 11, 'rgba(8,14,18,.4)'); const mx = clamp(b.x, x + 16, x + w - 16); G.beginPath(); if (duoi) { G.moveTo(mx - 8, y + 2); G.lineTo(mx, y - 8); G.lineTo(mx + 8, y + 2); } else { G.moveTo(mx - 8, y + h - 2); G.lineTo(mx, y + h + 8); G.lineTo(mx + 8, y + h - 2); } G.closePath(); G.lineJoin = 'round'; G.lineWidth = 4; G.strokeStyle = GOLD; G.stroke(); rr(x, y, w, h, 11, INK, GOLD, 2.2); G.fillStyle = INK; G.fill(); G.beginPath(); if (duoi) { G.moveTo(mx - 8, y + 3); G.lineTo(mx, y - 6); G.lineTo(mx + 8, y + 3); } else { G.moveTo(mx - 8, y + h - 3); G.lineTo(mx, y + h + 6); G.lineTo(mx + 8, y + h - 3); } G.fill();
  if (ic) ico(G, b.ic, x + 9, y + 5, 24); tx(b.ten, x + 12 + ic, y + 8 + z1 * .55, z1, '#ffe9a3', { max: w - 22 - ic }); ls.forEach((l, i) => tx(l, x + 12, y + 11 + z1 * 1.2 + z2 * 1.32 * (i + .5), z2, PAPER, { f: 'b' })); G.restore();
}

// ---- nút luôn hiện tên khi đủ chỗ (bỏ cơ chế giấu tên theo QUEN) ----
let quenM = null, quenL = null;
function nhanMoi() { return true; }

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
/* Hàng tab: luôn hiện hình kèm tên trên mọi tab; chật thì dùng tên ngắn (d.tat), thu cỡ chữ tới chuMin(12) hoặc xếp số xuống dưới tên.
   ds: [{ id, k, ten, tat, on, fn, so (chữ nhỏ sau hình, như '2/18'), mo (nền khi mở), chu (màu chữ khi mở), nen, dis, cham }]. o: h, max, khe, deu = 1. Trả về bề ngang đã dùng */
function hangTab(x, y, ds, o = {}) {
  const h = o.h || 34, z0 = Math.min(h * .72, 26), khe = o.khe == null ? 6 : o.khe, max = o.max || 1e9, nho = chuMin(12);
  let cs = 13.5, z = z0, tat = 0, stack = 0;
  const tenC = d => tat && d.tat ? d.tat : d.ten;
  const wc = (d, csz, iz, st) => {
    const t = tenC(d), lt = t ? tw_(t, csz) : 0, ls = d.so ? tw_(d.so, Math.max(nho, csz - .5)) : 0;
    if (st && lt && ls) return Math.max(44, 14 + iz + Math.max(lt, ls) + 5);
    return Math.max(44, 16 + iz + (lt ? lt + 5 : 0) + (ls ? ls + 4 : 0));
  };
  const tong = l => l.reduce((a, b) => a + b, 0) + khe * (ds.length - 1);
  let ws = ds.map(d => wc(d, cs, z, 0));
  if (tong(ws) > max) { tat = 1; ws = ds.map(d => wc(d, cs, z, 0)); }
  if (tong(ws) > max) { cs = nho; z = Math.min(h * .6, 20); ws = ds.map(d => wc(d, cs, z, 0)); }
  if (tong(ws) > max && h >= 32) { stack = 1; ws = ds.map(d => wc(d, cs, z, 1)); }
  const totW = tong(ws);
  if (totW > max && totW > 0) { const sc = (max - khe * (ds.length - 1)) / ws.reduce((a, b) => a + b, 0); ws = ws.map(w => Math.max(38, w * sc)); }
  const cong = o.deu && max < 1e8 ? Math.max(0, (max - tong(ws)) / ds.length) : 0; let X = x;
  ds.forEach((d, i) => {
    const w = ws[i] + cong, label = tenC(d), nen = d.on ? d.mo || GOLD : d.nen || '#2b5560', mau = d.on ? d.chu || INK : '#fff', dn = isP(d.id) ? 1.5 : 0;
    rr(X, y + dn, w, h, 11, nen, INK, 2.5); if (d.on && !d.dis) veTuyetNut(X, y + dn, w, h, 11, .72);
    G.save(); if (d.dis) G.globalAlpha = .55;
    const iz = Math.min(z, Math.max(16, w - 12));
    if (stack && label && d.so) {
      const tw1 = Math.max(18, w - iz - 14), q = X + Math.max(5, (w - (iz + 4 + Math.min(Math.max(tw_(label, cs), tw_(d.so, nho)), tw1))) / 2);
      ico(G, hinhBT(d.k), q, y + dn + (h - iz) / 2, iz);
      tx(label, q + iz + 4, y + dn + h * .33, cs, mau, { max: tw1 });
      tx(d.so, q + iz + 4, y + dn + h * .74, nho, mau, { max: tw1 });
    } else {
      const szSo = Math.max(nho, cs - .5), sw = d.so ? tw_(d.so, szSo) : 0, maxT = Math.max(16, w - iz - 14 - (sw ? sw + 4 : 0)), lw = label ? Math.min(tw_(label, cs), maxT) : 0;
      const rong = iz + (lw ? lw + 5 : 0) + (sw ? sw + 4 : 0); let q = X + Math.max(5, (w - rong) / 2);
      ico(G, hinhBT(d.k), q, y + dn + (h - iz) / 2, iz); q += iz;
      if (label) { tx(label, q + 5, y + dn + h / 2, cs, mau, { max: maxT }); q += lw + 5; }
      if (d.so) tx(d.so, q + 4, y + dn + h / 2, szSo, mau);
    }
    G.restore();
    if (d.cham) { G.beginPath(); G.arc(X + w - 5, y + 5, 5.5, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 2; G.strokeStyle = INK; G.stroke(); }
    zone(d.id, X - khe / 2, y - 6, w + khe, h + 12, d.fn, { snd: d.snd == null ? 'lat' : d.snd, ten: d.ten + (d.so ? ' ' + d.so : ''), cau: d.cau, ic: hinhBT(d.k) });
    X += w + khe;
  });
  return X - x - khe;
}
// nút vuông nhỏ chỉ có hình. o: c nền, on đang bật, ten, cau, so (góc dưới phải), cham (chấm vàng), mo (mờ đi), snd
function nutHinh(id, x, y, z, k, fn, o = {}) { const d = isP(id) ? 2 : 0, c = o.on ? GOLD : o.c || '#2b6a78', b = BTG[k] || [k, o.ten || '']; rr(x, y + 3, z, z, z * .28, shade(c, -.4), INK, 2.5); rr(x, y + d, z, z, z * .28, c, INK, 2.5); veTuyetNut(x, y + d, z, z, z * .28, .75); G.save(); if (o.mo) G.globalAlpha = .5; ico(G, b[0], x + z * .15, y + d + z * .15, z * .7); G.restore(); if (o.so != null) { const s = String(o.so), w = tw_(s, 12) + 9; rr(x + z - w + 4, y + z - 13 + d, w, 17, 8, INK); tx(s, x + z - w / 2 + 4, y + z - 4.5 + d, 12, '#fff', { al: 'center' }); } if (o.cham) { G.beginPath(); G.arc(x + z - 3, y + 3, 5.5, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 2; G.strokeStyle = INK; G.stroke(); } const p = Math.max(4, (44 / Math.min(1, U) - z) / 2); zone(id, x - p, y - p, z + p * 2, z + p * 2 + 3, fn, { snd: o.snd, ten: o.ten || b[1], cau: o.cau || b[2], ic: b[0] }); }
// nhãn cấp: hai mũi tên lên và con số
function nhanCap(x, y, lv, s = 13, o = {}) { const w = s * 1.15 + tw_(lv, s) + 11, h = s + 8; rr(x, y, w, h, 7, o.c || INK, o.v || null, 2); ico(G, 'i_cap', x + 4, y + h / 2 - s * .57, s * 1.14); tx(lv, x + 6 + s * 1.15, y + h / 2, s, o.col || '#fff'); if (o.goi !== 0) goi(x - 3, y - 3, w + 6, h + 6, 'Cấp ' + lv, o.boss ? 'Trùm, nhiều máu hơn' : null, 'i_cap'); return w; }

// ---- số liệu thành dòng gọn (ưu tiên chữ rõ nghĩa, chỉ giữ tối đa 1 biểu tượng đơn dễ hiểu) ----
const bhHK = { mau: v => `{mau}+${v}%`, thu: v => `Giáp/Kháng +${v}%`, toc: v => `{toc}+${v}%`, cong: v => `Công/Phép +${v}%`, chi: v => `{chi}+${v}%`, khien: v => `{khien}${v}%`, nang: v => `{no}+${v}`, hoi: v => `Hồi ${v}%/lượt`, giam: v => `Giảm ST ${v}%` };
const bhSuu = t => t ? [t.mau && `Máu +${t.mau}`, t.cong && `Công/Phép +${t.cong}`, t.thu && `Giáp/Kháng +${t.thu}`, t.toc && `Tốc +${t.toc}`].filter(Boolean).join(' · ') : '';
// mọi thứ một con được cộng riêng từ duyên: them là { mau: 4, ... }
const bhSuc = b => Object.keys(HK).filter(k => b.them && b.them[k]).map(k => bhHK[k](so(r2(b.them[k])))).join('  ');
const bhFx = l => l.map(m => { const [f, n] = m.length > 2 ? [m[0], m[2]] : m, c = m.length > 2 && m[1] < 100 ? m[1] + '% ' : ''; return `${c}${FX[f].ten} ${n}L`; });
const BH_AI = { e: 'dich', E: 'dich3', 2: 'dich2', a: 'ban', A: 'ban3', s: 'minh' }, bhAi = to => '{' + (BH_AI[to] || 'ngau') + '}';
// các ý chính của một kỹ năng: chỉ hiện 1–3 biểu tượng tính năng chính, không kèm số hay chữ (bấm/giữ để đọc đủ lời)
function bhKN(k, dang = 1) {
  const d = (typeof knEff === 'function' && dang === 2) ? knEff(k, 2) : KN[k], ic = [];
  const add = t => { if (t && !ic.includes(t)) ic.push(t); };
  for (const c of csCua(d).slice(0, d.suc ? 2 : 1)) if (d.suc) add('{' + CS[c].ic + '}');
  if (d.hoi || d.hoiT || d.hoiM || d.hoiY) add('{hoi}');
  if (d.khien || d.khienT) add('{khien}');
  for (const f of ['hen', 'khoa', 'che']) if (d[f]) add('{f_' + f + '}');
  for (const [f] of d.gay || []) add('{f_' + f + '}');
  for (const [f] of d.cho || []) add('{f_' + f + '}');
  for (const [f] of d.tu || []) add('{f_' + f + '}');
  if (d.sach) add('{sach}');
  if (d.pha || d.tan) add('{pha}');
  if (d.nhanh) add('{dau}');
  if (d.day) add('{cuoi}');
  if (d.cuop_tot || d.lan_xau || d.keo || d.chuyen || d.no_xau) add('{xau}');
  if (d.no || d.noM || d.cuop) add('{no}');
  if (d.hut) add('{hut}');
  if (d.chi) add('{chi}');
  if (d.xuyen) add('{xuyen}');
  if (d.ket) add('{ket}');
  if (d.dang) add('{doi}');
  if (d.bay) add('{xau}');
  if (d.rut || d.rutB) add('{luot}');
  if (!ic.length) add('{kn_}');
  return [ic.slice(0, 3).join(' ')];
}
// tác dụng của quà quê, bảo vật: chỉ hiện 1–3 biểu tượng tính năng chính, không kèm số hay chữ
function bhHT(d) {
  const ic = [], add = t => { if (t && !ic.includes(t)) ic.push(t); };
  if (d.dung) add('{song}');
  if (d.hoi) add('{hoi}');
  if (d.khien) add('{khien}');
  if (d.sach) add('{sach}');
  if (d.no) add('{no}');
  if (d.mat) add('{sat}');
  for (const [f] of [...(d.cho || []), ...(d.gay || [])]) add('{f_' + f + '}');
  if (d.day) add('{cuoi}');
  if (!ic.length) add('{tui}');
  return ic.slice(0, 3).join(' ');
}
// món đồ: từng dòng chỉ số, và biểu tượng tính năng chính của thưởng bộ 2 món / 3 món (giữ tay hoặc chạm để đọc đủ)
const bhDo = g => gearLines(g).map(([k, v]) => bhHK[k](so(v)));
const bhBo = {
  rom: ['{sat}', '{sat}'],
  gom: ['{mau}', '{khien}'],
  bac: ['{toc}', '{chi}'],
  luavan: ['{giap}', '{hoi}'],
  suong: ['{xau}', '{sat}'],
  dong: ['{cong}', '{hoi}'],
};
// giá phải trả: { xu, mai, ho, la }
const bhGia = o => ['xu', 'mai', 'ho'].filter(k => o[k]).map(k => `{${k}}${o[k]}`).join(' ');
