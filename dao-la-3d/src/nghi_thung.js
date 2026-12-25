// ===== Thúng Chai, Thuyền Mắt, Ghe Chợ Nổi lúc đứng chờ: bập bềnh trên vòng sóng của mình =====
// thung: chong chóng quay theo gió, con cá quẫy, lâu lâu xoay lắc cả thúng. thung1: cột cờ đu, bánh lái vẫy, hai chèo khua. thung2: hàng treo trên cây bẹo đánh đu.
NGHI.thung = (c, t, q) => {
  const S = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : S((u - a) / (b - a) * Math.PI) ** 2, u = t * .13 % 1, ghe = c.k.sao != null, thuyen = c.k.cot != null, thung = !ghe && !thuyen;
  const s1 = S(t * 1.6), s2 = S(t * 1.6 + 1.2), gio = .55 + .45 * S(t * .7), lac = xung(u, .55, .85) * q, k = thuyen ? 1.25 : 1; // lac: sóng lớn tới, bảy tám giây một lần
  // thân nhấp nhô: thúng nghiêng ngang và lắc xoay, thuyền ngóc mũi, ghe chòng chành theo chiều dài
  const w = S(t * 9) * lac;
  c.set('than', [(thuyen ? s1 * 3.4 - lac * 7 : s2 * 1.6) * q, thung ? S(t * .8) * 5 * q + S((u - .55) / .3 * Math.PI * 4) * 17 * lac : S(t * .7) * 2.5 * q, (thuyen ? s2 * 1.8 : s1 * 3) * q + w * (thung ? 4 : 2.5)], [0, (.012 + s2 * .02) * q + lac * .045, 0]);
  // hai nửa vòng sóng thay nhau dâng lên, xẹp xuống
  for (const [ten, g] of [['chanT', 1], ['chanP', -1]]) { const d = g * S(t * 1.6 + 1.2) * q; c.set(ten, [S(t * 1.1 + g) * 1.6 * q, 0, 0], null, [1 + d * .01, 1 + d * .13 + lac * .22, 1 + d * .01]); }
  // mái chèo: thúng khua một mái, thuyền và ghe đưa đều hai mái
  if (thung) { const khua = xung(u, .12, .42) * S((u - .12) / .3 * Math.PI * 4) * q; c.set('tayP', [khua * 13, 0, -s1 * 3 * q - Math.abs(khua) * 5]); c.set('tayT', [S(t * 2.1) * 5 * q, 0, (4 + s2 * 6) * q + lac * 16]); }
  else { const x = S(t * 1.6) * 11 * k * q, z = (4 + S(t * 1.6 + Math.PI / 2) * 7) * q; c.set('tayT', [x, 0, z]); c.set('tayP', [x, 0, -z]); }
  // gió: chong chóng quay lúc nhanh lúc chậm, ngửa mặt lên cho máy trên cao thấy
  if (c.quayN == null) { c.quayN = 0; c.quayT = t; } c.quayN += Math.min(.05, Math.max(0, t - c.quayT)) * (90 + 260 * gio + 300 * lac) * (.25 + .75 * q); c.quayT = t;
  c.set('que', [S(t * 1.3) * 2.5 * q, S(t * .33) * 26 * q, (S(t * 1.3 + 1) * 3 + gio * 3) * q]); c.set('chong', [-20, 0, -c.quayN % 360]);
  // con cá quẫy đuôi rồi tung người lên một cái
  const nhay = xung(u, .3, .42) * q, quay_ = S(t * 13) * (.25 + .75 * Math.max(0, S(t * .9)) + nhay) * q; c.set('ca', [-nhay * 24, quay_ * 6, quay_ * 3], [0, nhay * .3, 0]);
  // cột cờ, bánh lái
  c.set('cot', [(s2 * 1.6 + lac * 3) * q, 0, S(t * 1.6 - .5) * 1.8 * q]); c.set('duoi', [0, S(t * 1.6 - .6) * 13 * q, 0]);
  // cây bẹo đung đưa, hàng treo đu trễ hơn một nhịp
  c.set('sao', [S(t * 1.1) * 1.5 * q, 0, -s1 * 2.2 * q - w * 1.5]); c.set('treo', [S(t * 2.3) * 9 * q, S(t * .5) * 30 * q, S(t * 1.6 - .9) * 12 * q + w * 9]); c.set('treo2', [S(t * 2 + 1) * 11 * q, 0, S(t * 1.6 - 1.3) * 9 * q + w * 8]);
};
