// ===== Phong cảnh: ba vùng và màn mở đầu, co giãn theo khung =====
const _gradCache = new WeakMap();
function grad(g, y0, y1, stops) {
  let m = _gradCache.get(g);
  if (!m) { m = new Map(); _gradCache.set(g, m); }
  const k = y0 + '|' + y1 + '|' + stops.join(',');
  let q = m.get(k);
  if (!q) {
    if (m.size > 96) m.clear();
    q = g.createLinearGradient(0, y0, 0, y1);
    for (let i = 0; i < stops.length; i++) q.addColorStop(i / (stops.length - 1), stops[i]);
    m.set(k, q);
  }
  return q;
}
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

// biển kiểu tranh khắc gỗ dân gian: mảng màu phẳng, nét mực đậm, sóng dài đuổi nhau, đầu sóng cuộn móc câu; mỗi lớp chỉ ba lần tô nên nhẹ máy
function song(g, w, h, y0, s) {
  const mau = ['#2f8577', '#226e72', '#2f8577', '#1c5c68', '#256f70', '#174f5e'], k = s / 330;
  g.save(); g.lineJoin = g.lineCap = 'round'; g.fillStyle = '#e3b566'; g.fillRect(0, y0 - 3.5 * k, w, 6 * k); g.fillStyle = '#1c5c68'; g.fillRect(0, y0, w, h - y0 + 2);
  for (let j = 0, y = y0 + 25 * k; j < 7 && y - (19 + j * 3.4) * k < h; j++) {
    const U = (118 + j * 17) * k, A = (19 + j * 3.4) * k, than = new Path2D(), van = new Path2D(), nen = new Path2D(), x0 = -U * (.2 + (j * .43) % 1), day = Math.min(h + 6, y + (32 + j * 6) * k); let x = x0; than.moveTo(x, y); nen.moveTo(x, day); nen.lineTo(x, y);
    for (; x < w + U; x += U) {
      const X = t => x + U * t, Y = t => y - A * t;
      for (const p of [than, nen]) { p.bezierCurveTo(X(.3), Y(-.05), X(.4), Y(1), X(.66), Y(1)); p.bezierCurveTo(X(.86), Y(1), X(.9), Y(.1), X(1), Y(0)); }
      than.moveTo(X(.66), Y(1)); than.bezierCurveTo(X(.84), Y(.98), X(.87), Y(.2), X(.74), Y(.14)); than.bezierCurveTo(X(.63), Y(.12), X(.62), Y(.66), X(.7), Y(.64)); than.bezierCurveTo(X(.76), Y(.62), X(.75), Y(.4), X(.71), Y(.4)); than.moveTo(X(1), Y(0));
      van.moveTo(X(.2), Y(-.22)); van.bezierCurveTo(X(.38), Y(-.12), X(.44), Y(.62), X(.57), Y(.7)); van.moveTo(X(.34), Y(-.42)); van.bezierCurveTo(X(.44), Y(-.34), X(.5), Y(.1), X(.56), Y(.24));
    }
    nen.lineTo(x, day); nen.closePath(); g.fillStyle = mau[j % 6]; g.fill(nen); g.strokeStyle = '#143a48'; g.lineWidth = 4.2 * k; g.stroke(than); g.strokeStyle = j % 2 ? 'rgba(227,181,102,.8)' : 'rgba(243,226,184,.62)'; g.lineWidth = 2.6 * k; g.stroke(van);
    y += (25 + j * 5) * k;
  }
  g.restore();
}

