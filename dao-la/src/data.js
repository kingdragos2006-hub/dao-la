// ===== Đảo Lá: dữ liệu (12 hệ cân bằng, thẻ, thú, trang bị, ải) =====
// Bảng 12 hệ đọc theo hệ ĐÁNH: khac ×1.25 (khắc cả 2 hệ ×2), khang ×0.8 (bị cả 2 hệ kháng ×0.5), 1 khắc 1 kháng ×1, chỉ cần 1 hệ vô hiệu là ×0.
// Tổng đúng 144 cặp: 39 khắc, 35 kháng, 4 vô hiệu, 66 trung tính; chênh lệch công/thủ của mọi hệ đều nhỏ hơn 5%.
const BANG_HE = {
  lua:  { ten: 'Lửa',  khac: ['co', 'bang', 'sat'],         khang: ['lua', 'nuoc', 'dem'],       vo: [] },
  nuoc: { ten: 'Nước', khac: ['lua', 'dat', 'doc'],         khang: ['nuoc', 'co', 'bang'],       vo: [] },
  co:   { ten: 'Cỏ',   khac: ['nuoc', 'dat', 'via'],        khang: ['lua', 'co', 'doc'],         vo: [] },
  dat:  { ten: 'Đất',  khac: ['lua', 'dien', 'sat'],        khang: ['co', 'bang'],               vo: ['gio'] },
  dien: { ten: 'Điện', khac: ['nuoc', 'gio', 'sat', 'dem'], khang: ['dien', 'via'],              vo: ['dat'] },
  gio:  { ten: 'Gió',  khac: ['co', 'doc', 'vo'],           khang: ['dien', 'dat', 'lua', 'sat'],vo: [] },
  bang: { ten: 'Băng', khac: ['nuoc', 'dat', 'gio'],        khang: ['lua', 'bang', 'vo'],        vo: [] },
  sat:  { ten: 'Sắt',  khac: ['bang', 'gio', 'via'],        khang: ['lua', 'nuoc', 'dien', 'vo'],vo: [] },
  doc:  { ten: 'Độc',  khac: ['co', 'vo', 'via', 'dem'],    khang: ['doc', 'dat'],               vo: ['sat'] },
  vo:   { ten: 'Võ',   khac: ['bang', 'sat', 'dem', 'dat'], khang: ['gio', 'doc'],               vo: ['via'] },
  via:  { ten: 'Vía',  khac: ['vo', 'dien', 'dem'],         khang: ['co', 'sat', 'nuoc', 'via'], vo: [] },
  dem:  { ten: 'Đêm',  khac: ['lua', 'via', 'bang'],        khang: ['dem', 'vo', 'doc'],         vo: [] },
};
const HE_IDS = Object.keys(BANG_HE);
const EL = {
  lua:  { ten: 'Lửa',  c: '#dd4a2a', d: '#8c2415', l: '#f9c089', vi: 'Lửa khắc Cỏ, Băng, Sắt' },
  nuoc: { ten: 'Nước', c: '#2f7fb8', d: '#174a73', l: '#a9d8ea', vi: 'Nước khắc Lửa, Đất, Độc' },
  co:   { ten: 'Cỏ',   c: '#4a9a45', d: '#24592c', l: '#c4e09a', vi: 'Cỏ khắc Nước, Đất, Vía' },
  dat:  { ten: 'Đất',  c: '#a86a3a', d: '#623a1f', l: '#e6c497', vi: 'Đất khắc Lửa, Điện, Sắt; vô hiệu với Gió' },
  dien: { ten: 'Điện', c: '#e3a512', d: '#8a5a06', l: '#fbe58d', vi: 'Điện khắc Nước, Gió, Sắt, Đêm; vô hiệu với Đất' },
  gio:  { ten: 'Gió',  c: '#4fa79b', d: '#236058', l: '#c9ece0', vi: 'Gió khắc Cỏ, Độc, Võ' },
  bang: { ten: 'Băng', c: '#54b7d6', d: '#236c88', l: '#cdeff8', vi: 'Băng khắc Nước, Đất, Gió' },
  sat:  { ten: 'Sắt',  c: '#6f8596', d: '#3c4c59', l: '#cfdbe3', vi: 'Sắt khắc Băng, Gió, Vía' },
  doc:  { ten: 'Độc',  c: '#8e49a8', d: '#52226b', l: '#dfb9ef', vi: 'Độc khắc Cỏ, Võ, Vía, Đêm; vô hiệu với Sắt' },
  vo:   { ten: 'Võ',   c: '#bf4337', d: '#73211b', l: '#f2b8ad', vi: 'Võ khắc Băng, Sắt, Đêm, Đất; vô hiệu với Vía' },
  via:  { ten: 'Vía',  c: '#6558a6', d: '#362c68', l: '#cbc4ef', vi: 'Vía khắc Võ, Điện, Đêm' },
  dem:  { ten: 'Đêm',  c: '#494258', d: '#241f30', l: '#c8c1d4', vi: 'Đêm khắc Lửa, Vía, Băng' },
};
const el1 = (a, d) => {
  if (!a || !d || !BANG_HE[a]) return 1;
  const b = BANG_HE[a];
  return b.vo.includes(d) ? 0 : b.khac.includes(d) ? 1.25 : b.khang.includes(d) ? 0.8 : 1;
};
const elMul = (a, d1, d2) => {
  if (!a || !d1) return 1;
  const m1 = el1(a, d1), m2 = d2 && d2 !== d1 ? el1(a, d2) : 1;
  if (m1 === 0 || m2 === 0) return 0;
  const k = (m1 > 1 ? 1 : 0) + (m2 > 1 ? 1 : 0), g = (m1 < 1 ? 1 : 0) + (m2 < 1 ? 1 : 0);
  if (k === 2) return 2;
  if (g === 2) return 0.5;
  if (k === 1 && g === 1) return 1;
  return k ? 1.25 : g ? 0.8 : 1;
};
const HE_UU = ['nuoc', 'lua', 'co', 'dat', 'dien', 'gio'];
const heCo = () => {
  const s = new Set();
  for (const id in SPECIES) { const sp = SPECIES[id]; if (sp.el) s.add(sp.el); if (sp.el2) s.add(sp.el2); }
  return [...HE_UU.filter(e => s.has(e)), ...HE_IDS.filter(e => s.has(e) && !HE_UU.includes(e))];
};
const heThu = (d1, d2, ds = HE_IDS) => {
  const o = { khac2: [], khac: [], khang: [], khang2: [], vo: [] };
  for (const a of ds) {
    const m = elMul(a, d1, d2);
    if (m === 0) o.vo.push(a);
    else if (m >= 2) o.khac2.push(a);
    else if (m > 1) o.khac.push(a);
    else if (m <= 0.5) o.khang2.push(a);
    else if (m < 1) o.khang.push(a);
  }
  return o;
};
const heChong = (d1, d2) => heCo().filter(a => elMul(a, d1, d2) > 1).sort((a, b) => elMul(b, d1, d2) - elMul(a, d1, d2));
const heBT = e => 'he_' + e;

