// ===== Dê Cuộn, Dê Sét, Dê Bịt Mắt lúc đứng chờ =====
// de, de1: mặt tỉnh bơ nhai cỏ (râu đưa theo), phẩy tai, chừng tám giây một lần cào móng, cúi sừng dứ húc rồi hất lên; tia sét trên chỏm, vương miện chớp giật.
// de2: hai tay quờ quạng thay nhau, nghiêng đầu nghe ngóng, lâu lâu chộp hụt một cái; khăn bay, lục lạc lắc theo trễ một nhịp.
NGHI.de = (c, t, q) => {
  const S = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : S((u - a) / (b - a) * Math.PI), mem = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); }, u = t * .125 % 1, w = (t * .17 + .3) % 1;
  // tai: thay nhau phẩy nhanh; gục thì cụp
  const pT = xung(w, .1, .2) + xung(w, .62, .68), pP = xung(w, .15, .26) + xung(w, .84, .9), rung = S(t * 29), cup = (1 - q) * 24;
  if (c.k.khan != null) {
    const nghe = mem((u - .5) / .06) * (1 - mem((u - .66) / .04)), chop = xung(u, .7, .84), lay = Math.max(0, 1 - Math.abs(u - .85) / .1) * S(t * 17), s1 = S(t * 1.9), s2 = S(t * 1.9 + 2.2), k = q * (1 - nghe * .85);
    // quờ: tay này với ra thì tay kia thu về; chộp: hai tay khép vào trước mặt
    c.set('tayT', [S(t * 1.9 + .8) * 15 * k - chop * 16 * q, (-s1 * 13 * k - chop * 34 * q), (s1 * 9 * k - chop * 6 * q)], [0, 0, (s1 * .02 * k + chop * .03 * q)]);
    c.set('tayP', [S(t * 1.9 + 3) * 15 * k - chop * 16 * q, (s2 * 13 * k + chop * 34 * q), (-s2 * 9 * k + chop * 6 * q)], [0, 0, (s2 * .02 * k + chop * .03 * q)]);
    c.set('dau', [(S(t * 2.3) * 1.5 - nghe * 5 + chop * 9) * q, (S(t * .95) * 15 * (1 - nghe) + nghe * 26) * q, (S(t * .95 + .6) * 4 - nghe * 13 + lay * 3) * q]);
    c.set('than', [(chop * 9 + S(t * 1.9) * .8) * q, S(t * .95 - .3) * 5 * q, S(t * 1.9 + .5) * 2.4 * q], [0, -chop * .02 * q, 0]);
    // nhón từng chân dò đường
    const a = Math.max(0, S(t * 1.9 + .5)) ** 2 * q, b = Math.max(0, -S(t * 1.9 + .5)) ** 2 * q; c.set('chanP', [-a * 9, 0, 0], [0, a * .025, 0]); c.set('chanT', [-b * 9, 0, 0], [0, b * .025, 0]);
    c.set('khan', [S(t * 3.1) * 5 * q, (S(t * 2.3) * 9 + S(t * .95 - .9) * 9) * q, (S(t * 3.1 + 1) * 8 + lay * 8) * q]); c.set('chuong', [(S(t * 3.8 - .6) * 5 - chop * 9) * q, 0, (S(t * 1.9 - .5) * 9 + lay * 20) * q]);
    c.set('taiT', [0, nghe * 14 * q, (nghe * 20 + pT * rung * 9) * q - cup]); c.set('taiP', [0, -nghe * 14 * q, (-nghe * 20 + pP * rung * 9) * q + cup]);
    c.set('rau', [S(t * 2.3 - .8) * 5 * q, 0, S(t * .95 - .7) * 6 * q]); c.set('duoi', [0, S(t * 3.6) * 13 * q, 0]); return;
  }
  // cào móng hai cái, chúi sừng, rồi hất đầu lên
  const cao = xung(u, .56, .63) + xung(u, .64, .71), chui = mem((u - .54) / .08) * (1 - mem((u - .76) / .04)), hat = xung(u, .77, .9), nhai = Math.min(1, Math.max(0, S(t * .6) * 1.7 + .6)) * (1 - chui) * (1 - hat) * q, n = t * 7;
  c.set('dau', [(S(t * 2.3 - .6) * 1.2 + chui * 15 - hat * 12 + S(n) * .9 * nhai) * q, S(t * .55) * 9 * q * (1 - chui), (S(t * .55 + 1) * 1.6 + hat * S(t * 15) * 3) * q], [0, 0, (hat * .02 - chui * .02) * q]);
  c.set('rau', [(S(t * 2.3 - 1.4) * 3 - chui * 13 + hat * 15) * q, 0, S(n) * 8 * nhai + S(t * .55 - .6) * 4 * q], [S(n) * .008 * nhai, 0, 0], [1, 1 + S(n + 1) * .04 * nhai, 1]);
  c.set('than', [(S(t * 1.15) * .7 + chui * 3 - hat * 3) * q, 0, S(t * 1.15 + 1) * 1.1 * q], [0, -chui * .012 * q, (hat * .02 - chui * .025) * q]);
  c.set('tayP', [cao * (u < .635 ? -20 : -24) * q, 0, 0], [0, cao * .035 * q, cao * .02 * q]); c.set('tayT', [0, 0, 0]);
  c.set('taiT', [0, pT * rung * 12 * q, (pT * 12 - chui * 14 + S(t * 1.3) * 3) * q - cup]); c.set('taiP', [0, -pP * rung * 12 * q, (-pP * 12 + chui * 14 - S(t * 1.3) * 3) * q + cup]);
  c.set('duoi', [hat * 14 * q, (S(t * 2.6) * 7 + S(t * 13) * 13 * xung(w, .4, .52)) * q, 0]);
  // tia sét và vương miện: rung từng chập như có điện, lúc hất đầu thì loé to
  const dien = (xung(u, .16, .24) + hat) * q, g = S(t * 47) * dien; c.set('tiaset', [0, S(t * 1.7) * 24 * q, S(t * 3.4) * 4 * q + g * 11], null, [1 + dien * .14 + g * .06, 1 + dien * .24 + S(t * 61) * .06 * dien, 1 + dien * .14]);
  c.set('vuong', [S(t * 1.15 - .5) * 1.6 * q - hat * 5 * q, 0, g * 2.2], null, [1 + dien * .05, 1 + dien * .1 + S(t * 53) * .035 * dien, 1 + dien * .05]);
};
