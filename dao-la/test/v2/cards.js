// ===== Lá bài: thẻ thú, thẻ chiêu, và chữ mô tả =====
const baseCache = new Map();
const FLIP = { thoiloi: 1, co: 1 }, FLIP_P = { lac: 1 }; // vẽ quay trái, vẽ quay phải
const tenThu = (id, evo) => SPECIES[id].ten[evo ? 1 : 0];
// khung thẻ thú (phần tĩnh), nhớ đệm
function thuBase(id, evo, w, h, o) {
  const q = RS(), k = [id, evo ? 1 : 0, Math.round(w * q), Math.round(h * q), o.flip ? 1 : 0, o.boss ? 1 : 0, o.nb ? 1 : 0, o.bare ? 1 : 0].join(); let c = baseCache.get(k); if (c) return c;
  const M = 16; c = mkCanvas(Math.ceil((w + M * 2) * q), Math.ceil((h + M * 2) * q)); const g = c.getContext('2d'); g.scale(q, q); g.translate(M, M);
  const sp = SPECIES[id], E = EL[sp.el], r = w * .085;
  rr(2, 5, w, h, r, 'rgba(12,20,24,.4)', null, 0, g); rr(0, 0, w, h, r, o.boss ? '#5a1d2a' : PAPER, INK, 3, g);
  const m = w * .055, foot = o.bare ? m : o.nb ? h * .17 : h * .27, wy = m, wh = h - m - foot;
  g.save(); g.beginPath(); g.roundRect(m, wy, w - m * 2, wh, r * .6); g.clip(); g.fillStyle = E.l; g.fillRect(0, 0, w, h);
  g.fillStyle = E.c; g.globalAlpha = .5; for (let i = 0; i < 12; i++) { const a0 = i * Math.PI / 6 + .12, a1 = a0 + Math.PI / 12; g.beginPath(); g.moveTo(w / 2, wy + wh * .62); g.lineTo(w / 2 + Math.cos(a0) * w * 2, wy + wh * .62 + Math.sin(a0) * w * 2); g.lineTo(w / 2 + Math.cos(a1) * w * 2, wy + wh * .62 + Math.sin(a1) * w * 2); g.fill(); } g.globalAlpha = 1;
  g.fillStyle = E.c; g.beginPath(); g.ellipse(w / 2, wy + wh * 1.02, w * .62, wh * .22, 0, 0, 7); g.fill(); g.restore();
  g.beginPath(); g.roundRect(m, wy, w - m * 2, wh, r * .6); g.lineWidth = 2.5; g.strokeStyle = o.boss ? GOLD : INK; g.stroke();
  const s = Math.min(w * 1.02, wh * 1.2), ax = (w - s) / 2, ay = wy + wh - s * .945; g.fillStyle = 'rgba(20,14,18,.28)'; g.beginPath(); g.ellipse(w / 2, wy + wh - s * .035, s * .33, s * .045, 0, 0, 7); g.fill();
  drawArt(g, id, evo, ax, ay, s, { flip: o.flip });
  if (!o.bare) { const n = tenThu(id, evo); tx(n, w / 2, o.nb ? h - foot * .5 : h - foot + (foot - w * .13) * .42, w * .118, o.boss ? '#ffe3a0' : INK, { g, al: 'center', max: w - 10, out: o.boss ? '#5a1d2a' : PAPER, ow: w * .04 }); }
  baseCache.set(k, c); if (baseCache.size > 90) baseCache.delete(baseCache.keys().next().value); return c;
}
// quầng sáng quanh thẻ, nhớ đệm vì làm mờ mỗi khung hình thì nặng máy
function glowBox(x, y, w, h, c, a = 1) {
  const q = Math.min(1.5, RS()), M = 24, k = ['g', c, Math.round(w), Math.round(h)].join(); let v = baseCache.get(k);
  if (!v) { v = mkCanvas(Math.ceil((w + M * 2) * q), Math.ceil((h + M * 2) * q)); const g = v.getContext('2d'); g.scale(q, q); g.translate(M, M); g.shadowColor = c; g.shadowBlur = 16 * q; rr(0, 0, w, h, w * .09, c, null, 0, g); rr(0, 0, w, h, w * .09, c, null, 0, g); baseCache.set(k, v); }
  G.save(); G.globalAlpha *= a; G.drawImage(v, x - M, y - M, w + M * 2, h + M * 2); G.restore();
}
/* Thẻ thú. u: {id, lv, evo, boss}, o: hp, ghost, max, sh, fx, flip, name, glow, dark, flash, bare, tag */
function thuCard(x, y, w, h, u, o = {}) {
  const c = thuBase(u.id, u.evo, w, h, { flip: o.flip, boss: u.boss, nb: !o.max, bare: o.bare }), M = 16;
  if (o.glow) { glowBox(x, y, w, h, o.glow, o.ga == null ? 1 : o.ga); rr(x - 3, y - 3, w + 6, h + 6, w * .1, null, o.glow, 4); }
  G.drawImage(c, x - M, y - M, w + M * 2, h + M * 2);
  const E = EL[SPECIES[u.id].el], is = w * .23; if (o.el !== 0) ico(G, SPECIES[u.id].el, x + w - is * .92, y - is * .16, is);
  if (u.lv) { const s = clamp(w * .108, 11, 17), t = 'Cấp ' + u.lv, lw = tw_(t, s) + 12; rr(x - 4, y - 5, lw, s + 9, 7, u.boss ? RED : INK, u.boss ? GOLD : null, 2); tx(t, x + 2, y - 5 + (s + 9) / 2, s, '#fff'); }
  if (o.max) {
    const bh = w * .13, bx = x + w * .05, by = y + h - bh - w * .045, bw = w * .9, p = o.hp / o.max; bar(bx, by, bw, bh, p, p > .5 ? '#57a84c' : p > .22 ? '#eda42a' : '#dc4530', '#4b3a3c', (o.ghost || o.hp) / o.max);
    if (o.sh > 0.5) { const sw = Math.min(1, o.sh / o.max) * (bw - 4); rr(bx + 2, by + 2, Math.max(4, sw), bh - 4, 4, 'rgba(160,220,240,.92)', '#2c6a86', 1.5); }
    tx(Math.ceil(o.hp) + (o.sh > .5 ? ' +' + Math.ceil(o.sh) : ''), x + w / 2, by + bh / 2, bh * .84, '#fff', { al: 'center', out: INK, ow: 3.5 });
  }
  if (o.fx) { const ks = Object.keys(o.fx).filter(k => FX[k]), z = w * .19; ks.slice(0, 5).forEach((k, i) => { const fx = x + 3 + i * (z + 1), fy = y + h * .73 - z - 7; rr(fx, fy, z, z, z * .3, FX[k].xau ? '#7e2b33' : '#2d6b4f', '#fff', 1.8); ico(G, FXI[k], fx + z * .09, fy + z * .09, z * .82); }); }
  if (o.dark) { rr(x - 2, y - 2, w + 4, h + 4, w * .1, `rgba(16,24,30,${o.dark})`); }
  if (o.flash) { G.globalAlpha = o.flash; rr(x, y, w, h, w * .085, '#fff'); G.globalAlpha = 1; }
}
// thẻ úp: hoa văn lá
function backCard(x, y, w, h, c = DEEP) { rr(x + 2, y + 4, w, h, w * .1, 'rgba(12,20,24,.35)'); rr(x, y, w, h, w * .1, PAPER, INK, 3); rr(x + w * .07, y + w * .07, w * .86, h - w * .14, w * .06, c, INK, 2); ico(G, 'la', x + w * .22, y + h / 2 - w * .28, w * .56); }

