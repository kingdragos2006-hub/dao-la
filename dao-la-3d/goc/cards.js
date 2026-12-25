// ===== Thẻ thú và ô kỹ năng =====
const baseCache = new Map();
const FLIP = { thoiloi: 1, co: 1 }, FLIP_P = { lac: 1 }; // vẽ quay trái, vẽ quay phải
// khung thẻ thú (phần tĩnh), nhớ đệm
function thuBase(id, evo, w, h, o) {
  const q = RS(), k = [id, +evo || 0, Math.round(w * q), Math.round(h * q), o.flip ? 1 : 0, o.boss ? 1 : 0, o.nb ? 1 : 0, o.bare ? 1 : 0].join(); let c = baseCache.get(k); if (c) return c;
  const M = 16; c = mkCanvas(Math.ceil((w + M * 2) * q), Math.ceil((h + M * 2) * q)); const g = c.getContext('2d'); g.scale(q, q); g.translate(M, M);
  const sp = SPECIES[id], E = EL[sp.el], r = w * .085;
  const cham = sp.mot && !o.boss; // thú câu đố: nền vải chàm chấm sáp ong
  rr(2, 5, w, h, r, 'rgba(12,20,24,.4)', null, 0, g); rr(0, 0, w, h, r, o.boss ? '#5a1d2a' : cham ? '#37326b' : PAPER, INK, 3, g);
  if (cham) { g.fillStyle = '#c9c6ee'; const b = w * .028, n = Math.round(w / 9), nv = Math.round(h / 9); for (let i = 1; i < n; i++) for (const yy of [b, h - b]) { g.beginPath(); g.arc(i * w / n, yy, w * .009, 0, 7); g.fill(); } for (let i = 1; i < nv; i++) for (const xx of [b, w - b]) { g.beginPath(); g.arc(xx, i * h / nv, w * .009, 0, 7); g.fill(); } }
  const m = w * .055, foot = o.bare ? m : o.nb ? h * .17 : h * .3, wy = m, wh = h - m - foot;
  g.save(); g.beginPath(); g.roundRect(m, wy, w - m * 2, wh, r * .6); g.clip(); g.fillStyle = E.l; g.fillRect(0, 0, w, h);
  g.fillStyle = E.c; g.globalAlpha = .5; for (let i = 0; i < 12; i++) { const a0 = i * Math.PI / 6 + .12, a1 = a0 + Math.PI / 12; g.beginPath(); g.moveTo(w / 2, wy + wh * .62); g.lineTo(w / 2 + Math.cos(a0) * w * 2, wy + wh * .62 + Math.sin(a0) * w * 2); g.lineTo(w / 2 + Math.cos(a1) * w * 2, wy + wh * .62 + Math.sin(a1) * w * 2); g.fill(); } g.globalAlpha = 1;
  g.fillStyle = E.c; g.beginPath(); g.ellipse(w / 2, wy + wh * 1.02, w * .62, wh * .22, 0, 0, 7); g.fill(); g.restore();
  g.beginPath(); g.roundRect(m, wy, w - m * 2, wh, r * .6); g.lineWidth = 2.5; g.strokeStyle = o.boss ? GOLD : INK; g.stroke();
  const s = Math.min(w * 1.02, wh * 1.2), ax = (w - s) / 2, ay = wy + wh - s * .945; g.fillStyle = 'rgba(20,14,18,.28)'; g.beginPath(); g.ellipse(w / 2, wy + wh - s * .035, s * .33, s * .045, 0, 0, 7); g.fill();
  drawArt(g, id, evo, ax, ay, s, { flip: o.flip });
  if (!o.bare) { const n = tenThu(id, evo); tx(n, w / 2, o.nb ? h - foot * .5 : h - foot + (foot - w * .19) * .42, w * .118, o.boss ? '#ffe3a0' : cham ? '#fff2c9' : INK, { g, al: 'center', max: w - 10, out: o.boss ? '#5a1d2a' : cham ? '#241f4d' : PAPER, ow: w * .04 }); }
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
    const bh = w * .125, bx = x + w * .05, by = y + h - bh - w * .1, bw = w * .9, p = o.hp / o.max; bar(bx, by, bw, bh, p, p > .5 ? '#57a84c' : p > .22 ? '#eda42a' : '#dc4530', '#4b3a3c', (o.ghost || o.hp) / o.max);
    if (o.sh > 0.5) { const sw = Math.min(1, o.sh / o.max) * (bw - 4); rr(bx + 2, by + 2, Math.max(4, sw), bh - 4, 4, 'rgba(160,220,240,.92)', '#2c6a86', 1.5); }
    tx(Math.ceil(o.hp) + (o.sh > .5 ? ' +' + Math.ceil(o.sh) : ''), x + w / 2, by + bh / 2, bh * .84, '#fff', { al: 'center', out: INK, ow: 3.5 });
    if (o.no != null) { const ny = by + bh + 1.5, nh = w * .062, pn = clamp(o.no / (o.noMax || 100), 0, 1); rr(bx, ny, bw, nh, nh / 2, INK); if (pn > 0) rr(bx + 1.5, ny + 1.5, Math.max(nh - 3, (bw - 3) * pn), nh - 3, nh / 2, pn >= 1 ? '#ffd84a' : '#e07b2f'); }
  }
  if (o.fx) { const ks = Object.keys(o.fx).filter(k => FX[k]), z = w * .19; ks.slice(0, 3).forEach((k, i) => { const fx = x + 3 + i * (z + 1), fy = y + h * .7 - z - 6; rr(fx, fy, z, z, z * .3, FX[k].xau ? '#7e2b33' : '#2d6b4f', '#fff', 1.8); ico(G, FXI[k], fx + z * .09, fy + z * .09, z * .82); if (o.fx[k] > 0 && o.fx[k] < 9) { const q = Math.max(11, z * .5); tx(o.fx[k], fx + z - q * .16, fy + z - q * .2, q, '#fff', { al: 'center', out: INK, ow: 3 }); } }); if (ks.length > 3) { const fx = x + 3 + 3 * (z + 1), fy = y + h * .7 - z - 6; rr(fx, fy, z, z, z * .3, INK, '#fff', 1.8); tx('+' + (ks.length - 3), fx + z / 2, fy + z / 2, Math.max(11, z * .52), '#fff', { al: 'center' }); } }
  if (o.dark) { rr(x - 2, y - 2, w + 4, h + 4, w * .1, `rgba(16,24,30,${o.dark})`); }
  if (o.flash) { G.globalAlpha = o.flash; rr(x, y, w, h, w * .085, '#fff'); G.globalAlpha = 1; }
}
// thẻ úp: hoa văn lá
function backCard(x, y, w, h, c = DEEP) { rr(x + 2, y + 4, w, h, w * .1, 'rgba(12,20,24,.35)'); rr(x, y, w, h, w * .1, PAPER, INK, 3); rr(x + w * .07, y + w * .07, w * .86, h - w * .14, w * .06, c, INK, 2); ico(G, 'la', x + w * .22, y + h / 2 - w * .28, w * .56); }

