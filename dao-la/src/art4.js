// ===== Hình của 6 thú song hệ mới và 30 biểu tượng kỹ năng của chúng =====
Object.assign(DRAW, {
  // Tàu Leng Keng (0) & Tàu Sắt Bờ Hồ (1)
  taudien(a, s) {
    const R = '#b83c2e', R2 = '#86241b', C = '#f2e5c6', C2 = '#d4c196', Br = '#d9a43c', St = '#495466', El = '#44c2ff';
    // hai thanh ray ngắn và 4 bánh sắt
    a.l('M26 178H174M32 185H168', 5, '#687382');
    for (const x of s ? [48, 78, 122, 152] : [56, 82, 118, 144]) {
      a.e(x, 168, s ? 14 : 12, s ? 14 : 12, St, { sh: [[a.E(x, 168, 6, 6), Br]] });
    }
    // cần tiếp điện chữ V trên nóc + tia điện
    a.t(s ? 'M100 50L70 20L100 8L130 20L100 50' : 'M100 62L78 28M100 62L122 28', 5, St, 3.5);
    a.l(s ? 'M64 12H136' : 'M72 28H128', 5, Br);
    a.p(bolt(102, -4, s ? .95 : .75), El, { lw: 3 });
    // thân toa bo tròn
    const x0 = s ? 26 : 38, x1 = 200 - x0, y0 = s ? 52 : 66, y1 = 158;
    a.p(`M${x0 + 18} ${y0}H${x1 - 18}Q${x1} ${y0} ${x1} ${y0 + 20}V${y1 - 12}Q${x1} ${y1} ${x1 - 14} ${y1}H${x0 + 14}Q${x0} ${y1} ${x0} ${y1 - 12}V${y0 + 20}Q${x0} ${y0} ${x0 + 18} ${y0}Z`, R, {
      sh: [[`M${x0 - 4} ${y0 - 4}H${x1 + 4}V${y0 + 46}H${x0 - 4}Z`, C], [`M${x1 - 26} ${y0 - 4}H${x1 + 8}V${y1 + 6}H${x1 - 26}Z`, R2], [`M${x0} ${y0 + 46}H${x1}`, Br, 6]]
    });
    // mái cong (nhánh 1 có mái hai tầng + biển tuyến cổ)
    a.p(`M${x0 + 6} ${y0 + 4}Q100 ${y0 - (s ? 22 : 14)} ${x1 - 6} ${y0 + 4}Z`, C, { sh: [[`M122 ${y0 - 24}H${x1}V${y0 + 8}H122Z`, C2]] });
    if (s) {
      a.p('M66 36Q100 22 134 36V48H66Z', Br, { lw: 4 });
      a.p('M82 44H118V60H82Z', '#2a3d4c', { lw: 3.5 });
      a.l('M94 52H106M100 47V57', 3, '#ffe78a');
    }
    // kính lái + viền đồng + mắt đèn pha
    a.p(`M${x0 + 14} ${y0 + 14}H${x1 - 14}V${y0 + 44}H${x0 + 14}Z`, '#a9d8ea', { lw: 4, sh: [[`M${x0 + 24} ${y0 + 16}L${x0 + 44} ${y0 + 42}M${x0 + 42} ${y0 + 16}L${x0 + 58} ${y0 + 42}`, '#fff', 4]] });
    a.eye(74, s ? 114 : 118, s ? 14 : 13, { w: '#fff3b8', dx: .1, lid: s ? [-.45, -.1] : null, skin: R });
    a.eye(126, s ? 114 : 118, s ? 14 : 13, { w: '#fff3b8', dx: -.1, lid: s ? [-.1, -.45] : null, skin: R });
    // khe gió miệng cười + chuông đồng dưới mũi
    a.p('M84 134H116Q114 146 100 146Q86 146 84 134Z', '#3b2426', { lw: 3.5 });
    a.l('M92 136V144M100 136V145M108 136V144', 2.5, Br);
    if (!s) { a.blush(56, 126); a.blush(144, 126); }
    a.p('M88 156Q100 152 112 156L116 172Q100 178 84 172Z', Br, { lw: 4 });
    a.e(100, 174, 5, 5, '#7c4c12', { lw: 3 });
  },
  // Phỗng Đất (0) & Phỗng Đất Làng Hồ (1)
  phongdat(a, s) {
    const D = '#c78554', D2 = '#995b34', W = '#f5efe0', R = '#cb3e2e', R2 = '#8f231b', G = '#f0be46';
    // nhánh 1 có áo choàng đỏ vẽ mây xoắn rộng hai bên
    if (s) {
      a.p('M26 176Q14 114 58 92H142Q186 114 174 176Q136 186 100 184Q64 186 26 176Z', R, {
        sh: [['M132 90Q188 120 176 184H128Q152 140 132 90Z', R2], [spiral(46, 140, 12, -1, 1.3), G, 3.5], [spiral(154, 140, 12, 1, 1.3), G, 3.5]]
      });
    }
    // thân quả lê ngồi bệt nặng đáy kiểu lật đật
    a.p(s ? 'M42 178Q32 122 68 96H132Q168 122 158 178Q130 188 100 188Q70 188 42 178Z' : 'M48 178Q38 130 72 104H128Q162 130 152 178Q126 188 100 188Q74 188 48 178Z', D, {
      sh: [['M124 96Q168 130 150 188H120Q142 146 124 96Z', D2], ['M64 120Q100 110 136 120Q142 164 100 172Q58 164 64 120Z', W]]
    });
    // đai bụng đỏ
    a.p('M58 144Q100 158 142 144L144 156Q100 170 56 156Z', R, { lw: 4 });
    // hai tay chắp trước ngực (nhánh 1 dang rộng ôm che)
    if (s) {
      a.m(() => { a.t('M62 114Q26 120 20 144', 18, D, 4.5); a.e(20, 146, 12, 11, D, { lw: 4.5 }); });
    } else {
      a.m(() => a.p('M56 122Q44 142 74 146Q90 148 96 136Q84 126 56 122Z', D, { lw: 4.5 }));
    }
    // tai dài hiền hậu
    a.m(() => a.p('M58 64Q40 66 42 86Q44 100 58 96Z', D, { lw: 4.5 }));
    // đầu tròn đất sét sơn vôi trắng
    a.p('M100 28Q144 28 144 70Q144 112 100 112Q56 112 56 70Q56 28 100 28Z', W, {
      sh: [['M122 24Q154 70 120 116H156V24Z', '#ddd2bc']]
    });
    // chỏm tóc nhỏ đỉnh đầu (nhánh 1 có khăn vấn đỏ)
    if (s) a.p('M58 46Q100 24 142 46Q136 30 100 26Q64 30 58 46Z', R, { lw: 4 });
    a.p('M88 30Q92 10 100 12Q108 10 112 30Z', '#3b2426', { lw: 4 });
    a.e(100, 16, 10, 8, '#3b2426', { lw: 3.5 });
    // mắt híp cười hiền + má hồng + chấm son trán
    a.e(100, 50, 4.5, 4.5, R, { lw: 0 });
    a.l('M72 72Q82 62 92 72M108 72Q118 62 128 72', 5);
    a.l('M88 90Q100 100 112 90', 4.5);
    a.blush(68, 84, 'rgba(218,74,62,.5)', 9); a.blush(132, 84, 'rgba(218,74,62,.5)', 9);
  },
  // Rối Nước (0) & Chú Tễu Thuỷ Đình (1)
  roinuoc(a, s) {
    const Sk = '#e8b682', Sk2 = '#c48a54', R = '#d63a2c', R2 = '#922019', W = '#3caac0', W2 = '#86e2ec', G = '#f2c43a';
    // vòng mặt nước ôm chân đế + cánh sen (nhánh 1)
    a.e(100, 166, 76, 20, W, { sh: [[a.E(100, 169, 58, 12), '#247c96'], ['M36 164Q64 156 96 164Q128 172 164 162', W2, 4]] });
    if (s) {
      a.p(leaf(34, 166, 26, 10, -.4), '#f28ca8', { lw: 3.5 });
      a.p(leaf(164, 168, 26, 10, -2.7), '#f28ca8', { lw: 3.5 });
    }
    // dây rối mảnh
    a.l('M38 118L22 154M162 118L178 154', 2.5, 'rgba(255,240,185,.85)');
    // hai tay rời gắn khớp gỗ vung vẩy
    a.m(() => {
      a.t('M68 112Q40 100 32 122', 14, Sk, 4.5);
      a.e(30, 126, 10, 10, Sk, { lw: 4 });
    });
    // nhánh 1 cầm quạt nan đỏ bên tay phải
    if (s) {
      a.p('M162 122L188 76Q166 56 142 74Z', R, { lw: 4, sh: [['M162 122L166 68M162 122L178 72M162 122L152 72', G, 3]] });
    }
    // thân bầu tròn gỗ sơn mài + khố đỏ
    a.p('M56 164Q48 114 78 102H122Q152 114 144 164Q100 174 56 164Z', Sk, {
      sh: [['M122 100Q154 130 138 170H118Q134 138 122 100Z', Sk2]]
    });
    a.p('M58 144Q100 156 142 144L144 164Q100 174 56 164Z', R, { lw: 4.5, sh: [['M116 144H146V170H116Z', R2]] });
    a.p('M86 148H114L108 174H92Z', R, { lw: 4 });
    // hai chỏm tóc đào (gốc) hoặc mũ cánh chuồn vàng (nhánh 1)
    if (!s) {
      a.m(() => { a.e(58, 42, 16, 16, '#2e2228', { lw: 4.5 }); a.p('M66 52L76 44', null, { lw: 5, k: R }); });
    } else {
      a.p('M64 46Q100 18 136 46V56H64Z', G, { lw: 4.5 });
      a.m(() => a.p('M64 48Q28 32 18 44Q28 58 64 54Z', G, { lw: 4 }));
    }
    // đầu tròn sơn mài bóng + mặt cười lém
    a.e(100, 74, 42, 38, Sk, { sh: [[a.E(122, 74, 24, 38), Sk2], [a.E(86, 52, 10, 5, -.3), 'rgba(255,255,255,.55)']] });
    a.eye(83, 74, 10.5, { c: '#4b2a1e' }); a.eye(117, 74, 10.5, { c: '#4b2a1e' });
    a.p('M84 90Q100 106 116 90Q100 94 84 90Z', R, { lw: 3.5 });
    a.blush(70, 86, 'rgba(226,64,54,.6)', 8.5); a.blush(130, 86, 'rgba(226,64,54,.6)', 8.5);
  },
  // Siêu Thuốc (0) & Siêu Sắc Thuốc Bắc (1)
  sieuthuoc(a, s) {
    const Cl = '#b5633c', Cl2 = '#823f24', Lf = '#5aa846', Lf2 = '#39752e', St = '#d8f2d0', P = '#a65ec8';
    // nhánh 1 có bếp than hồng bên dưới
    if (s) {
      a.p('M48 148H152L142 184H58Z', '#7a523c', { sh: [['M118 146H156V186H118Z', '#523426']] });
      a.p('M76 184V164Q100 152 124 164V184Z', '#3b1818');
      a.p(flame(100, 184, 24, 16), '#f5922b', { lw: 0 });
    }
    // làn hơi thảo mộc xanh-tím
    a.l('M94 34Q84 18 96 6M108 32Q118 18 108 6', 6, s ? '#f7d88a' : P);
    a.l('M94 34Q84 18 96 6M108 32Q118 18 108 6', 3, St);
    // tay cầm ngang bên phải & vòi rót vểnh bên trái
    a.t('M146 106Q176 96 176 120Q176 140 144 134', 11, Cl2, 4.5);
    a.p('M56 102Q32 96 22 72L36 66Q48 84 64 88Z', Cl, { lw: 4.5 });
    // cụm lá thuốc ló dưới nắp
    a.p(leaf(72, 60, 34, 12, -2.5), Lf, { lw: 4 });
    a.p(leaf(126, 60, 34, 12, -.6), Lf2, { lw: 4 });
    // thân bầu tròn ấm siêu đất nung
    const cy = s ? 112 : 122;
    a.e(100, cy, 56, 48, Cl, { sh: [[a.E(130, cy, 34, 48), Cl2], [a.E(78, cy - 18, 12, 6, -.5), 'rgba(255,232,200,.45)']] });
    // nhánh 1 buộc dây lạt + thang thuốc giấy đỏ quanh cổ
    if (s) {
      a.l('M58 80Q100 92 142 80', 7, '#ecd094');
      a.p('M118 82H144V112H118Z', '#d63e2e', { lw: 3.5, sh: [['M124 92H138M124 102H138', '#ffe49c', 3]] });
    }
    // nắp đất nhỏ có núm
    a.p(`M66 ${cy - 44}Q100 ${cy - 62} 134 ${cy - 44}Z`, Cl2, { lw: 4.5 });
    a.e(100, cy - 56, 10, 7, Cl, { lw: 4 });
    // mắt lim dim hiền lành + miệng cười trên bụng ấm
    a.l(`M74 ${cy - 4}Q84 ${cy + 6} 94 ${cy - 4}M106 ${cy - 4}Q116 ${cy + 6} 126 ${cy - 4}`, 4.5);
    a.l(`M92 ${cy + 14}Q100 ${cy + 22} 108 ${cy + 14}`, 4);
    a.blush(68, cy + 10); a.blush(132, cy + 10);
  },
  // Thùng Kem Dạo (0) & Thùng Kem Mút Chiều (1)
  kemdao(a, s) {
    const W = '#f4fbff', W2 = '#cde6f2', B = '#56bce2', R = '#e24438', G = '#68c456', P = '#ff7d96';
    // hai bánh xe đạp mini dưới đáy
    a.m(() => {
      a.e(62, 168, 18, 18, '#3d4652', { lw: 4.5 });
      a.e(62, 168, 10, 10, '#d8e4ec', { lw: 3 });
      a.l('M62 158V178M52 168H72', 2.5, '#687686');
    });
    // hơi lạnh trắng quanh nắp
    a.p('M34 56Q24 44 40 38Q46 22 64 30Q100 18 136 30Q154 22 160 38Q176 44 166 56Z', 'rgba(218,246,255,.78)', { lw: 0 });
    // nhánh 1 hé lộ 3 que kem cốm, dâu, đậu xanh trên nắp
    if (s) {
      for (const [kx, kc, rot] of [[72, G, -.22], [100, P, 0], [128, '#f5d25c', .22]]) {
        a.g.save(); a.g.translate(kx, 42); a.g.rotate(rot);
        a.p('M-10 -24H10Q12 -24 12 -12V12H-12V-12Q-12 -24 -10 -24Z', kc, { lw: 4 });
        a.p('M-3 12H3V24H-3Z', '#d9a45c', { lw: 3 });
        a.g.restore();
      }
    }
    // thân thùng xốp trắng bọc băng dính xanh
    const x0 = s ? 38 : 44, x1 = 200 - x0, y0 = 62, y1 = 156;
    a.p(`M${x0 + 12} ${y0}H${x1 - 12}Q${x1} ${y0} ${x1} ${y0 + 12}V${y1 - 12}Q${x1} ${y1} ${x1 - 12} ${y1}H${x0 + 12}Q${x0} ${y1} ${x0} ${y1 - 12}V${y0 + 12}Q${x0} ${y0} ${x0 + 12} ${y0}Z`, W, {
      sh: [[`M${x1 - 24} ${y0}H${x1 + 6}V${y1 + 6}H${x1 - 24}Z`, W2], [`M${x0} ${y0 + 18}H${x1}`, B, s ? 10 : 7], [`M${x0} ${y1 - 16}H${x1}`, B, 7]]
    });
    // nắp thùng bật nhẹ
    a.p(`M${x0 - 4} ${y0 - 8}H${x1 + 4}L${x1} ${y0 + 8}H${x0}Z`, W, { lw: 4.5, sh: [[`M${x1 - 24} ${y0 - 10}H${x1 + 8}V${y0 + 12}H${x1 - 24}Z`, W2]] });
    // kèn cao su bóp tay màu đỏ bên hông (nhánh 1 to hơn gắn phía trước)
    if (!s) {
      a.p('M156 106L180 94L184 114L156 112Z', '#d8a63c', { lw: 4 });
      a.e(184, 102, 12, 11, R, { lw: 4 });
    } else {
      a.p('M152 104L178 90L184 116L152 114Z', '#e8b63a', { lw: 4.5 });
      a.e(186, 102, 14, 13, R, { lw: 4.5 });
    }
    // mặt vẽ bút lông xanh + má ửng tuyết
    a.eye(80, 106, 11, { c: '#2a7da8' }); a.eye(120, 106, 11, { c: '#2a7da8' });
    a.l('M90 124Q100 132 110 124', 4, '#2a7da8');
    a.blush(64, 120, 'rgba(110,206,240,.65)', 9); a.blush(136, 120, 'rgba(110,206,240,.65)', 9);
  },
  // Mặt Nạ Giấy Bồi (0) & Mặt Nạ Ông Địa (1)
  matna(a, s) {
    const W = '#f7efe0', W2 = '#dfd0b4', R = '#d93e2e', G = '#2c8c64', Y = '#f5c63a';
    // hai dải dây vải đỏ bay nhẹ hai bên
    a.m(() => a.t('M46 98Q18 106 14 134Q12 152 24 162', 8, R, 3.5));
    // nhánh 1 có quạt giấy nhỏ lơ lửng bên phải
    if (s) {
      a.p('M154 148L192 112Q188 156 154 176Z', '#f7e6a8', { lw: 4, sh: [['M154 148L182 126M154 148L178 144M154 148L168 160', R, 3]] });
    }
    // khối mặt nạ giấy bồi tròn bầu (nhánh 1 phúng phính rộng ngang)
    a.e(100, 98, s ? 64 : 56, s ? 58 : 60, W, {
      sh: [[a.E(136, 98, 36, 62), W2]]
    });
    // nhánh 1 đội khăn vấn xanh gọn gàng
    if (s) {
      a.p('M40 72Q100 28 160 72Q156 44 100 34Q44 44 40 72Z', G, { lw: 4.5, sh: [['M56 54Q100 40 144 54', Y, 4]] });
    } else {
      a.p('M76 42Q100 24 124 42Q114 54 100 50Q86 54 76 42Z', R, { lw: 4 });
    }
    // lông mày nét bút lông mộc mạc
    a.l('M64 76Q78 66 90 76M110 76Q122 66 136 76', 5.5);
    // mắt cong vui vẻ
    a.eye(78, 92, 10.5, { w: '#fff', dx: .1, lid: s ? [-.2, .1] : null, skin: W });
    a.eye(122, 92, 10.5, { w: '#fff', dx: -.1, lid: s ? [.1, -.2] : null, skin: W });
    // đôi má tròn đỏ chót
    a.e(62, 112, 12, 11, R, { lw: 3 }); a.e(138, 112, 12, 11, R, { lw: 3 });
    // miệng cười ngoác rộng
    if (s) {
      a.p('M72 118Q100 148 128 118Q100 126 72 118Z', R, { lw: 4 });
      a.p('M82 122H118L114 130H86Z', '#fff', { lw: 2.5 });
    } else {
      a.p('M80 118Q100 138 120 118Q100 124 80 118Z', R, { lw: 3.5 });
    }
  },
});

