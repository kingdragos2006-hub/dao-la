// ===== Culi Than, Culi Hoả, Culi Khói lúc đứng chờ: con cu li làm gì cũng chậm =====
// culi, culi1: từ từ quay đầu, nghiêng đầu nhìn đăm đăm một bên rồi bên kia; chừng chín giây cúi xuống thổi hòn than một hơi cho than phồng hồng lên (culi1 thì lửa sau lưng bùng theo).
// culi2: ngồi bập bềnh gật gù, đầu gục dần rồi giật mình ngẩng lên; cuộn khói phập phồng, khăn và hai sợi khói đung đưa.
NGHI.culi = (c, t, q) => {
  const S = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : S((u - a) / (b - a) * Math.PI) ** 2, muot = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); }, u = t * .108 % 1, khoi = c.co('khan');
  // quay đầu thật chậm, tới nơi thì dừng lại nhìn rất lâu
  const nhin = muot(S(t * .43) * 1.5 + .5) * 2 - 1, giat = (k, a) => xung(t * k % 1, a, a + .035); // giat: tai giật nhanh một cái
  c.set('taiT', [giat(.19, .3) * 16 * q, 0, -giat(.19, .36) * 14 * q]); c.set('taiP', [giat(.23, .7) * 16 * q, 0, giat(.23, .76) * 14 * q]);
  if (khoi) {
    const gat = muot(u / .62) * (1 - muot((u - .66) / .05)), ngo = xung(u, .66, .84), tho = S(t * 1.5); // ngủ gật rồi giật mình
    c.set('dau', [(gat * 15 - ngo * 9 + tho * 1.1) * q, (nhin * 7 * (1 - gat) + ngo * S(t * 3) * 7) * q, (gat * 6 + nhin * 2.5 * (1 - gat)) * q]); c.set('than', [(gat * 2.5 - ngo * 2) * q, 0, S(t * .75) * 2.2 * q], [0, (.014 + tho * .014 + ngo * .03) * q, 0]);
    c.set('hon', [0, S(t * .75) * 4 * q, S(t * 1.5) * 2 * q], null, [1, 1, 1]); c.set('tayT', [-(tho + 1) * 1.2 * q, 0, tho * 1.2 * q]); c.set('tayP', [-(tho + 1) * 1.2 * q, 0, -tho * 1.2 * q]);
    // hai nửa cuộn khói thay nhau phồng xẹp như thở
    for (const [ten, g] of [['chanT', 0], ['chanP', 2.1]]) { const d = S(t * 1.2 + g) * q; c.set(ten, [0, S(t * .6 + g) * 1.5 * q, 0], null, [1 + d * .022, 1 - d * .035 + ngo * .05 * q, 1 + d * .022]); }
    c.set('khan', [S(t * 1.3) * 5 * q, S(t * .9) * 9 * q, (S(t * 1.3 - .8) * 6 + ngo * 7) * q], null, [1, 1 + S(t * 1.3 + .6) * .04 * q, 1]);
    c.set('soiT', [S(t * 1.1) * 7 * q, S(t * .7) * 22 * q, S(t * 1.4) * 8 * q], null, [1 - S(t * 1.6) * .05 * q, 1 + S(t * 1.6) * .1 * q, 1 - S(t * 1.6) * .05 * q]); c.set('soiP', [S(t * 1.2 + 2) * 6 * q, S(t * .8 + 1) * 20 * q, S(t * 1.5 + 1) * 8 * q], null, [1 - S(t * 1.7 + 2) * .05 * q, 1 + S(t * 1.7 + 2) * .1 * q, 1 - S(t * 1.7 + 2) * .05 * q]);
    return;
  }
  const cui = muot((u - .56) / .08) * (1 - muot((u - .84) / .1)), thoi = xung(u, .66, .84), hong = muot((u - .68) / .08) * (1 - muot((u - .8) / .19)); // cúi, thổi phù, than hồng lên rồi dịu dần
  c.set('dau', [(cui * 11 + thoi * 3 + S(t * 1.6) * .9 - xung(u, .58, .68) * 6) * q, nhin * 17 * (1 - cui) * q, -nhin * 7 * (1 - cui) * q]); c.set('than', [(cui * 3 + S(t * 1.6 - .5) * .6) * q, nhin * 3 * (1 - cui) * q, S(t * .8) * 1.1 * q]);
  const no = 1 + (hong * .07 + S(t * 8) * .012 * hong) * q; c.set('hon', [-hong * 4 * q, S(t * .43 + .4) * 3 * q, 0], null, [no, no, no]);
  c.set('tayT', [(S(t * 1.6) * 1.2 - hong * 3) * q, hong * 2.5 * q, (S(t * 1.6) * .8 + hong * 2) * q]); c.set('tayP', [(S(t * 1.6) * 1.2 - hong * 3) * q, -hong * 2.5 * q, (-S(t * 1.6) * .8 - hong * 2) * q]);
  // mũi chân nhịp nhịp trong lúc ngồi nhìn
  const nhip = Math.max(0, S(t * 3.2)) * xung(u, .12, .46) * q; c.set('chanT', [-nhip * 7, 0, 0]); c.set('chanP', [0, 0, 0]);
  // lửa đất: mỗi cụm vươn lên xẹp xuống một nhịp riêng, ngả qua lại, bùng lên lúc thổi than
  if (c.co('luaG')) [['luaG', 0, 1], ['luaT', 1.7, 1], ['luaP', 3.1, -1], ['luaT2', 4.4, 1], ['luaP2', 5.6, -1], ['luaS', 2.4, 1]].forEach(([ten, g, d]) => { const a = S(t * 5.3 + g) * .6 + S(t * 8.7 + g * 2.3) * .4, n = (a * .07 + hong * .14) * q; c.set(ten, [(S(t * 3.1 + g) * 2.5 - hong * 3) * q, S(t * 2.3 + g) * 3 * q, (S(t * 4.1 + g) * 4 - d * hong * 2) * q], null, [1 - n * .35, 1 + n, 1 - n * .2]); });
};
