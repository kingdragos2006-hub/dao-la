// ===== Phích Hoa lúc đứng chờ: nước sôi dồn lên, người run bần bật, nút bấc lách cách rồi bật "póc" một cái, xì hơi xong lại thảnh thơi chống nạnh =====
// Khớp: nut nảy bằng p y, lật bằng r; khoiT, khoiP phồng xẹp bằng s; tayT (quai) chỉ giơ ra ngoài bằng r z dương
NGHI.phich = (c, t, q) => {
  const s = Math.sin, em = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, xung = (v, a, b) => v <= a || v >= b ? 0 : s((v - a) / (b - a) * Math.PI);
  const u = (t * .115 + .35) % 1, don = em(.3, .7, u) * (1 - em(.72, .75, u)) * q, bat = xung(u, .72, .83) * q, xi = em(.72, .76, u) * (1 - em(.8, .97, u)) * q, dap = xung(u, .825, .87) * q, run = s(t * 47) * don; // don: hơi dồn lên; bat: nút bay; xi: hơi xì; dap: nút rơi xuống đóng lại
  // thân: thảnh thơi đung đưa, lúc dồn hơi thì phồng lên và run, xì xong thì xẹp xuống thở ra
  const yen = q - don; c.set('goc', null, null, [1 + s(t * 2.1) * -.008 * yen + don * .025 - bat * .03 + dap * .025, 1 + s(t * 2.1) * .014 * yen + don * .02 + bat * .045 - dap * .05, 1 + s(t * 2.1) * -.008 * yen + don * .025 - bat * .03 + dap * .025]);
  c.set('than', [0, s(t * .8) * 4 * yen, s(t * 1.6) * 2 * yen + run * .8]); c.set('dau', [(s(t * 2.1 - .6) * 1.4) * yen + don * 3 - bat * 7 + dap * 4, s(t * .55) * 5 * yen, s(t * 1.6 - .7) * 2 * yen + run * .7]);
  // nút: sôi nhẹ thì hé hé, dồn hơi thì lách cách, rồi bật tung và lộn nghiêng
  const lach = Math.abs(s(t * (9 + 8 * don))), soi = Math.max(0, s(t * .9)) * .35 * yen + don; c.set('nut', [s(t * 13) * 2.2 * soi + bat * 14, bat * 60, s(t * 11.3) * 3 * soi - bat * 24], [0, lach * .014 * soi + bat * .2, 0]);
  // hơi: hai đám thay nhau phồng, dồn hơi thì nín lại, bật nút thì phụt to
  for (const [ten, g, k] of [['khoiT', 0, 1], ['khoiP', 2.2, -1]]) { const v = s(t * 1.8 + g), a = 1 + (v * .16 + (g ? .02 : 0)) * yen - don * .34 + xi * .38; c.set(ten, [s(t * 1.3 + g) * 5 * q, s(t * .7 + g) * 16 * q, s(t * 1.1 + g) * 6 * q - k * xi * 8], [0, (v * .012 + .01) * yen + xi * .05, 0], [a, a * (1 + s(t * 2.4 + g) * .08 * q + xi * .16), a]); }
  // tay: quai nhịp nhịp bên hông, nút bật thì cả hai tay giơ lên giật mình
  const giat = em(.725, .75, u) * (1 - em(.8, .93, u)) * q; c.set('tayT', [0, 0, Math.max(0, s(t * 3.2)) * 3.5 * yen + giat * 34]); c.set('tayP', [s(t * 1.6) * 9 * yen - giat * 20, 0, (-s(t * 1.6 + .5) * 5 - 3) * yen - don * 9 - giat * 48]);
  // chân gõ nhịp, thay phiên từng bên
  const go = Math.max(0, s(t * 3.2 + .4)) * yen, ben = s(t * .4) > 0; c.set('chanT', [ben ? -go * 11 : 0, 0, 0], [0, bat * .015, 0]); c.set('chanP', [ben ? 0 : -go * 11, 0, 0], [0, bat * .015, 0]);
};
