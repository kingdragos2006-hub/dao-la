// ===== Siêu Thuốc, Siêu Sắc Thuốc Bắc, Siêu Bã Đắng đứng chờ: sôi lụp bụp trên bếp, nắp bật nhịp, làn hơi thảo mộc dâng lên =====
NGHI.sieuthuoc = (c, t, q) => {
  const S = Math.sin, soi = (S(t * 7.2) * .5 + .5) * q, bat = Math.pow(Math.max(0, S(t * 3.8)), 4) * q;
  c.set('than', [S(t * 1.9) * 1.6 * q, S(t * .7) * 3.5 * q, S(t * 1.5) * 2.5 * q], [0, S(t * 2.5) * .018 * q, 0], [1 + soi * .018, 1 - soi * .014, 1 + soi * .018]);
  c.set('nap', [S(t * 7.6) * bat * 5, 0, S(t * 8.8) * bat * 11], [0, bat * .055, 0]);
  const sc = .94 + .12 * S(t * 3.4) * q;
  c.set('hoi', [S(t * 2.1) * 5 * q, S(t * 1.8) * 14 * q, S(t * 2.5) * 5 * q], [0, S(t * 3.1) * .04 * q, 0], [sc, sc, sc]);
  c.set('tayT', [0, 0, -S(t * 2.8) * 4 * q]);
  c.set('tayP', [0, 0, S(t * 2.8) * 5 * q]);
};
