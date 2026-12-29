// ===== Mặt Nạ Giấy Bồi, Mặt Nạ Ông Địa, Mặt Nạ Tuồng Đêm đứng chờ: lơ lửng dập dềnh, nghiêng đầu lém, dây lụa & lông trĩ phấp phới =====
NGHI.matna = (c, t, q) => {
  const S = Math.sin, troi = S(t * 2.1) * .065 * q, lac = S(t * 1.45) * 5.2 * q;
  c.set('than', [S(t * 1.8) * 3 * q, S(t * 1.1) * 7.5 * q, lac], [0, troi, 0]);
  c.set('dau', [S(t * 2.1 + .6) * 3.5 * q, S(t * .9) * 5 * q, -lac * .35]);
  c.set('tayT', [S(t * 2.4) * 9 * q, S(t * 2.2) * 10 * q, S(t * 3.1) * 14 * q]);
  c.set('tayP', [S(t * 2.4 + .8) * 9 * q, -S(t * 2.2 + .8) * 10 * q, -S(t * 3.1 + .8) * 14 * q]);
  c.set('long', [S(t * 3.5) * 8 * q, S(t * 2.1) * 6 * q, S(t * 2.4) * 5 * q]);
  c.set('chanT', [0, 0, S(t * 2.6 + 1) * 8 * q], [0, S(t * 2.6 + 1) * .028 * q, 0]);
  c.set('chanP', [0, 0, -S(t * 2.6 + 2.2) * 8 * q], [0, S(t * 2.6 + 2.2) * .028 * q, 0]);
};
