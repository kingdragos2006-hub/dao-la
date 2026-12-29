// ===== Thùng Kem Dạo, Thùng Kem Mút Chiều, Xe Kem Ống Đá Muối đứng chờ: bánh xe lăn nhẹ, bóp kèn tò te, hơi lạnh phập phồng =====
NGHI.kemdao = (c, t, q) => {
  const S = Math.sin, lac = S(t * 2.6) * 2.8 * q, bat = Math.pow(Math.max(0, S(t * 2.9)), 4) * q, bop = Math.pow(Math.max(0, S(t * 3.6)), 5) * q;
  c.set('than', [S(t * 1.7) * 1.4 * q, S(t * .75) * 3.5 * q, lac], [0, Math.abs(S(t * 5.2)) * .016 * q, 0]);
  c.set('chanT', [S(t * 2.6) * 18 * q, 0, 0]);
  c.set('chanP', [S(t * 2.6) * 18 * q, 0, 0]);
  c.set('nap', [-bat * 9, 0, S(t * 3.2) * 1.5 * q], [0, bat * .028, 0]);
  const sc = .96 + .09 * S(t * 3.2) * q;
  c.set('hoi', [0, S(t * 1.6) * 6 * q, 0], [0, S(t * 2.4) * .03 * q, 0], [sc, sc, sc]);
  c.set('tayT', [0, 0, S(t * 2.6) * 5 * q], null, [1 - bop * .16, 1 + bop * .12, 1 + bop * .12]);
  c.set('tayP', [0, 0, -S(t * 2.6) * 6 * q]);
};
