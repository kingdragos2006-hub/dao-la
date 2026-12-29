// ===== Thúng Chai, Thuyền Mắt, Ghe Chợ Nổi lúc đứng chờ:
// Dáng 1 (Dáng Ngửa): bập bềnh trên vòng sóng; Dáng 2 (Dáng Úp): lật úp 180° thành mai thúng/mai thuyền vững chãi trên mặt sóng =====
NGHI.thung = (c, t, q) => {
  const S = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : S((u - a) / (b - a) * Math.PI) ** 2, u = t * .13 % 1, ghe = c.k.sao != null, thuyen = c.k.cot != null, thung = !ghe && !thuyen;
  const dk = c.dangK || 0, ngua = 1 - dk;
  const s1 = S(t * 1.6), s2 = S(t * 1.6 + 1.2), gio = .55 + .45 * S(t * .7), lac = xung(u, .55, .85) * q * ngua, k = thuyen ? 1.25 : 1;
  const w = S(t * 9) * lac;
  // Khi úp (dk -> 1): lật thân 180° quanh trục Z cho cả ba dáng để mũi/mặt vẫn hướng về địch và vành ngồi khít trên vòng sóng
  const caoUp = thuyen ? .88 : ghe ? .80 : .92;
  const rzUp = 180 * dk;
  const bobUp = S(t * 1.8) * .018 * dk * q;
  c.set('than',
    [(thuyen ? s1 * 3.4 - lac * 7 : s2 * 1.6) * q * ngua + S(t * 1.5) * 1.5 * dk * q,
     (thung ? S(t * .8) * 5 * q + S((u - .55) / .3 * Math.PI * 4) * 17 * lac : S(t * .7) * 2.5 * q) * ngua,
     (thuyen ? s2 * 1.8 : s1 * 3) * q * ngua + w * (thung ? 4 : 2.5) + rzUp + S(t * 1.9) * 2 * dk * q],
    [0, (.012 + s2 * .02) * q * ngua + lac * .045 + caoUp * dk + bobUp, 0]);
  // hai nửa vòng sóng ôm sát vành khi úp
  for (const [ten, g] of [['chanT', 1], ['chanP', -1]]) {
    const d = g * S(t * 1.6 + 1.2) * q;
    c.set(ten, [S(t * 1.1 + g) * 1.6 * q, 0, 0], null, [1 + d * .01 + .07 * dk, 1 + d * .13 + lac * .22 + .1 * dk, 1 + d * .01 + .07 * dk]);
  }
  // mái chèo: dáng ngửa khua sóng; dáng úp thu gọn ép sát hông mai
  if (thung) {
    const khua = xung(u, .12, .42) * S((u - .12) / .3 * Math.PI * 4) * q * ngua;
    c.set('tayP', [khua * 13, 0, -s1 * 3 * q * ngua - Math.abs(khua) * 5 + 95 * dk], null, [1 - .35 * dk, 1 - .35 * dk, 1 - .35 * dk]);
    c.set('tayT', [S(t * 2.1) * 5 * q * ngua, 0, (4 + s2 * 6) * q * ngua + lac * 16 - 50 * dk], null, [1 - .5 * dk, 1 - .5 * dk, 1 - .5 * dk]);
  } else {
    const x = S(t * 1.6) * 11 * k * q * ngua, z = (4 + S(t * 1.6 + Math.PI / 2) * 7) * q * ngua;
    c.set('tayT', [x, 0, z - 60 * dk], null, [1 - .3 * dk, 1 - .3 * dk, 1 - .3 * dk]);
    c.set('tayP', [x, 0, -z + 60 * dk], null, [1 - .3 * dk, 1 - .3 * dk, 1 - .3 * dk]);
  }
  // chong chóng, cá, cột cờ, cây bẹo: khi úp thì thu kín vào lòng mai để không đâm xuyên đất
  const anUp = Math.max(.0001, 1 - dk * 1.35);
  if (c.quayN == null) { c.quayN = 0; c.quayT = t; } c.quayN += Math.min(.05, Math.max(0, t - c.quayT)) * (90 + 260 * gio + 300 * lac) * (.25 + .75 * q); c.quayT = t;
  c.set('que', [S(t * 1.3) * 2.5 * q, S(t * .33) * 26 * q, (S(t * 1.3 + 1) * 3 + gio * 3) * q], null, [anUp, anUp, anUp]);
  c.set('chong', [-20, 0, -c.quayN % 360]);
  const nhay = xung(u, .3, .42) * q * ngua, quay_ = S(t * 13) * (.25 + .75 * Math.max(0, S(t * .9)) + nhay) * q;
  c.set('ca', [-nhay * 24, quay_ * 6, quay_ * 3], [0, nhay * .3, 0], [anUp, anUp, anUp]);
  c.set('cot', [(s2 * 1.6 + lac * 3) * q, 0, S(t * 1.6 - .5) * 1.8 * q], null, [anUp, anUp, anUp]);
  c.set('duoi', [0, S(t * 1.6 - .6) * 13 * q * ngua, 0]);
  c.set('sao', [S(t * 1.1) * 1.5 * q, 0, -s1 * 2.2 * q - w * 1.5], null, [anUp, anUp, anUp]);
  c.set('treo', [S(t * 2.3) * 9 * q, S(t * .5) * 30 * q, S(t * 1.6 - .9) * 12 * q + w * 9]);
  c.set('treo2', [S(t * 2 + 1) * 11 * q, 0, S(t * 1.6 - 1.3) * 9 * q + w * 8]);
};
