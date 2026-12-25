// ===== Giếng Làng lúc đứng chờ: gàu đung đưa dưới ròng rọc, trăng dập dềnh; lâu lâu thả gàu múc nước, trăng né sang một bên =====
// Khớp: nuoc sóng sánh ngược chiều thành giếng, gon loang ra rồi lặn, trang trôi theo p, gau xuống p y âm, day bù p y dương và dài ra bằng s y, rong quay z
NGHI.gieng = (c, t, q) => {
  const s = Math.sin, em = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, m = c.giengNho || (c.giengNho = { t, yen: 1 }), dt = clamp(t - m.t, 0, .05); m.t = t;
  // đang ra đòn, trúng đòn hoặc rời chỗ thì thôi múc nước
  let ban = Math.hypot(c.g.position.x - c.nha.x, c.g.position.z - c.nha.z) > .15 ? 1 : 0; for (const k of ['tayT', 'tayP', 'than', 'dau', 'gau', 'trang']) { const a = c.A[c.k[k]]; if (Math.abs(a.r[0]) + Math.abs(a.r[1]) + Math.abs(a.r[2]) > 6 || Math.abs(a.p[1]) > .04) ban = 1; } m.yen += ((ban ? 0 : q) - m.yen) * Math.min(1, dt * (ban ? 14 : 2));
  // mười một giây một lượt: thả gàu, chạm nước, nhúng một cái, kéo lên từng nhịp
  const u = (t * .09 + .3) % 1, keo = clamp((u - .68) / .2, 0, 1), len = keo + s(keo * Math.PI * 6) * .035, d = .31 * (em(.5, .6, u) - (u > .68 ? clamp(len, 0, 1) : 0) + (u > .6 && u < .68 ? s((u - .6) / .08 * Math.PI) * .12 : 0)) * m.yen, cham = em(.57, .61, u) * (1 - em(.72, .95, u)) * m.yen;
  // thành giếng ngả nhẹ, giật theo nhịp kéo dây
  const nga = s(t * 1.15 + 1) * 1.5 * q, cui = s(t * 1.7) * 1.1 * q, giat = keo > 0 && keo < 1 ? Math.max(0, s(keo * Math.PI * 6)) * m.yen : 0;
  c.set('than', [0, 0, nga * .5], [0, giat * .01, 0]); c.set('dau', [cui - giat * 2.2, s(t * .6) * 3 * q, nga]);
  // mặt nước giữ thăng bằng, sóng sánh trễ hơn một nhịp
  const lac = 1 + cham * 1.6; c.set('nuoc', [(-cui + s(t * 2.6) * 1.1 * lac) * q, 0, (-nga * 1.3 + s(t * 2.1 + 1) * 1.1 * lac) * q], [0, (s(t * 1.7) * .006 + cham * .012) * q, 0]);
  // vòng gợn: loang ra, chìm xuống, về giữa rồi nổi lên lại; lúc gàu chạm thì loang nhanh
  const g = (t * .28) % 1, h = cham > .05 && u < .8 ? clamp((u - .58) / .16, 0, 1) : g, r = .82 + .8 * em(0, .72, h), chim = em(.7, .82, h) * (1 - em(.94, 1, h)) + (1 - em(0, .06, h)) * .5; c.set('gon', null, [0, -.05 * clamp(chim, 0, 1) * q, 0], [1 + (r - 1) * q, 1, 1 + (r - 1) * q]);
  // trăng dập dềnh, gàu xuống thì lảng ra mép nước, gàu lên lại lân la về giữa
  const ne = em(.49, .58, u) * (1 - em(.8, .98, u)) * m.yen; c.set('trang', [s(t * 2.2) * 2.6 * lac * q, s(t * .4) * 14 * q, s(t * 1.8 + .7) * 2.6 * lac * q], [(s(t * .5) * .035) * q + ne * .23, (s(t * 1.9 + .5) * .008 + cham * .01) * q, (s(t * .37 + 2) * .03) * q + ne * .17]);
  // gàu đu đưa, xuống gần nước thì đứng yên lại
  const du = (1 - em(0, .2, d) * .85) * q; c.set('gau', [s(t * 1.75 + .5) * 5 * du - cui, s(t * .7) * 22 * q, s(t * 1.95) * 8 * du - nga], [0, -d, 0]); c.set('day', null, [0, d, 0], [1, 1 + d / .14, 1]); c.set('rong', [0, 0, d / .112 * 57.3 + s(t * 1.95) * 4 * du]);
  // hai lá phe phẩy, kéo dây thì hất lên theo nhịp
  const phe = s(t * 5.2) * Math.max(0, s(t * .8)) * 5 * q; c.set('tayT', [s(t * 1.6) * 4 * q, 0, (s(t * 1.9) * 5 + 2) * q + phe + giat * 22]); c.set('tayP', [s(t * 1.6 + .8) * 4 * q, 0, (-s(t * 1.9 + .6) * 5 - 2) * q - phe - giat * 22]);
};
