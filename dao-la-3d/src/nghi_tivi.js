// ===== Tivi Lồi đứng chờ: đảo hai râu dò sóng, lâu lâu màn nhiễu, giật mình rung cả hộp rồi vặn núm chỉnh lại =====
// Khớp riêng: soc (hai vạch sóng, trôi theo y), mieng (miệng), num1, num2 (xoay quanh z), duoi (vòng dây điện). tayT, tayP là hai râu ăng ten
NGHI.tivi = (c, t, q) => {
  const S = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : S((u - a) / (b - a) * Math.PI), mem = (u, a, b) => { u = Math.min(1, Math.max(0, (u - a) / (b - a))); return u * u * (3 - 2 * u); }, u = t * .12 % 1; // tám giây một vòng
  const nhieu = xung(u, .5, .62), rung = S(t * 43) * nhieu * q, giat = xung(u, .61, .66) * q, do_ = xung(u, .08, .46) * q; // dò sóng, nhiễu, giật mình
  // râu: thường ngày nhịp nhịp so le; dò sóng thì cây trái chúi ra trước rồi vẽ vòng; nhiễu thì run; giật mình thì xoè
  c.set('tayT', [do_ * (24 + S(t * 3.1) * 14), 0, S(t * 1.7) * 3.5 * q - do_ * (6 + S(t * 3.1 + 1.6) * 12) + rung * 5 - giat * 16]);
  c.set('tayP', [S(t * 1.3 + 2) * 4 * q - do_ * 8, 0, S(t * 1.7 + 1.1) * 3.5 * q - do_ * 5 - rung * 5 + giat * 16]);
  // cả hộp nghiêng tai nghe sóng, rồi nảy lên một cái cho hết nhiễu
  c.set('dau', [S(t * 2.3 - .6) * .8 * q - giat * 5, (S(t * .6) * 4 + do_ * 5) * q, do_ * 4 + S(t * 1.15) * 1 * q + rung * 1.3], [0, giat * .05, 0]);
  c.set('than', [0, 0, 0], null, [1 + giat * .03, 1 - giat * .1, 1 + giat * .03]);
  // trên màn: vạch sóng trôi chậm, nhiễu thì nhảy; miệng run theo
  const tr = S(t * .9) * .022 * q; c.set('soc', null, [0, tr + S(t * 31) * .03 * nhieu * q, 0]); c.set('mieng', null, [rung * .016, S(t * 2.3) * .003 * q, 0], [1 + S(t * 4.6) * .03 * q + rung * .22, 1 + S(t * 4.6 + 1) * .08 * q + Math.abs(rung) * .5, 1]);
  // vặn núm: num1 lần từng nấc trong lúc dò, num2 vặn một cái sau khi nảy
  const nac = Math.floor(mem(u, .1, .46) * 5 + .001) / 5, truot = mem(u, .1, .46) * .4 + nac * .6; c.set('num1', [0, 0, -120 * (truot - mem(u, .8, .98)) * q]); c.set('num2', [0, 0, 70 * (mem(u, .68, .72) - mem(u, .9, .96)) * q]);
  c.set('duoi', [S(t * 1.9) * 2.5 * q - giat * 14, 0, S(t * 1.5) * 5 * q - rung * 6]);
};
