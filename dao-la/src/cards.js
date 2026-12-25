// ===== Thẻ thú và ô kỹ năng =====
const baseCache = new Map();
const FLIP = { thoiloi: 1, co: 1 }, FLIP_P = { lac: 1 }; // vẽ quay trái, vẽ quay phải
// tên trên thẻ: vừa một dòng thì một dòng, dài quá thì xuống hai dòng chứ không thu chữ dưới 12. Trong trận (hai = 0) thẻ đủ rộng nên luôn một dòng
function tenThe(t, w, hai) {
  const nho = Math.max(12, Math.min(chuMin(12), w * .16)), z = Math.max(w * .118, nho), k = t.split(' '); if (!hai || tw_(t, z) <= w - 6) return { ls: [t], z, lh: z }; if (tw_(t, nho) <= w - 6 || k.length < 2) return { ls: [t], z: nho, lh: nho };
  let b = 1, m = 1e9; for (let i = 1; i < k.length; i++) { const r = Math.max(tw_(k.slice(0, i).join(' '), nho), tw_(k.slice(i).join(' '), nho)); if (r < m) { m = r; b = i; } } return { ls: [k.slice(0, b).join(' '), k.slice(b).join(' ')], z: nho, lh: nho * 1.1 };
}
// thẻ đang dùng hình nào: '' hình vẽ, 'c' ảnh 3D sắp tới, số là lần chụp của ảnh 3D. Đổi thì thẻ tự vẽ lại
const anhSo = (id, evo, px, net) => { const h = typeof Thu3D !== 'undefined' ? Thu3D.hinh(id, evo, px, null, net) : null; return h ? h.so : h === 0 ? 'c' : ''; };
// khung thẻ thú (phần tĩnh), nhớ đệm
function thuBase(id, evo, w, h, o) {
  const q = RS(), px = o.px || w * 1.02 * q, net = w > 170, k = [id, +evo || 0, Math.round(w * q), Math.round(h * q), o.flip ? 1 : 0, o.boss ? 1 : 0, o.nb ? 1 : 0, o.bare ? 1 : 0, anhSo(id, evo, px, net)].join(); let c = baseCache.get(k); if (c) return c;
  const M = 16; c = mkCanvas(Math.ceil((w + M * 2) * q), Math.ceil((h + M * 2) * q)); const g = c.getContext('2d'); g.scale(q, q); g.translate(M, M);
  const sp = SPECIES[id], E = EL[sp.el], r = w * .085;
  const cham = sp.mot && !o.boss; // thú câu đố: cùng nền giấy như mọi con, chỉ có viền chấm chàm để biết nó về đội nhờ câu đố
  rr(2, 5, w, h, r, 'rgba(12,20,24,.4)', null, 0, g); rr(0, 0, w, h, r, o.boss ? '#5a1d2a' : PAPER, INK, 3, g);
  if (cham) { g.fillStyle = '#5b55a3'; const b = w * .028, n = Math.round(w / 9), nv = Math.round(h / 9); for (let i = 1; i < n; i++) for (const yy of [b, h - b]) { g.beginPath(); g.arc(i * w / n, yy, w * .009, 0, 7); g.fill(); } for (let i = 1; i < nv; i++) for (const xx of [b, w - b]) { g.beginPath(); g.arc(xx, i * h / nv, w * .009, 0, 7); g.fill(); } }
  const T = o.bare ? null : tenThe(tenThu(id, evo), w, o.nb), m = w * .055, foot = !T ? m : o.nb ? Math.max(h * .17, T.ls.length * T.lh + 4) : h * .3, wy = m, wh = h - m - foot;
  g.save(); g.beginPath(); g.roundRect(m, wy, w - m * 2, wh, r * .6); g.clip(); g.fillStyle = E.l; g.fillRect(0, 0, w, h);
  g.fillStyle = E.c; g.globalAlpha = .5; for (let i = 0; i < 12; i++) { const a0 = i * Math.PI / 6 + .12, a1 = a0 + Math.PI / 12; g.beginPath(); g.moveTo(w / 2, wy + wh * .62); g.lineTo(w / 2 + Math.cos(a0) * w * 2, wy + wh * .62 + Math.sin(a0) * w * 2); g.lineTo(w / 2 + Math.cos(a1) * w * 2, wy + wh * .62 + Math.sin(a1) * w * 2); g.fill(); } g.globalAlpha = 1;
  g.fillStyle = E.c; g.beginPath(); g.ellipse(w / 2, wy + wh * 1.02, w * .62, wh * .22, 0, 0, 7); g.fill(); g.restore();
  g.beginPath(); g.roundRect(m, wy, w - m * 2, wh, r * .6); g.lineWidth = 2.5; g.strokeStyle = o.boss ? GOLD : INK; g.stroke();
  const s = Math.min(w * 1.02, wh * 1.2), ax = (w - s) / 2, ay = wy + wh - s * .945; g.fillStyle = 'rgba(20,14,18,.28)'; g.beginPath(); g.ellipse(w / 2, wy + wh - s * .035, s * .33, s * .045, 0, 0, 7); g.fill();
  drawArt(g, id, evo, ax, ay, s, { flip: o.flip, px, net });
  if (T) T.ls.forEach((n, i) => tx(n, w / 2, (o.nb ? h - foot * .5 - (T.ls.length > 1 ? 1 : 0) : h - foot + (foot - w * .19) * .42) + (i - (T.ls.length - 1) / 2) * T.lh, T.z, o.boss ? '#ffe3a0' : INK, { g, al: 'center', max: w - 6, out: o.boss ? '#5a1d2a' : PAPER, ow: w * .04 }));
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
  const c = thuBase(u.id, u.evo, w, h, { flip: o.flip, boss: u.boss, nb: !o.max, bare: o.bare, px: o.px }), M = 16;
  if (o.glow) { glowBox(x, y, w, h, o.glow, o.ga == null ? 1 : o.ga); rr(x - 3, y - 3, w + 6, h + 6, w * .1, null, o.glow, 4); }
  G.drawImage(c, x - M, y - M, w + M * 2, h + M * 2);
  const E = EL[SPECIES[u.id].el], is = w * .23; if (o.el !== 0) ico(G, SPECIES[u.id].el, x + w - is * .92, y - is * .16, is);
  if (u.lv) { const s = coNhan(w), t = 'Cấp ' + u.lv, lw = tw_(t, s) + 12; rr(x - 4, y - 5, lw, s + 9, 7, u.boss ? RED : INK, u.boss ? GOLD : null, 2); tx(t, x + 2, y - 5 + (s + 9) / 2, s, '#fff'); }
  if (o.max) {
    const bh = w * .125, bx = x + w * .05, by = y + h - bh - w * .1, bw = w * .9, p = o.hp / o.max; bar(bx, by, bw, bh, p, p > .5 ? '#57a84c' : p > .22 ? '#eda42a' : '#dc4530', '#4b3a3c', (o.ghost || o.hp) / o.max);
    if (o.sh > 0.5) { const sw = Math.min(1, o.sh / o.max) * (bw - 4); rr(bx + 2, by + 2, Math.max(4, sw), bh - 4, 4, 'rgba(160,220,240,.92)', '#2c6a86', 1.5); }
    tx(Math.ceil(o.hp) + (o.sh > .5 ? ' +' + Math.ceil(o.sh) : ''), x + w / 2, by + bh / 2, Math.max(bh * .84, Math.min(chuMin(12), bh * .95)), '#fff', { al: 'center', out: INK, ow: 3.5 });
    if (o.no != null) { const ny = by + bh + 1.5, nh = w * .062, pn = clamp(o.no / (o.noMax || 100), 0, 1); rr(bx, ny, bw, nh, nh / 2, INK); if (pn > 0) rr(bx + 1.5, ny + 1.5, Math.max(nh - 3, (bw - 3) * pn), nh - 3, nh / 2, pn >= 1 ? '#ffd84a' : '#e07b2f'); }
  }
  if (o.fx) { const ks = Object.keys(o.fx).filter(k => FX[k]), z = w * .19; ks.slice(0, 3).forEach((k, i) => { const fx = x + 3 + i * (z + 1), fy = y + h * .7 - z - 6; rr(fx, fy, z, z, z * .3, FX[k].xau ? '#7e2b33' : '#2d6b4f', '#fff', 1.8); ico(G, FXI[k], fx + z * .09, fy + z * .09, z * .82); }); const so = Math.max(chuMin(12), z * .5); if (ks.length > 3) { const fx = x + 3 + 3 * (z + 1), fy = y + h * .7 - z - 6; rr(fx, fy, z, z, z * .3, INK, '#fff', 1.8); tx('+' + (ks.length - 3), fx + z / 2, fy + z / 2, Math.max(chuMin(12), z * .52), '#fff', { al: 'center' }); } ks.slice(0, 3).forEach((k, i) => { if (o.fx[k] > 0 && o.fx[k] < 9) tx(o.fx[k], x + 3 + i * (z + 1) + z - so * .28, y + h * .7 - 6 - so * .2, so, '#fff', { al: 'center', out: INK, ow: 3 }); }); }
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
// cỡ chữ không bao giờ hiện dưới 12 thật trên máy: màn thấp bị thu nhỏ (U < 1) thì bù lại
const chuMin = n => Math.max(n, 12.05 / Math.min(1, U));
/* Xếp chữ cho thẻ kỹ năng: thử từ cách thoáng nhất, thiếu chỗ thì thu tranh lại, xếp hai ý một dòng, rồi mới dùng chữ gọn hơn. Không bỏ con số nào.
   Trả về { kieu: 'ben' (tranh bên trái, tên bên phải) | 'tren' (tên chạy ngang trên cùng) | 'thap' (thẻ thấp, tranh nhỏ cạnh tên), z, fs, lh, ds: [[{ ic, t, x }]] } */
const theNho = new Map();
function xepThe(k, w, h) {
  const fs = chuMin(12.4), key = [k, Math.round(w), Math.round(h), Math.round(fs * 10), Math.round(tw_('Khiên', 20, 'b') * 9)].join(); let v = theNho.get(key); if (v) return v;
  const ci = fs * 1.27, ben = w >= 230, L = ganKN(k).map(([ic, t]) => [ic, t.replace(/(×\d) /, '$1, ')]), doi = L.some(l => /^Hồi .*cả đội/.test(l[1]));
  const rong = t => tw_(t.replace(/_/g, ' '), fs, 'b'), giu = t => t.replace(/(\d+) (lượt|bạn|địch|nhát|nộ)/g, '$1_$2').replace('cả 3_', 'cả_3_').replace('cả đội', 'cả_đội');
  const gon = t => t.replace('hiệu ứng xấu', 'xấu').replace('Dưới nửa máu', 'Kết liễu').replace(/Bỏ qua (\d+%) thủ/, 'Xuyên $1').replace(/^(Khiên \d+%) mình/, '$1').replace(/^(Khiên \d+%) cả đội/, doi ? '$1' : '$&').replace('cả 3 địch', 'cả 3');
  const chung = KN[k].to === 'A' && !KN[k].suc && !KN[k].noM && / cả đội$/.test(L[0][1]) ? L.map(([ic, t], i) => [ic, i ? gon(t.replace(/ cả đội$/, '').replace(/^Đội /, '')) : 'Cả đội: ' + lc(t.replace(/ cả đội$/, ''))]) : null; // mọi ý đều cho cả đội thì nói một lần ở đầu
  const chu = (W1, ngan, gop) => { // W1: bề ngang cả biểu tượng
    const ds = [], W2 = W1 - ci; for (let [ic, t] of ngan > 1 && chung || L) {
      if (ngan) t = gon(t); else if (rong(t) > W2) { const c = t.replace('cả 3 địch', 'cả 3'); if (rong(c) <= W2) t = c; }
      const r = rong(t), n = r + ci; if (gop) { const d = ds.find(d => d.w + 7 + n <= W1); if (d) { d.o.push({ ic, t, x: d.w + 7 }); d.w += 7 + n; continue; } }
      if (r <= W2) { ds.push({ w: n, o: [{ ic, t, x: 0 }] }); continue; }
      let cur = '', dau = 1; const xong = () => { const c = cur.replace(/_/g, ' '); ds.push({ w: ci + rong(c), o: [{ ic: dau ? ic : null, t: c, x: 0 }] }); dau = 0; }; for (const c of giu(t).split(' ')) { const z = cur ? cur + ' ' + c : c; if (cur && rong(z) > W2) { xong(); cur = c; } else cur = z; } xong();
    } return ds; };
  const th = ben ? 20 : 22, z0 = ben ? Math.min(h - 14, w * .3, 74) : Math.min(h - th - 9, clamp(w * .26, 40, 60)), cho = h - th - (ben ? 9 : 5);
  tim: for (const kn of [1.27, 1.16, 1.1]) for (const [q, ngan, gop] of [[1, 0, 0], [.86, 0, 0], [.72, 0, 0], [.86, 0, 1], [.72, 1, 0], [.72, 1, 1], [.58, 1, 1]]) { const z = z0 * q, ds = chu(w - z - (ben ? 19 : 17), ngan, gop); if (ds.length * fs * kn <= cho + .5 && ds.every(d => d.w <= w - z - (ben ? 18 : 16))) { v = { kieu: ben ? 'ben' : 'tren', z, ds }; break tim; } }
  if (!v) for (const [ngan, gop] of [[0, 0], [0, 1], [1, 1], [2, 1]]) { const ds = chu(w - 16, ngan, gop); v = { kieu: 'thap', z: 21, ds }; if (ds.length * fs * 1.16 <= h - 30) break; }
  v.fs = fs; v.ci = ci; v.th = v.kieu === 'thap' ? 26 : th; v.lh = Math.min(fs * 1.36, (v.kieu === 'thap' ? h - 30 : cho) / v.ds.length); if (theNho.size > 400) theNho.clear(); theNho.set(key, v); return v;
}
// thẻ rộng w phải cao chừng nào thì chữ của mọi kỹ năng trong ks không dính vào nhau
const theCao = (ks, w, a = 56, b = 84) => { let h = a; while (h < b && ks.some(k => { const v = xepThe(k, w, h); return v.lh < v.fs * 1.1; })) h += 2; return h; };
/* Thẻ kỹ năng nằm ngang. o: sel, cho (chữ báo chưa dùng được), so (số lượt chờ), no / noMax (thanh nộ của chiêu cuối), khoa */
function theKN(x, y, w, h, k, el, i, o = {}) {
  const d = KN[k], E = d.n ? { c: '#7b6a5c', d: '#4d4038' } : EL[el], on = !o.cho, B = xepThe(k, w, h), { z, fs, ci, lh, th, ds } = B, ben = B.kieu === 'ben', thap = B.kieu === 'thap', nho = chuMin(12);
  if (o.sel) { glowBox(x, y, w, h, GOLD); rr(x - 3, y - 3, w + 6, h + 6, 15, null, GOLD, 4); }
  rr(x + 2, y + 4, w, h, 12, 'rgba(12,20,24,.4)'); rr(x, y, w, h, 12, on ? PAPER : '#b9b2a2', d.ult && on ? GOLD : INK, d.ult && on ? 4 : 3);
  if (d.ult && o.noMax) { const p = clamp(o.no / o.noMax, 0, 1); G.save(); G.beginPath(); G.roundRect(x + 2, y + 2, w - 4, h - 4, 10); G.clip(); G.fillStyle = on ? '#ffe9a3' : 'rgba(240,180,46,.55)'; G.fillRect(x, y + h * (1 - p), w, h * p); G.restore(); }
  const cao = ds.length * lh, tx0 = x + (ben ? 7 : 6), ty0 = ben ? y + (h - z) / 2 : thap ? y + 5 : y + th + (h - th - 5 - z) / 2, X = thap ? x + 8 : tx0 + z + 6, y1 = ben ? y + (h - cao - th) / 2 + th : y + th + (h - th - (thap ? 4 : 5) - cao) / 2, mo = !on || o.so;
  oKN(tx0, ty0, z, k, el, { toi: !on });
  // chữ báo chưa dùng được: trong ô tranh nếu vừa, không vừa thì xếp dọc cả cột tranh, thẻ thấp thì nằm cuối một dòng còn trống
  const tt = !mo ? null : o.so ? [o.so, 'lượt', 'nữa', o.so + ' lượt nữa'] : o.khoa ? ['', 'Cấp', o.khoa, 'Cấp ' + o.khoa] : d.ult && o.noMax ? [Math.floor(o.no), '/' + o.noMax, 'nộ', Math.floor(o.no) + '/' + o.noMax + ' nộ'] : null, cotH = h - th - 9;
  const cho = !tt ? '' : !thap && z >= nho * 2.7 && tw_(o.so ? 'lượt nữa' : o.khoa ? tt[3] : tt[0] + tt[1], nho) <= z + 5 ? 'o' : !thap && cotH >= nho * 3.5 && z + 6 >= tw_(tt[1], nho) ? 'cot' : 'hang';
  let bw = 0, hb = -1, bao = ''; if (cho === 'hang') { const con = x + w - 6 - X, tim = t => { bao = t; bw = tw_(t, nho) + 5; hb = ds.findIndex(r => r.w + bw <= con); }; tim(tt[3]); if (hb < 0 && !o.so && !o.khoa) { tim(tt[0] + tt[1]); if (hb >= 0 && ds[hb].w + bw + nho * 1.2 <= con) ico(G, 'no', x + w - 6 - bw + 5 - nho * 1.2, y1 + lh * (hb + .5) - nho * .55, nho * 1.1); } tx(bao, x + w - 6, hb < 0 ? y + (thap ? 15.5 : 13) : y1 + lh * (hb + .5), nho, '#8e2320', { al: 'right' }); }
  const bt = hb < 0 ? bw : 0;
  if (ben) tx(d.ten, X, y1 - th / 2 - .5, 14.5, on ? E.d : '#4a4540', { max: x + w - 6 - X }); else tx(d.ten, thap ? x + z + 12 : x + 9, y + (thap ? 15.5 : 13), 14.5, on ? E.d : '#4a4540', { max: thap ? w - z - (bt ? 14 + bt : 20) : w - (bt ? 14 + bt : 42) });
  ds.forEach((r, j) => r.o.forEach(c => { const Y = y1 + lh * (j + .5); if (c.ic) ico(G, c.ic, X + c.x - 1, Y - fs * .6, fs * 1.18); tx(c.t, X + c.x + ci, Y, fs, INK, { f: 'b' }); }));
  if (!tt) return; const cx = tx0 + z / 2, cy = ty0 + z / 2, nhan = (t, Y, c = '#ffe9a3', cs = nho) => tx(t, cx, Y, cs, c, { al: 'center', out: INK, ow: 3 });
  if (cho === 'cot') { const Y = y + th + 1, l = cotH / 3; rr(tx0 - 1, Y, z + 2, cotH + 2, 8, 'rgba(20,18,24,.72)'); if (tt[0] === '') ico(G, 'khoa', cx - nho * .7, Y + 2, nho * 1.4); else nhan(tt[0], Y + l * .56, '#fff', nho * 1.4); nhan(tt[1], Y + l * 1.5); nhan(tt[2], Y + l * 2.4); return; }
  rr(tx0, ty0, z, z, z * .2, 'rgba(20,18,24,.6)');
  if (cho === 'hang') { if (o.khoa && !o.so) ico(G, 'khoa', tx0 + z * .12, ty0 + z * .12, z * .76); }
  else if (o.so) { tx(o.so, cx, cy - z * .12, z * .5, '#fff', { f: 'd', al: 'center', out: INK }); nhan('lượt nữa', cy + z * .34); }
  else if (o.khoa) { ico(G, 'khoa', cx - z * .28, cy - z * .42, z * .56); nhan('Cấp ' + o.khoa, cy + z * .34); }
  else { tx(tt[0] + tt[1], cx, cy - z * .13, Math.max(nho, Math.min(15, z * .27)), '#fff', { al: 'center', out: INK, ow: 3.5 }); nhan('nộ', cy + z * .26); }
}
// ---- mô tả kỹ năng và bị động: một hàng nhãn nhỏ, dưới là một đoạn văn. Lời kể ở van_<hệ>.js, máy điền số ở van.js ----
const TU_MAU = (() => { const m = {}; for (const k in FX) FX[k].ten.split(' ').forEach((t, i, a) => { (m[t] = m[t] || []).push([a, i, FX[k].xau ? '#b0331f' : '#2d6b4f', k]); }); return m; })();
// màu của từng chữ: con số và tên hiệu ứng. Đầu câu chữ nào cũng viết hoa, nên "Hồi", "Chậm" ở đó chỉ là tên hiệu ứng khi chính kỹ năng này có nó (co: các hiệu ứng nó có, không đưa thì cứ tô)
function toMau(ws, co) { const c = ws.map(w => /^[(+−]?\d+([.,]\d+)?%?[),.]*$/.test(w) ? '#8a5200' : null), s = ws.map(w => w.replace(/[(),.:!?“”]/g, '')); for (let i = 0; i < ws.length; i++) for (const [a, j, mau, k] of TU_MAU[s[i]] || []) if (!j && a.every((t, n) => s[i + n] === t) && !(co && (!i || /[.!?”]$/.test(ws[i - 1])) && !co.includes(k))) { a.forEach((_, n) => { c[i + n] = mau; }); break; } return c; }
const fxCo = k => KN[k] ? [...KN[k].gay || [], ...KN[k].cho || [], ...KN[k].tu || [], KN[k].neu || []].map(l => l[0]) : Object.keys(FX).filter(f => NET[k].mo.includes(FX[f].ten));
/* Hàng nhãn nhỏ, chật thì tự xuống dòng. ds: các câu của nhanKN(), hoặc [chữ, màu nền, biểu tượng]. ve = 0: chỉ đo. Trả về chiều cao đã dùng */
function hangNhan(x, y, w, ds, ve = 1) {
  const z = chuMin(12), h = z + 8; let X = 0, q = 0; for (const d of ds) {
    const t = Array.isArray(d) ? d[0] : d, he = /^Hệ (.+)$/.test(t) && RING.find(e => EL[e].ten === t.slice(3)), [, nen, ic] = Array.isArray(d) ? d : he ? [0, EL[he].d, he] : / nộ$/.test(t) ? [0, '#f3cf9a', 'no'] : /^Mở ở/.test(t) ? [0, '#d9cdb8', 'khoa'] : t === 'Không tính hệ' ? [0, '#d9cdb8'] : [0, '#e4d3ab'];
    const n = tw_(t, z) + 14 + (ic ? z + 3 : 0); if (X && X + n > w) { X = 0; q += h + 4; } if (ve) { rr(x + X, y + q, n, h, h / 2, nen); if (ic) ico(G, ic, x + X + 5, y + q + h / 2 - z * .6, z * 1.2); tx(t, x + X + 7 + (ic ? z + 3 : 0), y + q + h / 2, z, he ? '#fff' : '#3a262b'); } X += n + 5;
  } return ds.length ? q + h : 0;
}
// ngắt dòng một đoạn văn, số đi liền với đơn vị và tên hiệu ứng hai chữ không bị bẻ đôi. Nhớ lại, vì trong trận vẽ lại mỗi khung hình. Trả về các dòng [[chữ, màu]]
const DOAN = new Map(), DON_VI = /^(lượt|nộ|điểm|nhát|máu|địch|con|vòng|đòn|xu)[),.]*$/;
function xepDoan(s, w, size, co) {
  const key = [Math.round(w * 4), Math.round(size * 20), Math.round(tw_('Khiên', 20, 'b') * 9), co ? co.join('') : '', s].join('|'); let v = DOAN.get(key); if (v) return v;
  const ws = s.split(' '), mau = toMau(ws, co), cum = []; ws.forEach((c, i) => { if (i && (mau[i - 1] === '#8a5200' && DON_VI.test(c) || mau[i] && mau[i] === mau[i - 1] && !/\d/.test(c + ws[i - 1]) && !/[,.]$/.test(ws[i - 1]))) cum[cum.length - 1].push(i); else cum.push([i]); });
  G.font = FONT.b(size); const ls = []; let d = []; const rong = l => G.measureText(l.map(i => ws[i]).join(' ')).width; for (const c of cum) { if (d.length && rong(d.concat(c)) > w) { ls.push(d); d = c; } else d = d.concat(c); } if (d.length) ls.push(d);
  v = ls.map(l => { const o = []; for (const i of l) { const e = o[o.length - 1]; if (e && e[1] === mau[i]) e[0] += ' ' + ws[i]; else o.push([ws[i], mau[i]]); } return o; }); if (DOAN.size > 240) DOAN.clear(); DOAN.set(key, v); return v;
}
/* Đoạn văn có tô màu con số và tên hiệu ứng. s: chữ đã điền số, tức vanKN(k, u) hoặc vanNet(khoá). o: co (hiệu ứng của kỹ năng, lấy bằng fxCo(k)), col (màu chữ), lh (cao một dòng), ve = 0 thì chỉ đo. Trả về chiều cao */
function doanKN(x, y, w, s, size = 14, o = {}) {
  size = chuMin(size); const lh = o.lh || size * 1.45, ls = xepDoan(s, w, size, o.co); if (o.ve !== 0) ls.forEach((l, j) => { let X = x; for (const [t, m] of l) { tx(t, X, y + lh * (j + .5), size, m || o.col || INK, { f: 'b' }); G.font = FONT.b(size); X += G.measureText(t + ' ').width; } }); return ls.length * lh;
}
/* Nhãn rồi tới đoạn văn của một kỹ năng. i: ô thứ mấy, u: con đang xem { atk, mag, nt } để tính ra điểm. ve = 0: chỉ đo. Trả về chiều cao đã dùng.
   (dongKN và moTa trong skills.js là lối liệt kê cũ, giờ chỉ còn NOI_VAN dùng để vá kỹ năng chưa có lời kể) */