// Áp dụng: ai chịu tác dụng của luật, hiệu ứng, bị động, bộ đồ, quà, bảo vật
const AP = {
  ca2:   { ten: 'Cả hai bên',        phe: 'ca2',  c: '#5b3f8c', bg: '#e4dcf4' },
  minh:  { ten: 'Đội mình',          phe: 'minh', c: '#276497', bg: '#d4e8f7' },
  dich:  { ten: 'Phe địch',          phe: 'dich', c: '#a83a28', bg: '#f6d5cd' },
  con:   { ten: 'Chỉ bản thân',       phe: 'con',  c: '#6e4e26', bg: '#efe2c6' },
  dong:  { ten: 'Một đồng đội',      phe: 'minh', c: '#276497', bg: '#d4e8f7' },
  trung: { ten: 'Kẻ địch trúng đòn', phe: 'dich', c: '#a83a28', bg: '#f6d5cd' },
  loc:   { ten: 'Có điều kiện',      phe: 'ca2',  c: '#7a4a08', bg: '#f5e4bc' },
};
const netChu = (s, dich) => String(s || '').replace(/\{ta\}|\{dich\}/g, (m, i) => {
  const t = m === '{ta}' ? (dich ? 'phe địch' : 'đội mình') : (dich ? 'đội mình' : 'địch');
  return !i || /[.!?]\s+$/.test(s.slice(0, i)) ? t[0].toUpperCase() + t.slice(1) : t;
});
function apInfo(o, dich) {
  const k = o && o.ap || 'ca2';
  if (k === 'loc') {
    const p0 = o.apP || 'ca2', phe = dich && p0 === 'minh' ? 'dich' : dich && p0 === 'dich' ? 'minh' : p0;
    const b = AP[phe] || AP.loc;
    return { k, ten: netChu(o.apT || AP.loc.ten, dich), phe, c: p0 === 'ca2' ? AP.loc.c : b.c, bg: p0 === 'ca2' ? AP.loc.bg : b.bg };
  }
  if (dich) {
    if (k === 'minh') return Object.assign({ k: 'dich' }, AP.dich);
    if (k === 'dong') return { k: 'dong', ten: 'Một kẻ địch', phe: 'dich', c: AP.dich.c, bg: AP.dich.bg };
    if (k === 'dich') return Object.assign({ k: 'minh' }, AP.minh);
    if (k === 'trung') return { k: 'trung', ten: AP.trung.ten, phe: 'minh', c: AP.minh.c, bg: AP.minh.bg };
  }
  return Object.assign({ k }, AP[k] || AP.ca2);
}

