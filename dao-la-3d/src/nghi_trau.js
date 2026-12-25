// ===== Trầu Têm, Trầu Phượng, Cụ Trầu lúc đứng chờ =====
// trau: nhai trầu chóp chép, áo lá phất phơ, lâu lâu e thẹn áp hai tay lên má. trau1: ba lớp lá trên cánh xoè ra khép vào như quạt, lâu lâu vươn mình rũ cánh. trau2: gật gù nhai trầu, chống gậy cộc cộc, lâu lâu cười khà khà rung cả vai
// Khớp riêng: moi (môi) co giãn; la (áo lá) x dương là hất ra sau, duoi (chót lá) theo sau; canhT z dương, canhP z âm là xoè hai lớp lá trong; mao, hoa, khan, gio lắc nhẹ; ham x dương là há mỏ (trau1), co giãn theo y là cười to nhỏ (trau2)
NGHI.trau = (c, t, q) => {
  const s = Math.sin, muot = k => k * k * (3 - 2 * k), xung = (u, a, b) => u < a || u > b ? 0 : s((u - a) / (b - a) * Math.PI), giu = (u, a, b, v) => muot(Math.max(0, Math.min(1, (u - a) / v, (b - u) / v))), gio = (.6 + .4 * s(t * .5)) * q; // giu: vào êm, giữ yên một lúc rồi ra êm
  if (c.co('gay')) { // Cụ Trầu
    const u = t % 7.4, cuoi = giu(u, .5, 2.6, .35) * q, run = s(t * 17) * cuoi, u2 = (t + 2.6) % 7.4, coc = (xung(u2, .3, .62) + xung(u2, .75, 1.07)) * q, n = s(t * 5.2) * (1 - cuoi) * q, sx = s(t * 1.15) * 1.2 * q, sz = s(t * 1.15 + 1) * 1.7 * q;
    c.set('than', [sx - 3 * cuoi, 0, sz], [0, run * .012, 0]); c.set('dau', [(s(t * 1.7) * 2.2 + n * .7) * q - 7 * cuoi + run * 1.6, s(t * .6) * 6 * q * (1 - cuoi), s(t * .85) * 2.4 * q + 3 * cuoi]);
    c.set('ham', null, null, [1 - .03 * n + .03 * cuoi, 1 - .07 * Math.max(0, n) + cuoi * (.05 + .05 * s(t * 17 + 1)), 1]); // nhai trệu trạo, cười thì miệng mở to thêm
    c.set('tayT', [-sx, 0, -sz], [0, coc * .055 + run * .006, 0]); c.set('gay', [coc * -3, 0, s(t * 1.15 + 1) * .4 * q]); // tay kia bù lại độ ngả của thân cho đầu gậy đứng yên một chỗ
    c.set('tayP', [s(t * 1.5) * 2.4 * q + run * 1.4, 0, -s(t * 1.5 + .8) * 2.4 * q]); c.set('gio', [-s(t * 1.5 - .5) * 3 * q, 0, s(t * 1.5 + .2) * 4 * q + run * 2.4]);
    c.set('khan', [s(t * 2.1) * 6 * gio + 5 * cuoi, s(t * 1.3) * 5 * gio, s(t * 1.7 - .7) * 9 * gio + run * 4]);
  } else if (c.co('hoa')) { // Trầu Phượng
    const u = t % 6.6, vuon = giu(u, .4, 2.2, .45) * q, ru = s(t * 21) * giu(u, 1.05, 1.95, .2) * q, v = s(t * 2.2), tre = s(t * 2.2 - .8);
    c.set('than', [s(t * 1.1) * 1.4 * q - 5 * vuon, s(t * .7) * 4 * q, s(t * 1.1 + 1) * 1.8 * q], [0, (.012 + v * .014) * q + .035 * vuon, 0]); c.set('dau', [s(t * 2.2 - .6) * 1.6 * q - 5 * vuon, s(t * .62) * 9 * q * (1 - vuon) + ru * 1.5, s(t * .9) * 2.4 * q]);
    for (const [T, g] of [['T', 1], ['P', -1]]) { c.set('tay' + T, [ru * 1.5, g * (5 * v * q - 10 * vuon), g * (4.5 * v * q + 13 * vuon + ru * 3.5)]); c.set('canh' + T, [0, -g * (3 + 3 * tre) * q - g * 5 * vuon, g * ((1 + tre) * 2.4 * q + 1.5 * vuon + ru * 2)]); }
    c.set('duoi', [s(t * 1.6) * 3 * q + 5 * vuon, s(t * 1.9) * 8 * q + ru * 4, 0]); c.set('ham', [(7 + 5 * s(t * 5)) * giu(u, .8, 1.9, .2) * q, 0, 0]);
    c.set('mao', [s(t * 2.2 - 1.2) * 3 * q - 9 * vuon + ru * 4, 0, s(t * 1.7) * 3.4 * q + ru * 5]); c.set('hoa', null, null, [1 + .025 * tre * q + .07 * vuon, 1 + .025 * tre * q + .07 * vuon, 1 + .025 * tre * q + .07 * vuon]);
  } else { // Trầu Têm
    const u = t % 6.8, then = giu(u, .6, 2.9, .4) * q, lac = s(t * 7) * then, nhai = Math.min(1, Math.max(0, s(t * .8) * 1.5 + .6)) * q, n = s(t * 7.4) * nhai;
    c.set('than', [s(t * 1.15) * 1 * q + 2 * then, lac * 5, s(t * 1.15 + 1) * 2 * q]); c.set('dau', [s(t * 2.3 - .6) * 1.4 * q + 5 * then, s(t * .6) * 7 * q * (1 - then) + lac * 2, s(t * 1.15) * 3 * q + 7 * then]);
    c.set('moi', [0, 0, s(t * 3.7) * 4 * nhai], [s(t * 3.7) * .007 * nhai, 0, 0], [1 - n * .07, 1 + n * .09, 1 + Math.max(0, n) * .06]);
    c.set('tayT', [-6 * then, -50 * then + s(t * 1.8) * 5 * q * (1 - then), 13 * then + s(t * 2.3) * 5 * q * (1 - then)]); c.set('tayP', [-6 * then, 50 * then - s(t * 1.8 + .5) * 5 * q * (1 - then), -13 * then - s(t * 2.3 + .5) * 5 * q * (1 - then)]);
    c.set('la', [(2 + s(t * 1.9) * 3.4) * gio, s(t * 1.3) * 3 * gio - lac * 3, s(t * 1.5 + .6) * 2 * gio]); c.set('duoi', [(5 + s(t * 1.9 - .9) * 11) * gio, 0, s(t * 1.5 - .4) * 5 * gio]); c.set('cuong', [s(t * 2.3 - 1.3) * 4 * q, 0, -s(t * 1.15 - .6) * 6 * q - lac * 3]);
    c.set('chanT', [0, 0, -5 * then], [0, .012 * Math.max(0, lac), 0]); c.set('chanP', [0, 0, 5 * then], [0, .012 * Math.max(0, -lac), 0]);
  }
};
