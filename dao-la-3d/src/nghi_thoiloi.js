// ===== Thòi Lòi: cử động lúc đứng chờ =====
// Vỗ vây xuống bùn hai cái (lúc tay này lúc tay kia), rồi cụp cái trên lưng xuống và bật phựt lên. Dáng 0: vây lưng xoè rung rung; dáng 1: buồm no gió; dáng 2: xốc lại mẻ lưới, khăn bay.
NGHI.thoiloi = (c, t, q) => {
  const s = Math.sin, k01 = v => v < 0 ? 0 : v > 1 ? 1 : v, mem = v => { v = k01(v); return v * v * (3 - 2 * v); }, vong = t / 6.2, u = (vong - Math.floor(vong)) * 6.2, le = Math.floor(vong) % 2;
  // cụp từ từ (0..1), bật lên thật nhanh, rồi rung tắt dần
  const cup = mem((u - 3.7) / .7) * (1 - mem((u - 4.75) / .11)), x = u - 4.8, rung = x > 0 ? Math.exp(-x * 3.6) * s(x * 24) : 0, bat = x > 0 ? Math.exp(-x * 4) * k01(x * 14) : 0;
  // vỗ vây: nhấc lên rồi đập xuống, hai nhịp
  const vo = a => { const v = (u - a) / .46; return v < 0 || v > 1 ? 0 : v < .62 ? mem(v / .62) : 1 - mem((v - .62) / .2); }, nhac = Math.max(vo(1.1), vo(1.6)) * q, dap = [1.47, 1.97].reduce((m, a) => m + (u > a ? Math.exp(-(u - a) * 11) * k01((u - a) * 40) : 0), 0) * q, h = s(t * 2.3) * 1.6 * q;
  const N = [-34 * nhac, 0, 15 * nhac], Y = [0, 0, 0]; c.set('tayT', le ? [N[0], 0, N[2] + h] : [Y[0], 0, h]); c.set('tayP', le ? [Y[0], 0, -h] : [N[0], 0, -N[2] - h]);
  const ng = le ? 1 : -1; c.set('than', [(s(t * 1.15) * .8 - 2.2 * nhac + 2.6 * dap + 2.4 * cup - 3 * bat) * q, s(t * .7) * 2.4 * q, (s(t * 1.15 + 1) * 1.3 + ng * 2.2 * nhac) * q], [0, (.012 * nhac - .018 * dap - .02 * cup + .035 * bat) * q, 0]);
  c.set('dau', [(s(t * 2.3 - .6) * 1.3 + 3.5 * cup - 7 * bat + 2 * dap) * q, (s(t * .6) * 7 + ng * 6 * nhac) * q, s(t * .9) * 1.6 * q]);
  c.set('duoi', [6 * bat * q, (s(t * 2.6) * 9 + rung * 20) * q, 0]);
  if (c.evo === 1) { const no = (.5 + .5 * s(t * 1.1) * s(t * .47 + 1)) * (1 - cup * .9) + bat * .9; c.set('vay', [(s(t * 1.7) * 1.6 + 7 * cup) * q, (s(t * 1.3) * 5 - 6 * cup + rung * 9) * q, (s(t * 1.3 + .7) * 2.4 + rung * 4) * q], null, [1 + (no * .55 - .12) * q, 1, 1 + (no * .03 - .06 * cup) * q]); }
  else if (c.evo === 2) { const xoc = bat; c.set('vay', [(s(t * 1.5) * 1.8 + 5 * cup - 5 * xoc) * q, s(t * .8) * 2 * q, (s(t * 1.5 + 1) * 2.4 + rung * 7) * q], [0, (-.012 * cup + .06 * xoc) * q, 0], [1 + (s(t * 1.5 + .5) * .015 + rung * .05) * q, 1 - rung * .035 * q, 1 + (s(t * 1.5) * .015 + rung * .05) * q]); c.set('khan', [s(t * 5.3) * 7 * q, (s(t * 4.1) * 9 + rung * 16) * q, (s(t * 5.3 + 1) * 6 - 10 * xoc) * q]); }
  else c.set('vay', [(s(t * 3.1) * 1.8 - 34 * cup + rung * 15) * q, (s(t * 1.7) * 2.5 + rung * 7) * q, s(t * 2.2) * 2 * q], null, [1, 1 - (.34 * cup - .1 * bat) * q, 1 - (.1 * cup - .08 * bat) * q]);
};