// Hiệu ứng
const FX = {
  bong:  { ten: 'Bỏng',     muc: 6, xau: 1, ap: 'con', mo: 'Mục tiêu đang bị Bỏng mất {m} máu tối đa cuối mỗi lượt của mình (xuyên qua khiên)' },
  uot:   { ten: 'Ướt',      xau: 1, ap: 'con', mo: 'Mục tiêu đang bị Ướt được dập tắt ngay Bỏng và nhận thêm 30% sát thương từ đòn hệ Điện' },
  te:    { ten: 'Tê',       don: 'mien', xau: 1, ap: 'con', mo: 'Mục tiêu đang bị Tê mất lượt kế tiếp; sau đó miễn Tê và Ngủ gật trong 2 lượt' },
  ngu:   { ten: 'Ngủ gật',  don: 'mien', xau: 1, ap: 'con', mo: 'Mục tiêu đang Ngủ gật mất lượt cho đến khi tự tỉnh, nhưng bị đánh trúng là tỉnh ngay' },
  cham:  { ten: 'Chậm',     muc: 35, tang: 2, tran: 45, xau: 1, ap: 'con', mo: 'Mục tiêu đang bị Chậm giảm {m} Tốc, lượt kế tiếp tới muộn hơn' },
  nut:   { ten: 'Nứt giáp', muc: 30, tang: 2, tran: 50, xau: 1, ap: 'con', mo: 'Mục tiêu đang bị Nứt giáp giảm {m} cả Giáp lẫn Kháng, khiến bản thân chịu đòn đau hơn' },
  cay:   { ten: 'Cay mắt',  muc: 25, tang: 2, tran: 40, xau: 1, ap: 'con', mo: 'Mục tiêu đang bị Cay mắt giảm {m} sát thương cho mọi đòn đánh ra' },
  nghen: { ten: 'Niêm Phong',    xau: 1, ap: 'con', mo: 'Mục tiêu đang bị Niêm Phong bị tạm khoá kỹ năng 2 và 3, chỉ dùng được đòn mở đầu và chiêu cuối' },
  hang:  { ten: 'Hăng',     muc: 30, tang: 2, tran: 50, ap: 'con', mo: 'Mục tiêu đang Hăng tăng {m} sát thương cho mọi đòn đánh ra' },
  nhanh: { ten: 'Lộng gió', muc: 30, tang: 2, tran: 40, ap: 'con', mo: 'Mục tiêu đang Lộng gió tăng {m} Tốc, lượt kế tiếp tới sớm hơn' },
  gong:  { ten: 'Chắn đòn', ap: 'con', mo: 'Mục tiêu đang Chắn đòn hút mọi đòn đơn của phe địch về phía bản thân' },
  ne:    { ten: 'Né',       don: 'nhat', ap: 'con', mo: 'Mục tiêu đang có Né tránh hoàn toàn 1 nhát đánh kế tiếp nhắm vào bản thân' },
  hoi:   { ten: 'Hồi',      muc: 8, tang: 2, tran: 12, ap: 'con', mo: 'Mục tiêu đang có Hồi tự hồi {m} máu tối đa cuối mỗi lượt của mình' },
  gai:   { ten: 'Dội đòn',  muc: 30, tang: 2, tran: 45, ap: 'con', mo: 'Mục tiêu đang Dội đòn phản lại {m} sát thương cho kẻ địch vừa đánh trúng bản thân' },
  doc:   { ten: 'Độc',      lop: 3, pc: 4, xau: 1, ap: 'con', mo: 'Mục tiêu đang bị Độc mất 4% máu tối đa cuối mỗi lượt cho mỗi lớp (xuyên qua khiên)' },
  khoa:  { ten: 'Khoá chiêu', don: 'doi', xau: 1, ap: 'con', mo: 'Mục tiêu đang bị Khoá chiêu không dùng lại được kỹ năng vừa dùng gần nhất' },
  hen:   { ten: 'Hẹn nổ',   don: 'thay', xau: 1, ap: 'con', mo: 'Mục tiêu đang bị Hẹn nổ sẽ chịu một đòn nữa khi hết lượt đếm, gỡ hiệu ứng xấu thì khỏi nổ' },
  che:   { ten: 'Được che', don: 'che', ap: 'con', mo: 'Mục tiêu đang Được che có một phần sát thương chuyển sang đồng đội đứng ra che' },
};
/* Luật cộng dồn: mọi chỗ hiện mô tả đều lấy chữ từ đây, máy cũng chạy theo đúng trường này. Không ghi gì: dính lại chỉ lấy số lượt dài hơn. muc: mức % mặc định; chiêu ghi mức riêng ở cuối, ví dụ cho ['hang', 2, 22], gây ['cham', 80, 2, 40].
   tang: cộng dồn tối đa mấy tầng, mỗi tầng từ một con khác nhau, có mức và số lượt riêng (u.tang), cộng thẳng rồi chặn ở tran. Có muc mà không có tang (Bỏng): giữ mức cao hơn kèm số lượt của chính nó. lop: số lớp tối đa, pc: % mỗi lớp.
   don: 'mien' vừa mất lượt thì không dính thêm, 'nhat' chỉ một nhát, 'doi' khoá chiêu vừa dùng gần nhất, 'thay' hẹn mới thay hẹn cũ, 'che' người che sau thay người trước */
