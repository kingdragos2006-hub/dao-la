// ===== Ông Bình Vôi lúc đứng chờ: lắc lư như cái bình đặt chưa vững, râu ria đung đưa, vểnh ria, lâu lâu lấy que vôi gõ cốc cốc lên quai cho vôi rung =====
// dau là cả cái bình; que xoay x âm, z dương là ngả đầu que vào quai; riaT, riaP vểnh lên bằng z dương / âm; voi phồng xẹp
NGHI.voi = (c, t, q) => {
  const S = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : S((u - a) / (b - a) * Math.PI), mem = (u, a, b) => { u = Math.min(1, Math.max(0, (u - a) / (b - a))); return u * u * (3 - 2 * u); }, u = t * .12 % 1;
  // gõ: đưa que lại gần quai, gõ ba cái, rồi thu về
  const gan = mem(u, .52, .58) * (1 - mem(u, .72, .79)) * q, go = (xung(u, .585, .62) + xung(u, .625, .66) + xung(u, .665, .7)) * q, vang = [.6, .64, .68].reduce((s, g) => s + (u > g ? Math.exp(-(u - g) * 60) : 0), 0) * q, rung = S(t * 46) * vang;
  // lắc lư: nghiêng theo một vòng tròn nhỏ, chậm rãi kiểu ông già
  const a = t * 1.25; c.set('than', [0, 0, 0]); c.set('dau', [S(a) * 2.2 * q - go * 1.5, S(t * .5) * 5 * q, Math.cos(a) * 2.6 * q - gan * 2.5 + rung * .9], [0, Math.abs(S(a)) * .008 * q, 0]);
  // râu dài đi trễ hơn mặt; ria vểnh từng đợt như đang ngẫm nghĩ
  const ngam = xung(u, .12, .3) * q, v = S(t * 7) * ngam; c.set('rau', [S(a - .9) * 5 * q - ngam * 6 + rung * 2, 0, Math.cos(a - .9) * 6 * q + S(t * .5 - .8) * 5 * q]);
  c.set('riaT', [0, 0, S(a - .5) * 2 * q + ngam * 7 + v * 5 + rung * 2]); c.set('riaP', [0, 0, -S(a - .2) * 2 * q - ngam * 7 + v * 5 - rung * 2]);
  // cục vôi: thở nhẹ; bị gõ thì nảy lên
  const th = S(t * 1.9) * q; c.set('voi', null, null, [1 + th * .006 + vang * .03, 1 + th * .012 + vang * .07, 1 + th * .006 + vang * .03]);
  // tay trái cầm que, tay phải buông thõng, lúc ngẫm thì đưa lên gần râu
  c.set('tayT', [S(t * 1.25 - .4) * 2.5 * q - gan * 5, 0, S(t * 1.25) * 2 * q + gan * 3]); c.set('que', [S(t * 1.25 - 1) * 3 * q - gan * 9 + go * -7, 0, S(t * .9) * 2.5 * q + gan * 5 + go * 6]);
  c.set('tayP', [S(t * 1.25 + 1) * 3 * q - ngam * 34, ngam * 16, -S(t * 1.25) * 2.5 * q + S(t * 3.2) * ngam * 4]);
};
