// ===== Phỗng Đất, Phỗng Đất Làng Hồ, Phỗng Sành Đứng Thế đứng chờ: lắc lư lật đật nặng đáy vững chãi, thở nhịp võ công =====
NGHI.phongdat = (c, t, q) => {
  const S = Math.sin, lat = S(t * 1.7) * 4.8 * q, tho = S(t * 2.3) * q;
  c.set('than', [S(t * 1.15) * 1.6 * q, S(t * .65) * 4 * q, lat], [0, Math.abs(S(t * 1.7)) * .014 * q, 0]);
  c.set('dau', [S(t * 2.3 - .5) * 2.2 * q, S(t * .7) * 6 * q, -lat * .45]);
  c.set('tayT', [S(t * 2.3) * 4 * q, 0, (4 + tho * 4) * q]);
  c.set('tayP', [S(t * 2.3) * 4 * q, 0, -(4 + tho * 4) * q]);
  c.set('khan', [S(t * 3.1) * 5 * q, S(t * 2.1) * 10 * q, S(t * 2.7) * 6 * q]);
};
