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
// mức trưng bày của thẻ sưu tầm theo bước lớn và cấp (không dùng độ hiếm): 0 lúc nhỏ, 1 đã lớn (nhánh 1 hoặc câu đố tới cấp lớn), 2 nhánh 2 hoặc đã lớn từ cấp 20 trở lên
function bacThe(id, evo, lv) {
  const sp = SPECIES[id], lon = sp && (evo > 0 || (sp.mot && (lv || 0) >= EVO_LV));
  if (!lon) return 0;
  return evo === 2 || (lv || 0) >= 20 ? 2 : 1;
}
// số pha cố định theo tên thú để các thẻ trong lưới đung đưa, lấp lánh lệch nhịp nhau tự nhiên
const phaThu = id => { let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 997; return (h % 628) / 100; };
// chi tiết trang trí tràn viền thẻ theo từng hệ khi thú đã tiến hoá
function veTranVien(g, el, evo, mot, w, h, bac) {
  const E = EL[el], r = w * .085, lon2 = bac >= 2;
  const mauV = mot ? '#9a8cf8' : evo === 2 ? '#6be3e0' : '#f5c247';
  const mauS = mot ? '#ffe89c' : evo === 2 ? '#ffe9a3' : '#fff2be';
  g.save();
  // 1) hoa văn góc móc đình / mây cuốn tràn nhẹ khỏi 4 góc thẻ
  const cg = w * (lon2 ? .15 : .125);
  for (const [cx, cy, sx, sy] of [[0, 0, 1, 1], [w, 0, -1, 1], [0, h, 1, -1], [w, h, -1, -1]]) {
    g.save(); g.translate(cx, cy); g.scale(sx, sy);
    g.beginPath();
    g.moveTo(-cg * .22, cg * .95);
    g.quadraticCurveTo(-cg * .36, -cg * .18, cg * .18, -cg * .22);
    g.quadraticCurveTo(cg * .58, -cg * .32, cg * 1.05, -cg * .12);
    g.lineTo(cg * .88, cg * .18);
    g.quadraticCurveTo(cg * .2, cg * .06, cg * .14, cg * .82);
    g.closePath();
    g.fillStyle = mauV; g.fill();
    g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
    // chấm sáng nhỏ ở mũi góc tràn
    g.beginPath(); g.arc(cg * .06, cg * .06, cg * .14, 0, 7); g.fillStyle = mauS; g.fill();
    g.restore();
  }
  // 2) chóp đỉnh tràn mép trên (vương miện lá / trăng khuyết cho thú câu đố / cánh rực cho bậc cao)
  const tx0 = w / 2, ty0 = -w * (lon2 ? .055 : .038);
  g.beginPath();
  if (mot) {
    g.arc(tx0, ty0 + w * .01, w * (lon2 ? .105 : .085), .25 * Math.PI, 1.75 * Math.PI);
    g.quadraticCurveTo(tx0 + w * .02, ty0 + w * .01, tx0 + Math.cos(.25 * Math.PI) * w * (lon2 ? .105 : .085), ty0 + w * .01 + Math.sin(.25 * Math.PI) * w * (lon2 ? .105 : .085));
  } else {
    g.moveTo(tx0 - w * (lon2 ? .19 : .14), w * .02);
    g.quadraticCurveTo(tx0 - w * .09, ty0 - w * .02, tx0, ty0 - w * (lon2 ? .07 : .045));
    g.quadraticCurveTo(tx0 + w * .09, ty0 - w * .02, tx0 + w * (lon2 ? .19 : .14), w * .02);
    g.closePath();
  }
  g.fillStyle = mauV; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(tx0, ty0 + (mot ? .5 : 0), w * .034, 0, 7); g.fillStyle = mauS; g.fill();

  // 3) chi tiết đặc trưng của từng hệ vươn tràn ra ngoài hai cạnh thẻ
  const k = lon2 ? 1.18 : .96;
  g.lineCap = 'round'; g.lineJoin = 'round';
  if (el === 'lua') {
    // tai lửa đỏ-cam-vàng uốn lượn tràn mép trên và hai bên
    for (const s of [-1, 1]) {
      g.save(); g.translate(s < 0 ? w * .03 : w * .97, h * .24); g.scale(s * k, k);
      g.beginPath(); g.moveTo(0, w * .12); g.quadraticCurveTo(-w * .15, 0, -w * .09, -w * .17); g.quadraticCurveTo(-w * .02, -w * .07, w * .04, -w * .12); g.quadraticCurveTo(w * .02, .02, 0, w * .12);
      g.fillStyle = '#eb5829'; g.fill(); g.lineWidth = 1.9; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.moveTo(-w * .01, w * .06); g.quadraticCurveTo(-w * .09, -.02, -w * .05, -w * .1); g.quadraticCurveTo(0, -.02, -w * .01, w * .06);
      g.fillStyle = '#ffd966'; g.fill();
      g.restore();
    }
  } else if (el === 'nuoc') {
    // sóng cuộn bạc tràn góc dưới hai bên + giọt ngọc
    for (const s of [-1, 1]) {
      g.save(); g.translate(s < 0 ? 0 : w, h * .72); g.scale(s * k, k);
      g.beginPath(); g.moveTo(w * .04, w * .12); g.bezierCurveTo(-w * .13, w * .1, -w * .15, -w * .08, -w * .04, -w * .1); g.quadraticCurveTo(-w * .09, 0, w * .02, w * .02); g.closePath();
      g.fillStyle = '#5bb8e8'; g.fill(); g.lineWidth = 1.9; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.arc(-w * .08, -w * .14, w * .032, 0, 7); g.fillStyle = '#e8fbff'; g.fill(); g.stroke();
      g.restore();
    }
  } else if (el === 'co') {
    // lá tre / chồi non vươn tràn ra khỏi mép trái trên & phải dưới
    for (const [px, py, ang] of [[0, h * .28, -2.55], [w, h * .66, .55], ...(lon2 ? [[w, h * .28, -.6]] : [])]) {
      g.save(); g.translate(px, py); g.rotate(ang); g.scale(k, k);
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w * .09, -w * .07, w * .2, 0); g.quadraticCurveTo(w * .09, w * .07, 0, 0);
      g.fillStyle = '#62b84c'; g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.moveTo(w * .02, 0); g.lineTo(w * .15, 0); g.strokeStyle = '#d9f5a8'; g.lineWidth = 1.3; g.stroke();
      g.restore();
    }
  } else if (el === 'dat') {
    // mảnh thạch anh / gờ đá chạm nổi nhô ở hai cạnh
    for (const s of [-1, 1]) {
      g.save(); g.translate(s < 0 ? 0 : w, h * .46); g.scale(s * k, k);
      g.beginPath(); g.moveTo(w * .02, -w * .11); g.lineTo(-w * .1, -w * .03); g.lineTo(-w * .07, w * .09); g.lineTo(w * .02, w * .12); g.closePath();
      g.fillStyle = '#d99a4e'; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.moveTo(-w * .02, -w * .06); g.lineTo(-w * .07, -w * .02); g.lineTo(-w * .05, w * .05); g.strokeStyle = '#fff0c4'; g.lineWidth = 1.4; g.stroke();
      g.restore();
    }
  } else if (el === 'dien') {
    // tia sét vàng sắc nhọn xẹt tràn ra hai bên mép thẻ
    for (const s of [-1, 1]) {
      g.save(); g.translate(s < 0 ? 0 : w, h * .42); g.scale(s * k, k);
      g.beginPath(); g.moveTo(w * .03, -w * .15); g.lineTo(-w * .11, -w * .02); g.lineTo(-w * .03, 0); g.lineTo(-w * .14, w * .14); g.lineTo(w * .02, w * .03); g.lineTo(-w * .03, 0); g.closePath();
      g.fillStyle = '#ffe14d'; g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke();
      g.restore();
    }
  } else if (el === 'gio') {
    // dải lụa gió & lông vũ bay vút tràn hai bên thẻ
    for (const s of [-1, 1]) {
      g.save(); g.translate(s < 0 ? 0 : w, h * .38); g.scale(s * k, k);
      g.beginPath(); g.moveTo(w * .03, w * .08); g.bezierCurveTo(-w * .16, w * .04, -w * .14, -w * .12, -w * .02, -w * .13); g.bezierCurveTo(-w * .08, -w * .06, -w * .07, 0, w * .03, 0); g.closePath();
      g.fillStyle = '#9cf0dc'; g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke();
      g.restore();
    }
  } else {
    // cánh hoa văn dự phòng theo màu hệ cho 12 hệ mới
    for (const s of [-1, 1]) {
      g.save(); g.translate(s < 0 ? 0 : w, h * .44); g.scale(s * k, k);
      g.beginPath(); g.moveTo(w * .03, -w * .11); g.quadraticCurveTo(-w * .13, -w * .02, -w * .09, w * .11); g.lineTo(w * .03, w * .06); g.closePath();
      g.fillStyle = E.l; g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke();
      g.restore();
    }
  }
  g.restore();
}
// khung thẻ thú (phần tĩnh), nhớ đệm. M = 24 để chi tiết tiến hoá và thú tràn viền thoải mái không bị cắt
const THE_M = 24;
function thuBase(id, evo, w, h, o) {
  const q = RS(), px = o.px || w * 1.12 * q, net = w > 170, bac = o.nb && !o.bare && !o.boss ? bacThe(id, evo, o.lv) : 0;
  const k = [id, +evo || 0, bac, Math.round(w * q), Math.round(h * q), o.flip ? 1 : 0, o.boss ? 1 : 0, o.nb ? 1 : 0, o.bare ? 1 : 0, anhSo(id, evo, px, net)].join();
  let c = baseCache.get(k); if (c) return c;
  const M = THE_M; c = mkCanvas(Math.ceil((w + M * 2) * q), Math.ceil((h + M * 2) * q)); const g = c.getContext('2d'); g.scale(q, q); g.translate(M, M);
  const sp = SPECIES[id], E = EL[sp.el], r = w * .09, cham = sp.mot && !o.boss;
  const T = o.bare ? null : tenThe(tenThu(id, evo), w, o.nb), m = w * .055, foot = !T ? m : o.nb ? Math.max(h * .175, T.ls.length * T.lh + 5) : h * .3, wy = m, wh = h - m - foot;

  // bóng đổ và nền thân thẻ (thẻ tiến hoá có viền kim loại / chuyển sắc sâu hơn)
  rr(2, 5, w, h, r, bac ? 'rgba(8,14,22,.5)' : 'rgba(12,20,24,.4)', null, 0, g);
  let nenThe = o.boss ? '#5a1d2a' : PAPER;
  if (bac && !o.boss) {
    const gr = g.createLinearGradient(0, 0, w, h);
    if (sp.mot) { gr.addColorStop(0, '#332968'); gr.addColorStop(.5, '#5b4ca8'); gr.addColorStop(1, '#2a2254'); }
    else if (evo === 2) { gr.addColorStop(0, '#fff7dc'); gr.addColorStop(.38, '#d4f7f2'); gr.addColorStop(.72, '#ffe9b2'); gr.addColorStop(1, '#f3d8ff'); }
    else { gr.addColorStop(0, '#fff6d6'); gr.addColorStop(.5, '#f5d27a'); gr.addColorStop(1, '#d89b38'); }
    nenThe = gr;
  }
  rr(0, 0, w, h, r, nenThe, INK, bac ? 3.2 : 3, g);
  // chỉ viền phụ kiểu thẻ bài sưu tầm
  if (o.nb && !o.bare && !o.boss) {
    rr(w * .026, w * .026, w - w * .052, h - w * .052, r * .82, null, bac ? (sp.mot ? 'rgba(255,233,163,.75)' : 'rgba(255,255,255,.72)') : 'rgba(138,96,46,.32)', bac ? 1.8 : 1.2, g);
  }
  if (cham) { g.fillStyle = bac ? '#ffd978' : '#5b55a3'; const b = w * .028, n = Math.round(w / 9), nv = Math.round(h / 9); for (let i = 1; i < n; i++) for (const yy of [b, h - b]) { g.beginPath(); g.arc(i * w / n, yy, w * .009, 0, 7); g.fill(); } for (let i = 1; i < nv; i++) for (const xx of [b, w - b]) { g.beginPath(); g.arc(xx, i * h / nv, w * .009, 0, 7); g.fill(); } }

  // cửa sổ tranh bên trong: nền radial sâu + tia sáng hệ + bệ đứng
  g.save(); g.beginPath(); g.roundRect(m, wy, w - m * 2, wh, r * .62); g.clip();
  const rg = g.createRadialGradient(w / 2, wy + wh * .46, w * .05, w / 2, wy + wh * .52, Math.max(w, wh) * .76);
  if (bac) { rg.addColorStop(0, '#fffdf2'); rg.addColorStop(.45, E.l); rg.addColorStop(1, E.c); }
  else { rg.addColorStop(0, '#fffaf0'); rg.addColorStop(.38, E.l); rg.addColorStop(1, E.l); }
  g.fillStyle = rg; g.fillRect(0, 0, w, h);
  g.fillStyle = E.c; g.globalAlpha = bac ? .44 : .46;
  const soTia = bac ? 16 : 12;
  for (let i = 0; i < soTia; i++) { const a0 = i * Math.PI * 2 / soTia + .1, a1 = a0 + Math.PI / soTia; g.beginPath(); g.moveTo(w / 2, wy + wh * .58); g.lineTo(w / 2 + Math.cos(a0) * w * 2, wy + wh * .58 + Math.sin(a0) * w * 2); g.lineTo(w / 2 + Math.cos(a1) * w * 2, wy + wh * .58 + Math.sin(a1) * w * 2); g.fill(); }
  g.globalAlpha = 1;
  // vòng hào quang tĩnh nhẹ sau lưng thú đã tiến hoá
  if (bac) {
    g.strokeStyle = 'rgba(255,250,224,.65)'; g.lineWidth = Math.max(1.4, w * .018);
    g.beginPath(); g.arc(w / 2, wy + wh * .5, w * (bac >= 2 ? .39 : .34), 0, 7); g.stroke();
    if (bac >= 2) { g.setLineDash([4, 4]); g.beginPath(); g.arc(w / 2, wy + wh * .5, w * .45, 0, 7); g.stroke(); g.setLineDash([]); }
  }
  g.fillStyle = E.c; g.beginPath(); g.ellipse(w / 2, wy + wh * 1.02, w * .62, wh * .22, 0, 0, 7); g.fill();
  g.restore();

  // viền cửa sổ tranh
  g.beginPath(); g.roundRect(m, wy, w - m * 2, wh, r * .62); g.lineWidth = bac ? 2.6 : 2.5; g.strokeStyle = o.boss || bac ? GOLD : INK; g.stroke();

  // chi tiết trang trí tràn viền thẻ (vẽ trước thú để thú tiến hoá còn tràn lên trên nữa!)
  if (bac) veTranVien(g, sp.el, evo, sp.mot, w, h, bac);

  // con thú: khi đã tiến hoá thì phóng to hơn và vươn TRÀN LÊN KHỎI mép trên khung tranh (kèm hào quang viền sáng, không đè tên thẻ hàng trên)
  const phong = bac === 2 ? 1.15 : bac === 1 ? 1.11 : 1.02;
  const s = Math.min(w * phong, wh * (bac ? 1.24 : 1.2)), ax = (w - s) / 2, ay = wy + wh - s * (bac ? .952 : .945);
  g.fillStyle = 'rgba(20,14,18,.3)'; g.beginPath(); g.ellipse(w / 2, wy + wh - s * .032, s * .33, s * .045, 0, 0, 7); g.fill();
  if (bac) {
    g.save(); g.globalAlpha = bac >= 2 ? .42 : .28;
    const d0 = Math.max(1.6, w * .022), mauRim = sp.mot ? '#ffe89c' : evo === 2 ? '#e6fffb' : '#fff3be';
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; drawArt(g, id, evo, ax + Math.cos(a) * d0, ay + Math.sin(a) * d0, s, { flip: o.flip, px, net, mode: mauRim }); }
    g.restore();
  }
  drawArt(g, id, evo, ax, ay, s, { flip: o.flip, px, net });

  // dải ruy-băng tên ở chân thẻ
  if (T) {
    const ny = h - foot + 1.5;
    if (bac && o.nb && !o.boss) {
      rr(m * .75, ny, w - m * 1.5, foot - m * .55, foot * .32, sp.mot ? '#221b46' : '#3a221d', GOLD, 1.8, g);
      // 1 hoặc 2 dấu thoi tiến hoá nhỏ hai bên tên (thuần biểu tượng tiến hoá)
      const dy = ny + (foot - m * .55) / 2, dr = Math.min(3.4, w * .034);
      for (const sx of [m * 1.35, w - m * 1.35]) {
        g.save(); g.translate(sx, dy); g.rotate(.785); g.fillStyle = evo === 2 ? '#7ef3eb' : GOLD; g.fillRect(-dr / 2, -dr / 2, dr, dr); g.restore();
      }
    }
    const chuMau = o.boss ? '#ffe3a0' : bac && o.nb ? '#fff6dd' : INK, vienChu = o.boss ? '#5a1d2a' : bac && o.nb ? '#241418' : PAPER;
    T.ls.forEach((n, i) => tx(n, w / 2, (o.nb ? h - foot * .5 - (T.ls.length > 1 ? 1 : 0) : h - foot + (foot - w * .19) * .42) + (i - (T.ls.length - 1) / 2) * T.lh, T.z, chuMau, { g, al: 'center', max: w - (bac && o.nb ? 14 : 6), out: vienChu, ow: w * .04 }));
  }
  baseCache.set(k, c); if (baseCache.size > 110) baseCache.delete(baseCache.keys().next().value); return c;
}
// quầng sáng quanh thẻ, nhớ đệm vì làm mờ mỗi khung hình thì nặng máy
function glowBox(x, y, w, h, c, a = 1) {
  const q = Math.min(1.5, RS()), M = 24, k = ['g', c, Math.round(w), Math.round(h)].join(); let v = baseCache.get(k);
  if (!v) { v = mkCanvas(Math.ceil((w + M * 2) * q), Math.ceil((h + M * 2) * q)); const g = v.getContext('2d'); g.scale(q, q); g.translate(M, M); g.shadowColor = c; g.shadowBlur = 16 * q; rr(0, 0, w, h, w * .09, c, null, 0, g); rr(0, 0, w, h, w * .09, c, null, 0, g); baseCache.set(k, v); }
  G.save(); G.globalAlpha *= a; G.drawImage(v, x - M, y - M, w + M * 2, h + M * 2); G.restore();
}
// vẽ ngôi sao 4 cánh lấp lánh tại (px, py)
function sao4(px, py, r, c, a, ang = 0) {
  if (a <= .02 || r <= .5) return;
  G.save(); G.translate(px, py); G.rotate(ang); G.globalAlpha *= a;
  G.fillStyle = c; G.beginPath();
  for (let i = 0; i < 8; i++) { const d = i % 2 ? r * .24 : r, g0 = i * Math.PI / 4; if (i) G.lineTo(Math.cos(g0) * d, Math.sin(g0) * d); else G.moveTo(Math.cos(g0) * d, Math.sin(g0) * d); }
  G.closePath(); G.fill(); G.restore();
}
// hiệu ứng động lặp cho thẻ bài thú trong tab Thú / So nhánh / Tiến hoá:
// đung đưa, hào quang quay, viền đổi màu cầu vồng, ánh kim shiny quét chéo, lấp lánh, và khí hệ (bốc khói/lửa/bong bóng/lá/sét/mây)
function veHieuUngThe(x, y, w, h, u, bac, pha, t, sau) {
  const sp = SPECIES[u.id], el = sp.el, E = EL[el], r = w * .09, m = w * .055, wh = h * .76;
  if (!sau) {
    // --- lớp PHÍA SAU thẻ: hào quang quay + vệt khí tỏa tràn mép ngoài ---
    if (!bac) return;
    const cx = x + w / 2, cy = y + h * .46;
    G.save(); G.translate(cx, cy); G.rotate(t * (bac >= 2 ? .55 : .36) + pha);
    const rr0 = Math.max(w, h) * (bac >= 2 ? .66 : .58), n = bac >= 2 ? 12 : 8;
    const hue = (pha * 57 + t * (bac >= 2 ? 48 : 26)) % 360;
    G.fillStyle = sp.mot ? `hsla(${250 + Math.sin(t + pha) * 28},88%,76%,.18)` : bac >= 2 ? `hsla(${hue},92%,74%,.2)` : 'rgba(255,220,112,.18)';
    for (let i = 0; i < n; i++) {
      const a0 = i * Math.PI * 2 / n, a1 = a0 + Math.PI / (n * 1.45);
      G.beginPath(); G.moveTo(0, 0); G.lineTo(Math.cos(a0) * rr0, Math.sin(a0) * rr0); G.lineTo(Math.cos(a1) * rr0, Math.sin(a1) * rr0); G.closePath(); G.fill();
    }
    G.restore();
    return;
  }

  // --- lớp PHÍA TRÊN thẻ ---
  // 1) tia hào quang QUAY nhẹ bên trong khung tranh (lớp sáng mỏng không che mặt thú)
  if (bac) {
    G.save(); G.beginPath(); G.roundRect(x + m, y + m, w - m * 2, wh, r * .62); G.clip();
    const cx = x + w / 2, cy = y + m + wh * .48;
    G.translate(cx, cy); G.rotate(-t * (bac >= 2 ? .62 : .42) + pha);
    G.strokeStyle = bac >= 2 ? `hsla(${(pha * 90 + t * 55) % 360},95%,82%,.34)` : 'rgba(255,244,196,.28)';
    G.lineWidth = Math.max(1.2, w * .018);
    G.setLineDash([w * .08, w * .06]);
    G.beginPath(); G.arc(0, 0, w * (bac >= 2 ? .44 : .39), 0, 7); G.stroke();
    G.setLineDash([]);
    G.restore();
  }

  // 2) viền ĐỔI MÀU chuyển sắc ánh kim (prismatic foil border)
  if (bac) {
    const h0 = (pha * 70 + t * (bac >= 2 ? 64 : 34)) % 360;
    const h1 = (h0 + (bac >= 2 ? 120 : 52)) % 360, h2 = (h0 + (bac >= 2 ? 240 : 104)) % 360;
    const bg = G.createLinearGradient(x, y, x + w, y + h);
    if (sp.mot) { bg.addColorStop(0, `hsl(${245 + Math.sin(t * 1.4 + pha) * 30},92%,76%)`); bg.addColorStop(.5, '#ffe794'); bg.addColorStop(1, `hsl(${280 + Math.cos(t * 1.2 + pha) * 26},90%,74%)`); }
    else if (bac >= 2) { bg.addColorStop(0, `hsl(${h0},95%,70%)`); bg.addColorStop(.5, `hsl(${h1},95%,78%)`); bg.addColorStop(1, `hsl(${h2},95%,70%)`); }
    else { bg.addColorStop(0, '#ffe894'); bg.addColorStop(.5, E.l); bg.addColorStop(1, '#f3b73f'); }
    G.save(); G.globalAlpha *= .78 + .2 * Math.sin(t * 2.4 + pha);
    rr(x + .5, y + .5, w - 1, h - 1, r, null, bg, bac >= 2 ? 3.2 : 2.4);
    G.restore();
  }

  // 3) ánh kim SHINY quét chéo mặt thẻ (dạng nhỏ quét dịu lâu hơn, tiến hoá quét rực + 2 dải ở bậc 2)
  {
    const chu = bac >= 2 ? 2.6 : bac === 1 ? 3.2 : 4.8;
    const p = ((t + pha * 1.3) % chu) / chu;
    if (p < .52) {
      const q = p / .52, sx = x - w * .55 + (w * 2.1) * q, bw = w * (bac ? .26 : .18);
      G.save(); G.beginPath(); G.roundRect(x + 1, y + 1, w - 2, h - 2, r); G.clip();
      const sg = G.createLinearGradient(sx, y, sx + bw, y + h * .55);
      const a0 = bac >= 2 ? .42 : bac === 1 ? .32 : .16;
      sg.addColorStop(0, 'rgba(255,255,255,0)');
      sg.addColorStop(.45, `rgba(255,252,232,${a0})`);
      if (bac >= 2) sg.addColorStop(.62, `hsla(${(t * 90 + pha * 80) % 360},100%,84%,${a0 * .85})`);
      sg.addColorStop(1, 'rgba(255,255,255,0)');
      G.fillStyle = sg;
      G.beginPath(); G.moveTo(sx, y - 4); G.lineTo(sx + bw, y - 4); G.lineTo(sx + bw - w * .45, y + h + 4); G.lineTo(sx - w * .45, y + h + 4); G.closePath(); G.fill();
      G.restore();
    }
  }

  // 4) hiệu ứng KHÍ / HẠT ĐẶC TRƯNG THEO HỆ (tràn ra ngoài viền thẻ: bốc khói, tàn lửa, bong bóng, lá bay, sét viền, mây gió)
  const soHat = bac === 2 ? 6 : bac === 1 ? 4 : 0;
  if (soHat) {
    G.save();
    for (let i = 0; i < soHat; i++) {
      const u0 = ((t * (.36 + (i % 3) * .1) + pha + i * .237) % 1);
      const a = Math.sin(Math.PI * u0);
      if (el === 'lua') {
        // bốc khói mềm cuộn lên đỉnh thẻ + đốm tàn lửa đỏ cam bay lượn
        const px = x + w * (.14 + ((i * .31 + pha) % .72)) + Math.sin(t * 2.5 + i * 2) * w * .06;
        const py = y + h * (.55 - u0 * .78);
        if (i % 2 === 0) {
          G.fillStyle = `rgba(235,215,205,${a * .34})`;
          G.beginPath(); G.arc(px, py, w * (.055 + u0 * .065), 0, 7); G.fill();
        } else {
          G.fillStyle = `rgba(255,${150 + (i * 25) % 90},55,${a * .92})`;
          G.beginPath(); G.arc(px, py, w * (.022 + (1 - u0) * .018), 0, 7); G.fill();
        }
      } else if (el === 'nuoc') {
        // bong bóng nước trong veo trôi nổi tràn mép trên
        const px = x + w * (.1 + ((i * .29 + pha) % .8)) + Math.sin(t * 2.8 + i) * w * .05;
        const py = y + h * (.82 - u0 * .98), rb = w * (.024 + (i % 3) * .012);
        G.strokeStyle = `rgba(225,252,255,${a * .85})`; G.fillStyle = `rgba(140,224,255,${a * .28})`; G.lineWidth = 1.3;
        G.beginPath(); G.arc(px, py, rb, 0, 7); G.fill(); G.stroke();
      } else if (el === 'co') {
        // lá non xoay lượn + phấn vàng bay quanh viền
        const px = x + w * (-.06 + ((i * .33 + pha) % 1.12)) + Math.sin(t * 2.1 + i * 1.7) * w * .09;
        const py = y + h * (.12 + u0 * .78);
        G.save(); G.translate(px, py); G.rotate(t * 2.4 + i); G.globalAlpha *= a * .9;
        G.fillStyle = i % 2 ? '#8be05a' : '#ffe878';
        G.beginPath(); G.ellipse(0, 0, w * .045, w * .02, 0, 0, 7); G.fill();
        G.restore();
      } else if (el === 'dat') {
        // hạt bụi hổ phách & mảnh tinh thể vàng dâng lên
        const px = x + w * (.06 + ((i * .27 + pha) % .88)) + Math.cos(t * 1.8 + i) * w * .04;
        const py = y + h * (.84 - u0 * .92), rd = w * .03;
        G.save(); G.translate(px, py); G.rotate(t * 1.6 + i); G.globalAlpha *= a * .85;
        G.fillStyle = i % 2 ? '#ffd978' : '#e6a552';
        G.fillRect(-rd / 2, -rd / 2, rd, rd); G.restore();
      } else if (el === 'dien') {
        // tia sét nhỏ lóe chạy dọc mép thẻ tràn ra ngoài
        const nhay = Math.sin(t * 9.5 + i * 2.7 + pha);
        if (nhay > .35) {
          const ben = i % 2 ? x + w : x, sy = y + h * (.16 + (i * .19) % .64), d = (i % 2 ? 1 : -1) * w * .09;
          G.strokeStyle = `rgba(255,244,120,${(nhay - .35) * 1.4})`; G.lineWidth = 2; G.lineCap = 'round';
          G.beginPath(); G.moveTo(ben - d * .2, sy - w * .06); G.lineTo(ben + d, sy); G.lineTo(ben + d * .3, sy + w * .03); G.lineTo(ben + d * 1.2, sy + w * .1); G.stroke();
        }
      } else if (el === 'gio') {
        // làn khói mây bạc & vệt gió lướt ngang tràn hai mép
        const px = x - w * .12 + u0 * w * 1.24, py = y + h * (.14 + (i * .17) % .68) + Math.sin(t * 3 + i) * w * .04;
        G.strokeStyle = `rgba(235,255,248,${a * .7})`; G.lineWidth = Math.max(1.4, w * .022); G.lineCap = 'round';
        G.beginPath(); G.moveTo(px - w * .1, py); G.quadraticCurveTo(px, py - w * .04, px + w * .1, py); G.stroke();
      } else {
        // hạt sáng theo màu hệ cho 12 hệ mới
        const px = x + w * (.12 + ((i * .29 + pha) % .76)) + Math.sin(t * 2.2 + i) * w * .06, py = y + h * (.8 - u0 * .88);
        G.save(); G.fillStyle = E.l; G.globalAlpha *= a * .85; G.beginPath(); G.arc(px, py, w * .026, 0, 7); G.fill(); G.restore();
      }
    }
    G.restore();
  }

  // 5) ngôi sao 4 cánh LẤP LÁNH rải quanh viền và tràn ra ngoài thẻ
  const soSao = bac === 2 ? 6 : bac === 1 ? 4 : 2;
  for (let i = 0; i < soSao; i++) {
    const nh = Math.max(0, Math.sin(t * (2.4 + (i % 3) * .55) + pha * 1.7 + i * 1.45));
    if (nh < .18) continue;
    const a = Math.pow((nh - .18) / .82, 1.4) * (bac ? .95 : .55);
    const goc = (i * 1.18 + pha) % (Math.PI * 2);
    const sx = x + w / 2 + Math.cos(goc) * w * (.44 + (i % 2) * .13);
    const sy = y + h * .46 + Math.sin(goc) * h * (.42 + ((i + 1) % 2) * .12);
    const rs = w * (bac >= 2 ? .068 : bac === 1 ? .054 : .038) * (.55 + .45 * nh);
    const c = bac >= 2 && i % 2 ? `hsl(${(t * 70 + i * 65) % 360},100%,86%)` : '#fffbe0';
    sao4(sx, sy, rs, c, a, t * 1.2 + i);
  }
}
/* Thẻ thú. u: {id, lv, evo, boss}, o: hp, ghost, max, sh, fx, flip, name, glow, dark, flash, bare, tag, dong (bật hiệu ứng động lặp thẻ sưu tầm) */
function thuCard(x, y, w, h, u, o = {}) {
  const nb = !o.max, dong = !!(o.dong && nb && !o.bare && !u.boss), bac = nb && !o.bare && !u.boss ? bacThe(u.id, u.evo, u.lv) : 0;
  const c = thuBase(u.id, u.evo, w, h, { flip: o.flip, boss: u.boss, nb, bare: o.bare, px: o.px, lv: u.lv }), M = THE_M;
  const pha = dong ? phaThu(u.id) : 0, t = dong && !calm() ? now * .001 : 0;
  const bob = dong && !calm() ? Math.sin(t * (bac ? 2.1 : 1.5) + pha) * (bac >= 2 ? 2.1 : bac === 1 ? 1.6 : .8) : 0;
  const nghieng = dong && !calm() && bac ? Math.sin(t * 1.35 + pha * 1.4) * (bac >= 2 ? .022 : .015) : 0;
  const y0 = y + bob;

  G.save();
  if (nghieng) { G.translate(x + w / 2, y0 + h / 2); G.rotate(nghieng); G.translate(-(x + w / 2), -(y0 + h / 2)); }
  if (dong && !calm() && bac) veHieuUngThe(x, y0, w, h, u, bac, pha, t, 0);
  if (o.glow) { glowBox(x, y0, w, h, o.glow, o.ga == null ? 1 : o.ga); rr(x - 3, y0 - 3, w + 6, h + 6, w * .1, null, o.glow, 4); }
  else if (o.trongDoi) { rr(x - 2.5, y0 - 2.5, w + 5, h + 5, w * .1, null, GOLD, 3.5); }
  G.drawImage(c, x - M, y0 - M, w + M * 2, h + M * 2);
  if (dong && !calm()) veHieuUngThe(x, y0, w, h, u, bac, pha, t, 1);
  const sp = SPECIES[u.id], is = w * .23; if (o.el !== 0) { ico(G, sp.el, x + w - is * .92, y0 - is * .16, is); if (sp.el2) ico(G, sp.el2, x + w - is * .84, y0 + is * .74, is * .78); }
  G.restore();

  // nhãn cấp vẽ không xoay để chữ luôn sắc nét và đo khung chuẩn
  if (u.lv) nhanCap(x - 4, Math.max(1, y0 - 5), u.lv, coNhan(w) + 1, { c: u.boss ? RED : INK, v: u.boss || bac ? GOLD : null, goi: 0 });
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
// loại kỹ năng chính: mảng [nhãn, màu nền, màu chữ], tối đa 3 nhãn ngắn rõ
function loaiKN(k) {
  const d = KN[k]; if (!d) return [];
  const L = [], gay = d.gay || [], cho = d.cho || [], tu = d.tu || [];
  if (d.suc) L.push(['Sát thương', '#c43d2b', '#fff']);
  if (gay.some(g => g[0] === 'te' || g[0] === 'ngu' || g[0] === 'nghen') || d.day) L.push(['Khống chế', '#6a3d9a', '#fff']);
  if (gay.some(g => g[0] !== 'te' && g[0] !== 'ngu' && g[0] !== 'nghen') || d.cuop || d.tan || d.pha) L.push(['Gây bất lợi', '#a84a1e', '#fff']);
  if (d.hoi || d.hoiY || d.hut || d.hoiM && !d.suc || cho.some(c => c[0] === 'hoi')) L.push(['Hồi máu', '#2d7a47', '#fff']);
  if (tu.some(c => c[0] === 'gong')) L.push(['Chắn đòn', '#2b5e88', '#fff']);
  else if (tu.some(c => c[0] === 'ne' || c[0] === 'gai')) L.push(['Phòng thủ', '#2b6a88', '#fff']);
  if (d.khien && (!d.suc || d.khien >= 15)) L.push(['Tạo khiên', '#2f7b96', '#fff']);
  const hoTro = cho.some(c => c[0] === 'hang' || c[0] === 'nhanh') || d.sach || d.nhanh || d.no;
  const tangSuc = !hoTro && (tu.some(c => c[0] === 'hang' || c[0] === 'nhanh') || d.noM && !d.suc);
  if (hoTro) L.push(['Hỗ trợ', '#b8730c', '#fff']);
  else if (tangSuc) L.push(['Tăng sức', '#b8730c', '#fff']);
  return L.slice(0, 3);
}
// ô kỹ năng gọn trong trận: chỉ giữ icon vuông to rõ ở góc dưới phải. o: sel, soi, cho, so, khoa, no, noMax, mui, nghen
function theIcon(x, y, z, k, el, i, o = {}) {
  const d = KN[k], on = !o.cho, nho = chuMin(12), r = z * .2;
  if (o.sel || o.soi) { glowBox(x, y, z, z, o.soi ? '#fff3c4' : GOLD, o.soi ? .95 : 1); rr(x - 3.5, y - 3.5, z + 7, z + 7, r + 3, null, o.soi ? '#fff3c4' : GOLD, 4); }
  rr(x + 2, y + 4, z, z, r, 'rgba(8,16,22,.48)');
  oKN(x, y, z, k, el, { toi: !on });
  if (d.ult && o.noMax) {
    const p = clamp((o.no || 0) / o.noMax, 0, 1);
    if (!on) {
      G.save(); G.beginPath(); G.roundRect(x + 2, y + 2, z - 4, z - 4, z * .16); G.clip();
      G.fillStyle = 'rgba(18,16,24,.58)'; G.fillRect(x, y, z, z * (1 - p));
      G.fillStyle = 'rgba(240,180,46,.32)'; G.fillRect(x, y + z * (1 - p), z, z * p);
      G.restore();
    }
    rr(x, y, z, z, r, null, on ? GOLD : '#b89444', on ? 4 : 2.8);
  }
  const cx = x + z / 2, cy = y + z / 2;
  if (!on) {
    if (!(d.ult && o.noMax)) rr(x, y, z, z, r, 'rgba(18,16,24,.6)');
    if (o.so) { tx(o.so, cx, cy + 1, Math.max(nho + 4, z * .44), '#fff', { f: 'd', al: 'center', out: INK, ow: 5 }); }
    else if (o.khoa) { ico(G, 'khoa', cx - z * .24, cy - z * .42, z * .48); bh('{cap}' + o.khoa, cx, cy + z * .26, Math.max(nho, z * .22), '#ffe9a3', { al: 'center', out: INK, ow: 3.5, goi: 0 }); }
    else if (d.ult && o.noMax) { tx(Math.floor(o.no || 0) + '/' + o.noMax, cx, cy + 2, Math.max(nho, z * .22), '#ffe9a3', { f: 'd', al: 'center', out: INK, ow: 4, max: z - 8 }); }
  }
  if (o.nghen) { const s = clamp(z * .38, 22, 28); rr(x + z - s - 2, y + 2, s, s, 8, '#7e2b33', '#fff', 2); ico(G, 'nghen', x + z - s, y + 4, s - 4); }
  else if (o.mui) { G.save(); G.translate(x + z - 9, y + 8); G.scale(.86, .86); muiKhac(0, 0, o.mui); G.restore(); }
}
// cỡ chữ không bao giờ hiện dưới 12 thật trên máy: màn thấp bị thu nhỏ (U < 1) thì bù lại
const chuMin = n => Math.max(n, 12.05 / Math.min(1, U));
/* Xếp thẻ kỹ năng: tên chạy ngang trên cùng, tranh bên trái, các ý bằng biểu tượng bên phải (bhKN). Thử chữ to với tranh to trước, chật thì thu dần, rồi mới dồn hai ý một dòng. Không bỏ con số nào.
   Trả về { z cỡ tranh, fs, lh, th cao phần tên, ds các dòng, ok: không phải ép } */
const theNho = new Map();
function xepThe(k, w, h) {
  const key = [k, Math.round(w), Math.round(h), Math.round(chuMin(12) * 10), Math.round(tw_('Khiên', 20, 'x') * 9)].join(); let v = theNho.get(key); if (v) return v;
  const L = bhKN(k), th = h < 62 ? 21 : 24, cho = h - th - 7, z0 = Math.min(cho, w * .36, 78), nho = chuMin(12);
  tim: for (const fs of [15, 14, 13, nho]) { if (fs < nho) continue; for (const q of [1, .84, .68]) { const z = Math.max(Math.min(z0, 30), z0 * q), W1 = w - z - 22; for (const ds of [L, bhDong(L.join('  '), W1, fs)]) if (ds.length * fs * 1.36 <= cho + 1 && ds.every(d => bhW(d, fs) <= W1)) { v = { z, fs, ds, ok: 1 }; break tim; } } }
  if (!v) { const z = Math.min(z0, 32); v = { z, fs: nho, ds: bhDong(L.join('  '), w - z - 20, nho), ok: 0 }; }
  v.th = th; v.lh = Math.min(v.fs * 1.55, cho / v.ds.length); if (theNho.size > 400) theNho.clear(); theNho.set(key, v); return v;
}
// thẻ rộng w phải cao chừng nào thì các dòng của mọi kỹ năng trong ks không dính vào nhau
const theCao = (ks, w, a = 56, b = 84) => { let h = a; while (h < b && ks.some(k => !xepThe(k, w, h).ok)) h += 2; return h; };
/* Thẻ kỹ năng nằm ngang. o: sel, cho (chưa dùng được), so (số lượt chờ), no / noMax (thanh nộ của chiêu cuối), khoa (cấp mở) */
function theKN(x, y, w, h, k, el, i, o = {}) {
  const d = KN[k], E = d.n ? { c: '#7b6a5c', d: '#4d4038' } : EL[el], on = !o.cho, { z, fs, lh, th, ds } = xepThe(k, w, h), nho = chuMin(12);
  if (o.sel) { glowBox(x, y, w, h, GOLD); rr(x - 3, y - 3, w + 6, h + 6, 15, null, GOLD, 4); }
  rr(x + 2, y + 4, w, h, 12, 'rgba(12,20,24,.4)'); rr(x, y, w, h, 12, on ? PAPER : '#b9b2a2', d.ult && on ? GOLD : INK, d.ult && on ? 4 : 3);
  if (d.ult && o.noMax) { const p = clamp(o.no / o.noMax, 0, 1); G.save(); G.beginPath(); G.roundRect(x + 2, y + 2, w - 4, h - 4, 10); G.clip(); G.fillStyle = on ? '#ffe9a3' : 'rgba(240,180,46,.55)'; G.fillRect(x, y + h * (1 - p), w, h * p); G.restore(); }
  const tx0 = x + 8, ty0 = y + th + (h - th - 6 - z) / 2, X = tx0 + z + 7, y1 = y + th + (h - th - 5 - ds.length * lh) / 2;
  tx(d.ten, x + 10, y + th / 2 + 2, 14.5, on ? E.d : '#4a4540', { max: w - (o.mui ? 38 : 18) }); oKN(tx0, ty0, z, k, el, { toi: !on });
  ds.forEach((t, j) => bh(t, X, y1 + lh * (j + .5), fs, INK, { max: x + w - 6 - X })); if (on) return;
  // chưa dùng được: còn mấy lượt, mở ở cấp mấy, hay còn thiếu nộ
  const cx = tx0 + z / 2, cy = ty0 + z / 2, s = Math.max(nho, z * .42); rr(tx0, ty0, z, z, z * .2, 'rgba(20,18,24,.62)');
  if (o.so) { ico(G, 'i_luot', cx - z * .42, cy - z * .27, z * .54); tx(o.so, cx + z * .24, cy, s, '#fff', { f: 'd', al: 'center', out: INK }); goi(tx0 - 4, ty0 - 4, z + 8, z + 8, 'Còn ' + o.so + ' lượt nữa', 'Đang hồi, tới lượt nó thì bớt đi một', 'i_luot'); }
  else if (o.khoa) { ico(G, 'khoa', cx - z * .24, cy - z * .46, z * .48); bh('{cap}' + o.khoa, cx, cy + z * .25, Math.max(nho, z * .27), '#ffe9a3', { al: 'center', out: INK, ow: 3, cau: 'Mở ở cấp ' + o.khoa }); }
  else if (d.ult && o.noMax) { tx(Math.floor(o.no), cx, cy - z * .16, s * .92, '#fff', { f: 'd', al: 'center', out: INK }); bh('{no}' + o.noMax, cx, cy + z * .26, Math.max(nho, z * .22), '#ffe9a3', { al: 'center', out: INK, ow: 3, cau: 'Nộ ' + Math.floor(o.no) + '/' + o.noMax + ', đầy thì dùng được' }); }
}
// ---- mô tả kỹ năng và bị động: một hàng nhãn nhỏ, dưới là một đoạn văn. Lời kể ở van_<hệ>.js, máy điền số ở van.js ----
const TU_MAU = (() => { const m = {}; for (const k in FX) FX[k].ten.split(' ').forEach((t, i, a) => { (m[t] = m[t] || []).push([a, i, FX[k].xau ? '#b0331f' : '#2d6b4f', k]); }); return m; })();
// màu của từng chữ: con số và tên hiệu ứng. Đầu câu chữ nào cũng viết hoa, nên "Hồi", "Chậm" ở đó chỉ là tên hiệu ứng khi chính kỹ năng này có nó (co: các hiệu ứng nó có, không đưa thì cứ tô)
function toMau(ws, co) { const c = ws.map(w => /^[(+−]?\d+([.,]\d+)?%?[),.]*$/.test(w) ? '#8a5200' : null), s = ws.map(w => w.replace(/[(),.:!?“”]/g, '')); for (let i = 0; i < ws.length; i++) for (const [a, j, mau, k] of TU_MAU[s[i]] || []) if (!j && a.every((t, n) => s[i + n] === t) && !(co && (!i || /[.!?”]$/.test(ws[i - 1])) && !co.includes(k))) { a.forEach((_, n) => { c[i + n] = mau; }); break; } return c; }
const fxCo = k => KN[k] ? [...KN[k].gay || [], ...KN[k].cho || [], ...KN[k].tu || [], KN[k].neu || []].map(l => l[0]) : Object.keys(FX).filter(f => NET[k].mo.includes(FX[f].ten));
// một câu của nhanKN() thành dòng biểu tượng: [dòng, màu nền], hoặc null khi nói ra cũng như không
// khung nhỏ trên thẻ/trang thú ghi rõ bị khắc, kháng, vô hiệu hệ nào (chỉ hiện các hệ đang có thú; chạm mở đủ 18 hệ)
function veKhacThu(idZ, x, y, w, el, el2, o = {}) {
  const ds = heCo(), k = heThu(el, el2, ds), z = chuMin(12.2), zB = 13.2;
  const gop = (l2, l1, m2) => [...l2.map(e => `{${heBT(e)}}${m2}`), ...l1.map(e => `{${heBT(e)}}`)].join('');
  const bk = gop(k.khac2, k.khac, '×2'), kh = gop(k.khang2, k.khang, '×0,5'), vh = k.vo.map(e => `{${heBT(e)}}`).join('');
  const tenL = l => l.length ? l.map(e => EL[e].ten).join(', ') : 'không có';
  const cau = 'Bị khắc: ' + tenL([...k.khac2, ...k.khac]) + '. Kháng: ' + tenL([...k.khang2, ...k.khang]) + '. Vô hiệu: ' + tenL(k.vo) + '. Chạm để xem đủ 18 hệ.';
  const hang = [['Bị khắc', '#a82f1c', bk], ['Kháng', '#245a70', kh], ['Vô hiệu', '#6e2c4a', vh]];
  const lh = 22, h = hang.length * lh + 10;
  if (o.ve === 0) return h;
  rr(x, y, w, h, 10, o.fill || '#fff6dd', o.bor || '#c9b07c', 2);
  const wL = Math.max(...hang.map(([t]) => tw_(t + ':', z))) + 8;
  hang.forEach(([t, mc, s], i) => {
    const cy = y + 5 + lh * (i + .5);
    tx(t + ':', x + 9, cy, z, mc);
    if (s) bh(s, x + 9 + wL, cy, zB, INK, { goi: 0, max: w - wL - 32 });
    else tx('Không', x + 9 + wL, cy, z, '#7b6a5c', { f: 'b' });
  });
  mui(x + w - 23, y + h / 2 - 12);
  zone(idZ, x, y, w, h, () => bangHeSheet(el), { ten: 'Khắc hệ khi đỡ (' + EL[el].ten + (el2 ? '/' + EL[el2].ten : '') + ')', cau, ic: el });
  return h;
}
function nhanBH(t) {
  let m; if (m = /^Hệ (.+)$/.exec(t)) { const e = HE_IDS.find(e => EL[e].ten === m[1]); return e ? ['{' + heBT(e) + '}', EL[e].l] : [t, '#e4d3ab']; } if (t === 'Không tính hệ') return ['{vohe}', '#e4d3ab']; if (t === 'Lượt nào cũng dùng được') return null;
  if (m = /^Hồi (\d+) lượt$/.exec(t)) return ['{luot}' + m[1], '#e4d3ab']; if (m = /^Cần (\d+) nộ$/.exec(t)) return ['{no}' + m[1], '#f3cf9a']; if (m = /\+(\d+) nộ$/.exec(t)) return ['{no}+' + m[1], '#f3cf9a']; if (m = /^Mở ở cấp (\d+)$/.exec(t)) return ['{khoa}{cap}' + m[1], '#d9cdb8']; if (/^Bị động/.test(t)) return ['{net}', '#e4d3ab']; return [t, '#e4d3ab'];
}
/* Hàng nhãn nhỏ, chật thì tự xuống dòng. ds: các câu của nhanKN(), hoặc [chữ, màu nền, biểu tượng]. Giữ tay lên nhãn thì đọc được cả câu. ve = 0: chỉ đo. Trả về chiều cao đã dùng */
function hangNhan(x, y, w, ds, ve = 1) {
  const z = chuMin(12.5), h = z + 10; let X = 0, q = 0, co = 0; for (const d of ds) {
    const cau = Array.isArray(d) ? d[0] : d, r = Array.isArray(d) ? [(d[2] ? '{' + d[2] + '}' : '') + d[0], d[1]] : nhanBH(d); if (!r) continue; co = 1;
    const n = bhW(r[0], z) + 14; if (X && X + n > w) { X = 0; q += h + 4; } if (ve) { rr(x + X, y + q, n, h, h / 2, r[1], INK, 1.6); bh(r[0], x + X + 7, y + q + h / 2, z, '#3a262b', { cau }); } X += n + 5;
  } return co ? q + h : 0;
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
  openModal(sheet(Math.min(W - 40, 122 + chuMin(z) * 34), w => Math.max(158, 54 + cao(w) + 18), KN[k].ten, (x, y, w, h) => { oKN(x + 18, y + 56, 70, k, el);  hopChu('', sc, x + 104, y + 54, wd(w), h - 66, cao(w), () => bangKN(x + 104, y + 54, wd(w), k, el, i, u, z)); }));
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
  const is = w * .23; ico(g, sp.el, w - is * .92, -is * .16, is); ico(g, 'i_chua', -is * .16, -is * .2, is * 1.04);
  baseCache.set(k, c); if (baseCache.size > 90) baseCache.delete(baseCache.keys().next().value); return c;
}
function thuChua(x, y, w, h, id, evo = 0) { const M = 16; G.drawImage(chuaBase(id, evo, w, h), x - M, y - M, w + M * 2, h + M * 2); }
// chỉ cái nhãn, tâm ở (cx, cy)
function nhanChua(cx, cy, t = 'chưa có', z = chuMin(12), g = G, w = tw_(t, z) + 12) { rr(cx - w / 2, cy - z / 2 - 4.5, w, z + 9, 7, '#6b5a50', '#fff6dd', 1.8, g); tx(t, cx, cy, z, '#fff6dd', { g, al: 'center', max: w - 6 }); }