const MAT_TRAN = 15, TANG_TRAN = 2; // mỗi lượt Bỏng, Độc và rét buốt cộng lại lấy tối đa mấy % máu; mọi phần tăng sát thương ngoài khắc hệ, chí mạng và Nắng gắt nhân lại tối đa mấy lần
const KHIEN_TRAN = 50, KEO_TRAN = 4; // khiên tối đa bằng bao nhiêu % máu tối đa; kỹ năng kéo dài hiệu ứng xấu tới tối đa mấy lượt
const donNgan = f => FX[f].lop ? `cộng dồn tối đa ${FX[f].lop} lớp` : FX[f].tang ? `cộng dồn ${FX[f].tang} lớp tới tối đa ${FX[f].tran}%` : 'không cộng dồn';
const donVan = f => { const e = FX[f]; return e.lop ? `Cộng dồn tối đa ${e.lop} lớp, mỗi lớp ${e.pc}%; dính thêm thì số lượt lấy cái dài hơn` : e.tang ? `Cộng dồn tối đa ${e.tang} lớp từ ${e.tang} con khác nhau, tổng tối đa ${e.tran}%; cùng một con ${e.xau ? 'gây' : 'cho'} lại thì chỉ làm mới lớp của nó` : 'Không cộng dồn: ' + ({ mien: 'đang mất lượt hoặc vừa mất lượt thì không dính thêm', nhat: 'nhận thêm vẫn chỉ tránh 1 nhát, số lượt lấy cái dài hơn', doi: 'dính lại thì chuyển sang khoá kỹ năng vừa dùng gần nhất', thay: 'hẹn mới thay hẹn cũ, số lượt lấy cái dài hơn', che: 'người che sau thay người che trước' }[e.don] || e.muc && 'dính lại thì giữ mức cao hơn kèm số lượt của chính nó, bằng mức nhau mới lấy số lượt dài hơn' || (e.xau ? 'dính lại' : 'nhận lại') + ' chỉ lấy số lượt dài hơn'); };
const moFx = (f, m) => m ? FX[f].mo.replace('{m}', m + '%') : FX[f].mo.includes('{m}') ? FX[f].mo.replace('{m} máu tối đa', 'máu').replace('{m} ', '') + ', mức tuỳ con gây ra' : FX[f].mo; // m: mức của lần này, không đưa thì nói chung
const tangOf = (u, f) => u.fx[f] && u.tang && u.tang[f] || []; // các tầng đang có: { ai, m: mức, n: số lượt, moi }
const mucOf = (u, f) => { if (!u.fx[f] || !FX[f].muc) return 0; const l = tangOf(u, f); if (!l.length) return FX[f].muc; let t = 0; for (const x of l) t += x.m; return Math.min(FX[f].tran || 99, t); }; // tổng mức đang có trên người, không có thì 0
const fxDu = (f, m) => moFx(f, m) + '. ' + donVan(f); // tác dụng kèm luật cộng dồn
const KHIEN_DON = `khiên cộng dồn tối đa ${KHIEN_TRAN}% máu tối đa`;
const tenThu = (id, evo) => SPECIES[id].ten[+evo || 0];

// Vai trò chủ đạo: mỗi dạng của mỗi con mang đúng một nhãn (chỉ để dễ hiểu và xếp đội, không đổi sức mạnh)
const VAI_TRO = {
  muinhon: { ten: 'Mũi Nhọn', c: '#c94331', mo: 'Dồn sát thương cao vào một mục tiêu.' },
  quetsan: { ten: 'Quét Sân', c: '#d17b1f', mo: 'Gây sát thương lên nhiều mục tiêu cùng lúc.' },
  phadam:  { ten: 'Phá Đám',  c: '#7b4aa8', mo: 'Gây hiệu ứng bất lợi làm địch chậm, yếu hoặc mất lượt.' },
  lachan:  { ten: 'Lá Chắn',  c: '#3c7a9c', mo: 'Che chắn, tạo khiên hoặc hút đòn thay cho cả đội.' },
  chamdan: { ten: 'Chăm Đàn', c: '#3f8f4d', mo: 'Hồi máu và gỡ hiệu ứng xấu giúp cả đội trụ lâu.' },
  tieplua: { ten: 'Tiếp Lửa', c: '#c99312', mo: 'Cộng nộ, tăng sát thương hoặc tăng Tốc cho cả đội.' },
};
const VT_IDS = Object.keys(VAI_TRO);
const vtBT = k => 'vt_' + k;
const vaiTroOf = (id, evo) => { const s = SPECIES[id]; return +evo === 2 && s.vt[1] ? s.vt[1] : !+evo && s.vt[2] || s.vt[0]; };

