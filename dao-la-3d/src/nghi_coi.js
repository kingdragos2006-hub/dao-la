// ===== Cối Đá, Cối Đại: thớt trên tự xay từng nhịp ken két. Cối Giã Gạo: hai chày thay nhau giã vào cối, gạo nảy =====
NGHI.coi = (c, t, q) => {
  const s = Math.sin, m = c.coiNho || (c.coiNho = { t, g: 0, v: 0, sua: 0, yen: 1 }), dt = clamp(t - m.t, 0, .05); m.t = t;
  const xung = (u, a, b) => u <= a || u >= b ? 0 : s((u - a) / (b - a) * Math.PI), mem = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  // đang ra đòn hoặc rời chỗ thì thôi làm việc riêng
  let ban = Math.hypot(c.g.position.x - c.nha.x, c.g.position.z - c.nha.z) > .15 ? 1 : 0; for (const k of ['tayT', 'tayP', 'than', 'dau']) { const a = c.A[c.k[k]]; if (Math.abs(a.r[0]) + Math.abs(a.r[1]) + Math.abs(a.r[2]) > 6) ban = 1; } m.yen += ((ban ? 0 : q) - m.yen) * Math.min(1, dt * (ban ? 16 : 3));
  if (c.co('thot')) { // mỗi nhịp đẩy một đoạn rồi khựng, đầu lắc theo vòng xay, đẩy xong thì sữa chảy mạnh
    const u = t * .38 % 1, dich = xung(u, 0, .62) * q; m.v += (dich - m.v) * Math.min(1, dt * 14); m.g += m.v * dt * 175; m.sua += (m.v - m.sua) * Math.min(1, dt * 2.6);
    const g = m.g * Math.PI / 180, l = m.v, rit = s(t * 31) * .35 * l; c.set('thot', [0, m.g % 360, 0]);
    c.set('dau', [s(t * 2.3 - .6) * 1.2 * q + Math.cos(g) * 1.7 * l, s(t * .6) * 4 * q + rit, -s(g) * 1.7 * l], [0, .014 * l, 0]);
    c.set('can', [-9 * l + s(t * 3.1) * 1.5 * q, 0, -3 * l]);
    const n = m.sua, lay = s(t * 4.3) * .03 * q; for (const [k, h] of [['dongT', 1], ['dongP', -1]]) c.set(k, [s(t * 2.7 + h) * 2 * q, 0, s(t * 3.3 + h) * 2.2 * q], null, [1 + n * .2 - lay, .97 + n * .13 + lay, 1 + n * .2 - lay]);
    if (!c.co('can')) { const h = s(t * 2.3) * 2.4 * q, k = l * m.yen; c.set('tayT', [0, 11 * k, h + 3 * k]); c.set('tayP', [0, 11 * k, -h - 3 * k]); } // Cối Đại: hai giằng xay đẩy theo chiều thớt quay
  }
  if (c.co('gao')) { // giã: nhấc tay, ngả chày vào lòng cối, nện, nảy lên; chày trái rồi chày phải, nghỉ một lúc lại giã
    const u = t * .2 % 1; let nen = 0; for (const [k, h, a] of [['T', 1, .06], ['P', -1, .27]]) {
      const e = (u - a) / .27, len = mem(e / .3) * (1 - mem((e - .72) / .28)) * m.yen, no = e > .42 && e < .8 ? Math.max(0, 1 - Math.abs(e - .53) / .12) * m.yen : 0; nen = Math.max(nen, e > .5 && e < .85 ? Math.exp(-(e - .5) * 14) * m.yen : 0);
      const A = c.A[c.k['tay' + k]].r, C = c.A[c.k['chay' + k]].r, gio = C[0] || C[1] || C[2] ? 0 : clamp(h * A[2], 0, 90); // lớp diễn giơ tay mà không đụng tới chày: cổ tay tự giữ chày dựng đứng, khỏi đâm vào vành cối
      c.set('tay' + k, [0, 0, h * s(t * 2.3) * 2.4 * q], [h * .07 * len, .37 * len + gio * .002, -.02 * len]); c.set('chay' + k, [s(t * 1.7 + h) * 2.5 * q * (1 - len), 0, h * (-gio * .85 + s(t * 2.3 + h) * 2.5 * q * (1 - len) + 50 * len + 34 * no)]);
    }
    c.set('gao', [0, 0, 0], null, [1 + .06 * nen, 1 - .24 * nen + s(t * 2.3 - .8) * .015 * q, 1 + .06 * nen]); c.set('than', [s(t * 1.15) * .8 * q, 0, s(t * 1.15 + 1) * 1.1 * q], [0, -.025 * nen, 0]);
  }
};
