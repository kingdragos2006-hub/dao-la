// ===== Nghé Đầm, Trâu Đầm, Trâu Cày:
// Dáng 1 (Dáng Đằm): đứng nhai trệu trạo, vẫy tai bình tĩnh; Dáng 2 (Dáng Cày): cúi gầm đầu chĩa sừng tới trước, cào móng đất liên tục, phì hơi nóng, đuôi dựng ngược! =====
NGHI.ngheo = (c, t, q) => {
  const s = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : s((u - a) / (b - a) * Math.PI), u = t * .145 % 1, w = (t * .11 + .4) % 1;
  const dk = c.dangK || 0, dam = 1 - dk;
  const nhai = Math.min(1, Math.max(0, s(t * .55) * 1.6 + .5)) * q * (1 - xung(u, .66, .9)) * dam, n = t * 6.2;
  const lay = xung(u, .72, .9) * dam, hoi = xung(u, .62, .74) * dam, la = s(t * 19) * lay * q;
  // Dáng Cày: cúi đầu húc (+26°), gườm lắc nhẹ; thân chúi tới trước, ngực nở hừng hực; chân trước cào đất dồn dập!
  const caoCay = xung((t * .68) % 1, .15, .52) * dk * q;
  const thoCay = s(t * 5.2) * dk * q;
  c.set('dau',
    [(s(t * 2.3 - .6) * 1.3 - hoi * 7 + lay * 5) * q * dam + (31 + thoCay * 4) * dk * q,
     s(t * .6) * 7 * q * (1 - lay) * dam + la * 9 + s(t * 2.6) * 6 * dk * q,
     la * 5 + s(t * .9) * 1.6 * q],
    [0, -.06 * dk, .08 * dk]);
  c.set('mom',
    [hoi * 4 * q, 0, s(n) * 3.4 * nhai],
    [s(n) * .013 * nhai, (Math.cos(n) - 1) * .006 * nhai, 0],
    [1 + lay * .05 * q + .08 * Math.max(0, thoCay), 1 + s(n + 1) * .025 * nhai - lay * .04 * q + .05 * Math.max(0, thoCay), 1 + lay * .05 * q + .08 * Math.max(0, thoCay)]);
  const pT = xung(w, .08, .2) + xung(w, .55, .62), pP = xung(w, .13, .25) + xung(w, .8, .88), rung = s(t * 27), cup = (1 - q) * 26, lech = s(t * 1.3) * 3 * q;
  c.set('taiT', [0, pT * (12 + rung * 16) * q * dam - 22 * dk, -cup + lech - pT * 10 * q - la * 16 - 14 * dk]);
  c.set('taiP', [0, -pP * (12 + rung * 16) * q * dam + 22 * dk, cup - lech + pP * 10 * q - la * 16 + 14 * dk]);
  const quat = xung(w, .34, .46), mm = quat * quat * (3 - 2 * quat);
  c.set('duoi', [mm * 34 * q + s(t * 1.9) * 3 * q + 38 * dk * q, s(t * (1.7 + dk * 4)) * (11 + 14 * dk) * q + mm * s(t * 9) * 22 * q, s(t * 1.7 - .8) * 5 * q]);
  const cao = (xung(u, .5, .56) + xung(u, .57, .63)) * dam, gx = u < .565 ? -1 : 1;
  const pawX = cao * gx * 16 * q + s(t * 16) * 24 * caoCay;
  c.set('tayP', [pawX, 0, 0], [0, (cao * .03 + caoCay * .065) * q, caoCay * .04]);
  c.set('tayT', [-8 * dk * q, 0, 0], [0, 0, .03 * dk]);
  c.set('than',
    [(s(t * 1.15) * .7 - hoi * 1.5 + lay * 1.5) * q * dam + (10 + thoCay * 2) * dk * q, 0, s(t * 1.15 + 1) * 1.3 * q + la * 1.5],
    [0, -lay * .012 * q - .045 * dk, .04 * dk],
    [1 + .075 * dk, 1 - .035 * dk + thoCay * .025, 1 + .085 * dk]);
  const tre = s(t * 19 - 1.1) * lay * q;
  c.set('giot', [s(t * 2.3 - 1.5) * 4 * q, 0, s(t * 1.9) * 5 * q - tre * 17], null, [1 + s(t * 4.6) * .035 * q, 1 - s(t * 4.6) * .05 * q, 1 + s(t * 4.6) * .035 * q]);
  c.set('lasen', [s(t * 2.3 - 1.5) * 2.4 * q + hoi * 3 * q - 12 * dk, tre * 6, s(t * 1.5) * 2 * q - tre * 6]);
  c.set('khoen', [(s(t * 2.3 - 1.3) * 6 + nhai * s(n) * 3) * q - lay * 9 * q, 0, s(t * 1.7) * 5 * q - tre * 16]);
  c.set('cay', [-16 * dk, s(t * 1.15 - .8) * 1.6 * q + tre * 1.5, s(t * 1.15 - .4) * 1 * q]);
};