// Không con nào hơn con nào: mỗi con đúng DIEM_ST điểm chỉ số, máu tính 5 ăn 1, chỉ khác cách chia và cách đánh
const DIEM_ST = 1000, diemSt = v => v[0] / 5 + v[1] + v[2] + v[3] + v[4] + v[5];
const SPECIES = {
  cualo:   { ten: ['Cua Lò', 'Cua Nung'], el: 'lua', vt: ['muinhon', 'chamdan', 'muinhon'], st: [985, 206, 130, 185, 147, 135], bo: ['kepthan', 'cangdo', 'monaplo'], ult: 'nungchay', starter: 1,
    ta: 'Cõng cái bếp than trên lưng đi khắp bãi. Trời lạnh ai cũng muốn làm bạn, trời nóng thì không.' },
  thoiloi: { ten: ['Thòi Lòi', 'Thòi Buồm'], el: 'nuoc', vt: ['phadam', 'muinhon', 'muinhon'], st: [925, 194, 133, 156, 150, 182], bo: ['quaybun', 'phongvay', 'nhaytrieu'], ult: 'songbuom', starter: 1,
    ta: 'Cá mà thích đi bộ. Mắt thò lên trời để canh ai lại gần, thấy là lặn mất.' },
  mang:    { ten: ['Măng', 'Tre Già'], el: 'co', vt: ['chamdan', 'muinhon', 'chamdan'], st: [985, 115, 206, 165, 176, 141], bo: ['bemang', 'requan', 'nhumam'], ult: 'luytre', starter: 1,
    ta: 'Mọc sau một đêm mưa. Tre già măng mọc, nên nó cứ chờ tới lượt mình.' },
  vere:    { ten: ['Ve Rè', 'Ve Sấm'], el: 'dien', vt: ['muinhon', 'phadam', 'quetsan'], st: [840, 126, 209, 138, 156, 203], bo: ['rere', 'nhieusong', 'ranhe'], ult: 'samdau', starter: 1,
    ta: 'Kêu rè rè như loa hỏng. Hè tới là cả đảo khỏi ngủ trưa.' },
  nghe:    { ten: ['Nghê Con', 'Nghê Đình'], el: 'dat', vt: ['lachan', 'muinhon', 'lachan'], st: [1015, 182, 123, 200, 174, 118], bo: ['cangom', 'trungmat', 'giamsan'], ult: 'giucua', starter: 1,
    ta: 'Tượng đất nung giữ cổng, chán đứng yên nên đi chơi. Tối vẫn về đúng giờ.' },
  dieu:    { ten: ['Diều Sáo', 'Diều Bão'], el: 'gio', vt: ['phadam', 'tieplua', 'tieplua'], st: [865, 112, 218, 135, 153, 209], bo: ['quetduoi', 'thoidat', 'tiengsao'], ult: 'baove', starter: 1,
    ta: 'Đứt dây từ mùa hè năm nào, đậu lại đảo này. Gió lên là sáo tự kêu.' },
  culi:    { ten: ['Culi Than', 'Culi Hoả'], el: 'lua', vt: ['quetsan', 'phadam', 'muinhon'], st: [855, 135, 223, 150, 171, 150], bo: ['nemtan', 'vongkhoi', 'omthan'], ult: 'demruc',
    ta: 'Đi rất chậm, nhìn rất lâu. Ôm cục than cả ngày cho đỡ buồn tay.' },
  ngheo:   { ten: ['Nghé Đầm', 'Trâu Đầm'], el: 'nuoc', vt: ['lachan', 'muinhon', 'lachan'], st: [1105, 168, 135, 188, 182, 106], bo: ['hucnhe', 'dambun', 'nuocmat'], ult: 'trauve',
    ta: 'Đằm một buổi là nước ao đầy lên một gang. Không ai biết vì sao.' },
  de:      { ten: ['Dê Cuộn', 'Dê Sét'], el: 'dien', vt: ['muinhon', 'quetsan', 'muinhon'], st: [855, 203, 138, 153, 147, 188], bo: ['huccuon', 'vachda', 'napsung'], ult: 'setsung',
    ta: 'Sừng quấn như cuộn dây đồng. Leo vách càng cao thì sừng càng nổ lách tách.' },
  co:      { ten: ['Cò Nón', 'Cò Quai Thao'], el: 'gio', vt: ['muinhon', 'chamdan', 'muinhon'], st: [795, 200, 135, 138, 153, 215], bo: ['mo', 'saicanh', 'nghiengnon'], ult: 'muathao',
    ta: 'Đội nón đứng một chân giữa ruộng, tưởng bù nhìn. Tới gần mới biết nó đang nhìn mình.' },
  chung:   { ten: ['Bé Chưng', 'Cụ Chưng'], el: 'co', vt: ['lachan', 'muinhon', 'lachan'], st: [1160, 194, 112, 182, 177, 103], bo: ['lanvuong', 'buoclat', 'goila'], ult: 'mobanh',
    ta: 'Vuông vức, buộc bốn dây, thơm mùi lá. Rất ghét bị rủ đi luộc.' },
  rua:     { ten: ['Rùa Bia', 'Rùa Bảng Vàng'], el: 'dat', vt: ['tieplua', 'lachan', 'lachan'], st: [1060, 182, 138, 206, 171, 91], bo: ['dapmai', 'khacten', 'biado'], ult: 'bangvang',
    ta: 'Đội tấm bia ghi tên người đỗ. Mùa thi được xoa đầu nhiều tới mòn cả trán.' },
  nieu:    { ten: ['Niêu Con', 'Niêu Đầy'], el: 'lua', vt: ['chamdan', 'muinhon', 'chamdan'], st: [1000, 124, 191, 171, 179, 135], bo: ['govung', 'phahoi', 'xoicom'], ult: 'daynieu',
    ta: 'Niêu cơm bằng nắm tay mà ăn mãi không hết. Lúc nào cũng hỏi đã ăn gì chưa.' },
  den:     { ten: ['Đèn Xếp', 'Đèn Kéo Quân'], el: 'lua', vt: ['quetsan', 'tieplua', 'quetsan'], st: [900, 112, 235, 138, 156, 179], bo: ['xepgiay', 'bongngua', 'thapnen'], ult: 'demram',
    ta: 'Gấp lại thì mỏng dính, thắp lên là cả đoàn quân chạy vòng vòng trong bụng.' },
  thung:   { ten: ['Thúng Chai', 'Thuyền Mắt'], el: 'nuoc', vt: ['lachan', 'tieplua', 'lachan'], st: [1075, 176, 121, 188, 171, 129], bo: ['maicheo', 'upthung', 'lacthung'], ult: 'matthuyen',
    ta: 'Thuyền tròn nên đi đâu cũng xoay vòng. Vẽ thêm đôi mắt vào thì biết đường về.' },
  muc:     { ten: ['Mực Nghiên', 'Mực Ông Đồ'], el: 'nuoc', vt: ['muinhon', 'quetsan', 'muinhon'], st: [880, 124, 221, 141, 179, 159], bo: ['chammuc', 'xinchu', 'vaymuc'], ult: 'muabut',
    ta: 'Mười cái tua cầm mười cây bút mà chữ vẫn xấu. Tết nào cũng ngồi vỉa hè cho chữ.' },
  chuoi:   { ten: ['Bắp Chuối', 'Buồng Chuối'], el: 'co', vt: ['quetsan', 'phadam', 'quetsan'], st: [940, 185, 141, 162, 159, 165], bo: ['nemvo', 'votron', 'quatla'], ult: 'rungbuong',
    ta: 'Chúi đầu xuống đất từ lúc sinh ra. Chặt hôm trước, hôm sau lại nhú.' },
  trau:    { ten: ['Trầu Têm', 'Trầu Phượng'], el: 'co', vt: ['chamdan', 'muinhon', 'chamdan'], st: [970, 106, 217, 147, 168, 168], bo: ['quetvoi', 'caymoi', 'moitrau'], ult: 'canhphuong',
    ta: 'Mở lời hộ mọi câu chuyện. Môi lúc nào cũng đỏ mà nhất quyết không nhận là tô son.' },
  loa:     { ten: ['Loa Con', 'Loa Phường'], el: 'dien', vt: ['tieplua', 'phadam', 'tieplua'], st: [880, 121, 206, 150, 162, 185], bo: ['aloalo', 'tiendien', 'namgio'], ult: 'caphuong',
    ta: 'Đúng 5 giờ sáng là cả xóm biết tên nó. Chưa ai tìm ra công tắc.' },
  coc:     { ten: ['Cóc Tía', 'Cậu Ông Trời'], el: 'dien', vt: ['muinhon', 'quetsan', 'quetsan'], st: [1045, 191, 135, 176, 171, 118], bo: ['luoidai', 'nghienrang', 'trongtroi'], ult: 'kientroi',
    ta: 'Nghiến răng một cái là trời mưa. Đừng đánh nó, người nhà nó ở trên cao.' },
  heo:     { ten: ['Heo Đất', 'Heo Vàng'], el: 'dat', vt: ['quetsan', 'lachan', 'quetsan'], st: [1090, 191, 118, 185, 170, 118], bo: ['uimom', 'boong', 'lanlongloc'], ult: 'dapheo',
    ta: 'Bụng kêu leng keng. Ai cũng hứa cuối năm mới đập, chưa ai giữ lời.' },
  coi:     { ten: ['Cối Đá', 'Cối Đại'], el: 'dat', vt: ['muinhon', 'muinhon', 'muinhon'], st: [1015, 200, 117, 212, 156, 112], bo: ['nghienhat', 'xayhai', 'dethot'], ult: 'xaytoiben',
    ta: 'Nhai chậm, nhai kỹ, nhai cả ngày. Cho đậu vào là ra sữa đậu.' },
  mocau:   { ten: ['Mo Cau', 'Quạt Mo'], el: 'gio', vt: ['phadam', 'lachan', 'phadam'], st: [910, 109, 212, 147, 156, 194], bo: ['phephay', 'quatnguoc', 'keomo'], ult: 'chintrau',
    ta: 'Hồi bé làm xe kéo, lớn lên làm quạt. Phú ông xin đổi ba bò chín trâu, nó lắc.' },
  lac:     { ten: ['Lạc Non', 'Chim Lạc'], el: 'gio', vt: ['tieplua', 'quetsan', 'tieplua'], st: [840, 194, 141, 147, 153, 197], bo: ['modong', 'luonvong', 'trongdong'], ult: 'danchim',
    ta: 'Bay ra từ mặt trống đồng, quên đường về. Đi tới đâu đồng kêu tới đó.' },
};
const SP_IDS = Object.keys(SPECIES);
const EVO_LV = 8, LV_CAP = 30, EVO_MUL = 1.2, GIA_LON = 3; // GIA_LON: hổ phách để tiến hoá, con nào cũng vậy
// Bộ 6 thẻ: thẻ gốc x3 (x2 sau tiến hoá), hai thẻ còn lại, và thẻ lớn sau tiến hoá
const ultOf = (id, evo) => +evo && SPECIES[id]['ult' + +evo] || SPECIES[id].ult;
// Câu mô tả các loại cộng thêm của Duyên (data3.js)
const HK = { mau: v => 'Máu +' + v + '%', thu: v => 'Giáp và Kháng +' + v + '%', toc: v => 'Tốc +' + v + '%', cong: v => 'Công và Phép +' + v + '%', chi: v => 'Tỉ lệ chí mạng +' + v + '%',
  khien: v => 'Vào trận có khiên ' + v + '% máu tối đa', nang: v => 'Vào trận có sẵn ' + v + ' nộ', hoi: v => 'Đầu lượt của nó hồi ' + v + '% máu tối đa', giam: v => 'Ăn đòn nhẹ hơn ' + v + '%' };
