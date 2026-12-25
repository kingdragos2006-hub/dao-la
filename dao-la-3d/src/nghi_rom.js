// ===== Cây Rơm lúc đứng chờ: năm tầng rơm xào xạc theo gió, nhai cọng rơm, lâu lâu nồi tuột xuống che mắt rồi hất lên; gà con ngủ gật bên cạnh =====
// lop1..lop5 xoay y vài độ, noi lắc x (dương là sụp ra trước) và z, cong hất lên bằng x âm, ga, gadau là gà con
NGHI.rom = (c, t, q) => {
  const S = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : S((u - a) / (b - a) * Math.PI), mem = (u, a, b) => { u = Math.min(1, Math.max(0, (u - a) / (b - a))); return u * u * (3 - 2 * u); }, u = t * .115 % 1;
  // nồi: tuột dần, khựng, rồi cả đống rơm nhún một cái hất nồi về chỗ
  const tuot = mem(u, .5, .74) * (1 - mem(u, .8, .825)) * q, nhun = xung(u, .775, .82) * q, bat = xung(u, .82, .9) * q, lac = S(t * 17) * xung(u, .82, .98) * q, gio = (.6 + .4 * S(t * .53)) * q;
  // gió đi từ gốc lên ngọn: mỗi tầng trễ hơn tầng dưới một nhịp; lúc hất nồi thì rơm xoè ra
  for (let i = 1; i <= 5; i++) { const p = t * 1.5 + i * .75, xoe = 1 + S(p * 1.4) * .008 * q + nhun * .03 + bat * .05 * (6 - i) / 5; c.set('lop' + i, [0, S(p) * 2.6 * gio + S(t * 11 + i * 1.7) * .5 * gio + lac * .8, 0], [0, bat * .012 * (6 - i), 0], [xoe, 1 - nhun * .05 + bat * .03, xoe]); }
  c.set('than', [S(t * 1.15) * .9 * q + tuot * 2, 0, S(t * .9 + 1) * 1.6 * q], [0, -nhun * .02, 0]);
  c.set('dau', [S(t * 1.8 - .6) * 1.4 * q + tuot * 4 + nhun * 6 - bat * 9, S(t * .6) * 4.5 * q * (1 - tuot), S(t * .9 + .3) * 2 * q]);
  c.set('noi', [S(t * 1.8 - 1.4) * 1.4 * q + tuot * 13 - bat * 5 + lac * 1.6, 0, S(t * .9 - .5) * 2.4 * q + lac * 2.4], [0, bat * .075 - tuot * .035, tuot * .03]);
  // nhai: cọng rơm gật gù từng chặp, thỉnh thoảng đảo một vòng
  const nhai = Math.max(0, S(t * .8)) * q, dao = xung(u, .15, .4) * q; c.set('cong', [S(t * 6.5) * 6 * nhai - dao * 12 + S(t * 3.4) * dao * 14 - bat * 16, Math.cos(t * 3.4) * dao * 13, S(t * 6.5 + 1) * 2.5 * nhai]);
  // hai tay hóng gió; nồi tuột thì đưa lên đỡ
  c.set('tayT', [-tuot * 10, 0, S(t * 1.5 + .4) * 4 * q + tuot * 13 - bat * 9]); c.set('tayP', [-tuot * 10, 0, -S(t * 1.5 + 1.3) * 4 * q - tuot * 13 + bat * 9]);
  // gà con: thở phập phồng, gật gà gật gù; rơm nhún thì giật mình nhảy tâng rồi ngủ tiếp
  const gat = mem(t * .31 % 1, 0, .82) * (1 - mem(t * .31 % 1, .84, .9)) * (1 - xung(u, .8, .97)) * q, nay = Math.abs(S((u - .8) / .12 * Math.PI)) * (u > .8 && u < .92 ? 1 : 0) * q, th = S(t * 2.6) * q;
  c.set('ga', [0, S(t * 13) * 5 * nay, S(t * .9) * 1.5 * q], [0, nay * .085, 0], [1 + th * .018 - nay * .05, 1 - th * .02 + nay * .09, 1 + th * .018 - nay * .05]); c.set('gadau', [gat * 17 - nay * 14, 0, gat * 5 + S(t * .9 + 1) * 2 * q], [0, -gat * .008, 0]);
};