const SCENE = {
  suong(g, w, h) {
    g.fillStyle = grad(g, 0, h * .65, ['#66b9d4', '#b4e0c8', '#fff0bf']); g.fillRect(0, 0, w, h);
    const s = Math.min(w, h);
    // hào quang mặt trời ấm và tia nắng xiên qua sương sớm
    const sg = g.createRadialGradient(w * .74, h * .2, s * .03, w * .74, h * .2, s * .38);
    sg.addColorStop(0, 'rgba(255,252,226,.95)'); sg.addColorStop(.35, 'rgba(255,236,166,.42)'); sg.addColorStop(1, 'rgba(255,230,150,0)');
    g.fillStyle = sg; g.beginPath(); g.arc(w * .74, h * .2, s * .38, 0, 7); g.fill();
    g.fillStyle = '#fff9df'; g.beginPath(); g.arc(w * .74, h * .2, s * .095, 0, 7); g.fill();
    g.save(); g.fillStyle = 'rgba(255,248,205,.18)';
    for (const [rx, rw] of [[.12, .11], [.36, .13], [.58, .12]]) { g.beginPath(); g.moveTo(w * .74, h * .18); g.lineTo(w * rx, h * .85); g.lineTo(w * (rx + rw), h * .85); g.closePath(); g.fill(); }
    g.restore();
    may(g, w * .18, h * .16, s * .065, 'rgba(255,252,240,.85)'); may(g, w * .52, h * .12, s * .055, 'rgba(255,252,240,.75)');
    hills(g, w, h, h * .4, h * .13, 3, 4, '#92c99d'); mist(g, w, h * .4, h * .07, '#faf3d6');
    hills(g, w, h, h * .5, h * .12, 4, 9, '#6aad78');
    // cổng làng
    const gx = w * .22, gy = h * .5, u = s * .0024; g.save(); g.translate(gx, gy); g.scale(u, u); g.translate(-50, -96); const a = pen(g);
    a.p('M14 96V34H86V96H64V66Q50 48 36 66V96Z', '#c98a5a', { lw: 4, k: '#7a4a35', sh: [['M58 30H90V100H70Z', '#a5663f']] }); a.p('M4 36Q14 30 14 20H86Q86 30 96 36Z', '#a8432f', { lw: 4, k: '#6d2a22' }); a.p('M26 20V8H74V20Z', '#c98a5a', { lw: 4, k: '#7a4a35' }); a.p('M18 10Q50 -8 82 10Z', '#a8432f', { lw: 4, k: '#6d2a22' }); g.restore();
    mist(g, w, h * .53, h * .05, '#faf3d6');
    hills(g, w, h, h * .62, h * .09, 3, 21, '#4f9458');
    // ao làng lấp lánh nắng
    g.fillStyle = '#6ec6c4'; g.beginPath(); g.ellipse(w * .66, h * .72, w * .42, h * .058, 0, 0, 7); g.fill();
    g.fillStyle = '#d4f5e4'; g.beginPath(); g.ellipse(w * .6, h * .715, w * .22, h * .014, 0, 0, 7); g.fill();
    hills(g, w, h, h * .82, h * .06, 3, 33, '#387a48'); grass(g, w, h, h * .84, 5, '#2b6640', '#5aa658');
  },
  nom(g, w, h) {
    g.fillStyle = grad(g, 0, h * .55, ['#1c7d96', '#6cc5be', '#f7ecc0']); g.fillRect(0, 0, w, h);
    const s = Math.min(w, h);
    const sg = g.createRadialGradient(w * .28, h * .28, s * .02, w * .28, h * .28, s * .36);
    sg.addColorStop(0, 'rgba(255,248,214,.95)'); sg.addColorStop(.4, 'rgba(255,226,150,.38)'); sg.addColorStop(1, 'rgba(255,220,140,0)');
    g.fillStyle = sg; g.beginPath(); g.arc(w * .28, h * .28, s * .36, 0, 7); g.fill();
    g.fillStyle = '#fff5d4'; g.beginPath(); g.arc(w * .28, h * .28, s * .085, 0, 7); g.fill();
    may(g, w * .68, h * .14, s * .068, 'rgba(255,253,242,.82)');
    for (const [x, ww, hh] of [[.08, .22, .2], [.42, .16, .15], [.7, .26, .24], [.95, .2, .18]]) karst(g, w * x, h * .5, w * ww, h * hh, '#73aea2', '#5b968c');
    mist(g, w, h * .49, h * .05, '#f4ecc6');
    g.fillStyle = grad(g, h * .48, h, ['#7cc8be', '#228896', '#105468']); g.fillRect(0, h * .5, w, h * .5);
    // dải ánh nắng lấp lánh xuống mặt vịnh
    g.fillStyle = 'rgba(255,246,198,.26)';
    for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(w * .28, h * (.53 + i * .065), w * (.09 - i * .008), h * .009, 0, 0, 7); g.fill(); }
    for (const [x, ww, hh, y] of [[.86, .34, .26, .58], [.05, .3, .22, .6]]) { karst(g, w * x, h * y, w * ww, h * hh, '#3b8477', '#26635c'); g.fillStyle = 'rgba(21,70,84,.35)'; g.beginPath(); g.ellipse(w * x, h * y, w * ww * .6, h * .014, 0, 0, 7); g.fill(); }
    // thuyền buồm nâu
    const u = s * .0022; g.save(); g.translate(w * .46, h * .585); g.scale(u, u); g.translate(-50, -96); const a = pen(g);
    a.p('M52 6Q92 34 88 76H52Z', '#c9502f', { lw: 4, k: '#6d2a22', sh: [['M52 26Q74 32 84 44M52 48Q76 52 88 62', '#f0b98a', 4]] }); a.p('M44 18Q14 44 14 74H44Z', '#b5452a', { lw: 4, k: '#6d2a22' }); a.p('M4 80H96Q90 98 72 98H26Q10 98 4 80Z', '#7a4a2c', { lw: 4, k: '#4a2a1c' }); g.restore();
    g.strokeStyle = 'rgba(233,246,226,.55)'; g.lineWidth = 3; const r = rngFrom(8); for (let i = 0; i < 16; i++) { const y = h * (.62 + r() * .3), x = r() * w, l = w * (.03 + r() * .07); g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y); g.stroke(); }
    // lá sen
    for (const [x, y, q] of [[.08, .95, 1.3], [.3, .99, 1], [.92, .94, 1.4], [.72, .995, 1.1]]) { g.fillStyle = '#1f6b52'; g.beginPath(); g.ellipse(w * x, h * y + 5, s * .13 * q, s * .042 * q, 0, 0, 7); g.fill(); g.fillStyle = '#3f9a63'; g.beginPath(); g.ellipse(w * x, h * y, s * .13 * q, s * .042 * q, 0, .3, 6.1); g.lineTo(w * x, h * y); g.fill(); }
    g.save(); g.translate(w * .13, h * .915); g.scale(u * .55, u * .55); const b = pen(g); for (const t of [-1, 1, -.5, .5, 0]) b.p(leaf(0, 20, 62, 17, -1.57 + t * .85), t ? '#ee9fb0' : '#f9ccd2', { lw: 4, k: '#a14a66' }); g.restore();
  },
  sam(g, w, h) {
    g.fillStyle = grad(g, 0, h * .6, ['#3a2042', '#9b3a4f', '#f7984d']); g.fillRect(0, 0, w, h);
    const s = Math.min(w, h);
    const sg = g.createRadialGradient(w * .5, h * .48, s * .05, w * .5, h * .48, s * .38);
    sg.addColorStop(0, 'rgba(255,232,162,.92)'); sg.addColorStop(.5, 'rgba(255,154,74,.32)'); sg.addColorStop(1, 'rgba(240,110,50,0)');
    g.fillStyle = sg; g.beginPath(); g.arc(w * .5, h * .48, s * .38, 0, 7); g.fill();
    g.fillStyle = '#fbd58a'; g.beginPath(); g.arc(w * .5, h * .5, s * .15, 0, 7); g.fill();
    const cl = (x, y, q, c) => { g.fillStyle = c; g.beginPath(); for (const [dx, dy, rr] of [[-1.6, .2, .7], [-.8, -.2, .95], [.2, -.35, 1.1], [1.1, 0, .85], [1.9, .25, .55]]) { g.moveTo(x + dx * q, y + dy * q); g.arc(x + dx * q, y + dy * q, rr * q, 0, 7); } g.fill(); g.fillRect(x - 2.2 * q, y + .2 * q, 4.6 * q, .55 * q); };
    cl(w * .16, h * .12, s * .085, '#4a2c50'); cl(w * .84, h * .08, s * .1, '#4a2c50'); cl(w * .56, h * .03, s * .09, '#3d2547');
    for (const [x, y, q] of [[.18, .17, .0042], [.86, .14, .0052]]) { g.fillStyle = '#ffe58a'; g.fill(new Path2D(bolt(w * x, h * y, s * q))); }
    const mesa = (x, y, ww, hh, c, d) => { const p = new Path2D(`M${x - ww * .6} ${y}L${x - ww * .4} ${y - hh * .7}L${x - ww * .3} ${y - hh * .72}L${x - ww * .22} ${y - hh}H${x + ww * .24}L${x + ww * .32} ${y - hh * .6}L${x + ww * .42} ${y - hh * .56}L${x + ww * .62} ${y}Z`); g.fillStyle = c; g.fill(p); g.save(); g.clip(p); g.fillStyle = d; g.beginPath(); g.moveTo(x + ww * .08, y - hh); g.lineTo(x + ww * .2, y); g.lineTo(x + ww, y); g.lineTo(x + ww, y - hh); g.fill(); g.strokeStyle = d; g.lineWidth = 4; g.beginPath(); for (const t of [.3, .5, .8]) { g.moveTo(x - ww, y - hh * t); g.lineTo(x + ww, y - hh * t + 6); } g.stroke(); g.restore(); };
    mesa(w * .14, h * .62, w * .42, h * .24, '#a8485a', '#8d3a50'); mesa(w * .88, h * .62, w * .44, h * .3, '#a8485a', '#8d3a50');
    hills(g, w, h, h * .63, h * .05, 4, 14, '#7e3247'); mesa(w * .02, h * .76, w * .3, h * .26, '#6a2840', '#532036'); mesa(w * 1.0, h * .78, w * .26, h * .24, '#6a2840', '#532036');
    hills(g, w, h, h * .8, h * .07, 3, 40, '#54213a'); grass(g, w, h, h * .84, 6, '#c9772f', '#8d4130');
  },
  dao(g, w, h) { // màn mở đầu lễ hội Đông – Xuân: cây lá bài giữa đảo phủ tuyết nhẹ, hoa đào hoa mai & đèn lồng đỏ đón năm mới
    const s = Math.min(w * .56, h * .86), cx = w * .5, by = h * .82;
    g.fillStyle = grad(g, 0, h * .78, ['#1a465c', '#3c7a8a', '#d7b58a', '#f6dab0']); g.fillRect(0, 0, w, h);
    // mây đông ánh vàng và sao sớm lấp lánh trên trời
    g.fillStyle = 'rgba(255,246,225,.22)'; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(w * ((i * .37 + .08) % 1), h * (.07 + i * .065), w * .22, h * .011, 0, 0, 7); g.fill(); }
    for (let i = 0; i < 18; i++) { const sx = w * (((i * 73 + 17) % 100) / 100), sy = h * (((i * 41 + 9) % 44) / 100); g.fillStyle = i % 3 ? 'rgba(255,248,220,.55)' : 'rgba(186,238,255,.5)'; g.beginPath(); g.arc(sx, sy, 1.4 + (i % 3) * .6, 0, 7); g.fill(); }
    // mặt trời son năm mới nằm chính giữa phía sau đảo
    g.fillStyle = '#f0b640'; g.beginPath(); g.arc(cx, by - s * .5, s * .46, 0, 7); g.fill();
    g.fillStyle = '#d5402b'; g.beginPath(); g.arc(cx, by - s * .5, s * .432, 0, 7); g.fill();
    song(g, w, h, by - s * .03, s);
    // đảo trung tâm phủ cỏ xanh & mảng tuyết đông
    g.fillStyle = INK; g.beginPath(); g.ellipse(cx, by, s * .74, s * .125, 0, 0, 7); g.fill();
    g.fillStyle = '#e3b566'; g.beginPath(); g.ellipse(cx, by - 4, s * .725, s * .114, 0, 0, 7); g.fill();
    g.fillStyle = '#4f9a55'; g.beginPath(); g.ellipse(cx, by - s * .03, s * .64, s * .092, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(246,252,255,.86)'; g.beginPath(); g.ellipse(cx - s * .24, by - s * .035, s * .22, s * .034, -.06, 0, 7); g.ellipse(cx + s * .26, by - s * .03, s * .2, s * .032, .05, 0, 7); g.ellipse(cx, by - s * .018, s * .18, s * .026, 0, 0, 7); g.fill();
    const q = s / 200; g.save(); g.translate(cx - 100 * q, by - 196 * q); g.scale(q, q); const a = pen(g);
    a.p('M84 190Q94 140 82 104Q70 84 48 74L54 66Q78 70 90 86Q92 62 84 40L94 38Q104 60 104 84Q118 66 142 62L146 70Q122 80 114 104Q106 142 122 190Z', '#7a4a2c', { lw: 4.5, sh: [['M104 30Q100 140 112 194H140V40Z', '#573220']] });
    const r = rngFrom(17), cs = ['#5fae5a', '#f79ab2', '#ffd94a', '#4fa79b', '#f8f6f0', '#d9483b', '#8cc665'];
    for (let i = 0; i < 122; i++) { const t = r() * 6.283, d = Math.sqrt(r()), k = i % 3, [ox, oy, rx, ry] = [[100, 42, 54, 35], [48, 62, 38, 25], [152, 60, 38, 25]][k]; cardLeaf(g, ox + Math.cos(t) * rx * d, oy + Math.sin(t) * ry * d, 19 + r() * 7, (r() - .5) * 2.4, cs[Math.floor(r() * cs.length)]); }
    // tuyết phủ nhẹ đỉnh tán cây + đèn lồng treo hai nhánh
    g.fillStyle = 'rgba(255,253,248,.82)'; g.beginPath(); g.ellipse(100, 14, 34, 8, 0, 0, 7); g.ellipse(46, 40, 22, 6.5, -.12, 0, 7); g.ellipse(154, 39, 22, 6.5, .12, 0, 7); g.fill();
    g.restore();
    for (const [x, y, z, t, c] of [[.08, .28, .065, .5, '#f79ab2'], [.92, .24, .072, -.6, '#ffd94a'], [.06, .56, .058, 1.1, '#f8f6f0'], [.94, .54, .06, .9, '#d9483b'], [.18, .15, .052, -.3, '#8cc665'], [.82, .14, .055, .4, '#f79ab2']]) cardLeaf(g, w * x, h * y, s * z * 1.35, t, c);
  },
  // Cây Đa: gốc cây, ngang tầng mây, rồi gần cung trăng
  da0(g, w, h) {
    g.fillStyle = grad(g, 0, h, ['#a9d3b0', '#e6e6b4', '#f3d79a']); g.fillRect(0, 0, w, h);
    hills(g, w, h, h * .62, h * .1, 4, 12, '#a7c796'); mist(g, w, h * .6, h * .07, '#f8f1d2'); hills(g, w, h, h * .74, h * .08, 3, 5, '#7fae72');
    cayDa(g, w, h, { t: '#8a5f3c', d: '#5f3f28', l: ['#3f7f4f', '#5aa05a', '#7fb95f'], goc: 1 });
    hills(g, w, h, h * .93, h * .04, 4, 31, '#3f7f4f'); grass(g, w, h, h * .9, 9, '#2f6a45', '#5aa05a');
  },
  da1(g, w, h) {
    g.fillStyle = grad(g, 0, h, ['#4f9fb8', '#a9dbd6', '#fbeec2']); g.fillRect(0, 0, w, h); const s = Math.min(w, h);
    may(g, w * .1, h * .16, s * .07, '#e3f2ea'); may(g, w * .9, h * .3, s * .085, '#e3f2ea'); may(g, w * .04, h * .55, s * .09, '#f3f7e6');
    cayDa(g, w, h, { t: '#8f6844', d: '#66462c', l: ['#3a8060', '#57a478', '#8cc58a'] });
    may(g, w * .12, h * .9, s * .13, '#fffaf0'); may(g, w * .62, h * .97, s * .16, '#fffaf0'); may(g, w * .95, h * .86, s * .11, '#f3f7e6');
  },
  da2(g, w, h) {
    g.fillStyle = grad(g, 0, h, ['#141a3c', '#2c3468', '#6a5a8e']); g.fillRect(0, 0, w, h); const s = Math.min(w, h), r = rngFrom(77);
    for (let i = 0; i < 70; i++) { g.fillStyle = r() < .3 ? '#ffe9a3' : '#dfe6ff'; g.globalAlpha = .4 + r() * .6; g.beginPath(); g.arc(r() * w, r() * h * .8, 1 + r() * 1.8, 0, 7); g.fill(); } g.globalAlpha = 1;
    const mx = w * .74, my = h * .3, R = s * .2; g.fillStyle = 'rgba(255,240,190,.16)'; g.beginPath(); g.arc(mx, my, R * 1.35, 0, 7); g.fill(); g.fillStyle = '#fbe9a8'; g.beginPath(); g.arc(mx, my, R, 0, 7); g.fill();
    g.fillStyle = 'rgba(214,176,92,.4)'; for (const [x, y, q] of [[-.4, -.3, .2], [.35, .2, .26], [-.1, .5, .15], [.45, -.42, .12]]) { g.beginPath(); g.arc(mx + R * x, my + R * y, R * q, 0, 7); g.fill(); }
    cayDa(g, w, h, { t: '#5a4668', d: '#3b2d4c', l: ['#2f5a63', '#417a78', '#6aa08c'] });
    may(g, w * .1, h * .93, s * .13, '#8b7fb4'); may(g, w * .7, h * .98, s * .16, '#9d90c2'); may(g, w * .98, h * .88, s * .1, '#7a6ea6');
  },
};
function may(g, x, y, q, c) { g.fillStyle = c; g.beginPath(); for (const [dx, dy, rr] of [[-1.6, .2, .7], [-.8, -.2, .95], [.2, -.35, 1.1], [1.1, 0, .85], [1.9, .25, .55]]) { g.moveTo(x + dx * q, y + dy * q); g.arc(x + dx * q, y + dy * q, rr * q, 0, 7); } g.fill(); g.fillRect(x - 2.2 * q, y + .2 * q, 4.6 * q, .55 * q); }
// thân đa to giữa khung, cành sang hai bên, rễ buông, tán là từng cụm lá bài
function cayDa(g, w, h, o) {
  const cx = w * .5, tw0 = Math.min(w * .17, h * .2), r = rngFrom(23), wide = w > h * 1.15;
  const canh = (x0, y0, x1, y1, a) => { g.beginPath(); g.moveTo(x0, y0 - a); g.quadraticCurveTo((x0 + x1) / 2, y0 - a * .4, x1, y1 - 3); g.lineTo(x1, y1 + 3); g.quadraticCurveTo((x0 + x1) / 2, y0 + a * .8, x0, y0 + a * 1.5); g.closePath(); g.fill(); };
  const nhanh = [[.13, -1, .05, .07], [.24, 1, .97, .17], [.43, -1, -.02, .36], [.55, 1, 1.02, .47], [.74, -1, .02, .69]];
  g.fillStyle = o.d; for (const [y, k, x, y1] of nhanh) canh(cx + k * tw0 * .5, h * y, w * x, h * y1, h * .016);
  g.strokeStyle = o.d; g.lineCap = 'round'; for (const [x, a, b, lw] of [[.12, .1, .3, 3], [.2, .1, .24, 2.4], [.85, .2, .42, 3], [.92, .19, .33, 2.4], [.1, .4, .6, 3], [.18, .41, .52, 2.4], [.88, .5, .72, 3], [.8, .51, .63, 2.4], [.12, .71, .84, 2.6]]) { g.lineWidth = lw; g.beginPath(); g.moveTo(w * x, h * a); g.quadraticCurveTo(w * x + 7, h * (a + b) / 2, w * x - 3, h * b); g.stroke(); }
  const p = new Path2D(o.goc ? `M${cx - tw0} -10Q${cx - tw0 * .7} ${h * .5} ${cx - tw0 * 1.1} ${h * .78}Q${cx - tw0 * 1.5} ${h * .92} ${cx - tw0 * 2.4} ${h * .97}H${cx + tw0 * 2.4}Q${cx + tw0 * 1.5} ${h * .92} ${cx + tw0 * 1.1} ${h * .78}Q${cx + tw0 * .7} ${h * .5} ${cx + tw0} -10Z` : `M${cx - tw0 * .8} -10Q${cx - tw0 * .6} ${h * .5} ${cx - tw0} ${h + 10}H${cx + tw0}Q${cx + tw0 * .6} ${h * .5} ${cx + tw0 * .8} -10Z`);
  g.fillStyle = o.t; g.fill(p); g.save(); g.clip(p); g.fillStyle = o.d; g.beginPath(); g.moveTo(cx + tw0 * .35, -10); g.quadraticCurveTo(cx + tw0 * .15, h * .5, cx + tw0 * .5, h + 10); g.lineTo(cx + tw0 * 3, h + 10); g.lineTo(cx + tw0 * 3, -10); g.fill(); g.strokeStyle = o.d; g.lineWidth = 4; g.globalAlpha = .55; for (const k of [-.55, -.25, .05]) { g.beginPath(); g.moveTo(cx + tw0 * k, -10); g.bezierCurveTo(cx + tw0 * (k - .2), h * .3, cx + tw0 * (k + .25), h * .6, cx + tw0 * k * 1.7, h + 10); g.stroke(); } g.globalAlpha = 1; g.restore();
  const z = Math.min(w, h) * (wide ? .05 : .062); const cum = (x, y, rx, ry, n) => { for (let i = 0; i < n; i++) { const t = r() * 6.283, d = Math.sqrt(r()); cardLeaf(g, x + Math.cos(t) * rx * d, y + Math.sin(t) * ry * d, z * (.8 + r() * .5), (r() - .5) * 2.4, o.l[Math.floor(r() * o.l.length)]); } };
  cum(w * .5, 0, w * .56, h * .055, wide ? 60 : 44); for (const [, , x, y] of nhanh) cum(w * (x < .5 ? x + .05 : x - .05), h * y, w * .13, h * .035, 16);
}
// cảnh ban đêm: đêm sâu thẳm khác hẳn ban ngày, có trăng sáng, sao dày và ánh sáng đặc trưng riêng từng vùng (đèn cổng làng, hoa đăng vịnh, dung nham & sét đỉnh sấm)
function canhDem(g, k, w, h) {
  SCENE[k](g, w, h);
  g.save();
  g.globalCompositeOperation = 'multiply';
  g.fillStyle = grad(g, 0, h, k === 'sam' ? ['#110c2e', '#261844', '#301d48'] : ['#0d163c', '#1e2c62', '#26386e']);
  g.fillRect(0, 0, w, h);
  g.restore();
  // phủ nhẹ sắc chàm đêm trên nền trời để tắt hẳn độ chói của mặt trời ban ngày
  g.fillStyle = grad(g, 0, h * .55, ['rgba(8,14,42,.56)', 'rgba(14,22,58,.24)', 'rgba(14,22,58,0)']);
  g.fillRect(0, 0, w, h * .56);
  const s = Math.min(w, h), r = rngFrom(41);
  for (let i = 0; i < 72; i++) {
    g.globalAlpha = .35 + r() * .65;
    g.fillStyle = i % 4 === 0 ? '#ffe9a3' : i % 3 === 0 ? '#bfe6ff' : '#ffffff';
    g.beginPath(); g.arc(r() * w, r() * h * .44, .75 + r() * 1.6, 0, 7); g.fill();
  }
  g.globalAlpha = 1;
  // vầng trăng rằm sáng rõ kèm quầng lam-vàng lớn
  const x = w * .82, y = h * .2, R = s * .092;
  const mg = g.createRadialGradient(x, y, R * .6, x, y, R * 3.1);
  mg.addColorStop(0, 'rgba(255,246,204,.46)'); mg.addColorStop(.45, 'rgba(154,196,255,.18)'); mg.addColorStop(1, 'rgba(120,164,255,0)');
  g.fillStyle = mg; g.beginPath(); g.arc(x, y, R * 3.1, 0, 7); g.fill();
  g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
  g.fillStyle = 'rgba(200,164,84,.42)';
  for (const [a, b, q] of [[-.35, -.25, .22], [.3, .25, .28], [-.1, .5, .14]]) { g.beginPath(); g.arc(x + R * a, y + R * b, R * q, 0, 7); g.fill(); }
  // ánh sáng bản địa đặc trưng từng vùng khi về đêm
  const quang = (px, py, rad, c0, c1) => {
    const qg = g.createRadialGradient(px, py, 2, px, py, rad);
    qg.addColorStop(0, c0); qg.addColorStop(.5, c1); qg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = qg; g.beginPath(); g.arc(px, py, rad, 0, 7); g.fill();
  };
  if (k === 'suong') {
    // đôi đèn lồng ấm ở cổng làng + ánh trăng soi xuống ao
    for (const dx of [-.032, .032]) {
      quang(w * (.22 + dx), h * .445, s * .14, 'rgba(255,214,96,.85)', 'rgba(255,140,36,.32)');
      g.fillStyle = '#ffdf78'; g.beginPath(); g.arc(w * (.22 + dx), h * .445, s * .014, 0, 7); g.fill();
    }
    quang(w * .74, h * .715, s * .22, 'rgba(210,236,255,.45)', 'rgba(130,185,255,.15)');
  } else if (k === 'nom') {
    // dải ánh trăng trên mặt vịnh + đèn mũi thuyền ấm + hoa sen phát quang hồng ngọc
    for (let i = 0; i < 6; i++) {
      g.fillStyle = `rgba(214,236,255,${.34 - i * .04})`;
      g.beginPath(); g.ellipse(w * .82, h * (.54 + i * .065), w * (.085 - i * .007), h * .008, 0, 0, 7); g.fill();
    }
    quang(w * .51, h * .555, s * .16, 'rgba(255,204,88,.9)', 'rgba(255,134,28,.3)');
    g.fillStyle = '#ffe588'; g.beginPath(); g.arc(w * .51, h * .555, s * .013, 0, 7); g.fill();
    quang(w * .13, h * .91, s * .18, 'rgba(255,140,210,.62)', 'rgba(84,240,220,.26)');
  } else if (k === 'sam') {
    // khe dung nham cam đỏ rực giữa núi đêm + chớp sét xanh điện rực sáng
    for (const [lx, ly, lr] of [[.14, .54, .18], [.86, .52, .2], [.5, .74, .22]]) quang(w * lx, h * ly, s * lr, 'rgba(255,108,32,.68)', 'rgba(255,54,18,.24)');
    g.save(); g.fillStyle = '#c8f2ff';
    for (const [bx, by, bq] of [[.18, .17, .0048], [.86, .14, .0058]]) g.fill(new Path2D(bolt(w * bx, h * by, s * bq)));
    g.restore();
  }
  for (let i = 0; i < 24; i++) {
    const a = r() * w, b = h * (.42 + r() * .5);
    g.fillStyle = k === 'sam' ? 'rgba(255,124,42,.26)' : k === 'nom' ? 'rgba(98,248,224,.24)' : 'rgba(214,255,140,.24)';
    g.beginPath(); g.arc(a, b, 7, 0, 7); g.fill();
    g.fillStyle = k === 'sam' ? '#ffb85c' : k === 'nom' ? '#c6fff6' : '#e8ffa6';
    g.beginPath(); g.arc(a, b, 2, 0, 7); g.fill();
  }
}
const scCache = new Map();
function sceneOf(kind, w, h) {
  const k = kind + Math.round(w) + 'x' + Math.round(h) + '@' + (DPR * U).toFixed(2); let c = scCache.get(k); if (c) return c;
  const q = Math.min(2, DPR * U); // nền không cần nét tối đa
  c = mkCanvas(Math.ceil(w * q), Math.ceil(h * q)); const g = c.getContext('2d'); g.scale(q, q); if (kind.endsWith('_d')) canhDem(g, kind.slice(0, -2), w, h); else SCENE[kind](g, w, h);
  if (scCache.size > 5) scCache.delete(scCache.keys().next().value); scCache.set(k, c); return c;
}
// lớp chuyển động sống của phong cảnh: tách bạch rõ ban ngày (tia nắng, chim bay, bụi nắng/hoa) và ban đêm (đèn trời, đom đóm, ánh trăng, tàn dung nham & chớp sét)
function veKhongKhi(g, kind, x, y, w, h) {
  const t = now * .001, dem = kind.endsWith('_d'), sam = kind.startsWith('sam'), nom = kind.startsWith('nom'), suong = kind.startsWith('suong');
  g.save();
  // 1) Gợn nước lấp lánh trên Vịnh Nồm & ao Bãi Sương
  if (nom || suong) {
    g.strokeStyle = dem ? 'rgba(196,230,255,.36)' : 'rgba(255,252,224,.5)';
    g.lineWidth = 2.2; g.lineCap = 'round';
    const nW = nom ? 8 : 5;
    for (let i = 0; i < nW; i++) {
      const py = y + h * (nom ? .56 + (i * .05) : .69 + (i * .016));
      const px = x + ((w * (.1 + i * .16) + Math.sin(t * 1.0 + i * 1.9) * 20) % w);
      const len = (nom ? 26 : 20) + (i % 3) * 9;
      g.beginPath(); g.moveTo(px, py); g.lineTo(px + len, py); g.stroke();
    }
  }
  // 2) Ban ngày: đàn chim vỗ cánh bay ngang bầu trời; Ban đêm: đèn trời bay lên & chớp sét ở Đỉnh Sấm
  if (!dem && (suong || nom)) {
    g.strokeStyle = 'rgba(42,36,48,.58)'; g.lineWidth = 1.8; g.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const bx = x + (((t * (22 + i * 5) + i * w * .27) % (w + 60)) - 30);
      const by = y + h * (.12 + (i % 3) * .07) + Math.sin(t * 2.2 + i * 2.1) * 7;
      const fl = Math.sin(t * 8.5 + i * 2.4) * 4.5, bw = 6 + (i % 2) * 2;
      g.beginPath(); g.moveTo(bx - bw, by - fl); g.quadraticCurveTo(bx - bw * .4, by - 2.5, bx, by); g.quadraticCurveTo(bx + bw * .4, by - 2.5, bx + bw, by - fl); g.stroke();
    }
  } else if (dem && (suong || nom)) {
    // 5 đèn trời vàng ấm bay từ từ lên trời đêm
    for (let i = 0; i < 5; i++) {
      const p = (t * (.06 + (i % 3) * .015) + i * .21) % 1;
      const lx = x + w * (.14 + i * .18) + Math.sin(t * .9 + i * 2.4) * 14;
      const ly = y + h * (.72 - p * .68);
      const a = Math.sin(p * Math.PI);
      g.globalAlpha = a * .38; g.fillStyle = '#ff9c2a'; g.beginPath(); g.arc(lx, ly, 12, 0, 7); g.fill();
      g.globalAlpha = a * .95; g.fillStyle = '#ffd966'; g.beginPath(); g.roundRect(lx - 3.2, ly - 4.4, 6.4, 8.2, 2.2); g.fill();
    }
    g.globalAlpha = 1;
  } else if (dem && sam) {
    // chớp sét xanh điện chớp nhẹ phía chân mây trên Đỉnh Sấm đêm
    const fl = Math.pow(Math.max(0, Math.sin(t * 1.9) * Math.sin(t * 6.7)), 6);
    if (fl > .15) {
      g.globalAlpha = fl * .24; g.fillStyle = '#a8e2ff'; g.fillRect(x, y, w, h * .55); g.globalAlpha = 1;
    }
  }
  // 3) Hạt bụi nắng / cánh hoa / đom đóm / tàn lửa đặc trưng ngày & đêm
  const nP = 24;
  for (let i = 0; i < nP; i++) {
    const s1 = (i * 0.6180339) % 1, s2 = (i * 0.381966 + 0.17) % 1;
    if (sam && (dem || i % 2 === 0)) {
      const py = y + h - ((s2 * h + t * (28 + (i % 4) * 9)) % (h + 16)) + 8;
      const px = x + ((s1 * w + Math.sin(t * 1.8 + i * 2.1) * 24) % w + w) % w;
      const r = (dem ? 2.3 : 1.8) + (i % 3) * .8;
      const a = .5 + .45 * Math.sin(t * 4.5 + i);
      g.globalAlpha = a * .35; g.fillStyle = i % 3 === 0 ? '#78d8ff' : '#ff6a1c'; g.beginPath(); g.arc(px, py, r * 2.8, 0, 7); g.fill();
      g.globalAlpha = a; g.fillStyle = i % 3 === 0 ? '#d8f6ff' : '#ffdf78'; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill();
    } else if (dem) {
      const px = x + ((s1 * w + Math.sin(t * .8 + i * 1.7) * 30) % w + w) % w;
      const py = y + h * (.22 + .7 * s2) + Math.cos(t * 1.0 + i * 2.3) * 16;
      const a = .25 + .7 * Math.pow(.5 + .5 * Math.sin(t * 2.8 + i * 1.9), 2);
      const colG = nom && i % 2 ? '#62f5df' : '#e8ffa6', colC = nom && i % 2 ? '#e4fffb' : '#fcffdf';
      g.globalAlpha = a * .38; g.fillStyle = colG; g.beginPath(); g.arc(px, py, 6.8, 0, 7); g.fill();
      g.globalAlpha = a; g.fillStyle = colC; g.beginPath(); g.arc(px, py, 2.2, 0, 7); g.fill();
    } else {
      const py = y + ((s2 * h + t * (16 + (i % 5) * 6)) % (h + 16)) - 8;
      const px = x + ((s1 * w + Math.sin(t * .9 + i * 1.4) * 20 + t * (7 - (i % 3) * 4)) % w + w) % w;
      const r = 2 + (i % 3) * .85;
      g.globalAlpha = .58 + .25 * Math.sin(t * 2.5 + i);
      g.fillStyle = nom && i % 3 === 0 ? '#ffb8ce' : suong && i % 2 === 0 ? '#fff2b0' : '#ffffff';
      g.beginPath(); g.arc(px, py, r, 0, 7); g.fill();
    }
  }
  g.restore();
}
let drawScene = (g, kind, x, y, w, h) => { g.drawImage(sceneOf(kind, w, h), x, y, w, h); if (!calm() && g === G) veKhongKhi(g, kind, x, y, w, h); };
