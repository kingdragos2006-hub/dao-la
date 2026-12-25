// ===== Rùa Bia, Rùa Bảng Vàng, Rùa Cõng Tháp lúc đứng chờ: chậm rãi, nặng nề =====
// Chừng mười một giây một lần: thụt đầu vào mai ngủ gật, rồi thò ra ngó quanh, thở phịch một cái làm thứ trên lưng rung lên.
// rua1: râu đung đưa. rua2: ba tầng tháp lắc trễ nhau, bốn vây khoả nước, vũng nước gợn (gục hay nhảy lên thì vũng nước rút lại).
NGHI.rua = (c, t, q) => {
  const S = Math.sin, em = (u, a, b) => { u = Math.min(1, Math.max(0, (u - a) / (b - a))); return u * u * (3 - 2 * u); }, thap = c.k.tang2 != null, u = (t * .09 + .15) % 1;
  const rut = em(u, .5, .6) * (1 - em(u, .74, .86)), ngo = em(u, .86, .9) * (1 - em(u, .97, 1)), phich = u > .86 && u < .96 ? S((u - .86) / .1 * Math.PI) ** 2 : 0, rung = S(t * 17) * phich * q; // rut: đang thụt đầu; phich: cái thở phịch
  const tho = S(t * 1.5), lac = S(t * .75);
  c.set('goc', null, null, [1 - tho * .006 * q + phich * .02 * q, 1 + tho * .01 * q - phich * .035 * q, 1 - tho * .006 * q + phich * .02 * q]);
  c.set('than', [lac * .7 * q - rut * 1.5 * q, 0, S(t * .75 + 1) * 1.2 * q], [0, (tho * .008 - rut * .035 - phich * .02) * q, 0]);
  // đầu: gật gù theo hơi thở, thụt vào thì cúi, thò ra thì ngó hai bên
  c.set('dau', [(S(t * 1.5 - .7) * 1.8 + rut * 7 - ngo * 6) * q, (S(t * .5) * 7 * (1 - rut) + S((u - .86) / .14 * Math.PI * 2) * 13 * ngo) * q, S(t * .9) * 1.4 * q * (1 - rut)], [0, -.03 * rut * q, (S(t * .75) * .012 - .15 * rut) * q]);
  c.set('duoi', [0, S(t * 1.7) * 12 * q + rung * 10, 0]);
  // bia đứng nặng: nghiêng ngược với thân rất khẽ, rung lúc thở phịch
  c.set('bia', [-lac * (thap ? .5 : .8) * q, 0, -S(t * .75 + .4) * (thap ? .8 : 1.3) * q + rung * (thap ? .9 : 1.6)]);
  c.set('tang2', [S(t * .75 - .5) * .8 * q, 0, -S(t * .75 - .1) * 1.2 * q + rung * 1.6]); c.set('tang3', [S(t * .75 - 1) * 1.1 * q, 0, -S(t * .75 - .6) * 1.6 * q + S(t * 17 - .9) * phich * 2.6 * q]);
  c.set('rau', [(S(t * 1.5 - 1.3) * 4 + phich * 9) * q, 0, S(t * 1.1) * 5 * q + rung * 4]);
  if (thap) { // vây khoả nước thong thả, chân sau trễ hơn
    const v = S(t * 1.3), v2 = S(t * 1.3 - 1.2); c.set('tayT', [0, v * 9 * q, (3 + v2 * 5) * q]); c.set('tayP', [0, -v * 9 * q, -(3 + v2 * 5) * q]); c.set('chanT', [0, v2 * 7 * q, (2 - v * 3) * q]); c.set('chanP', [0, -v2 * 7 * q, -(2 - v * 3) * q]);
    const bay = (c.g ? Math.max(0, c.g.position.y) : 0) + (c.song === false ? 1 : 0); c.nuocK = (c.nuocK == null ? 1 : c.nuocK) + ((bay > .08 ? .04 : 1) - (c.nuocK == null ? 1 : c.nuocK)) * .12; const n = c.nuocK, g = S(t * 1.3 + .6) * q;
    c.set('nuoc', null, null, [n * (1 + g * .012), n * (1 + S(t * 2.6) * .16 * q + phich * .5 * q), n * (1 - g * .012)]);
  } else { c.set('tayT', [0, 0, tho * .8 * q]); c.set('tayP', [0, 0, -tho * .8 * q]); }
};
