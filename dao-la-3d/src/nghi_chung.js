// ===== Bé Chưng, Cụ Chưng, Anh Tét lúc đứng chờ =====
// chung: lắc lư nhấc từng chân như cái hộp tập đi, lâu lâu lạt thít lại một cái rồi bung ra, nơ nảy lên. chung1: thở nặng, gật gù ngủ gật rồi giật mình, ria vểnh. chung2: lắc mình như sắp lăn, hất hàm, khoanh mặt xoay, khăn bay.
// Khớp dau của hai bánh vuông uốn cả nửa trên cái bánh; của Anh Tét là khoanh cắt phía trước, xoay z được. Khớp nào con đó không có thì c.set tự bỏ qua.
NGHI.chung = (c, t, q) => {
  const S = Math.sin, PI = Math.PI, xung = (u, a, b) => u < a || u > b ? 0 : S((u - a) / (b - a) * PI), em = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };
  if (c.k.khan != null) { // ---- Anh Tét ----
    const u = t * .12 % 1, lac = em((u - .1) / .06) * em((.46 - u) / .06) * q, w = S((u - .1) * 2 * PI * 8.5), hat = xung(u, .62, .84) * q, h2 = hat * hat; // lac: ba nhịp nghiêng qua nghiêng lại lấy đà lăn; hat: hất hàm một cái
    const z = w * 9 * lac + S(t * 1.4) * 1.6 * q; c.set('than', [-h2 * 6 + S(t * 1.4 + 1) * .7 * q, S(t * .5) * 3 * q, z], [w * .035 * lac, Math.abs(w) * .025 * lac + S(t * 2.3) * .006 * q, 0]);
    c.set('dau', [-h2 * 10 + S(t * 2.3 - .6) * 1.2 * q, S(t * .6) * 6 * q * (1 - lac) + h2 * 8, -z * 1.25 + S(t * .9) * 3 * q], [0, 0, h2 * .03]);
    c.set('khan', [S(t * 2.7) * 9 * q + h2 * 16, 0, S(t * 2.1 + .8) * 8 * q - w * 16 * lac - h2 * 14]); c.set('duoi', [S(t * 2.3) * 5 * q - h2 * 12, 0, S(t * 1.9 + 1) * 6 * q + w * 11 * lac]);
    const nh = xung(u, .5, .54) + xung(u, .555, .595); c.set('tayT', [-nh * 24 * q, 0, 0], [0, nh * .05 * q, 0]); // nhịp chân trước hai cái rồi mới hất hàm
    c.set('tayP', [0, 0, 0], [0, Math.max(0, w) * .05 * lac, 0]); c.set('chanP', [0, 0, 0], [0, Math.max(0, w) * .05 * lac, 0]); c.set('chanT', [0, 0, 0], [0, Math.max(0, -w) * .05 * lac, 0]); if (lac > .01) c.set('tayT', [0, 0, 0], [0, Math.max(0, -w) * .05 * lac, 0]); return;
  }
  if (c.k.rau != null) { // ---- Cụ Chưng ----
    const u = t * .085 % 1, gat = em((u - .3) / .3) * em((.7 - u) / .045) * q, giat = xung(u, .66, .76) * q, tho = S(t * 1.5) * q; // gat: gục dần xuống; giat: giật mình ngẩng lên
    c.set('goc', null, null, [1 + tho * .01, 1 - tho * .014 + giat * .035, 1 + tho * .01]); c.set('than', [S(t * .75) * .6 * q, 0, S(t * .75 + 1) * 1.2 * q], [0, giat * .04, 0]);
    c.set('dau', [gat * (9 + S(t * 3) * 1.2) - giat * 9 + S(t * 1.5 - .6) * 1 * q, S(t * .45) * 4.5 * q * (1 - gat), S(t * .75 + 1) * 1 * q + gat * 3]);
    c.set('rau', [S(t * 1.5 + .5) * 5 * q - giat * 20, 0, S(t * 6.5) * 4 * q * Math.max(0, S(t * .8)) ]); // ria phập phồng theo hơi thở
    const tai = gat * 16 - giat * 18; c.set('taiT', [S(t * 1.5) * 2 * q, 0, -tai + S(t * 1.1) * 3 * q]); c.set('taiP', [S(t * 1.5) * 2 * q, 0, tai - S(t * 1.1) * 3 * q]); c.set('laT', [0, S(t * 1.3) * 5 * q, -gat * 12 + giat * 20 + S(t * 1.5) * 4 * q]); c.set('laP', [0, -S(t * 1.3) * 5 * q, gat * 12 - giat * 20 - S(t * 1.5) * 4 * q]);
    c.set('tayT', [-giat * 10, 0, 2 + tho * 3 + giat * 26]); c.set('tayP', [-giat * 10, 0, -2 - tho * 3 - giat * 26]); c.set('no', [gat * 7 - giat * 12, 0, S(t * 1.1) * 3 * q], null, [1, 1 + giat * .12, 1]); return;
  }
  // ---- Bé Chưng ----
  const u = t * .15 % 1, buoc = 1 - em((u - .5) / .06) * em((.86 - u) / .06), w = S(t * 3.1), k = w * buoc * q; // k: nghiêng sang chân nào
  const thit = xung(u, .56, .7) * q, bung = u > .7 && u < .92 ? S((u - .7) / .22 * PI * 3) * (1 - (u - .7) / .22) * q : 0; // thít lại rồi bung ra rung rung
  c.set('goc', null, null, [1 - thit * .07 + bung * .05, 1 + thit * .06 - bung * .06 + Math.abs(k) * .012, 1 - thit * .05 + bung * .05]);
  c.set('than', [S(t * 1.55) * .8 * q, k * 3, -k * 5.5], [k * .022, Math.abs(k) * .018 + Math.max(0, bung) * .05, 0]); c.set('dau', [S(t * 2.3 - .6) * 1.4 * q + thit * 4 - bung * 5, S(t * .6) * 5 * q, -S(t * 3.1 - .5) * 3 * buoc * q]);
  c.set('chanT', [-Math.max(0, k) * 9, 0, 0], [0, Math.max(0, k) * .055, Math.max(0, k) * .02]); c.set('chanP', [-Math.max(0, -k) * 9, 0, 0], [0, Math.max(0, -k) * .055, Math.max(0, -k) * .02]);
  const v = S(t * 3.1 - .9) * buoc * q; c.set('tayT', [S(t * 2.3) * 3 * q, 0, v * 6 - thit * 14 + bung * 16]); c.set('tayP', [S(t * 2.3) * 3 * q, 0, v * 6 + thit * 14 - bung * 16]); // hai tai lá vẫy trễ theo người
  c.set('no', [bung * 9 - thit * 5, v * 3, v * 6], [0, Math.max(0, bung) * .03, 0], [1 + thit * .1, 1 + bung * .16 - thit * .1, 1]);
};
