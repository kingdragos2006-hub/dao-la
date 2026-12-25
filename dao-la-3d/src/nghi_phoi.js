// ===== Dây Phơi đứng chờ: áo và tất đu đưa trên dây theo gió, lâu lâu gió lùa thì gấu áo tốc lên, tay áo múa; gió tắt thì rũ xuống ngủ gật =====
// Khớp riêng: ao, tatT, tatP (trục trên dây, x dương: gấu bay ra sau), vat (nửa dưới áo), noT, noP (dải vải buộc cọc, quay quanh y)
NGHI.phoi = (c, t, q) => {
  const S = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : S((u - a) / (b - a) * Math.PI) ** 2, u = t * .105 % 1; // chín giây rưỡi một vòng
  const lang = xung(u, .72, .98), lua = xung(u, .18, .52) * q, n = q * (1 - lang * .85), g = t * 2.1; // lang: gió tắt, lua: gió lùa mạnh
  const ph = S(g) * .7 + S(g * 1.7 + 1) * .3, phay = S(t * 9.5) * lua; // nhịp đu chung và nhịp phần phật
  // áo đu quanh dây, nửa dưới trễ hơn một nhịp; gió lùa thì cả áo bay ngửa, gấu phần phật
  c.set('ao', [ph * 5 * n - lua * (13 + S(g * 2.2) * 4), S(t * .8) * 2.5 * n, S(t * 1.3) * 1.4 * n]);
  c.set('vat', [(S(g - .9) * 7 + S(g * 1.7) * 2) * n - lua * (12 + S(g * 2.2 - .8) * 9) + phay * 3, (S(t * 1.6) * 5) * n + phay * 5, S(g * .8 - .7) * 3.5 * n], null, [1 + S(g - .5) * .02 * n + lua * .03, 1, 1 + S(g - .5) * .04 * n + lua * .08]);
  c.set('dau', [S(t * 2.3 - .6) * .8 * q + lang * 5 * q, S(t * .6) * 2 * n, 0]);
  // hai tay áo: vẫy so le như múa, lúc lặng gió thì buông
  c.set('tayT', [S(g + .6) * 6 * n, phay * 6, (S(g * 1.15) * 7 + 2) * n + lua * (12 + S(t * 5.2) * 11) - lang * 7 * q]);
  c.set('tayP', [S(g + 1.4) * 6 * n, phay * 6, -(S(g * 1.15 + 1.2) * 7 + 2) * n - lua * (12 + S(t * 5.2 + 2.1) * 11) + lang * 7 * q]);
  // tất nhẹ hơn áo nên đu nhanh hơn, mỗi chiếc một kiểu
  c.set('tatT', [(S(t * 2.9 + .5) * 10) * n - lua * (22 + S(t * 6.1) * 13), S(t * 1.7) * 14 * n + phay * 10, S(t * 2.3) * 4 * n]);
  c.set('tatP', [(S(t * 2.6 + 2.2) * 10) * n - lua * (20 + S(t * 5.6 + 1) * 14), S(t * 1.5 + 1) * 14 * n - phay * 10, S(t * 2.1 + 1) * 4 * n]);
  c.set('noT', [S(t * 3.3) * 5 * n, S(t * 2.7) * 13 * n + phay * 12, lang * 14 * q]); c.set('noP', [S(t * 3.1 + 1) * 5 * n, S(t * 2.5 + 2) * 13 * n + phay * 12, -lang * 14 * q]);
  // cọc tre khẽ rung khi gió lùa
  c.set('than', [-lua * 1.8 + S(g) * .5 * n, 0, S(t * 1.15 + 1) * .5 * n]);
};
