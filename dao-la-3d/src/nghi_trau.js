// ===== Trầu Têm, Trầu Phượng, Cụ Trầu lúc đứng chờ =====
// trau: nhai trầu chóp chép, áo lá phất phơ, lâu lâu e thẹn áp hai tay lên má. trau1: ba lớp lá trên cánh xoè ra khép vào như quạt, lâu lâu vươn mình rũ cánh. trau2: gật gù nhai trầu, chống gậy cộc cộc, lâu lâu cười khà khà rung cả vai
// Khớp riêng: moi (môi) co giãn; la (áo lá) x dương là hất ra sau, duoi (chót lá) theo sau; canhT z dương, canhP z âm là xoè hai lớp lá trong; mao, hoa, khan, gio lắc nhẹ; ham x dương là há mỏ (trau1), co giãn theo y là cười to nhỏ (trau2)
NGHI.trau = (c, t, q) => {
  const s = Math.sin, muot = k => k * k * (3 - 2 * k), xung = (u, a, b) => u < a || u > b ? 0 : s((u - a) / (b - a) * Math.PI), giu = (u, a, b, v) => muot(Math.max(0, Math.min(1, (u - a) / v, (b - u) / v))), gio = (.6 + .4 * s(t * .5)) * q; // giu: vào êm, giữ yên một lúc rồi ra êm
  if (c.co('gay')) { // Cụ Trầu
    // một vòng 9,6 giây: đứng nhai trầu, đổi chân; 2,4s gõ gậy cộc cộc hai cái; 4,6s nhấc gậy lên run run chỉ trỏ răn dạy; 6,6s cười khà khà rung vai rồi vuốt ngực. Lưng luôn hơi còng, trọng tâm dồn vào gậy
    const u = t % 9.6, cuoi = giu(u, 6.6, 8.7, .4) * q, chi = giu(u, 4.5, 6.3, .38) * q, coc = (xung(u, 2.4, 2.78) + xung(u, 2.95, 3.33)) * q, nen = ((u > 2.74 && u < 2.9) || (u > 3.29 && u < 3.45)) ? q : 0, run = s(t * 15) * cuoi, nhai = (1 - cuoi) * (1 - chi) * q, n = s(t * 4.6) * nhai, doi = muot(.5 + .5 * Math.max(-1, Math.min(1, s(t * .52) * 2.2))) * 2 - 1, tho = s(t * 1.5) * q;
    c.set('than', [4.5 * q + tho * .9 - 7.5 * cuoi - 3 * chi + coc * 1.5, doi * 2.5 * q + 5 * chi, doi * 2.6 * q], [doi * .018 * q, tho * .008 + run * .014 - .012 * nen, 0]);
    c.set('dau', [-3.5 * q + n * 1.5 - 8 * cuoi + run * 2 + 3 * coc + chi * (1 + s(t * 7) * 1.2), (s(t * .47) * 8 * (1 - chi) + 6 * chi) * q * (1 - cuoi), (-doi * 2.2 + s(t * 2.3) * 1.2 * (1 - cuoi)) * q + 3.5 * cuoi * s(t * 3.7)]);
    c.set('ham', [0, 0, s(t * 2.3) * 2.2 * nhai], [s(t * 2.3) * .012 * nhai, 0, 0], [1 - .05 * n + .04 * cuoi, 1 - .1 * Math.max(0, n) + cuoi * (.08 + .07 * s(t * 15 + 1)) + chi * .07 * Math.max(0, s(t * 9)), 1]);
    // tay gậy: bù độ nghiêng của thân cho đầu gậy đứng yên; gõ thì nhấc thẳng lên rồi chống xuống; răn thì giơ hẳn ra trước, đầu gậy rung
    c.set('tayT', [-4.5 * q - tho * .9 - 46 * chi + chi * s(t * 7) * 5, -16 * chi, -doi * 2.6 * q + 6 * chi], [0, coc * .1 + run * .006, 0]); c.set('gay', [coc * -4 - 8 * chi + chi * s(t * 14) * 1.2, 0, 0]);
    c.set('tayP', [s(t * 1.5) * 2.4 * q - 30 * cuoi + run * 2.5, 20 * cuoi, -s(t * 1.5 + .8) * 2.4 * q]); c.set('gio', [-s(t * 1.5 - .5) * 4 * q + 24 * cuoi, 0, s(t * 1.5 + .2) * 5 * q + run * 2.4 + doi * 3 * q]);
    c.set('khan', [s(t * 2.1) * 6 * gio + 6 * cuoi, s(t * 1.3) * 5 * gio, s(t * 1.7 - .7) * 9 * gio + run * 4 - doi * 4 * q]); c.set('chanT', null, [0, Math.max(0, -doi) * .012 * q, 0]); c.set('chanP', null, [0, Math.max(0, doi) * .012 * q, 0]);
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
