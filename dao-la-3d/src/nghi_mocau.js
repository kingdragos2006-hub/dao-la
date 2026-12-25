// ===== Mo Cau và hai nhánh: cử động lúc đứng chờ =====
// mocau: gió lùa qua tàu cau, lâu lâu quạt hai mép mo phành phạch. mocau1: bồng bềnh trên cơn lốc quay, hai quạt con phe phẩy. mocau2: đèn đung đưa, áo tơi xoè theo nhịp thở, lâu lâu hất nón liếc một cái
NGHI.mocau = (c, t, q) => {
  const s = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : s((u - a) / (b - a) * Math.PI), gio = (.55 + .45 * s(t * .55)) * q; // gió thổi từng cơn
  if (c.co('gio')) { // Quạt Mo
    const n = s(t * 2.1), u = t % 5.6, vay = xung(u, .2, 1.7) * q, p = s(t * 13) * vay; // vẫy quạt thật mạnh một hồi rồi thôi
    c.set('gio', [0, -(t * 150 % 360), s(t * 1.7) * 2.5], null, [1 + s(t * 5) * .03, 1 + s(t * 3.3) * .1, 1 + s(t * 5) * .03]); c.set('than', [s(t * 1.05) * 2 * q, s(t * .7) * 7 * q, s(t * 1.05 + 1) * 3.4 * q], [0, (.03 + n * .035) * q, 0]);
    c.set('tayT', [-14 * vay, 0, 3 * n * q + 12 * vay]); c.set('tayP', [-14 * vay, 0, -3 * n * q - 12 * vay]); c.set('quatT', [p * 16, s(t * 2.1 + .5) * 14 * q, s(t * 2.1 - .4) * 7 * q]); c.set('quatP', [-p * 16, s(t * 2.1 - .6) * 14 * q, s(t * 2.1 + .5) * 7 * q]);
    c.set('chanT', [0, s(t * 2.4) * 30, 0], [0, Math.abs(s(t * 2.4)) * .03 * q, 0]); c.set('chanP', [0, s(t * 2.4 + 2) * 30, 0], [0, Math.abs(s(t * 2.4 + 2)) * .03 * q, 0]); c.set('khan', [s(t * 3.1) * 9 * gio + 8 * vay, s(t * 2.2) * 8 * gio, s(t * 4.3) * 7 * gio]); c.set('toc', [s(t * 2.6) * 5 * gio, 0, s(t * 3.4) * 7 * gio]);
  } else if (c.co('den')) { // Mo Áo Tơi
    const u = t % 6.8, hat = xung(u, .5, 1.9) * q, l = s(t * 1.8);
    c.set('den', [s(t * 1.8 + .9) * 8 * q, 0, l * 13 * q]); c.set('tayT', [0, 0, s(t * 1.8 - .7) * 2.6 * q]); c.set('tayP', [0, 0, s(t * 1.2) * 1.4 * q]); c.set('than', [0, s(t * .6) * 3 * q, s(t * .9) * 1.8 * q]);
    c.set('dau', [(s(t * 2.3 - .6) * 1.2 - 6 * hat) * q, (s(t * .6) * 6 + 12 * hat) * q, 4 * hat]); c.set('non', [-9 * hat + s(t * 1.8 - .5) * 1.4 * q, 0, s(t * 1.2 + .4) * 1.6 * q], [0, .03 * hat, 0]);
    [['ao1', 0, .03], ['ao2', .7, .04], ['ao3', 1.4, .05]].forEach(([k, tre, b]) => { const x = 1 + (s(t * 2.3 - tre) * b * .55 + gio * s(t * 4.1 - tre * 1.6) * b * .4) * q; c.set(k, [s(t * 1.8 - tre) * 1.5 * q, s(t * 1.2 - tre) * 3 * q, s(t * 1.8 - tre) * 1.6 * q], null, [x, 1, x]); });
  } else { // Mo Cau
    const u = t % 5.2, vo = xung(u, .3, 1.5) * q, p = Math.abs(s(u * 8.4)) * vo; // phành phạch: mở ra khép vào mấy cái
    c.set('tayT', [0, -10 * p, 34 * p + (1 + s(t * 2.3)) * 1.6 * q]); c.set('tayP', [0, 10 * p, -34 * p - (1 + s(t * 2.3)) * 1.6 * q]); c.set('goc', null, null, [1 - .03 * p, 1 + s(t * 2.3) * .02 * q + .05 * p, 1 - .03 * p]);
    c.set('laT', [s(t * 1.9) * 4 * gio, s(t * 1.3) * 5 * gio, s(t * 2.7) * 7 * gio + 9 * p]); c.set('laP', [s(t * 1.9 + .6) * 4 * gio, s(t * 1.3 + .4) * 5 * gio, s(t * 2.7 + .9) * 7 * gio - 9 * p]); c.set('laS', [s(t * 2.5 + 1.6) * 7 * gio - 8 * p, s(t * 1.4) * 5 * gio, 0]); c.set('bup', [s(t * 2.1) * 6 * gio, 0, s(t * 2.9 + .3) * 8 * gio]); c.set('toc', [0, s(t * .8) * 6 * q, 0]);
    c.set('dau', [(s(t * 2.3 - .6) * 1.6 - 3 * p) * q, s(t * .6) * 7 * q, s(t * 1.15) * 2.4 * q]); c.set('chanT', [-10 * Math.max(0, s(t * 1.15)) * q, 0, 0]); c.set('chanP', [-10 * Math.max(0, -s(t * 1.15)) * q, 0, 0]);
  }
};
