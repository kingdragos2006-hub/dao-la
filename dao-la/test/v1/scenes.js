// ===== Phong cảnh: ba vùng và màn mở đầu, co giãn theo khung =====
function grad(g, y0, y1, stops) { const q = g.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => q.addColorStop(i / (stops.length - 1), c)); return q; }
// dải đồi: y gốc, độ cao, số ngọn, hạt giống
function hills(g, w, h, y, amp, n, seed, fill, line) {
  const r = rngFrom(seed); g.beginPath(); g.moveTo(-10, h + 10); g.lineTo(-10, y); let x = -10; const st = (w + 20) / n;
  for (let i = 0; i < n; i++) { const p = amp * (.55 + r() * .6), nx = x + st, dy = y + (r() - .5) * amp * .35; g.bezierCurveTo(x + st * .3, y - p, x + st * .7, y - p, nx, dy); x = nx; }
  g.lineTo(w + 10, h + 10); g.closePath(); g.fillStyle = fill; g.fill(); if (line) { g.strokeStyle = line; g.lineWidth = 3; g.stroke(); }
}
function karst(g, x, y, w, h, c, d) { // núi đá dựng giữa vịnh
  const p = new Path2D(`M${x - w * .5} ${y}C${x - w * .52} ${y - h * .5} ${x - w * .3} ${y - h * .95} ${x - w * .05} ${y - h}C${x + w * .2} ${y - h * 1.02} ${x + w * .28} ${y - h * .62} ${x + w * .36} ${y - h * .55}C${x + w * .5} ${y - h * .45} ${x + w * .5} ${y - h * .2} ${x + w * .54} ${y}Z`);
  g.fillStyle = c; g.fill(p); g.save(); g.clip(p); g.fillStyle = d; g.beginPath(); g.moveTo(x + w * .02, y - h * 1.1); g.bezierCurveTo(x + w * .02, y - h * .6, x + w * .2, y - h * .5, x + w * .12, y); g.lineTo(x + w, y); g.lineTo(x + w, y - h * 1.2); g.fill(); g.restore();
}
function mist(g, w, y, h, c) { const q = g.createLinearGradient(0, y - h, 0, y + h); q.addColorStop(0, c + '00'); q.addColorStop(.5, c + 'cc'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(0, y - h, w, h * 2); }
function cardLeaf(g, x, y, s, an, c) { g.save(); g.translate(x, y); g.rotate(an); g.fillStyle = c; g.beginPath(); g.roundRect(-s * .36, -s * .5, s * .72, s, s * .1); g.fill(); g.strokeStyle = 'rgba(42,24,32,.55)'; g.lineWidth = s * .07; g.stroke(); g.fillStyle = 'rgba(42,24,32,.22)'; g.fill(new Path2D(leaf(-s * .14, s * .2, s * .46, s * .16, -1.05))); g.restore(); }
function grass(g, w, h, y, seed, c1, c2) { const r = rngFrom(seed); for (let i = 0; i < w / 7; i++) { const x = r() * w, hh = 12 + r() * 26; g.strokeStyle = r() < .5 ? c1 : c2; g.lineWidth = 3.5; g.beginPath(); g.moveTo(x, h + 4 - r() * (h - y) * .6); g.quadraticCurveTo(x, h - hh * .5, x + (r() - .5) * 20, y + (h - y) * .5 - hh * .4); g.stroke(); } }

const SCENE = {
  suong(g, w, h) {
    g.fillStyle = grad(g, 0, h * .62, ['#8fc4b7', '#cfe3c0', '#fbeec2']); g.fillRect(0, 0, w, h);
    const s = Math.min(w, h); g.fillStyle = '#fff7d8'; g.beginPath(); g.arc(w * .74, h * .2, s * .1, 0, 7); g.fill();
    hills(g, w, h, h * .4, h * .13, 3, 4, '#a9cfae'); mist(g, w, h * .4, h * .07, '#f8f1d2');
    hills(g, w, h, h * .5, h * .12, 4, 9, '#7fb488');
    // cổng làng
    const gx = w * .22, gy = h * .5, u = s * .0024; g.save(); g.translate(gx, gy); g.scale(u, u); g.translate(-50, -96); const a = pen(g);
    a.p('M14 96V34H86V96H64V66Q50 48 36 66V96Z', '#c98a5a', { lw: 4, k: '#7a4a35', sh: [['M58 30H90V100H70Z', '#a5663f']] }); a.p('M4 36Q14 30 14 20H86Q86 30 96 36Z', '#a8432f', { lw: 4, k: '#6d2a22' }); a.p('M26 20V8H74V20Z', '#c98a5a', { lw: 4, k: '#7a4a35' }); a.p('M18 10Q50 -8 82 10Z', '#a8432f', { lw: 4, k: '#6d2a22' }); g.restore();
    mist(g, w, h * .53, h * .05, '#f8f1d2');
    hills(g, w, h, h * .62, h * .09, 3, 21, '#5c9a63');
    // ao
    g.fillStyle = '#8fcbc4'; g.beginPath(); g.ellipse(w * .66, h * .72, w * .42, h * .055, 0, 0, 7); g.fill(); g.fillStyle = '#c4e6d3'; g.beginPath(); g.ellipse(w * .6, h * .715, w * .2, h * .012, 0, 0, 7); g.fill();
    hills(g, w, h, h * .82, h * .06, 3, 33, '#3f7f4f'); grass(g, w, h, h * .84, 5, '#2f6a45', '#5aa05a');
  },
  nom(g, w, h) {
    g.fillStyle = grad(g, 0, h * .55, ['#2c7f8c', '#7fbfb4', '#e8dfae']); g.fillRect(0, 0, w, h);
    const s = Math.min(w, h); g.fillStyle = 'rgba(255,240,190,.9)'; g.beginPath(); g.arc(w * .28, h * .3, s * .085, 0, 7); g.fill();
    for (const [x, ww, hh] of [[.08, .22, .2], [.42, .16, .15], [.7, .26, .24], [.95, .2, .18]]) karst(g, w * x, h * .5, w * ww, h * hh, '#7db2a4', '#69a094');
    mist(g, w, h * .49, h * .05, '#efe7c0');
    g.fillStyle = grad(g, h * .48, h, ['#8ccabc', '#2f8a92', '#155a6b']); g.fillRect(0, h * .5, w, h * .5);
    for (const [x, ww, hh, y] of [[.86, .34, .26, .58], [.05, .3, .22, .6]]) { karst(g, w * x, h * y, w * ww, h * hh, '#3f8577', '#2a665f'); g.fillStyle = 'rgba(21,70,84,.35)'; g.beginPath(); g.ellipse(w * x, h * y, w * ww * .6, h * .014, 0, 0, 7); g.fill(); }
    // thuyền buồm nâu
    const u = s * .0022; g.save(); g.translate(w * .46, h * .585); g.scale(u, u); g.translate(-50, -96); const a = pen(g);
    a.p('M52 6Q92 34 88 76H52Z', '#c9502f', { lw: 4, k: '#6d2a22', sh: [['M52 26Q74 32 84 44M52 48Q76 52 88 62', '#f0b98a', 4]] }); a.p('M44 18Q14 44 14 74H44Z', '#b5452a', { lw: 4, k: '#6d2a22' }); a.p('M4 80H96Q90 98 72 98H26Q10 98 4 80Z', '#7a4a2c', { lw: 4, k: '#4a2a1c' }); g.restore();
    g.strokeStyle = 'rgba(233,246,226,.55)'; g.lineWidth = 3; const r = rngFrom(8); for (let i = 0; i < 16; i++) { const y = h * (.62 + r() * .3), x = r() * w, l = w * (.03 + r() * .07); g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y); g.stroke(); }
    // lá sen
    for (const [x, y, q] of [[.08, .95, 1.3], [.3, .99, 1], [.92, .94, 1.4], [.72, .995, 1.1]]) { g.fillStyle = '#1f6b52'; g.beginPath(); g.ellipse(w * x, h * y + 5, s * .13 * q, s * .042 * q, 0, 0, 7); g.fill(); g.fillStyle = '#3f9a63'; g.beginPath(); g.ellipse(w * x, h * y, s * .13 * q, s * .042 * q, 0, .3, 6.1); g.lineTo(w * x, h * y); g.fill(); }
    g.save(); g.translate(w * .13, h * .915); g.scale(u * .55, u * .55); const b = pen(g); for (const t of [-1, 1, -.5, .5, 0]) b.p(leaf(0, 20, 62, 17, -1.57 + t * .85), t ? '#ee9fb0' : '#f9ccd2', { lw: 4, k: '#a14a66' }); g.restore();
  },
  sam(g, w, h) {
    g.fillStyle = grad(g, 0, h * .6, ['#33203f', '#8a3550', '#f08a4b']); g.fillRect(0, 0, w, h);
    const s = Math.min(w, h), r = rngFrom(3);
    g.fillStyle = '#fbd58a'; g.beginPath(); g.arc(w * .5, h * .5, s * .15, 0, 7); g.fill();
    const cl = (x, y, q, c) => { g.fillStyle = c; g.beginPath(); for (const [dx, dy, rr] of [[-1.6, .2, .7], [-.8, -.2, .95], [.2, -.35, 1.1], [1.1, 0, .85], [1.9, .25, .55]]) { g.moveTo(x + dx * q, y + dy * q); g.arc(x + dx * q, y + dy * q, rr * q, 0, 7); } g.fill(); g.fillRect(x - 2.2 * q, y + .2 * q, 4.6 * q, .55 * q); };
    cl(w * .16, h * .12, s * .085, '#4a2c50'); cl(w * .84, h * .08, s * .1, '#4a2c50'); cl(w * .56, h * .03, s * .09, '#3d2547');
    for (const [x, y, q] of [[.18, .17, .0042], [.86, .14, .0052]]) { g.fillStyle = '#ffe58a'; g.fill(new Path2D(bolt(w * x, h * y, s * q))); }
    const mesa = (x, y, ww, hh, c, d) => { const p = new Path2D(`M${x - ww * .6} ${y}L${x - ww * .4} ${y - hh * .7}L${x - ww * .3} ${y - hh * .72}L${x - ww * .22} ${y - hh}H${x + ww * .24}L${x + ww * .32} ${y - hh * .6}L${x + ww * .42} ${y - hh * .56}L${x + ww * .62} ${y}Z`); g.fillStyle = c; g.fill(p); g.save(); g.clip(p); g.fillStyle = d; g.beginPath(); g.moveTo(x + ww * .08, y - hh); g.lineTo(x + ww * .2, y); g.lineTo(x + ww, y); g.lineTo(x + ww, y - hh); g.fill(); g.strokeStyle = d; g.lineWidth = 4; g.beginPath(); for (const t of [.3, .5, .8]) { g.moveTo(x - ww, y - hh * t); g.lineTo(x + ww, y - hh * t + 6); } g.stroke(); g.restore(); };
    mesa(w * .14, h * .62, w * .42, h * .24, '#a8485a', '#8d3a50'); mesa(w * .88, h * .62, w * .44, h * .3, '#a8485a', '#8d3a50');
    hills(g, w, h, h * .63, h * .05, 4, 14, '#7e3247'); mesa(w * .02, h * .76, w * .3, h * .26, '#6a2840', '#532036'); mesa(w * 1.0, h * .78, w * .26, h * .24, '#6a2840', '#532036');
    hills(g, w, h, h * .8, h * .07, 3, 40, '#54213a'); grass(g, w, h, h * .84, 6, '#c9772f', '#8d4130');
  },
  dao(g, w, h) { // màn mở đầu: cây lá bài giữa đảo, mặt trời son
    const s = w > h * 1.15 ? Math.min(w * .6, h * .84) : Math.min(w, h * .62), cx = w * (w > h * 1.15 ? .69 : .5), by = h * (w > h * 1.15 ? .8 : .72);
    g.fillStyle = '#f3ddb0'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#e9cf9a'; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(w * ((i * .37) % 1), h * (.06 + i * .075), w * .22, h * .008, 0, 0, 7); g.fill(); }
    g.fillStyle = '#d5402b'; g.beginPath(); g.arc(cx, by - s * .52, s * .43, 0, 7); g.fill();
    g.fillStyle = '#17505f'; g.fillRect(0, by - s * .03, w, h); g.fillStyle = '#1f6676'; for (let j = 0; j < 9; j++) for (let i = -1; i < w / 46 + 1; i++) { const x = i * 46 + (j % 2) * 23, y = by + 10 + j * j * 3 + j * 14; g.beginPath(); g.arc(x, y + 20, 21, Math.PI, 0); g.arc(x, y + 20, 14, 0, Math.PI, true); g.fill(); }
    // đảo
    g.fillStyle = INK; g.beginPath(); g.ellipse(cx, by, s * .56, s * .115, 0, 0, 7); g.fill(); g.fillStyle = '#e3b566'; g.beginPath(); g.ellipse(cx, by - 4, s * .55, s * .105, 0, 0, 7); g.fill(); g.fillStyle = '#4f9a55'; g.beginPath(); g.ellipse(cx, by - s * .03, s * .48, s * .085, 0, 0, 7); g.fill();
    const q = s / 200; g.save(); g.translate(cx - 100 * q, by - 196 * q); g.scale(q, q); const a = pen(g);
    a.p('M84 190Q94 140 82 104Q70 84 48 74L54 66Q78 70 90 86Q92 62 84 40L94 38Q104 60 104 84Q118 66 142 62L146 70Q122 80 114 104Q106 142 122 190Z', '#7a4a2c', { lw: 4.5, sh: [['M104 30Q100 140 112 194H140V40Z', '#573220']] });
    const r = rngFrom(17), cs = ['#5fae5a', '#8cc665', '#f0b42e', '#4fa79b', '#f8ecd2', '#3f8a4a'];
    for (let i = 0; i < 118; i++) { const t = r() * 6.283, d = Math.sqrt(r()), k = i % 3, [ox, oy, rx, ry] = [[100, 42, 52, 34], [50, 62, 36, 24], [150, 60, 36, 24]][k]; cardLeaf(g, ox + Math.cos(t) * rx * d, oy + Math.sin(t) * ry * d, 19 + r() * 7, (r() - .5) * 2.4, cs[Math.floor(r() * cs.length)]); }
    g.restore();
    for (const [x, y, z, t, c] of [[.1, .3, .07, .5, '#f8ecd2'], [.9, .24, .08, -.6, '#8cc665'], [.06, .55, .06, 1.1, '#4fa79b'], [.94, .52, .065, .9, '#f0b42e'], [.2, .16, .055, -.3, '#5fae5a'], [.8, .13, .06, .4, '#f8ecd2']]) cardLeaf(g, w * x, h * y, s * z * 1.4, t, c);
  },
};
const scCache = new Map();
function sceneOf(kind, w, h) {
  const k = kind + Math.round(w) + 'x' + Math.round(h) + '@' + (DPR * U).toFixed(2); let c = scCache.get(k); if (c) return c;
  const q = Math.min(2, DPR * U); // nền không cần nét tối đa
  c = mkCanvas(Math.ceil(w * q), Math.ceil(h * q)); const g = c.getContext('2d'); g.scale(q, q); SCENE[kind](g, w, h);
  if (scCache.size > 5) scCache.delete(scCache.keys().next().value); scCache.set(k, c); return c;
}
const drawScene = (g, kind, x, y, w, h) => g.drawImage(sceneOf(kind, w, h), x, y, w, h);