Object.assign(DRAWB, {
  // Nhánh 2: Tàu Đêm Sáng Đèn
  taudien(a) {
    const B = '#2a3f66', B2 = '#192742', Y = '#ffd446', El = '#38d8ff', R = '#c63b2e';
    a.l('M16 178H184M24 185H176', 5, El);
    for (const x of [52, 86, 124, 154]) a.e(x, 168, 12, 12, '#3a4558', { sh: [[a.E(x, 168, 5, 5), El]] });
    // cần điện nghiêng lướt + tia sét xanh
    a.t('M108 54L82 22L126 12', 5, '#46546a', 3.5);
    a.p(bolt(136, 4, 1.15), El, { lw: 3.5 });
    a.p(bolt(52, 18, .85), Y, { lw: 3 });
    // thân toa nghiêng về trước tăng tốc
    a.p('M26 154L46 60Q52 48 68 48H154Q168 48 166 64L154 154Z', B, {
      sh: [['M132 46H172V160H122Z', B2], ['M34 116H160', El, 6], ['M38 128H158', R, 5]]
    });
    // kính lái góc cạnh + hai đèn pha vàng rực lớn
    a.p('M54 62H144L138 94H46Z', '#1b2838', { lw: 4, sh: [['M64 66L78 90M88 66L100 90', El, 4]] });
    a.e(66, 118, 17, 17, 'rgba(255,212,70,.42)', { lw: 0 });
    a.e(122, 118, 17, 17, 'rgba(255,212,70,.42)', { lw: 0 });
    a.eye(66, 118, 13, { w: Y, dx: -.15, lid: [-.4, -.1], skin: B });
    a.eye(122, 118, 13, { w: Y, dx: -.15, lid: [-.4, -.1], skin: B });
    a.l('M78 142H116', 4.5, Y);
    a.p('M152 96L190 88L172 104L194 106L156 118Z', El, { lw: 3 });
  },
  // Nhánh 2: Phỗng Sành Đứng Thế
  phongdat(a) {
    const S = '#7a452d', S2 = '#4f291a', G = '#e8aa46', R = '#cb3e2e', W = '#f2dec0';
    // hai chân xuống tấn trung bình vững chãi
    a.m(() => a.p('M44 184L52 142H82L76 184Z', S2, { lw: 4.5 }));
    // thân đất sành đanh bóng có vết nung lấm tấm
    a.p('M50 150Q44 96 74 88H126Q156 96 150 150Q124 162 100 162Q76 162 50 150Z', S, {
      sh: [['M120 86Q160 120 144 164H116Z', S2], ['M66 132H134V146H66Z', R]]
    });
    for (const [x, y] of [[68, 108], [130, 116], [84, 152], [116, 102]]) a.e(x, y, 4, 3, G, { lw: 0 });
    // hai nắm đấm đất to khoanh thế võ
    a.m(() => {
      a.t('M62 104Q30 108 32 130', 18, S, 4.5);
      a.e(42, 134, 18, 16, S, { lw: 4.5, sh: [[a.E(48, 136, 10, 12), S2]] });
    });
    // đầu sành bóng + băng trán đỏ + mắt sắc
    a.e(100, 62, 38, 36, S, { sh: [[a.E(122, 62, 22, 36), S2], [a.E(86, 44, 10, 4, -.3), 'rgba(255,232,190,.42)']] });
    a.p('M62 46Q100 36 138 46V56Q100 46 62 56Z', R, { lw: 4 });
    a.t('M138 50Q162 42 174 56', 8, R, 3.5);
    a.eye(84, 66, 10.5, { w: W, dx: .12, lid: [-.55, -.1], skin: S });
    a.eye(116, 66, 10.5, { w: W, dx: -.12, lid: [-.1, -.55], skin: S });
    a.l('M88 84Q100 78 112 84', 4.5);
  },
  // Nhánh 2: Rối Rồng Phun Nước
  roinuoc(a) {
    const R = '#c63024', R2 = '#861a14', G = '#f5c638', W = '#2e9ec0', W2 = '#9ef0fc';
    // sóng nước cuộn bên dưới
    a.p('M14 166Q42 148 70 162Q100 146 130 162Q158 148 186 166Q176 188 100 188Q24 188 14 166Z', W, {
      sh: [['M26 172Q64 160 100 172Q136 160 174 172', W2, 4.5]]
    });
    // thân rồng gỗ uốn chữ S sơn son thếp vàng
    a.t('M152 158Q178 130 144 108Q108 86 132 62Q150 44 126 38', 22, R, 5);
    a.t('M152 158Q178 130 144 108Q108 86 132 62', 8, G, 0);
    // cổ và đầu rồng lớn quay về phía trước
    a.t('M76 158Q60 120 82 86', 26, R, 5);
    a.p('M44 46Q82 32 118 52Q132 76 112 100Q76 112 42 96Q28 74 44 46Z', R, {
      sh: [['M92 40Q134 66 106 106H132V40Z', R2]]
    });
    // bờm vàng dựng & râu dài vắt ngược
    for (const [x, y, an] of [[96, 36, -.7], [114, 46, -.3], [124, 64, .1]]) a.p(leaf(x, y, 30, 10, an), G, { lw: 4 });
    a.t('M48 86Q22 68 10 86M54 94Q26 108 16 126', 4.5, G, 3);
    // mắt rồng sáng + tia nước phun
    a.eye(78, 68, 12, { w: '#fff5b8', dx: -.15, lid: [-.5, -.1], skin: R });
    a.p('M42 84Q18 82 6 96Q20 106 44 96Z', W2, { lw: 3.5 });
  },
  // Nhánh 2: Siêu Bã Đắng
  sieuthuoc(a) {
    const D = '#4b3644', D2 = '#2c1e2a', P = '#a654d8', G = '#58c26e', L = '#e6c2ff';
    // làn khói tím-xanh cuồn cuộn bay ra quanh nắp kênh và vòi
    a.p('M30 80Q14 54 44 46Q52 16 88 26Q114 8 136 30Q166 28 162 56Q144 74 104 68Q66 78 30 80Z', 'rgba(166,84,216,.78)', {
      lw: 4, sh: [[spiral(82, 46, 15, 1, 1.4), L, 4], [spiral(124, 44, 12, -1, 1.3), G, 3.5]]
    });
    // tay cầm + vòi dài
    a.t('M146 116Q178 108 176 132Q174 152 142 146', 11, D2, 4.5);
    a.p('M54 114Q26 104 16 80L32 74Q46 94 64 100Z', D, { lw: 4.5 });
    a.e(18, 92, 6, 8, G, { lw: 3 });
    // thân siêu sẫm màu ám khói hơi gù thấp
    a.e(100, 134, 60, 44, D, { sh: [[a.E(132, 134, 34, 44), D2], ['M60 156Q100 172 142 156', P, 5]] });
    // nắp đất kênh nghiêng
    a.g.save(); a.g.translate(104, 84); a.g.rotate(.24);
    a.p('M-34 6Q0 -16 34 6Z', D2, { lw: 4.5 }); a.e(0, -10, 9, 6, P, { lw: 3.5 });
    a.g.restore();
    // mắt sáng xanh độc sắc sảo
    a.eye(80, 130, 11.5, { w: G, dx: .1, lid: [-.5, -.1], skin: D });
    a.eye(120, 130, 11.5, { w: G, dx: -.1, lid: [-.1, -.5], skin: D });
    a.l('M88 150Q100 144 112 150', 4, L);
  },
  // Nhánh 2: Xe Kem Ống Đá Muối
  kemdao(a) {
    const St = '#9ab8cc', St2 = '#6a8aa0', Ic = '#82e4ff', W = '#f2fbff', R = '#e24438';
    // khung ba bánh thấp
    a.l('M38 164H162', 7, '#465464');
    for (const x of [50, 100, 150]) a.e(x, 170, 15, 15, '#3b4554', { sh: [[a.E(x, 170, 7, 7), '#d8ebf5']] });
    // nhiều ống kem inox nhô trên miệng thùng phủ băng muối
    for (const x of [68, 88, 108, 128]) {
      a.p(`M${x - 7} 66V30H${x + 7}V66Z`, '#d8ecf6', { lw: 4 });
      a.e(x, 28, 7, 5, Ic, { lw: 3.5 });
    }
    // lớp đá muối phủ trắng miệng thùng
    a.p('M42 66Q60 52 80 62Q100 50 120 62Q140 52 158 66L154 84Q132 76 118 88Q100 76 82 88Q68 76 46 84Z', W, { lw: 4 });
    // thân thùng trụ tròn bọc tôn thiếc lạnh
    a.p('M48 74H152L146 160Q100 172 54 160Z', St, {
      sh: [['M120 72H158V170H116Z', St2], ['M62 88V154', '#e4f6ff', 6], ['M48 124Q100 134 152 124', Ic, 5]]
    });
    // mắt băng sắc + còi kèn đỏ bên sườn
    a.eye(82, 110, 11.5, { w: Ic, dx: .1, lid: [-.5, -.1], skin: St });
    a.eye(118, 110, 11.5, { w: Ic, dx: -.1, lid: [-.1, -.5], skin: St });
    a.l('M90 132Q100 138 110 132', 4);
    a.e(164, 112, 11, 10, R, { lw: 4 });
  },
  // Nhánh 2: Mặt Nạ Tuồng Đêm
  matna(a) {
    const D = '#231d33', W = '#f5f0e2', R = '#df3228', G = '#f7ca3e', Pu = '#b482ff';
    // hai cọng lông trĩ cong vút vươn cao từ chỏm mũ tuồng
    a.m(() => {
      a.t('M84 36Q50 -4 14 26', 6, G, 3.5);
      a.e(16, 26, 9, 5, R, { rot: -.6, lw: 3 });
    });
    // mũ tuồng đỉnh đầu
    a.p('M66 48L78 22L100 12L122 22L134 48Z', G, { lw: 4.5, sh: [['M100 12L122 22L134 48H100Z', '#c9941e']] });
    a.e(100, 32, 9, 9, R, { lw: 3.5 });
    // dáng mặt nạ dài góc cạnh chia rõ mảng trắng-đen tuồng cổ
    a.p('M52 54Q100 38 148 54L154 106Q144 158 100 176Q56 158 46 106Z', W, {
      sh: [['M100 40H162V180H100Z', D], ['M50 112Q78 134 100 112Q122 134 150 112L144 138Q100 166 56 138Z', R]]
    });
    // lông mày xếch sắc + mắt trợn sáng tím/vàng
    a.l('M58 72L92 84M142 72L108 84', 6, G);
    a.eye(76, 96, 12.5, { w: '#fff5b8', dx: .1, lid: [-.55, 0], skin: W });
    a.eye(124, 96, 12.5, { w: Pu, dx: -.1, lid: [0, -.55], skin: D });
    a.p('M82 136Q100 124 118 136Q100 150 82 136Z', D, { lw: 4 });
    a.m(() => a.p('M88 136L92 145L96 136Z', '#fff', { lw: 2 }));
  },
});