// các dòng ngắn trên thẻ chiêu
function dongThe(c) {
  const d = CARDS[c], L = [], to = d.to, all = to === 'A';
  if (d.pow) L.push([d.k === 'c' ? 'cong' : 'phep', d.pow + '%' + (to === 'E' ? ' mọi địch' : to[0] === 'r' ? ', ' + to[1] + ' đòn' : d.lan ? ', ' + d.lan + ' nhát' : '')]);
  if (d.heal) L.push(['tim', (all ? 'Đội hồi ' : 'Hồi ') + d.heal + '%']);
  if (d.shield) L.push(['khien', (all ? 'Đội khiên ' : 'Khiên ') + d.shield + '%']);
  if (d.fx) L.push([FXI[d.fx[0]], (d.fx[1] < 100 ? d.fx[1] + '% ' : '') + FX[d.fx[0]].ten]);
  if (d.fxs) L.push([FXI[d.fxs[0]], FX[d.fxs[0]].ten]);
  if (d.pha) L.push(['quatnguoc', 'Phá khiên']); if (d.trom) L.push(['nang', 'Lấy ' + d.trom + ' nắng']); if (d.hut) L.push(['tim', 'Hút ' + d.hut + '%']); if (d.ket) L.push(['sao', 'Kết liễu +' + d.ket + '%']);
  if (d.sach) L.push(['nuocmat', 'Gỡ hiệu ứng']); if (d.keo) L.push(['keomo', 'Được đi trước']);
  if (d.day) L.push(['gio', 'Đẩy lượt']); if (d.crit) L.push(['sao', '+' + d.crit + '% chí mạng']); if (d.sun) L.push(['nang', 'Thêm ' + d.sun + ' nắng']);
  return L.slice(0, 4);
}
const lc = s => s[0].toLowerCase() + s.slice(1);
function moTa(c, el) {
  const d = CARDS[c], ai = { e: '1 địch', E: 'mọi địch', r2: 'hai lần vào địch ngẫu nhiên', r3: 'ba lần vào địch ngẫu nhiên', r4: 'bốn lần vào địch ngẫu nhiên' }[d.to], b = [];
  if (d.pow) b.push(`Đánh ${d.lan ? d.lan + ' nhát vào ' : ''}${ai}, ${d.lan ? 'mỗi nhát ' : 'sức '}${d.pow}% ${d.k === 'c' ? 'Công' : 'Phép'}${d.n ? ', không tính hệ' : ', hệ ' + EL[el].ten}.`);
  const w = { a: 'một bạn', A: 'cả đội', s: 'bản thân' }[d.to] || 'bản thân';
  if (d.heal && d.shield) b.push(`Hồi ${d.heal}% máu và khiên ${d.shield}% cho ${w}.`); else { if (d.heal) b.push(`Hồi ${d.heal}% máu cho ${w}.`); if (d.shield) b.push(`Khiên ${d.shield}% máu cho ${d.pow ? 'bản thân' : w}.`); }
  if (d.fx) b.push(`${d.fx[1] < 100 ? d.fx[1] + '% gây ' : d.pow ? 'Gây ' : 'Cho '}${FX[d.fx[0]].ten}: ${lc(FX[d.fx[0]].mo)}.`);
  if (d.fxs) b.push(`${FX[d.fxs[0]].ten}: ${lc(FX[d.fxs[0]].mo)}.`);
  if (d.pha) b.push('Phá hết khiên của địch trước khi đánh.'); if (d.trom) b.push(`Lấy ${d.trom} nắng của địch.`); if (d.hut) b.push(`Hồi lại ${d.hut}% số máu vừa đánh mất của địch.`); if (d.ket) b.push(`Địch dưới nửa máu thì đau thêm ${d.ket}%.`);
  if (d.sach) b.push('Gỡ hết hiệu ứng xấu.'); if (d.keo) b.push('Bạn đó được đi ngay sau lượt này.');
  if (d.day) b.push('Đẩy địch xuống cuối thứ tự đi.'); if (d.crit) b.push(`Chí mạng +${d.crit}%.`); if (d.sun) b.push(`Thêm ${d.sun} nắng.`);
  return b.join(' ');
}
/* Thẻ chiêu. o: no (không đủ nắng), sel, x2 (số bản trong bộ), lock */
function theCard(x, y, w, h, c, el, o = {}) {
  const q = RS(), M = 14, k = ['c', c, el, Math.round(w * q), Math.round(h * q), o.no ? 1 : 0, o.lock ? 1 : 0, o.x2 || 0].join(); let v = baseCache.get(k);
  if (o.sel) { glowBox(x, y, w, h, GOLD); rr(x - 3, y - 3, w + 6, h + 6, w * .09 + 2, null, GOLD, 4); }
  if (!v) { v = mkCanvas(Math.ceil((w + M * 2) * q), Math.ceil((h + M * 2) * q)); const G0 = G; G = v.getContext('2d'); G.scale(q, q); try { veThe(M, M, w, h, c, el, o); } finally { G = G0; } baseCache.set(k, v); if (baseCache.size > 110) baseCache.delete(baseCache.keys().next().value); }
  G.drawImage(v, x - M, y - M, w + M * 2, h + M * 2);
}
function veThe(x, y, w, h, c, el, o) {
  const d = CARDS[c], E = d.n ? { c: '#7b6a5c', l: '#ddcfb4', d: '#4d4038' } : EL[el], r = w * .09;
  rr(x + 2, y + 5, w, h, r, 'rgba(12,20,24,.4)');
  rr(x, y, w, h, r, PAPER, INK, 3);
  const hh = w * .235; G.save(); G.beginPath(); G.roundRect(x, y, w, h, r); G.clip(); G.fillStyle = E.c; G.fillRect(x, y, w, hh); G.fillStyle = INK; G.fillRect(x, y + hh - 1, w, 2.5); G.restore(); rr(x, y, w, h, r, null, d.ult ? GOLD : INK, d.ult ? 4 : 3); if (d.ult) rr(x - 2, y - 2, w + 4, h + 4, r + 1, null, INK, 2);
  tx(d.ten, x + w * .27, y + hh / 2, w * .128, '#fff', { max: w * .69 });
  const m = w * .07, py = y + hh + m * .6, L = dongThe(c), ph = h * (L.length > 2 ? .36 : .42); G.save(); G.beginPath(); G.roundRect(x + m, py, w - m * 2, ph, 5); G.clip(); G.fillStyle = E.l; G.fillRect(x, py, w, ph); G.fillStyle = E.c; G.globalAlpha = .32; for (let i = -2; i < 9; i++) { G.beginPath(); G.moveTo(x + i * w * .2, py); G.lineTo(x + i * w * .2 + w * .1, py); G.lineTo(x + i * w * .2 - ph * .5 + w * .1, py + ph); G.lineTo(x + i * w * .2 - ph * .5, py + ph); G.fill(); } G.globalAlpha = 1; G.restore(); rr(x + m, py, w - m * 2, ph, 5, null, INK, 2);
  const is = Math.min(ph * 1.04, w * .7); ico(G, c, x + w / 2 - is / 2, py + ph / 2 - is / 2, is);
  const ty = py + ph + m * .5, th = y + h - ty - m * .5, big = L.length < 2 ? 1.25 : 1, lh = Math.min(th / L.length, w * .2 * big), z = Math.min(lh * .95, w * .165 * big), y0 = ty + (th - lh * L.length) / 2;
  L.forEach(([k, t], i) => { ico(G, k, x + m * .8, y0 + lh * i + (lh - z) / 2, z); tx(t, x + m * .8 + z + 3, y0 + lh * (i + .5), w * .125 * big, INK, { max: w - m * 1.6 - z - 4 }); });
  // giá nắng
  const q = w * .33; ico(G, 'nang', x - q * .3, y - q * .26, q); tx(d.cost, x - q * .3 + q / 2, y - q * .26 + q / 2, q * .42, INK, { f: 'd', al: 'center' });
  if (o.x2 > 1) { const s = w * .13, t = '×' + o.x2, lw = tw_(t, s) + 8; rr(x + w - lw + 3, y + h - s - 6, lw, s + 8, 6, INK); tx(t, x + w - lw + 7, y + h - s / 2 - 2, s, '#fff'); }
  if (o.no) { rr(x - 1, y - 1, w + 2, h + 2, r, 'rgba(30,28,32,.55)'); if (!o.lock) tx('Thiếu nắng', x + w / 2, y + h * .5, w * .13, '#ffd9a0', { al: 'center', out: INK, ow: 4 }); }
  if (o.lock) { const k = w * .4; ico(G, 'khoa', x + w / 2 - k / 2, y + h * .32, k); tx('Tiến hoá để mở', x + w / 2, y + h * .72, w * .115, '#fff', { al: 'center', out: INK, ow: 4 }); }
}