// Trang bị
const SLOT = {
  vong: { ten: 'Vòng', mains: ['cong'] },
  ao:   { ten: 'Áo', mains: ['mau', 'thu'] },
  guoc: { ten: 'Guốc', mains: ['toc'] },
};
const LINE = {
  cong: { ten: 'Công và Phép', b: 6, up: 1.5 }, mau: { ten: 'Máu', b: 7, up: 1.7 }, thu: { ten: 'Giáp và Kháng', b: 8, up: 1.9 },
  toc: { ten: 'Tốc', b: 5, up: 1.1 }, chi: { ten: 'Chí mạng', b: 5, up: 0 },
};
// a: vùng bắt đầu rơi
const SETS = {
  rom: { ten: 'Lửa Rơm', c: '#dd4a2a', ap: 'con', v2: 2, v3: 4, h2: 'Bản thân tăng 2% sát thương đánh ra', h3: 'Trong 2 lượt đầu của bản thân, tăng thêm 4% sát thương đánh ra', a: 0 },
  gom: { ten: 'Gốm Cổ', c: '#a86a3a', ap: 'con', v2: 2, v3: 3, h2: 'Bản thân tăng 2% máu tối đa', h3: 'Vào trận, bản thân có sẵn khiên bằng 3% máu tối đa', a: 0 },
  bac: { ten: 'Gió Bấc', c: '#4fa79b', ap: 'con', v2: 3, v3: 5, h2: 'Bản thân tăng 3% Tốc', h3: 'Bản thân tăng 5% tỉ lệ chí mạng', a: 0 },
  luavan: { ten: 'Lụa Vân', c: '#c75f8f', ap: 'con', v2: 2, v3: 1, h2: 'Bản thân tăng 2% Giáp và Kháng', h3: 'Cuối mỗi lượt, bản thân tự hồi 1% máu tối đa', a: 1 },
  suong: { ten: 'Sương Muối', c: '#6f8fc4', ap: 'con', v2: 5, v3: 6, h2: 'Bản thân tăng 5% tỉ lệ gây hiệu ứng xấu', h3: 'Bản thân gây thêm 6% sát thương lên kẻ địch đang dính hiệu ứng xấu', a: 1 },
  dong: { ten: 'Đồng Đen', c: '#5c6b4a', ap: 'con', v2: 2, v3: 4, h2: 'Bản thân tăng 2% Công và Phép', h3: 'Mỗi lần bản thân hạ gục một kẻ địch, hồi ngay 4% máu tối đa', a: 2 },
};
const QUAL = { 1: { ten: 'Thường', c: '#7d8a8c' }, 2: { ten: 'Khá', c: '#2f7fb8' }, 3: { ten: 'Quý', c: '#8b4cb8' }, 4: { ten: 'Hiếm', c: '#d99a12' }, 5: { ten: 'Báu', c: '#c8362c' } };
const QUAL_MAX = 5, BAU_MOC = 40;
// GEAR_CAP: cấp cao nhất; từ GEAR_DA trở đi cần đá mài; mỗi GEAR_MOC cấp thì thêm hoặc tăng một dòng phụ
const GEAR_CAP = 12, GEAR_DA = 6, GEAR_MOC = 3, SUB_CAP = 4, BAG_CAP = 60;

