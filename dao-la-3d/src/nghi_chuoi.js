// ===== Bắp Chuối, Buồng Chuối, Kem Chuối: cử động lúc đứng chờ =====
// Chừng sáu giây một lần: bắp non thụp xuống rồi nhú bật lên; buồng chuối xù bờm như sư tử; que kem rùng mình vì lạnh. Khớp dáng nào không có thì c.set tự bỏ qua.
NGHI.chuoi = (c, t, q) => {
  const S = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : S((u - a) / (b - a) * Math.PI) ** 2, u = t * .165 % 1, h = S(t * 2.3) * q, bom = c.co('bom'), kem = c.co('mu');
  const lay = xung(u, .5, .66) * q, bat = xung(u, .62, .8) * q; // lấy đà, bật lên
  if (kem) { // đứng một que nên cứ chao chao; rùng mình thì tay ôm lại, nhánh sương rung bần bật, băng chảy dài ra rồi co lên
    const lanh = xung(u, .5, .78) * q, r = S(t * 41) * lanh, cham = S(t * 1.05);
    c.set('goc', null, null, [1 - h * .008, 1 + h * .012 - lanh * .02, 1 - h * .008]); c.set('than', [S(t * .8 + 1) * 1.6 * q, r * 2.4, cham * 3.4 * q + r * 1.3]); c.set('dau', [2.5 * lanh + S(t * 1.3) * 1.2 * q, S(t * .6) * 4 * q, -cham * 1.8 * q]);
    c.set('tayT', [-26 * lanh, 0, -cham * 7 * q + 3 * h - 13 * lanh + r * 4]); c.set('tayP', [-26 * lanh, 0, -cham * 7 * q - 3 * h + 13 * lanh - r * 4]);
    c.set('mu', null, null, [1 + lanh * .012, 1 + S(t * 1.5) * .035 * q - lanh * .05, 1 + lanh * .012]); c.set('suong', [S(t * 47) * 5 * lanh, 0, S(t * 53) * 5 * lanh + cham * 1.5 * q]); c.set('que', null); return;
  }
  const rung = S(t * 26) * bat, k = 1 + h * .02 - lay * (bom ? .06 : .13) + bat * (bom ? .04 : .12), n = 1 / Math.sqrt(k); c.set('goc', null, null, [n, k, n]);
  c.set('cuong', [S(t * 2.1 - .8) * 4 * q + lay * 10 - bat * 9, 0, S(t * 1.5 - .7) * (bom ? 2 : 6) * q + rung * (bom ? 2 : 9)]);
  if (bom) { // bờm vàng và bờm xanh lắc ngược nhau, xoè to ra lúc xù; áo lá phất nhẹ
    const x = 1 + bat * .13 - lay * .05; c.set('bom', [S(t * 2.3 - .7) * 1.6 * q + lay * 6 - bat * 5, S(t * 1.2) * 2.5 * q, rung * 7], null, [x, x, 1]); c.set('bom2', [S(t * 2.3 - 1.4) * 2.2 * q + lay * 5 - bat * 8, -S(t * 1.2) * 2.5 * q, -rung * 6], null, [x, x, 1]);
    c.set('ao', [S(t * 1.7) * 2.2 * q + 3 * q + bat * 13, S(t * 1.1) * 2.5 * q, S(t * 1.35 + 1) * 1.8 * q + rung * 2]); c.set('dau', [S(t * 2.3 - .6) * 1.2 * q + lay * 7 - bat * 7, S(t * .6) * 5 * q + rung * 3, 0]); c.set('tayT', [0, 0, h * 2.4 + bat * 24]); c.set('tayP', [0, 0, -h * 2.4 - bat * 24]); return;
  }
  // bắp non: tóc mái chuối đung đưa trễ một nhịp, hai lá tay phe phẩy, bật lên thì vung cả hai
  c.set('mai', [S(t * 2.3 - 1.2) * 1.5 * q - bat * 5, S(t * 1.5) * 3.2 * q + rung * 4, 0]); c.set('dau', [S(t * 2.3 - .6) * 1.2 * q + lay * 9 - bat * 6, S(t * .6) * 5 * q, S(t * 1.5) * 1.5 * q]); const vay = S(t * 3.4) * 7 * q; c.set('tayT', [0, vay, h * 3 + 5 * q - lay * 14 + bat * 42]); c.set('tayP', [0, vay, -h * 3 - 5 * q + lay * 14 - bat * 42]);
};
