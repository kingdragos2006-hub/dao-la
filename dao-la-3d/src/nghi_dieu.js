// ===== Diều: lúc đứng chờ thì bập bềnh đón gió, cánh vỗ nhẹ, lâu lâu ống sáo ngân một hồi =====
NGHI.dieu = (c, t, q) => {
  const s = Math.sin, gio = s(t * 1.1) + .4 * s(t * 2.7 + 1), k = (t * .16) % 1, tut = (k > .7 && k < .92 ? s((k - .7) / .22 * Math.PI) : 0) * q, rung = s(t * 31) * tut; // tut: đang ngân sáo
  // lượn: dâng lên hạ xuống chậm, dạt ngang rồi nghiêng theo gió như diều no gió; đuôi vẫn chạm đất
  c.set('than', [(s(t * 1.45) * 3 - tut * 5) * q, s(t * .7) * 5 * q, -gio * 4.5 * q], [gio * .035 * q, (.045 + s(t * 1.45) * .045 + tut * .05) * q, 0]);
  c.set('dau', [s(t * 1.45 - .8) * 2 * q - tut * 7, s(t * .6) * 4 * q, 0]);
  // con diều mỏng: đội mình đứng yên thì xoay thêm một chút cho máy thấy lưng rõ hơn, rời chỗ đi đánh thì trả về nhìn thẳng
  c.dieuXoay = (c.dieuXoay || 0) + ((!c.side && Math.abs(c.yaw - c.nha.yaw) < 2 && Math.hypot(c.g.position.x - c.nha.x, c.g.position.z - c.nha.z) < .05 ? 16 * q : 0) - (c.dieuXoay || 0)) * .12; c.set('goc', [0, c.dieuXoay, 0]);
  // hai cánh vỗ mềm, mép cánh rung rung khi gió mạnh
  const v = s(t * 2.9 - .6) * 6 * q, r = s(t * 11) * Math.max(0, gio) * 1.6 * q; c.set('tayT', [0, v * .9 + r, v + r + tut * 10]); c.set('tayP', [0, -v * .9 - r, -v + r - tut * 10]);
  // ống sáo rung lên, miệng tròn ra khi ngân
  c.set('sao', [0, 0, rung * 1.6 - gio * 1.2 * q], null, [1 + tut * .05, 1 + rung * .03 + tut * .04, 1 + tut * .08]); c.set('ham', null, null, [1 + tut * .32, 1 + tut * .42, 1]);
  // đuôi lụa, đuôi én, xích giấy phất theo gió
  c.set('chanT', [s(t * 2.2) * 3 * q, s(t * 1.6) * 9 * q, 0]); c.set('chanP', [s(t * 2.2 + 1.4) * 3 * q, s(t * 1.6 + .9) * 9 * q, 0]);
  if (c.co('duoi2')) { c.set('duoi', [0, s(t * 1.3) * 5 * q, 0]); c.set('duoi2', [s(t * 2.4) * 5 * q, s(t * 1.3 - .9) * 12 * q, (4 + s(t * 2.4 - .7) * 7) * q]); } else c.set('duoi', [s(t * 1.45 - 1.2) * 6 * q, 0, gio * 5 * q]);
};