// ô vuông có tranh của một kỹ năng
function oKN(x, y, z, k, el, o = {}) {
  const d = KN[k], E = d.n ? { c: '#7b6a5c', l: '#ddcfb4' } : EL[el]; rr(x, y, z, z, z * .2, o.toi ? '#5b6a6d' : E.l, d.ult ? GOLD : INK, d.ult ? 3.5 : 2.5);
  G.save(); G.beginPath(); G.roundRect(x + 2, y + 2, z - 4, z - 4, z * .16); G.clip(); G.fillStyle = E.c; G.globalAlpha = .3; for (let i = -1; i < 5; i++) { G.beginPath(); G.moveTo(x + i * z * .34, y); G.lineTo(x + i * z * .34 + z * .17, y); G.lineTo(x + i * z * .34 - z * .4 + z * .17, y + z); G.lineTo(x + i * z * .34 - z * .4, y + z); G.fill(); } G.globalAlpha = o.toi ? .45 : 1; ico(G, k, x + z * .06, y + z * .06, z * .88); G.restore();
}
/* Thẻ kỹ năng nằm ngang. o: sel, cho (chữ báo chưa dùng được), so (số lượt chờ), no / noMax (thanh nộ của chiêu cuối), khoa */
function theKN(x, y, w, h, k, el, i, o = {}) {
  const d = KN[k], E = d.n ? { c: '#7b6a5c', d: '#4d4038' } : EL[el], z = Math.min(h - 14, w * .32, 74), on = !o.cho;
  if (o.sel) { glowBox(x, y, w, h, GOLD); rr(x - 3, y - 3, w + 6, h + 6, 15, null, GOLD, 4); }
  rr(x + 2, y + 4, w, h, 12, 'rgba(12,20,24,.4)'); rr(x, y, w, h, 12, on ? PAPER : '#b9b2a2', d.ult && on ? GOLD : INK, d.ult && on ? 4 : 3);
  if (d.ult && o.noMax) { const p = clamp(o.no / o.noMax, 0, 1); G.save(); G.beginPath(); G.roundRect(x + 2, y + 2, w - 4, h - 4, 10); G.clip(); G.fillStyle = on ? '#ffe9a3' : 'rgba(240,180,46,.55)'; G.fillRect(x, y + h * (1 - p), w, h * p); G.restore(); }
  oKN(x + 7, y + (h - z) / 2, z, k, el, { toi: !on });
  const X = x + z + 14, w1 = w - z - 20, L = ganKN(k), n = Math.min(L.length, h > 104 ? 4 : h > 84 ? 3 : 2), lh = h > 100 ? 18 : 16.5, y0 = y + h / 2 - (n * lh + 19) / 2;
  tx(d.ten, X, y0 + 9, 14.5, on ? E.d : '#4a4540', { max: w1 });
  L.slice(0, n).forEach(([ic, t0, t1], j) => { const t = t1 && tw_(t0, 12.5, 'b') > w1 - 17 ? t1 : t0; const Y = y0 + 21 + lh * (j + .5); ico(G, ic, X - 1, Y - 7.5, 15); tx(t + (j === n - 1 && L.length > n ? ', ...' : ''), X + 17, Y, 12.5, INK, { f: 'b', max: w1 - 17 }); });
  if (o.so) { rr(x + 7, y + (h - z) / 2, z, z, z * .2, 'rgba(20,18,24,.62)'); tx(o.so, x + 7 + z / 2, y + h / 2 - 4, z * .46, '#fff', { f: 'd', al: 'center', out: INK }); tx('lượt nữa', x + 7 + z / 2, y + h / 2 + z * .3, 11.5, '#ffe9a3', { al: 'center', out: INK, ow: 3, max: z }); }
  else if (o.khoa) { rr(x + 7, y + (h - z) / 2, z, z, z * .2, 'rgba(20,18,24,.62)'); ico(G, 'khoa', x + 7 + z * .22, y + h / 2 - z * .36, z * .56); tx('Cấp ' + o.khoa, x + 7 + z / 2, y + h / 2 + z * .34, 12, '#ffe9a3', { al: 'center', out: INK, ow: 3 }); }
  else if (d.ult && o.noMax && !on) { rr(x + 7, y + (h - z) / 2, z, z, z * .2, 'rgba(20,18,24,.5)'); tx(Math.floor(o.no) + '/' + o.noMax, x + 7 + z / 2, y + h / 2 - 5, 15, '#fff', { al: 'center', out: INK, max: z - 4 }); tx('nộ', x + 7 + z / 2, y + h / 2 + 11, 12, '#ffe9a3', { al: 'center', out: INK, ow: 3 }); }
}
// bảng mô tả đủ số của một kỹ năng: mỗi ý một dòng, có nhãn, tên hiệu ứng và con số tô màu. Trả về chiều cao đã dùng
const TU_MAU = (() => { const m = {}; for (const k in FX) FX[k].ten.split(' ').forEach((t, i, a) => { (m[t] = m[t] || []).push([a, i, FX[k].xau ? '#b0331f' : '#2d6b4f']); }); return m; })();
function toMau(ws) { const c = ws.map(w => /^[(+−]?\d+([.,]\d+)?%?[),.]*$/.test(w) ? '#8a5200' : null), s = ws.map(w => w.replace(/[(),.:]/g, '')); for (let i = 0; i < ws.length; i++) for (const [a, j, mau] of TU_MAU[s[i]] || []) if (!j && a.every((t, n) => s[i + n] === t)) { a.forEach((_, n) => { c[i + n] = mau; }); break; } return c; }
function bangKN(x, y, w, k, el, i, u, size = 13.5) {
  let q = y; const lh = size * 1.34; for (const [a, b] of dongKN(k, el, i, u)) { const s = a + ': ', lw = tw_(s, size), t = [], ws = b.split(' '), mau = toMau(ws); let cur = '', W1 = w - lw, d0 = 0, n = 0; G.font = FONT.b(size); ws.forEach((c, i) => { const z = cur ? cur + ' ' + c : c; if (cur && G.measureText(z).width > W1) { t.push([d0, i]); d0 = i; cur = c; W1 = w; } else cur = z; n = i; }); t.push([d0, n + 1]); tx(s, x, q + lh / 2, size, '#8e2320');
    t.forEach(([i0, i1], j) => { let X = x + (j ? 0 : lw); const Y = q + lh * (j + .5); for (let i = i0; i < i1;) { let e = i + 1; while (e < i1 && mau[e] === mau[i]) e++; const p = ws.slice(i, e).join(' ') + ' ', m = mau[i]; tx(p, X, Y, size, m || INK, { f: 'b' }); G.font = FONT.b(size); X += G.measureText(p).width; i = e; } }); q += lh * t.length + 3; }
  return q - y;
}
function moKN(k, el, i, u) {
  const d = KN[k], w = Math.min(560, W - 40), cao = () => { const f = tx; let h = 0; const lh = 14 * 1.34; for (const [a, b] of dongKN(k, el, i, u)) { const lw = tw_(a + ': ', 14); let n = 1, cur = '', W1 = w - 116 - lw; G.font = FONT.b(14); for (const c of b.split(' ')) { const z = cur ? cur + ' ' + c : c; if (cur && G.measureText(z).width > W1) { n++; cur = c; W1 = w - 116; } else cur = z; } h += lh * n + 3; } return h; };
  openModal(sheet(w, () => Math.max(140, 66 + cao() + 14), d.ten, (x, y, w1) => { oKN(x + 18, y + 58, 66, k, el); tx(O_TEN[i] || '', x + 51, y + 138, 12.5, '#5d4a48', { al: 'center', max: 78 }); bangKN(x + 98, y + 54, w1 - 116, k, el, i, u, 14); }));
}