// Vùng và ải. foe: [thú, cấp, đã tiến hoá, hệ số máu; trên 1 là trùm]; them: [thú, ...] mấy con chịu ra chơi trốn tìm khi tới ải này, ngoài mấy con đứng trong ải
const AREAS = [
  { ten: 'Bãi Sương', tat: 'Bãi Sương', sc: 'suong', ic: 'v_suong' }, { ten: 'Vịnh Nồm', tat: 'Vịnh Nồm', sc: 'nom', ic: 'v_nuoc' }, { ten: 'Đỉnh Sấm Khan', tat: 'Sấm Khan', sc: 'sam', ic: 'v_sam' },
];
const STAGES = [
  { ten: 'Bờ Cỏ', a: 0, day: 1.27, foe: [['mang', 1, 0, 0.7], ['vere', 1, 0, 0.7], ['dieu', 1, 0, 0.7]], them: ['mocau'] },
  { ten: 'Ruộng Cạn', a: 0, day: 0.96, foe: [['thoiloi', 2, 0, 0.85], ['nghe', 2, 0, 0.85], ['cualo', 2, 0, 0.85]], them: ['chuoi'] },
  { ten: 'Cổng Gạch', a: 0, day: 1.02, foe: [['cualo', 3], ['dieu', 4], ['nghe', 3]], them: ['co', 'coi'] },
  { ten: 'Ao Làng', a: 0, boss: 1, day: 0.94, foe: [['thung', 5], ['ngheo', 6, 0, 1.55], ['mang', 4]], them: ['roinuoc'] },
  { ten: 'Bãi Lầy', a: 1, day: 0.76, foe: [['thung', 7], ['co', 7], ['chuoi', 7]], them: ['heo', 'muc', 'sieuthuoc'] },
  { ten: 'Đầm Sen', a: 1, day: 1.07, foe: [['mang', 9], ['ngheo', 9], ['mocau', 9]], them: ['culi', 'trau'] },
  { ten: 'Sân Đình', a: 1, day: 0.91, foe: [['nghe', 9, 1], ['loa', 9], ['coi', 9, 1, 0.96]], them: ['rua', 'den', 'phongdat'] },
  { ten: 'Cầu Gió', a: 1, boss: 1, day: 0.67, foe: [['dieu', 9, 1, 0.95], ['co', 10, 1, 1.2], ['vere', 9, 1, 0.95]], them: ['kemdao'] },
  { ten: 'Vách Dê', a: 2, day: 0.96, foe: [['de', 15], ['heo', 15], ['ngheo', 15]], them: ['nieu', 'muc'] },
  { ten: 'Rừng Than', a: 2, day: 0.94, foe: [['nieu', 16], ['de', 16], ['chuoi', 15, 1]], them: ['chung', 'coc'] },
  { ten: 'Đường Mây', a: 2, day: 0.75, foe: [['trau', 17], ['co', 16, 1], ['thoiloi', 16, 1]], them: ['lac', 'rua', 'den', 'matna'] },
  { ten: 'Đỉnh Sấm', a: 2, boss: 1, day: 0.8, foe: [['rua', 16, 1, 0.94], ['de', 17, 1, 1.25], ['chung', 16, 1, 0.94]], them: ['taudien'] },
];
const expNeed = lv => Math.round(16 * Math.pow(lv, 1.35) / 2) * 2;
const LA_GIA = 40; // giá một lá trắng

