// ===== Loa Con, Loa Phường, Loa Rao Đêm lúc đứng chờ: lâu lâu lại cất tiếng gọi =====
// loa: ngả ra lấy hơi rồi "a lô, a lô" hai tiếng, cần ăng ten rung bần bật, phích cắm vẫy như đuôi. loa1: hai loa bên ngó qua ngó lại, quát ba nhịp trái, giữa, phải, tờ thông báo phần phật.
// loa2: lắc lư theo bước gánh hàng, rao một hơi dài ngân nga, bánh trên khăn nảy, nón với vầng trăng đu trễ hơn một nhịp. Khớp nào dáng đó không có thì c.set tự bỏ qua.
NGHI.loa = (c, t, q) => {
  const s = Math.sin, xung = (u, a, b) => u < a || u > b ? 0 : s((u - a) / (b - a) * Math.PI), len = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, tat = (u, a, k) => u < a ? 0 : Math.exp(-(u - a) * k); // tat: rung mạnh lúc a rồi tắt dần
  const phuong = c.co('to'), dem = c.co('non');
  if (dem) { // Loa Rao Đêm
    const u = t * .125 % 1, hoi = xung(u, .4, .52) * q, rao = len(.5, .56, u) * (1 - len(.84, .92, u)) * q, ngan = s(t * 13) * rao, w = t * 2.1, di = (1 - rao * .75) * q, lac = s(w) * di, nhun = Math.abs(Math.cos(w)) * di;
    c.set('than', [-hoi * 2.5 + rao * 1.5, s(w - .4) * 3 * di, lac * 3.2], [lac * .012, nhun * .022, 0]);
    c.set('chanT', [-Math.max(0, s(w)) * 10 * di, 0, 0], [0, Math.max(0, s(w)) * .035 * di, 0]); c.set('chanP', [-Math.max(0, -s(w)) * 10 * di, 0, 0], [0, Math.max(0, -s(w)) * .035 * di, 0]);
    // ngửa mặt lên mà rao, quay chầm chậm cho cả xóm nghe
    c.set('dau', [hoi * 6 - rao * 9 + ngan * .7 + s(t * 1.5) * 1.2 * q, (s(t * .5) * 7 + s((u - .5) * 14) * 9 * rao) * q, -lac * 2.6]);
    const mo = 1 + rao * .34 + ngan * .07 - hoi * .14 + s(t * 1.5) * .02 * q; c.set('mom', null, null, [mo, mo * (1 + rao * .1), 1 + rao * .25]);
    c.set('non', [s(t * 1.5 - .7) * 1.4 * q + rao * 3 - hoi * 2, 0, s(w - .9) * 2.4 * di + ngan * .4], [0, rao * .008 + ngan * .003, 0]); c.set('trang', [0, s(t * .8) * 6 * q, s(w - 1.4) * 5 * di + s(t * .8) * 3 * q]);
    ['banhT', 'banhP', 'banhS'].forEach((k, i) => { const b = Math.abs(s(w + .5 + i * .35)) * di, r = Math.abs(s(t * 6.5 + i * 1.1)) * rao; c.set(k, [0, 0, s(w + i) * 5 * di], [0, b * .018 + r * .035, 0], [1 - (b + r) * .02, 1 + (b + r) * .05, 1 - (b + r) * .02]); });
    c.set('tayT', [s(w) * 9 * di - rao * 10, 0, 3 * q + s(w - .6) * 3 * di + rao * 13]); c.set('tayP', [-s(w) * 9 * di - rao * 10, 0, -3 * q + s(w - .6) * 3 * di - rao * 13]); return;
  }
  if (phuong) { // Loa Phường
    const u = t * .15 % 1, hoi = xung(u, .46, .56) * q, A = xung(u, .56, .645) * q, B = xung(u, .645, .73) * q, C = xung(u, .73, .87) * q, quat = Math.max(A, B, C), rung = s(t * 47) * quat, dien = tat(u, .73, 16) * q;
    // cột chỉ hơi ngả; mặt chồm tới từng tiếng
    c.set('than', [-hoi * 2.2 + C * 2.4, 0, s(t * 1.15 + 1) * .8 * q + (A - B) * 1.6 + rung * .3]); c.set('dau', [hoi * 6 - C * 7 + s(t * 2.3 - .6) * 1.2 * q, s(t * .6) * 6 * q * (1 - quat) + (A - B) * 9, rung * .8]);
    const mo = 1 + C * .24 + (A + B) * .1 - hoi * .12; c.set('mom', null, null, [1 + (mo - 1) * .6, mo + rung * .04, 1 + C * .2]);
    // hai loa bên thay nhau ngó quanh, tới lượt quát thì vểnh lên và rung
    const nT = s(t * .9) * .5 + s(t * 2.1) * .5, nP = s(t * .9 + 2) * .5 + s(t * 1.9 + 1) * .5; c.set('tayT', [0, nT * 8 * q * (1 - quat) - A * 14 + rung * A * 2, nT * 3 * q + A * 13 + C * 7]); c.set('tayP', [0, -nP * 8 * q * (1 - quat) + B * 14 + rung * B * 2, -nP * 3 * q - B * 13 - C * 7]);
    // giấy phần phật theo tiếng loa, tia sét nháy
    const gio = (s(t * 3.1) * .5 + s(t * 7.3) * .5) * q; c.set('to', [-4 * q - gio * 2.5 - quat * 6 + s(t * 31) * quat * 4, gio * 3, gio * 1.2]); const sk = 1 + dien * .2 + s(t * 5) * .02 * q; c.set('set', [0, 0, s(t * 38) * dien * 8 + s(t * 1.7) * 1.5 * q], null, [sk, sk, sk]); return;
  }
  // Loa Con
  const u = t * .17 % 1, hoi = xung(u, .38, .52) * q, a1 = xung(u, .52, .6) * q, a2 = xung(u, .625, .75) * q, goi = Math.max(a1, a2), rung = s(t * 43) * goi, nay_ = (tat(u, .53, 14) + tat(u, .635, 11)) * q;
  c.set('than', [-hoi * 4 + goi * 3, s(t * .7) * 2 * q, s(t * 1.15 + 1) * 1.3 * q], [0, goi * .03 - hoi * .02, 0]); c.set('dau', [hoi * 9 - goi * 8 + s(t * 2.3 - .6) * 1.4 * q, s(t * .6) * 7 * q * (1 - goi), s(t * .9) * 2.5 * q * (1 - goi) + rung * .9]);
  const mo = 1 + goi * .3 - hoi * .18 + s(t * 2.3) * .02 * q; c.set('mom', null, null, [mo, mo, 1 + goi * .3 - hoi * .1]);
  // cần ăng ten: thường thì đu đưa, gọi xong rung bần bật rồi tắt dần
  c.set('tayP', [s(t * 1.9) * 3 * q + hoi * 8 + s(t * 29) * nay_ * 6, 0, s(t * 1.4) * 5 * q + s(t * 25) * nay_ * 13]);
  // đuôi phích cắm vẫy hai nhịp một, đầu phích ngoắc theo sau
  const vay = Math.min(1, Math.max(0, s(t * .8) * 1.5 + .4)) * q; c.set('tayT', [s(t * 1.6) * 3 * q, s(t * 4.2) * 7 * vay, s(t * 1.6 + 1) * 3 * q + goi * 12]); c.set('phich', [s(t * 4.2 - 1) * 6 * vay, 0, s(t * 4.2 - .9) * 13 * vay - goi * 10]);
};