function bangKN(x, y, w, k, el, i, u, size = 13.5, ve = 1) { const h = hangNhan(x, y, w, nhanKN(k, el, i, u && u.nt), ve) + 7; return h + doanKN(x, y + h, w, vanKN(k, u), Math.max(13, size), { co: fxCo(k), ve }); }
/* Hộp chữ cao tối đa h, ruột cao cao. Vừa thì vẽ thẳng. Dài thì cuộn được, mép dưới mờ dần; có mo thì thêm nhãn "Đọc hết", chạm là gọi mo(). o: nen (màu giấy phía sau), lh (cao một dòng, để cắt đúng khe giữa hai dòng), dau (phần đứng trên dòng đầu, như hàng nhãn). Trả về chiều cao đã dùng */
const caoHop = (h, cao, lh, dau = 0) => cao <= h + 2 ? cao : lh ? dau + Math.max(1, Math.floor((h + 2 - dau) / lh)) * lh : h;
function hopChu(id, sc, x, y, w, h, cao, ve, mo, o = {}) {
  h = caoHop(h, cao, o.lh, o.dau); if (cao <= h) { sc.y = 0; ve(); return cao; } scrollBox(sc, x, y, w, h, cao, ve); BTRO.thanh(sc);
  if (sc.y < sc.max - 3) { const n = parseInt((o.nen || PAPER).slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].join(), m = o.lh || 24; G.fillStyle = grad(G, y + h - m, y + h, [`rgba(${c},0)`, `rgba(${c},.88)`]); G.fillRect(x - 3, y + h - m, w + 3, m + .5); if (mo) { const z = chuMin(12), b = tw_('Đọc hết', z) + 16; rr(x + w - b - 2, y + h - z - 7, b, z + 7, 9, '#2b6a78'); tx('Đọc hết', x + w - b + 6, y + h - z / 2 - 3.5, z, '#fff'); } }
  if (mo) zone(id, x - 4, y, w + 8, h, mo); return h;
}
// đoạn văn bị động nằm trong khung cao tối đa h: hiện không hết thì chạm vào là mở tờ đọc đủ. Dòng không dài quá 75 chữ cái dù khung rộng
function hopNet(id, sc, x, y, w, h, thu, evo, o = {}) { const n = netK(thu, evo), s = vanNet(n), z = o.z || 13, O = { co: fxCo(n), col: o.col || '#4b3a3c' }; w = Math.min(w, chuMin(z) * 40); return hopChu(id, sc, x, y, w, h, doanKN(x, y, w, s, z, { co: O.co, ve: 0 }), () => doanKN(x, y, w, s, z, O), () => moNet(thu, evo), { nen: o.nen, lh: chuMin(z) * 1.45 }); }
// như bangKN mà nằm trong khung cao tối đa h
const hopKN = (id, sc, x, y, w, h, k, el, i, u, size = 13.5, nen) => hopChu(id, sc, x, y, w, h, bangKN(x, y, w, k, el, i, u, size, 0), () => bangKN(x, y, w, k, el, i, u, size), () => moKN(k, el, i, u), { nen, lh: chuMin(Math.max(13, size)) * 1.45, dau: hangNhan(x, y, w, nhanKN(k, el, i, u && u.nt), 0) + 7 });
// tờ đọc một kỹ năng: dòng dài chừng 65 chữ cái cho dễ đọc, cao theo chữ, quá màn thì cuộn
function moKN(k, el, i, u) {
  const sc = { y: 0 }, z = 14.5, wd = w => w - 122, cao = w => bangKN(0, 0, wd(w), k, el, i, u, z, 0); say(LOI.doc(k, u, i, el));
  openModal(sheet(Math.min(W - 40, 122 + chuMin(z) * 34), w => Math.max(158, 54 + cao(w) + 18), KN[k].ten, (x, y, w, h) => { oKN(x + 18, y + 56, 70, k, el); tx(O_TEN[i] || '', x + 53, y + 140, chuMin(12.5), '#5d4a48', { al: 'center', max: 86 }); hopChu('', sc, x + 104, y + 54, wd(w), h - 66, cao(w), () => bangKN(x + 104, y + 54, wd(w), k, el, i, u, z)); }));
}
// tờ đọc bị động của một con, cho những chỗ chật chỉ hiện được một phần
function moNet(id, evo) {
  const n = netK(id, evo), sc = { y: 0 }, s = vanNet(n), nhan = ['Bị động, tự chạy'], wd = w => w - 122, cao = w => hangNhan(0, 0, wd(w), nhan, 0) + 7 + doanKN(0, 0, wd(w), s, 14.5, { co: fxCo(n), ve: 0 }); say('Bị động ' + NET[n].ten + '. ' + s);
  openModal(sheet(Math.min(W - 40, 122 + chuMin(14.5) * 34), w => Math.max(144, 54 + cao(w) + 18), NET[n].ten, (x, y, w, h) => { ico(G, 'net', x + 20, y + 56, 66); hopChu('', sc, x + 104, y + 54, wd(w), h - 66, cao(w), () => { const q = y + 54 + hangNhan(x + 104, y + 54, wd(w), nhan) + 7; doanKN(x + 104, q, wd(w), s, 14.5, { co: fxCo(n) }); }); }));
}

