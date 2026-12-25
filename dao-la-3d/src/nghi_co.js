// ===== Cò: lúc chờ đứng co một chân, lâu lâu đổi chân (chới với vỗ nhẹ hai cánh), ngửa cổ gõ mỏ lách cách =====
// Cò Quai Thao vừa đứng một chân vừa múa cánh; Cò Gánh Gạo thì dồn chân nhún theo nhịp gánh. Quai thao và thúng luôn buông thẳng xuống đất.
// Đang chạy, đang nhảy hay đang bị hàm đánh điều khiển chân thì tự buông chân xuống.
NGHI.co = (c, t, q) => {
  const s = Math.sin, k_ = (v, a, b) => v < a ? a : v > b ? b : v, em = (a, b, v) => { v = k_((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, vom = (u, a, b, d) => em(a, a + d, u) * (1 - em(b - d, b, u)); // vom: lên ở a, giữ, xuống ở b
  const g = c.g.position, m = c.coNho || (c.coNho = { t, x: g.x, z: g.z, yen: 1, di: 0, pha: 0, bay: 0 }), dt = k_(t - m.t, .001, .05), v = Math.min(Math.hypot(g.x - m.x, g.z - m.z) / dt, 12), A = ten => c.k[ten] == null ? [0, 0, 0] : c.A[c.k[ten]].r, bam = n => Math.min(1, dt * n);
  m.t = t; m.x = g.x; m.z = g.z; const bay = g.y > .08 ? 1 : 0, chan = ['chanT', 'chanP', 'goiT', 'goiP'].some(n => Math.abs(A(n)[0]) + Math.abs(A(n)[2]) > 1.5), ban = bay || chan || v > .3;
  m.yen += ((ban ? 0 : q) - m.yen) * bam(ban ? 22 : 3); m.bay += (bay - m.bay) * bam(16); m.di += ((bay || chan ? 0 : k_(v / 1.6, 0, 1)) - m.di) * bam(18); m.pha += Math.min(v * 7, 30) * dt;
  const y = m.yen, buoc = s(m.pha) * m.di, gap = [Math.max(0, Math.cos(m.pha)) * m.di, Math.max(0, -Math.cos(m.pha)) * m.di];
  // gõ mỏ: ngửa cổ, hàm dưới đánh lia lịa
  const u = t * .1 % 1, go = vom(u, .3, .42, .025) * y, ngo = vom(u, .72, .9, .05) * y, ham = go * Math.abs(s(t * 24)) * 17;
  c.set('ham', [ham + 1.5 * (1 + s(t * 2.3)) * q, 0, 0]); c.set('duoi', [s(t * 2.1) * 4 * q - go * 10, s(t * 2.6) * 8 * q, 0]);
  if (c.co('ganh')) { // gánh gạo: dồn chân, đòn gánh nhún, hai thúng đánh đưa trễ nhịp
    const n = t * 1.9, l = s(n), nh = Math.abs(l), h = Math.max(m.di, .001), nay = s(n * 2 - 1.1) * q * (1 - m.di) + s(m.pha * 2 - 1.1) * 1.6 * m.di;
    c.set('than', [s(t * 1.15) * .8 * q, 0, l * 2 * y + buoc * 2.5], [-l * .022 * y, -nh * .012 * y + Math.abs(s(m.pha)) * .03 * m.di, 0]); const zg = -l * 3.2 * y - buoc * 4; c.set('ganh', [0, buoc * 3, zg], [0, nay * .014, 0]);
    const nga = A('than')[2] + A('ganh')[2] + A('goc')[2] + zg + l * 2 * y, cui = A('than')[0] + A('goc')[0] + A('ganh')[0];
    for (const [i, x] of [['T', 1], ['P', -1]]) c.set('thung' + i, [s(n - .9) * 5 * q * (1 - m.di) - k_(cui, -60, 60) + s(m.pha * 2 + x) * 9 * m.di, 0, s(n - .6) * 3.4 * q - k_(nga, -70, 70)], [0, nay * .02 - x * l * .008 * y, 0]);
    const kT = Math.max(0, l) * y, kP = Math.max(0, -l) * y, xo = m.bay; c.set('chanT', [-15 * kT + buoc * 24 + 20 * xo, 0, 0]); c.set('goiT', [28 * kT + gap[0] * 40 + 24 * xo, 0, 0]); c.set('chanP', [-15 * kP - buoc * 24 + 20 * xo, 0, 0]); c.set('goiP', [28 * kP + gap[1] * 40 + 24 * xo, 0, 0]);
    c.set('dau', [-go * 9 + s(n * 2) * .9 * q + ngo * 5, ngo * 12 * s(t * 1.1), 0]); c.set('so', [-go * 9 - ngo * 2, ngo * 16 * s(t * 1.1), -l * 2 * y]); c.set('khan', [4 + s(t * 2.2) * 5 * q + Math.min(v * 5, 26), 0, s(t * 1.7) * 4 * q]); c.set('tayT', [0, 0, 2 + nh * 3 * q]); c.set('tayP', [0, 0, -2 - nh * 3 * q]); return;
  }
  // đứng một chân: nửa đầu chu kỳ co chân trái, nửa sau co chân phải, giữa hai lần thì chới với
  const w = t * .07 % 1, cT = vom(w, .03, .47, .045) * y, cP = vom(w, .53, .97, .045) * y, lech = cT - cP, cho = (1 - Math.max(cT, cP) / Math.max(y, .01)) * y, rung = s(t * 1.7) * .7 + s(t * 2.9) * .3, xo = m.bay, mua = c.co('quaiT') ? 1 : 0, r = t * 1.25;
  c.set('chanT', [-64 * cT + buoc * 30 + 26 * xo, 0, -3 * cT]); c.set('goiT', [122 * cT + gap[0] * 55 + 30 * xo + s(t * 2.2) * 3 * cT, 0, 0]); c.set('chanP', [-64 * cP - buoc * 30 + 26 * xo, 0, 3 * cP]); c.set('goiP', [122 * cP + gap[1] * 55 + 30 * xo + s(t * 2.2) * 3 * cP, 0, 0]);
  const nz = lech * 2.5 + rung * 1.5 * y + buoc * 3; c.set('than', [s(t * 1.15) * .8 * q + go * -4, mua * s(r * .5) * 9 * y, nz], [-lech * .07, Math.abs(s(m.pha)) * .04 * m.di - cho * .012, 0]); // người dồn sang chân trụ
  const cx = -go * 11 + s(t * 2.3 - .6) * 1.2 * q + ngo * 7 + buoc * 4, sx = -go * 9 - ngo * 3, sy = ngo * 24 * s(t * .9) + s(t * .6) * 4 * q; c.set('dau', [cx, sy * .35, 0]); c.set('so', [sx, sy * .65 - mua * s(r * .5) * 7 * y, -nz * .8 + mua * s(r) * 5 * y]);
  if (mua) { // múa: hai cánh đưa sóng so le, quai thao và dải yếm đưa trễ theo
    c.set('tayT', [s(r + 1.1) * 7 * q, Math.cos(r) * 11 * q, (-6 + s(r) * 13) * q + cho * s(t * 13) * 5]); c.set('tayP', [s(r + 2.6) * 7 * q, s(r) * 11 * q, (-4 - s(r - .5) * 14) * q - cho * s(t * 13) * 5]);
    const nga = A('dau')[2] + A('non')[2] + A('than')[2] + A('so')[2] + s(r) * 5 * y, cui = A('dau')[0] + A('non')[0] + A('than')[0] + A('so')[0] + cx + sx; for (const n of ['quaiT', 'quaiP']) c.set(n, [s(r - 1.2) * 5 * q - k_(cui, -75, 75) + Math.min(v * 5, 30), 0, s(r - 1) * 9 * q - k_(nga, -70, 70)]);
    c.set('non', [s(r - .4) * 2 * q + go * 3, 0, s(r - .5) * 2.5 * q]); c.set('dai', [Math.min(v * 6, 34) + s(t * 1.9) * 4 * q, 0, s(r - .8) * 7 * q]);
  } else { // nón lá xộc xệch theo cổ; đổi chân thì vỗ cánh lấy thăng bằng
    const vo = cho * (1 - m.di) * (10 + Math.abs(s(t * 11)) * 16), th = (2 + s(t * 2.3) * 2) * q + go * 6 + vo; c.set('tayT', [0, 0, th]); c.set('tayP', [0, 0, -th]); c.set('non', [s(t * 2.3 - 1.4) * 1.6 * q + go * 3 - ngo * 3, 0, s(t * 1.7 - .8) * 2.2 * q + cho * s(t * 9) * 3]);
  }
};
