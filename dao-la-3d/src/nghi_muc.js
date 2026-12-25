// ===== Mực Nghiên, Mực Ông Đồ, Mực Một Nắng: cử động lúc đứng chờ =====
// muc: vây lượn sóng, cây bút vẽ vời trong không khí, chừng bảy giây thụt xuống nghiên rồi bật lên. muc1: gật gù vuốt câu, tay phải đưa bút từng nét, lâu lâu phóng một nét dài, hai câu đối đung đưa. muc2: phe phẩy quạt nan, mặt trời nhỏ xoay, lâu lâu ngả lưng đón nắng, kính loé một cái
NGHI.muc = (c, t, q) => {
  const s = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : s((u - a) / (b - a) * Math.PI), em = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
  // vây lượn: hai bên lệch nhau nửa nhịp, chóp mũ lắc theo trễ hơn một chút
  const vay = (k, l) => { c.set('vayT', [s(t * 3.1 - .9) * 5 * k, 0, s(t * 3.1) * 9 * k + l]); c.set('vayP', [s(t * 3.1 - .5) * 5 * k, 0, -s(t * 3.1 + .4) * 9 * k - l]); };
  if (c.co('but2')) { // Mực Ông Đồ
    const u = t * .135 % 1, lay = em(.5, .58, u) * (1 - em(.6, .65, u)) * q, net = em(.6, .67, u) * (1 - em(.78, .9, u)) * q, viet = q * (1 - Math.min(1, lay + net)); // lay: nhấc bút lấy hơi, net: phóng nét dài
    vay(.8 * q, 8 * lay); c.set('than', [(-3 * lay + 5 * net) + s(t * 1.15) * .8 * q, s(t * .6) * 3 * q + 7 * lay - 9 * net, s(t * 1.15 + 1) * 1.5 * q]);
    c.set('dau', [(s(t * 1.9) * 2.6 + 1) * q - 5 * lay + 5 * net, s(t * .6 + .5) * 5 * q + 5 * net, s(t * .95) * 2.4 * q]); c.set('chop', [s(t * 1.9 - .8) * 5 * q, 0, -s(t * .95 - .7) * 8 * q - net * 6]);
    c.set('rau', [s(t * 1.9 - 1) * 5 * q + 8 * lay - 6 * net, 0, s(t * 1.3) * 5 * q - 7 * net]);
    // tay phải viết: nét ngang nét sổ lặt vặt, rồi một nét dài kéo chéo xuống
    c.set('tayP', [s(t * 3.3) * 4 * viet - 26 * lay + 8 * net, s(t * 2.2) * 6 * viet + 8 * lay - 9 * net, s(t * 4.4) * 3 * viet - 24 * lay + 6 * net]); c.set('but2', [s(t * 3.3 + 1) * 9 * viet + 14 * lay - 16 * net, 0, s(t * 4.4 + 1.2) * 9 * viet - 18 * lay + 20 * net]);
    c.set('tayT', [0, 0, (1 + s(t * 1.9 + .4)) * 2.2 * q + 7 * net]); c.set('but', [s(t * 1.9) * 3 * q, 0, s(t * 1.2) * 4 * q - 6 * net]);
    // câu đối treo đòn: gió đưa, người quay thì văng theo trễ
    const vang = s(t * 7) * net * 5; c.set('lienT', [s(t * 1.7) * 3.5 * q + 4 * net, s(t * 1.1) * 7 * q, s(t * 1.35) * 2.6 * q + vang]); c.set('lienP', [s(t * 1.7 + .9) * 3.5 * q + 4 * net, s(t * 1.1 + 1.4) * 7 * q, s(t * 1.35 + .5) * 2.6 * q + vang]);
    for (const [k, g] of [['chanT', 0], ['chanP', 1.7]]) c.set(k, [0, s(t * 1.6 + g) * 5 * q, 0], [0, Math.max(0, s(t * 1.6 + g + .8)) * .012 * q, 0]); return;
  }
  if (c.co('gian')) { // Mực Một Nắng
    const u = t * .12 % 1, nga = em(.55, .63, u) * (1 - em(.86, .95, u)) * q, quat = q * (.35 + .65 * em(-.2, .5, s(t * .9))) * (1 - .85 * nga); // nga: ngả lưng đón nắng
    vay(.55 * q, 5 * nga); c.set('than', [-7 * nga + s(t * 1.1) * 1 * q, s(t * .55) * 4 * q, s(t * 1.1 + .6) * 2.4 * q]); c.set('dau', [-9 * nga + s(t * 1.1 - .5) * 1.6 * q, s(t * .55 + .4) * 5 * q - 7 * nga, s(t * 1.1) * 2.6 * q]); c.set('chop', [s(t * 1.1 - 1.2) * 4 * q, 0, -s(t * 1.1 - .8) * 6 * q]);
    c.set('tayT', [s(t * 7.4) * 4 * quat, 14 * quat, 5 * quat - 7 * nga]); c.set('quat', [s(t * 7.4 - .7) * 17 * quat, s(t * 7.4 - .4) * 13 * quat, 6 * quat - 14 * nga]); c.set('tayP', [s(t * 1.5) * 7 * q, 0, s(t * 1.1 - .9) * 5 * q - 16 * nga]);
    // mặt trời xoay tia, phập phồng, sáng to lên lúc nó đón nắng; ánh loé trượt trên mặt kính
    const n = 1 + s(t * 2.6) * .05 * q + nga * .16; c.set('nang', [0, s(t * .8) * 22 * q, -(t * 24 % 360)], [0, s(t * 1.7) * .012 * q, 0], [n, n, n]); c.set('mat', null, [s(t * 1.1 + 2) * .008 * q, 0, 0]);
    c.set('gian', [s(t * 1.1 - .8) * .8 * q, 0, -s(t * 1.1 - .3) * 1 * q]); for (const [k, g] of [['chanT', 0], ['chanP', 2.2]]) c.set(k, [0, s(t * 1.3 + g) * 3.5 * q, 0]); return;
  }
  // Mực Nghiên
  const u = t * .14 % 1, thut = em(.6, .7, u) * (1 - em(.8, .83, u)) * q, bat = u > .83 ? Math.exp(-(u - .83) * 34) * s((u - .83) * 90) * q : 0, ve = q * (1 - thut); // thut: lặn xuống mực, bat: nhô lên còn nảy mấy cái
  vay(q * (1 - .5 * thut), 26 * thut - 20 * bat); c.set('than', [s(t * 1.15) * 1.4 * q, s(t * .7) * 5 * ve + s(t * 17) * 1.6 * thut, s(t * 1.15 + 1) * 2.4 * ve], [0, -.14 * thut + .07 * bat + s(t * 1.6) * .012 * ve, 0], [1 + .05 * thut - .05 * bat, 1 - .05 * thut + .07 * bat, 1 + .05 * thut - .05 * bat]);
  c.set('dau', [s(t * 2.3 - .6) * 1.6 * q + 4 * thut - 6 * bat, s(t * .6) * 8 * ve, s(t * 1.15) * 2.6 * ve]); c.set('chop', [s(t * 2.3 - 1.4) * 5 * q - 12 * bat, 0, -s(t * 1.15 - .7) * 9 * ve + s(t * 17 - 1) * 4 * thut]);
  // tay trái vẽ một hình số tám, tay phải vẫy chào từng chặp; lúc lặn thì giơ cả hai tay lên khỏi mép nghiên
  const vay2 = em(.1, .8, s(t * .8)) * ve; c.set('tayT', [s(t * 2.4) * 5 * ve, s(t * 1.2) * 7 * ve, s(t * 2.4 + 1) * 4 * ve + 27 * thut + 9 * bat]); c.set('but', [s(t * 2.4 + .8) * 12 * ve, 0, s(t * 1.2 + .5) * 15 * ve - 12 * thut]); c.set('tayP', [0, 0, s(t * 6.2) * 7 * vay2 - 27 * thut - 9 * bat]);
  // tua vắt mép nghiên gõ nhịp thay nhau
  for (const [k, g] of [['chanT', 1], ['chanP', -1]]) c.set(k, [Math.max(0, s(t * 2.3) * g) * -4 * q, s(t * 1.1) * 2.5 * q, 0], [0, Math.max(0, s(t * 2.3) * g) * .02 * q + .02 * bat, 0]);
};