// Cây Đa: leo không giới hạn, mỗi cành một trận, 5 cành có một chủ cành
const DA_MO = 4; // mở sau khi qua 4 ải
const LUAT = [
  { ten: 'Trời hanh', ap: 'ca2', mo: 'Đòn hệ Lửa của cả hai bên tăng 25% sát thương', el: 'lua' }, { ten: 'Mưa ngâu', ap: 'ca2', mo: 'Đòn hệ Nước của cả hai bên tăng 25% sát thương', el: 'nuoc' }, { ten: 'Nắng to', ap: 'ca2', mo: 'Đầu lượt của mình, mỗi thành viên ở cả hai bên nhận thêm 10 nộ', nang: 10 },
  { ten: 'Gió lùa', ap: 'ca2', mo: 'Đòn hệ Gió của cả hai bên tăng 25% sát thương', el: 'gio' }, { ten: 'Đất nứt', ap: 'ca2', mo: 'Đòn hệ Đất của cả hai bên tăng 25% sát thương', el: 'dat' }, { ten: 'Trời nồm', ap: 'ca2', mo: 'Cả hai bên: mọi hiệu ứng hồi máu chỉ còn một nửa', hoi: 0.5 },
  { ten: 'Sấm rền', ap: 'ca2', mo: 'Đòn hệ Điện của cả hai bên tăng 25% sát thương', el: 'dien' }, { ten: 'Cây ra lá', ap: 'ca2', mo: 'Đòn hệ Cỏ của cả hai bên tăng 25% sát thương', el: 'co' },
];
