// ===== Lạc Non, Chim Lạc, Lạc Rang lúc đứng chờ =====
// lac: ngó nghiêng giật cục như chim non, mổ hai cái, rồi vỗ cánh tập bay mà không nhấc nổi mình. lac1: hai cánh lượn, mặt trời trên trống xoay chậm, lâu lâu trống ngân một hồi. lac2: gật gù ngái ngủ, vỏ lạc rung lên rồi nổ lách tách.
NGHI.lac = (c, t, q) => {
  const S = Math.sin, mem = k => { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k); }, xung = (u, a, b) => u < a || u > b ? 0 : S((u - a) / (b - a) * Math.PI) ** 2, bat = n => { const v = S(n * 12.9898 + 4.1) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };
  // đầu chim: đứng yên một lúc rồi giật sang hướng khác
  const giat = (nhip, le) => { const x = t / nhip + le, n = Math.floor(x); return bat(n - 1) + (bat(n) - bat(n - 1)) * mem((x - n) / .14); }, tho = S(t * 2.3);
  if (c.k.trong != null) {
    const u = t * .118 % 1, dap = xung(u, .6, .7) + xung(u, .7, .8), ngan = u > .65 ? Math.exp(-(u - .65) * 14) * q : 0, luon = S(t * 1.25);
    c.set('than', [(S(t * 1.25 + .6) * 1.8 - dap * 4) * q, luon * 3 * q, luon * 3.2 * q], [0, (.012 + S(t * 2.5) * .012 + dap * .035) * q, 0]);
    c.set('dau', [(S(t * 1.25 - .5) * 3 - dap * 6) * q, giat(2.4, 0) * 11 * q, -luon * 2.5 * q]); c.set('so', [(S(t * 1.25 + 1.6) * 3 + dap * 8) * q, giat(2.4, .02) * 9 * q, giat(3.1, .5) * 5 * q]); c.set('ham', [dap * 15 * q, 0, 0]); c.set('mao', [(S(t * 1.25 - 1.1) * 5 - dap * 13) * q, 0, luon * 2 * q]);
    // hai cánh lượn lệch nhau; lúc trống ngân thì cùng đập hai cái
    c.set('tayT', [0, S(t * 1.25 + 1) * 5 * q, (luon * 8 + dap * 24) * q]); c.set('tayP', [0, S(t * 1.25 + 1) * 5 * q, (luon * 7 + 3 + dap * 26) * q]); c.set('duoi', [(S(t * 1.25 - 1) * 4 - dap * 7) * q, S(t * 1.7) * 7 * q, 0]);
    c.set('trong', [S(t * 46) * 1.1 * ngan, 0, S(t * 39) * .8 * ngan]);
    // mặt trời xoay quanh trục của mặt trống (trục ngửa 9 độ), đổi ra ba góc của khớp
    if (c.lacT == null) { c.lacT = t; c.lacG = 0; } c.lacG += Math.min(.05, Math.max(0, t - c.lacT)) * (7 + 90 * ngan) * q; c.lacT = t;
    const a = c.lacG * RAD, n = -9 * RAD, cn = Math.cos(n), sn = S(n), ca = Math.cos(a), sa = S(a), m23 = cn * sn * (ca - 1), to = 1 + ngan * .1; c.set('sao', [Math.asin(-m23) / RAD, Math.atan2(-sa * sn, cn * cn + sn * sn * ca) / RAD, Math.atan2(cn * sa, cn * cn * ca + sn * sn) / RAD], [0, 0, ngan * .012], [to, to, 1]);
  } else if (c.k.tia != null) {
    // ngái ngủ: đầu gục dần rồi giật mình; ngay sau đó vỏ rung và nổ
    const u = t * .15 % 1, gu = mem(u / .42) * (1 - mem((u - .46) / .035)), rung = xung(u, .47, .72), no = u > .56 && u < .8 ? 1 - ((u - .56) / .24) : 0, r = S(t * 43) * rung * q;
    c.set('than', [(tho * .8 + gu * 3 - rung * 2) * q, 0, S(t * 1.1) * 1.8 * q + r * 2.6], [0, Math.abs(S(t * 21)) * .02 * rung * q, 0]);
    c.set('dau', [(gu * 15 + tho * 1.2 - rung * 7) * q, giat(2.9, 0) * 9 * (1 - gu * .8) * q, (S(t * 1.1 - .7) * 2.5 + gu * 5) * q - r * 3.4], null, [1 + no * .035 * q, 1 - no * .02 * q, 1 + no * .035 * q]);
    // tia thụt vào trong vỏ, nổ thì bung ra rồi thụt lại
    const k = .8 + (.17 + S(t * 5) * .03) * (1 - rung) * q + (no ? S(Math.min(1, (1 - no) * 5) * Math.PI / 2) * no * .62 : 0) * q; c.set('tia', [0, no * 14 * q, 0], null, [k, k, k]);
    c.set('mao', [(S(t * 2.3 - 1) * 4 + gu * 8 - rung * 6) * q, 0, S(t * 1.7) * 5 * q + r * 11]); c.set('ham', [rung * 9 * q + gu * 3 * q, 0, 0]);
    const vay = rung * (14 + S(t * 27) * 12) * q; c.set('tayT', [0, 0, (3 + tho * 2.5) * q + vay]); c.set('tayP', [0, 0, -(3 + tho * 2.5) * q - vay]); c.set('duoi', [(S(t * 1.6) * 4 + rung * 9) * q, S(t * 2.1) * 9 * q + r * 6, 0]);
  } else {
    const u = t * .135 % 1, mo = xung(u, .5, .57) + xung(u, .57, .64), cui = mem((u - .46) / .05) * (1 - mem((u - .64) / .05)), vo = mem((u - .08) / .03) * (1 - mem((u - .27) / .05)) * q, dap = S(t * 27);
    c.set('than', [(tho * 1 + cui * 13 + mo * 9 - vo * 4) * q, giat(1.9, .3) * 4 * q * (1 - cui), S(t * 1.15 + 1) * 1.6 * q + vo * S(t * 13) * 2.2], [0, (.012 + Math.abs(dap) * .03 + .02) * vo, 0]);
    c.set('dau', [(cui * 8 + mo * 14 - vo * 7 + giat(1.3, .2) * 3) * q, giat(1.3, 0) * 22 * q * (1 - cui) * (1 - vo * .7), giat(1.3, .01 + 7) * 11 * q * (1 - cui)]);
    c.set('ham', [(vo * 13 + (1 - Math.abs(2 * mo - 1)) * 10 * (mo > 0 ? 1 : 0)) * q, 0, 0]); c.set('mao', [(S(t * 2.3 - 1) * 4 - vo * 14 + mo * 12) * q, 0, giat(1.3, -.05) * 6 * q]);
    // vỗ cánh thật nhanh; bình thường chỉ khép mở nhè nhẹ
    const v = (2 + tho * 4) * q + vo * (14 + dap * 24); c.set('tayT', [0, -vo * 8, v]); c.set('tayP', [0, vo * 8, -v]);
    c.set('duoi', [(S(t * 2.3 + .8) * 4 - cui * 12) * q, S(t * 5.2) * (6 + 8 * vo) * q, 0]);
  }
};
