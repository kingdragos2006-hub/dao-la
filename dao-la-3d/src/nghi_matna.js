// ===== Mặt Nạ Giấy Bồi, Mặt Nạ Ông Địa, Mặt Nạ Tuồng Đêm đứng chờ:
// Dáng 1 (Mặt Cười): lơ lửng dập dềnh vui tươi; Dáng 2 (Mặt Dữ): bay cao chúi tới trước, rung dữ dội, dây lụa & lông trĩ xoè rộng =====
NGHI.matna = (c, t, q) => {
  const S = Math.sin, dk = c.dangK || 0, troi = S(t * (2.1 + dk * 1.4)) * (.065 + .02 * dk) * q, lac = S(t * (1.45 + dk * 1.2)) * (5.2 + 2.5 * dk) * q;
  const rung = dk > .02 ? S(t * 23) * 1.6 * dk * q : 0;
  c.set('than', [S(t * 1.8) * 3 * q + 12 * dk * q, S(t * 1.1) * (7.5 - 3.5 * dk) * q + rung, lac], [0, troi + .14 * dk, 0], [1 + .05 * dk, 1 + .05 * dk, 1 + .05 * dk]);
  c.set('dau', [S(t * 2.1 + .6) * 3.5 * q + 6 * dk * q, S(t * .9) * 5 * q - rung, -lac * .35]);
  c.set('tayT', [S(t * (2.4 + dk * 2)) * (9 + 8 * dk) * q - 18 * dk * q, S(t * 2.2) * 10 * q, (S(t * 3.1) * 14 + 34 * dk) * q]);
  c.set('tayP', [S(t * (2.4 + dk * 2) + .8) * (9 + 8 * dk) * q - 18 * dk * q, -S(t * 2.2 + .8) * 10 * q, (-S(t * 3.1 + .8) * 14 - 34 * dk) * q]);
  c.set('long', [S(t * (3.5 + dk * 3)) * (8 + 8 * dk) * q - 12 * dk * q, S(t * 2.1) * (6 + 6 * dk) * q, S(t * 2.4) * 5 * q]);
  c.set('chanT', [0, 0, S(t * 2.6 + 1) * (8 + 10 * dk) * q], [0, S(t * 2.6 + 1) * .028 * q + .04 * dk, 0]);
  c.set('chanP', [0, 0, -S(t * 2.6 + 2.2) * (8 + 10 * dk) * q], [0, S(t * 2.6 + 2.2) * .028 * q + .04 * dk, 0]);
};
