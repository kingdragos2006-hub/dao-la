// ===== Ve Rè, Ve Sấm, Ve Kẹo Kéo: cứ chừng bốn giây lại rè một tràng =====
// Rè: cánh rung tít, màng loa đập phình ra, râu run, bụng thót lại. Ve Kẹo Kéo thì lúc nào cũng nhún theo nhịp, há miệng hát và đưa mic. Khớp nào dáng đó không có thì c.set tự bỏ qua.
NGHI.vere = (c, t, q) => {
  const s = Math.sin, keo = c.co('thung'), u = t * .24 % 1, mem = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, re = mem(.5, .56, u) * (1 - mem(.8, .9, u)) * q, lay = mem(.4, .48, u) * (1 - mem(.5, .56, u)) * q; // lay: hít hơi lấy đà, re: đang rè
  const nhip = (t * 1.9 + .15) % 1, dap = Math.exp(-nhip * 5) * q, dua = s(t * 1.9 * Math.PI) * q; // nhịp trống: 1,9 cái một giây, người đưa sang hai bên theo từng cặp nhịp
  const rung = s(t * 71) * re, mo = 13 * re + (s(t * 1.7) * 2.5 + 2) * q - 6 * lay + (keo ? dap * 7 : 0);
  // cánh: thường thì phập phồng nhẹ, rè thì xoè ra rồi rung
  c.set('canhT', [0, rung * 3, mo + rung * 5]); c.set('canhP', [0, -rung * 3, -mo - rung * 5]); c.set('canhT2', [0, rung * -3, -mo * .7 + rung * 5]); c.set('canhP2', [0, rung * 3, mo * .7 - rung * 5]);
  // loa đập, vệt tiếng (hoặc nốt nhạc) nảy ra theo
  const pl = 1 + (keo ? dap * .1 : re * (.1 + .07 * s(t * 39)) - lay * .05), pl2 = keo ? 1 + Math.exp(-((nhip + .5) % 1) * 5) * .1 * q : pl; c.set('loaT', null, null, [pl, pl, pl]); c.set('loaP', null, null, [pl2, pl2, pl2]);
  if (keo) { c.set('songT', [0, s(t * 1.3) * 20, s(t * 1.9 * Math.PI) * 12 * q], [s(t * .9) * .03, s(t * 2.1) * .06 + dap * .05, 0]); c.set('songP', [0, s(t * 1.3 + 2) * 20, s(t * 1.9 * Math.PI + 1) * 12 * q], [s(t * .9 + 2) * .03, s(t * 2.1 + 2) * .06 + dap * .05, 0]); }
  else { const k = .82 + re * (.3 + .14 * s(t * 26)) + s(t * 2) * .03; c.set('songT', null, null, [k, k, k]); c.set('songP', null, null, [k, k, k]); }
  const r = s(t * 53) * 4 * re; c.set('rauT', [s(t * 1.1) * 5 + 10 * lay, 0, r + s(t * 1.4) * 4 - dua * 3]); c.set('rauP', [s(t * 1.1 + .6) * 5 + 10 * lay, 0, r - s(t * 1.4 + .5) * 4 - dua * 3]);
  if (!keo) { // hít một hơi, ngửa mặt ra rồi rè
    c.set('duoi', [5 * lay - 7 * re + s(t * 47) * 1.6 * re, s(t * 1.3) * 6 * q, 0]); c.set('than', [-4 * lay + 3 * re, s(t * .6) * 3 * q, s(t * 1.15) * 1.4 * q]); c.set('dau', [6 * lay - 9 * re + s(t * 2.3) * 1.2 * q, s(t * .6) * 5 * q, s(t * 1.15 + .4) * 2 * q]);
    c.set('tayT', [-14 * re, 0, s(t * 2.3) * 2.5 + 16 * re]); c.set('tayP', [-14 * re, 0, -s(t * 2.3) * 2.5 - 16 * re]); return;
  }
  // hát dạo: thùng nảy theo trống, người lắc lư, tay phải vỗ mép thùng, tay trái đưa mic, miệng mở theo câu
  const cau = (.55 + .45 * s(t * 5.3) * s(t * 2.1 + 1)) * q; c.set('thung', [0, 0, dua * 1.3], [0, dap * .022, 0], [1 + dap * .012, 1 - dap * .02, 1 + dap * .012]); c.set('than', [-2 * q - 4 * re, dua * 6, dua * -5]); c.set('dau', [-3 * q - 8 * re + dap * 4, dua * 4, dua * -5]);
  c.set('mom', null, null, [1 + .06 * re, .6 + .4 * Math.max(cau, re) + (1 - q) * .4, 1]); c.set('tayT', [-3 * re, dua * 3, dua * 2 + 4 * re]); c.set('tayP', [-(1 - nhip) * nhip * 40 * q, 0, 0]); c.set('chanT', [dua * 4, 0, 0]); c.set('chanP', [dua * 4, 0, 0]);
};
