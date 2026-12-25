// ===== Đèn Xếp, Đèn Kéo Quân, Đèn Phố lúc đứng chờ =====
// den: giấy xếp phập phồng như thở, cành tre nhún, lửa nến bập bùng, lâu lâu lò xo bật lên một cái. den1: lồng hình quay đều cho đoàn kỵ sĩ phi, tua mái đu đưa. den2: cành đu nhẹ, hai đèn em đánh võng so le, thỉnh thoảng rung cành một cái như chuông.
// Khớp long quay quanh y (dương là chiều ngựa phi); lua co giãn theo y; tuaT, tuaP, tua1..4, que đung đưa; canh nghiêng cả cành cùng hai đèn em (tayT, tayP)
NGHI.den = (c, t, q) => {
  const S = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : S((u - a) / (b - a) * Math.PI) ** 2, u = t * .12 % 1, quan = c.k.long != null, pho = c.k.canh != null, gio = S(t * .7) * .5 + S(t * 1.13 + 1) * .5;
  // lửa: lay theo gió, liếm lên từng nhịp
  const liem = S(t * 7.1) * .5 + S(t * 11.3 + 1) * .3 + S(t * 4.3) * .2; c.set('lua', [S(t * 3.1) * 5 * q, 0, (gio * 8 + S(t * 5.7) * 4) * q], null, [1 - liem * .06 * q, 1 + liem * .13 * q - (1 - q) * .35, 1 - liem * .06 * q]);
  if (pho) {
    // cành đu, hai đèn em trễ nhịp, đèn chị nhún nhẹ trên chùm tua
    const rung = xung(u, .6, .82), w = S(t * 11) * rung * q, d = S(t * 1.35);
    c.set('than', [S(t * 1.1) * 1.2 * q, S(t * .6) * 4 * q, d * 2.2 * q + w * 1.6], [0, Math.abs(S(t * 1.35)) * .012 * q, 0]); c.set('dau', [(S(t * 1.35 - .5) * 1.4 - rung * 5) * q, S(t * .6 - .4) * 4 * q, d * 1.2 * q]);
    c.set('canh', [S(t * 1.1 - .6) * 1.6 * q, S(t * .8) * 3 * q, S(t * 1.35 - .7) * 2.4 * q + w * 2.2]);
    // chỉ võng ra ngoài và trước sau để khỏi cạ vào đèn chị
    c.set('tayT', [S(t * 1.7) * 6 * q, S(t * .9) * 12 * q, (3.5 + S(t * 1.35 - 1.4) * 4) * q + Math.abs(w) * 9]); c.set('tayP', [S(t * 1.7 + 2.2) * 6 * q, S(t * .9 + 2) * 12 * q, -(3.5 + S(t * 1.35 + 1.1) * 4) * q - Math.abs(w) * 9]);
    for (const [ten, g] of [['chanT', 1], ['chanP', -1]]) { const k = S(t * 1.35 + g * .5) * .035 * q; c.set(ten, [0, 0, g * (1.2 + S(t * 1.35) * 1.2) * q], null, [1 - k, 1, 1 - k]); }
  } else if (quan) {
    // đoàn kỵ sĩ phi vòng quanh, có đợt thúc ngựa nhanh hơn; gục thì lồng đứng lại
    const thuc = xung(u, .55, .95); if (c.quayN == null) { c.quayN = 0; c.quayT = t; } c.quayN += Math.min(.05, Math.max(0, t - c.quayT)) * (38 + 95 * thuc) * q; c.quayT = t; c.set('long', [0, c.quayN % 360, 0], [0, Math.abs(S(t * 5)) * .006 * (1 + thuc) * q, 0]);
    c.set('than', [S(t * 1.15) * .8 * q, 0, S(t * 1.5) * 1.5 * q]); c.set('dau', [(-3 + S(t * 1.5 - .6) * 1.3 - thuc * 3) * q, S(t * .6) * 4 * q, S(t * 1.5 - .5) * 1.4 * q]);
    c.set('tayT', [S(t * 2.1) * 5 * q, 0, (S(t * 1.5) * 4 + thuc * 10) * q]); c.set('tayP', [S(t * 2.1 + 1.6) * 5 * q, 0, (S(t * 1.5) * 4 - thuc * 10) * q]);
    ['tuaT', 'tuaP', 'tua1', 'tua2', 'tua3', 'tua4'].forEach((ten, i) => c.set(ten, [S(t * 2.1 + i * .7) * 7 * q, 0, (S(t * 1.5 - 1.2 + i * .5) * 8 + gio * 4) * q]));
  } else {
    // thở bằng nếp giấy: ép xuống rồi giãn ra, chừng tám giây bật lò xo một cái
    const ep = xung(u, .62, .74), bat = u > .72 && u < .95 ? Math.exp(-(u - .72) * 22) * S((u - .72) * 170) : 0, y = (S(t * 1.9) * .028 - ep * .13 + bat * .12) * q;
    c.set('than', [S(t * 1.15) * .8 * q, 0, S(t * .95) * 2 * q], null, [1 - y * .45, 1 + y, 1 - y * .45]); c.set('dau', [(S(t * 1.9 - .6) * 1.6 + ep * 4) * q, S(t * .6) * 5 * q, S(t * .95 - .5) * 2.4 * q], null, [1, 1 + y * .4, 1]);
    c.set('tayT', [S(t * 1.9) * 4 * q, 0, (4 + S(t * 1.9 - .4) * 6 + bat * 26) * q]); c.set('tayP', [S(t * 1.9 + .8) * 4 * q, 0, -(4 + S(t * 1.9 - .4) * 6 + bat * 26) * q]);
    c.set('que', [S(t * 1.9 - 1) * 3 * q, S(t * .8) * 4 * q, (S(t * 1.9 - 1.1) * 4 - ep * 5 + bat * 16) * q]); c.set('tuaT', [S(t * 2.2) * 6 * q, 0, (S(t * .95 - 1) * 7 + gio * 3 + bat * 20) * q]); c.set('tuaP', [S(t * 2.2 + 1) * 6 * q, 0, (S(t * .95 - 1) * 7 + gio * 3 - bat * 20) * q]);
  }
};
