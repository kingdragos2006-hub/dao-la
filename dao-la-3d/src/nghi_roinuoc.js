// ===== Rối Nước, Chú Tễu Thuỷ Đình, Rối Rồng Phun Nước đứng chờ: bập bềnh trên mặt nước, tay rối vung vẩy theo dây, đầu lắc lém lỉnh =====
NGHI.roinuoc = (c, t, q) => {
  const S = Math.sin, bap = S(t * 2.4) * q, lac = S(t * 1.6) * 4.5 * q;
  c.set('than', [S(t * 1.8) * 2.4 * q, S(t * .9) * 7 * q, lac], [0, bap * .045, 0]);
  c.set('dau', [S(t * 2.4 - .4) * 3 * q, S(t * 1.2) * 9 * q, -lac * .5]);
  c.set('tayT', [S(t * 3.2) * 10 * q, 0, (12 + S(t * 2.8) * 12) * q]);
  c.set('tayP', [S(t * 3.2 + 1.4) * 10 * q, 0, -(12 + S(t * 2.8 + 1.4) * 12) * q]);
  c.set('nuoc', [0, t * 8 * q % 360, 0], null, [1 + bap * .03, 1 - bap * .04, 1 + bap * .03]);
  c.set('duoi', [S(t * 2.6) * 6 * q, S(t * 2.1) * 14 * q, S(t * 1.9) * 7 * q]);
  c.set('ham', [Math.max(0, S(t * 2.2)) * 8 * q, 0, 0]);
};
