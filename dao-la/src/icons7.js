// ===== Biểu tượng kỹ năng tiến hoá — nhóm A (15 loài: cualo..thung) =====
{
  // Khung hỗ trợ dùng chung cho nhóm A
  const khienNho = (a, x, y, s, c1 = '#7fb7c9', c2 = '#4d8ba0') => {
    a.g.save(); a.g.translate(x, y); a.g.scale(s, s);
    a.p('M0 -24L22 -14Q24 14 0 28Q-24 14 -22 -14Z', c1, { lw: 5 / s, sh: [['M0 -26H26V30H0Z', c2]] });
    a.g.restore();
  };
  const sao4 = (x, y, r, k = .36) => `M${x} ${y - r}L${x + r * k} ${y - r * k}L${x + r} ${y}L${x + r * k} ${y + r * k}L${x} ${y + r}L${x - r * k} ${y + r * k}L${x - r} ${y}L${x - r * k} ${y - r * k}Z`;
  const hoiCong = (a, x, y, r, c = '#6cc452') => {
    a.e(x, y, r, r, c, { lw: 4.5, sh: [[`M${x + 2} ${y - r}H${x + r + 2}V${y + r + 2}H${x}Z`, '#3f8a36']] });
    a.l(`M${x} ${y - r * .52}V${y + r * .52}M${x - r * .52} ${y}H${x + r * .52}`, r * .36, '#fff');
  };

  Object.assign(MOTIF, {
    // ==================== 1. CUA LÒ (cualo) ====================
    // Gốc — VẼ MỚI: Hầm Than Đỏ (hòn than khổng lồ lăn nổ tung dưới chân)
    cualo_cuoi: a => {
      a.p('M8 52Q22 22 44 10Q36 28 52 24Q30 48 16 68Z', '#ee5a2c', { lw: 5 });
      a.p('M14 48Q26 30 38 22Q32 36 42 36Q28 50 20 60Z', '#fbd15c', { lw: 0 });
      a.e(56, 52, 30, 29, '#3b1716', { lw: 6, sh: [
        ['M66 20Q92 50 62 84H92V20Z', '#220c0c'],
        ['M34 44L52 50L64 34M52 50L60 72L78 62M42 66L54 58', '#ee5a2c', 9],
        ['M36 45L52 50L64 36M52 50L60 70L76 62', '#fbd15c', 4],
      ] });
      a.p('M14 92L28 74L42 84L56 68L70 84L86 72L96 92Z', '#f2802b', { lw: 5, sh: [['M26 92L42 80L56 76L72 82L84 92Z', '#fbd15c']] });
    },
    // Nhánh 1 (Cua Nung) — nâng từ kepthan: Kẹp Than Đượm (càng sẫm đầu cháy đen + hòn than trắng lõi bốc lửa)
    kepthan_1: a => {
      a.p(flame(58, 38, 34, 20), '#ee5a2c', { lw: 5 });
      a.p(flame(58, 36, 20, 10), '#fff3b8', { lw: 0 });
      a.p('M50 92Q18 78 20 44Q24 16 46 10Q38 34 50 46Q56 26 78 26Q88 60 66 84Q58 94 50 92Z', '#a8281c', { lw: 6, sh: [
        ['M56 92Q84 70 78 22L100 30V96Z', '#6e1616'],
        ['M24 24Q34 10 48 10L42 28Q30 28 22 32Z', '#3a1a1c'],
        ['M58 26Q70 22 80 26L82 40Q68 38 56 36Z', '#3a1a1c'],
      ] });
      a.e(57, 27, 13, 13, '#f5932b', { lw: 4.5 });
      a.e(57, 27, 7, 7, '#fffbe6', { lw: 0 });
    },
    // Nhánh 1 (Cua Nung) — nâng từ cangdo: Càng Đỏ Hầm Lâu (3 vết cào trắng nóng + vòng lửa hầm ôm giữ)
    cangdo_1: a => {
      a.e(50, 52, 40, 38, null, { lw: 14 });
      a.e(50, 52, 40, 38, null, { lw: 7, k: '#d84522' });
      a.l('M10 84L52 22M30 92L74 30M54 92L90 44', 17);
      a.l('M10 84L52 22M30 92L74 30M54 92L90 44', 9, '#f5932b');
      a.l('M16 76L48 28M36 84L70 36M58 86L86 48', 4, '#fff8d4');
      a.p(flame(84, 30, 24, 12), '#ee5a2c', { lw: 4 });
      a.p(flame(18, 34, 22, 11), '#ee5a2c', { lw: 4 });
    },
    // Nhánh 1 (Cua Nung) — VẼ MỚI: Dồn Than (càng cua đỏ rực như búa tạ ngậm đầy than hồng đập mạnh toé tia lửa)
    cualo_donthan: a => {
      // Sóng nổ và tia va chạm góc dưới-trái (viền mực đậm nổi bật trên nền vàng)
      a.p('M4 94L12 68L26 76L38 62L46 78L62 76L48 92L54 96Z', '#ee5a2c', { lw: 5, sh: [['M12 92L24 78L38 80L44 92Z', '#fff3b8']] });
      a.l('M6 52L18 58M12 34L24 44M58 92L72 88', 6.5);
      // Cán càng sẫm lao chéo từ góc trên-phải xuống
      a.t('M72 34L92 12', 16, '#7a1c18', 5.5);
      // Khối than hồng rực nhồi chật trong khe càng
      a.e(42, 54, 17, 15, '#f5932b', { lw: 5, sh: [['M28 56Q42 66 56 52V68H28Z', '#d84522']] });
      a.e(39, 51, 9, 8, '#fff6cc', { lw: 0 });
      a.e(30, 62, 7.5, 7, '#3b1716', { lw: 4, sh: [['M26 62L34 62', '#fbd15c', 3]] });
      a.e(48, 64, 7.5, 7, '#3b1716', { lw: 4, sh: [['M44 64L52 64', '#f5932b', 3]] });
      // Gọng kìm dưới của càng cua (móc cong ôm khối than)
      a.p('M58 54Q74 68 58 82Q42 88 26 76Q40 72 48 64Q52 58 58 54Z', '#b82a1e', { lw: 5.5, sh: [['M46 66Q64 68 58 86H72V54Z', '#6e1616'], ['M26 76Q34 74 40 72L36 82Z', '#3a1a1c']] });
      // Gọng búa tạ khổng lồ phía trên càng cua nứt lửa đỏ rực
      a.p('M18 46Q14 20 42 12Q68 8 82 28Q88 46 72 60Q58 64 48 48Q40 36 28 46Q22 50 18 46Z', '#c42e1e', { lw: 6, sh: [
        ['M58 10Q90 22 76 64H92V10Z', '#6e1616'],
        ['M18 46Q16 26 34 16L36 34Q26 38 18 46Z', '#3a1a1c'],
        ['M38 26L56 32L50 48M56 32L74 26', '#f5932b', 6.5],
        ['M40 27L56 32L52 45M56 32L72 27', '#fff6cc', 2.8],
      ] });
      // Tia lửa văng quanh cú nện
      a.p(sao4(16, 20, 11, .36), '#ee5a2c', { lw: 4 });
      a.p(sao4(82, 74, 12, .36), '#f5932b', { lw: 4 });
    },
    // Nhánh 2 (Cua Bánh Mì) — nâng từ kepthan: Kẹp Than Ấm (càng đỏ cam kẹp ổ bánh mì vàng hơ trên than + hồi máu)
    kepthan_2: a => {
      a.p('M50 92Q18 78 20 44Q24 16 46 10Q38 34 50 46Q56 26 78 26Q88 60 66 84Q58 94 50 92Z', '#cf4a2e', { lw: 6, sh: [['M56 92Q84 70 78 22L100 30V96Z', '#8e2320']] });
      a.g.save(); a.g.translate(58, 22); a.g.rotate(-.25);
      a.p('M-26 2Q-18 -13 0 -13Q18 -13 26 2Q18 13 0 13Q-18 13 -26 2Z', '#e3a24b', { lw: 5, sh: [['M-24 5Q0 16 26 3V16H-26Z', '#ad6a2a'], ['M-10 -6L-3 4M4 -6L11 4', '#fbe3ad', 4]] });
      a.g.restore();
      a.e(52, 42, 6, 6, '#f5932b', { lw: 3 });
      hoiCong(a, 82, 80, 14, '#7fb84e');
    },
    // Nhánh 2 (Cua Bánh Mì) — VẼ MỚI: Chia Bánh Nóng (ổ bánh mì vàng ruộm bẻ đôi toả khói ấm)
    cualo_chiabanh: a => {
      a.l('M38 26Q32 16 38 6M54 22Q48 12 54 4M70 26Q64 16 70 8', 10);
      a.l('M38 26Q32 16 38 6M54 22Q48 12 54 4M70 26Q64 16 70 8', 4.5, '#fff');
      a.g.save(); a.g.translate(28, 60); a.g.rotate(-.32);
      a.p('M-24 0Q-14 -20 18 -18L14 18Q-14 20 -24 0Z', '#e3a24b', { lw: 5.5, sh: [['M-24 4Q-4 18 16 14V22H-24Z', '#ad6a2a'], ['M-8 -10L0 6', '#fbe3ad', 4.5]] });
      a.e(16, 0, 7, 16, '#fbe3ad', { lw: 4.5 });
      a.g.restore();
      a.g.save(); a.g.translate(72, 60); a.g.rotate(.32);
      a.p('M24 0Q14 -20 -18 -18L-14 18Q14 20 24 0Z', '#e3a24b', { lw: 5.5, sh: [['M-16 12Q6 18 24 4V22H-18Z', '#ad6a2a'], ['M8 -10L0 6', '#fbe3ad', 4.5]] });
      a.e(-16, 0, 7, 16, '#fbe3ad', { lw: 4.5 });
      a.g.restore();
      a.p(sao4(50, 84, 12, .38), '#7fb84e', { lw: 4 });
    },
    // Nhánh 2 (Cua Bánh Mì) — nâng từ monaplo: Mẻ Lửa Sáng Sớm (lò bánh mì vàng ruộm + dải lửa quét thấp dưới chân)
    monaplo_2: a => {
      a.p(flame(50, 58, 52, 30), '#f08a2c', { lw: 5.5 });
      a.p(flame(51, 58, 30, 15), '#fbe3ad', { lw: 0 });
      a.p('M22 54Q50 44 78 54L72 82H28Z', '#e3a24b', { lw: 5.5, sh: [['M58 46H84V86H56Z', '#ad6a2a'], ['M36 52L44 62M52 50L60 60', '#fbe3ad', 4.5]] });
      a.p('M4 94Q18 72 34 84Q50 66 66 84Q82 72 96 94Z', '#ee5a2c', { lw: 5, sh: [['M18 94Q34 80 50 88Q66 80 82 94Z', '#fbd15c']] });
      a.l('M78 24Q88 18 82 8', 8); a.l('M78 24Q88 18 82 8', 3.5, '#fff');
    },

    // ==================== 2. THÒI LÒI (thoiloi) ====================
    // Gốc — VẼ MỚI: Lao Bãi Bùn (trượt sình quật đuôi 2 cú nước liên tiếp)
    thoiloi_cuoi: a => {
      a.p('M4 88Q30 68 62 74Q84 78 96 68V94H4Z', '#8a6a48', { lw: 5.5, sh: [['M4 82Q50 96 96 78V98H4Z', '#5f4530']] });
      a.p('M8 40Q30 6 76 14Q88 18 92 38Q76 28 58 28Q32 28 18 46Z', '#3f86a8', { lw: 5.5, sh: [['M56 10Q86 14 94 40L64 32Z', '#275a7a'], ['M20 32Q44 16 74 22', '#d6f2f6', 4.5]] });
      a.p('M10 66Q34 36 80 42Q92 46 94 66Q78 56 60 56Q36 56 20 72Z', '#3f9cc4', { lw: 5.5, sh: [['M58 38Q88 42 96 68L66 60Z', '#275a7a'], ['M24 58Q48 44 78 50', '#d6f2f6', 4.5]] });
      a.e(18, 16, 6, 6, '#8a6a48', { lw: 4 });
      a.e(88, 12, 5, 5, '#8fd4ea', { lw: 3.5 });
    },
    // Nhánh 1 (Thòi Buồm) — nâng từ quaybun: Quẫy Bùn Lan (mảng bùn xoay vòng gió văng lan khắp đám)
    quaybun_1: a => {
      a.l('M16 42A36 30 0 0 1 84 36M86 64A36 30 0 0 1 16 68', 13);
      a.l('M16 42A36 30 0 0 1 84 36M86 64A36 30 0 0 1 16 68', 6, '#d6f2f6');
      a.p('M18 72Q24 48 44 58Q50 30 68 46Q84 44 84 72Q82 88 50 88Q20 88 18 72Z', '#9b6340', { lw: 5.5, sh: [['M18 76Q50 92 84 70V94H18Z', '#6a3d24']] });
      a.e(22, 22, 7.5, 7.5, '#c9502f', { lw: 4 });
      a.e(82, 20, 7, 7, '#9b6340', { lw: 4 });
      a.e(88, 54, 6, 6, '#c9502f', { lw: 3.5 });
    },
    // Nhánh 1 (Thòi Buồm) — nâng từ phongvay: Phóng Vây Vượt Sóng (vây đỏ cánh buồm có nan + vệt gió lướt)
    phongvay_1: a => {
      a.l('M6 34Q26 24 42 28M4 52Q22 46 34 50', 11);
      a.l('M6 34Q26 24 42 28M4 52Q22 46 34 50', 5, '#8ed1c9');
      a.p('M12 78Q26 20 90 12Q72 34 78 46Q64 44 60 58Q46 54 42 70Q28 66 12 78Z', '#c9502f', { lw: 6, sh: [
        ['M12 80Q52 60 92 10V80Z', '#93301f'],
        ['M28 56Q52 40 76 28M36 66Q56 52 72 44', '#f0b98a', 4.5],
      ] });
      a.p('M72 70C80 82 86 84 86 90A10 8 0 0 1 62 88C62 82 68 80 72 70Z', '#8fd4ea', { lw: 4.5 });
    },
    // Nhánh 1 (Thòi Buồm) — VẼ MỚI: Lướt Sóng Buồm (vây buồm nghiêng rẽ vệt sóng trắng lao ngang)
    thoiloi_luotsong: a => {
      a.p('M32 62Q46 18 76 12Q70 42 64 62Z', '#c9502f', { lw: 5.5, sh: [
        ['M56 14Q76 24 68 64H52Z', '#93301f'],
        ['M42 42L70 32M38 54L66 48', '#f0b98a', 4],
      ] });
      a.p('M4 68Q28 54 58 60Q80 64 96 52L88 86Q52 94 6 86Z', '#3f9cc4', { lw: 5.5, sh: [
        ['M6 76Q50 86 94 68V94H6Z', '#275a7a'],
        ['M10 68Q36 60 66 64Q80 64 92 56', '#eafcff', 6],
      ] });
      a.l('M6 26H32M2 42H24', 8); a.l('M6 26H32M2 42H24', 3.5, '#d6f2f6');
    },
    // Nhánh 2 (Thòi Lưới) — nâng từ quaybun: Quẫy Bùn Dày (tảng bùn đặc bó dây lưới nặng trĩu)
    quaybun_2: a => {
      a.p('M14 76L10 48L28 24L56 18L82 32L90 62L76 86L34 90Z', '#6a523c', { lw: 6, sh: [
        ['M56 14L94 34V92H50Q68 58 56 14Z', '#463425'],
        ['M14 66Q50 82 88 58', '#4e8f86', 7],
      ] });
      a.l('M22 34Q50 56 84 44M32 22Q54 58 68 86M18 60Q50 42 78 72', 9);
      a.l('M22 34Q50 56 84 44M32 22Q54 58 68 86M18 60Q50 42 78 72', 4, '#efe1b6');
      a.e(84, 18, 6.5, 6.5, '#4e8f86', { lw: 4 });
    },
    // Nhánh 2 (Thòi Lưới) — VẼ MỚI: Giăng Vó Ngầm (chiếc vó vuông hai gọng chéo với 4 phao nổi)
    thoiloi_giangvo: a => {
      a.e(50, 56, 44, 34, '#4e8f86', { lw: 5.5, sh: [['M56 20H98V94H50Z', '#2c5d5c']] });
      a.p('M16 54L50 28L84 54L50 82Z', 'rgba(239,225,182,.72)', { lw: 4.5, sh: [
        ['M32 42L66 68M34 68L68 42M24 54H76M50 32V78', '#8a6a3c', 3.5],
      ] });
      a.l('M14 24L86 84M86 24L14 84', 8);
      a.l('M14 24L86 84M86 24L14 84', 3.5, '#c99a55');
      for (const [x, y] of [[16, 24], [84, 24], [16, 84], [84, 84]]) a.e(x, y, 8, 8, '#d5402b', { lw: 4, sh: [[`M${x - 8} ${y}H${x + 8}V${y + 9}H${x - 8}Z`, '#efe1b6']] });
    },
    // Nhánh 2 (Thòi Lưới) — nâng từ nhaytrieu: Nhảy Triều Vồ (sóng xanh rừng ngập mặn căng lưới + mũi vồ từ trên xuống)
    nhaytrieu_2: a => {
      a.p('M4 92V66Q18 20 62 18Q92 20 94 46Q80 34 68 44Q60 58 76 68Q86 74 96 70V92Z', '#4e8f86', { lw: 6, sh: [
        ['M4 92Q20 50 60 40Q50 66 80 80L98 78V96H4Z', '#2c5d5c'],
        ['M6 74Q48 56 94 74M14 88Q50 72 90 88M24 56L40 92M48 52L64 92M72 60L84 92', '#efe1b6', 3.8],
      ] });
      a.p('M58 6H74V30H88L66 56L44 30H58Z', '#f0b42e', { lw: 5 });
    },

    // ==================== 3. MĂNG (mang) ====================
    // Gốc — VẼ MỚI: Đâm Chồi Vượt Đất (ngọn măng lớn đâm thẳng phá tung đất lên trời)
    mang_cuoi: a => {
      a.p('M6 94L16 74L32 82L50 70L68 82L84 74L94 94Z', '#8a6a48', { lw: 5.5, sh: [['M54 68H98V96H50Z', '#5f4530']] });
      a.p('M50 8Q74 44 76 84H24Q26 44 50 8Z', '#b58a4e', { lw: 6, sh: [
        ['M54 6Q78 44 78 88H54Z', '#86602f'],
        ['M38 28Q50 38 62 28L50 8Z', '#8cc665'],
        ['M30 56Q50 44 70 56M26 74Q50 62 74 74', INK, 4.5],
      ] });
      a.l('M16 48L24 32M84 48L76 32', 6);
      a.e(14, 62, 6, 5, '#8a6a48', { lw: 4 });
      a.e(86, 62, 6, 5, '#8a6a48', { lw: 4 });
    },
    // Nhánh 1 (Tre Già) — nâng từ bemang: Thân Tre Gãy Đòn (3 đốt tre xanh già + khiên chắn góc dưới)
    bemang_1: a => {
      for (const [x, y] of [[24, 62], [52, 40], [78, 18]]) {
        a.p(`M${x - 16} ${y + 26}Q${x - 14} ${y - 4} ${x + 16} ${y - 14}Q${x + 14} ${y + 18} ${x - 16} ${y + 26}Z`, '#92b346', { lw: 4.5, sh: [
          [`M${x - 16} ${y + 26}L${x + 20} ${y - 14}V${y + 26}Z`, '#4f7d33'],
          [`M${x - 10} ${y + 4}L${x + 8} ${y + 10}`, '#e2c872', 4],
        ] });
      }
      khienNho(a, 74, 72, .82, '#7fb7c9', '#4d8ba0');
    },
    // Nhánh 1 (Tre Già) — nâng từ requan: Rễ Tre Quấn (rễ tre già xanh sẫm siết kép + dấu hồi nhựa sống)
    requan_1: a => {
      a.t('M8 90Q30 70 24 48Q20 24 44 26Q66 32 54 54Q44 74 66 78Q90 78 88 50Q86 30 92 14', 10, '#6b8238', 5);
      a.t('M20 92Q44 80 42 58', 7, '#a9bf55', 4);
      a.p(leaf(60, 78, 26, 9, 1), '#8cc665', { lw: 4 });
      a.p(leaf(26, 40, 26, 9, 3.4), '#8cc665', { lw: 4 });
      hoiCong(a, 24, 22, 14, '#7fd05a');
    },
    // Nhánh 1 (Tre Già) — nâng từ nhumam: Nhú Mầm Che Chở (mầm tre non được vòm khiên tre bao bọc)
    nhumam_1: a => {
      a.p('M10 88Q10 14 50 10Q90 14 90 88Z', 'rgba(127,183,201,.36)', { lw: 6, k: '#4d8ba0' });
      a.t('M14 90Q14 34 38 18M86 90Q86 34 62 18', 7, '#a9bf55', 4.5);
      a.p('M22 92Q26 74 50 74Q74 74 78 92Z', '#8a6a48', { lw: 5 });
      a.t('M50 76V48', 6, '#6db04c', 4);
      a.p(leaf(50, 52, 34, 13, -2.5), '#a9bf55', { lw: 4.5 });
      a.p(leaf(50, 48, 36, 13, -.7), '#6db04c', { lw: 4.5 });
    },
    // Nhánh 2 (Cây Nêu) — VẼ MỚI: Vút Thân Nêu (thân tre nêu uốn cong vút dải đỏ hất vòng xui sang phải)
    mang_vutneu: a => {
      a.t('M12 94Q14 36 74 16', 10, '#86b84a', 5);
      a.l('M16 66L28 70M32 42L42 50M54 24L60 34', 4.5);
      a.p('M74 16Q94 14 94 34Q82 32 76 42Q72 30 62 32Z', '#d5402b', { lw: 4.5, sh: [['M74 16Q94 22 86 38H74Z', '#f0b42e']] });
      a.l(spiral(68, 68, 22, 1, 1.7), 13);
      a.l(spiral(68, 68, 22, 1, 1.7), 6, '#9254a8');
      a.l('M44 48Q58 44 68 48', 6);
    },
    // Nhánh 2 (Cây Nêu) — nâng từ requan: Rễ Quấn Siết (rễ gỗ sẫm quấn dây bùa đỏ siết chặt toé tia vàng)
    requan_2: a => {
      a.t('M8 90Q30 70 24 48Q20 24 44 26Q66 32 54 54Q44 74 66 78Q90 78 88 50Q86 30 92 14', 10, '#7a4834', 5);
      a.l('M16 74L32 62M20 42L36 34M46 48L62 56M62 78L78 68M80 42L94 34', 9);
      a.l('M16 74L32 62M20 42L36 34M46 48L62 56M62 78L78 68M80 42L94 34', 4.5, '#d5402b');
      a.p(sao4(52, 52, 18, .36), '#f0b42e', { lw: 4.5 });
      a.p(leaf(26, 40, 22, 8, 3.4), '#d5402b', { lw: 4 });
    },
    // Nhánh 2 (Cây Nêu) — VẼ MỚI: Treo Bùa Nêu (khánh vàng rung thả lá bùa đỏ cháy tàn lửa)
    mang_treobua: a => {
      a.l('M50 4V20M18 16Q10 24 18 32M82 16Q90 24 82 32', 6);
      a.p('M24 22Q50 10 76 22L82 36Q50 28 18 36Z', '#f0b42e', { lw: 5.5, sh: [['M54 12L86 24V40H54Z', '#c5841c']] });
      a.l('M50 32V42', 5);
      a.p('M28 40H72V82L58 92L46 84L28 90Z', '#d5402b', { lw: 5.5, sh: [
        ['M56 38H76V94H56Z', '#9c261c'],
        ['M40 52H60L42 64H58L44 74', '#f7c52e', 4.5],
      ] });
      a.p(flame(68, 94, 28, 13), '#ee5a2c', { lw: 4 });
      a.p(flame(68, 92, 16, 7), '#fbd15c', { lw: 0 });
    },

    // ==================== 4. VE RÈ (vere) ====================
    // Gốc — VẼ MỚI: Rền Vang Bụi Phượng (hoa phượng đỏ cuốn theo sóng âm ập xuống)
    vere_cuoi: a => {
      a.l('M10 24Q54 14 82 48M16 44Q46 38 66 64', 12);
      a.l('M10 24Q54 14 82 48M16 44Q46 38 66 64', 5.5, '#f7c52e');
      a.p('M50 38Q34 10 56 8Q76 16 62 42Z', '#e24532', { lw: 4.5 });
      a.p('M58 46Q88 28 92 50Q84 68 58 58Z', '#c93322', { lw: 4.5 });
      a.p('M48 54Q20 42 16 64Q28 80 50 64Z', '#e24532', { lw: 4.5 });
      a.p('M56 58Q68 88 46 92Q32 82 48 58Z', '#c93322', { lw: 4.5 });
      a.e(54, 50, 9, 9, '#f7c52e', { lw: 4 });
      a.p(leaf(76, 78, 22, 8, 2.3), '#e24532', { lw: 4 });
    },
    // Nhánh 1 (Ve Sấm) — nâng từ rere: Rè Rè Dồn Hơi (loa xám sấm nén hơi bắn luồng dùi điện vàng)
    rere_1: a => {
      a.p('M8 34H26L48 12V88L26 66H8Z', '#55606f', { lw: 6, sh: [['M30 10H54V90H34Z', '#3a4731'], ['M12 48H44', '#f7c52e', 5]] });
      a.p('M52 40L72 28L66 44L94 46L62 72L68 54L50 56Z', '#f7c52e', { lw: 5, sh: [['M56 46L88 46L66 64Z', '#fff6cc']] });
      a.l('M58 18L70 12M58 82L70 88', 6);
    },
    // Nhánh 1 (Ve Sấm) — nâng từ nhieusong: Nhiễu Sóng Xuyên (tia sóng điện vàng xuyên thủng tấm giáp sắt)
    nhieusong_1: a => {
      a.p('M40 12L66 20Q68 62 42 88Q22 66 22 20Z', '#6b7a8c', { lw: 5.5, sh: [['M44 10H70V92H44Z', '#455160']] });
      a.l('M4 50L18 50L28 20L40 82L54 26L66 72L78 46H88', 16);
      a.l('M4 50L18 50L28 20L40 82L54 26L66 72L78 46H88', 8, '#f7c52e');
      a.p('M96 46L76 32V60Z', '#fff5b8', { lw: 4.5 });
    },
    // Nhánh 1 (Ve Sấm) — VẼ MỚI: Sét Rút Ngọn (ngọn cây rút hai ngọn lao sét phóng chéo xuống)
    vere_setngon: a => {
      a.p('M4 28Q14 6 38 10Q52 4 64 18Q42 30 28 32Q14 38 4 28Z', '#5f7048', { lw: 5, sh: [['M28 6Q52 4 66 20L34 30Z', '#3a4731']] });
      a.p('M38 18L14 54H30L18 94L52 44H36L48 18Z', '#f7c52e', { lw: 5, sh: [['M36 22L24 50H36L28 78L46 46Z', '#fff8d4']] });
      a.p('M76 12L52 50H68L56 94L92 42H76L88 12Z', '#f7c52e', { lw: 5, sh: [['M74 16L62 46H74L64 78L84 44Z', '#fff8d4']] });
    },
    // Nhánh 2 (Ve Kẹo Kéo) — nâng từ rere: Rè Rè Lan Xóm (loa kẹo kéo đen phát sóng hồng lam lan rộng)
    rere_2: a => {
      a.p('M8 32H28L50 12V88L28 68H8Z', '#2b2733', { lw: 6, sh: [['M32 10H54V90H34Z', '#17141d'], ['M14 42H26M14 58H26', '#aab3b8', 4.5]] });
      a.e(18, 50, 5, 5, '#e8482f', { lw: 3 });
      a.l('M60 32Q72 50 60 68', 12); a.l('M60 32Q72 50 60 68', 5.5, '#f06aa2');
      a.l('M74 20Q92 50 74 80', 12); a.l('M74 20Q92 50 74 80', 5.5, '#45c4d8');
      a.l('M88 12Q100 50 88 88', 9); a.l('M88 12Q100 50 88 88', 4, '#f7c52e');
    },
    // Nhánh 2 (Ve Kẹo Kéo) — VẼ MỚI: Hú Micro (đầu micro hú vòng âm gai góc + dây quất chát)
    vere_keodinh: a => {
      a.p('M56 6L64 26L84 14L76 34L96 42L76 52L88 70L66 64L58 84L46 66L28 74L34 54L16 44L36 34L28 16L48 24Z', '#f06aa2', { lw: 5, sh: [['M56 18L66 34L80 42L64 56L56 70L44 56L32 44L44 32Z', '#f7c52e']] });
      a.t('M48 56Q24 72 16 62Q6 52 10 84Q14 96 34 90', 7, '#45c4d8', 4.5);
      a.e(56, 44, 15, 15, '#2b2733', { lw: 5, sh: [['M44 38H68M44 48H68M56 30V58', '#aab3b8', 3]] });
    },
    // Nhánh 2 (Ve Kẹo Kéo) — nâng từ ranhe: Ran Hè Râm Ran (vòng âm karaoke lam-hồng rải nốt nhạc)
    ranhe_2: a => {
      a.e(50, 52, 13, 13, '#2b2733', { lw: 5 });
      a.e(50, 52, 26, 26, null, { lw: 10 }); a.e(50, 52, 26, 26, null, { lw: 5, k: '#45c4d8' });
      a.e(50, 52, 40, 40, null, { lw: 10 }); a.e(50, 52, 40, 40, null, { lw: 5, k: '#f06aa2' });
      a.l('M68 32V8L88 4V26', 9); a.l('M68 32V8L88 4V26', 4, '#f7c52e');
      a.e(63, 33, 7, 5.5, '#f7c52e', { lw: 3.5 }); a.e(83, 27, 7, 5.5, '#f7c52e', { lw: 3.5 });
      a.l('M16 86V64L30 60', 8); a.l('M16 86V64L30 60', 3.5, '#f06aa2');
      a.e(12, 86, 6.5, 5, '#f06aa2', { lw: 3.5 });
    },

    // ==================== 5. NGHÊ CON (nghe) ====================
    // Gốc — VẼ MỚI: Hú Vang Sân Gạch (miệng nghê ngửa cổ hú lên kèm 3 vòng âm)
    nghe_cuoi: a => {
      a.p('M6 76Q8 46 34 42L52 28L44 50L58 54L36 62L52 72L28 84Q12 92 6 76Z', '#cf8450', { lw: 5.5, sh: [
        ['M24 54L48 48L54 66L28 74Z', '#5c221a'],
        ['M38 44L44 52L48 42ZM34 68L42 62L46 72Z', '#f7ead0'],
        ['M10 78Q28 88 48 76V92H8Z', '#9b5630'],
      ] });
      a.l('M58 24Q72 34 66 52', 11); a.l('M58 24Q72 34 66 52', 5, '#f0b42e');
      a.l('M68 12Q88 28 80 58', 11); a.l('M68 12Q88 28 80 58', 5, '#f7c52e');
      a.l('M80 4Q100 26 92 68', 10); a.l('M80 4Q100 26 92 68', 4.5, '#fff3d6');
    },
    // Nhánh 1 (Nghê Đình) — nâng từ cangom: Cắn Gốm Gác Cổng (hàm gốm đỏ sẫm nanh vàng + khiên chắn)
    cangom_1: a => {
      a.p('M8 14H92V38L80 58L68 36L56 58L44 36L32 58L20 36L8 42Z', '#9b4328', { lw: 5.5, sh: [['M8 28H92V58H8Z', '#f0b42e']] });
      a.p('M8 92H92V78L80 62L68 82L56 62L44 82L32 62L20 82L8 74Z', '#9b4328', { lw: 5.5, sh: [['M8 60H92V78H8Z', '#f0b42e']] });
      khienNho(a, 74, 58, .85, '#7fb7c9', '#4d8ba0');
    },
    // Nhánh 1 (Nghê Đình) — nâng từ trungmat: Lườm Kẻ Lạ Trấn Ải (mắt nghê đá xám rực tia vàng)
    trungmat_1: a => {
      a.p('M4 54Q50 6 96 54Q50 98 4 54Z', '#b5bcb8', { lw: 6, sh: [['M52 10H98V96H52Z', '#868f8c']] });
      a.e(50, 54, 21, 21, '#ee5a2c', { lw: 5 });
      a.e(50, 54, 10, 10, '#fff5b8', { lw: 0 });
      a.p(sao4(50, 54, 34, .18), '#f7c52e', { lw: 4 });
      a.l('M10 20L40 12M90 20L60 12', 9);
    },
    // Nhánh 1 (Nghê Đình) — VẼ MỚI: Gác Cổng Đình (hai cánh cổng sơn đỏ đinh đồng sập khép lại)
    nghe_gaccong: a => {
      a.p('M6 12L44 20V84L6 92Z', '#a83226', { lw: 5.5, sh: [['M30 16H46V86H30Z', '#7a1e18']] });
      a.p('M94 12L56 20V84L94 92Z', '#a83226', { lw: 5.5, sh: [['M74 12H96V94H74Z', '#7a1e18']] });
      for (const [x, y] of [[22, 30], [22, 74], [78, 30], [78, 74]]) a.e(x, y, 4.5, 4.5, '#f0b42e', { lw: 2.5 });
      a.e(34, 54, 6.5, 6.5, '#f0b42e', { lw: 3.5 });
      a.e(66, 54, 6.5, 6.5, '#f0b42e', { lw: 3.5 });
      a.p('M50 4L56 36L64 52L56 68L50 96L44 68L36 52L44 36Z', '#fbd15c', { lw: 4 });
    },
    // Nhánh 2 (Nghê Men Lam) — nâng từ cangom: Cắn Gốm Sắc (hàm men sứ trắng viền lam + vết nứt vàng sáng)
    cangom_2: a => {
      a.p('M8 14H92V38L80 58L68 36L56 58L44 36L32 58L20 36L8 42Z', '#f4f6f1', { lw: 5.5, sh: [['M8 14H92V28H8Z', '#2f57ad'], ['M58 14H94V60H58Z', '#c3d0dc']] });
      a.p('M8 92H92V78L80 62L68 82L56 62L44 82L32 62L20 82L8 74Z', '#f4f6f1', { lw: 5.5, sh: [['M8 78H92V94H8Z', '#2f57ad'], ['M58 60H94V94H58Z', '#c3d0dc']] });
      a.l('M6 56L26 48L44 62L64 46L80 60L96 50', 11);
      a.l('M6 56L26 48L44 62L64 46L80 60L96 50', 5, '#e8b23c');
    },
    // Nhánh 2 (Nghê Men Lam) — VẼ MỚI: Rạn Men Phản Phép (vòng xoáy men lam hút ngôi sao phép vào giữa)
    nghe_ranmen: a => {
      a.p('M50 8A42 42 0 0 1 92 50Q76 42 68 30A22 22 0 0 0 42 26Z', '#2f57ad', { lw: 5 });
      a.p('M92 50A42 42 0 0 1 50 92Q58 76 70 68A22 22 0 0 0 74 42Z', '#f4f6f1', { lw: 5, sh: [['M70 40H96V96H50Z', '#c3d0dc']] });
      a.p('M50 92A42 42 0 0 1 8 50Q24 58 32 70A22 22 0 0 0 58 74Z', '#2f57ad', { lw: 5 });
      a.p('M8 50A42 42 0 0 1 50 8Q42 24 30 32A22 22 0 0 0 26 58Z', '#f4f6f1', { lw: 5 });
      a.p(sao4(50, 50, 22, .36), '#b9a2e6', { lw: 4.5, sh: [['M50 28L58 42L72 50L50 50Z', '#f7c52e']] });
    },
    // Nhánh 2 (Nghê Men Lam) — nâng từ giamsan: Giậm Sân Đình Vang (chân sứ men lam giậm nứt xanh vàng khắp sân)
    giamsan_2: a => {
      a.p('M32 4H68V44Q78 60 66 66H34Q22 60 32 44Z', '#f4f6f1', { lw: 5.5, sh: [['M54 0H80V70H50Z', '#c3d0dc'], [spiral(48, 34, 12), '#2f57ad', 4.5]] });
      a.p('M4 74H96V94H4Z', '#c3d0dc', { lw: 5.5, sh: [['M4 74H96V82H4Z', '#f4f6f1']] });
      a.l('M50 68L36 82L18 92M50 68L64 82L84 92M50 68V94', 10);
      a.l('M50 68L36 82L18 92M50 68L64 82L84 92M50 68V94', 4.5, '#2f57ad');
      a.l('M18 64L8 56M82 64L92 56', 6, '#e8b23c');
    },

    // ==================== 6. DIỀU SÁO (dieu) ====================
    // Gốc — VẼ MỚI: No Gió Lên Cao (cánh diều sáo căng gió bổ nhào như mũi tên)
    dieu_cuoi: a => {
      a.l('M12 22Q28 36 44 48M26 10Q42 24 56 38M6 38Q22 50 38 62', 11);
      a.l('M12 22Q28 36 44 48M26 10Q42 24 56 38M6 38Q22 50 38 62', 4.5, '#7fd0c2');
      a.p('M90 88L28 66Q52 54 66 28Z', '#f7ead0', { lw: 6, sh: [
        ['M90 88L66 28Q78 52 90 88Z', '#dcc6a0'],
        ['M28 66Q44 60 54 52L46 72Z', '#4fa79b'],
        ['M66 28Q60 44 52 54L72 46Z', '#2c6f68'],
      ] });
      a.l('M52 52L86 84', 5, '#cf3f2b');
    },
    // Nhánh 1 (Diều Bão) — nâng từ quetduoi: Quệt Đuôi Gió Giật (dải đuôi đỏ-vàng cuốn vệt gió bão xanh)
    quetduoi_1: a => {
      a.t('M92 10Q50 6 56 36Q62 60 30 58Q6 58 12 92', 11, '#cf3f2b', 5);
      a.t('M82 6Q44 10 48 34Q52 52 24 52', 6, '#f0b42e', 3.5);
      a.l('M10 26H46Q58 26 56 16M46 80H84Q94 80 92 70', 12);
      a.l('M10 26H46Q58 26 56 16M46 80H84Q94 80 92 70', 5.5, '#4fa79b');
    },
    // Nhánh 1 (Diều Bão) — nâng từ thoidat: Thổi Dạt Trơ Cành (luồng gió bão thổi tróc lá lìa cành)
    thoidat_1: a => {
      const d = 'M4 66H52Q66 66 65 54Q63 45 54 49M4 84H72Q86 84 84 71Q81 62 72 67M4 46H38Q52 46 50 34';
      a.l(d, 16); a.l(d, 7, '#2c6f68'); a.l('M8 66H46M8 84H64', 2.5, '#eafcf8');
      a.t('M48 16L84 40', 6, '#8a5a35', 4);
      a.p(leaf(76, 18, 22, 8, -.4), '#6db04c', { lw: 4 });
      a.p(leaf(80, 44, 20, 7, .5), '#f0b42e', { lw: 4 });
      a.p(leaf(56, 12, 18, 7, -1.1), '#7fd0c2', { lw: 4 });
    },
    // Nhánh 1 (Diều Bão) — VẼ MỚI: Gió Xoáy Trời (cột lốc xoay tròn từ trên nhìn xuống hút dải đỏ)
    dieu_gioxoay: a => {
      a.l(spiral(50, 50, 42, 1, 2.2), 18);
      a.l(spiral(50, 50, 42, 1, 2.2), 9, '#4fa79b');
      a.l(spiral(50, 50, 32, 1, 1.7), 4, '#eafcf8');
      a.t('M10 18Q32 22 44 40M90 82Q68 78 56 60', 6, '#cf3f2b', 3.5);
      a.e(50, 50, 10, 10, '#f0b42e', { lw: 4 });
    },
    // Nhánh 2 (Diều Giấy Vở) — nâng từ quetduoi: Quệt Đuôi Lượn (xích giấy màu uốn lượn + mũi diều giấy né lên góc)
    quetduoi_2: a => {
      const pts = [[88, 14, '#e2607a'], [68, 22, '#f0b42e'], [56, 40, '#57a99a'], [44, 58, '#6d8fd6'], [26, 66, '#e2607a'], [14, 84, '#f0b42e']];
      pts.forEach(([x, y, c], i) => { a.e(x, y, 11, 8, null, { lw: 10, rot: i * .5 }); a.e(x, y, 11, 8, null, { lw: 5, k: c, rot: i * .5 }); });
      a.p('M10 10L46 18L24 44Z', '#fdfbf2', { lw: 5, sh: [['M14 18L38 22M18 28L32 32', '#8fb2e0', 3.5]] });
    },
    // Nhánh 2 (Diều Giấy Vở) — VẼ MỚI: Lượn Nối Nhịp (bút chì vàng vẽ nét nối vòng lượn trên trang vở)
    dieu_noinhip: a => {
      a.p('M8 58Q24 90 54 78Q78 68 88 46Q70 60 50 64Q28 68 18 48Z', '#6d8fd6', { lw: 5, sh: [['M16 62Q46 80 80 56', '#eaf2ff', 4]] });
      a.g.save(); a.g.translate(54, 42); a.g.rotate(-.72);
      a.p('M-34 -10H24V10H-34Z', '#f0b42e', { lw: 5.5, sh: [['M-34 2H24V12H-34Z', '#c98412']] });
      a.p('M24 -10H38Q44 -10 44 0Q44 10 38 10H24Z', '#e2607a', { lw: 5 });
      a.p('M-34 -10L-52 0L-34 10Z', '#f7ead0', { lw: 5 });
      a.p('M-44 -5L-52 0L-44 5Z', INK, { lw: 0 });
      a.g.restore();
      a.l('M10 24L20 34M26 14L32 24', 5.5, '#d8412f');
    },
    // Nhánh 2 (Diều Giấy Vở) — nâng từ tiengsao: Tiếng Trống Giờ Ra Chơi (trống trường + dùi nghiêng + trang vở bay + nốt nhạc)
    tiengsao_2: a => {
      a.p('M58 10L92 18L84 48L50 40Z', '#fdfbf2', { lw: 4.5, sh: [['M56 22L86 29M54 32L84 39', '#8fb2e0', 3]] });
      a.e(46, 62, 28, 22, '#d8412f', { lw: 5.5, sh: [['M48 38H78V86H48Z', '#9e261c']] });
      a.e(34, 62, 14, 21, '#fdfbf2', { lw: 5, sh: [['M34 42V82', '#cfd6e6', 4]] });
      a.t('M48 56L92 34', 6, '#d8a85a', 4);
      a.l('M14 34V10L34 6V28', 8); a.l('M14 34V10L34 6V28', 3.5, '#f0b42e');
      a.e(10, 35, 6, 5, '#f0b42e', { lw: 3.5 }); a.e(30, 29, 6, 5, '#f0b42e', { lw: 3.5 });
    },

    // ==================== 7. CULI THAN (culi) ====================
    // Gốc — VẼ MỚI: Hắt Chậu Than (chậu than nghiêng úp đổ ào than hồng lửa xuống)
    culi_cuoi: a => {
      a.p('M26 56Q52 46 86 64Q94 84 72 92Q44 96 24 80Z', '#ee5a2c', { lw: 5.5, sh: [['M36 68Q60 62 80 78Q68 92 40 88Z', '#fbd15c']] });
      a.g.save(); a.g.translate(36, 30); a.g.rotate(.52);
      a.p('M-28 -16H28L20 18H-20Z', '#593a3b', { lw: 5.5, sh: [['M8 -18H32V20H6Z', '#38222b']] });
      a.e(0, 18, 22, 7, '#d2905a', { lw: 4.5 });
      a.g.restore();
      for (const [x, y, r] of [[58, 56, 9], [76, 70, 10], [48, 76, 8], [78, 44, 6]]) a.e(x, y, r, r, '#3b1d1f', { lw: 4, sh: [[`M${x - 4} ${y - 2}L${x + 4} ${y + 3}`, '#f6b53f', 3.5]] });
    },
    // Nhánh 1 (Culi Hoả) — nâng từ nemtan: Ném Tàn Cháy Lớn (quả cầu lửa đỏ vàng rực + tia lửa văng lan)
    nemtan_1: a => {
      a.p('M52 48Q28 56 6 92Q38 90 64 58Z', '#e0522b', { lw: 5.5 });
      a.p('M54 52Q38 60 22 82Q42 78 58 60Z', '#f6ad3a', { lw: 0 });
      a.e(66, 36, 22, 22, '#e0522b', { lw: 5.5, sh: [['M72 14Q94 36 66 58H92V14Z', '#a8281c']] });
      a.e(64, 36, 12, 12, '#fff3b8', { lw: 0 });
      a.e(26, 24, 9, 9, '#f6ad3a', { lw: 4 });
      a.e(82, 74, 9, 9, '#e0522b', { lw: 4 });
      a.l('M38 30L46 34M72 64L78 70', 5);
    },
    // Nhánh 1 (Culi Hoả) — VẼ MỚI: Phun Than Hồng (dải lửa rực phun ngang hình quạt kèm cục than hồng)
    culi_phunthan: a => {
      a.p('M6 50Q38 22 92 14Q82 34 94 50Q82 66 92 86Q38 78 6 50Z', '#e0522b', { lw: 5.5, sh: [
        ['M14 50Q44 34 82 30Q74 50 82 70Q44 66 14 50Z', '#f6ad3a'],
        ['M22 50Q44 44 66 44Q60 50 66 56Q44 56 22 50Z', '#fff3b8'],
      ] });
      for (const [x, y, r] of [[68, 28, 8], [80, 52, 9], [64, 72, 7.5]]) a.e(x, y, r, r, '#3b1d1f', { lw: 4, sh: [[`M${x - 4} ${y}L${x + 4} ${y}`, '#f6ad3a', 3.5]] });
    },
    // Nhánh 1 (Culi Hoả) — nâng từ omthan: Ôm Than Chạy (ôm than đỏ rực kèm vệt lửa tốc độ vút đi)
    omthan_1: a => {
      a.p('M6 26H42L34 42H6ZM2 54H36L28 70H2ZM10 80H46L38 92H10Z', '#f6ad3a', { lw: 4.5, sh: [['M4 34H36M4 62H32', '#e0522b', 4]] });
      a.e(58, 50, 27, 27, '#3b1d1f', { lw: 5.5, sh: [['M40 42L58 48L68 32M58 48L64 68L80 64M64 68L48 76', '#e0522b', 9], ['M42 43L58 48L66 34M58 48L64 66L78 63', '#fff3b8', 3.5]] });
      a.t('M26 32Q16 70 48 78', 10, '#54383c', 4.5);
      a.t('M90 32Q100 70 68 78', 10, '#54383c', 4.5);
    },
    // Nhánh 2 (Culi Khói) — nâng từ nemtan: Ném Tàn Khói (viên than xám ẩm nổ cụm khói mù)
    nemtan_2: a => {
      a.p('M10 86Q4 68 22 62Q20 42 40 44Q46 28 62 36Q74 50 58 64Q64 82 44 84Q26 96 10 86Z', '#c6cad6', { lw: 5.5, sh: [['M14 78Q40 90 62 64V94H14Z', '#9aa0b3'], [spiral(34, 68, 12), '#5b5e74', 4]] });
      a.e(68, 34, 19, 19, '#5b5e74', { lw: 5.5, sh: [['M74 14Q92 34 68 54H90V14Z', '#3d4054'], ['M58 28L70 32L76 44', '#f08a2a', 5]] });
      a.e(24, 28, 7, 7, '#c6cad6', { lw: 4 });
    },
    // Nhánh 2 (Culi Khói) — nâng từ vongkhoi: Vòng Khói Nối (3 vòng khói tím xám lồng xích có khoá nối)
    vongkhoi_2: a => {
      for (const [x, y, r, c] of [[30, 68, 22, '#9aa0b3'], [68, 34, 20, '#c6cad6'], [76, 74, 13, '#8c8fa3']]) {
        a.e(x, y, r, r * .8, null, { lw: 14 });
        a.e(x, y, r, r * .8, null, { lw: 7, k: c });
      }
      a.p('M38 40H62V62H38Z', '#5b5e74', { lw: 5, sh: [['M52 38H66V64H52Z', '#3d4054']] });
      a.e(50, 51, 4.5, 4.5, '#f0b42e', { lw: 0 });
    },
    // Nhánh 2 (Culi Khói) — VẼ MỚI: Lẩn Vào Khói (cột khói uốn lượn tan lên trời, rải 3 đốm than âm ỉ)
    culi_lankhoi: a => {
      a.p('M48 92Q22 76 34 54Q44 38 30 24Q42 6 62 12Q78 18 68 38Q58 54 72 70Q78 86 48 92Z', '#c6cad6', { lw: 5.5, sh: [
        ['M56 10Q82 36 56 94H84V10Z', '#8c8fa3'],
        ['M46 28Q56 44 44 62', '#fff', 4.5],
      ] });
      for (const [x, y] of [[18, 76], [84, 72], [20, 32]]) {
        a.e(x, y, 9, 9, '#ee5a2c', { lw: 4 });
        a.e(x, y, 4, 4, '#fbd15c', { lw: 0 });
      }
    },

    // ==================== 8. NGHÉ ĐẦM (ngheo) ====================
    // Gốc — VẼ MỚI: Lội Bùn Húc Ngang (sừng trâu lướt ngang rẽ sóng bùn nước húc đôi)
    ngheo_cuoi: a => {
      a.p('M4 90Q24 62 54 70Q78 76 96 58V94H4Z', '#8a6a48', { lw: 5.5, sh: [['M6 82Q50 96 96 72V98H6Z', '#5f4530']] });
      a.p('M14 70Q34 38 72 34Q60 54 44 68Z', '#6cc3e0', { lw: 5, sh: [['M22 64Q40 48 64 42', '#d6f2f6', 4.5]] });
      a.t('M10 30Q44 12 86 38', 14, '#e9d8b4', 5);
      a.p(sao4(82, 40, 16, .36), '#f7c52e', { lw: 4 });
      a.p(sao4(64, 18, 12, .36), '#fff3b8', { lw: 3.5 });
    },
    // Nhánh 1 (Trâu Đầm) — nâng từ hucnhe: Húc Đằm Lưng (cặp sừng dày ôm tấm khiên giáp bùn)
    hucnhe_1: a => {
      a.t('M16 26Q22 76 58 74Q88 70 86 28', 15, '#d8c298', 5.5);
      a.p('M50 18L76 28Q78 62 50 78Q22 62 24 28Z', '#8a6a48', { lw: 5.5, sh: [
        ['M50 16H80V82H50Z', '#5f4530'],
        ['M50 24L68 32Q68 54 50 66Q32 54 32 32Z', '#7fb7c9'],
      ] });
      a.l('M50 4V16M30 8L36 18M70 8L64 18', 6);
    },
    // Nhánh 1 (Trâu Đầm) — nâng từ dambun: Đằm Bùn Dày (vũng bùn sẫm dày + khiên kép thép lam + tia tẩy sạch)
    dambun_1: a => {
      a.p('M6 66Q50 44 94 66Q94 92 50 94Q6 92 6 66Z', '#5f4530', { lw: 6, sh: [['M12 74Q50 92 88 72', '#a88a5e', 7]] });
      a.p('M50 6L78 16Q80 50 50 68Q20 50 22 16Z', '#51647f', { lw: 6, sh: [
        ['M50 4H84V72H50Z', '#35445d'],
        ['M50 16L68 24Q68 46 50 56Q32 46 32 24Z', '#7fb7c9'],
      ] });
      a.p(sao4(16, 22, 13, .34), '#d6f2f6', { lw: 4 });
      a.p(sao4(84, 22, 13, .34), '#fff6cc', { lw: 4 });
    },
    // Nhánh 1 (Trâu Đầm) — VẼ MỚI: Chắn Bờ Đầm (lưng trâu xám đậm & cặp sừng cong ghì thế sau bờ khiên bùn-nước)
    ngheo_chanbo: a => {
      // Đôi sừng trâu cong rộng hai bên ghì thế phía sau
      a.p('M34 38Q8 34 8 10Q20 18 36 22Z', '#ebd9b4', { lw: 5, sh: [['M8 10Q18 24 36 32L34 40Q10 36 8 10Z', '#bfa478']] });
      a.p('M66 38Q92 34 92 10Q80 18 64 22Z', '#ebd9b4', { lw: 5, sh: [['M92 10Q82 24 64 32L66 40Q90 36 92 10Z', '#bfa478']] });
      // Tai trâu nhỏ dưới sừng
      a.p('M20 40Q8 42 12 52Q22 52 28 46Z', '#3b4556', { lw: 4.5 });
      a.p('M80 40Q92 42 88 52Q78 52 72 46Z', '#3b4556', { lw: 4.5 });
      // Tấm lưng & vai trâu xám đậm gồ rộng chắc nịch phía sau bờ đầm
      a.p('M14 66Q16 24 50 20Q84 24 86 66Z', '#4c586b', { lw: 6, sh: [
        ['M52 18H90V68H52Z', '#313a4a'],
        ['M32 34Q50 28 68 34', '#6d7c92', 5],
      ] });
      // Mũi/mắt trâu nhìn lỳ lợm hé ngay trên bờ khiên
      a.l('M34 46L44 49M66 46L56 49', 4.5, '#eaf4ff');
      // Bờ đầm bùn-nước hình tấm khiên rộng chắn ngang phía trước
      a.p('M6 56Q50 46 94 56L86 88Q50 96 14 88Z', '#8a5d3b', { lw: 6, sh: [
        ['M50 46H96V96H50Z', '#5e3c24'],
        ['M14 78Q50 86 86 78', '#b58458', 5],
      ] });
      // Đỉnh sóng nước xanh lam cuộn ôm bờ khiên
      a.p('M8 58Q28 46 50 54Q72 46 92 58Q74 72 50 66Q26 72 8 58Z', '#4aa8c8', { lw: 5, sh: [
        ['M50 46H96V74H50Z', '#2d7c9c'],
        ['M16 58Q34 52 50 58Q68 52 84 58', '#d8f6fc', 4.5],
      ] });
      // Khóm cỏ đầm hai bên bờ
      a.p(leaf(12, 86, 18, 6, -1.9), '#5fa448', { lw: 3.5 });
      a.p(leaf(88, 86, 18, 6, -1.2), '#5fa448', { lw: 3.5 });
    },
    // Nhánh 2 (Trâu Cày) — nâng từ hucnhe: Húc Gãy Ách (cặp sừng húc gãy đôi thanh ách gỗ)
    hucnhe_2: a => {
      a.t('M18 34Q24 78 58 76Q88 72 84 36', 14, '#e8dcc0', 5);
      a.g.save(); a.g.translate(30, 34); a.g.rotate(-.32);
      a.p('M-24 -9H18L12 9H-24Z', '#b98a4a', { lw: 5, sh: [['M-24 2H16V12H-24Z', '#7a4f22']] });
      a.g.restore();
      a.g.save(); a.g.translate(72, 34); a.g.rotate(.32);
      a.p('M-18 -9H24V9H-12Z', '#b98a4a', { lw: 5, sh: [['M-14 2H24V12H-14Z', '#7a4f22']] });
      a.g.restore();
      a.p(sao4(50, 22, 16, .36), '#e4574c', { lw: 4 });
    },
    // Nhánh 2 (Trâu Cày) — VẼ MỚI: Húc Phá Bờ (mũi sắt húc vỡ toang bờ đất nâu văng cục)
    ngheo_phabo: a => {
      a.p('M4 92V44L32 34L44 64L34 92Z', '#8a5a38', { lw: 5.5, sh: [['M24 34L46 64L34 94H24Z', '#5f3a22']] });
      a.p('M96 92V44L68 34L56 64L66 92Z', '#8a5a38', { lw: 5.5, sh: [['M74 34H98V94H72Z', '#5f3a22']] });
      a.p('M50 10L74 52L50 80L26 52Z', '#9fb0b8', { lw: 5.5, sh: [['M50 8L76 52L50 82Z', '#6d7f89']] });
      a.e(24, 18, 8, 7, '#8a5a38', { lw: 4 });
      a.e(78, 18, 8, 7, '#8a5a38', { lw: 4 });
      a.l('M50 80V94M36 84L26 94M64 84L74 94', 6);
    },
    // Nhánh 2 (Trâu Cày) — nâng từ nuocmat: Nước Ruộng Cày (giọt nước ruộng rẽ lưỡi cày sắt + tia lực vàng)
    nuocmat_2: a => {
      a.p('M50 8C64 32 80 46 80 64A30 28 0 0 1 20 64C20 46 36 32 50 8Z', '#4e9ec0', { lw: 6, sh: [
        ['M60 20Q80 60 50 94H90V20Z', '#2d6f8e'],
        ['M18 76Q50 64 82 76V96H18Z', '#8a5a38'],
      ] });
      a.p('M14 78Q44 58 88 30Q80 56 54 74Q32 86 14 78Z', '#9fb0b8', { lw: 5, sh: [['M48 64L88 30Q80 58 52 76Z', '#6d7f89']] });
      a.p(sao4(22, 26, 14, .36), '#f0b42e', { lw: 4 });
    },

    // ==================== 9. DÊ CUỘN (de) ====================
    // Gốc — VẼ MỚI: Húc Bung Đá Tảng (tảng đá xám vỡ làm tư dưới tia điện vàng)
    de_cuoi: a => {
      a.p('M8 46L20 12L46 22L38 46Z', '#a89a8c', { lw: 5.5, sh: [['M30 16L48 22L40 48H30Z', '#786b60']] });
      a.p('M56 14L86 18L92 48L62 44Z', '#a89a8c', { lw: 5.5, sh: [['M74 16L94 48H68Z', '#786b60']] });
      a.p('M10 60L38 56L44 88L16 86Z', '#a89a8c', { lw: 5.5, sh: [['M28 56L46 88H30Z', '#786b60']] });
      a.p('M60 56L90 60L84 90L54 84Z', '#a89a8c', { lw: 5.5, sh: [['M72 58L92 60L86 92H70Z', '#786b60']] });
      a.p(sao4(50, 50, 32, .36), '#f7c52e', { lw: 5 });
      a.p(sao4(50, 50, 14, .4), '#fff8d4', { lw: 0 });
    },
    // Nhánh 1 (Dê Sét) — nâng từ huccuon: Húc Cuộn Toé Điện (sừng cuộn vàng rực toé 3 tia sét quanh vòng)
    huccuon_1: a => {
      a.l(spiral(50, 50, 36, 1, 2), 19);
      a.l(spiral(50, 50, 36, 1, 2), 10, '#f7cf3c');
      a.p('M74 4L60 28H72L66 44L88 22H76L84 4Z', '#fff6cc', { lw: 4 });
      a.p('M20 56L6 80H18L12 96L34 74H22L30 56Z', '#7fe3ff', { lw: 4 });
      a.l('M16 14L28 24M84 80L94 88', 6, '#f7c52e');
    },
    // Nhánh 1 (Dê Sét) — nâng từ vachda: Phóng Vách Giật Sét (vách đá mây giông + cú phóng giật sét vàng)
    vachda_1: a => {
      a.p('M4 96V34L30 24L36 54L56 60L60 96Z', '#55606f', { lw: 5.5, sh: [['M26 20L38 52L58 62V100H40L20 52Z', '#3b4452']] });
      a.p('M4 34Q2 16 20 14Q28 4 44 12Q56 14 52 28Z', '#8c99a8', { lw: 5 });
      a.p('M46 34L92 8L88 32L96 36L62 62Z', '#fff5cc', { lw: 5.5, sh: [['M60 62L96 32V62Z', '#f7cf3c']] });
      a.p('M74 42L56 68H68L62 96L88 64H76L84 42Z', '#f7c52e', { lw: 4.5 });
    },
    // Nhánh 1 (Dê Sét) — nâng từ napsung: Nạp Sừng Đỉnh Núi (hai sừng trên đỉnh núi hứng tia sét lớn từ trời)
    napsung_1: a => {
      a.p('M4 96L30 62L50 76L72 60L96 96Z', '#55606f', { lw: 5.5, sh: [['M52 74L72 60L98 96H52Z', '#3b4452']] });
      a.t('M24 80Q6 48 28 18M76 80Q94 48 72 18', 12, '#f7cf3c', 5);
      a.p('M58 2L32 42H48L40 82L72 36H56L68 2Z', '#f7c52e', { lw: 5, sh: [['M54 10L40 38H52L46 66L64 38Z', '#fff8d4']] });
      a.p(sao4(50, 44, 16, .28), '#7fe3ff', { lw: 3.5 });
    },
    // Nhánh 2 (Dê Bịt Mắt) — nâng từ huccuon: Húc Cuộn Quờ Trúng (sừng cuộn nâu thắt khăn đỏ móc sao vàng)
    huccuon_2: a => {
      a.l(spiral(50, 56, 34, 1, 2), 18);
      a.l(spiral(50, 56, 34, 1, 2), 9, '#c47a34');
      a.p('M8 22Q50 8 92 22L88 38Q50 26 12 38Z', '#d5402b', { lw: 5, sh: [['M8 30Q50 20 92 30V40H8Z', '#8e2320']] });
      a.p(sao4(78, 76, 18, .4), '#f7c52e', { lw: 4.5 });
    },
    // Nhánh 2 (Dê Bịt Mắt) — VẼ MỚI: Lao Mù Quáng (đường lao zíc zắc khăn đỏ 3 cú va toé điện)
    de_laomu: a => {
      a.l('M12 18L76 26L22 54L84 78', 16);
      a.l('M12 18L76 26L22 54L84 78', 8, '#d5402b');
      a.l('M16 20L70 27L28 53L78 75', 3, '#f7c52e');
      a.p(sao4(76, 26, 17, .38), '#f7c52e', { lw: 4.5 });
      a.p(sao4(22, 54, 17, .38), '#f7c52e', { lw: 4.5 });
      a.p(sao4(82, 78, 18, .38), '#fff3b8', { lw: 4.5 });
      a.t('M14 82Q24 88 36 82', 8, '#c47a34', 4);
    },
    // Nhánh 2 (Dê Bịt Mắt) — VẼ MỚI: Bịt Mắt Chạy Loạn (vòng tròn khăn đỏ chạy cuồng kèm tia điện & dấu móng)
    de_chayloan: a => {
      a.l('M22 28A34 34 0 1 1 20 68', 16);
      a.l('M22 28A34 34 0 1 1 20 68', 8, '#d5402b');
      a.p('M10 46L34 32L24 58Z', '#d5402b', { lw: 4.5 });
      a.p('M54 24L40 50H52L46 74L68 46H56L64 24Z', '#f7c52e', { lw: 4.5 });
      a.p('M66 10L78 4L84 16L72 22Z', '#4a3a40', { lw: 4 });
      a.p('M74 78L86 72L92 84L80 90Z', '#4a3a40', { lw: 4 });
    },

    // ==================== 10. CÒ NÓN (co) ====================
    // Gốc — VẼ MỚI: Sà Cánh Gắp Mồi (mặt trời vàng sau đôi cánh cò trắng sà mỏ cam lao xuống)
    co_cuoi: a => {
      a.e(26, 26, 18, 18, '#fbd15c', { lw: 5, sh: [['M30 8Q46 26 24 44H46V8Z', '#f2a22c']] });
      a.p('M10 66Q24 28 74 22Q54 44 62 56Q42 54 28 70Z', '#fbf6e8', { lw: 5.5, sh: [['M14 64Q44 56 74 22L62 58Z', '#cfd8cf']] });
      a.p('M40 50L92 86L66 56L52 44Z', '#ec9a34', { lw: 5.5, sh: [['M46 54L92 86L56 64Z', '#c06f1b']] });
      a.l('M70 16L84 26M80 34L94 44M26 84L44 92', 6);
    },
    // Nhánh 1 (Cò Quai Thao) — nâng từ mo: Mổ Tép Múa Nón (mỏ cam múa kèm dải lụa hồng và 2 tia mổ nhịp đôi)
    mo_1: a => {
      a.t('M10 18Q42 4 68 24Q84 36 90 20', 8, '#d9476a', 4.5);
      a.p('M6 34Q50 26 92 58Q48 56 6 54Z', '#e87834', { lw: 5.5, sh: [['M6 45Q50 43 92 58L50 61H6Z', '#c06f1b']] });
      a.p('M6 58Q40 60 70 64Q40 76 6 76Z', '#e87834', { lw: 5.5 });
      a.p(sao4(82, 80, 15, .36), '#f0b42e', { lw: 4 });
      a.p(sao4(52, 84, 11, .36), '#d9476a', { lw: 3.5 });
    },
    // Nhánh 1 (Cò Quai Thao) — nâng từ saicanh: Sải Cánh Quan Họ (cánh trắng viền san hô-ngọc lục + vệt lụa hồng chém)
    saicanh_1: a => {
      a.p('M6 76Q14 14 90 8Q88 22 76 26Q86 28 80 40Q72 46 64 44Q72 50 64 60Q54 64 48 60Q52 70 42 76Q24 84 6 76Z', '#fbf6e8', { lw: 5.5, sh: [
        ['M6 78Q48 66 88 10L94 84H6Z', '#cfd8cf'],
        ['M60 10L94 8L82 44L56 36Z', '#e9785f'],
        ['M32 52L68 50L52 80L22 80Z', '#4a9a7c'],
      ] });
      a.t('M14 90Q52 76 92 56', 9, '#d9476a', 4.5);
      a.l('M26 88Q58 76 86 60', 3, '#f0b42e');
    },
    // Nhánh 1 (Cò Quai Thao) — nâng từ nghiengnon: Nghiêng Nón Quai Thao (vành nón quai thao nghiêng kèm 2 tua lụa hồng)
    nghiengnon_1: a => {
      a.t('M20 56V78M78 40V68', 5, '#d9476a', 3.5);
      a.p('M12 74H28L30 94H10Z', '#d9476a', { lw: 4.5 });
      a.p('M70 64H86L88 88H68Z', '#d9476a', { lw: 4.5 });
      a.g.save(); a.g.translate(50, 40); a.g.rotate(-.24);
      a.e(0, 0, 44, 21, '#ecd3a0', { lw: 5.5, sh: [['M-44 6Q0 28 46 2V26H-44Z', '#c49a5c'], [a.E(0, -2, 22, 9), '#f7e6bf']] });
      a.g.restore();
      a.p(sao4(52, 82, 13, .36), '#4a9a7c', { lw: 4 });
    },
    // Nhánh 2 (Cò Gánh Gạo) — VẼ MỚI: Mổ Thóc Chia Đều (thúng tre bật hạt thóc vàng bay tới tia hồi xanh)
    co_mothoc: a => {
      a.p('M6 62H62L52 92H16Z', '#cfa25a', { lw: 5.5, sh: [['M40 60H64L54 94H38Z', '#8a6126'], ['M12 74H56M24 62L26 92M42 62L40 92', '#8a6126', 3.5]] });
      a.e(34, 62, 28, 9, '#e9b93c', { lw: 5 });
      a.l('M38 48Q54 20 82 22', 11); a.l('M38 48Q54 20 82 22', 4.5, '#fbd968');
      for (const [x, y, r] of [[34, 38, -.6], [52, 24, -.2], [70, 36, .4], [22, 46, -1]]) a.e(x, y, 8, 4.5, '#fbd968', { rot: r, lw: 3.5 });
      hoiCong(a, 80, 68, 15, '#7fb84e');
    },
    // Nhánh 2 (Cò Gánh Gạo) — nâng từ nghiengnon: Nghiêng Nón Che Thóc (nón lá đan vàng nghiêng che đống thóc và khiên)
    nghiengnon_2: a => {
      a.p('M14 90Q26 62 56 64Q82 66 90 90Z', '#e9b93c', { lw: 5.5, sh: [['M56 62H92V92H56Z', '#c98f1e'], ['M28 76L36 74M46 78L54 76M66 80L74 78', '#fff5cc', 4]] });
      a.g.save(); a.g.translate(46, 40); a.g.rotate(-.28);
      a.p('M0 -34L44 20Q0 38 -44 20Z', '#cfa25a', { lw: 5.5, sh: [['M4 -34L48 22L12 32Z', '#8a6126'], ['M-22 -6Q0 4 22 -6M-34 8Q0 22 34 8', '#78501c', 4]] });
      a.g.restore();
      khienNho(a, 78, 70, .78, '#7fb7c9', '#4d8ba0');
    },

    // ==================== 11. BÉ CHƯNG (chung) ====================
    // Gốc — VẼ MỚI: Ép Khuôn Vuông Vắn (khuôn gỗ vuông ép bánh chưng lá xanh sáng dấu hồi)
    chung_cuoi: a => {
      a.p('M22 22H78V78H22Z', '#4e8a3a', { lw: 5, sh: [['M54 20H80V80H50Z', '#2f5f2c']] });
      a.p('M8 14H92V28H8ZM8 72H92V86H8ZM14 8H28V92H14ZM72 8H86V92H72Z', '#c99252', { lw: 4.5, sh: [['M72 8H86V92H72ZM8 72H92V86H8Z', '#8a5a2b']] });
      a.p(sao4(50, 50, 18, .36), '#fff6cc', { lw: 4 });
    },
    // Nhánh 1 (Cụ Chưng) — nâng từ lanvuong: Lăn Vuông Nặng Lá (bánh chưng lá đậm lăn cùng tấm khiên sắt chắn cạnh)
    lanvuong_1: a => {
      a.g.save(); a.g.translate(48, 46); a.g.rotate(.32);
      a.p('M-28 -28H28V28H-28Z', '#3b702d', { lw: 5.5, sh: [['M6 -30H40V40H-10Q14 10 6 -30Z', '#244a20']] });
      a.t('M-9 -28V28M9 -28V28M-28 -9H28M-28 9H28', 3.5, '#ecd29a', 2.5);
      a.g.restore();
      a.l('M4 90H56M2 70H16M4 50H14', 6);
      khienNho(a, 78, 66, .88, '#7fb7c9', '#4d8ba0');
    },
    // Nhánh 1 (Cụ Chưng) — VẼ MỚI: Đập Bụng Lá (tấm bánh chưng dày đập ngang xuống mặt đất toé sóng bụi)
    chung_dapla: a => {
      a.p('M10 30Q10 18 24 18H76Q90 18 90 30V58Q90 70 76 70H24Q10 70 10 58Z', '#4e8a3a', { lw: 6, sh: [
        ['M58 14H94V74H54Z', '#2f5f2c'],
        ['M34 18V70M66 18V70M10 44H90', '#ecd29a', 5],
      ] });
      a.p('M4 86Q18 72 34 86Q50 74 66 86Q82 72 96 86V96H4Z', '#b8935a', { lw: 5, sh: [['M8 88H92V96H8Z', '#8a5a2b']] });
      a.l('M26 6V14M50 4V14M74 6V14', 6);
    },
    // Nhánh 1 (Cụ Chưng) — nâng từ goila: Gói Lá Chung Nồi (hai lá khiên xếp đôi chung dây lạt và làn khói ấm)
    goila_1: a => {
      a.l('M34 18Q30 10 36 4M66 18Q62 10 68 4', 8); a.l('M34 18Q30 10 36 4M66 18Q62 10 68 4', 3.5, '#fff');
      a.p('M38 14L72 28Q74 72 38 92Q4 72 6 28Z', '#3b702d', { lw: 5.5, sh: [['M38 12H76V94H38Z', '#244a20'], ['M38 18V86M38 42L18 34M38 62L16 54', '#7db356', 4.5]] });
      a.p('M62 16L94 30Q96 74 62 94Q28 74 30 30Z', '#4e8a3a', { lw: 5.5, sh: [['M62 14H98V96H62Z', '#2f5f2c'], ['M62 20V88M62 44L82 36M62 64L84 56', '#7db356', 4.5]] });
      a.t('M14 54Q50 66 86 54', 7, '#ecd29a', 4);
    },
    // Nhánh 2 (Anh Tét) — nâng từ lanvuong: Lăn Tròn (đòn bánh tét tròn lăn vút để lại vệt tốc độ)
    lanvuong_2: a => {
      a.l('M4 90H62M2 68H20M4 46H18', 6.5);
      a.g.save(); a.g.translate(58, 48); a.g.rotate(-.32);
      a.p('M-26 -24H18Q34 -24 34 0Q34 24 18 24H-26Z', '#4d8f3c', { lw: 5.5, sh: [
        ['M-26 6H36V28H-26Z', '#2c5c2a'],
        ['M-10 -24V24M6 -24V24M20 -22V22', '#f3e2b8', 5],
      ] });
      a.e(-24, 0, 14, 24, '#eef0cc', { lw: 5 });
      a.e(-24, 0, 8, 14, '#f2c64a', { lw: 3.5 });
      a.e(-24, 0, 4, 6, '#d98a7a', { lw: 0 });
      a.g.restore();
    },
    // Nhánh 2 (Anh Tét) — nâng từ buoclat: Buộc Lạt Giật Ngược (nút lạt chéo thắt chặt + mũi tên giật lùi mạnh)
    buoclat_2: a => {
      a.t('M10 34Q50 64 92 34M10 78Q50 48 92 78', 8, '#f3e2b8', 5);
      a.e(50, 56, 15, 15, '#4d8f3c', { lw: 5, sh: [['M52 40H68V72H52Z', '#2c5c2a']] });
      a.p(leaf(50, 66, 30, 7, 1.2), '#f3e2b8', { lw: 4 });
      a.p(leaf(50, 66, 30, 7, 2), '#f3e2b8', { lw: 4 });
      a.t('M86 18Q52 8 28 22', 9, '#f2c64a', 4.5);
      a.p('M10 26L34 10L34 36Z', '#f2c64a', { lw: 4.5 });
    },
    // Nhánh 2 (Anh Tét) — VẼ MỚI: Cuốn Tròn Lấy Đà (bánh tét xoay chong chóng lá xanh tung vòng gió)
    chung_cuontron: a => {
      for (let i = 0; i < 4; i++) {
        a.g.save(); a.g.translate(50, 50); a.g.rotate(i * Math.PI / 2);
        a.p('M0 -14Q26 -44 44 -20Q36 0 12 -4Z', i % 2 ? '#4d8f3c' : '#7fbf5c', { lw: 5 });
        a.g.restore();
      }
      a.e(50, 50, 22, 22, '#eef0cc', { lw: 5.5 });
      a.e(50, 50, 13, 13, '#f2c64a', { lw: 4 });
      a.e(50, 50, 5.5, 5.5, '#d98a7a', { lw: 0 });
    },

    // ==================== 12. RÙA BIA (rua) ====================
    // Gốc — VẼ MỚI: Đội Bia Qua Sân (mai rùa cõng bia đá thẳng đứng bò rầm rầm trên nền nứt)
    rua_cuoi: a => {
      a.p('M36 8H64V54H36Z', '#b8b4a2', { lw: 5.5, sh: [['M52 6H68V56H52Z', '#86826f'], ['M44 20H56M44 32H56M44 44H56', '#6b6757', 4]] });
      a.p('M14 82Q16 44 50 44Q84 44 86 82Z', '#8a6a48', { lw: 5.5, sh: [['M56 42H90V86H56Z', '#5f4530'], ['M36 52L30 74M64 52L70 74M32 66H68', '#5f4530', 4]] });
      a.p('M4 82H96V94H4Z', '#7f9070', { lw: 5 });
      a.l('M6 56H18M2 68H14M80 94L70 84L60 94', 5.5);
    },
    // Nhánh 1 (Rùa Bảng Vàng) — VẼ MỚI: Ghi Danh Bảng Vàng (con triện đỏ viền vàng đóng dấu rực rỡ)
    rua_ghidanh: a => {
      a.p('M42 8H58Q66 26 60 36H40Q34 26 42 8Z', '#e6b53a', { lw: 5.5, sh: [['M52 6H66V38H52Z', '#a87411']] });
      a.p('M20 34H80V90H20Z', '#b3261e', { lw: 6, sh: [
        ['M62 32H84V94H62Z', '#7e1813'],
        ['M28 42H72V82H28Z', '#f7cf3c', 5],
        ['M40 50V74M60 50V74M40 62H60M50 44V80', '#f7cf3c', 5],
      ] });
      a.l('M8 72L16 66M92 72L84 66M10 90L18 86M90 90L82 86', 6, '#e6b53a');
    },
    // Nhánh 1 (Rùa Bảng Vàng) — nâng từ khacten: Khắc Tên Cả Đội (bia son vàng + đục vàng + 3 tia sao bay lên)
    khacten_1: a => {
      a.p('M10 34H62V94H10Z', '#b3261e', { lw: 5.5, sh: [['M48 30H68V96H48Z', '#7e1813'], ['M14 38H58V90H14Z', '#e6b53a', 5]] });
      a.l('M22 50H42M32 44V60M22 72H44M32 66V84', 5, '#f7cf3c');
      a.p('M86 6L96 16L60 54L50 56L52 46Z', '#f7cf3c', { lw: 5 });
      a.p(sao4(22, 18, 12, .36), '#f7cf3c', { lw: 3.5 });
      a.p(sao4(48, 16, 10, .36), '#fff6cc', { lw: 3.5 });
      a.p(sao4(82, 74, 13, .36), '#f7cf3c', { lw: 4 });
    },
    // Nhánh 1 (Rùa Bảng Vàng) — nâng từ biado: Bia Đổ Rạng Danh (bia sơn son thếp vàng đổ ập toé sao vàng)
    biado_1: a => {
      a.g.save(); a.g.translate(54, 46); a.g.rotate(.7);
      a.p('M-22 40V-20Q-22 -42 0 -42Q22 -42 22 -20V40Z', '#e6b53a', { lw: 5.5, sh: [
        ['M8 -44H30V44H8Z', '#a87411'],
        ['M-14 32V-16Q-14 -32 0 -32Q14 -32 14 -16V32Z', '#b3261e'],
        ['M-8 -16H8M-8 -2H8M-8 12H8', '#f7cf3c', 4.5],
      ] });
      a.g.restore();
      a.l('M4 92H96', 6);
      a.p(sao4(16, 68, 13, .36), '#f7cf3c', { lw: 3.5 });
      a.p(sao4(84, 72, 12, .36), '#fff6cc', { lw: 3.5 });
    },
    // Nhánh 2 (Rùa Cõng Tháp) — nâng từ dapmai: Đập Chân Tháp (mai rêu cõng tầng tháp sáng đèn dập tung sóng hồ)
    dapmai_2: a => {
      a.p('M30 8H70V34H30Z', '#c9b592', { lw: 5, sh: [['M56 6H74V36H56Z', '#8c7a58']] });
      a.p('M44 34V22Q50 14 56 22V34Z', '#fbd15c', { lw: 3.5 });
      a.p('M10 74Q12 30 50 28Q88 30 90 74Z', '#8a7a52', { lw: 6, sh: [['M58 26Q88 48 68 78H96V26Z', '#574a2e'], ['M36 38L30 56L40 72M64 38L70 56L60 72', '#574a2e', 4.5]] });
      a.p('M4 92Q24 76 50 86Q76 76 96 92V98H4Z', '#6cb8cf', { lw: 5 });
    },
    // Nhánh 2 (Rùa Cõng Tháp) — VẼ MỚI: Cõng Nặng Thay Bạn (mái tháp đỏ che tấm khiên xanh sáng ấm bên trong)
    rua_congban: a => {
      a.p('M18 42H82V90H18Z', '#c9b592', { lw: 5.5, sh: [['M62 40H86V94H62Z', '#8c7a58']] });
      a.p('M28 90V56Q50 40 72 56V90Z', '#fbd15c', { lw: 4.5 });
      a.p('M6 46L50 10L94 46Z', '#c8392b', { lw: 6, sh: [['M50 8L98 48H50Z', '#8e2320']] });
      khienNho(a, 50, 70, .82, '#6cb8cf', '#3b7f9d');
    },
    // Nhánh 2 (Rùa Cõng Tháp) — nâng từ biado: Tháp Nghiêng (ngọn tháp 3 tầng nghiêng đổ rơi ngói đỏ)
    biado_2: a => {
      a.g.save(); a.g.translate(54, 48); a.g.rotate(.58);
      a.p('M-22 14H22V40H-22Z', '#c9b592', { lw: 5, sh: [['M6 12H26V42H6Z', '#8c7a58']] });
      a.p('M-16 -12H16V14H-16Z', '#c9b592', { lw: 5, sh: [['M4 -14H20V16H4Z', '#8c7a58']] });
      a.p('M-22 -12L0 -42L22 -12Z', '#c8392b', { lw: 5, sh: [['M0 -44L26 -10H0Z', '#8e2320']] });
      a.p('M-6 40V26Q0 18 6 26V40Z', '#fbd15c', { lw: 3 });
      a.p('M-5 14V2Q0 -5 5 2V14Z', '#fbd15c', { lw: 3 });
      a.g.restore();
      a.l('M4 92H96', 6);
      a.p('M76 58L90 54L86 68L72 72Z', '#c8392b', { lw: 4 });
      a.p('M10 66L24 62L20 76L6 80Z', '#c8392b', { lw: 4 });
    },

    // ==================== 13. NIÊU CON (nieu) ====================
    // Gốc — VẼ MỚI: Đậy Vung Giữ Hơi (chiếc vung đất khổng lồ úp che luồng hơi ấm và dấu hồi xanh)
    nieu_cuoi: a => {
      a.p('M14 54H86Q88 90 50 92Q12 90 14 54Z', '#fffaf0', { lw: 5, sh: [['M52 52H90V94H52Z', '#e2d6b4']] });
      a.p('M40 24Q36 8 50 7Q64 8 60 24Z', '#6f3323', { lw: 5 });
      a.p('M6 56Q14 20 50 20Q86 20 94 56Q50 68 6 56Z', '#a9583a', { lw: 6, sh: [['M58 18Q90 36 84 62H98V18Z', '#6f3323'], ['M22 44Q32 32 48 32', '#d58a5e', 5]] });
      hoiCong(a, 50, 76, 14, '#6cc452');
    },
    // Nhánh 1 (Niêu Đầy) — nâng từ govung: Gõ Vung Gọi Cơm (vung viền đỏ + đôi đũa gõ bật vòng âm vàng xanh)
    govung_1: a => {
      a.p('M12 58Q18 26 50 26Q82 26 88 58Q50 72 12 58Z', '#a9583a', { lw: 5.5, sh: [['M58 20Q90 40 80 66H96V20Z', '#6f3323'], ['M10 50Q50 64 90 50V64Q50 76 10 64Z', '#c8362c']] });
      a.p('M40 28Q36 10 50 9Q64 10 60 28Z', '#6f3323', { lw: 5 });
      a.t('M60 40L92 8', 6, '#d9b06a', 4);
      a.t('M68 48L96 22', 6, '#d9b06a', 4);
      a.l('M10 78Q50 94 90 78', 11); a.l('M10 78Q50 94 90 78', 5, '#fbd15c');
      a.p(sao4(20, 22, 13, .36), '#6cc452', { lw: 4 });
    },
    // Nhánh 1 (Niêu Đầy) — VẼ MỚI: Cơm Nóng Đưa Hơi (dải hơi gạo mới vàng trắng uốn lên cùng hạt cơm & tia hồi)
    nieu_comnong: a => {
      a.p('M18 76H82L76 94H24Z', '#a9583a', { lw: 5.5, sh: [['M56 74H86V96H56Z', '#6f3323'], ['M16 74H84V82H16Z', '#c8362c']] });
      a.l('M34 70Q16 48 40 34Q62 22 46 8M64 70Q84 52 62 36Q46 24 64 10', 14);
      a.l('M34 70Q16 48 40 34Q62 22 46 8', 6.5, '#fffaf0');
      a.l('M64 70Q84 52 62 36Q46 24 64 10', 6.5, '#fbd15c');
      for (const [x, y, r] of [[20, 26, -.4], [82, 28, .5], [50, 50, .2]]) a.e(x, y, 7.5, 4.5, '#fffaf0', { rot: r, lw: 3.5 });
      a.p(sao4(82, 60, 12, .36), '#6cc452', { lw: 3.5 });
    },
    // Nhánh 1 (Niêu Đầy) — nâng từ xoicom: Xới Cơm Đầy Bát (bát cơm đầy vun + vòm bát khiên xanh úp che bên trên)
    xoicom_1: a => {
      a.p('M10 58H90Q88 92 50 94Q12 92 10 58Z', '#f3f0e6', { lw: 5.5, sh: [['M58 54H94V96H50Q70 78 58 54Z', '#cfd3cf'], ['M16 70Q50 78 84 70', '#c8362c', 6]] });
      a.p('M16 58Q18 38 36 38Q50 22 64 38Q82 38 84 58Z', '#fffaf0', { lw: 5, sh: [['M58 26Q78 40 70 60H88V26Z', '#e2d6b4']] });
      a.p('M14 40Q18 10 50 8Q82 10 86 40Q50 28 14 40Z', '#7fb7c9', { lw: 5.5, sh: [['M54 6Q86 12 88 42H54Z', '#4d8ba0']] });
    },
    // Nhánh 2 (Niêu Cháy) — nâng từ govung: Gõ Vung Cháy (vung cháy sẫm đỏ rực + đũa cả nện toé lửa)
    govung_2: a => {
      a.p('M10 60Q16 28 48 28Q80 28 86 60Q48 74 10 60Z', '#7d4030', { lw: 5.5, sh: [['M56 22Q88 42 78 68H94V22Z', '#472019'], ['M12 56Q48 68 84 56V66Q48 76 12 66Z', '#ee5a2c']] });
      a.p('M38 30Q34 12 48 11Q62 12 58 30Z', '#2b1a1b', { lw: 5 });
      a.g.save(); a.g.translate(74, 28); a.g.rotate(.65);
      a.p('M-8 -28H8L12 18Q0 28 -12 18Z', '#d9a354', { lw: 5, sh: [['M0 -28H14V26H0Z', '#a06a2c']] });
      a.g.restore();
      a.p(flame(22, 92, 30, 14), '#ee5a2c', { lw: 4 });
      a.p(flame(74, 92, 28, 13), '#f8d98c', { lw: 4 });
    },
    // Nhánh 2 (Niêu Cháy) — nâng từ phahoi: Phà Khói Khét (hai làn khói đen kẹp luồng lửa cháy rừng rực)
    phahoi_2: a => {
      for (const [x, k, c] of [[22, 1, '#5a5563'], [78, 1, '#5a5563'], [50, 1.15, '#ee5a2c']]) {
        const d = `M${x} 90Q${x - 16} ${90 - 22 * k} ${x} ${90 - 42 * k}Q${x + 16} ${90 - 62 * k} ${x} ${90 - 76 * k}`;
        a.l(d, 17); a.l(d, 8, c);
      }
      a.p(flame(50, 94, 40, 22), '#e2a13f', { lw: 4.5 });
      a.p(flame(50, 92, 22, 11), '#fff3b8', { lw: 0 });
    },
    // Nhánh 2 (Niêu Cháy) — VẼ MỚI: Khét Đáy Niêu (niêu đất nung có vành miệng & hai tai rõ ở trên, đáy cháy đỏ rực nện nứt toác mặt đất)
    nieu_khetday: a => {
      // Nền đất nứt toác và khe lửa nóng dưới đáy niêu
      a.p('M4 86L20 74L36 82L50 72L64 82L80 74L96 86V95H4Z', '#6a422c', { lw: 5, sh: [['M52 70H98V96H52Z', '#472a1c']] });
      a.l('M50 74L28 92M50 74L72 92M50 74V94M22 82L10 90M78 82L90 90', 9);
      a.l('M50 74L28 92M50 74L72 92M50 74V94', 4.5, '#f5932b');
      a.l('M50 74L36 86M50 74L64 86', 2.2, '#fff3b8');
      // Hai vệt gió nện thẳng từ trên xuống
      a.l('M10 12V30M90 12V30', 5.5);
      // Hai tai niêu đất rõ ràng hai bên vai trên
      a.p('M22 28Q8 30 10 42Q12 52 24 48Z', '#8c432b', { lw: 5 });
      a.p('M78 28Q92 30 90 42Q88 52 76 48Z', '#662b1c', { lw: 5 });
      // Thân niêu đất nung bầu tròn, đáy cháy đen rực lửa cam-vàng
      a.p('M24 26H76Q86 48 76 66Q64 78 50 78Q36 78 24 66Q14 48 24 26Z', '#b55d3c', { lw: 6, sh: [
        ['M56 24H90V80H54Q66 52 56 24Z', '#7d3924'],
        // Đáy niêu cháy khét than đen
        ['M16 54Q50 64 84 54V82H16Z', '#361918'],
        // Lõi đỏ cam rực cháy dưới đáy niêu
        ['M24 60Q50 70 76 60Q68 78 50 78Q32 78 24 60Z', '#ee5a2c'],
        ['M34 65Q50 72 66 65Q58 75 50 75Q42 75 34 65Z', '#fbd15c'],
      ] });
      // Vành miệng niêu mở rõ ở đỉnh kèm lòng tối bên trong
      a.e(50, 22, 29, 10, '#c8704a', { lw: 5.5, sh: [['M52 10H82V34H52Z', '#8c432b']] });
      a.e(50, 21, 20, 5.5, '#3b1d1b', { lw: 4 });
    },

    // ==================== 14. ĐÈN XẾP (den) ====================
    // Gốc — VẼ MỚI: Xoay Đèn Thắp Bấc (hai vòng lửa xoáy đối xứng văng ra hai phía từ bấc sáng)
    den_cuoi: a => {
      a.e(28, 52, 22, 28, null, { lw: 14, rot: -.25 });
      a.e(28, 52, 22, 28, null, { lw: 7, k: '#ee5a2c', rot: -.25 });
      a.e(72, 52, 22, 28, null, { lw: 14, rot: .25 });
      a.e(72, 52, 22, 28, null, { lw: 7, k: '#f3a32c', rot: .25 });
      a.p(flame(22, 34, 24, 11), '#ffd75e', { lw: 4 });
      a.p(flame(78, 34, 24, 11), '#ee5a2c', { lw: 4 });
      a.p(sao4(50, 52, 18, .36), '#fff6cc', { lw: 4.5 });
    },
    // Nhánh 1 (Đèn Kéo Quân) — nâng từ xepgiay: Xếp Giấy Ngậm Lửa (giấy xếp đỏ thẫm kẹp lõi lửa bùng trên dưới)
    xepgiay_1: a => {
      a.p(flame(34, 34, 28, 14), '#ee5a2c', { lw: 4.5 });
      a.p(flame(68, 32, 28, 14), '#ffd75e', { lw: 4.5 });
      a.p('M6 34L24 22L42 34L60 22L78 34L94 22V78L78 90L60 78L42 90L24 78L6 90Z', '#c42e20', { lw: 5.5, sh: [
        ['M24 18L42 34V94L24 78ZM60 18L78 34V94L60 78Z', '#7a1814'],
        ['M6 56L24 44L42 56L60 44L78 56L94 44', '#ffd75e', 7],
      ] });
    },
    // Nhánh 1 (Đèn Kéo Quân) — nâng từ bongngua: Bóng Ngựa Nối Đuôi (vách đèn viền lửa cam rực + hai bóng ngựa phi nối đuôi)
    bongngua_1: a => {
      a.e(50, 50, 42, 42, '#ee5a2c', { lw: 6, sh: [[a.E(50, 50, 32, 32), '#ffd75e']] });
      a.p('M14 66Q16 52 30 50H46L54 34L62 38L58 50Q60 62 52 66L58 78H50L42 66H34L28 80H20L24 66Z', '#33191c', { lw: 0 });
      a.p('M44 46Q48 34 60 32H74L82 18L88 22L84 34Q86 44 78 48L84 60H76L68 48H60L54 60H46Z', '#7a1814', { lw: 0 });
      a.l('M12 24H32M66 78H88', 6, '#ee5a2c');
    },
    // Nhánh 1 (Đèn Kéo Quân) — VẼ MỚI: Xoay Bóng Lửa (vòng đèn kéo quân gỗ xoay phóng 3 mũi tên lửa toả ra)
    den_xoaybong: a => {
      a.e(50, 50, 26, 26, '#ffd75e', { lw: 6, sh: [['M50 24A26 26 0 0 1 76 50H50Z', '#f3a32c'], ['M50 24V76M24 50H76', '#6b3d22', 4]] });
      for (const [ang, c] of [[-.8, '#ee5a2c'], [1.3, '#f3a32c'], [3.4, '#e0452c']]) {
        a.g.save(); a.g.translate(50, 50); a.g.rotate(ang);
        a.t('M20 0H42', 7, c, 4);
        a.p('M48 0L32 -11V11Z', c, { lw: 4 });
        a.g.restore();
      }
      a.e(50, 50, 9, 9, '#33191c', { lw: 0 });
    },
    // Nhánh 2 (Đèn Phố) — nâng từ xepgiay: Xếp Giấy Truyền Đèn (giấy xếp 3 màu phố cổ bắn đốm sáng hồi nộ về)
    xepgiay_2: a => {
      a.p('M6 34L24 22L42 34L60 22L78 34L94 22V80L78 92L60 80L42 92L24 80L6 92Z', '#e2607a', { lw: 5.5, sh: [
        ['M24 18L42 34V94L24 80Z', '#f6b53c'],
        ['M42 34L60 22V80L42 92Z', '#46a596'],
        ['M60 22L78 34V92L60 80Z', '#246c62'],
        ['M78 34L94 22V80L78 92Z', '#cf7c1d'],
      ] });
      a.e(24, 14, 8, 8, '#ffe7a0', { lw: 4 });
      a.e(52, 10, 7, 7, '#f6b53c', { lw: 4 });
      a.e(78, 14, 6, 6, '#ffe7a0', { lw: 3.5 });
    },
    // Nhánh 2 (Đèn Phố) — VẼ MỚI: Treo Đèn Nối Nhịp (cần tre treo đèn lồng hồng vàng hắt mũi phản sáng xanh)
    den_treoden: a => {
      a.t('M10 92V24Q10 10 38 10H64', 7, '#b98a4a', 4.5);
      a.l('M44 12V24', 5);
      a.e(44, 44, 20, 22, '#e2607a', { lw: 5.5, sh: [['M50 20H68V68H48Z', '#a5344f'], ['M44 22V66', '#ffe7a0', 4]] });
      a.p('M38 66H50L52 80H36Z', '#f6b53c', { lw: 4 });
      a.t('M66 56Q90 56 88 32', 8, '#46a596', 4.5);
      a.p('M88 18L76 38H96Z', '#ffe7a0', { lw: 4.5 });
    },
    // Nhánh 2 (Đèn Phố) — nâng từ thapnen: Thắp Nến Đầu Ngõ (nến sáng trong lồng đèn phố vàng lam + dấu hồi ấm)
    thapnen_2: a => {
      a.e(50, 52, 40, 38, '#46a596', { lw: 5.5, sh: [['M54 12H94V94H52Z', '#246c62'], [a.E(50, 52, 28, 28), '#ffe7a0']] });
      a.p('M34 10H66V20H34Z', '#6b3d22', { lw: 4.5 });
      a.p('M38 52H62V86H38Z', '#fff3d6', { lw: 4.5, sh: [['M52 50H66V88H52Z', '#e2c99a']] });
      a.p(flame(50, 50, 28, 13), '#ee5a2c', { lw: 4 });
      a.p(flame(50, 49, 14, 6), '#fbd15c', { lw: 0 });
      a.p(sao4(82, 20, 12, .36), '#f6b53c', { lw: 3.5 });
    },

    // ==================== 15. THÚNG CHAI (thung) ====================
    // Gốc — VẼ MỚI: Lướt Sóng Bãi Ngang (thúng chai xoay tít cưỡi ngọn sóng xanh lao chéo xuống)
    thung_cuoi: a => {
      a.p('M4 94V56Q24 20 58 26Q40 52 58 64Q78 72 96 58V94Z', '#4fa6cc', { lw: 5.5, sh: [['M4 76Q50 92 96 72V98H4Z', '#2f7fa8'], ['M14 54Q28 34 50 34', '#dff3f4', 5]] });
      a.g.save(); a.g.translate(64, 44); a.g.rotate(.48);
      a.e(0, 0, 24, 18, '#d9a354', { lw: 5.5, sh: [['M4 -20H28V22H2Z', '#a06a2c'], [a.E(0, -3, 16, 8), '#4a2f22']] });
      a.g.restore();
      a.l('M44 12Q70 4 88 22M86 58Q96 42 88 28', 10);
      a.l('M44 12Q70 4 88 22M86 58Q96 42 88 28', 4.5, '#dff3f4');
    },
    // Nhánh 1 (Thuyền Mắt) — nâng từ maicheo: Chèo Lái Mũi Thuyền (mái chèo viền đỏ thuyền mắt + tấm khiên chắn sóng)
    maicheo_1: a => {
      a.g.save(); a.g.translate(44, 48); a.g.rotate(.72);
      a.t('M0 -46V12', 8, '#a06a2c', 5);
      a.p('M-15 10Q-19 42 0 52Q19 42 15 10Z', '#cf3f2b', { lw: 5.5, sh: [['M2 6H20V56H2Z', '#8e2320'], ['M-14 26H14', '#d9a354', 7]] });
      a.g.restore();
      a.l('M60 14Q78 10 92 22', 10); a.l('M60 14Q78 10 92 22', 4.5, '#4fa6cc');
      khienNho(a, 74, 70, .86, '#4fa6cc', '#2f7fa8');
    },
    // Nhánh 1 (Thuyền Mắt) — nâng từ upthung: Úp Thúng Mắt Thần (thúng úp viền đỏ vẽ đôi mắt thuyền trừng canh sóng)
    upthung_1: a => {
      a.p('M6 76Q10 18 50 16Q90 18 94 76Q50 92 6 76Z', '#d9a354', { lw: 6, sh: [
        ['M60 12Q92 40 80 88H100V12Z', '#a06a2c'],
        ['M4 66Q50 84 96 66V86Q50 98 4 86Z', '#cf3f2b'],
      ] });
      a.p('M20 50Q50 24 80 50Q50 72 20 50Z', '#fffdf2', { lw: 5 });
      a.e(50, 49, 11, 12, INK, { lw: 0 });
      a.e(46, 45, 4, 4, '#fff', { lw: 0 });
      a.l('M24 32Q50 18 76 32', 6, '#cf3f2b');
    },
    // Nhánh 1 (Thuyền Mắt) — VẼ MỚI: Mắt Thuyền Cản Sóng (mũi thuyền sơn đỏ mắt loé sáng rẽ đôi ngọn sóng biển)
    thung_matthuyen: a => {
      a.p('M4 92V64Q20 40 38 56Q24 72 44 82H96V92Z', '#4fa6cc', { lw: 5, sh: [['M4 80H96V96H4Z', '#2f7fa8']] });
      a.p('M58 50Q76 20 94 34Q86 58 96 70H62Z', '#4fa6cc', { lw: 5, sh: [['M64 46Q78 30 90 38', '#dff3f4', 4.5]] });
      a.p('M6 44Q40 36 86 50Q66 76 24 76Q8 64 6 44Z', '#cf3f2b', { lw: 5.5, sh: [['M8 60Q44 68 82 54L64 80H14Z', '#8e2320']] });
      a.p('M28 54Q44 42 62 54Q44 64 28 54Z', '#fffdf2', { lw: 4 });
      a.e(45, 54, 5, 5, INK, { lw: 0 });
      a.p(sao4(45, 24, 16, .34), '#f7c52e', { lw: 4 });
    },
    // Nhánh 2 (Ghe Chợ Nổi) — VẼ MỚI: Rao Hàng Trên Sông (cây sào bẹo treo trái dứa chín vàng móc lấy sao sáng)
    thung_raohang: a => {
      a.t('M16 94L62 12', 8, '#c99a55', 5);
      a.t('M62 12Q84 6 88 26', 6, '#c99a55', 4);
      a.p('M42 46Q56 36 70 46Q74 68 62 80H50Q38 68 42 46Z', '#e9a92f', { lw: 5.5, sh: [
        ['M58 38H74V84H56Z', '#a96a14'],
        ['M44 50L68 74M56 44L70 60M68 50L44 74', '#8a5010', 3.5],
      ] });
      a.p('M56 44L44 26L54 32L56 20L60 32L70 26Z', '#4d9a45', { lw: 4 });
      a.p(sao4(82, 42, 14, .38), '#fbd15c', { lw: 4 });
    },
    // Nhánh 2 (Ghe Chợ Nổi) — nâng từ upthung: Úp Ghe Trú Mưa (mui ghe nâu sọc đỏ che mưa rơi, bếp lửa ấm bên dưới)
    upthung_2: a => {
      a.l('M16 6L10 22M46 4L40 16M82 6L76 22', 9);
      a.l('M16 6L10 22M46 4L40 16M82 6L76 22', 4, '#5fb4dc');
      a.p('M8 74Q12 24 50 22Q88 24 92 74Q50 86 8 74Z', '#9a5a2e', { lw: 6, sh: [
        ['M58 18Q92 42 82 82H96V18Z', '#633718'],
        ['M8 62Q50 74 92 62V74Q50 86 8 74Z', '#c8392b'],
      ] });
      a.p(flame(50, 92, 34, 17), '#ee5a2c', { lw: 4.5 });
      a.p(flame(50, 90, 18, 8), '#fbd15c', { lw: 0 });
    },
    // Nhánh 2 (Ghe Chợ Nổi) — nâng từ lacthung: Lắc Ghe Chợ Sớm (ghe nâu sọc đỏ lắc sóng tung dưa hấu & dứa bay lên)
    lacthung_2: a => {
      a.e(32, 24, 14, 13, '#4d9a45', { lw: 5, sh: [['M26 12Q22 24 26 36M36 12Q38 24 36 36', '#2f6a33', 4]] });
      a.e(68, 20, 13, 12, '#e9a92f', { lw: 5, sh: [['M58 14L78 26M58 26L78 14', '#a96a14', 3.5]] });
      a.p('M2 68Q18 54 34 66Q50 54 66 66Q82 54 98 68V94H2Z', '#5fb4dc', { lw: 5.5, sh: [['M2 84Q30 74 50 84Q70 74 98 84V98H2Z', '#2f7fa8']] });
      a.g.save(); a.g.translate(50, 52); a.g.rotate(-.24);
      a.p('M-38 -8Q-34 26 0 26Q34 26 38 -8Z', '#9a5a2e', { lw: 5.5, sh: [['M8 -10H42V30H2Z', '#633718'], ['M-36 4Q0 14 36 4', '#c8392b', 6]] });
      a.g.restore();
    },
  });
}
