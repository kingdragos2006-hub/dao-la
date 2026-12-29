// ===== Tàu Leng Keng, Tàu Sắt Bờ Hồ, Tàu Đêm Sáng Đèn đứng chờ: rung nhịp ray, chuông leng keng đung đưa, tia điện lóe nhịp =====
NGHI.taudien = (c, t, q) => {
  const S = Math.sin, xoc = Math.abs(S(t * 5.2)) * .016 * q, lac = S(t * 2.6) * 2.4 * q;
  const u = t * .22 % 1, reng = u < .28 ? Math.exp(-u * 8) * S(u * 68) * 18 * q : S(t * 2.6) * 4 * q;
  c.set('than', [S(t * 1.6) * 1.4 * q, S(t * .7) * 3 * q, lac], [0, xoc, 0]);
  c.set('chuong', [S(t * 3.2) * 3 * q, 0, reng]);
  c.set('can', [S(t * 2.2) * 2.5 * q, 0, -lac * .8]);
  const loe = .88 + .24 * Math.abs(S(t * 11.4)) * q;
  c.set('tia', [0, S(t * 9.5) * 14 * q, S(t * 7.3) * 8 * q], null, [loe, loe, loe]);
  c.set('tayT', [0, 0, (4 + S(t * 2.6) * 5) * q]);
  c.set('tayP', [0, 0, -(4 + S(t * 2.6) * 5) * q]);
  c.set('duoi', [S(t * 6.5) * 6 * q, S(t * 4.2) * 10 * q, 0]);
};
