// ===== Nghé Đầm, Trâu Đầm, Trâu Cày: đứng nhai trệu trạo, vẫy tai đuổi ruồi, quất đuôi, lâu lâu lắc đầu phì một cái =====
// Khớp mom (mõm) lắc theo z và dời ngang để nhai; taiT, taiP cụp xuống bằng z âm / dương; duoi hất lên bằng x dương; giot, lasen, khoen, cay đung đưa theo trễ
NGHI.ngheo = (c, t, q) => {
  const s = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : s((u - a) / (b - a) * Math.PI), u = t * .145 % 1, w = (t * .11 + .4) % 1;
  // nhai từng chặp: hàm đưa vòng sang hai bên
  const nhai = Math.min(1, Math.max(0, s(t * .55) * 1.6 + .5)) * q * (1 - xung(u, .66, .9)), n = t * 6.2;
  // phì: ngước lên lấy hơi, rồi chúi xuống lắc đầu mấy cái cho nước, bùn văng ra
  const lay = xung(u, .72, .9), hoi = xung(u, .62, .74), la = s(t * 19) * lay * q;
  c.set('dau', [(s(t * 2.3 - .6) * 1.3 - hoi * 7 + lay * 5) * q, s(t * .6) * 7 * q * (1 - lay) + la * 9, la * 5 + s(t * .9) * 1.6 * q]);
  c.set('mom', [hoi * 4 * q, 0, s(n) * 3.4 * nhai], [s(n) * .013 * nhai, (Math.cos(n) - 1) * .006 * nhai, 0], [1 + lay * .05 * q, 1 + s(n + 1) * .025 * nhai - lay * .04 * q, 1 + lay * .05 * q]);
  // tai: thay nhau phẩy nhanh; lúc lắc đầu thì bay theo; gục thì cụp
  const pT = xung(w, .08, .2) + xung(w, .55, .62), pP = xung(w, .13, .25) + xung(w, .8, .88), rung = s(t * 27), cup = (1 - q) * 26, lech = s(t * 1.3) * 3 * q;
  c.set('taiT', [0, pT * (12 + rung * 16) * q, -cup + lech - pT * 10 * q - la * 16]); c.set('taiP', [0, -pP * (12 + rung * 16) * q, cup - lech + pP * 10 * q - la * 16]);
  // đuôi ve vẩy, chừng chín giây quất ngược lên lưng một cái
  const quat = xung(w, .34, .46), mm = quat * quat * (3 - 2 * quat); c.set('duoi', [mm * 34 * q + s(t * 1.9) * 3 * q, s(t * 1.7) * 11 * q + mm * s(t * 9) * 22 * q, s(t * 1.7 - .8) * 5 * q]);
  // cào chân trước một cái trước khi phì; ba chân kia đứng yên
  const cao = xung(u, .5, .56) + xung(u, .57, .63), gx = u < .565 ? -1 : 1; c.set('tayP', [cao * gx * 16 * q, 0, 0], [0, cao * .03 * q, 0]); c.set('tayT', [0, 0, 0]);
  c.set('than', [(s(t * 1.15) * .7 - hoi * 1.5 + lay * 1.5) * q, 0, s(t * 1.15 + 1) * 1.3 * q + la * 1.5], [0, -lay * .012 * q, 0]);
  // đồ trên người đi theo trễ hơn một nhịp
  const tre = s(t * 19 - 1.1) * lay * q; c.set('giot', [s(t * 2.3 - 1.5) * 4 * q, 0, s(t * 1.9) * 5 * q - tre * 17], null, [1 + s(t * 4.6) * .035 * q, 1 - s(t * 4.6) * .05 * q, 1 + s(t * 4.6) * .035 * q]);
  c.set('lasen', [s(t * 2.3 - 1.5) * 2.4 * q + hoi * 3 * q, tre * 6, s(t * 1.5) * 2 * q - tre * 6]); c.set('khoen', [(s(t * 2.3 - 1.3) * 6 + nhai * s(n) * 3) * q - lay * 9 * q, 0, s(t * 1.7) * 5 * q - tre * 16]); c.set('cay', [0, s(t * 1.15 - .8) * 1.6 * q + tre * 1.5, s(t * 1.15 - .4) * 1 * q]);
};