/* Thẻ của một con CHƯA CÓ: hình thật, tên đọc rõ, chỉ nhạt màu và viền đứt như chỗ còn chừa trong sổ dán. Nhãn nằm đúng chỗ của nhãn cấp.
   Vẽ một lần rồi nhớ đệm như thẻ thường, nên cả lưới 30 thẻ mỗi khung hình chỉ là 30 lần dán ảnh. Dùng chung cho mọi danh sách */
const coNhan = w => clamp(w * .108, Math.max(12, Math.min(chuMin(12), w * .16)), 17); // cỡ chữ của nhãn ở góc thẻ
function chuaBase(id, evo, w, h) {
  const q = RS(), px = w * 1.02 * q, k = ['chua', id, +evo || 0, Math.round(w * q), Math.round(h * q), anhSo(id, evo, px)].join(); let c = baseCache.get(k); if (c) return c;
  const M = 16, sp = SPECIES[id], E = EL[sp.el], r = w * .085, nen = '#d6ccb3', chu = '#3a262b', vien = sp.mot ? '#4a4591' : '#5b4a45'; c = mkCanvas(Math.ceil((w + M * 2) * q), Math.ceil((h + M * 2) * q)); const g = c.getContext('2d'); g.scale(q, q); g.translate(M, M);
  const T = tenThe(tenThu(id, evo), w, 1), m = w * .055, foot = Math.max(h * .17, T.ls.length * T.lh + 4), wh = h - m - foot; rr(1, 3, w, h, r, 'rgba(12,20,24,.25)', null, 0, g); rr(0, 0, w, h, r, nen, null, 0, g);
  g.save(); g.setLineDash([6, 4]); rr(0, 0, w, h, r, null, vien, 2.5, g); g.restore();
  g.save(); g.beginPath(); g.roundRect(m, m, w - m * 2, wh, r * .6); g.clip(); g.fillStyle = nen; g.fillRect(0, 0, w, h); g.globalAlpha = .62; g.fillStyle = E.l; g.fillRect(0, 0, w, h); g.globalAlpha = .4; g.fillStyle = E.c; g.beginPath(); g.ellipse(w / 2, m + wh * 1.02, w * .62, wh * .22, 0, 0, 7); g.fill(); g.restore();
  rr(m, m, w - m * 2, wh, r * .6, null, vien, 1.8, g); const s = Math.min(w * 1.02, wh * 1.2); g.save(); g.globalAlpha = .74; drawArt(g, id, evo, (w - s) / 2, m + wh - s * .945, s, { px }); g.restore();
  T.ls.forEach((n, i) => tx(n, w / 2, h - foot * .5 - (T.ls.length > 1 ? 1 : 0) + (i - (T.ls.length - 1) / 2) * T.lh, T.z, chu, { g, al: 'center', max: w - 6 }));
  const is = w * .23, z = coNhan(w); ico(g, sp.el, w - is * .92, -is * .16, is); const t = 'chưa có', lw = Math.min(tw_(t, z) + 12, w - is * .86 + 4); nhanChua(-4 + lw / 2, -5 + (z + 9) / 2, t, z, g, lw);
  baseCache.set(k, c); if (baseCache.size > 90) baseCache.delete(baseCache.keys().next().value); return c;
}
function thuChua(x, y, w, h, id, evo = 0) { const M = 16; G.drawImage(chuaBase(id, evo, w, h), x - M, y - M, w + M * 2, h + M * 2); }
// chỉ cái nhãn, tâm ở (cx, cy)
function nhanChua(cx, cy, t = 'chưa có', z = chuMin(12), g = G, w = tw_(t, z) + 12) { rr(cx - w / 2, cy - z / 2 - 4.5, w, z + 9, 7, '#6b5a50', '#fff6dd', 1.8, g); tx(t, cx, cy, z, '#fff6dd', { g, al: 'center', max: w - 6 }); }