Object.assign(MOTIF, {
  // Tàu Điện (5)
  taudien_chuong: a => { a.p('M50 14Q78 18 82 68H18Q22 18 50 14Z', '#e8b63a', { sh: [['M56 12H86V72H56Z', '#b57e18']] }); a.e(50, 74, 10, 10, '#8a5214', {}); a.l('M10 30Q4 46 12 62M90 30Q96 46 88 62', 6, '#ffe48a'); },
  taudien_xetdien: a => { a.l('M8 24H92M8 76H92', 7, '#495466'); a.p(bolt(42, 16, 1.5), '#44c2ff', { lw: 5 }); a.p(bolt(72, 26, 1.3), '#ffd446', { lw: 4.5 }); },
  taudien_lenben: a => { a.p('M14 26H86V78H14Z', '#b83c2e', { sh: [['M14 26H86V48H14Z', '#f2e5c6']] }); a.p('M34 32H66V74H34Z', '#a9d8ea', { lw: 4.5 }); a.p('M48 40L72 56L48 72V62H24V50H48Z', '#ffd446', { lw: 4 }); },
  taudien_chayngang: a => { a.l('M4 82H96', 7, '#687382'); a.p('M22 26H86Q94 26 94 38V68H22Z', '#b83c2e', { sh: [['M22 26H94V46H22Z', '#f2e5c6']] }); a.e(38, 72, 10, 10, '#3d4652', {}); a.e(76, 72, 10, 10, '#3d4652', {}); a.l('M2 38H18M6 54H18', 6, '#ffd446'); },
  taudien_luongdien: a => {
    // Cột điện tàu điện & dây cao thế đứt phựt nổ toé chùm hồ quang điện lam-vàng tứ phía
    // Cột thép nghiêng và thanh xà đỡ sứ cách điện bên trái
    a.t('M14 94L32 16', 9, '#32425c', 5);
    a.t('M12 34L54 24', 7, '#495a74', 4.5);
    a.e(48, 25, 5.5, 5.5, '#e8f4fa', { lw: 3.5 });
    // Dây điện đứt gãy bật ngược hai đầu
    a.t('M4 20Q28 18 46 38', 4.5, '#253248', 3.5);
    a.t('M58 50Q76 62 94 52', 4.5, '#253248', 3.5);
    // Hồ quang sét lớn màu lam điện phóng lên trên-phải & xuống dưới-phải
    a.p('M48 44L68 18H58L82 4L68 30H78L52 50Z', '#38d8ff', { lw: 4.5, sh: [['M54 42L72 16L66 28Z', '#eefcff']] });
    a.p('M52 50L78 58L66 68L92 90L62 72L70 64L46 56Z', '#38d8ff', { lw: 4.5, sh: [['M56 54L82 80L66 68Z', '#eefcff']] });
    // Hồ quang sét lớn màu vàng rực phóng lên trái-trên & xuống dưới-giữa
    a.p('M46 46L26 58L38 64L28 94L52 64L40 58L52 48Z', '#ffd446', { lw: 4.5, sh: [['M46 52L34 82L48 62Z', '#fff9d6']] });
    a.p('M52 46L76 34L72 44L96 36L72 52L76 44L52 50Z', '#ffd446', { lw: 4 });
    // Tâm chập điện loé sáng chói
    a.p('M50 32L55 43L66 48L55 53L50 64L45 53L34 48L45 43Z', '#fff9d6', { lw: 4 });
  },
  // Phỗng Đất (5)
  phongdat_vovai: a => { a.p('M20 74Q14 42 36 22Q54 12 68 26Q86 42 74 74Q50 86 20 74Z', '#c78554', { sh: [['M56 18H82V84H52Z', '#995b34']] }); a.l('M10 18L22 28M84 18L74 30M50 4V16', 6, '#f0be46'); },
  phongdat_dungtan: a => { a.p('M50 10L86 26V58Q82 82 50 94Q18 82 14 58V26Z', '#c78554', { sh: [['M50 8H92V96H50Z', '#995b34']] }); a.p('M34 50H66V68H34Z', '#cb3e2e', { lw: 4 }); },
  phongdat_daptay: a => { a.e(50, 62, 34, 24, '#c78554', { sh: [[a.E(66, 62, 18, 24), '#995b34']] }); a.p('M44 12H56V26H70V38H56V52H44V38H30V26H44Z', '#78c858', { lw: 4.5 }); },
  phongdat_tuongdat: a => { a.p('M10 30H90V88H10Z', '#c78554', { sh: [['M10 50H90M10 70H90M38 30V50M66 50V70M42 70V88', '#8a4f2c', 4.5]] }); a.p('M10 30L24 14H40L50 28L60 14H76L90 30Z', '#e8b648', { lw: 4.5 }); },
  phongdat_quyenphap: a => {
    // Nắm đấm đất nung khổng lồ giáng thẳng từ trên xuống, rõ khớp ngón/ngón cái & vết nứt sáng rực bên dưới
    // Mặt đất nứt toác và khe chấn động vàng-cam bên dưới
    a.p('M4 86L22 72L38 82L50 70L62 82L78 72L96 86V95H4Z', '#78482e', { lw: 5, sh: [['M52 68H98V96H52Z', '#4d2b1a']] });
    a.l('M50 70L20 92M50 70L80 92M50 70V94', 10);
    a.l('M50 70L20 92M50 70L80 92M50 70V94', 4.5, '#f5932b');
    a.l('M50 70L34 84M50 70L66 84', 2.2, '#fff5b8');
    // Vệt gió giáng mạnh hai bên nắm đấm
    a.l('M10 14V44M90 14V44', 6);
    // Cổ tay đất nung & băng vải đỏ võ thuật ở đỉnh
    a.p('M34 4H66V24H34Z', '#8a4c30', { lw: 5.5, sh: [['M52 2H68V26H52Z', '#5a2d1b']] });
    a.p('M30 14H70V26H30Z', '#cb3e2e', { lw: 4.5, sh: [['M32 20H68', '#f5c638', 3.5]] });
    // Khối nắm đấm đất nung lớn với 4 đốt ngón gập rõ ràng hướng xuống
    a.p('M20 34Q20 22 36 22H68Q84 22 84 38V56Q84 66 74 66H28Q20 66 20 56Z', '#a85a38', { lw: 6, sh: [
      ['M58 20H88V70H54Q66 44 58 20Z', '#6a341f'],
      ['M28 34Q48 28 68 34', '#d88c5c', 4.5],
    ] });
    // Bốn đốt ngón tay cuộn tròn rõ từng đốt dưới mặt đấm
    for (const [x, c] of [[28, '#a85a38'], [43, '#a85a38'], [58, '#8a462a'], [73, '#723720']]) {
      a.e(x, 57, 8.5, 11, c, { lw: 5 });
    }
    // Ngón cái gập ngang khóa chặt phía trước nắm đấm
    a.p('M16 40Q16 30 30 30H50Q58 30 58 40Q58 48 48 48H28Q16 48 16 40Z', '#c4724a', { lw: 5, sh: [['M42 28H60V50H40Z', '#8a462a']] });
    // Tia nứt sức mạnh loé trên mu nắm đấm
    a.l('M60 32L68 40L64 48', 3.8, '#f5c638');
  },
  // Rối Nước (5)
  roinuoc_quatnuoc: a => { a.p('M14 78L50 18Q86 30 88 74Z', '#d63a2c', { sh: [['M14 78L56 32M14 78L72 48M14 78L80 64', '#f2c43a', 3.5]] }); a.p('M6 86Q30 74 54 84Q76 74 96 86V94H6Z', '#3caac0', { lw: 4 }); },
  roinuoc_giatday: a => { a.l('M10 18Q50 56 90 18M10 52Q50 86 90 52', 8); a.l('M10 18Q50 56 90 18M10 52Q50 86 90 52', 3.5, '#f7d872'); a.e(50, 52, 16, 16, '#8f4ec8', { lw: 4.5 }); },
  roinuoc_teucuoi: a => { a.e(50, 52, 34, 32, '#e8b682', { sh: [[a.E(68, 52, 18, 32), '#c48a54']] }); a.l('M34 44Q40 36 46 44M54 44Q60 36 66 44', 4.5); a.p('M34 58Q50 76 66 58Z', '#d63a2c', { lw: 4 }); },
  roinuoc_haoman: a => { a.p('M10 12H90V66L76 58L62 66L50 58L38 66L24 58L10 66Z', '#d63a2c', { sh: [['M24 12V58M50 12V58M76 12V58', '#f2c43a', 4]] }); a.p('M10 74H90V90H10Z', '#3caac0', { lw: 4.5 }); },
  roinuoc_rongphun: a => {
    // Đầu rồng rối nước sơn son thếp vàng (mõm, sừng, râu rõ nét) trồi khỏi sóng ao phun tia nước lam sáng rực
    // Sóng ao cuộn bên dưới
    a.p('M4 76Q24 64 46 74Q70 64 96 76V94H4Z', '#2a8fb4', { lw: 5, sh: [['M4 84Q50 92 96 82V96H4Z', '#1b6484'], ['M12 76Q32 70 50 76Q70 70 88 76', '#a8f2fc', 4]] });
    // Tia nước mạnh màu lam sáng bắn vút từ miệng rồng sang phải
    a.p('M46 46Q70 36 94 28Q88 46 96 62Q72 64 46 54Z', '#2ec2e6', { lw: 5, sh: [
      ['M50 48Q72 42 90 42Q84 52 90 56Q70 56 50 52Z', '#a8f4ff'],
      ['M56 49H84', '#ffffff', 3.5],
    ] });
    a.e(90, 18, 5, 5, '#9ef4ff', { lw: 3.5 });
    a.e(88, 70, 5, 5, '#9ef4ff', { lw: 3.5 });
    // Cổ rồng sơn son trồi lên từ mặt nước
    a.p('M10 78Q8 52 24 44L40 54Q28 66 32 78Z', '#b82820', { lw: 5, sh: [['M22 46H42V80H22Z', '#7a1612']] });
    // Sừng & bờm thếp vàng vươn ngược trên đỉnh đầu rồng
    a.p('M26 26L8 10L22 36L6 34L24 46Z', '#f5c638', { lw: 4.5, sh: [['M8 10L26 26L22 36Z', '#d49418']] });
    // Đầu rồng gỗ sơn son: hàm trên, mõm hếch & hàm dưới há rộng phun nước
    a.p('M18 32Q32 18 48 26Q56 30 60 36Q56 46 44 46H26Z', '#d43426', { lw: 5.5, sh: [['M42 22H62V48H40Z', '#941c16']] });
    a.p('M28 50H54Q52 62 36 62Q26 62 24 52Z', '#b82820', { lw: 5 });
    // Răng nanh trắng
    a.p('M46 44L50 52L54 44Z', '#fffaf0', { lw: 2.5 });
    // Mắt rồng vàng sáng & râu rồng thếp vàng uốn cong
    a.e(35, 34, 6.5, 6.5, '#fff3a8', { lw: 3.5 });
    a.e(36, 34, 2.5, 3, INK, { lw: 0 });
    a.t('M48 34Q58 18 72 20', 4, '#f5c638', 3);
    a.t('M42 58Q54 70 68 64', 4, '#f5c638', 3);
  },
  // Siêu Thuốc (5)
  sieuthuoc_rotnuoc: a => { a.p('M10 44Q12 84 42 84H66Q88 84 88 44Z', '#d9c4a0', { sh: [['M58 42H92V88H54Z', '#a88d68']] }); a.e(50, 44, 38, 12, '#623878', { lw: 4.5 }); a.p('M50 8C58 18 62 24 62 30A12 10 0 0 1 38 30C38 24 42 18 50 8Z', '#a654d8', { lw: 4 }); },
  sieuthuoc_hamthuoc: a => { a.p(flame(50, 88, 34, 24), '#f2832b', { lw: 4.5 }); a.e(50, 48, 30, 22, '#b5633c', { sh: [[a.E(66, 48, 16, 22), '#823f24']] }); a.p(leaf(50, 26, 26, 9, -2.2), '#5aa846', { lw: 4 }); },
  sieuthuoc_xonghoi: a => { a.p('M14 68Q6 46 28 40Q34 16 58 24Q84 14 88 42Q98 64 74 72Q50 84 14 68Z', '#86d67a', { sh: [[spiral(40, 48, 13, 1, 1.3), '#eefcd6', 4], [spiral(68, 48, 11, -1, 1.3), '#eefcd6', 4]] }); a.l('M34 88V76M50 92V78M66 88V76', 5, '#5aa846'); },
  sieuthuoc_sacba: a => {
    // 3 bát thuốc nhỏ viền tối chụm sắc cô đặc thành 1 giọt linh dược vàng-xanh rực rỡ viền đậm rõ nét trên nền vàng
    // 3 dòng sắc thuốc hội tụ đi xuống (có viền mực đậm rõ)
    a.t('M20 34Q30 48 46 52', 4.5, '#42b852', 3.5);
    a.t('M80 34Q70 48 54 52', 4.5, '#42b852', 3.5);
    a.t('M50 28V48', 4.5, '#f2c43a', 3.5);
    // Ba bát thuốc nhỏ (trái, giữa, phải) thân đất nung sẫm + nước thuốc xanh đậm
    for (const [bx, by, rot] of [[20, 22, .26], [80, 22, -.26], [50, 15, 0]]) {
      a.g.save(); a.g.translate(bx, by); a.g.rotate(rot);
      a.p('M-16 0H16Q14 16 0 16Q-14 16 -16 0Z', '#a85232', { lw: 4.5, sh: [['M2 -2H18V18H2Z', '#6e2e1a']] });
      a.e(0, 0, 16, 5.5, '#3aa644', { lw: 4 });
      a.g.restore();
    }
    // Một giọt linh dược vàng-xanh rực rỡ viền mực dày nổi bật phía dưới
    a.p('M50 44C64 60 72 68 72 78A22 18 0 0 1 28 78C28 68 36 60 50 44Z', '#2c9646', { lw: 6, sh: [
      ['M54 44H76V98H48Q64 74 54 44Z', '#1b6434'],
      ['M50 56C59 66 64 72 64 78A14 11 0 0 1 36 78C36 72 41 66 50 56Z', '#a8e23c'],
      ['M50 66C55 72 57 76 57 79A7 6 0 0 1 43 79C43 76 45 72 50 66Z', '#fff4a0'],
      ['M37 74Q38 82 44 85', '#ffffff', 4],
    ] });
    // Hai tia sáng nhỏ viền mực đậm tôn giọt linh dược
    a.p('M18 62L21 70L29 73L21 76L18 84L15 76L7 73L15 70Z', '#3aa644', { lw: 3.5 });
    a.p('M82 62L85 70L93 73L85 76L82 84L79 76L71 73L79 70Z', '#3aa644', { lw: 3.5 });
  },
  sieuthuoc_doba: a => {
    // Siêu thuốc đất nung có vòi & quai nghiêng đổ dòng bã thuốc tím sẫm + bong bóng độc xanh-tím
    // Vũng bã thuốc tím đậm đặc & dòng rót chảy xuống đáy
    a.p('M8 76Q22 66 42 70Q64 66 86 76Q92 92 48 94Q6 92 8 76Z', '#4d2268', { lw: 5.5, sh: [
      ['M50 64H94V96H48Z', '#2d1240'],
      ['M20 78Q36 84 54 78M60 84Q72 82 80 86', '#9b4ad4', 4.5],
      ['M26 84L38 80M52 86L64 82', '#4cb858', 4],
    ] });
    // Dòng bã đặc đổ từ đầu vòi siêu xuống vũng
    a.p('M28 46Q18 58 20 78H38Q36 62 36 48Z', '#622c84', { lw: 5, sh: [['M25 52V74', '#a654d8', 4]] });
    // Thân siêu thuốc nghiêng xuống trái có quai cầm, vòi rót & nắp rõ ràng
    a.g.save(); a.g.translate(60, 34); a.g.rotate(-.58);
    // Quai cầm cong bên phải
    a.t('M20 -4Q36 -2 34 14Q32 24 16 20', 6.5, '#6e311f', 4.5);
    // Vòi rót vươn dài sang trái
    a.p('M-20 4L-40 -6L-36 10L-18 16Z', '#a85636', { lw: 5, sh: [['M-40 4L-18 16H-40Z', '#6e311f']] });
    // Bầu siêu đất nung
    a.e(0, 6, 25, 21, '#b55e3c', { lw: 5.5, sh: [[a.E(12, 10, 17, 19), '#6e311f'], [a.E(-9, -2, 6, 3.5, -.4), '#eab08a']] });
    // Nắp ấm & núm nắp
    a.p('M-16 -12Q0 -22 16 -12Z', '#6e311f', { lw: 4.5 });
    a.e(0, -18, 5.5, 4, '#b55e3c', { lw: 3.5 });
    a.g.restore();
    // Bong bóng độc xanh-tím nổi bồng bềnh từ vũng bã đắng
    a.e(14, 58, 7.5, 7.5, '#58c866', { lw: 4 });
    a.e(50, 64, 9, 9, '#a654d8', { lw: 4, sh: [[a.E(47, 61, 3, 3), '#f0d4ff']] });
    a.e(72, 62, 7, 7, '#58c866', { lw: 4 });
    a.e(84, 72, 5.5, 5.5, '#b86ee8', { lw: 3.5 });
  },
  // Thùng Kem Dạo (5)
  kemdao_bopken: a => { a.p('M12 42L62 24V76L12 58Z', '#e8b63a', { sh: [['M12 52L62 56V78L12 60Z', '#b57e18']] }); a.e(76, 50, 18, 16, '#e24438', { lw: 4.5 }); a.l('M6 24L2 14M6 76L2 86', 6, '#64c6e8'); },
  kemdao_phahoi: a => { a.p('M14 54H86V88H14Z', '#eef6fa', { sh: [['M14 66H86', '#56bce2', 6]] }); a.l('M50 10V42M30 18L70 36M70 18L30 36', 9); a.l('M50 10V42M30 18L70 36M70 18L30 36', 4, '#82e4ff'); },
  kemdao_giolanh: a => { for (const [w, c] of [[12, INK], [5.5, '#82e4ff']]) a.l('M8 32H62Q82 32 78 18M6 54H72Q92 54 88 70M14 76H54Q68 76 66 88', w, c); },
  kemdao_dongthung: a => { a.p('M10 78L28 32L50 14L72 32L90 78Z', '#f4fbff', { sh: [['M50 14L72 32L90 78H50Z', '#82e4ff']] }); a.e(24, 24, 7, 7, '#64c6e8', { lw: 3.5 }); a.e(80, 26, 8, 8, '#64c6e8', { lw: 3.5 }); },
  kemdao_kemong: a => { a.g.save(); a.g.translate(50, 50); a.g.rotate(.55); a.p('M-16 -38H16V18H-16Z', '#82e4ff', { lw: 5, sh: [['M2 -40H18V20H2Z', '#4aa8cc']] }); a.p('M-4 18H4V42H-4Z', '#d9a45c', { lw: 4 }); a.g.restore(); a.l('M14 20L24 28M78 72L88 80', 6, '#eef6fa'); },
  // Mặt Nạ (5)
  matna_cuoimim: a => { a.e(50, 50, 36, 36, '#f7efe0', { sh: [[a.E(68, 50, 20, 36), '#dfd0b4']] }); a.l('M32 42Q38 34 44 42M56 42Q62 34 68 42', 4.5); a.e(28, 56, 7, 7, '#d93e2e', { lw: 0 }); a.e(72, 56, 7, 7, '#d93e2e', { lw: 0 }); a.l('M36 62Q50 74 64 62', 4.5, '#d93e2e'); },
  matna_latmat: a => { a.p('M50 14A36 36 0 0 0 50 86Z', '#f7efe0', { lw: 5 }); a.p('M50 14A36 36 0 0 1 50 86Z', '#231d33', { lw: 5 }); a.e(36, 44, 5, 5, '#d93e2e', { lw: 0 }); a.e(64, 44, 5, 5, '#f7ca3e', { lw: 0 }); a.l('M16 14Q50 -2 84 14M84 86Q50 102 16 86', 5, '#f7ca3e'); },
  matna_muadem: a => { a.p('M60 12Q24 18 22 50Q26 84 62 84Q78 82 86 70Q56 72 50 46Q48 24 60 12Z', '#f7ca3e', { lw: 5 }); a.e(68, 36, 9, 9, '#d93e2e', { lw: 4 }); a.l('M58 58H86M72 44V72', 5, '#fff3b8'); },
  matna_hoadia: a => { a.p('M14 78L50 14Q88 26 88 76Z', '#f7e6a8', { sh: [['M14 78L56 26M14 78L72 44M14 78L80 62', '#d93e2e', 3.5]] }); a.e(50, 74, 16, 12, '#2c8c64', { lw: 4.5 }); },
  matna_tuongco: a => { a.p('M16 20H84L80 62Q50 92 20 62Z', '#231d33', { sh: [['M16 20H50V86H16Z', '#f5f0e2']] }); a.e(34, 46, 9, 9, '#f7ca3e', { lw: 3.5 }); a.e(66, 46, 9, 9, '#b482ff', { lw: 3.5 }); a.l('M24 30L46 38M76 30L54 38', 5, '#df3228'); },
});
