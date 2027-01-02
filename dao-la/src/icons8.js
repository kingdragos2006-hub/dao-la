// ===== Biểu tượng kỹ năng tiến hoá — nhóm B (15 loài: muc..matna) =====
{
  const sao = (x, y, r, k = .44, n = 4) => {
    let d = '';
    for (let i = 0; i < n * 2; i++) {
      const t = -1.571 + i * Math.PI / n, q = i % 2 ? r * k : r;
      d += (i ? 'L' : 'M') + (x + Math.cos(t) * q).toFixed(1) + ' ' + (y + Math.sin(t) * q).toFixed(1);
    }
    return d + 'Z';
  };
  const giot = (x, y, r) => `M${x} ${y - r * 1.4}Q${x + r * 1.1} ${y - r * .1} ${x + r} ${y + r * .5}A${r} ${r * .9} 0 0 1 ${x - r} ${y + r * .5}Q${x - r * 1.1} ${y - r * .1} ${x} ${y - r * 1.4}Z`;
  const khien = (x, y, s) => `M${x} ${y - 22 * s}L${x + 19 * s} ${y - 15 * s}Q${x + 20 * s} ${y + 11 * s} ${x} ${y + 23 * s}Q${x - 20 * s} ${y + 11 * s} ${x - 19 * s} ${y - 15 * s}Z`;
  const xu = (a, x, y, r) => {
    a.e(x, y, r, r, '#f7c52e', { lw: 4, sh: [[a.E(x + r * .3, y + r * .25, r, r), '#d8930c']] });
    a.p(`M${x - r * .32} ${y - r * .32}H${x + r * .32}V${y + r * .32}H${x - r * .32}Z`, '#6d4a12', { lw: 2.8 });
  };

  Object.assign(MOTIF, {
    // ===== LÔ 1: MỰC NGHIÊN (muc), BẮP CHUỐI (chuoi), TRẦU TÊM (trau) =====

    // --- Mực Nghiên ---
    muc_cuoi: a => {
      // Nghiên đá tròn chứa vũng mực xoáy đen hút xuống + thỏi mực nghiêng đang mài
      a.e(48, 62, 42, 30, '#56616e', { lw: 6, sh: [['M56 30H94V96H44Q72 68 56 30Z', '#39424d']] });
      a.e(48, 59, 32, 21, '#1b2644', { lw: 5 });
      a.l(spiral(48, 59, 24, 1, 1.9), 4.5, '#6f86b8');
      a.e(48, 59, 7, 5, '#0f1628', { lw: 0 });
      a.g.save(); a.g.translate(72, 28); a.g.rotate(.48);
      a.p('M-11 -26H11V24H-11Z', '#2c3e66', { lw: 5.5, sh: [['M2 -28H14V26H2Z', '#1b2644']] });
      a.p('M-11 -10H11V-2H-11Z', '#f0b42e', { lw: 3.5 });
      a.g.restore();
      a.e(14, 24, 5, 5, '#2c3e66', { lw: 3.5 });
    },
    chammuc_1: a => {
      // Nâng từ chammuc: bút sơn son đai vàng của Ông Đồ + nét sổ mực đâm sắc lẹm + tia cay mắt
      a.p('M18 86Q36 66 56 80Q40 96 18 86Z', '#1b2644', { lw: 4.5 });
      a.t('M48 44L26 94', 10, '#1b2644', 4.5);
      a.l('M44 50L30 84', 3.5, '#6f86b8');
      a.g.save(); a.g.translate(54, 42); a.g.rotate(.52);
      a.t('M0 -46V-6', 9, '#d5402b', 5);
      a.p('M-9 -10H9V-2H-9Z', '#f0b42e', { lw: 4 });
      a.p('M-12 -2H12Q15 18 0 40Q-15 18 -12 -2Z', '#f6efe0', { lw: 5.5, sh: [['M-14 10H14L0 44Z', '#1b2644']] });
      a.g.restore();
      a.p(sao(26, 86, 15, .36, 4), '#f7c52e', { lw: 4 });
      a.e(74, 82, 6, 5, '#1b2644', { lw: 3.5 });
    },
    xinchu_1: a => {
      // Nâng từ xinchu: liễn đỏ viền vàng rồng bay + ấn triện vuông + nét mực rồng uốn lượn lao tới
      a.p('M18 10H82V86H18Z', '#c82c22', { lw: 6, sh: [['M60 6H86V90H58Z', '#8e1b18']] });
      a.p('M10 4H90V17H10Z', '#6b3d22', { lw: 5, sh: [['M10 4H22V17H10ZM78 4H90V17H78Z', '#f0b42e']] });
      a.p('M10 80H90V93H10Z', '#6b3d22', { lw: 5, sh: [['M10 80H22V93H10ZM78 80H90V93H78Z', '#f0b42e']] });
      a.l('M28 70Q34 46 52 50Q66 54 68 30M38 34Q52 24 68 30M44 58L60 66', 11, '#f7c52e');
      a.l('M28 70Q34 46 52 50Q66 54 68 30M38 34Q52 24 68 30M44 58L60 66', 5.5, '#1b2644');
      a.p('M66 56H86V76H66Z', '#f7c52e', { lw: 4 });
      a.p('M71 61H81V71H71Z', '#c82c22', { lw: 0 });
      a.p(sao(22, 26, 13, .35, 4), '#fff0a8', { lw: 3.5 });
    },
    muc_habut: a => {
      // Bốn tờ giấy điều bốn phía khép vào vụ nổ mực đen ở giữa
      for (const [tx, ty, rot] of [[50, 18, 0], [82, 50, 1.57], [50, 82, 3.14], [18, 50, -1.57]]) {
        a.g.save(); a.g.translate(tx, ty); a.g.rotate(rot);
        a.p('M-18 -14H18L14 14H-14Z', '#d5402b', { lw: 5, sh: [['M2 -16H20V16H2Z', '#9c241b']] });
        a.l('M-9 -4H9M-6 4H6', 3.5, '#f7c52e');
        a.g.restore();
      }
      a.p(sao(50, 50, 32, .48, 8), '#1b2644', { lw: 5.5, sh: [['M54 18H84V82H46Q64 50 54 18Z', '#0f1628']] });
      a.e(50, 50, 11, 11, '#4a5f92', { lw: 4 });
      for (const [x, y] of [[16, 16], [84, 16], [16, 84], [84, 84]]) a.e(x, y, 5, 5, '#1b2644', { lw: 3 });
    },

    // --- Bắp Chuối ---
    chuoi_cuoi: a => {
      // Bắp chuối tím tước thành hai roi bẹ xanh vung rộng hai phía + giọt nhựa vàng hút về
      a.t('M34 60Q8 46 12 18Q18 6 36 16', 9, '#7fae4a', 5);
      a.t('M54 60Q86 52 88 22Q84 8 64 20', 9, '#a5cf74', 5);
      a.p('M24 92Q22 56 46 48Q70 56 68 92Q46 96 24 92Z', '#9c3560', { lw: 5.5, sh: [['M48 46H72V96H44Z', '#651e44'], ['M32 74Q40 64 48 66', '#c96b8b', 4]] });
      a.p(giot(46, 28, 9), '#f4c93c', { lw: 4.5 });
      a.p(giot(82, 74, 8), '#f4c93c', { lw: 4.5 });
    },
    nemvo_1: a => {
      // Nâng từ nemvo: vỏ chuối chín vàng đậm + quả chín bẹp bắn tia nhựa xanh-vàng hút máu
      a.p('M48 46Q36 12 58 6Q70 8 64 40Q84 44 94 70Q74 66 60 58Q54 80 34 92Q32 70 44 56Q26 58 8 46Q24 34 48 46Z', '#f4b422', { lw: 5.5, sh: [['M60 40Q84 46 96 72L60 58Q54 80 30 96L50 52Z', '#b87414'], ['M52 40Q46 20 56 12', '#fff0a8', 5]] });
      a.p('M44 44Q46 22 64 24Q74 36 58 54Q46 56 44 44Z', '#fff5cc', { lw: 4.5 });
      a.t('M14 78Q28 62 44 52', 6, '#7ce068', 4);
      a.p(giot(16, 78, 8), '#6db04c', { lw: 4.5 });
      a.p(giot(82, 26, 7), '#f4c93c', { lw: 4 });
      a.l('M10 16H30M4 28H22', 6);
    },
    chuoi_raichuoi: a => {
      // Nải chuối xanh cong xoay như boomerang chém vòng qua hai mục tiêu
      a.l('M16 30A40 40 0 0 1 86 38M84 70A40 40 0 0 1 14 62', 11, INK);
      a.l('M16 30A40 40 0 0 1 86 38M84 70A40 40 0 0 1 14 62', 5, '#e8f5b8');
      a.p('M26 26Q54 14 78 30L68 42Q50 30 34 38Z', '#5a8f34', { lw: 5 });
      for (const [x, y, r] of [[32, 34, .35], [50, 32, .05], [68, 36, -.3]]) {
        a.g.save(); a.g.translate(x, y); a.g.rotate(r);
        a.p('M-8 0Q-16 24 -2 46Q6 48 8 38Q2 22 10 0Z', '#7fae4a', { lw: 5, sh: [['M2 -2Q-6 22 4 48H14V-2Z', '#4f7d33']] });
        a.g.restore();
      }
      a.p('M86 36L78 24L94 26Z', '#e8f5b8', { lw: 4 });
      a.p('M14 64L22 76L6 74Z', '#e8f5b8', { lw: 4 });
    },
    quatla_1: a => {
      // Nâng từ quatla: hai tàu lá lớn bắt chéo + cán thân cây + tia nứt giáp ở tâm
      a.p('M92 90Q100 40 54 12Q30 2 6 8L18 22L10 28L28 36L20 46L42 50L34 62L58 64L52 78L72 78L72 88Z', '#4f7d33', { lw: 5.5, sh: [['M52 10L92 90H52Z', '#345722']] });
      a.p('M8 92Q-2 40 46 12Q70 0 96 6L84 20L92 26L74 34L82 44L60 48L68 60L44 62L50 76L30 76L30 88Z', '#6db04c', { lw: 5.5, sh: [['M8 92L96 6V96Z', '#43752c']] });
      a.l('M8 92Q30 46 86 12', 5.5, '#c4e09a');
      a.t('M6 94L28 72', 11, '#8d6b3c', 4.5);
      a.p(sao(50, 48, 22, .42, 6), '#f7b23c', { lw: 4.5 });
      a.p(sao(50, 48, 10, .45, 4), '#fff6cc', { lw: 0 });
    },
    nemvo_2: a => {
      // Nâng từ nemvo: vỏ chuối đóng băng xanh-kem + que kem chuối rắc lạc cắm xuyên phập
      a.p('M48 48Q36 16 58 10Q70 12 64 42Q84 46 94 72Q74 68 60 60Q54 80 34 92Q32 72 44 58Q26 60 8 48Q24 36 48 48Z', '#a6dcec', { lw: 5.5, sh: [['M60 42Q84 48 96 74L60 60Q54 82 30 96L50 54Z', '#5fa9c9'], ['M52 42Q46 22 56 14', '#eefcff', 5]] });
      a.g.save(); a.g.translate(42, 42); a.g.rotate(-.72);
      a.p('M-6 22H6V46Q0 50 -6 46Z', '#e3bd84', { lw: 4.5 });
      a.p('M-15 -28Q0 -38 15 -28V24H-15Z', '#fdf1cf', { lw: 5.5, sh: [['M2 -34H18V26H2Z', '#e6cf94']] });
      a.e(-5, -10, 4, 3, '#b8713a', { lw: 0 }); a.e(6, 4, 4, 3, '#b8713a', { lw: 0 }); a.e(-4, 12, 3.5, 3, '#b8713a', { lw: 0 });
      a.g.restore();
      a.p(sao(78, 20, 13, .34, 4), '#eefcff', { lw: 3.5 });
    },
    votron_2: a => {
      // Nâng từ votron: vỏ trơn phủ sương trên nền sân đóng băng lan rộng hai bên
      a.p('M4 72L22 60H78L96 72L86 92H14Z', '#8ce1f5', { lw: 5.5, sh: [['M52 58H98V94H46Z', '#4aa8ca'], ['M18 76H52M64 82H84', '#eefcff', 4.5]] });
      a.p('M34 56Q20 36 40 30Q48 26 56 32Q72 24 78 40Q92 54 96 74Q76 70 66 56Q62 70 50 80Q44 68 46 56Q30 72 6 74Q12 58 34 56Z', '#f3d87a', { lw: 5.5, sh: [['M62 30Q82 40 98 76L66 56Q60 74 48 82Z', '#6ab8d6']] });
      a.p('M18 26L26 10L34 26L26 34Z', '#ccf4ff', { lw: 4 });
      a.p('M70 18L78 4L86 18L78 26Z', '#ccf4ff', { lw: 4 });
    },
    chuoi_epda: a => {
      // Hai tảng băng cứng từ trái & phải kẹp ép bẹp lát chuối ở giữa
      a.p('M4 16L40 24L44 76L10 88L4 56Z', '#a6dcec', { lw: 6, sh: [['M24 18L46 24V78L20 88Z', '#5fa9c9'], ['M12 34L26 38M14 54L24 56', '#eefcff', 4.5]] });
      a.p('M96 16L60 24L56 76L90 88L96 56Z', '#8fd4ea', { lw: 6, sh: [['M74 18H98V88H70Z', '#488fb3'], ['M70 36L86 32', '#eefcff', 4.5]] });
      a.e(50, 50, 11, 24, '#f4c93c', { lw: 5, sh: [['M52 24H64V76H52Z', '#c9941f']] });
      a.p(sao(50, 14, 14, .38, 4), '#fff0a8', { lw: 4 });
      a.p(sao(50, 86, 14, .38, 4), '#fff0a8', { lw: 4 });
    },

    // --- Trầu Têm ---
    trau_cuoi: a => {
      // Miếng trầu têm khổng lồ buộc dây đỏ lướt trên dải gió vàng tăng tốc hồi máu
      a.t('M8 78Q34 94 74 82Q92 76 92 58', 10, '#f7c52e', 5);
      a.p('M94 42L80 60L98 64Z', '#f7c52e', { lw: 4.5 });
      a.g.save(); a.g.translate(48, 44); a.g.rotate(-.45);
      a.p('M0 -34Q26 -14 22 24Q0 34 -22 24Q-26 -14 0 -34Z', '#5fa24a', { lw: 6, sh: [['M4 -36Q26 -10 8 34H30V-36Z', '#356f35']] });
      a.p('M-22 4Q0 16 22 4L20 15Q0 26 -20 15Z', '#cf2f3a', { lw: 4.5 });
      a.e(0, -18, 12, 9, '#e9a13a', { lw: 4.5 });
      a.l('M-10 -2Q0 -8 10 -2', 5, '#fff6e4');
      a.g.restore();
    },
    quetvoi_1: a => {
      // Nâng từ quetvoi: lá trầu ngọc gân vàng + vệt vôi trắng + dấu thập xanh hồi máu cho bạn
      a.p('M48 94Q4 66 10 30Q16 6 38 12Q46 16 48 26Q50 16 60 12Q82 6 88 30Q94 66 48 94Z', '#4fa856', { lw: 5.5, sh: [['M56 10Q82 50 44 98H94V10Z', '#2c7338'], ['M48 28V88M48 46L24 34M48 46L72 34M48 66L28 56M48 66L68 56', '#f2d66b', 4]] });
      a.l('M18 74Q46 44 76 58', 15);
      a.l('M18 74Q46 44 76 58', 8, '#fff6e4');
      a.e(76, 24, 19, 19, '#7ce896', { lw: 5 });
      a.l('M76 14V34M66 24H86', 7, '#fff');
    },
    trau_temcanh: a => {
      // Chim phượng lá trầu xoè đôi cánh rộng bay gắp viên xui xẻo tím
      a.p('M4 18Q32 6 48 44Q24 58 8 44Q16 34 4 18Z', '#5fa24a', { lw: 5.5, sh: [['M4 18Q28 32 48 44H6Z', '#356f35']] });
      a.p('M96 18Q68 6 52 44Q76 58 92 44Q84 34 96 18Z', '#a5cf74', { lw: 5.5, sh: [['M96 18Q72 32 52 44H94Z', '#5fa24a']] });
      a.p('M38 46Q50 14 62 46Q58 64 50 68Q42 64 38 46Z', '#e03c42', { lw: 5.5, sh: [['M52 18H66V70H50Z', '#a3222b']] });
      a.p('M43 24L50 6L57 24Z', '#f7c52e', { lw: 4.5 });
      a.e(50, 78, 16, 16, '#7c4ca8', { lw: 5.5, sh: [['M54 60H70V96H48Z', '#4a2570']] });
      a.l(spiral(50, 78, 10, 1, 1.3), 3.8, '#e8c2f7');
    },
    moitrau_1: a => {
      // Nâng từ moitrau: khay son viền vàng có đôi cánh phượng vàng xoè hai bên + sao tẩy sạch
      a.p('M4 34Q12 18 28 30L22 58Q8 54 4 34Z', '#f7c52e', { lw: 4.5 });
      a.p('M96 34Q88 18 72 30L78 58Q92 54 96 34Z', '#e9a13a', { lw: 4.5 });
      a.p('M8 68Q50 54 92 68Q88 90 50 92Q12 90 8 68Z', '#e03c42', { lw: 5.5, sh: [['M14 74Q50 86 86 74', '#f7c52e', 5.5]] });
      for (const x of [28, 50, 72]) {
        a.p(`M${x} 30Q${x + 13} 42 ${x + 10} 66Q${x} 72 ${x - 10} 66Q${x - 13} 42 ${x} 30Z`, '#6ac85a', { lw: 4.5, sh: [[`M${x + 2} 30Q${x + 9} 48 ${x} 72H${x + 16}V30Z`, '#356f35']] });
        a.l(`M${x - 7} 56L${x + 7} 50`, 4, '#fff6e4');
      }
      a.p(sao(50, 16, 16, .35, 4), '#fff6c2', { lw: 4.5 });
    },
    quetvoi_2: a => {
      // Nâng từ quetvoi: lá trầu già đậm của Cụ Trầu + vệt vôi rát + tia lửa xát mắt đỏ rực
      a.p('M50 94Q4 66 10 30Q16 6 38 12Q48 16 50 26Q52 16 62 12Q84 6 90 30Q96 66 50 94Z', '#3f7338', { lw: 5.5, sh: [['M58 10Q84 50 46 98H96V10Z', '#224524'], ['M50 28V88M50 46L26 34M50 46L74 34', '#7ab85c', 4]] });
      a.l('M18 76Q48 46 80 56', 16);
      a.l('M18 76Q48 46 80 56', 9, '#fff6e4');
      a.p(sao(68, 36, 23, .44, 6), '#d8342b', { lw: 5 });
      a.p('M54 36Q68 26 82 36Q68 46 54 36Z', '#fff6e4', { lw: 3.5 });
      a.e(68, 36, 4.5, 4.5, '#2f2430', { lw: 0 });
    },
    caymoi_2: a => {
      // Nâng từ caymoi: đôi môi đỏ sẫm viền răng đen Cụ Trầu + luồng hơi cay đỏ rực phả vút lên
      a.p('M14 48Q8 20 34 18Q42 4 58 14Q76 6 86 24Q96 38 78 52Z', '#ee5a2c', { lw: 5.5, sh: [['M56 10H94V52H48Z', '#c8322b']] });
      a.p('M28 46Q34 26 50 24Q66 26 70 46Z', '#fbd15c', { lw: 0 });
      a.p('M10 62Q26 42 42 48Q50 52 58 48Q74 42 90 62Q72 92 50 92Q28 92 10 62Z', '#b81e2a', { lw: 5.5, sh: [['M58 44Q78 68 50 94H94V44Z', '#6e111b']] });
      a.p('M22 63Q50 70 78 63Q70 76 50 76Q30 76 22 63Z', '#221820', { lw: 4 });
    },
    trau_nhaicot: a => {
      // Miếng trầu têm cánh phượng lá xanh cuộn chặt vỡ tung dòng cốt trầu đỏ thẫm & xoáy vôi trắng
      // Dòng cốt trầu đỏ rực bắn bung sang phải và phía trên
      a.p('M46 42Q68 16 92 26Q84 44 96 56Q76 68 58 58Q74 74 62 90Q44 82 40 60Z', '#d6242e', { lw: 5.5, sh: [
        ['M66 20H98V92H58Q76 58 66 20Z', '#8e141c'],
        ['M54 38Q70 30 82 36M58 54Q72 52 84 56', '#ff7878', 4.5],
      ] });
      // Giọt cốt trầu đỏ văng ra xung quanh
      a.p(giot(88, 14, 7), '#e03038', { lw: 4 });
      a.p(giot(86, 80, 7.5), '#d6242e', { lw: 4 });
      // Miếng trầu têm lá xanh cuộn phễu đặt nghiêng rõ nét phía trái-dưới
      a.g.save(); a.g.translate(34, 58); a.g.rotate(.62);
      // Cánh phượng tỉa hai bên cuống lá
      a.p('M-16 8Q-30 22 -14 34L-4 22Z', '#428a3c', { lw: 4.5 });
      a.p('M16 8Q30 22 14 34L4 22Z', '#306b2e', { lw: 4.5 });
      // Thân phễu lá trầu cuộn tròn
      a.p('M-22 -18Q0 -28 22 -18L10 30Q0 36 -10 30Z', '#56a646', { lw: 5.5, sh: [
        ['M4 -26H26V36H2Z', '#326f30'],
        ['M-14 -4Q0 4 14 -4M-10 12Q0 18 10 12', '#265626', 3.5],
      ] });
      // Miệng cuộn mở lộ miếng cau cam và vệt vôi trắng xoáy
      a.e(0, -18, 21, 9, '#d6242e', { lw: 5 });
      a.p('M-10 -24Q2 -32 14 -20Q6 -14 -8 -16Z', '#e89634', { lw: 4 });
      a.g.restore();
      // Xoáy vôi trắng sáng bung từ miệng miếng trầu
      a.l(spiral(54, 42, 16, 1, 1.35), 11);
      a.l(spiral(54, 42, 16, 1, 1.35), 5.5, '#fffaf0');
    },

    // ===== LÔ 2: LOA CON (loa), CÓC TÍA (coc), HEO ĐẤT (heo) =====

    // --- Loa Con ---
    loa_cuoi: a => {
      // Cột loa giữa chĩa hai loa hai hướng trái & phải, sóng âm vàng-lam đẩy văng hai bên
      a.t('M50 22V94', 10, '#c9c2b2', 5);
      a.p('M50 38L20 20V66L50 52Z', '#8fa3b0', { lw: 5, sh: [['M20 46H50V68L20 66Z', '#5a6c7a']] });
      a.p('M50 38L80 20V66L50 52Z', '#8fa3b0', { lw: 5, sh: [['M50 46H80V66L50 52Z', '#5a6c7a']] });
      a.e(20, 43, 6, 22, '#33424f', { lw: 4 });
      a.e(80, 43, 6, 22, '#33424f', { lw: 4 });
      a.l('M10 26Q2 43 10 60M90 26Q98 43 90 60', 10);
      a.l('M10 26Q2 43 10 60M90 26Q98 43 90 60', 4.5, '#f7c52e');
    },
    aloalo_1: a => {
      // Nâng từ aloalo: loa phường xám sáng viền đỏ phóng tia sét điện vàng giật mạnh
      a.p('M6 42H28L66 16V84L28 58H6Z', '#b8c6ce', { lw: 5.5, sh: [['M6 52H66V88H6Z', '#6f8290'], ['M26 30H38V70H26Z', '#e4574c']] });
      a.e(66, 50, 11, 34, '#33424f', { lw: 5 });
      a.p('M14 58H28L32 84H18Z', '#5a6c7a', { lw: 5 });
      a.p('M82 14L62 46H78L66 86L96 42H80L92 14Z', '#f7c52e', { lw: 4.5 });
      a.p(sao(44, 16, 12, .35, 4), '#fff2a8', { lw: 3 });
    },
    loa_thongbao: a => {
      // Còi hụ đỏ xoay đặt trên đế thép phát tia báo động khẩn khắp nơi
      a.p('M18 76H82L88 92H12Z', '#5a6c7a', { lw: 5.5, sh: [['M54 74H90V94H52Z', '#33424f']] });
      a.p('M26 76V46Q26 22 50 22Q74 22 74 46V76Z', '#e4574c', { lw: 6, sh: [['M54 20H78V78H50Q66 50 54 20Z', '#b13530'], ['M36 48Q38 34 48 32', '#fff2a8', 6]] });
      a.e(50, 52, 11, 13, '#ffe270', { lw: 4 });
      const rays = 'M50 4V14M18 16L26 24M82 16L74 24M6 46H16M94 46H84';
      a.l(rays, 10); a.l(rays, 4.5, '#f7c52e');
    },
    namgio_1: a => {
      // Nâng từ namgio: đồng hồ báo thức đỏ cam rung lắc mạnh + sóng chuông & tia bình minh
      a.p(sao(50, 14, 18, .42, 6), '#ffe270', { lw: 4 });
      a.l('M22 88L14 96M78 88L86 96', 9);
      a.e(24, 28, 15, 13, '#ffd046', { rot: -.6, lw: 5 });
      a.e(76, 28, 15, 13, '#ffd046', { rot: .6, lw: 5 });
      a.l('M6 18Q2 30 10 40M94 18Q98 30 90 40', 8);
      a.l('M6 18Q2 30 10 40M94 18Q98 30 90 40', 3.5, '#f7c52e');
      a.e(50, 60, 34, 34, '#ee5a2c', { lw: 5.5, sh: [[a.E(62, 70, 32, 32), '#b83222']] });
      a.e(50, 60, 23, 23, '#fffaf0', { lw: 4.5 });
      a.l('M50 60V42M50 60L62 72', 5.5);
    },
    aloalo_2: a => {
      // Nâng từ aloalo: loa xanh đêm đội chiếc nón lá + sóng rao đêm màu trăng vàng
      a.p('M8 46H30L68 22V86L30 64H8Z', '#46587a', { lw: 5.5, sh: [['M8 56H68V90H8Z', '#2a3650']] });
      a.e(68, 54, 11, 32, '#1d263a', { lw: 5 });
      a.p('M16 64H30L34 88H20Z', '#2a3650', { lw: 5 });
      a.p('M34 4L66 28Q34 38 4 28Z', '#e8c98a', { lw: 5, sh: [['M36 4L68 28Q50 36 38 34Z', '#b98f48']] });
      a.l('M84 36Q94 54 84 72M92 26Q102 54 92 82', 9);
      a.l('M84 36Q94 54 84 72M92 26Q102 54 92 82', 4, '#fbe6a0');
    },
    tiendien_2: a => {
      // Nâng từ tiendien: hoá đơn đêm viền chàm + đồng xu vàng & mũi tên móc cướp đồ
      a.p('M14 6H74V90L64 82L54 90L44 82L34 90L24 82L14 90Z', '#f2e2ba', { lw: 5.5, sh: [['M56 2H78V94H56Z', '#c9b07a'], ['M14 6H74V22H14Z', '#46587a']] });
      a.p('M48 24L28 54H42L36 76L62 46H48L56 24Z', '#f7c52e', { lw: 4.5 });
      xu(a, 78, 68, 18);
      a.t('M78 16Q96 28 84 48', 6, '#d5402b', 4);
      a.p('M74 44L88 54L92 38Z', '#d5402b', { lw: 3.5 });
    },
    loa_raovang: a => {
      // Băng cát-sét ghi âm rao đêm xanh chàm có hai cuộn băng quay & vòng lặp vọng âm
      a.p('M8 24H92V78H8Z', '#46587a', { lw: 6, sh: [['M62 20H96V82H56Z', '#2a3650']] });
      a.p('M20 68H80L74 78H26Z', '#2a3650', { lw: 4.5 });
      a.p('M18 34H82V58H18Z', '#f2e2ba', { lw: 4.5 });
      a.e(34, 46, 10, 10, '#f7c52e', { lw: 4 });
      a.e(66, 46, 10, 10, '#f7c52e', { lw: 4 });
      a.e(34, 46, 3.5, 3.5, INK, { lw: 0 });
      a.e(66, 46, 3.5, 3.5, INK, { lw: 0 });
      a.l('M22 14Q50 2 78 14M78 88Q50 98 22 88', 9);
      a.l('M22 14Q50 2 78 14M78 88Q50 98 22 88', 4, '#7fd0c2');
      a.p('M84 16L70 8L72 22Z', '#7fd0c2', { lw: 3.5 });
      a.p('M16 86L30 94L28 80Z', '#7fd0c2', { lw: 3.5 });
    },

    // --- Cóc Tía ---
    coc_cuoi: a => {
      // Mây giông đen trên đỉnh giáng hai cột sét vàng xuống hai bên vòm gai cóc giậm đất
      a.p('M14 36Q4 26 16 18Q24 4 44 12Q58 2 74 14Q94 12 90 30Q88 40 72 38H24Z', '#6a7688', { lw: 5.5, sh: [['M56 2Q84 20 62 42H96V2Z', '#475061']] });
      a.p('M26 36L10 64H24L16 90L40 56H26L34 36Z', '#f7c52e', { lw: 4.5 });
      a.p('M74 36L58 64H72L64 90L88 56H74L82 36Z', '#f7c52e', { lw: 4.5 });
      a.p('M32 92L38 66L50 54L62 66L68 92Z', '#9a4f52', { lw: 5, sh: [['M52 52L70 94H50Z', '#64303c']] });
      a.l('M44 76H56M42 84H58', 4, '#ecc79a');
    },
    luoidai_1: a => {
      // Nâng từ luoidai: lưỡi đỏ rực quất mạnh kèm hào quang giận dữ cam-vàng & chớp điện
      a.l('M10 82Q20 40 50 48Q76 54 72 28', 24);
      a.l('M10 82Q20 40 50 48Q76 54 72 28', 14, '#e24a62');
      a.p(sao(72, 26, 26, .48, 7), '#f7cf3c', { lw: 4.5 });
      a.e(72, 24, 15, 13, '#e24a62', { lw: 5, sh: [[a.E(78, 30, 14, 11), '#9c1e34']] });
      a.p('M4 68Q28 72 32 96H4Z', '#2f5f9c', { lw: 5.5, sh: [['M6 76Q22 78 24 94', '#f7cf3c', 4.5]] });
    },
    nghienrang_1: a => {
      // Nâng từ nghienrang: hàm răng nghiến hầu toà đội mũ cánh chuồn quan + tia sét ở giữa
      a.p('M26 24Q30 6 50 6Q70 6 74 24Z', '#1f1a24', { lw: 5 });
      a.p('M4 22Q20 14 34 22Q22 28 4 22ZM96 22Q80 14 66 22Q78 28 96 22Z', '#1f1a24', { lw: 4.5 });
      a.l('M12 22H88', 3.5, '#f7cf3c');
      a.p('M10 30H90V56L78 44L64 58L50 44L36 58L22 44L10 56Z', '#fffaf0', { lw: 5, sh: [['M10 26H90V38H10Z', '#2f5f9c']] });
      a.p('M10 92H90V66L78 78L64 64L50 78L36 64L22 78L10 66Z', '#fffaf0', { lw: 5, sh: [['M10 82H90V96H10Z', '#2f5f9c']] });
      a.p('M56 38L40 60H52L46 80L66 56H54L60 38Z', '#f7cf3c', { lw: 4 });
    },
    coc_donkien: a => {
      // Cuộn đơn kiện khổng lồ buộc dây son vung đập mạnh tạo vụ nổ va chạm góc dưới
      a.p(sao(72, 74, 24, .45, 7), '#f2802b', { lw: 4.5 });
      a.p(sao(72, 74, 12, .45, 5), '#fff0a8', { lw: 0 });
      a.g.save(); a.g.translate(44, 44); a.g.rotate(-.72);
      a.p('M-18 -38H18V38H-18Z', '#fff6df', { lw: 5.5, sh: [['M4 -40H22V40H4Z', '#d9c598']] });
      a.p('M-22 -42H22V-30H-22ZM-22 30H22V42H-22Z', '#f7cf3c', { lw: 4.5 });
      a.p('M-18 -7H18V7H-18Z', '#c8362c', { lw: 4.5 });
      a.l('M-9 -22H9M-9 20H9', 4, '#64303c');
      a.g.restore();
      a.l('M10 48Q4 26 24 12', 6);
    },
    luoidai_2: a => {
      // Nâng từ luoidai: lưỡi dài cóc cầu mưa hứng giọt mưa xanh dưới tán lá khoai
      a.p('M4 34Q8 6 44 8Q48 34 24 44Q10 46 4 34Z', '#58a04a', { lw: 5, sh: [['M14 40Q34 32 44 8L50 38Z', '#2f6b34']] });
      a.l('M10 82Q20 42 50 48Q76 54 72 30', 24);
      a.l('M10 82Q20 42 50 48Q76 54 72 30', 14, '#e67e88');
      a.e(72, 26, 16, 13, '#e67e88', { lw: 5, sh: [[a.E(78, 32, 15, 11), '#b8485c']] });
      a.p('M4 70Q26 74 30 96H4Z', '#8a8442', { lw: 5.5 });
      a.p(giot(86, 18, 8), '#5fb4dc', { lw: 4 });
      a.p(giot(86, 56, 8), '#5fb4dc', { lw: 4 });
      a.p(giot(56, 78, 7), '#7fcbe8', { lw: 4 });
    },
    coc_goimay: a => {
      // Ba đám mây đen giông tụ trên cao + sóng gọi màu xanh-vàng dâng từ dưới lên
      const may = (x, y, s) => a.p(`M${x - 22 * s} ${y + 6 * s}Q${x - 30 * s} ${y - 4 * s} ${x - 16 * s} ${y - 10 * s}Q${x - 10 * s} ${y - 22 * s} ${x + 4 * s} ${y - 16 * s}Q${x + 18 * s} ${y - 22 * s} ${x + 22 * s} ${y - 6 * s}Q${x + 32 * s} ${y} ${x + 22 * s} ${y + 8 * s}Z`, '#5f6c7a', { lw: 4.5, sh: [[`M${x + 4 * s} ${y - 24 * s}H${x + 34 * s}V${y + 12 * s}H${x}Z`, '#3b4654']] });
      may(24, 34, .75); may(76, 34, .75); may(50, 24, 1);
      a.p('M52 28L42 46H50L46 60L62 42H53L58 28Z', '#f7c52e', { lw: 3.5 });
      a.l('M26 70Q50 58 74 70M16 86Q50 70 84 86', 10);
      a.l('M26 70Q50 58 74 70M16 86Q50 70 84 86', 4.5, '#7fcbe8');
    },
    trongtroi_2: a => {
      // Nâng từ trongtroi: trống cầu mưa xanh rêu + hai tàu lá khoai gõ trống + mưa & sét
      a.p('M10 52Q4 76 18 92H82Q96 76 90 52Z', '#4d7a42', { lw: 5.5, sh: [['M60 48H98V96H56Q74 74 60 48Z', '#2f542c']] });
      a.e(50, 52, 40, 15, '#ecdfae', { lw: 5, sh: [[a.E(56, 56, 34, 10), '#c9b87a']] });
      a.t('M86 12L58 44M16 18L42 44', 5, '#7aa84e', 4);
      a.p(leaf(54, 44, 24, 11, -.7), '#68b44e', { lw: 4 });
      a.p(leaf(46, 44, 24, 11, -2.4), '#a9d67c', { lw: 4 });
      a.p('M52 4L40 24H50L44 40L62 18H52L58 4Z', '#f7c52e', { lw: 4 });
      a.p(giot(16, 34, 7), '#5fb4dc', { lw: 3.5 });
      a.p(giot(86, 36, 7), '#5fb4dc', { lw: 3.5 });
    },

    // --- Heo Đất ---
    heo_cuoi: a => {
      // Bụng heo đất đỏ tròn nẩy giậm xuống mặt đất làm hai đồng xu lớn văng hai phía
      a.l('M8 90Q50 78 92 90', 9);
      a.l('M8 90Q50 78 92 90', 4, '#f7cf3c');
      a.e(50, 56, 30, 27, '#d9503a', { lw: 6, sh: [[a.E(62, 66, 28, 25), '#96291f']] });
      a.p('M34 44Q50 38 66 44L64 51Q50 45 36 51Z', '#3a1518', { lw: 3.5 });
      a.e(50, 66, 7, 7, '#f7cf3c', { lw: 3.5 });
      xu(a, 18, 22, 14);
      xu(a, 82, 22, 14);
      a.l('M32 34L26 28M68 34L74 28', 5);
    },
    uimom_1: a => {
      // Nâng từ uimom: mõm heo vàng óng ánh hốt lên cả vốc đồng xu vàng sáng lấp lánh
      a.e(50, 44, 40, 30, '#f2b632', { lw: 5.5, sh: [[a.E(62, 56, 38, 28), '#b97a14'], ['M20 34Q34 22 50 22', '#ffe28a', 5]] });
      a.e(35, 42, 7.5, 12, '#6d4a12', { lw: 0 });
      a.e(65, 42, 7.5, 12, '#6d4a12', { lw: 0 });
      xu(a, 24, 78, 13); xu(a, 50, 82, 15); xu(a, 76, 78, 13);
      a.p(sao(84, 16, 13, .36, 4), '#fff6cc', { lw: 3.5 });
      a.l('M10 10L20 20M50 4V12', 5.5);
    },
    boong_1: a => {
      // Nâng từ boong: lưng heo men vàng viền son thả thỏi vàng nguyên bảo lấp lánh
      a.p('M8 62Q10 38 50 36Q90 38 92 62V94H8Z', '#f2b632', { lw: 5.5, sh: [['M62 32Q96 62 70 98H98V32Z', '#b97a14'], ['M8 78Q50 88 92 78', '#c8362c', 7]] });
      a.p('M28 48Q50 40 72 48L70 57Q50 50 30 57Z', '#3a1518', { lw: 4.5 });
      a.p('M24 22Q36 32 50 32Q64 32 76 22L70 38Q50 44 30 38Z', '#f7c52e', { lw: 5, sh: [['M52 20H78V44H50Z', '#d8930c']] });
      a.e(50, 22, 14, 9, '#ffe28a', { lw: 4.5 });
      a.p(sao(16, 18, 12, .35, 4), '#fffaf0', { lw: 3.5 });
      a.p(sao(84, 18, 12, .35, 4), '#fffaf0', { lw: 3.5 });
    },
    heo_dosach: a => {
      // Lưng heo vàng dốc ngược ở trên đổ thác xu vàng cuồn cuộn xuống khắp đáy
      a.p('M14 6H86V26Q84 44 50 46Q16 44 14 26Z', '#f2b632', { lw: 5.5, sh: [['M56 4H90V48H52Z', '#b97a14'], ['M14 16H86', '#c8362c', 6]] });
      a.p('M32 34Q50 42 68 34L66 28Q50 34 34 28Z', '#3a1518', { lw: 4 });
      for (const [x, y, r] of [[42, 54, 11], [60, 58, 11], [28, 74, 12], [50, 78, 14], [74, 76, 12], [18, 88, 9], [84, 88, 9]]) xu(a, x, y, r);
    },
    uimom_2: a => {
      // Nâng từ uimom: mõm heo dán keo chéo + hai vệt quất trái-phải liên hoàn
      a.l('M4 62Q2 30 22 14M96 62Q98 30 78 14', 10);
      a.l('M4 62Q2 30 22 14M96 62Q98 30 78 14', 4.5, '#f7c52e');
      a.e(50, 54, 38, 30, '#ee8d74', { lw: 5.5, sh: [[a.E(62, 64, 36, 28), '#b9543f']] });
      a.e(36, 52, 7.5, 12, '#3b1a20', { lw: 0 });
      a.e(64, 52, 7.5, 12, '#3b1a20', { lw: 0 });
      a.g.save(); a.g.translate(64, 38); a.g.rotate(.55);
      a.p('M-18 -7H18V7H-18Z', '#f5ecd0', { lw: 4, sh: [['M-18 1H18V8H-18Z', '#d8c795']] });
      a.g.restore();
      a.g.save(); a.g.translate(64, 38); a.g.rotate(-.55);
      a.p('M-18 -7H18V7H-18Z', '#f5ecd0', { lw: 4 });
      a.g.restore();
    },
    heo_dankeo: a => {
      // Khiên heo đất quấn băng keo chữ X dày đặc + tia khiêu khích đỏ rực góc trên
      a.p(khien(46, 54, 1.85), '#ee8d74', { lw: 6, sh: [['M48 10H88V98H46Z', '#b9543f']] });
      a.g.save(); a.g.translate(46, 54); a.g.rotate(.65);
      a.p('M-34 -10H34V10H-34Z', '#f5ecd0', { lw: 4.5, sh: [['M-34 2H34V11H-34Z', '#d8c795']] });
      a.g.restore();
      a.g.save(); a.g.translate(46, 54); a.g.rotate(-.65);
      a.p('M-34 -10H34V10H-34Z', '#f5ecd0', { lw: 4.5, sh: [['M-34 2H34V11H-34Z', '#d8c795']] });
      a.g.restore();
      a.p(sao(80, 20, 18, .44, 6), '#d8342b', { lw: 4.5 });
      a.p(sao(80, 20, 8, .45, 4), '#ffe270', { lw: 0 });
    },
    lanlongloc_2: a => {
      // Nâng từ lanlongloc: heo dán keo cuộn lăn bung dải băng keo & rơi xu vàng văng theo
      a.p('M4 66Q26 60 44 74L38 86Q20 74 4 80Z', '#f5ecd0', { lw: 4.5, sh: [['M4 74Q24 68 42 82L38 88H4Z', '#d8c795']] });
      a.e(60, 52, 32, 32, '#ee8d74', { lw: 5.5, sh: [[a.E(72, 62, 30, 30), '#b9543f'], [spiral(60, 52, 24, 1, 1.5), '#f5ecd0', 6.5]] });
      xu(a, 20, 28, 13);
      xu(a, 22, 86, 11);
      a.l('M4 50H20M8 14H22', 6);
    },

    // ===== LÔ 3: CỐI ĐÁ (coi), MO CAU (mocau), LẠC NON (lac) =====

    // --- Cối Đá ---
    coi_cuoi: a => {
      // Thớt đá dựng đứng như bánh xe khổng lồ lăn cán tới lui trên nền đất nứt
      a.p('M4 86L22 76L40 86L58 76L78 86L96 78V94H4Z', '#b87a48', { lw: 5, sh: [['M56 74H98V96H52Z', '#7d4a28']] });
      a.e(50, 52, 34, 34, '#aeb0a6', { lw: 6, sh: [[a.E(62, 60, 32, 32), '#74776f'], ['M50 18V86M16 52H84', '#d2d3c8', 3.5]] });
      a.e(50, 52, 9, 9, '#3a2f33', { lw: 4.5 });
      a.l('M16 18Q50 2 84 18', 10);
      a.l('M16 18Q50 2 84 18', 4.5, '#f0c85a');
      a.p('M88 22L74 10L74 26Z', '#f0c85a', { lw: 3.5 });
      a.p('M12 22L26 10L26 26Z', '#f0c85a', { lw: 3.5 });
    },
    nghienhat_1: a => {
      // Nâng từ nghienhat: hai thớt đá rêu phong Cối Đại nghiến rạn hạt với vết nứt cam-vàng
      a.p('M12 8H88V38Q50 50 12 38Z', '#8e9386', { lw: 5.5, sh: [['M58 4H92V48H54Q68 26 58 4Z', '#5b5e57'], ['M14 8H38Q32 22 14 26Z', '#7fa055']] });
      a.p('M12 66Q50 54 88 66V94H12Z', '#8e9386', { lw: 5.5, sh: [['M58 58H92V98H54Q68 78 58 58Z', '#5b5e57'], ['M66 80H88V94H60Z', '#7fa055']] });
      for (const [x, y] of [[24, 52], [44, 50], [64, 52], [80, 54]]) a.e(x, y, 7, 5, '#f0c85a', { lw: 4 });
      a.l('M44 20L52 44L40 58L58 80', 9);
      a.l('M44 20L52 44L40 58L58 80', 4, '#f7b23c');
      a.p(sao(50, 52, 16, .38, 4), '#fff0a8', { lw: 3.5 });
    },
    xayhai_1: a => {
      // Nâng từ xayhai: cối đại xoay hai chiều toả mây bột gạo trắng dày + chốt quay gỗ
      a.e(24, 68, 16, 12, '#fbf6e8', { lw: 4.5 });
      a.e(76, 66, 16, 12, '#fbf6e8', { lw: 4.5 });
      a.e(50, 54, 38, 22, '#8e9386', { lw: 5.5, sh: [[a.E(58, 62, 36, 18), '#5b5e57']] });
      a.e(50, 50, 12, 6, '#3a2f33', { lw: 4 });
      a.t('M72 48V24', 8, '#b5783f', 4.5);
      a.l('M8 28Q28 4 64 10M92 78Q70 98 34 92', 10);
      a.l('M8 28Q28 4 64 10M92 78Q70 98 34 92', 4.5, '#f0c85a');
      a.p('M70 12L54 4L56 20Z', '#f0c85a', { lw: 3.5 });
      a.p('M28 90L44 98L42 82Z', '#f0c85a', { lw: 3.5 });
    },
    dethot_1: a => {
      // Nâng từ dethot: thớt đá rêu đại đè sập nền + sao choáng vàng khoá cứng mục tiêu
      a.p('M10 10Q50 0 90 10V46Q50 60 10 46Z', '#8e9386', { lw: 6, sh: [['M58 2H94V58H54Q72 30 58 2Z', '#5b5e57'], ['M12 12H36Q28 28 12 32Z', '#7fa055']] });
      a.t('M82 28H96', 7, '#b5783f', 4);
      a.l('M26 58V72M50 62V76M74 58V72', 7);
      a.p('M6 94L20 80L34 90L50 82L66 90L80 80L94 94Z', '#b87a48', { lw: 5 });
      a.p(sao(50, 72, 18, .42, 6), '#f7c52e', { lw: 4.5 });
      a.p(sao(50, 72, 8, .42, 4), '#fff6cc', { lw: 0 });
    },
    nghienhat_2: a => {
      // Nâng từ nghienhat: chày gỗ lớn giã thẳng một nhịp xuống miệng cối gỗ đựng gạo trắng
      a.p('M34 6H66L60 46H40Z', '#caa06a', { lw: 5.5, sh: [['M52 4H68V48H52Z', '#87602f']] });
      a.p('M12 64Q50 54 88 64L82 94H18Z', '#a9713c', { lw: 5.5, sh: [['M58 56H92V96H54Z', '#6c4320']] });
      for (const [x, y] of [[28, 56], [44, 54], [60, 54], [74, 57]]) a.e(x, y, 7, 5, '#fdf8e6', { lw: 3.5 });
      a.p(sao(50, 48, 17, .42, 6), '#f2802b', { lw: 4 });
      a.l('M20 18V34M80 18V34', 6);
    },
    coi_giadeu: a => {
      // Cối gỗ nghiêng miệng xúc gọn về phía trước đầy gạo trắng + vòng nhịp hồi phục xanh-vàng
      a.g.save(); a.g.translate(46, 58); a.g.rotate(-.52);
      a.p('M-30 -16H30L22 30Q0 38 -22 30Z', '#a9713c', { lw: 5.5, sh: [['M6 -18H34V36H4Z', '#6c4320']] });
      a.e(0, -16, 30, 11, '#fdf8e6', { lw: 5 });
      a.g.restore();
      a.t('M68 10L56 38M88 22L70 46', 7, '#caa06a', 4.5);
      a.l('M16 18Q34 6 52 14M72 78Q86 68 92 52', 9);
      a.l('M16 18Q34 6 52 14M72 78Q86 68 92 52', 4, '#7ce068');
      a.e(82, 82, 13, 13, '#5fae50', { lw: 4.5 });
      a.l('M82 74V90M74 82H90', 5, '#fff');
    },
    coi_dapchay: a => {
      // Hai chày gỗ gõ ngang vào nhau nổ tia vang vàng, sóng đất nứt xé nền bên dưới
      a.p(sao(50, 34, 22, .44, 6), '#f7c52e', { lw: 4.5 });
      a.t('M10 14L44 34', 12, '#caa06a', 5);
      a.t('M90 14L56 34', 12, '#87602f', 5);
      a.l('M18 56Q50 44 82 56', 10);
      a.l('M18 56Q50 44 82 56', 4.5, '#f0c85a');
      a.p('M6 94L18 70L34 82L50 64L66 82L82 70L94 94Z', '#b87a48', { lw: 5.5, sh: [['M52 62L96 96H50Z', '#7d4a28']] });
      a.l('M38 78L50 92L62 78', 4.5, '#3a2f33');
    },

    // --- Mo Cau ---
    mocau_cuoi: a => {
      // Rặng tre xanh ngả rạp trước luồng gió mát màu ngọc + trăng khuyết ru ngủ trên cao
      for (const [x, dx] of [[18, 22], [38, 26], [58, 24]]) {
        a.t(`M${x} 94Q${x + 6} 56 ${x + dx} 20`, 7, '#7d9a4c', 4.5);
        a.p(leaf(x + dx, 22, 24, 7, -.3), '#50702f', { lw: 3.5 });
      }
      a.l('M6 52Q38 40 62 54Q78 62 88 48M8 74Q42 64 70 76', 11);
      a.l('M6 52Q38 40 62 54Q78 62 88 48M8 74Q42 64 70 76', 5, '#7fd0c2');
      a.p('M82 6A16 16 0 1 0 94 30A13 13 0 0 1 82 6Z', '#f7d86a', { lw: 4.5 });
    },
    phephay_1: a => {
      // Nâng từ phephay: quạt mo viền son gom xoáy gió ngọc cuồn cuộn thổi sang phải
      a.g.save(); a.g.translate(34, 48); a.g.rotate(-.4);
      a.t('M0 28V54', 8, '#a87a45', 5);
      a.p('M0 34Q-14 32 -26 14Q-38 -10 -22 -28Q-10 -36 0 -36Q10 -36 22 -28Q38 -10 26 14Q14 32 0 34Z', '#dcb27a', { lw: 5.5, sh: [['M8 -40Q30 -6 6 38H44V-40Z', '#a87a45'], ['M-14 -28L-4 30M0 -34V32M14 -28L4 30', '#c8362c', 3.5]] });
      a.g.restore();
      a.l(spiral(74, 44, 21, 1, 1.5), 11);
      a.l(spiral(74, 44, 21, 1, 1.5), 5, '#7fd0c2');
      a.l('M60 76Q78 70 92 80', 10);
      a.l('M60 76Q78 70 92 80', 4.5, '#a8efe4');
      a.p(sao(82, 16, 11, .36, 4), '#e8fcf8', { lw: 3 });
    },
    mocau_quatbat: a => {
      // Quạt mo vung ngang từ trái thổi hai luồng gió lốc song song hất bay về sau
      a.p('M6 26Q34 16 44 50Q34 84 6 74Z', '#dcb27a', { lw: 5.5, sh: [['M6 50H46V80H6Z', '#a87a45'], ['M10 38L36 46M10 62L36 54', '#8e2320', 3.5]] });
      a.l('M48 30H88M52 50H94M48 70H88', 13);
      a.l('M48 30H88M52 50H94M48 70H88', 6, '#7fd0c2');
      a.p('M96 30L78 16V44Z', '#4fa79b', { lw: 4.5 });
      a.p('M96 70L78 56V84Z', '#4fa79b', { lw: 4.5 });
    },
    keomo_1: a => {
      // Nâng từ keomo: tàu mo cau lao vút xuống dốc gió ngọc + mũi tên tăng tốc vàng
      a.l('M4 34L94 90', 12);
      a.l('M4 34L94 90', 5.5, '#7fd0c2');
      a.g.save(); a.g.translate(48, 52); a.g.rotate(.45);
      a.p('M-16 8Q16 24 24 -10Q28 -30 40 -30Q46 -2 30 22Q6 40 -22 28Q-30 16 -16 8Z', '#dcb27a', { lw: 5.5, sh: [['M-18 22Q20 34 36 -14L50 -14V40H-22Z', '#a87a45']] });
      a.t('M-16 18Q-34 8 -40 -14', 5.5, '#50702f', 4);
      a.p(leaf(-38, -10, 22, 6, -.4), '#7d9a4c', { lw: 3.5 });
      a.g.restore();
      a.l('M62 12L80 24L66 38M76 8L94 20L80 34', 10);
      a.l('M62 12L80 24L66 38M76 8L94 20L80 34', 4.5, '#f7c52e');
    },
    mocau_khoactoi: a => {
      // Áo tơi lá cọ nhiều tầng khoác bảo vệ + tấm khiên lam chắn mưa phía trước
      a.p('M24 14Q50 4 76 14L92 78L76 70L64 82L50 72L36 82L24 70L8 78Z', '#a98a4a', { lw: 5.5, sh: [['M52 6H96V86H50Z', '#6e5628'], ['M14 44Q50 56 86 44', '#d9bd7c', 5]] });
      a.p(khien(50, 58, 1.35), '#7fb7c9', { lw: 5.5, sh: [['M50 28H78V92H50Z', '#4d8ba0']] });
      a.p(giot(16, 22, 7), '#7fcbe8', { lw: 3.5 });
      a.p(giot(86, 22, 7), '#7fcbe8', { lw: 3.5 });
    },
    quatnguoc_2: a => {
      // Nâng từ quatnguoc: ba vệt tà áo tơi vàng-nâu quất vỡ khiên bên trái & dựng khiên che góc phải
      a.l('M94 26Q52 4 32 32M94 48Q58 32 38 54M88 70Q64 58 46 74', 16);
      a.l('M94 26Q52 4 32 32M94 48Q58 32 38 54M88 70Q64 58 46 74', 7.5, '#d9bd7c');
      a.p('M6 22L34 10L40 28L28 38L38 52L26 70L8 58Z', '#7fb7c9', { lw: 5, sh: [['M24 12L40 28L28 38L38 52L26 70L18 38Z', '#4d8ba0']] });
      a.p(khien(76, 74, .95), '#a98a4a', { lw: 4.5, sh: [['M76 50H98V98H76Z', '#6e5628']] });
      a.l('M10 82L4 92M26 84L28 96', 6);
    },
    keomo_2: a => {
      // Nâng từ keomo: tàu mo áo tơi có nón lá che mưa ở trên + giọt mưa & dấu cộng hồi máu
      a.p('M52 10L90 36Q52 46 14 36Z', '#d9bd7c', { lw: 5, sh: [['M54 8L92 36Q72 44 56 42Z', '#a07f3e']] });
      a.p('M32 64Q64 80 72 48Q76 28 90 28Q98 56 80 78Q54 96 24 86Q14 74 32 64Z', '#a98a4a', { lw: 5.5, sh: [['M28 78Q68 90 86 44L100 44V98H24Z', '#6e5628']] });
      a.t('M32 74Q14 62 6 38', 6, '#7a8f44', 4);
      a.p(giot(16, 18, 6.5), '#7fcbe8', { lw: 3.5 });
      a.p(giot(88, 16, 6.5), '#7fcbe8', { lw: 3.5 });
      a.e(46, 56, 13, 13, '#5fae50', { lw: 4.5 });
      a.l('M46 48V64M38 56H54', 5, '#fff');
    },

    // --- Lạc Non ---
    lac_cuoi: a => {
      // Chim Lạc dang cánh bay vút trước vầng mặt trời đồng cổ kèm hai đường chém gió ngọc
      a.e(50, 38, 26, 26, '#f5dc9a', { lw: 5, sh: [[a.E(58, 44, 24, 24), '#e2a83c']] });
      a.p('M6 48Q28 24 50 44Q72 24 94 48Q72 56 58 64L50 86L42 64Q28 56 6 48Z', '#3f8c7c', { lw: 5.5, sh: [['M52 40Q74 28 94 48L58 64L50 86Z', '#235a52']] });
      a.p('M44 44L50 22L56 44Z', '#c98f3f', { lw: 4.5 });
      a.l('M8 74Q24 90 40 86M92 74Q76 90 60 86', 9);
      a.l('M8 74Q24 90 40 86M92 74Q76 90 60 86', 4, '#7fd0c2');
    },
    modong_1: a => {
      // Nâng từ modong: mỏ đồng sáng rực + bóng mỏ xanh ngọc lao nối đuôi & tia nổ boong vàng
      a.p('M4 10Q34 4 80 42Q46 40 8 38Z', '#3f8c7c', { lw: 4.5 });
      a.p('M6 28Q40 18 92 64Q50 60 8 58Z', '#e2a83c', { lw: 5.5, sh: [['M6 46Q48 46 92 64L40 68H6Z', '#8a5a1f'], ['M14 34Q36 32 58 44', '#f5dc9a', 5]] });
      a.p('M8 62Q40 62 72 72Q40 84 10 82Z', '#c98f3f', { lw: 5 });
      a.p(sao(82, 74, 17, .42, 6), '#f7c52e', { lw: 4 });
      a.p(sao(82, 74, 7, .45, 4), '#fffaf0', { lw: 0 });
    },
    lac_theodan: a => {
      // Hai chim Lạc đồng & ngọc bay nối đuôi nhau dọc theo dải gió chữ S
      a.l('M10 82Q28 32 52 50Q76 68 90 18', 13);
      a.l('M10 82Q28 32 52 50Q76 68 90 18', 6, '#a7dcc6');
      a.p('M46 28L88 14L72 48L62 34Z', '#c98f3f', { lw: 5, sh: [['M62 34L88 14L72 48Z', '#8a5a1f']] });
      a.p('M14 68L54 52L38 86L28 72Z', '#3f8c7c', { lw: 5, sh: [['M28 72L54 52L38 86Z', '#235a52']] });
      a.p(sao(88, 16, 10, .36, 4), '#f5dc9a', { lw: 3 });
    },
    trongdong_1: a => {
      // Nâng từ trongdong: mặt trống đồng hội rộn ràng + hào quang lễ hội đỏ-vàng & khiên xanh
      a.e(50, 50, 42, 42, '#3f8c7c', { lw: 5.5, sh: [[a.E(50, 50, 32, 32), '#235a52']] });
      let d = '';
      for (let i = 0; i < 10; i++) {
        const t = i * Math.PI / 5, u = t + Math.PI / 10;
        d += (i ? 'L' : 'M') + (50 + Math.cos(t) * 30).toFixed(1) + ' ' + (50 + Math.sin(t) * 30).toFixed(1) + 'L' + (50 + Math.cos(u) * 12).toFixed(1) + ' ' + (50 + Math.sin(u) * 12).toFixed(1);
      }
      a.p(d + 'Z', '#f7c52e', { lw: 4.5 });
      a.p('M10 16Q26 4 42 12L30 24Z', '#e05a3a', { lw: 4 });
      a.p('M90 16Q74 4 58 12L70 24Z', '#e05a3a', { lw: 4 });
      a.p(khien(78, 76, .92), '#7ce068', { lw: 4.5, sh: [['M78 52H98V98H78Z', '#3f8c52']] });
    },
    modong_2: a => {
      // Nâng từ modong: vỏ lạc rang tách đôi như mỏ chim bắn phựt hai hạt lạc đỏ rực
      a.p('M4 22Q36 12 68 42Q42 46 6 48Z', '#dba864', { lw: 5.5, sh: [['M6 34Q38 34 68 42L32 52H6Z', '#9c6530']] });
      a.p('M6 58Q36 58 66 72Q38 84 8 80Z', '#dba864', { lw: 5.5, sh: [['M8 70Q36 72 66 72L34 86H8Z', '#9c6530']] });
      a.l('M50 48L74 30M52 56L78 56', 8, '#fbd15c');
      a.e(78, 28, 12, 9, '#b1452f', { lw: 4.5, rot: -.4, sh: [[a.E(82, 32, 10, 8, -.4), '#74261c']] });
      a.e(84, 58, 12, 9, '#b1452f', { lw: 4.5, rot: .1, sh: [[a.E(88, 62, 10, 8, .1), '#74261c']] });
    },
    luonvong_2: a => {
      // Nâng từ luonvong: hạt lạc rang trượt xoáy vòng lửa cam-vàng trên nền chảo nóng
      a.e(50, 50, 40, 38, '#473b3a', { lw: 5, sh: [[a.E(58, 58, 38, 36), '#2c2426']] });
      a.l('M14 64A36 32 0 1 1 74 78', 16);
      a.l('M14 64A36 32 0 1 1 74 78', 8, '#ee5a2c');
      a.p('M56 72L84 62L80 92Z', '#fbd15c', { lw: 4.5 });
      a.p('M32 54Q34 38 48 42Q54 34 66 38Q72 52 58 60Q44 68 32 54Z', '#dba864', { lw: 4.5, sh: [['M52 34H74V66H48Z', '#9c6530']] });
    },
    lac_rangnong: a => {
      // Chảo gang đặt trên ngọn lửa bập bùng, vỏ lạc rang vỡ bật hạt nổ lộp bộp lên trời
      a.p(flame(34, 94, 34, 15), '#ee5a2c', { lw: 4.5 });
      a.p(flame(66, 94, 34, 15), '#ee5a2c', { lw: 4.5 });
      a.p(flame(50, 94, 40, 18), '#fbd15c', { lw: 4 });
      a.p('M8 54H92Q86 78 50 80Q14 78 8 54Z', '#473b3a', { lw: 5.5, sh: [['M56 52H96V82H52Z', '#2c2426']] });
      a.t('M84 56L98 44', 6, '#8a5a35', 4);
      a.e(30, 34, 12, 8, '#dba864', { lw: 4.5, rot: -.5 });
      a.e(68, 30, 12, 8, '#b1452f', { lw: 4.5, rot: .4 });
      a.e(48, 16, 10, 7, '#dba864', { lw: 4.5, rot: .2 });
      a.p(sao(50, 40, 13, .38, 4), '#fbd15c', { lw: 3.5 });
    },

    // ===== LÔ 4: TÀU LENG KENG (taudien), PHỖNG ĐẤT (phongdat), RỐI NƯỚC (roinuoc) =====

    // --- Tàu Leng Keng ---
    taudien_cuoi: a => {
      // Còi tàu đồng thau thổi luồng hơi trắng-vàng quét dài dọc đôi đường ray thép
      a.l('M4 88L96 74M4 76L96 64', 7, '#495466');
      a.p('M10 38Q10 18 32 18H44V52H32Q10 52 10 38Z', '#e8b63a', { lw: 5.5, sh: [['M10 38H46V54H10Z', '#b57e18']] });
      a.p('M8 46H22V68H8Z', '#b83c2e', { lw: 4.5 });
      a.p('M46 22Q72 10 92 22Q96 36 86 48Q68 58 46 46Z', '#f2e5c6', { lw: 5, sh: [['M56 34Q74 28 88 36', '#a9d8ea', 5]] });
      a.l('M52 28Q68 20 82 26M52 44Q70 50 86 42', 4.5, '#ffd446');
    },
    taudien_chuong_1: a => {
      // Nâng từ taudien_chuong: chuông đồng tàu sắt bờ hồ ngân giữa làn sương sớm + khiên sắt
      a.p('M50 12Q78 16 82 64H18Q22 16 50 12Z', '#f0be46', { lw: 5.5, sh: [['M56 10H86V68H56Z', '#b57e18'], ['M18 52H82V64H18Z', '#687382']] });
      a.e(50, 70, 10, 10, '#8a5214', { lw: 4.5 });
      a.l('M8 28Q2 44 10 58M92 28Q98 44 90 58', 6, '#ffe48a');
      a.l('M6 82Q28 70 50 82Q72 94 94 80', 11);
      a.l('M6 82Q28 70 50 82Q72 94 94 80', 5, '#a9d8ea');
      a.p(khien(80, 74, .88), '#7fb7c9', { lw: 4.5, sh: [['M80 52H98V96H80Z', '#4d8ba0']] });
    },
    taudien_noichuyen: a => {
      // Hai toa tàu đỏ-kem nối chặt bằng móc vàng lướt trên vòng lặp ray nối chuyến
      a.l('M10 80H90', 7, '#495466');
      a.p('M6 34H42V72H6Z', '#b83c2e', { lw: 5, sh: [['M6 34H42V50H6Z', '#f2e5c6']] });
      a.p('M58 34H94V72H58Z', '#b83c2e', { lw: 5, sh: [['M58 34H94V50H58Z', '#f2e5c6']] });
      a.p('M14 40H34V54H14ZM66 40H86V54H66Z', '#a9d8ea', { lw: 3.5 });
      a.t('M42 56H58', 7, '#ffd446', 4);
      a.e(24, 76, 8, 8, '#3d4652', { lw: 4 }); a.e(76, 76, 8, 8, '#3d4652', { lw: 4 });
      a.l('M22 18Q50 4 78 18', 9); a.l('M22 18Q50 4 78 18', 4, '#7fd0c2');
      a.p('M84 22L70 10L70 26Z', '#7fd0c2', { lw: 3.5 });
    },
    taudien_lenben_1: a => {
      // Nâng từ taudien_lenben: toa giường nệm êm viền đồng vàng + sao tẩy sạch bụi đường
      a.p('M12 28H88V84H12Z', '#b83c2e', { lw: 5.5, sh: [['M12 28H88V48H12Z', '#f2e5c6'], ['M12 76H88V84H12Z', '#e8b63a']] });
      a.p('M34 32H66V78H34Z', '#a9d8ea', { lw: 4.5 });
      a.p('M38 62H62V76H38Z', '#fffaf0', { lw: 3.5 });
      a.p('M48 40L72 54L48 68V59H24V49H48Z', '#ffd446', { lw: 4 });
      a.p(sao(22, 16, 13, .36, 4), '#fff6c2', { lw: 3.5 });
      a.p(sao(78, 16, 11, .36, 4), '#eefcff', { lw: 3.5 });
    },
    taudien_chuong_2: a => {
      // Nâng từ taudien_chuong: chuông tàu khuya xanh đêm viền lam + tia lửa điện & giọt sương đêm
      a.p('M50 12Q78 16 82 66H18Q22 16 50 12Z', '#2a3f66', { lw: 5.5, sh: [['M56 10H86V70H56Z', '#192742'], ['M20 56H80', '#38d8ff', 5]] });
      a.e(50, 72, 10, 10, '#ffd446', { lw: 4.5 });
      a.l('M10 28Q4 44 12 60M90 28Q96 44 88 60', 7, '#38d8ff');
      a.p(giot(20, 82, 7.5), '#44c2ff', { lw: 3.5 });
      a.p(sao(80, 82, 14, .38, 4), '#ffd446', { lw: 3.5 });
    },
    taudien_xetdien_2: a => {
      // Nâng từ taudien_xetdien: dây điện tàu khuya + cần vẹt sắt cọ nổ hoa điện xanh-vàng
      a.l('M6 22H94M6 80H94', 8, '#192742');
      a.l('M6 22H94M6 80H94', 3.5, '#38d8ff');
      a.t('M20 78L44 48L24 22', 6, '#46546a', 4);
      a.p(bolt(46, 16, 1.5), '#38d8ff', { lw: 4.5 });
      a.p(bolt(74, 24, 1.4), '#ffd446', { lw: 4.5 });
      a.p(sao(26, 22, 15, .4, 6), '#fff5b8', { lw: 3.5 });
    },
    taudien_batpha: a => {
      // Đèn pha cao áp tàu đêm rọi chùm sáng trắng-vàng rộng xoá tan khiên trên sân
      a.p('M24 38L96 10V90L24 62Z', '#ffd446', { lw: 5, sh: [['M24 44L96 26V74L24 56Z', '#fff9d6'], ['M40 50H90', '#fff', 6]] });
      a.p('M6 34Q6 24 18 24H28V76H18Q6 76 6 66Z', '#2a3f66', { lw: 5.5, sh: [['M6 52H30V78H6Z', '#192742']] });
      a.e(28, 50, 8, 24, '#fff5b8', { lw: 4.5 });
      a.p(sao(74, 50, 18, .38, 4), '#38d8ff', { lw: 4 });
    },

    // --- Phỗng Đất ---
    phongdat_cuoi: a => {
      // Vòng tròn đất nung chụm vai ba khối có gai đất chĩa ngoài & tâm vàng vững chắc
      a.e(50, 50, 36, 36, '#c78554', { lw: 6, sh: [[a.E(60, 58, 34, 34), '#995b34']] });
      a.e(50, 50, 16, 16, '#f0be46', { lw: 5 });
      for (let i = 0; i < 6; i++) {
        const t = i * Math.PI / 3 - 1.57, x1 = 50 + Math.cos(t) * 32, y1 = 50 + Math.sin(t) * 32, x2 = 50 + Math.cos(t) * 46, y2 = 50 + Math.sin(t) * 46;
        const px = -Math.sin(t) * 8, py = Math.cos(t) * 8;
        a.p(`M${(x1 + px).toFixed(1)} ${(y1 + py).toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${(x1 - px).toFixed(1)} ${(y1 - py).toFixed(1)}Z`, '#cb3e2e', { lw: 4 });
      }
      a.l('M50 14V34M20 68L36 58M80 68L64 58', 5);
    },
    phongdat_vovai_1: a => {
      // Nâng từ phongdat_vovai: bàn tay đất nung làng Hồ có dấu ấm đỏ-xanh lan hơi ấm cho bạn
      a.p('M18 76Q12 44 34 24Q52 14 66 28Q84 44 72 76Q48 88 18 76Z', '#d4905a', { lw: 5.5, sh: [['M54 20H80V86H50Z', '#995b34']] });
      a.e(46, 54, 15, 15, '#cb3e2e', { lw: 4.5 });
      a.p(sao(46, 54, 10, .44, 4), '#f0be46', { lw: 0 });
      a.e(78, 24, 16, 16, '#78c858', { lw: 4.5 });
      a.l('M78 15V33M69 24H87', 5.5, '#fff');
      a.l('M10 18L22 28M48 4V16', 6, '#f0be46');
    },
    phongdat_dungtan_1: a => {
      // Nâng từ phongdat_dungtan: khiên đất nung viền điệp vàng gắn trống con làng Hồ ở giữa
      a.p('M50 8L86 24V58Q82 82 50 94Q18 82 14 58V24Z', '#c78554', { lw: 6, sh: [['M50 6H92V96H50Z', '#995b34'], ['M20 26L50 14L80 26', '#f0be46', 5.5]] });
      a.e(50, 52, 20, 20, '#cb3e2e', { lw: 5 });
      a.e(50, 52, 12, 12, '#f5efe0', { lw: 4 });
      a.l('M30 52H20M70 52H80', 4.5);
      a.e(20, 52, 5, 5, '#f0be46', { lw: 3 }); a.e(80, 52, 5, 5, '#f0be46', { lw: 3 });
    },
    phongdat_daptay_1: a => {
      // Nâng từ phongdat_daptay: đắp đất tô vệt màu điệp vàng làng Hồ + dấu cộng xanh & sao sạch
      a.e(48, 66, 36, 24, '#c78554', { lw: 5.5, sh: [[a.E(64, 66, 20, 24), '#995b34'], ['M16 64Q44 52 78 68', '#f0be46', 11]] });
      a.p('M42 12H54V26H68V38H54V52H42V38H28V26H42Z', '#78c858', { lw: 4.5 });
      a.g.save(); a.g.translate(80, 34); a.g.rotate(.5);
      a.t('M0 -24V8', 6, '#cb3e2e', 4);
      a.p('M-7 8H7L0 24Z', '#f0be46', { lw: 3.5 });
      a.g.restore();
      a.p(sao(18, 22, 12, .35, 4), '#fff6cc', { lw: 3.5 });
    },
    phongdat_vovai_2: a => {
      // Nâng từ phongdat_vovai: bàn tay sành nâu sẫm nứt vàng phóng sóng chưởng lửa đỏ-vàng
      a.p('M18 76Q12 44 34 24Q52 14 66 28Q84 44 72 76Q48 88 18 76Z', '#7a452d', { lw: 5.5, sh: [['M54 20H80V86H50Z', '#4f291a'], ['M30 42L46 48L40 62L56 72', '#e8aa46', 4]] });
      a.l('M78 24Q94 46 80 72M88 14Q104 46 90 80', 10);
      a.l('M78 24Q94 46 80 72M88 14Q104 46 90 80', 4.5, '#f5c638');
      a.l('M8 22L20 32M48 4V16', 6, '#cb3e2e');
    },
    phongdat_nungsanh: a => {
      // Bình giáp sành nâu nung đỏ rực giữa ngọn lửa lò bùng cao, gai sành dựng phòng phản đòn
      a.p(flame(26, 90, 68, 22), '#ee5a2c', { lw: 4.5 });
      a.p(flame(74, 90, 68, 22), '#ee5a2c', { lw: 4.5 });
      a.p(flame(50, 92, 84, 30), '#f5c638', { lw: 4.5 });
      a.p('M34 26H66L76 58Q74 88 50 90Q26 88 24 58Z', '#7a452d', { lw: 5.5, sh: [['M54 24H80V92H50Z', '#4f291a'], ['M38 42L54 52L42 66L56 78', '#ee5a2c', 4.5]] });
      a.p('M14 58L26 50V66ZM86 58L74 50V66Z', '#e8aa46', { lw: 4 });
    },
    phongdat_thequyen: a => {
      // Đường quyền móc vòng ngược lên rồi đập sập xuống làm vỡ tung tảng sành nâu
      a.l('M16 74Q8 14 50 14Q82 14 74 54', 14);
      a.l('M16 74Q8 14 50 14Q82 14 74 54', 6.5, '#f5c638');
      a.p('M74 68L56 46H92Z', '#ee5a2c', { lw: 4.5 });
      a.p('M10 88L24 68L46 78L38 94Z', '#7a452d', { lw: 5 });
      a.p('M54 78L76 68L92 88L60 94Z', '#4f291a', { lw: 5 });
      a.p('M42 54L52 44L56 58Z', '#c78554', { lw: 4 });
      a.p('M26 42L36 38L32 50Z', '#e8aa46', { lw: 3.5 });
    },

    // --- Rối Nước ---
    roinuoc_cuoi: a => {
      // Cây sào tre trồi khỏi mặt ao xanh nâng xoay vòng năng lượng vàng-tím rồi hất tung
      a.t('M14 90L72 22', 9, '#d9a868', 5);
      a.l('M38 34A26 20 0 1 1 78 50', 11);
      a.l('M38 34A26 20 0 1 1 78 50', 5, '#f2c43a');
      a.p('M76 58L66 36L88 42Z', '#f2c43a', { lw: 4 });
      a.e(58, 36, 12, 12, '#8f4ec8', { lw: 4.5 });
      a.p('M4 86Q28 70 52 84Q76 70 96 86V94H4Z', '#3caac0', { lw: 5, sh: [['M18 82Q34 76 48 84', '#86e2ec', 4]] });
    },
    roinuoc_quatnuoc_1: a => {
      // Nâng từ roinuoc_quatnuoc: quạt son thuỷ đình hất nước ao + móc túi xu vàng lộc
      a.p('M10 78L46 18Q80 28 82 72Z', '#d63a2c', { lw: 5, sh: [['M10 78L52 32M10 78L66 48M10 78L74 62', '#f2c43a', 3.5]] });
      a.p('M4 86Q28 74 52 84Q76 74 96 86V94H4Z', '#3caac0', { lw: 4.5 });
      a.t('M80 10V34', 4.5, '#f2c43a', 3.5);
      xu(a, 80, 44, 15);
      a.p(giot(20, 26, 7.5), '#86e2ec', { lw: 3.5 });
    },
    roinuoc_giatday_1: a => {
      // Nâng từ roinuoc_giatday: mạng dây rối vàng giăng chéo dày đặc quanh ngọc tím + khiên đỏ-vàng
      const lines = 'M8 16Q50 56 92 16M8 50Q50 86 92 50M14 86L86 14M14 14L86 86';
      a.l(lines, 7.5); a.l(lines, 3, '#f7d872');
      a.e(50, 50, 19, 19, '#8f4ec8', { lw: 5, sh: [[a.E(56, 56, 17, 17), '#5e2c96']] });
      a.e(50, 50, 7, 7, '#f2c43a', { lw: 3 });
      for (const [x, y] of [[18, 18], [82, 18], [18, 82], [82, 82]]) a.e(x, y, 5, 5, '#d63a2c', { lw: 3 });
    },
    roinuoc_teucuoi_1: a => {
      // Nâng từ roinuoc_teucuoi: Chú Tễu hai chỏm tóc nơ đỏ cười tươi tay móc túi lộc vàng
      a.e(24, 22, 12, 12, '#2e2228', { lw: 4.5 });
      a.e(66, 22, 12, 12, '#2e2228', { lw: 4.5 });
      a.e(45, 52, 32, 30, '#e8b682', { lw: 5.5, sh: [[a.E(62, 52, 16, 30), '#c48a54']] });
      a.l('M30 44Q36 36 42 44M48 44Q54 36 60 44', 4.5);
      a.p('M32 58Q45 74 58 58Z', '#d63a2c', { lw: 4 });
      a.p('M70 58Q86 54 94 70Q94 90 78 92Q62 90 66 72Z', '#d63a2c', { lw: 4.5 });
      xu(a, 80, 48, 12);
    },
    roinuoc_quatnuoc_2: a => {
      // Nâng từ roinuoc_quatnuoc: vây rồng đỏ-vàng phì ba tia nước xanh bọt trắng văng ngang
      a.p('M10 78L44 20Q74 28 76 70Z', '#c63024', { lw: 5, sh: [['M10 78L48 34M10 78L62 48M10 78L68 62', '#f5c638', 4]] });
      a.l('M52 34Q76 16 94 22M60 48Q80 42 96 50M58 64Q78 66 94 76', 10);
      a.l('M52 34Q76 16 94 22M60 48Q80 42 96 50M58 64Q78 66 94 76', 4.5, '#9ef0fc');
      a.p('M4 86Q28 74 52 84Q76 74 96 86V94H4Z', '#2e9ec0', { lw: 4.5 });
      a.p(giot(88, 18, 6.5), '#9ef0fc', { lw: 3 });
    },
    roinuoc_giatday_2: a => {
      // Nâng từ roinuoc_giatday: dây rối rung trên mặt sóng lăn tăn, đuôi rồng đỏ lặn mất tăm
      a.l('M8 20Q50 56 92 20M8 46Q50 78 92 46', 8);
      a.l('M8 20Q50 56 92 20M8 46Q50 78 92 46', 3.5, '#f5c638');
      a.e(50, 48, 15, 15, '#2e9ec0', { lw: 4.5, sh: [[a.E(55, 52, 13, 13), '#8f4ec8']] });
      a.p('M66 64Q78 48 92 54Q86 72 72 76Z', '#c63024', { lw: 4.5 });
      a.l('M10 76Q50 64 90 76M18 90Q50 80 82 90', 9);
      a.l('M10 76Q50 64 90 76M18 90Q50 80 82 90', 4, '#9ef0fc');
    },
    roinuoc_vayduoi: a => {
      // Đuôi rồng sơn son vảy vàng uốn cong quẫy tung sóng ao & hất rong rêu xanh hai bên
      a.p('M18 82Q10 44 38 24Q56 12 72 26Q50 32 48 52Q46 68 62 80Z', '#c63024', { lw: 5.5, sh: [['M36 24Q52 44 46 82H66V24Z', '#861a14']] });
      a.p('M58 18L78 8L74 30L92 26L76 42L62 30Z', '#f5c638', { lw: 4.5 });
      a.p(leaf(20, 48, 26, 8, -2.5), '#4fa856', { lw: 4 });
      a.p(leaf(72, 62, 26, 8, -.3), '#4fa856', { lw: 4 });
      a.p('M4 86Q28 70 52 84Q76 70 96 86V94H4Z', '#2e9ec0', { lw: 5, sh: [['M20 82Q48 76 80 84', '#9ef0fc', 4]] });
    },

    // ===== LÔ 5: SIÊU THUỐC (sieuthuoc), THÙNG KEM DẠO (kemdao), MẶT NẠ GIẤY BỒI (matna) =====

    // --- Siêu Thuốc ---
    sieuthuoc_cuoi: a => {
      // Siêu đất nghiêng vòi rót dòng nước đầu chia hai nhánh: độc tím xuống dưới, hơi xanh thơm lên trên
      a.g.save(); a.g.translate(30, 48); a.g.rotate(.48);
      a.t('M-22 -4Q-34 8 -18 22', 6, '#823f24', 4);
      a.p('M18 -6L36 -16L38 -2L18 8Z', '#b5633c', { lw: 4.5 });
      a.e(0, 4, 24, 20, '#b5633c', { lw: 5.5, sh: [[a.E(12, 8, 16, 18), '#823f24']] });
      a.e(0, -14, 13, 6, '#d9c4a0', { lw: 4 });
      a.g.restore();
      a.p('M58 50Q82 54 92 78Q74 94 52 84Q62 68 58 50Z', '#a654d8', { lw: 5, sh: [['M72 54Q92 66 78 90H96V54Z', '#623878']] });
      a.l('M58 34Q74 16 90 20', 10);
      a.l('M58 34Q74 16 90 20', 4.5, '#84d862');
      a.p(leaf(74, 24, 24, 9, -.4), '#84d862', { lw: 4 });
    },
    sieuthuoc_rotnuoc_1: a => {
      // Nâng từ sieuthuoc_rotnuoc: chén thuốc bắc viền tem đỏ rót giọt đặc tím + giọt tinh chất xanh-vàng
      a.p('M10 46Q12 86 42 86H64Q86 86 86 46Z', '#e6d2aa', { lw: 5.5, sh: [['M56 44H90V90H52Z', '#a88d68'], ['M12 66H84V76H12Z', '#d63e2e']] });
      a.e(48, 46, 38, 12, '#623878', { lw: 4.5 });
      a.p(giot(42, 22, 10), '#a654d8', { lw: 4 });
      a.p(giot(78, 22, 10), '#84d862', { lw: 4 });
      a.p(sao(82, 36, 10, .38, 4), '#f7d88a', { lw: 3 });
    },
    sieuthuoc_hamthuoc_1: a => {
      // Nâng từ sieuthuoc_hamthuoc: siêu sắc thuốc bắc dán tem đỏ trên lửa hồng, thả nhiều vị thuốc
      a.p(flame(50, 92, 38, 28), '#f2832b', { lw: 4.5 });
      a.p(flame(50, 90, 20, 14), '#f7d88a', { lw: 0 });
      a.e(50, 52, 32, 22, '#b5633c', { lw: 5.5, sh: [[a.E(66, 52, 18, 22), '#823f24']] });
      a.p('M40 42H60V62H40Z', '#d63e2e', { lw: 4 });
      a.p(leaf(44, 30, 26, 9, -2.3), '#5aa846', { lw: 4 });
      a.p(leaf(56, 30, 26, 9, -.8), '#84d862', { lw: 4 });
      a.e(50, 18, 8, 8, '#d63e2e', { lw: 3.5 });
      a.p(sao(84, 20, 12, .36, 4), '#fff6cc', { lw: 3.5 });
    },
    sieuthuoc_xonghoi_1: a => {
      // Nâng từ sieuthuoc_xonghoi: mây hơi gừng sả vàng-xanh ấm áp + cọng sả, củ gừng & sao tẩy mệt
      a.p('M14 62Q6 40 28 34Q34 10 58 18Q84 8 88 36Q98 58 74 66Q50 78 14 62Z', '#c8e878', { lw: 5.5, sh: [['M60 12H96V70H54Z', '#84d862'], [spiral(40, 42, 12, 1, 1.3), '#fffaf0', 4], [spiral(66, 42, 10, -1, 1.3), '#f2832b', 4]] });
      a.t('M20 92L46 72M34 94L58 74', 6, '#5aa846', 4);
      a.e(72, 82, 14, 10, '#e8b648', { lw: 4.5, sh: [[a.E(78, 86, 12, 8), '#b57e18']] });
      a.p(sao(16, 16, 12, .36, 4), '#fffaf0', { lw: 3.5 });
    },
    sieuthuoc_rotnuoc_2: a => {
      // Nâng từ sieuthuoc_rotnuoc: chén bã đắng tím sẫm trào cặn độc tím-xanh lan tràn hai mép
      a.p('M12 48Q14 86 42 86H64Q86 86 86 48Z', '#4b3644', { lw: 5.5, sh: [['M56 46H90V90H52Z', '#2c1e2a']] });
      a.e(50, 48, 38, 12, '#623878', { lw: 4.5 });
      a.p('M8 52Q24 44 32 62Q26 78 14 74Q4 68 8 52Z', '#58c26e', { lw: 4.5 });
      a.p('M68 50Q86 44 94 62Q94 80 78 78Q66 72 68 50Z', '#a654d8', { lw: 4.5 });
      a.p(giot(50, 20, 11), '#a654d8', { lw: 4 });
      a.e(24, 28, 7, 7, '#58c26e', { lw: 3.5 });
      a.e(78, 28, 6, 6, '#e6c2ff', { lw: 3 });
    },
    sieuthuoc_tanba: a => {
      // Thuyền tán thuốc bằng gang lăn bánh nghiền bã bốc đám bụi độc xanh-tím dày đặc
      a.p('M12 40Q8 18 32 18Q42 4 62 14Q84 8 88 30Q96 46 72 48H26Z', '#58c26e', { lw: 5, sh: [['M54 8H94V50H50Z', '#39752e'], ['M26 30Q36 22 48 28', '#e6c2ff', 4.5]] });
      a.e(50, 56, 20, 20, '#a88d68', { lw: 5.5, sh: [[a.E(56, 60, 18, 18), '#623878']] });
      a.t('M26 56H74', 5.5, '#d9c4a0', 3.5);
      a.p('M6 62Q50 76 94 62Q86 92 50 92Q14 92 6 62Z', '#4b3644', { lw: 5.5, sh: [['M56 60H96V96H52Z', '#2c1e2a']] });
    },
    sieuthuoc_epno: a => {
      // Siêu bã đắng bịt vòi phồng nứt vỡ tung nổ bùng nắp vung & tia độc lửa cam-tím
      a.p(sao(50, 52, 46, .54, 8), '#f2832b', { lw: 5 });
      a.p(sao(50, 52, 32, .52, 8), '#a654d8', { lw: 4 });
      a.e(50, 62, 24, 22, '#4b3644', { lw: 5.5, sh: [[a.E(58, 66, 22, 20), '#2c1e2a'], ['M36 56L50 60L44 70L60 76', '#f7d88a', 4]] });
      a.g.save(); a.g.translate(64, 20); a.g.rotate(.45);
      a.e(0, 0, 16, 7, '#d9c4a0', { lw: 4.5 });
      a.g.restore();
      a.e(20, 24, 7, 7, '#58c26e', { lw: 3.5 });
      a.e(84, 78, 7, 7, '#58c26e', { lw: 3.5 });
    },

    // --- Thùng Kem Dạo ---
    kemdao_cuoi: a => {
      // Xẻng xúc đá nghiêng hất rào rào loạt viên đá lạnh vuông văng về hai phía
      a.g.save(); a.g.translate(34, 64); a.g.rotate(-.65);
      a.p('M-16 -24H16V14Q0 22 -16 14Z', '#9ab8cc', { lw: 5.5, sh: [['M2 -26H20V22H2Z', '#56bce2']] });
      a.p('M-6 14H6V40H-6Z', '#d9a45c', { lw: 4.5 });
      a.g.restore();
      for (const [x, y, s, rot] of [[52, 24, 12, .3], [78, 20, 11, -.2], [72, 48, 13, .45], [86, 74, 10, -.3], [52, 82, 10, .2]]) {
        a.g.save(); a.g.translate(x, y); a.g.rotate(rot);
        a.p(`M${-s} ${-s}H${s}V${s}H${-s}Z`, '#82e4ff', { lw: 4, sh: [[`M0 ${-s}H${s}V${s}H0Z`, '#56bce2'], [`M${-s * .5} ${-s * .4}H${s * .1}`, '#fff', 3]] });
        a.g.restore();
      }
    },
    kemdao_bopken_1: a => {
      // Nâng từ kemdao_bopken: kèn kem mút vàng-hồng bóp phả luồng hơi băng & hoa tuyết lạnh gáy
      a.p('M4 20L34 42V58L4 80Z', '#82e4ff', { lw: 4.5, sh: [['M4 34L34 46V54L4 66Z', '#f4fbff']] });
      a.p('M32 42L70 24V76L32 58Z', '#f5d25c', { lw: 5, sh: [['M32 52L70 56V78L32 60Z', '#b57e18'], ['M42 36H52V64H42Z', '#ff7d96']] });
      a.e(82, 50, 15, 14, '#e24438', { lw: 4.5 });
      a.l('M16 34V66M4 42L28 58M28 42L4 58', 4.5, '#2a7da8');
    },
    kemdao_phahoi_1: a => {
      // Nâng từ kemdao_phahoi: thùng kem mút bật nắp lộ que kem màu + hai bánh xe đẩy lướt tới
      a.p('M26 24L38 20L44 48H30Z', '#ff7d96', { lw: 4 });
      a.p('M56 20L70 24L66 48H52Z', '#68c456', { lw: 4 });
      a.p('M18 46H84V78H18Z', '#eef6fa', { lw: 5.5, sh: [['M18 58H84', '#56bce2', 6]] });
      a.e(34, 82, 10, 10, '#3d4652', { lw: 4.5 });
      a.e(68, 82, 10, 10, '#3d4652', { lw: 4.5 });
      a.l('M50 8V36M36 16L64 30M64 16L36 30', 7);
      a.l('M50 8V36M36 16L64 30M64 16L36 30', 3.5, '#82e4ff');
      a.l('M4 54H14M2 68H14', 6, '#e24438');
    },
    kemdao_rungchuong: a => {
      // Chuông kem đồng vàng rung trên cao làm hai cột băng nhọn dựng lên giam hai bên
      a.p('M8 92L16 36L28 24L36 52L34 92Z', '#82e4ff', { lw: 5, sh: [['M24 24L38 52V94H22Z', '#56bce2']] });
      a.p('M92 92L84 36L72 24L64 52L66 92Z', '#82e4ff', { lw: 5, sh: [['M76 24L92 94H74Z', '#4aa8cc']] });
      a.t('M50 8V22', 6, '#e24438', 4);
      a.p('M50 20Q68 22 70 52H30Q32 22 50 20Z', '#e8b63a', { lw: 5, sh: [['M54 18H72V54H52Z', '#b57e18']] });
      a.e(50, 56, 6, 6, '#8a5214', { lw: 3.5 });
      a.l('M34 10Q24 20 30 30M66 10Q76 20 70 30', 5, '#f5d25c');
    },
    kemdao_bopken_2: a => {
      // Nâng từ kemdao_bopken: kèn thép xanh băng bóp ra vòng băng gai chụp lạnh buốt óc
      a.p('M34 42L72 24V76L34 58Z', '#9ab8cc', { lw: 5, sh: [['M34 52L72 56V78L34 60Z', '#6a8aa0']] });
      a.e(82, 50, 15, 14, '#4aa8cc', { lw: 4.5 });
      a.e(22, 50, 18, 32, null, { lw: 11, k: INK });
      a.e(22, 50, 18, 32, null, { lw: 5, k: '#82e4ff' });
      a.p('M10 14L18 24L26 12ZM10 86L18 76L26 88Z', '#f2fbff', { lw: 3.5 });
    },
    kemdao_uopmuoi: a => {
      // Ống kem thép cắm sâu giữa đống đá muối trắng-lam góc cạnh đóng băng lạnh thấu xương
      a.p('M36 10H64V66H36Z', '#9ab8cc', { lw: 5.5, sh: [['M52 8H66V68H50Z', '#6a8aa0'], ['M36 22H64', '#3b4554', 5]] });
      a.p('M6 88L20 56L38 64L50 48L64 64L80 54L94 88Z', '#f2fbff', { lw: 5.5, sh: [['M50 46L96 90H50Z', '#82e4ff']] });
      for (const [x, y] of [[20, 30], [82, 28], [16, 48], [86, 46]]) a.p(`M${x} ${y - 9}L${x + 8} ${y}L${x} ${y + 9}L${x - 8} ${y}Z`, '#f2fbff', { lw: 3.5 });
    },
    kemdao_giolanh_2: a => {
      // Nâng từ kemdao_giolanh: luồng gió đá muối thép-lam cuốn theo tinh thể muối băng sắc lẹm
      for (const [w, c] of [[13, INK], [6, '#56bce2']]) a.l('M6 30H60Q80 30 76 16M6 52H72Q92 52 88 68M12 76H54Q68 76 66 88', w, c);
      for (const [x, y, s] of [[26, 20, 10], [84, 34, 11], [38, 64, 11], [82, 82, 9]]) a.p(`M${x} ${y - s}L${x + s * .85} ${y}L${x} ${y + s}L${x - s * .85} ${y}Z`, '#f2fbff', { lw: 4 });
    },

    // --- Mặt Nạ Giấy Bồi ---
    matna_cuoi: a => {
      // Màn nhung đỏ kéo mở hai bên, trống chèo nổi nhịp bên dưới hai nửa mặt nạ cười-dữ lao ra
      a.p('M6 8H32Q26 44 10 66V8Z', '#d93e2e', { lw: 5 });
      a.p('M94 8H68Q74 44 90 66V8Z', '#8f231b', { lw: 5 });
      a.e(34, 40, 19, 21, '#f7efe0', { lw: 5 });
      a.l('M26 36Q30 30 34 36M38 36Q42 30 46 36', 3.5);
      a.l('M28 48Q34 54 40 48', 3.5, '#d93e2e');
      a.e(66, 40, 19, 21, '#231d33', { lw: 5 });
      a.e(60, 38, 4, 4, '#f7ca3e', { lw: 0 }); a.e(72, 38, 4, 4, '#f7ca3e', { lw: 0 });
      a.p('M26 68H74L68 92H32Z', '#d93e2e', { lw: 5 });
      a.e(50, 68, 24, 9, '#f7ca3e', { lw: 4.5 });
    },
    matna_cuoimim_1: a => {
      // Nâng từ matna_cuoimim: Mặt Nạ Ông Địa quấn khăn xanh lá + bao lì xì đỏ viền vàng rước lộc
      a.e(46, 54, 34, 34, '#f7efe0', { lw: 5.5, sh: [[a.E(62, 54, 20, 34), '#dfd0b4']] });
      a.p('M14 40Q46 22 78 40L74 26Q46 12 18 26Z', '#2c8c64', { lw: 4.5 });
      a.e(46, 24, 8, 7, '#d93e2e', { lw: 3.5 });
      a.l('M28 48Q34 40 40 48M52 48Q58 40 64 48', 4.5);
      a.e(26, 60, 6.5, 6.5, '#d93e2e', { lw: 0 }); a.e(66, 60, 6.5, 6.5, '#d93e2e', { lw: 0 });
      a.l('M34 66Q46 76 58 66', 4.5, '#d93e2e');
      a.p('M66 56H92V90H66Z', '#d93e2e', { lw: 4.5 });
      a.e(79, 73, 7, 7, '#f7ca3e', { lw: 3 });
    },
    matna_latmat_1: a => {
      // Nâng từ matna_latmat: mặt lật Ông Địa kem-xanh ngọc kèm hai đồng xu vàng & mũi tên rước lộc
      a.p('M50 16A34 34 0 0 0 50 84Z', '#f7efe0', { lw: 5 });
      a.p('M50 16A34 34 0 0 1 50 84Z', '#2c8c64', { lw: 5 });
      a.e(36, 44, 5.5, 5.5, '#d93e2e', { lw: 0 });
      a.e(64, 44, 5.5, 5.5, '#f7ca3e', { lw: 0 });
      a.l('M34 62Q44 68 50 62', 4, '#d93e2e');
      a.l('M16 14Q50 0 84 14M84 86Q50 100 16 86', 7);
      a.l('M16 14Q50 0 84 14M84 86Q50 100 16 86', 3.5, '#f7ca3e');
      xu(a, 18, 82, 12);
      xu(a, 82, 18, 12);
    },
    matna_muadem_1: a => {
      // Nâng từ matna_muadem: trăng rằm vàng + đầu lân đỏ-xanh múa hội & pháo giấy rực rỡ
      a.p('M56 12Q20 18 18 50Q22 84 58 84Q74 82 82 70Q52 72 46 46Q44 24 56 12Z', '#f7ca3e', { lw: 5 });
      a.p('M54 34Q68 20 86 30Q94 46 84 62Q66 68 56 54Z', '#d93e2e', { lw: 5, sh: [['M70 22H94V66H68Z', '#8f231b']] });
      a.p('M66 24L72 10L78 24Z', '#2c8c64', { lw: 4 });
      a.e(68, 42, 6, 6, '#fff3b8', { lw: 3 });
      a.e(82, 42, 5, 5, '#fff3b8', { lw: 3 });
      a.p(sao(22, 18, 11, .36, 4), '#ff7d96', { lw: 3 });
      a.p(sao(82, 82, 12, .36, 4), '#2c8c64', { lw: 3 });
    },
    matna_cuoimim_2: a => {
      // Nâng từ matna_cuoimim: mặt nạ tuồng đêm phủ bóng đen-tím bên phải, nhếch mép cười lạnh gáy
      a.p(flame(82, 68, 56, 18), '#b482ff', { lw: 4.5 });
      a.e(48, 52, 34, 34, '#f5f0e2', { lw: 5.5, sh: [['M48 16H86V88H46Q62 52 48 16Z', '#231d33']] });
      a.l('M28 42Q34 36 40 42', 4.5);
      a.l('M56 36L72 44', 5, '#df3228');
      a.e(64, 48, 6.5, 6.5, '#f7ca3e', { lw: 3 });
      a.l('M32 68Q52 68 68 56', 5, '#df3228');
    },
    matna_doivai: a => {
      // Hai nửa mặt nạ tuồng tương phản (son đỏ & chàm đêm) đổi vị trí nhau theo vòng cung tốc biến
      // Vòng cung tốc biến phía trên-phải (vàng sáng) & dưới-trái (lam tím sáng)
      a.l('M48 12Q86 10 86 40', 11);
      a.l('M48 12Q86 10 86 40', 5, '#f7ca3e');
      a.p('M86 46L74 30L94 32Z', '#f7ca3e', { lw: 4 });
      a.l('M52 88Q14 90 14 60', 11);
      a.l('M52 88Q14 90 14 60', 5, '#6ce2ff');
      a.p('M14 54L26 70L6 68Z', '#6ce2ff', { lw: 4 });
      // Nửa mặt nạ tuồng trái màu đỏ son (góc trên-trái)
      a.p('M14 16Q34 10 48 14V64Q28 62 16 46Z', '#d92d26', { lw: 5.5, sh: [
        ['M14 44Q32 48 48 42V66H14Z', '#941818'],
        ['M18 46Q30 56 46 52', '#f7efe0', 4.5],
      ] });
      a.l('M20 24L42 30', 5, '#f7ca3e');
      a.p('M22 34Q32 28 42 36Q32 42 22 34Z', '#fffaf0', { lw: 3.5 });
      a.e(34, 35, 3.5, 3.5, INK, { lw: 0 });
      // Nửa mặt nạ tuồng phải màu chàm đêm (góc dưới-phải)
      a.p('M52 36Q66 32 86 38L84 68Q72 84 52 86Z', '#22244d', { lw: 5.5, sh: [
        ['M68 34H88V86H66Z', '#13142e'],
        ['M54 70Q68 74 80 66', '#b482ff', 4.5],
      ] });
      a.l('M80 46L58 52', 5, '#b482ff');
      a.p('M58 58Q68 50 78 56Q68 64 58 58Z', '#f7ca3e', { lw: 3.5 });
      a.e(66, 57, 3.5, 3.5, INK, { lw: 0 });
      // Tia loé đổi chỗ ở tâm
      a.p(sao(50, 50, 11, .35, 4), '#fff5b8', { lw: 3.5 });
    },
    matna_haman: a => {
      // Màn nhung đêm đen buông kín bị xé toạc giữa trung tâm lộ vết rách tím-vàng & đôi mắt sáng
      a.p('M10 10H90V90L72 80L56 90L42 80L26 90L10 80Z', '#231d33', { lw: 5.5, sh: [['M10 10H90V24H10Z', '#df3228'], ['M26 24V82M74 24V82', '#3b2c54', 5]] });
      a.p('M34 32L58 46L38 60L66 78L46 72L28 58L46 46Z', '#b482ff', { lw: 4.5 });
      a.e(34, 44, 7.5, 6, '#f7ca3e', { lw: 3.5 });
      a.e(66, 44, 7.5, 6, '#f7ca3e', { lw: 3.5 });
      a.l('M26 36L42 40M74 36L58 40', 4.5, '#df3228');
    },
  });
}
