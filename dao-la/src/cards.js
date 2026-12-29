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
// mức trưng bày của thẻ sưu tầm theo bước lớn và cấp (không dùng độ hiếm; hai nhánh tiến hoá trái/phải luôn ngang đẳng cấp nhau):
// 0 lúc nhỏ, 1 đã lớn (nhánh 1, nhánh 2 hoặc thú câu đố tới cấp lớn), 2 đã lớn từ cấp 20 trở lên
function bacThe(id, evo, lv) {
  const sp = SPECIES[id], lon = sp && (evo > 0 || (sp.mot && (lv || 0) >= EVO_LV));
  if (!lon) return 0;
  return (lv || 0) >= 20 ? 2 : 1;
}
// số pha cố định theo tên và nhánh thú để các thẻ trong lưới đung đưa, lấp lánh lệch nhịp nhau tự nhiên
const phaThu = (id, evo = 0) => { const s = id + '_' + (+evo || 0); let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997; return (h % 628) / 100; };
// chi tiết trang trí TRÀN VIỀN riêng cho từng hình thái thú (vẽ thêm chi tiết xung quanh 4 góc, đỉnh và hai cạnh ngoài thẻ)
function veTranVien(g, id, evo, w, h, bac, t = 0) {
  const sp = SPECIES[id], pf = petFxOf(id, evo), [c0, c1, c2, c3] = pf.c, [tv, vr] = pf.tv;
  const lon2 = bac >= 2, sw = calm() ? 0 : Math.sin(t * 2.2 + pf.ph), sw2 = calm() ? 0 : Math.cos(t * 1.7 + pf.ph);
  const k = lon2 ? 1.15 : 1.0, cg = w * (lon2 ? .155 : .135);
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';

  // 1) hoa văn 4 góc tràn nhẹ ra ngoài khung (màu riêng của từng hình thái, đậm dần theo bậc)
  for (const [cx, cy, sx, sy] of [[0, 0, 1, 1], [w, 0, -1, 1], [0, h, 1, -1], [w, h, -1, -1]]) {
    g.save(); g.translate(cx, cy); g.scale(sx, sy);
    if (bac) {
      g.beginPath();
      g.moveTo(-cg * .24, cg * .98);
      g.quadraticCurveTo(-cg * .4, -cg * .22, cg * .18, -cg * .26);
      g.quadraticCurveTo(cg * .62, -cg * .36, cg * 1.12, -cg * .14);
      g.lineTo(cg * .92, cg * .18);
      g.quadraticCurveTo(cg * .22, cg * .06, cg * .14, cg * .86);
      g.closePath();
      g.fillStyle = sy < 0 ? c1 : c0; g.fill();
      g.lineWidth = 1.9; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.arc(cg * .06, cg * .06, cg * .16, 0, 7); g.fillStyle = c3; g.fill();
    } else {
      // dạng gốc vẫn có móc góc nhỏ mang màu đặc trưng riêng
      const r0 = w * .07;
      g.beginPath(); g.moveTo(-r0 * .1, r0 * .9); g.quadraticCurveTo(-r0 * .2, -r0 * .15, r0 * .9, -r0 * .1);
      g.strokeStyle = c0; g.lineWidth = 2.4; g.stroke();
      g.beginPath(); g.arc(r0 * .12, r0 * .12, r0 * .24, 0, 7); g.fillStyle = c3; g.fill();
    }
    g.restore();
  }
  if (!bac) { g.restore(); return; }

  // 2) chóp đỉnh tràn mép trên mang dấu ấn của hình thái (cả hai nhánh trái/phải đều đầy đặn ngang nhau)
  const tx0 = w / 2, ty0 = -w * (lon2 ? .06 : .048);
  g.save(); g.translate(tx0, ty0 + sw * 1.2);
  if (sp.mot || tv === 'moon' || tv === 'well') {
    // vầng trăng khuyết / vòng ngọc đỉnh
    g.beginPath(); g.arc(0, w * .01, w * .105, .28 * Math.PI, 1.72 * Math.PI);
    g.quadraticCurveTo(w * .02, w * .01, Math.cos(.28 * Math.PI) * w * .105, w * .01 + Math.sin(.28 * Math.PI) * w * .105);
    g.fillStyle = c1; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.arc(0, 0, w * .038, 0, 7); g.fillStyle = c3; g.fill();
  } else if (tv === 'pagoda' || tv === 'temple' || tv === 'tower' || tv === 'stele') {
    // mái đình / tháp / bia cong vút tràn đỉnh
    g.beginPath(); g.moveTo(-w * .24, w * .06); g.quadraticCurveTo(-w * .12, -w * .01, 0, -w * .11); g.quadraticCurveTo(w * .12, -w * .01, w * .24, w * .06); g.quadraticCurveTo(0, w * .01, -w * .24, w * .06); g.closePath();
    g.fillStyle = c0; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.arc(0, -w * .085, w * .038, 0, 7); g.fillStyle = c2; g.fill(); g.stroke();
  } else if (tv === 'bolt' || tv === 'coil' || tv === 'crt') {
    // vương miện sét / ăng-ten chữ V tràn đỉnh
    g.beginPath(); g.moveTo(-w * .18, w * .05); g.lineTo(-w * .09, -w * .08); g.lineTo(0, -w * .01); g.lineTo(w * .09, -w * .08); g.lineTo(w * .18, w * .05); g.closePath();
    g.fillStyle = c1; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.arc(0, -w * .03, w * .035, 0, 7); g.fillStyle = c3; g.fill();
  } else if (tv === 'sun' || tv === 'bronze' || tv === 'royal') {
    // mặt trời trống đồng / mũ miện 5 tia tràn đỉnh
    for (let i = -2; i <= 2; i++) { const a = -1.571 + i * .36; g.beginPath(); g.moveTo(0, w * .04); g.lineTo(Math.cos(a) * w * .15, Math.sin(a) * w * .15); g.strokeStyle = i % 2 ? c1 : c2; g.lineWidth = 3.2; g.stroke(); }
    g.beginPath(); g.arc(0, w * .02, w * .068, 0, 7); g.fillStyle = c0; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.arc(0, w * .02, w * .032, 0, 7); g.fillStyle = c3; g.fill();
  } else {
    // chóp cánh hoa / vương miện ba thùy đa sắc tràn đỉnh
    g.beginPath(); g.moveTo(-w * .2, w * .05); g.quadraticCurveTo(-w * .11, -w * .05, 0, -w * .095); g.quadraticCurveTo(w * .11, -w * .05, w * .2, w * .05); g.closePath();
    g.fillStyle = c0; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(-w * .1, w * .03); g.quadraticCurveTo(0, -w * .06, w * .1, w * .03); g.closePath(); g.fillStyle = c1; g.fill();
    g.beginPath(); g.arc(0, -w * .015, w * .036, 0, 7); g.fillStyle = c3; g.fill();
  }
  g.restore();

  // 3) chi tiết đặc trưng VƯƠN TRÀN RA NGOÀI HAI CẠNH VÀ GÓC DƯỚI theo từng hình thái (có đung đưa nhẹ theo t)
  const veBen = (fn, yP = .38) => {
    for (const s of [-1, 1]) {
      g.save(); g.translate(s < 0 ? 0 : w, h * yP); g.scale(s * k, k); g.rotate(sw * .09 * s);
      fn(s);
      g.restore();
    }
  };
  if (tv === 'flame' || tv === 'kiln' || tv === 'coal' || tv === 'crisp' || tv === 'peanut') {
    veBen(() => {
      g.beginPath(); g.moveTo(w * .02, w * .15); g.quadraticCurveTo(-w * .19, w * .03, -w * .12, -w * .19); g.quadraticCurveTo(-w * .03, -w * .07, w * .04, -w * .14); g.closePath();
      g.fillStyle = c0; g.fill(); g.lineWidth = 1.9; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.moveTo(0, w * .08); g.quadraticCurveTo(-w * .11, -.01, -w * .06, -w * .11); g.quadraticCurveTo(.01, -.01, 0, w * .08); g.fillStyle = c1; g.fill();
      g.beginPath(); g.arc(-w * .12, w * .16, w * .032, 0, 7); g.fillStyle = c3; g.fill(); g.stroke();
    }, .27);
  } else if (tv === 'bread' || tv === 'pot' || tv === 'rice' || tv === 'pole' || tv === 'straw') {
    veBen(() => {
      // bông lúa / cuộn khói thơm vươn tràn hai bên
      g.beginPath(); g.moveTo(w * .02, w * .18); g.quadraticCurveTo(-w * .14, w * .02, -w * .08, -w * .18);
      g.strokeStyle = INK; g.lineWidth = 4.6; g.stroke(); g.strokeStyle = c1; g.lineWidth = 2.4; g.stroke();
      for (const [hx, hy, an] of [[-w * .09, -w * .14, -.8], [-w * .12, -w * .03, -.5], [-w * .1, w * .08, -.3]]) {
        g.save(); g.translate(hx, hy); g.rotate(an);
        g.beginPath(); g.ellipse(0, 0, w * .06, w * .026, 0, 0, 7); g.fillStyle = c2; g.fill(); g.lineWidth = 1.5; g.strokeStyle = INK; g.stroke();
        g.restore();
      }
    }, .4);
  } else if (tv === 'smoke' || tv === 'cloud' || tv === 'limepot' || tv === 'royal') {
    veBen(() => {
      // mây cuốn dân gian / làn khói xoắn tràn mép
      g.beginPath(); g.arc(-w * .04, 0, w * .09, 0, 7); g.arc(-w * .11, -w * .06, w * .065, 0, 7); g.arc(-w * .08, w * .08, w * .06, 0, 7);
      g.fillStyle = c1; g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.arc(-w * .06, -w * .02, w * .045, 0, 4.4); g.strokeStyle = c3; g.lineWidth = 1.6; g.stroke();
    }, .36);
  } else if (tv === 'lantern' || tv === 'pagoda' || tv === 'garland' || tv === 'floral' || tv === 'quaithao') {
    veBen(() => {
      // dây tua rua / đèn lồng nhỏ đung đưa hai bên mép thẻ
      g.beginPath(); g.moveTo(w * .02, -w * .12); g.quadraticCurveTo(-w * .12, -w * .1, -w * .1, w * .01);
      g.strokeStyle = INK; g.lineWidth = 3.5; g.stroke(); g.strokeStyle = c2; g.lineWidth = 1.7; g.stroke();
      g.beginPath(); g.ellipse(-w * .1, w * .08, w * .068, w * .082, 0, 0, 7); g.fillStyle = c0; g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.moveTo(-w * .13, w * .16); g.lineTo(-w * .07, w * .16); g.lineTo(-w * .05, w * .26); g.lineTo(-w * .15, w * .26); g.closePath();
      g.fillStyle = c1; g.fill(); g.lineWidth = 1.5; g.stroke();
    }, .36);
  } else if (tv === 'wave' || tv === 'sail' || tv === 'prow' || tv === 'market' || tv === 'well' || tv === 'lotus') {
    veBen(() => {
      // sóng cuộn & cánh sen / cánh buồm tràn mép
      g.beginPath(); g.moveTo(w * .03, w * .14); g.bezierCurveTo(-w * .17, w * .12, -w * .18, -w * .1, -w * .05, -w * .12); g.quadraticCurveTo(-w * .1, 0, w * .02, w * .02); g.closePath();
      g.fillStyle = c1; g.fill(); g.lineWidth = 1.9; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.arc(-w * .1, -w * .16, w * .036, 0, 7); g.fillStyle = c3; g.fill(); g.stroke();
    }, .64);
  } else if (tv === 'bamboo' || tv === 'neu' || tv === 'dong' || tv === 'apricot' || tv === 'banana' || tv === 'betel' || tv === 'rainleaf') {
    // lá xanh + hoa đào/mai/chuối vươn tràn 3 điểm quanh thẻ
    for (const [px, py, ang, fl] of [[0, h * .28, -2.55 + sw * .08, c0], [w, h * .62, .52 - sw * .08, c1], [w, h * .26, -.58 + sw2 * .08, c2]]) {
      g.save(); g.translate(px, py); g.rotate(ang); g.scale(k, k);
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w * .1, -w * .08, w * .22, 0); g.quadraticCurveTo(w * .1, w * .08, 0, 0);
      g.fillStyle = fl; g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.moveTo(w * .02, 0); g.lineTo(w * .17, 0); g.strokeStyle = c3; g.lineWidth = 1.3; g.stroke();
      g.restore();
    }
  } else if (tv === 'frost' || tv === 'porcelain') {
    veBen(() => {
      // tinh thể băng / mảnh gốm men lam ánh vàng tràn hai bên
      g.beginPath(); g.moveTo(w * .02, -w * .14); g.lineTo(-w * .13, -w * .02); g.lineTo(-w * .08, w * .12); g.lineTo(w * .02, w * .15); g.closePath();
      g.fillStyle = c0; g.fill(); g.lineWidth = 1.9; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.moveTo(-w * .01, -w * .08); g.lineTo(-w * .09, -w * .01); g.lineTo(-w * .05, w * .07); g.strokeStyle = c2; g.lineWidth = 1.8; g.stroke();
    }, .44);
  } else if (tv === 'bolt' || tv === 'coil' || tv === 'speaker' || tv === 'music' || tv === 'crt') {
    veBen(() => {
      // tia sét / vòng âm thanh / nốt nhạc văng tràn hai bên
      g.beginPath(); g.moveTo(w * .03, -w * .16); g.lineTo(-w * .13, -w * .02); g.lineTo(-w * .04, 0); g.lineTo(-w * .16, w * .15); g.lineTo(w * .02, w * .03); g.lineTo(-w * .04, 0); g.closePath();
      g.fillStyle = c1; g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.arc(-w * .14, -w * .11, w * .03, 0, 7); g.fillStyle = c2; g.fill();
    }, .4);
  } else if (tv === 'coin' || tv === 'tape' || tv === 'mill' || tv === 'pestle' || tv === 'temple' || tv === 'stele' || tv === 'tower' || tv === 'horn' || tv === 'plough') {
    veBen(() => {
      // đồng xu cổ / phù điêu / mảnh đá chạm nổi tràn hai bên
      g.beginPath(); g.arc(-w * .06, 0, w * .105, 0, 7); g.fillStyle = c1; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
      g.fillStyle = c0; g.fillRect(-w * .095, -w * .035, w * .07, w * .07);
      g.beginPath(); g.arc(-w * .12, -w * .12, w * .04, 0, 7); g.fillStyle = c3; g.fill(); g.stroke();
    }, .46);
  } else {
    // kite, storm, paper, fan, bronze, phoenix, wing, hat, ribbon, net, weave, raincoat, clothes: dải lụa / cánh chim / đuôi diều bay tràn hai bên
    veBen(() => {
      g.beginPath(); g.moveTo(w * .03, w * .11); g.bezierCurveTo(-w * .2, w * .06, -w * .17, -w * .14, -w * .02, -w * .15); g.bezierCurveTo(-w * .09, -w * .07, -w * .08, .01, w * .03, .01); g.closePath();
      g.fillStyle = c1; g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.moveTo(0, w * .05); g.quadraticCurveTo(-w * .13, 0, -w * .07, -w * .09); g.strokeStyle = c3; g.lineWidth = 1.5; g.stroke();
    }, .38);
  }
  g.restore();
}
// khung thẻ thú (phần tĩnh: bóng, thân thẻ, cửa sổ nền và ruy-băng tên), nhớ đệm. Con thú và chi tiết tràn viền vẽ sống để ảnh động mượt mà
const THE_M = 28;
function thuBase(id, evo, w, h, o) {
  const q = RS(), bac = o.nb && !o.bare && !o.boss ? bacThe(id, evo, o.lv) : 0;
  const k = [id, +evo || 0, bac, Math.round(w * q), Math.round(h * q), o.boss ? 1 : 0, o.nb ? 1 : 0, o.bare ? 1 : 0].join();
  let c = baseCache.get(k); if (c) return c;
  const M = THE_M; c = mkCanvas(Math.ceil((w + M * 2) * q), Math.ceil((h + M * 2) * q)); const g = c.getContext('2d'); g.scale(q, q); g.translate(M, M);
  const sp = SPECIES[id], E = EL[sp.el], pf = petFxOf(id, evo), [c0, c1, c2, c3] = pf.c, r = w * .09, cham = sp.mot && !o.boss;
  const T = o.bare ? null : tenThe(tenThu(id, evo), w, o.nb), m = w * .055, foot = !T ? m : o.nb ? Math.max(h * .175, T.ls.length * T.lh + 5) : h * .3, wy = m, wh = h - m - foot;

  // bóng đổ và nền thân thẻ pha đúng bảng màu đặc trưng của hình thái (hai nhánh tiến hoá sang đẹp ngang nhau)
  rr(2, 5, w, h, r, bac ? 'rgba(8,14,22,.52)' : 'rgba(12,20,24,.4)', null, 0, g);
  let nenThe = o.boss ? '#5a1d2a' : PAPER;
  if (o.nb && !o.boss) {
    const gr = g.createLinearGradient(0, 0, w, h);
    if (bac) {
      gr.addColorStop(0, c3); gr.addColorStop(.38, c1); gr.addColorStop(.74, c0); gr.addColorStop(1, c2);
    } else {
      gr.addColorStop(0, PAPER); gr.addColorStop(.65, '#f6e7c4'); gr.addColorStop(1, c3);
    }
    nenThe = gr;
  }
  rr(0, 0, w, h, r, nenThe, INK, bac ? 3.2 : 3, g);
  if (o.nb && !o.bare && !o.boss) {
    rr(w * .026, w * .026, w - w * .052, h - w * .052, r * .82, null, bac ? 'rgba(255,252,235,.82)' : 'rgba(138,96,46,.35)', bac ? 1.9 : 1.2, g);
  }
  if (cham) { g.fillStyle = bac ? c3 : '#5b55a3'; const b = w * .028, n = Math.round(w / 9), nv = Math.round(h / 9); for (let i = 1; i < n; i++) for (const yy of [b, h - b]) { g.beginPath(); g.arc(i * w / n, yy, w * .009, 0, 7); g.fill(); } for (let i = 1; i < nv; i++) for (const xx of [b, w - b]) { g.beginPath(); g.arc(xx, i * h / nv, w * .009, 0, 7); g.fill(); } }

  // cửa sổ tranh bên trong: nền chuyển đa sắc riêng của từng hình thái + tia sáng + bệ đứng
  g.save(); g.beginPath(); g.roundRect(m, wy, w - m * 2, wh, r * .62); g.clip();
  const rg = g.createRadialGradient(w / 2, wy + wh * .45, w * .04, w / 2, wy + wh * .52, Math.max(w, wh) * .78);
  if (bac) { rg.addColorStop(0, '#fffef6'); rg.addColorStop(.35, c3); rg.addColorStop(.72, c1); rg.addColorStop(1, c0); }
  else { rg.addColorStop(0, '#fffcf2'); rg.addColorStop(.45, E.l); rg.addColorStop(1, c1); }
  g.fillStyle = rg; g.fillRect(0, 0, w, h);
  g.fillStyle = bac ? c2 : E.c; g.globalAlpha = bac ? .28 : .34;
  const soTia = bac ? 16 : 12;
  for (let i = 0; i < soTia; i++) { const a0 = i * Math.PI * 2 / soTia + .1, a1 = a0 + Math.PI / soTia; g.beginPath(); g.moveTo(w / 2, wy + wh * .58); g.lineTo(w / 2 + Math.cos(a0) * w * 2, wy + wh * .58 + Math.sin(a0) * w * 2); g.lineTo(w / 2 + Math.cos(a1) * w * 2, wy + wh * .58 + Math.sin(a1) * w * 2); g.fill(); }
  g.globalAlpha = 1;
  if (bac) {
    g.strokeStyle = 'rgba(255,252,232,.68)'; g.lineWidth = Math.max(1.4, w * .018);
    g.beginPath(); g.arc(w / 2, wy + wh * .5, w * (bac >= 2 ? .4 : .36), 0, 7); g.stroke();
    g.setLineDash([4, 4]); g.beginPath(); g.arc(w / 2, wy + wh * .5, w * (bac >= 2 ? .46 : .43), 0, 7); g.stroke(); g.setLineDash([]);
  }
  g.fillStyle = bac ? c0 : E.c; g.globalAlpha = .72; g.beginPath(); g.ellipse(w / 2, wy + wh * 1.02, w * .62, wh * .22, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  g.fillStyle = 'rgba(20,14,18,.28)'; g.beginPath(); g.ellipse(w / 2, wy + wh - w * .035, w * .34, w * .045, 0, 0, 7); g.fill();
  g.restore();

  // viền cửa sổ tranh
  g.beginPath(); g.roundRect(m, wy, w - m * 2, wh, r * .62); g.lineWidth = bac ? 2.6 : 2.5; g.strokeStyle = o.boss || bac ? c3 : INK; g.stroke();

  // dải ruy-băng tên ở chân thẻ
  if (T) {
    const ny = h - foot + 1.5;
    if (bac && o.nb && !o.boss) {
      rr(m * .75, ny, w - m * 1.5, foot - m * .55, foot * .32, shade(c0, -.52), c3, 1.8, g);
      const dy = ny + (foot - m * .55) / 2, dr = Math.min(3.6, w * .035);
      for (const sx of [m * 1.35, w - m * 1.35]) {
        g.save(); g.translate(sx, dy); g.rotate(.785); g.fillStyle = c2; g.fillRect(-dr / 2, -dr / 2, dr, dr); g.restore();
      }
    }
    const chuMau = o.boss ? '#ffe3a0' : bac && o.nb ? '#fff9e6' : INK, vienChu = o.boss ? '#5a1d2a' : bac && o.nb ? '#241418' : PAPER;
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
function sao4(px, py, r, c, a, ang = 0, g = G) {
  if (a <= .02 || r <= .5) return;
  g.save(); g.translate(px, py); g.rotate(ang); g.globalAlpha *= a;
  g.fillStyle = c; g.beginPath();
  for (let i = 0; i < 8; i++) { const d = i % 2 ? r * .24 : r, g0 = i * Math.PI / 4; if (i) g.lineTo(Math.cos(g0) * d, Math.sin(g0) * d); else g.moveTo(Math.cos(g0) * d, Math.sin(g0) * d); }
  g.closePath(); g.fill(); g.restore();
}
// bậc trưng bày và bảng màu cho các vật phẩm thu thập khác (quà quê, bảo vật làng): càng cao càng nhiều lớp viền, sáng động và tràn viền
const QUA_STYLE = {
  q_khoai: { b: 1, c: '#b8763e', c2: '#ffe4ad' },
  q_che:   { b: 1, c: '#c89232', c2: '#fff2b6' },
  q_omai:  { b: 2, c: '#b84830', c2: '#ffd4a0' },
  q_ot:    { b: 2, c: '#d84528', c2: '#ffe078' },
  q_voi:   { b: 2, c: '#3f8a52', c2: '#d2f5a8' },
  q_nha:   { b: 3, c: '#c97e1c', c2: '#fff0a2' },
  q_bong:  { b: 3, c: '#de7c22', c2: '#fff7c8' },
  q_chao:  { b: 4, c: '#2e9c62', c2: '#ffe57a' },
};
const BAU_STYLE = {
  b_mo:    { b: 2, c: '#b87638', c2: '#ffe2a6' },
  b_am:    { b: 3, c: '#358a6a', c2: '#ccf6d4' },
  b_duoc:  { b: 3, c: '#d84a26', c2: '#ffdf78' },
  b_khanh: { b: 4, c: '#3b73b8', c2: '#c8f2ff' },
  b_kieu:  { b: 4, c: '#c82e32', c2: '#ffe570' },
};
const bacQua = k => (QUA_STYLE[k] && QUA_STYLE[k].b) || 1;
const mauQua = k => (QUA_STYLE[k] && QUA_STYLE[k].c) || '#c98a45';
const bacBau = k => (BAU_STYLE[k] && BAU_STYLE[k].b) || 2;
const mauBau = k => (BAU_STYLE[k] && BAU_STYLE[k].c) || '#c98412';
// khung vật phẩm thu thập có shiny, nhiều lớp viền, chuyển động và chi tiết TRÀN VIỀN tăng dần theo bậc 1..4
// o: c2 (màu phụ), on (đang chọn), gon (ô lưới gọn), noi (ô trưng bày to), tat (chưa có/khoá), ren (cấp rèn đồ), chu (ánh bóng nằm sau chữ), nen, vien, lw, r, seed
function veKhungVat(x, y, w, h, bac, cChinh, o = {}, veRuot = null) {
  const r = o.r == null ? 12 : o.r;
  if (o.tat) {
    rr(x, y, w, h, r, o.nen || '#d3c9b3', o.vien || INK, o.lw || 2);
    if (veRuot) veRuot(0, 1);
    return;
  }
  const b = clamp(Math.round(bac || 1), 1, 4), c1 = cChinh || '#c98a45', c2 = o.c2 || GOLD;
  const em = calm(), t = em ? 0 : now * .001, ph = (o.seed || 0) * 1.37 + b * .91;
  const ex = o.noi ? 1.28 : o.gon ? .68 : 1.0, ren = o.ren || 0, minS = Math.min(w, h);
  const cx = x + w / 2, cy = y + h / 2;

  // 0) hào quang và tia sáng xoay sau khung ở bậc 3–4
  if (b >= 3) {
    const aH = b >= 4 ? (em ? .24 : .22 + .08 * Math.sin(t * 2.6 + ph)) : (em ? .14 : .12 + .05 * Math.sin(t * 2.1 + ph));
    const rg0 = G.createRadialGradient(cx, cy, minS * .15, cx, cy, Math.max(w, h) * (b >= 4 ? .76 : .66));
    rg0.addColorStop(0, b >= 4 ? GOLD : c1); rg0.addColorStop(.6, c1); rg0.addColorStop(1, 'rgba(255,230,150,0)');
    G.save(); G.globalAlpha *= aH; G.fillStyle = rg0; G.beginPath(); G.arc(cx, cy, Math.max(w, h) * .78, 0, 7); G.fill(); G.restore();
    if (b >= 4 || (b === 3 && o.noi)) {
      G.save(); G.translate(cx, cy); G.rotate(t * (b >= 4 ? .48 : .32) + ph);
      const nT = o.noi ? 12 : 8, rT = Math.max(w, h) * (b >= 4 ? (o.noi ? .7 : .62) : .6);
      for (let i = 0; i < nT; i++) {
        const a0 = i * Math.PI * 2 / nT, a1 = a0 + Math.PI / (nT * 1.55);
        G.fillStyle = i % 2 ? GOLD : c2; G.globalAlpha = b >= 4 ? (o.noi ? .2 : .15) : .12;
        G.beginPath(); G.moveTo(0, 0); G.lineTo(Math.cos(a0) * rT, Math.sin(a0) * rT); G.lineTo(Math.cos(a1) * rT, Math.sin(a1) * rT); G.closePath(); G.fill();
      }
      G.restore();
    }
  }

  // 1) thân nền chuyển sắc + nhiều lớp viền theo bậc
  let nen = o.nen || (o.on ? '#fff6dd' : PAPER);
  if (!o.nen && b >= 2) {
    const bg = G.createRadialGradient(cx, y + h * .38, minS * .06, cx, cy, Math.max(w, h) * .82);
    if (b >= 4) { bg.addColorStop(0, '#fffef7'); bg.addColorStop(.48, '#fff1c8'); bg.addColorStop(.86, '#fbd6a4'); bg.addColorStop(1, c1); }
    else if (b === 3) { bg.addColorStop(0, '#fffdf4'); bg.addColorStop(.55, '#fff3cf'); bg.addColorStop(1, '#f0d8a0'); }
    else { bg.addColorStop(0, '#fffdf6'); bg.addColorStop(.68, o.on ? '#fff6dd' : PAPER); bg.addColorStop(1, '#e8dcc0'); }
    nen = bg;
  }
  rr(x, y, w, h, r, nen, b >= 3 ? INK : (o.on ? GOLD : c1), b >= 3 ? 3.8 : (o.on ? 4.5 : o.lw || 3));

  // lớp viền trong + vòng họa tiết ẩn ở bậc cao
  if (b >= 2) {
    G.save(); G.beginPath(); G.roundRect(x + 1.5, y + 1.5, w - 3, h - 3, Math.max(2, r - 1.5)); G.clip();
    if (b >= 3) {
      G.strokeStyle = b >= 4 ? c2 : c1; G.globalAlpha *= b >= 4 ? .22 : .14; G.lineWidth = 1.6;
      G.beginPath(); G.arc(cx, cy, minS * .38, 0, 7); G.stroke();
      if (b >= 4) { G.setLineDash([4, 4]); G.beginPath(); G.arc(cx, cy, minS * .47, 0, 7); G.stroke(); G.setLineDash([]); }
    }
    G.restore();
    const bw2 = b >= 4 ? 3 : b === 3 ? 2.6 : 1.8;
    const grB = b >= 3 ? (() => { const sh = (Math.sin(t * 2 + ph) + 1) * .5, gr = G.createLinearGradient(x + w * sh * .25, y, x + w * (1 - sh * .25), y + h); gr.addColorStop(0, b >= 4 ? '#fff6c4' : GOLD); gr.addColorStop(.38, c1); gr.addColorStop(.72, c2); gr.addColorStop(1, b >= 4 ? GOLD : c1); return gr; })() : c1;
    rr(x + .5, y + .5, w - 1, h - 1, r, null, grB, bw2);
    const ins = b >= 4 ? 3.6 : 3;
    if (minS >= 36) rr(x + ins, y + ins, w - ins * 2, h - ins * 2, Math.max(2, r - ins * .75), null, b >= 4 ? 'rgba(255,248,210,.88)' : b === 3 ? 'rgba(240,180,46,.68)' : 'rgba(255,255,255,.55)', b >= 4 ? 1.7 : 1.2);
    if (b >= 4 && minS >= 56) {
      G.save(); G.setLineDash([3, 3]); rr(x + 6.5, y + 6.5, w - 13, h - 13, Math.max(2, r - 5), null, 'rgba(200,54,44,.42)', 1.2); G.restore();
    }
  }

  // dải ánh bóng shiny quét chéo + hiệu ứng động RIÊNG theo từng bộ đồ (Lửa Rơm, Gốm Cổ, Gió Bấc, Lụa Vân, Sương Muối, Đồng Đen)
  const bo = o.bo || '';
  const veBong = () => {
    if (em) return;
    G.save(); G.beginPath(); G.roundRect(x + 2, y + 2, w - 4, h - 4, Math.max(2, r - 2)); G.clip();
    // hiệu ứng riêng từng bộ trang bị ngay bên trong khung (đậm dần theo bậc & cấp rèn)
    if (bo) {
      const kBo = (o.chu ? .65 : 1) * (.55 + b * .15);
      if (bo === 'rom') {
        // Lửa Rơm: ánh lửa ấm nhấp nhô từ đáy + tàn lửa hồng bay lên
        const fg = G.createLinearGradient(0, y + h, 0, y + h * .45);
        fg.addColorStop(0, 'rgba(238,90,36,' + (.34 * kBo) + ')'); fg.addColorStop(1, 'rgba(251,209,92,0)');
        G.fillStyle = fg; G.fillRect(x, y + h * .45, w, h * .55);
        for (let i = 0; i < 3 + b; i++) {
          const pr = (t * (.62 + (i % 3) * .16) + ph + i * .27) % 1;
          const px = x + w * (.14 + ((i * 29 + 13) % 72) / 100) + Math.sin(t * 4.5 + i * 2) * 3.5;
          const py = y + h * (.94 - pr * .86);
          G.globalAlpha = Math.sin(pr * Math.PI) * .92 * kBo;
          G.fillStyle = i % 2 ? '#fbd15c' : '#ee5224';
          G.beginPath(); G.arc(px, py, (1.8 + b * .35) * (1 - pr * .4), 0, 7); G.fill();
        }
      } else if (bo === 'gom') {
        // Gốm Cổ: ánh men ngọc lam xoay nhẹ + đốm ánh vàng đất nung
        G.save(); G.translate(cx, cy); G.rotate(t * .5 + ph);
        G.strokeStyle = '#7fb8a4'; G.lineWidth = 2; G.globalAlpha = .42 * kBo;
        G.beginPath(); G.arc(0, 0, minS * .35, 0, 2.3); G.stroke();
        G.strokeStyle = '#e8b654'; G.beginPath(); G.arc(0, 0, minS * .42, 3.1, 5.1); G.stroke();
        G.restore();
      } else if (bo === 'bac') {
        // Gió Bấc: dải gió ngọc lam lướt ngang mềm mại + lông tơ bay
        G.lineCap = 'round';
        for (let i = 0; i < 2 + (b >= 3 ? 1 : 0); i++) {
          const pr = (t * (.75 + i * .18) + ph + i * .4) % 1;
          const sx = x - w * .3 + w * 1.6 * pr, yy = y + h * (.26 + i * .26) + Math.sin(t * 4 + i * 2) * 3;
          G.strokeStyle = i % 2 ? '#eafcf8' : '#6ed6c8'; G.lineWidth = 2.2; G.globalAlpha = Math.sin(pr * Math.PI) * .78 * kBo;
          G.beginPath(); G.moveTo(sx - w * .24, yy); G.quadraticCurveTo(sx - w * .1, yy - 5, sx, yy); G.stroke();
        }
      } else if (bo === 'luavan') {
        // Lụa Vân: cánh hoa sen hồng & bụi vàng lững lờ rơi xoay
        for (let i = 0; i < 3 + b; i++) {
          const pr = (t * (.36 + (i % 3) * .09) + ph + i * .33) % 1;
          const px = x + w * (.14 + ((i * 31 + 11) % 72) / 100) + Math.sin(t * 2.4 + i) * 5;
          const py = y + h * (.08 + pr * .86);
          G.save(); G.translate(px, py); G.rotate(t * 1.8 + i);
          G.globalAlpha = Math.sin(pr * Math.PI) * .88 * kBo;
          G.fillStyle = i % 3 === 0 ? '#f7cf52' : '#f7a6c8';
          G.beginPath(); G.ellipse(0, 0, 3.4, 1.8, 0, 0, 7); G.fill();
          G.restore();
        }
      } else if (bo === 'suong') {
        // Sương Muối: sương lam nhẹ + tinh thể băng lấp lánh rơi
        const sg0 = G.createRadialGradient(cx, cy, minS * .1, cx, cy, minS * .65);
        sg0.addColorStop(0, 'rgba(220,246,255,0)'); sg0.addColorStop(1, 'rgba(130,196,245,' + (.28 * kBo) + ')');
        G.fillStyle = sg0; G.fillRect(x, y, w, h);
        for (let i = 0; i < 3 + b; i++) {
          const pr = (t * (.32 + (i % 3) * .1) + ph + i * .29) % 1;
          const px = x + w * (.15 + ((i * 37 + 7) % 70) / 100) + Math.cos(t * 2 + i) * 3;
          const py = y + h * (.08 + pr * .86);
          sao4(px, py, 3.2 + (b >= 3 ? 1.2 : 0), i % 2 ? '#ffffff' : '#a8e4ff', Math.sin(pr * Math.PI) * .9 * kBo, t + i);
        }
      } else if (bo === 'dong') {
        // Đồng Đen: tia mặt trời trống đồng xoay chậm sau món đồ + ánh rêu vàng
        G.save(); G.translate(cx, cy); G.rotate(t * .38 + ph);
        G.globalAlpha = .3 * kBo;
        for (let i = 0; i < 8; i++) {
          const a0 = i * Math.PI / 4;
          G.fillStyle = i % 2 ? '#e8b63a' : '#7cb094';
          G.beginPath(); G.moveTo(0, 0); G.lineTo(Math.cos(a0) * minS * .54, Math.sin(a0) * minS * .54); G.lineTo(Math.cos(a0 + .16) * minS * .54, Math.sin(a0 + .16) * minS * .54); G.closePath(); G.fill();
        }
        G.restore();
      }
      G.globalAlpha = 1;
    }
    const chu = b >= 4 ? 2.1 : b === 3 ? 2.6 : b === 2 ? 3.4 : 4.5;
    const p = ((t + ph * 1.1) % chu) / chu;
    if (p < .5) {
      const q = p / .5, sx = x - w * .55 + w * 2.1 * q, sw = w * (b >= 4 ? .32 : b === 3 ? .26 : .19);
      const sg = G.createLinearGradient(sx, y, sx + sw, y + h * .6);
      sg.addColorStop(0, 'rgba(255,255,255,0)');
      sg.addColorStop(.42, '#fffef4');
      sg.addColorStop(.64, b >= 3 ? (b >= 4 ? c2 : GOLD) : c1);
      sg.addColorStop(1, 'rgba(255,255,255,0)');
      G.globalAlpha *= (o.chu ? .62 : 1) * (b >= 4 ? .44 : b === 3 ? .35 : b === 2 ? .26 : .16);
      G.fillStyle = sg;
      G.beginPath(); G.moveTo(sx, y - 4); G.lineTo(sx + sw, y - 4); G.lineTo(sx + sw - w * .42, y + h + 4); G.lineTo(sx - w * .42, y + h + 4); G.closePath(); G.fill();
    }
    if (b >= 4) {
      const p2 = ((t + ph * 1.1 + chu * .52) % chu) / chu;
      if (p2 < .42) {
        const q = p2 / .42, sx = x - w * .45 + w * 1.9 * q, sw = w * .16;
        G.globalAlpha *= (o.chu ? .55 : 1) * .32; G.fillStyle = '#fff9d6';
        G.beginPath(); G.moveTo(sx, y - 4); G.lineTo(sx + sw, y - 4); G.lineTo(sx + sw - w * .38, y + h + 4); G.lineTo(sx - w * .38, y + h + 4); G.closePath(); G.fill();
      }
    }
    // hạt sáng bay lên bên trong khung (bậc 3–4 hoặc đồ rèn từ +6)
    const soH = b >= 4 ? 6 : b === 3 ? 4 : ren >= 6 ? 3 : 0;
    for (let i = 0; i < soH; i++) {
      const pr = ((t * (.48 + (i % 3) * .12) + ph + i * .31) % 1);
      const px = x + w * (.16 + ((i * 37 + 19) % 68) / 100) + Math.sin(t * 2.5 + i * 2) * 3;
      const py = y + h * (.9 - pr * .78), al = Math.sin(pr * Math.PI) * (o.chu ? .55 : .88);
      G.globalAlpha = al; G.fillStyle = i % 2 ? '#fff9d6' : (ren >= 6 && b < 3 ? GOLD : c2);
      G.beginPath(); G.arc(px, py, (b >= 4 ? 2.4 : 1.8) * (.5 + .5 * Math.sin(pr * Math.PI)), 0, 7); G.fill();
    }
    G.restore();
  };

  if (o.chu) veBong();
  // 2) nội dung bên trong (biểu tượng có nhịp thở / nhấp nhô mượt theo bậc & bộ đồ)
  if (veRuot) {
    const dy = em || o.chu ? 0 : Math.sin(t * (2.0 + b * .32) + ph) * (b >= 4 ? 2.6 : b === 3 ? 1.8 : b === 2 ? 1.1 : bo ? .7 : 0);
    const sc = em || o.chu ? 1 : 1 + (b >= 4 ? .042 : b === 3 ? .026 : b === 2 ? .014 : 0) * Math.sin(t * 2.3 + ph);
    veRuot(dy, sc);
  }
  if (!o.chu) veBong();

  // 3) chi tiết TRÀN VIỀN độc đáo tăng dần theo bậc (bậc 2: đinh góc, bậc 3: ngàm cong 4 góc + chóp ngọc, bậc 4: mây cuốn 4 góc + vương miện đỉnh + cánh hai bên)
  if (b >= 2) {
    G.save(); G.lineCap = 'round'; G.lineJoin = 'round';
    const sw = em ? 0 : Math.sin(t * 2.4 + ph);
    const cg = clamp(minS * (b >= 4 ? .19 : .15) * ex, 5, 16);
    if (b === 2) {
      // 4 đinh góc ánh kim ôm nhẹ mép
      for (const [gx, gy] of [[x + 2, y + 2], [x + w - 2, y + 2], [x + 2, y + h - 2], [x + w - 2, y + h - 2]]) {
        const rd = clamp(2.8 * ex, 2, 4.2);
        G.beginPath(); G.arc(gx, gy, rd, 0, 7); G.fillStyle = c1; G.fill(); G.lineWidth = 1.4; G.strokeStyle = INK; G.stroke();
        G.beginPath(); G.arc(gx - .5, gy - .5, rd * .42, 0, 7); G.fillStyle = '#fff9d6'; G.fill();
      }
    } else if (b === 3) {
      // 4 ngàm cong tràn mép + chóp thoi đỉnh
      for (const [gx, gy, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
        G.save(); G.translate(gx, gy); G.scale(sx, sy);
        G.beginPath(); G.moveTo(-cg * .22, cg * .92); G.quadraticCurveTo(-cg * .36, -cg * .22, cg * .2, -cg * .26); G.quadraticCurveTo(cg * .62, -cg * .3, cg * .95, -cg * .16); G.lineTo(cg * .78, cg * .16); G.quadraticCurveTo(cg * .18, cg * .08, cg * .14, cg * .76); G.closePath();
        G.fillStyle = c1; G.fill(); G.lineWidth = 1.6; G.strokeStyle = INK; G.stroke();
        G.beginPath(); G.arc(cg * .06, cg * .06, cg * .18, 0, 7); G.fillStyle = '#fff8dc'; G.fill();
        G.restore();
      }
      // chóp thoi tràn mép trên
      const cr = clamp(minS * .085 * ex, 3.2, 7.5);
      G.save(); G.translate(cx, y - cr * .32 + sw * .7);
      G.beginPath(); G.moveTo(0, -cr * 1.15); G.lineTo(cr * 1.1, 0); G.lineTo(0, cr * .85); G.lineTo(-cr * 1.1, 0); G.closePath();
      G.fillStyle = GOLD; G.fill(); G.lineWidth = 1.6; G.strokeStyle = INK; G.stroke();
      G.beginPath(); G.arc(0, -cr * .1, cr * .35, 0, 7); G.fillStyle = '#fffef4'; G.fill();
      G.restore();
    } else {
      // bậc 4: mây cuốn 4 góc tràn viền + vương miện hoa sen trên đỉnh + cánh chạm hai cạnh
      for (const [gx, gy, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
        G.save(); G.translate(gx, gy); G.scale(sx, sy);
        G.beginPath();
        G.moveTo(-cg * .34, cg * 1.05); G.quadraticCurveTo(-cg * .55, -cg * .3, cg * .24, -cg * .36);
        G.quadraticCurveTo(cg * .78, -cg * .44, cg * 1.18, -cg * .18); G.lineTo(cg * .92, cg * .18);
        G.quadraticCurveTo(cg * .26, cg * .06, cg * .18, cg * .9); G.closePath();
        G.fillStyle = sy < 0 ? c1 : GOLD; G.fill(); G.lineWidth = 1.8; G.strokeStyle = INK; G.stroke();
        G.beginPath(); G.arc(-cg * .1, -cg * .1, cg * .26, 0, 7); G.fillStyle = c2; G.fill(); G.lineWidth = 1.4; G.stroke();
        G.beginPath(); G.arc(cg * .06, cg * .06, cg * .16, 0, 7); G.fillStyle = '#fffef6'; G.fill();
        G.restore();
      }
      // vương miện hoa sen 3 cánh tràn mép trên
      const cr = clamp(minS * .11 * ex, 4.2, 11);
      G.save(); G.translate(cx, y - cr * .3 + sw * 1.1);
      G.beginPath(); G.moveTo(-cr * 1.85, cr * .52); G.quadraticCurveTo(-cr * 1.05, -cr * .52, 0, -cr * 1.12); G.quadraticCurveTo(cr * 1.05, -cr * .52, cr * 1.85, cr * .52); G.closePath();
      G.fillStyle = c1; G.fill(); G.lineWidth = 1.8; G.strokeStyle = INK; G.stroke();
      G.beginPath(); G.moveTo(-cr * .92, cr * .32); G.quadraticCurveTo(0, -cr * .72, cr * .92, cr * .32); G.closePath(); G.fillStyle = GOLD; G.fill();
      G.beginPath(); G.arc(0, -cr * .18, cr * .36, 0, 7); G.fillStyle = '#fffef4'; G.fill();
      G.restore();
      // cánh chạm nhỏ tràn hai bên cạnh (khi ô đủ rộng)
      if (minS >= 46 && (!o.gon || minS >= 58)) {
        const sr = clamp(minS * .095 * ex, 3.5, 9.5);
        for (const s of [-1, 1]) {
          G.save(); G.translate(s < 0 ? x : x + w, cy); G.scale(s, 1); G.rotate(sw * .08 * s);
          G.beginPath(); G.moveTo(sr * .2, sr * 1.1); G.bezierCurveTo(-sr * 1.4, sr * .6, -sr * 1.3, -sr * .9, -sr * .15, -sr * 1.1); G.quadraticCurveTo(-sr * .55, 0, sr * .2, sr * .2); G.closePath();
          G.fillStyle = c2; G.fill(); G.lineWidth = 1.6; G.strokeStyle = INK; G.stroke();
          G.beginPath(); G.arc(-sr * .75, -sr * .85, sr * .28, 0, 7); G.fillStyle = GOLD; G.fill(); G.stroke();
          G.restore();
        }
      }
    }

    // 4) sao 4 cánh lấp lánh tràn quanh viền theo bậc
    if (!em) {
      const soSao = b >= 4 ? (o.noi ? 6 : 5) : b === 3 ? (o.noi ? 4 : 3) : 2;
      const pts = [[0, .06], [1, .94], [1, .08], [0, .92], [.5, -.05], [.5, 1.05]];
      for (let i = 0; i < soSao; i++) {
        const nh = Math.max(0, Math.sin(t * (2.3 + (i % 3) * .55) + ph * 1.5 + i * 1.45));
        if (nh < .2) continue;
        const a = Math.pow((nh - .2) / .8, 1.3) * (b >= 3 ? .95 : .78);
        const [px0, py0] = pts[i % pts.length];
        const sx = x + px0 * w + (px0 === 0 ? -3 * ex : px0 === 1 ? 3 * ex : Math.sin(t + i) * 4);
        const sy = y + py0 * h + (py0 < .1 ? -3 * ex : py0 > .9 ? 3 * ex : 0);
        const rs = clamp(minS * (b >= 4 ? .09 : b === 3 ? .075 : .06) * ex, 3.2, 10) * (.55 + .45 * nh);
        sao4(sx, sy, rs, i % 3 === 0 ? '#fffef2' : i % 3 === 1 ? GOLD : c2, a, t * 1.1 + i);
      }
    }
    G.restore();
  }

  if (o.on) rr(x - 2.5, y - 2.5, w + 5, h + 5, r + 2, null, GOLD, 3.8);
}
// hiệu ứng động lặp riêng theo từng hình thái cho thẻ bài thú: hào quang đa sắc, viền chuyển sắc theo màu thú, ánh kim, lấp lánh tràn viền (nhánh 1 và nhánh 2 rực rỡ ngang nhau!)
function veHieuUngThe(x, y, w, h, u, bac, pha, t, sau) {
  const pf = petFxOf(u.id, u.evo), [c0, c1, c2, c3] = pf.c, r = w * .09, m = w * .055, wh = h * .76;
  if (!sau) {
    if (!bac) return;
    const cx = x + w / 2, cy = y + h * .46;
    G.save(); G.translate(cx, cy); G.rotate(t * (bac >= 2 ? .52 : .42) + pha);
    const rr0 = Math.max(w, h) * (bac >= 2 ? .66 : .61), n = bac >= 2 ? 12 : 10;
    for (let i = 0; i < n; i++) {
      const a0 = i * Math.PI * 2 / n, a1 = a0 + Math.PI / (n * 1.45);
      G.fillStyle = i % 2 ? c1 : c2; G.globalAlpha = bac >= 2 ? .22 : .18;
      G.beginPath(); G.moveTo(0, 0); G.lineTo(Math.cos(a0) * rr0, Math.sin(a0) * rr0); G.lineTo(Math.cos(a1) * rr0, Math.sin(a1) * rr0); G.closePath(); G.fill();
    }
    G.restore();
    return;
  }

  // 1) vòng hào quang quay nhẹ bên trong khung tranh theo màu riêng của hình thái
  if (bac) {
    G.save(); G.beginPath(); G.roundRect(x + m, y + m, w - m * 2, wh, r * .62); G.clip();
    const cx = x + w / 2, cy = y + m + wh * .48;
    G.translate(cx, cy); G.rotate(-t * (bac >= 2 ? .58 : .48) + pha);
    G.strokeStyle = c3; G.globalAlpha *= .42; G.lineWidth = Math.max(1.3, w * .018);
    G.setLineDash([w * .08, w * .06]);
    G.beginPath(); G.arc(0, 0, w * (bac >= 2 ? .44 : .41), 0, 7); G.stroke();
    G.setLineDash([]);
    G.restore();
  }

  // 2) viền đổi màu chuyển sắc theo bộ màu đặc trưng của hình thái
  if (bac) {
    const sh = (Math.sin(t * 1.8 + pha) + 1) * .5;
    const bg = G.createLinearGradient(x + w * sh * .3, y, x + w * (1 - sh * .3), y + h);
    bg.addColorStop(0, c3); bg.addColorStop(.35, c1); bg.addColorStop(.7, c2); bg.addColorStop(1, c0);
    G.save(); G.globalAlpha *= .78 + .2 * Math.sin(t * 2.5 + pha);
    rr(x + .5, y + .5, w - 1, h - 1, r, null, bg, bac >= 2 ? 3.2 : 2.8);
    G.restore();
  }

  // 3) ánh kim quét chéo pha màu riêng (không chỉ là dải trắng đơn điệu)
  {
    const chu = bac >= 2 ? 2.8 : bac === 1 ? 3.1 : 4.6;
    const p = ((t + pha * 1.3) % chu) / chu;
    if (p < .48) {
      const q = p / .48, sx = x - w * .55 + (w * 2.1) * q, bw = w * (bac ? .26 : .16);
      G.save(); G.beginPath(); G.roundRect(x + 1, y + 1, w - 2, h - 2, r); G.clip();
      const sg = G.createLinearGradient(sx, y, sx + bw, y + h * .55);
      const a0 = bac >= 2 ? .38 : bac === 1 ? .32 : .14;
      sg.addColorStop(0, 'rgba(255,255,255,0)');
      sg.addColorStop(.42, c3);
      sg.addColorStop(.62, c1);
      sg.addColorStop(1, 'rgba(255,255,255,0)');
      G.globalAlpha *= a0; G.fillStyle = sg;
      G.beginPath(); G.moveTo(sx, y - 4); G.lineTo(sx + bw, y - 4); G.lineTo(sx + bw - w * .45, y + h + 4); G.lineTo(sx - w * .45, y + h + 4); G.closePath(); G.fill();
      G.restore();
    }
  }

  // 4) sao 4 cánh lấp lánh pha màu riêng tràn ra quanh viền thẻ (nhánh 1 và nhánh 2 cùng mật độ)
  const soSao = bac >= 2 ? 6 : bac === 1 ? 5 : 2;
  for (let i = 0; i < soSao; i++) {
    const nh = Math.max(0, Math.sin(t * (2.3 + (i % 3) * .55) + pha * 1.7 + i * 1.45));
    if (nh < .18) continue;
    const a = Math.pow((nh - .18) / .82, 1.35) * (bac ? .95 : .55);
    const goc = (i * 1.24 + pha) % (Math.PI * 2);
    const sx = x + w / 2 + Math.cos(goc) * w * (.46 + (i % 2) * .13);
    const sy = y + h * .46 + Math.sin(goc) * h * (.44 + ((i + 1) % 2) * .12);
    const rs = w * (bac >= 2 ? .068 : bac === 1 ? .06 : .036) * (.55 + .45 * nh);
    const c = i % 3 === 0 ? c3 : i % 3 === 1 ? c1 : c2;
    sao4(sx, sy, rs, c, a, t * 1.2 + i);
  }
}
/* Thẻ thú. u: {id, lv, evo, boss}, o: hp, ghost, max, sh, fx, flip, name, glow, dark, flash, bare, tag, dong (bật hiệu ứng động lặp thẻ sưu tầm) */
function thuCard(x, y, w, h, u, o = {}) {
  const nb = !o.max, dong = !!(o.dong && nb && !o.bare && !u.boss), bac = nb && !o.bare && !u.boss ? bacThe(u.id, u.evo, u.lv) : 0;
  const c = thuBase(u.id, u.evo, w, h, { boss: u.boss, nb, bare: o.bare, lv: u.lv }), M = THE_M;
  const pha = phaThu(u.id, u.evo), t = !calm() ? now * .001 : 0;
  const bob = dong && !calm() ? Math.sin(t * (bac ? 2.0 : 1.5) + pha) * (bac >= 2 ? 2.0 : bac === 1 ? 1.7 : .8) : 0;
  const nghieng = dong && !calm() && bac ? Math.sin(t * 1.35 + pha * 1.4) * (bac >= 2 ? .02 : .016) : 0;
  const y0 = y + bob;
  const sp = SPECIES[u.id], pf = petFxOf(u.id, u.evo), T = o.bare ? null : tenThe(tenThu(u.id, u.evo), w, nb);
  const m = w * .055, foot = !T ? m : nb ? Math.max(h * .175, T.ls.length * T.lh + 5) : h * .3, wy = m, wh = h - m - foot;

  G.save();
  if (nghieng) { G.translate(x + w / 2, y0 + h / 2); G.rotate(nghieng); G.translate(-(x + w / 2), -(y0 + h / 2)); }
  if (dong && !calm() && bac) veHieuUngThe(x, y0, w, h, u, bac, pha, t, 0);
  if (o.glow) { glowBox(x, y0, w, h, o.glow, o.ga == null ? 1 : o.ga); rr(x - 3, y0 - 3, w + 6, h + 6, w * .1, null, o.glow, 4); }
  else if (o.trongDoi) { rr(x - 2.5, y0 - 2.5, w + 5, h + 5, w * .1, null, GOLD, 3.5); }
  G.drawImage(c, x - M, y0 - M, w + M * 2, h + M * 2);

  // con thú sống động bên trong thẻ (phóng to tràn mép trên khi tiến hoá, cắt gọn mép đáy để không đè lên ruy-băng tên)
  {
    const q = RS(), px = o.px || w * 1.12 * q, net = w > 170;
    const phong = bac === 2 ? 1.16 : bac === 1 ? 1.13 : 1.02;
    const s = Math.min(w * phong, wh * (bac ? 1.24 : 1.2)), ax = x + (w - s) / 2, ay = y0 + wy + wh - s * (bac ? .952 : .945);
    G.save();
    G.beginPath(); G.rect(x - M - 24, y0 - M - 24, w + (M + 24) * 2, wy + wh + M + 26); G.clip();
    const d2 = o.dang === 2, cxA = ax + s / 2, cyA = ay + s * .54;
    if (d2) {
      // biến đổi ngoại hình 2D rõ ràng cho 3 loài đổi dạng (Thúng Úp lật ngược, Nghé Cày cúi húc rực lửa, Mặt Dữ ánh đêm dữ dằn)
      if (u.id === 'thung') {
        G.translate(cxA, cyA); G.scale(1, -1); G.translate(-cxA, -cyA);
      } else if (u.id === 'ngheo') {
        G.translate(cxA, cyA); G.rotate(o.flip ? -.14 : .14); G.scale(1.07, 1.04); G.translate(-cxA, -cyA);
      } else if (u.id === 'matna') {
        G.save();
        const grd = G.createRadialGradient(cxA, cyA, s * .1, cxA, cyA, s * .56);
        grd.addColorStop(0, 'rgba(180,58,255,.55)'); grd.addColorStop(.65, 'rgba(42,16,74,.42)'); grd.addColorStop(1, 'rgba(42,16,74,0)');
        G.fillStyle = grd; G.beginPath(); G.arc(cxA, cyA, s * .56, 0, 7); G.fill();
        G.restore();
      }
    }
    drawArt(G, u.id, u.evo, ax, ay, s, { flip: o.flip, px, net, rim: d2 ? (u.id === 'thung' ? '#48d4ff' : u.id === 'ngheo' ? '#ff6a24' : '#d268ff') : (bac ? pf.c[3] : null), bac, seed: pha * .35, anim: 1, noFx: o.bare && w < 44 });
    if (d2 && u.id === 'matna') {
      // vẽ đè đôi mắt rực lửa + mày xếch + nanh dữ cho bản 2D Mặt Dữ
      G.save(); G.translate(cxA, cyA - s * .02);
      const ey = -s * .03, ex = s * .11, er = s * .055;
      G.fillStyle = 'rgba(34,12,56,.42)'; G.beginPath(); G.arc(0, 0, s * .28, 0, 7); G.fill();
      G.fillStyle = '#ffe04a'; G.beginPath(); G.arc(-ex, ey, er, 0, 7); G.fill();
      G.fillStyle = '#d478ff'; G.beginPath(); G.arc(ex, ey, er, 0, 7); G.fill();
      G.strokeStyle = '#ffd43b'; G.lineWidth = Math.max(2, s * .032); G.lineCap = 'round';
      G.beginPath(); G.moveTo(-ex * 1.6, ey - er * 1.6); G.lineTo(-ex * .35, ey - er * .45); G.moveTo(ex * 1.6, ey - er * 1.6); G.lineTo(ex * .35, ey - er * .45); G.stroke();
      G.fillStyle = '#ffffff';
      G.beginPath(); G.moveTo(-ex * .75, s * .09); G.lineTo(-ex * .42, s * .19); G.lineTo(-ex * .18, s * .09); G.moveTo(ex * .75, s * .09); G.lineTo(ex * .42, s * .19); G.lineTo(ex * .18, s * .09); G.fill();
      G.restore();
    } else if (d2 && u.id === 'thung') {
      // viền khiên nước quanh mai úp
      G.save(); G.strokeStyle = 'rgba(110,235,255,.78)'; G.lineWidth = Math.max(2, s * .035);
      G.beginPath(); G.arc(cxA, cyA, s * .38, Math.PI, Math.PI * 2); G.stroke(); G.restore();
    } else if (d2 && u.id === 'ngheo') {
      // luồng hăng đất rực quanh đầu sừng
      G.save(); G.strokeStyle = 'rgba(255,120,40,.8)'; G.lineWidth = Math.max(2, s * .03);
      G.beginPath(); G.arc(cxA, cyA, s * .42, -.6, .9); G.stroke(); G.restore();
    }
    G.restore();
  }

  // chi tiết trang trí TRÀN VIỀN xung quanh thẻ (đồng đẳng cấp giữa nhánh 1 & nhánh 2)
  if (nb && !o.bare && !u.boss) { G.save(); G.translate(x, y0); veTranVien(G, u.id, u.evo, w, h, bac, t); G.restore(); }
  if (dong && !calm()) veHieuUngThe(x, y0, w, h, u, bac, pha, t, 1);
  const is = w * .23; if (o.el !== 0) { ico(G, sp.el, x + w - is * .92, y0 - is * .16, is); if (sp.el2) ico(G, sp.el2, x + w - is * .84, y0 + is * .74, is * .78); }
  G.restore();

  // nhãn cấp, vai trò và sưu tập vẽ không xoay để chữ luôn sắc nét và đo khung chuẩn
  if (u.lv) nhanCap(x - 4, Math.max(1, y0 - 5), u.lv, coNhan(w) + 1, { c: u.boss ? RED : INK, v: u.boss || bac ? GOLD : null, goi: 0 });
  const lcVal = !o.max && o.lc !== 0 && w >= 58 ? (o.lc != null ? o.lc : (!o.bare && u.lv && typeof lucChien === 'function' ? (S && S.own && S.own[u.id] && S.own[u.id].lv === u.lv && S.own[u.id].evo === (+u.evo || 0) ? lucChienThu(S, u.id) : lucChien(u)) : 0)) : 0;
  const lcSz = chuMin(12), lcTxt = lcVal ? '{luc}' + lcVal : '', lcPw = lcVal ? Math.min(w - m * 2 - 2, bhW(lcTxt, lcSz) + 8) : 0, lcPh = lcSz + 5;
  if (!o.max && o.vt !== 0 && w >= 54) {
    const vt = vaiTroOf(u.id, u.evo), vz = clamp(w * .23, 18, 24), vx = x + m + 2, chong = lcVal && x + w - m - 2 - lcPw < vx + vz + 4, vy = y0 + wy + wh - vz - 2 - (chong ? lcPh + 3 : 0);
    rr(vx - 1, vy - 1, vz + 2, vz + 2, vz * .38, 'rgba(18,30,36,.86)', VAI_TRO[vt].c, 1.8);
    ico(G, vtBT(vt), vx + 1, vy + 1, vz - 2);
    if (!lcVal && nb && !o.bare && !u.boss && o.suu !== 0 && w >= 78) {
      const su = suuCua(u.id), sz = chuMin(12), s1 = su.k === 'cong' ? '{cong}+1' : su.k === 'thu' ? '{giap}+1' : su.bh;
      const room = w - m * 2 - vz - 6, txt = bhW(su.bh, sz) + 10 <= room ? su.bh : s1, pw = bhW(txt, sz) + 8, ph = sz + 5;
      if (pw <= room + 2) {
        const sx = x + w - m - 2 - pw, sy = y0 + wy + wh - ph - 2;
        rr(sx, sy, pw, ph, ph / 2, 'rgba(18,38,44,.88)', '#8fd886', 1.5);
        bh(txt, sx + pw / 2, sy + ph / 2, sz, '#e7fad4', { al: 'center', goi: 0 });
      }
    }
  }
  if (lcVal) {
    const sx = x + w - m - 2 - lcPw, sy = y0 + wy + wh - lcPh - 2;
    rr(sx, sy, lcPw, lcPh, lcPh / 2, 'rgba(18,38,44,.9)', '#e5b94c', 1.6);
    bh(lcTxt, sx + lcPw / 2, sy + lcPh / 2, lcSz, '#ffe9a3', { al: 'center', max: lcPw - 4, goi: 0 });
  }
  if (o.max) {
    const bh = w * .125, bx = x + w * .05, by = y + h - bh - w * .1, bw = w * .9, p = o.hp / o.max; bar(bx, by, bw, bh, p, p > .5 ? '#57a84c' : p > .22 ? '#eda42a' : '#dc4530', '#4b3a3c', (o.ghost || o.hp) / o.max);
    if (o.sh > 0.5) { const sw = Math.min(1, o.sh / o.max) * (bw - 4); rr(bx + 2, by + 2, Math.max(4, sw), bh - 4, 4, 'rgba(160,220,240,.92)', '#2c6a86', 1.5); }
    tx(Math.ceil(o.hp) + (o.sh > .5 ? ' +' + Math.ceil(o.sh) : ''), x + w / 2, by + bh / 2, Math.max(bh * .84, Math.min(chuMin(12), bh * .95)), '#fff', { al: 'center', out: INK, ow: 3.5, max: bw - 6 });
    if (o.no != null) { const ny = by + bh + 1.5, nh = w * .062, pn = clamp(o.no / (o.noMax || 100), 0, 1); rr(bx, ny, bw, nh, nh / 2, INK); if (pn > 0) rr(bx + 1.5, ny + 1.5, Math.max(nh - 3, (bw - 3) * pn), nh - 3, nh / 2, pn >= 1 ? '#ffd84a' : '#e07b2f'); }
  }
  if (o.fx) { const ks = Object.keys(o.fx).filter(k => FX[k]), z = w * .19; ks.slice(0, 3).forEach((k, i) => { const fx = x + 3 + i * (z + 1), fy = y + h * .7 - z - 6; rr(fx, fy, z, z, z * .3, FX[k].xau ? '#7e2b33' : '#2d6b4f', '#fff', 1.8); ico(G, FXI[k], fx + z * .09, fy + z * .09, z * .82); }); const so = Math.max(chuMin(12), z * .5); if (ks.length > 3) { const fx = x + 3 + 3 * (z + 1), fy = y + h * .7 - z - 6; rr(fx, fy, z, z, z * .3, INK, '#fff', 1.8); tx('+' + (ks.length - 3), fx + z / 2, fy + z / 2, Math.max(chuMin(12), z * .52), '#fff', { al: 'center' }); } ks.slice(0, 3).forEach((k, i) => { if (o.fx[k] > 0 && o.fx[k] < 9) tx(o.fx[k], x + 3 + i * (z + 1) + z - so * .28, y + h * .7 - 6 - so * .2, so, '#fff', { al: 'center', out: INK, ow: 3 }); }); }
  if (o.max && (o.dang === 2 || o.bay || o.dau)) {
    const nho = chuMin(12), rW = w * .056;
    let ly = y0 + (u.lv ? 24 : m + 2);
    if (o.dang === 2) {
      const dTen = u.id === 'matna' ? 'Mặt Dữ' : u.id === 'thung' ? 'Úp' : u.id === 'ngheo' ? 'Cày' : 'D2';
      const dMau = u.id === 'thung' ? '#249ad8' : u.id === 'ngheo' ? '#e85a24' : '#9c36e8';
      rr(x + m, y0 + wy, w - m * 2, wh, rW, null, dMau, 3);
      const dw = tw_(dTen, nho) + 12, dh = nho + 6;
      rr(x + m + 2, ly, dw, dh, dh / 2, u.id === 'thung' ? '#174868' : u.id === 'ngheo' ? '#6e2412' : '#4a1868', '#ffd84a', 1.8);
      tx(dTen, x + m + 2 + dw / 2, ly + dh / 2, nho, '#ffe9a3', { al: 'center' });
      ly += dh + 3;
    }
    const dauE = o.dau ? Object.entries(o.dau).find(([, n]) => n > 0) : null;
    if (dauE) {
      const st = '{sao}' + dauE[1], dw = bhW(st, nho) + 10, dh = nho + 6;
      rr(x + m + 2, ly, dw, dh, dh / 2, '#3b2710', dauE[1] >= 5 ? '#ffe58a' : GOLD, 1.8);
      bh(st, x + m + 2 + dw / 2, ly + dh / 2, nho, '#ffe9a3', { al: 'center', goi: 0 });
    }
    if (o.bay) {
      G.save(); G.setLineDash([5, 4]); rr(x + m + 2, y0 + wy + 2, w - m * 2 - 4, wh - 4, rW * .88, null, u.side ? '#ff8b78' : '#ffd84a', 2.2); G.restore();
      const bTxt = u.side ? 'Bẫy?' : 'Bẫy:' + ({ bi_danh: 'Đánh', dich_hoi: 'Hồi', dich_cuoi: 'Cuối' }[o.bay.khi] || '1');
      const bw = Math.min(w - m * 2 - 4, tw_(bTxt, nho) + 10), bh1 = nho + 6, bx1 = x + w - m - 2 - bw, by1 = y0 + wy + w * .23;
      rr(bx1, by1, bw, bh1, bh1 / 2, u.side ? '#6b2330' : '#4e2668', u.side ? '#ff9a6b' : '#ffd84a', 1.8);
      tx(bTxt, bx1 + bw / 2, by1 + bh1 / 2, nho, '#ffe9a3', { al: 'center', max: bw - 6 });
    }
  }
  if (o.dark) { rr(x - 2, y - 2, w + 4, h + 4, w * .1, `rgba(16,24,30,${o.dark})`); }
  if (o.flash) { G.globalAlpha = o.flash; rr(x, y, w, h, w * .085, '#fff'); G.globalAlpha = 1; }
}
// thẻ úp: hoa văn lá
function backCard(x, y, w, h, c = DEEP) { rr(x + 2, y + 4, w, h, w * .1, 'rgba(12,20,24,.35)'); rr(x, y, w, h, w * .1, PAPER, INK, 3); rr(x + w * .07, y + w * .07, w * .86, h - w * .14, w * .06, c, INK, 2); ico(G, 'la', x + w * .22, y + h / 2 - w * .28, w * .56); }

// ô vuông có tranh của một kỹ năng
function oKN(x, y, z, k, el, o = {}) {
  const d = KN[k], E = d.n ? { c: '#7b6a5c', l: '#ddcfb4' } : EL[el];
  const r = z * .2, ultOn = !!(d && d.ult && !o.toi && o.ultFx !== 0 && (o.ultFx === 1 || z >= 34));
  if (ultOn) {
    const padX = Math.min(8, Math.max(4.5, z * .13)), padTop = Math.min(13, Math.max(6.5, z * .2)), padBot = Math.min(7, Math.max(4, z * .11));
    veHaoQuangUlt(x, y, z, z, r, !!o.sel, padX, padTop, padBot, { gon: z < 44 });
    rr(x, y, z, z, r, E.l, GOLD, 3.2);
    G.save(); G.beginPath(); G.roundRect(x + 2, y + 2, z - 4, z - 4, Math.max(2, z * .16)); G.clip();
    veNenUlt(x, y, z, z, k, el, { iz: z * .86 });
    G.restore();
    veVienUlt(x, y, z, z, z, r, { padX, padTop, gon: z < 44, noCrest: z < 40 });
    return;
  }
  rr(x, y, z, z, r, o.toi ? '#5b6a6d' : E.l, d.ult ? GOLD : INK, d.ult ? 3.5 : 2.5);
  G.save(); G.beginPath(); G.roundRect(x + 2, y + 2, z - 4, z - 4, z * .16); G.clip(); G.fillStyle = E.c; G.globalAlpha = .3; for (let i = -1; i < 5; i++) { G.beginPath(); G.moveTo(x + i * z * .34, y); G.lineTo(x + i * z * .34 + z * .17, y); G.lineTo(x + i * z * .34 - z * .4 + z * .17, y + z); G.lineTo(x + i * z * .34 - z * .4, y + z); G.fill(); } G.globalAlpha = o.toi ? .45 : 1; ico(G, k, x + z * .06, y + z * .06, z * .88); G.restore();
}
// loại kỹ năng chính: mảng [nhãn, màu nền, màu chữ], tối đa 3 nhãn ngắn rõ
function loaiKN(k, dang = 1) {
  const d = (typeof knEff === 'function' && dang === 2) ? knEff(k, 2) : KN[k]; if (!d) return [];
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
  if (d.bay) L.push(['Gài bẫy', '#6a3d9a', '#fff']);
  if (d.dang) L.push(['Đổi dáng', '#36688a', '#fff']);
  return L.slice(0, 3);
}
// lấy toạ độ một điểm chạy dọc chu vi khung bo góc (x, y, w, h, r) theo tỉ lệ u trong [0, 1)
function diemVienRR(x, y, w, h, r, u) {
  r = Math.min(r, w / 2, h / 2);
  const sw = Math.max(0, w - 2 * r), sh = Math.max(0, h - 2 * r), arc = Math.PI * r / 2, P = 2 * (sw + sh) + 4 * arc;
  let d = ((u % 1) + 1) % 1 * P;
  if (d < sw) return [x + r + d, y]; d -= sw;
  if (d < arc) { const a = -Math.PI / 2 + d / r; return [x + w - r + Math.cos(a) * r, y + r + Math.sin(a) * r]; } d -= arc;
  if (d < sh) return [x + w, y + r + d]; d -= sh;
  if (d < arc) { const a = d / r; return [x + w - r + Math.cos(a) * r, y + h - r + Math.sin(a) * r]; } d -= arc;
  if (d < sw) return [x + w - r - d, y + h]; d -= sw;
  if (d < arc) { const a = Math.PI / 2 + d / r; return [x + r + Math.cos(a) * r, y + h - r + Math.sin(a) * r]; } d -= arc;
  if (d < sh) return [x, y + h - r - d]; d -= sh;
  const a = Math.PI + Math.min(d, arc) / r; return [x + r + Math.cos(a) * r, y + r + Math.sin(a) * r];
}
// vẽ ngôi sao 4 cánh hoặc 8 cánh tia sắc lấp lánh (lõi trắng + ánh vàng rực)
function saoRuc(px, py, r, a, ang = 0, g = G, k8 = 0) {
  if (a <= .04 || r <= .8) return;
  g.save(); g.translate(px, py); g.rotate(ang); g.globalAlpha *= a;
  // quầng tròn vàng dịu ở tâm sao
  const rg = g.createRadialGradient(0, 0, 0, 0, 0, r * (k8 ? 1.12 : .94));
  rg.addColorStop(0, 'rgba(255,255,240,.98)');
  rg.addColorStop(.4, 'rgba(255,214,64,.62)');
  rg.addColorStop(.75, 'rgba(255,146,24,.22)');
  rg.addColorStop(1, 'rgba(255,180,20,0)');
  g.fillStyle = rg; g.beginPath(); g.arc(0, 0, r * (k8 ? 1.12 : .94), 0, 7); g.fill();
  const ve4 = (R, w0, col, rot0 = 0) => {
    g.save(); if (rot0) g.rotate(rot0);
    g.fillStyle = col; g.beginPath();
    for (let i = 0; i < 8; i++) { const d = i % 2 ? R * w0 : R, g0 = i * Math.PI / 4; if (i) g.lineTo(Math.cos(g0) * d, Math.sin(g0) * d); else g.moveTo(Math.cos(g0) * d, Math.sin(g0) * d); }
    g.closePath(); g.fill();
    g.restore();
  };
  if (k8) ve4(r * .88, .15, '#ff9c1e', Math.PI / 4);
  ve4(r * (k8 ? 1.32 : 1.18), .16, '#ffd238');
  ve4(r * (k8 ? .92 : .84), .13, '#ffffff');
  g.restore();
}
// nhịp chớp sáng rực của chiêu cuối (0..1)
const ultBlink = t => Math.pow(Math.max(0, Math.sin(t * 5.2)), 6) * .9 + Math.pow(Math.max(0, Math.sin(t * 2.6 + 1.4)), 8) * .5;
// quầng hào quang vàng rực tỏa phía sau ô chiêu cuối khi đủ nộ hoặc xem trước kỹ năng
function veHaoQuangUlt(x, y, w, h, r, sel, padX = 8.5, padTop = 18, padBot = 10, o = {}) {
  const em = calm(), t = em ? .6 : now * .001;
  const pul = em ? .88 : .54 + .46 * Math.sin(t * 5.0), bl = em ? .15 : ultBlink(t);
  const boost = (sel ? 1.18 : 1) * (1 + bl * .22);
  const cx = x + w / 2, cy = y + h / 2 - (padTop - padBot) * .26;
  const rx = w / 2 + padX, ry = h / 2 + (padTop + padBot) * .5;
  G.save();
  // 1) quầng hào quang bầu dục vàng cam -> trắng rực, tan mượt về alpha 0 đúng trong biên padX/padTop/padBot
  G.save();
  G.globalCompositeOperation = 'lighter';
  G.translate(cx, cy); G.scale(1, ry / rx);
  const rg = G.createRadialGradient(0, 0, Math.min(w, h) * .18, 0, 0, rx);
  rg.addColorStop(0, `rgba(255,254,225,${Math.min(1, .92 * boost)})`);
  rg.addColorStop(.46, `rgba(255,212,56,${Math.min(1, (.62 + .28 * pul) * boost)})`);
  rg.addColorStop(.72, `rgba(255,134,18,${Math.min(1, (.36 + .24 * pul) * boost)})`);
  rg.addColorStop(.88, `rgba(235,68,24,${Math.min(.42, (.18 + .14 * pul) * boost)})`);
  rg.addColorStop(1, 'rgba(255,120,10,0)');
  G.fillStyle = rg; G.beginPath(); G.arc(0, 0, rx, 0, 7); G.fill();
  G.restore();
  // 2) vòng sóng sáng lan nhẹ quanh ô chiêu cuối
  if (!em && !o.gon) {
    const wp = (t * .72) % 1, wa = (1 - wp) * (1 - wp) * .52;
    const ex = Math.min(padX - .8, 1.5 + wp * (padX - 1.2)), et = Math.min(padTop - 1.2, 2 + wp * (padTop - 2)), eb = Math.min(padBot - 1, 1.5 + wp * (padBot - 1.2));
    G.save(); G.globalCompositeOperation = 'lighter';
    rr(x - ex, y - et, w + ex * 2, h + et + eb, r + ex, null, `rgba(255,232,102,${wa})`, 1.4 + (1 - wp) * 1.8);
    G.restore();
  }
  // 3) ba lớp hào quang ôm dáng bo góc bừng sáng
  const p3 = Math.min(padX - .6, 5.0 + pul * 2.4), p2 = Math.min(padX - 1.4, 3.1 + pul * 1.5), p1 = Math.min(padX - 2.2, 1.5 + pul * .9);
  rr(x - p3, y - Math.min(padTop - 1, p3 + 2.6), w + p3 * 2, h + Math.min(padTop - 1, p3 + 2.6) + Math.min(padBot - 1, p3), r + p3, `rgba(255,152,22,${Math.min(.72, (.28 + .2 * pul) * boost)})`);
  rr(x - p2, y - Math.min(padTop - 1.4, p2 + 1.3), w + p2 * 2, h + Math.min(padTop - 1.4, p2 + 1.3) + Math.min(padBot - 1.4, p2), r + p2, `rgba(255,222,74,${Math.min(.88, (.46 + .26 * pul) * boost)})`);
  rr(x - p1, y - p1, w + p1 * 2, h + p1 * 2, r + p1, `rgba(255,254,224,${Math.min(.98, (.68 + .3 * pul) * boost)})`);
  // 4) 20 tia hào quang sắc nét phóng ra quanh viền (nhịp chớp sáng lấp lánh xen kẽ vàng trắng - hổ phách)
  const nRay = o.gon ? 12 : 20, rot = em ? .18 : t * .56, cy0 = y + h / 2;
  G.save();
  G.globalCompositeOperation = 'lighter';
  for (let j = 0; j < nRay; j++) {
    const u = (j / nRay + rot / 6.283) % 1;
    const [bx, by] = diemVienRR(x, y, w, h, r, u);
    const ang = Math.atan2(by - cy0, bx - cx), ca = Math.cos(ang), sa = Math.sin(ang);
    const nh = em ? .88 : .42 + .58 * Math.sin(t * 6.0 + j * 1.75) + bl * .25;
    const up = sa < -.25 ? (-sa) : 0;
    const len = (j % 2 ? 7.6 + up * Math.max(0, padTop - 7.5) : 5.2 + up * Math.max(0, padTop - 9.5)) * (.72 + .28 * Math.min(1.2, nh));
    const tx1 = clamp(bx + ca * len, x - padX + .6, x + w + padX - .6);
    const ty1 = clamp(by + sa * len, y - padTop + .8, y + h + padBot - .8);
    const hw = j % 2 ? 2.6 : 1.7, px = -sa * hw, py = ca * hw;
    const lg = G.createLinearGradient(bx, by, tx1, ty1);
    const al0 = Math.min(1, (j % 2 ? .76 + .24 * nh : .6 + .32 * nh) * boost);
    lg.addColorStop(0, j % 2 ? `rgba(255,255,234,${al0})` : `rgba(255,214,68,${al0})`);
    lg.addColorStop(.55, j % 2 ? `rgba(255,220,96,${al0 * .48})` : `rgba(255,134,24,${al0 * .35})`);
    lg.addColorStop(1, 'rgba(255,160,20,0)');
    G.beginPath(); G.moveTo(bx + px, by + py); G.lineTo(tx1, ty1); G.lineTo(bx - px, by - py); G.closePath();
    G.fillStyle = lg; G.fill();
  }
  G.restore();
  if (sel) rr(x - 3.6, y - 3.6, w + 7.2, h + 7.2, r + 3.2, null, '#fffbe0', 3.8);
  G.restore();
}
// vẽ phần lõi rực rỡ bên trong ô chiêu cuối (dùng chung cho trận đấu & preview kỹ năng)
function veNenUlt(x, y, w, ih, k, el, o = {}) {
  const E = (KN[k] && KN[k].n) ? { c: '#7b6a5c', l: '#ddcfb4' } : (EL[el] || { c: '#c98412', l: '#f5e2ad' });
  const cx = x + w / 2, cy = y + ih / 2, em = calm(), t = em ? .6 : now * .001;
  const bl = em ? .1 : ultBlink(t);
  // nền vàng hổ phách đậm dần ra sắc hệ ở mép để tia hào quang trắng-vàng nổi bật rực rỡ mà vẫn nhận rõ hệ
  const bg = G.createRadialGradient(cx, cy, Math.min(w, ih) * .05, cx, cy, Math.hypot(w, ih) * .68);
  bg.addColorStop(0, '#fffef0');
  bg.addColorStop(.34, '#ffda4c');
  bg.addColorStop(.72, '#e67e16');
  bg.addColorStop(1, E.c);
  G.fillStyle = bg; G.fillRect(x, y, w, ih + 2);
  // sọc chéo ánh sắc hệ dịu ở góc
  G.fillStyle = E.c; G.globalAlpha = .16;
  for (let j = -1; j < 6; j++) { G.beginPath(); G.moveTo(x + j * w * .28, y); G.lineTo(x + j * w * .28 + w * .14, y); G.lineTo(x + j * w * .28 - w * .34 + w * .14, y + ih); G.lineTo(x + j * w * .28 - w * .34, y + ih); G.fill(); }
  // hai tầng tia hào quang tương phản cao xoay ngược chiều nhau
  const rrRay = Math.hypot(w, ih) * .78, a1 = em ? .22 : t * 1.05, a2 = em ? -.15 : -t * .62;
  G.save(); G.translate(cx, cy);
  G.globalAlpha = 1;
  for (let j = 0; j < 12; j++) {
    const g0 = a1 + j * Math.PI / 6, dw = j % 2 ? .13 : .08;
    G.beginPath(); G.moveTo(0, 0); G.arc(0, 0, rrRay, g0 - dw, g0 + dw); G.closePath();
    G.fillStyle = j % 2 ? 'rgba(255,255,236,.78)' : 'rgba(255,222,94,.42)'; G.fill();
  }
  G.globalCompositeOperation = 'lighter';
  for (let j = 0; j < 8; j++) {
    const g0 = a2 + j * Math.PI / 4, dw = .062;
    G.beginPath(); G.moveTo(0, 0); G.arc(0, 0, rrRay, g0 - dw, g0 + dw); G.closePath();
    G.fillStyle = j % 2 ? 'rgba(255,252,216,.42)' : 'rgba(255,190,64,.26)'; G.fill();
  }
  // hai vòng sóng hào quang lan tròn từ tâm
  if (!em) {
    for (let q = 0; q < 2; q++) {
      const rp = (t * .88 + q * .5) % 1, al = (1 - rp) * (1 - rp) * .74;
      G.beginPath(); G.arc(0, 0, Math.min(w, ih) * .1 + rp * Math.max(w, ih) * .62, 0, 7);
      G.lineWidth = 2.6 * (1 - rp) + .7; G.strokeStyle = `rgba(255,254,220,${al})`; G.stroke();
    }
  }
  // lõi sáng êm sau biểu tượng giúp nét chiêu nổi bật tuyệt đối
  const core = G.createRadialGradient(0, 0, 2, 0, 0, Math.min(w, ih) * .56);
  core.addColorStop(0, 'rgba(255,255,244,.9)'); core.addColorStop(.52, 'rgba(255,236,132,.38)'); core.addColorStop(1, 'rgba(255,210,70,0)');
  G.fillStyle = core; G.beginPath(); G.arc(0, 0, Math.min(w, ih) * .56, 0, 7); G.fill();
  G.restore();
  G.globalAlpha = 1;
  // biểu tượng chiêu đập nhịp nhẹ đầy sức sống
  const iz = o.iz || Math.min(w - 10, ih - 2), sc = em ? 1 : 1 + .042 * Math.sin(t * 5.0) + bl * .025;
  G.save(); G.translate(cx, cy + (o.iyOff || 0)); G.scale(sc, sc);
  ico(G, k, -iz / 2, -iz / 2 + (o.icDy || 0), iz);
  G.restore();
  // nhịp blink chớp sáng lăng kính rực rỡ lướt qua mặt ô chiêu
  if (!em && bl > .08) {
    G.save(); G.globalCompositeOperation = 'lighter';
    G.fillStyle = `rgba(255,252,218,${Math.min(.42, bl * .34)})`;
    G.fillRect(x, y, w, ih + 2);
    G.restore();
  }
  // ba vệt sáng lướt chéo óng ánh trên mặt ô chiêu
  if (em) {
    G.fillStyle = 'rgba(255,253,225,.28)';
    G.beginPath(); G.moveTo(x + w * .08, y); G.lineTo(x + w * .34, y); G.lineTo(x + w * .06, y + ih); G.lineTo(x - w * .18, y + ih); G.closePath(); G.fill();
  } else {
    const sp = (t * .72) % 1;
    if (sp < .62) {
      const sx = x - w * .6 + (sp / .62) * (w * 2.25), bw1 = w * .2, bw2 = w * .075, bw3 = w * .04;
      G.save(); G.globalCompositeOperation = 'lighter';
      G.fillStyle = 'rgba(255,255,238,.66)';
      G.beginPath(); G.moveTo(sx, y); G.lineTo(sx + bw1, y); G.lineTo(sx + bw1 - ih * .48, y + ih); G.lineTo(sx - ih * .48, y + ih); G.closePath(); G.fill();
      G.fillStyle = 'rgba(255,232,120,.5)';
      G.beginPath(); G.moveTo(sx + bw1 + 3.5, y); G.lineTo(sx + bw1 + 3.5 + bw2, y); G.lineTo(sx + bw1 + 3.5 + bw2 - ih * .48, y + ih); G.lineTo(sx + bw1 + 3.5 - ih * .48, y + ih); G.closePath(); G.fill();
      G.fillStyle = 'rgba(255,255,255,.72)';
      G.beginPath(); G.moveTo(sx - bw3 - 3, y); G.lineTo(sx - 3, y); G.lineTo(sx - 3 - ih * .48, y + ih); G.lineTo(sx - bw3 - 3 - ih * .48, y + ih); G.closePath(); G.fill();
      G.restore();
    }
  }
}
// vẽ họa tiết góc vân mây dân gian nhỏ cho khung chiêu cuối
function veHoaTietGocUlt(gx, gy, sx, sy, s, col1, col2) {
  G.save(); G.translate(gx, gy); G.scale(sx * s, sy * s);
  G.lineCap = 'round'; G.lineJoin = 'round';
  // cánh góc vàng đồng viền nâu đậm
  G.beginPath();
  G.moveTo(-2.5, 11.5);
  G.quadraticCurveTo(-3.8, -2.5, 1.5, -2.8);
  G.quadraticCurveTo(5.8, -3.5, 11.8, -1.6);
  G.lineTo(9.4, 1.8);
  G.quadraticCurveTo(2.4, .8, 1.6, 9.2);
  G.closePath();
  G.fillStyle = col1; G.fill(); G.lineWidth = 1.6; G.strokeStyle = '#6e2404'; G.stroke();
  // đường cuộn vân mây sáng bên trong góc
  G.beginPath(); G.moveTo(1.2, 6.2); G.quadraticCurveTo(1.0, 1.0, 6.4, 1.0);
  G.strokeStyle = '#fff8c6'; G.lineWidth = 1.3; G.stroke();
  // viên ngọc góc đỏ son / vàng trắng
  G.beginPath(); G.arc(.6, .6, 2.3, 0, 7); G.fillStyle = col2; G.fill(); G.lineWidth = 1.1; G.strokeStyle = '#6e2404'; G.stroke();
  G.beginPath(); G.arc(.1, .1, .8, 0, 7); G.fillStyle = '#fffef0'; G.fill();
  G.restore();
}
// vẽ viên ngọc hình thoi phát sáng trên cạnh viền
function veNgocCanh(px, py, s, col, bl) {
  G.save(); G.translate(px, py); G.scale(s, s);
  G.beginPath(); G.moveTo(0, -3.8); G.lineTo(3.2, 0); G.lineTo(0, 3.8); G.lineTo(-3.2, 0); G.closePath();
  G.fillStyle = col; G.fill(); G.lineWidth = 1.2; G.strokeStyle = '#6e2404'; G.stroke();
  G.beginPath(); G.moveTo(0, -1.8); G.lineTo(1.4, 0); G.lineTo(0, 1.8); G.lineTo(-1.4, 0); G.closePath();
  G.fillStyle = `rgba(255,255,240,${.65 + .35 * bl})`; G.fill();
  G.restore();
}
// viền vàng cháy sáng động, hoa văn dân gian 4 góc + vương miện ngọc đỉnh, 3 vệt sao băng, 8 sao 4/8 cánh và hạt ánh sáng bay
function veVienUlt(x, y, w, z, ih, r, o = {}) {
  const em = calm(), t = em ? .6 : now * .001, pul = em ? .88 : .52 + .48 * Math.sin(t * 5.0), bl = em ? .1 : ultBlink(t);
  const padX = o.padX != null ? o.padX : 8.5, padTop = o.padTop != null ? o.padTop : 18;
  const sc = clamp(Math.min(w, z) / 68, .55, 1.12);
  G.save();
  // 1) viền vàng ròng 4 tầng có độ bóng kim loại nổi bật + ánh đỏ son
  rr(x, y, w, z, r, null, '#5a1d04', 5.8);
  rr(x, y, w, z, r, null, '#d9760c', 4.1);
  rr(x, y, w, z, r, null, '#ffd83d', 2.8);
  rr(x + .6, y + .6, w - 1.2, z - 1.2, Math.max(2, r - .6), null, `rgba(255,254,230,${.62 + .38 * pul})`, 1.4);
  // 2) dải chỉ ánh kim đứt đoạn chạy quanh viền
  if (!em) {
    G.save();
    G.globalCompositeOperation = 'lighter';
    G.setLineDash([Math.max(5, 8 * sc), Math.max(7, 11 * sc)]);
    G.lineDashOffset = -t * 36;
    rr(x - .4, y - .4, w + .8, z + .8, r + .4, null, `rgba(255,248,180,${.45 + .35 * pul})`, 1.7);
    G.setLineDash([]);
    G.restore();
  }
  // 3) ba vệt sáng sao băng mượt rượt nhau dọc viền khung
  if (!em) {
    G.save();
    G.globalCompositeOperation = 'lighter';
    const nComet = o.gon ? 2 : 3;
    for (let c = 0; c < nComet; c++) {
      const u0 = (t * .48 + c / nComet) % 1;
      for (let s = 11; s >= 1; s--) {
        const [p1x, p1y] = diemVienRR(x, y, w, z, r, u0 - s * .01);
        const [p2x, p2y] = diemVienRR(x, y, w, z, r, u0 - (s - 1) * .01);
        const k = 1 - s / 12;
        G.beginPath(); G.moveTo(p1x, p1y); G.lineTo(p2x, p2y);
        G.lineCap = 'round'; G.lineWidth = (1.1 + k * 2.9) * Math.max(.75, sc);
        G.strokeStyle = c === 1 ? `rgba(255,214,108,${k * .82})` : `rgba(255,250,180,${k * .9})`; G.stroke();
      }
      const [hx, hy] = diemVienRR(x, y, w, z, r, u0);
      saoRuc(hx, hy, (7.8 + bl * 1.4) * Math.max(.72, sc), .98, t * 2.8 + c, G, 1);
    }
    G.restore();
  }
  // 4) họa tiết vân mây dân gian ở 4 góc + vương miện hoa sen ngọc đỉnh + ngọc hình thoi trên các cạnh
  const cCorner = bl > .45 ? '#fff2a6' : '#e03c24';
  veHoaTietGocUlt(x + 1, y + 1, 1, 1, sc * .92, '#ffd83d', cCorner);
  if (!o.mui) veHoaTietGocUlt(x + w - 1, y + 1, -1, 1, sc * .92, '#ffd83d', cCorner);
  veHoaTietGocUlt(x + 1, y + z - 1, 1, -1, sc * .86, '#ffbb28', '#ff6d2e');
  veHoaTietGocUlt(x + w - 1, y + z - 1, -1, -1, sc * .86, '#ffbb28', '#ff6d2e');
  // viên ngọc hoa sen trên đỉnh giữa (chỉ vẽ khi có đủ chỗ trên padTop)
  if (padTop >= 9 && !o.noCrest) {
    const cx0 = x + w / 2, cy0 = y - 1.5;
    G.save(); G.translate(cx0, cy0); G.scale(sc * .95, sc * .95);
    // hai cánh mây ôm hai bên ngọc đỉnh
    for (const s of [-1, 1]) {
      G.beginPath(); G.moveTo(s * 2, 1.5); G.quadraticCurveTo(s * 8, -4.5, s * 13, 0); G.quadraticCurveTo(s * 8, 2.5, s * 2, 1.5);
      G.fillStyle = '#ffcf38'; G.fill(); G.lineWidth = 1.4; G.strokeStyle = '#6e2404'; G.stroke();
    }
    // búp ngọc giữa đỉnh
    G.beginPath(); G.moveTo(0, -8.5); G.quadraticCurveTo(5.2, -2, 3.2, 2.5); G.lineTo(0, 4.2); G.lineTo(-3.2, 2.5); G.quadraticCurveTo(-5.2, -2, 0, -8.5);
    G.closePath(); G.fillStyle = '#e6361f'; G.fill(); G.lineWidth = 1.5; G.strokeStyle = '#6e2404'; G.stroke();
    G.beginPath(); G.moveTo(0, -5.2); G.lineTo(1.8, -1); G.lineTo(0, 1.4); G.lineTo(-1.8, -1); G.closePath();
    G.fillStyle = `rgba(255,252,210,${.7 + .3 * Math.max(pul, bl)})`; G.fill();
    G.restore();
  }
  // ngọc hình thoi hai bên cạnh (và đáy)
  if (!o.gon) {
    veNgocCanh(x, y + ih * .52, sc * .88, '#e6361f', pul);
    veNgocCanh(x + w, y + ih * .52, sc * .88, '#e6361f', pul);
    if (z >= 46) veNgocCanh(x + w / 2, y + z, sc * .82, '#ffd83d', bl);
  }
  // 5) cụm sao 4 & 8 cánh tia sắc lấp lánh rực rỡ quanh góc và mép trên (né mũi tên khắc hệ ở góc phải trên)
  const topY = y - Math.min(5.6, Math.max(2.5, padTop - 6.5));
  const stars = [
    [x + 2, y + 1, 10.2 * sc, .0, 1],
    [o.mui ? x + w - 25 : x + w - 1.5, o.mui ? topY : y + 1, 9.6 * sc, 1.2, 1],
    [x + w + Math.min(3.2, padX - 4), y + ih * .48, 7.6 * sc, 2.3, 0],
    [x - Math.min(2.8, padX - 4), y + ih - 2, 8.2 * sc, 3.4, 0],
    [x + w * .32, topY, 8.8 * sc, 4.5, 1],
    [x + w * .68, topY - 1, 7.2 * sc, 5.4, 0],
    [x + w + Math.min(2.4, padX - 4.2), y + z - 4, 6.8 * sc, .9, 0],
    [x - Math.min(2.2, padX - 4.2), y + ih * .28, 6.6 * sc, 2.9, 0],
  ];
  for (const [sx, sy, sr, ph, k8] of stars) {
    const nh = em ? .86 : .18 + .82 * Math.pow(Math.max(0, Math.sin(t * 4.8 + ph)), 2);
    if (nh > .22) saoRuc(sx, sy, sr * (nh + bl * .12), Math.min(1, nh + bl * .15), em ? .15 : t * .85 + ph, G, k8);
  }
  // 6) 10 hạt ánh sáng vàng trắng bay bổng lên quanh mép trên và hai bên
  if (!em && !o.gon) {
    const sparks = [
      [x - Math.min(3.6, padX - 2.4), y + ih * .82, .0, 1],
      [x + w + Math.min(3.6, padX - 2.4), y + ih * .86, .2, 1],
      [x - Math.min(2.4, padX - 3.2), y + ih * .46, .52, 1],
      [x + w + Math.min(2.4, padX - 3.2), y + ih * .5, .74, 1],
      [x + w * .15, y + 1, .35, 0],
      [x + w * .38, y + 1, .58, 0],
      [x + w * .62, y + 1, .8, 0],
      [x + w * .84, y + 1, .1, 0],
      [x + w * .28, y + ih * .28, .42, 0],
      [x + w * .72, y + ih * .3, .92, 0],
    ];
    G.save();
    G.globalCompositeOperation = 'lighter';
    for (const [ex, ey, ph, side] of sparks) {
      const p = (t * .92 + ph) % 1, a = Math.sin(p * Math.PI);
      const rise = side ? 24 * sc : Math.min(15.5, padTop - 1.5);
      const py = Math.max(y - padTop + 1.8, ey - p * rise);
      const px = ex + Math.sin(p * 6.283 + ph * 9) * 2.1;
      G.beginPath(); G.arc(px, py, (1.2 + a * 1.55) * Math.max(.75, sc), 0, 7);
      G.fillStyle = `rgba(255,252,208,${a * .96})`; G.fill();
    }
    G.restore();
  }
  G.restore();
}
// ô kỹ năng gọn trong trận: icon to rõ + dải tên chiêu ở mép dưới (chiêu cuối đủ nộ tỏa sáng rực rỡ và vẫn đọc rõ tên). o: w, sel, soi, cho, so, khoa, no, noMax, mui, nghen, gp
function theIcon(x, y, z, k, el, i, o = {}) {
  const d = (typeof knEff === 'function' && o.dang === 2) ? knEff(k, 2) : KN[k], on = !o.cho, nho = chuMin(12), w = o.w || z, r = Math.min(z, w) * .2, th = 19, ih = z - th;
  const E = d.n ? { c: '#7b6a5c', l: '#ddcfb4' } : EL[el];
  const ultFull = !!(d.ult && on && o.noMax && (o.no || 0) >= o.noMax);
  const padX = Math.min(8.5, Math.max(5.5, (o.gp || 8) - .2)), padTop = o.sel ? 8 : 18.5, padBot = 10;
  if (ultFull) {
    veHaoQuangUlt(x, y, w, z, r, !!(o.sel || o.soi), padX, padTop, padBot);
  } else if (o.sel || o.soi) { glowBox(x, y, w, z, o.soi ? '#fff3c4' : GOLD, o.soi ? .95 : 1); rr(x - 3.5, y - 3.5, w + 7, z + 7, r + 3, null, o.soi ? '#fff3c4' : GOLD, 4); }
  else if (o.dk && on) { const pD = calm() ? .85 : .6 + .35 * Math.sin(now * .007); glowBox(x, y, w, z, '#7ef2c8', pD); rr(x - 2.8, y - 2.8, w + 5.6, z + 5.6, r + 2.5, null, '#7ef2c8', 3.2); }
  rr(x + 2, y + 4, w, z, r, ultFull ? 'rgba(92,38,4,.48)' : 'rgba(8,16,22,.48)');
  rr(x, y, w, z, r, !on ? '#5b6a6d' : E.l, d.ult ? GOLD : INK, d.ult ? 3.5 : 2.5);
  const cx = x + w / 2, cy = y + ih / 2;
  G.save(); G.beginPath(); G.roundRect(x + 2, y + 2, w - 4, z - 4, Math.max(2, r - 2)); G.clip();
  if (ultFull) {
    veNenUlt(x, y, w, ih, k, el, { iz: Math.min(w - 10, ih - 2), icDy: 1 });
  } else {
    G.fillStyle = E.c; G.globalAlpha = .3;
    for (let j = -1; j < 6; j++) { G.beginPath(); G.moveTo(x + j * w * .28, y); G.lineTo(x + j * w * .28 + w * .14, y); G.lineTo(x + j * w * .28 - w * .34 + w * .14, y + z); G.lineTo(x + j * w * .28 - w * .34, y + z); G.fill(); }
    G.globalAlpha = !on ? .45 : 1;
    const iz = Math.min(w - 10, ih - 2);
    ico(G, k, x + (w - iz) / 2, y + 2 + (ih - iz) / 2, iz);
    if (d.ult && o.noMax && !on) {
      const p = clamp((o.no || 0) / o.noMax, 0, 1);
      G.globalAlpha = 1;
      G.fillStyle = 'rgba(18,16,24,.58)'; G.fillRect(x, y, w, ih * (1 - p));
      G.fillStyle = 'rgba(240,180,46,.32)'; G.fillRect(x, y + ih * (1 - p), w, ih * p);
    } else if (!on) {
      G.globalAlpha = 1;
      G.fillStyle = 'rgba(18,16,24,.56)'; G.fillRect(x, y, w, ih);
    }
  }
  // dải tên chiêu ở mép dưới: luôn đọc rõ, chiêu cuối đủ nộ nền đỏ son ánh vàng nổi bật
  G.globalAlpha = 1;
  if (ultFull) {
    const ng = G.createLinearGradient(x, y + ih, x + w, y + ih);
    ng.addColorStop(0, '#7a1510'); ng.addColorStop(.5, '#d1341a'); ng.addColorStop(1, '#7a1510');
    G.fillStyle = ng; G.fillRect(x, y + ih, w, th + 2);
    G.fillStyle = '#ffe05a'; G.fillRect(x, y + ih, w, 1.8);
    if (!calm()) {
      const gx = x + (((now * .00075) % 1) * 1.4 - .2) * w;
      const gg = G.createLinearGradient(gx - 16, y + ih, gx + 16, y + ih);
      gg.addColorStop(0, 'rgba(255,255,235,0)'); gg.addColorStop(.5, 'rgba(255,255,238,.95)'); gg.addColorStop(1, 'rgba(255,255,235,0)');
      G.fillStyle = gg; G.fillRect(x, y + ih, w, 2);
    }
  } else {
    G.fillStyle = d.ult && on ? 'rgba(104,26,18,.94)' : 'rgba(14,26,32,.88)';
    G.fillRect(x, y + ih, w, th + 2);
    if (d.ult && on) { G.fillStyle = GOLD; G.fillRect(x, y + ih, w, 1.5); }
  }
  // rút gọn bằng dấu ba chấm nếu tên quá dài, giữ cỡ chữ không dưới chuMin(12)
  let ten = d.ten;
  if (tw_(ten, nho, 'x') > w - 8) { while (ten.length > 3 && tw_(ten + '…', nho, 'x') > w - 8) ten = ten.slice(0, -1).trimEnd(); ten += '…'; }
  tx(ten, x + w / 2, y + ih + th / 2, nho, ultFull ? '#fff8cc' : d.ult && on ? '#ffe9a3' : on ? '#fff' : '#d2d8da', ultFull ? { al: 'center', out: '#4a100c', ow: 2.5 } : { al: 'center' });
  G.restore();
  if (ultFull) veVienUlt(x, y, w, z, ih, r, { mui: o.mui, padX, padTop, noCrest: !!o.sel });
  else rr(x, y, w, z, r, null, d.ult ? (on ? GOLD : '#b89444') : INK, d.ult ? (on ? 3.8 : 2.8) : 2.5);
  if (!on) {
    if (o.so) { tx(o.so, cx, cy + 1, Math.max(nho + 4, ih * .52), '#fff', { f: 'd', al: 'center', out: INK, ow: 5 }); }
    else if (o.khoa) { ico(G, 'khoa', cx - ih * .24, cy - ih * .44, ih * .48); bh('{cap}' + o.khoa, cx, cy + ih * .28, Math.max(nho, ih * .26), '#ffe9a3', { al: 'center', out: INK, ow: 3.5, goi: 0 }); }
    else if (o.suat && o.suat.co <= 0) { tx(o.suat.nap - o.suat.dem, cx, cy + 1, Math.max(nho + 3, ih * .46), '#cfe6ec', { f: 'd', al: 'center', out: INK, ow: 5 }); }
    else if (d.ult && o.noMax) { tx(Math.floor(o.no || 0) + '/' + o.noMax, cx, cy + 1, Math.max(nho, ih * .28), '#ffe9a3', { f: 'd', al: 'center', out: INK, ow: 4, max: w - 8 }); }
    else if (d.gia && d.gia.no) { tx(Math.floor(o.no || 0) + '/' + d.gia.no, cx, cy + 1, Math.max(nho, ih * .28), '#ffe9a3', { f: 'd', al: 'center', out: INK, ow: 4, max: w - 8 }); }
  }
  if (o.nghen) { const s = clamp(ih * .44, 20, 26); rr(x + w - s - 2, y + 2, s, s, 8, '#7e2b33', '#fff', 2); ico(G, 'nghen', x + w - s, y + 4, s - 4); }
  else if (o.mui) { G.save(); G.translate(x + w - 9, y + 8); G.scale(.86, .86); muiKhac(0, 0, o.mui); G.restore(); }
  let byL = y + 3;
  if (d.gia && (d.gia.mau || d.gia.no)) {
    const isM = !!d.gia.mau, txt = isM ? d.gia.mau + '%' : '' + d.gia.no, pw = 14 + tw_(txt, nho) + 6, ph = nho + 5;
    rr(x + 3, byL, pw, ph, ph / 2, isM ? '#7e2228' : '#5c370c', isM ? '#ff8a8a' : '#ffd84a', 1.6);
    const gx = x + 10, gy = byL + ph / 2;
    G.save();
    if (isM) { G.beginPath(); G.moveTo(gx, gy - 5); G.bezierCurveTo(gx + 4, gy - .5, gx + 4, gy + 4.5, gx, gy + 5); G.bezierCurveTo(gx - 4, gy + 4.5, gx - 4, gy - .5, gx, gy - 5); G.fillStyle = '#ff5c5c'; G.fill(); }
    else { G.beginPath(); G.moveTo(gx + 1.5, gy - 5.5); G.lineTo(gx - 3.2, gy + .4); G.lineTo(gx + .2, gy + .4); G.lineTo(gx - 1.5, gy + 5.5); G.lineTo(gx + 3.2, gy - .4); G.lineTo(gx - .2, gy - .4); G.closePath(); G.fillStyle = '#ffd84a'; G.fill(); }
    G.restore();
    tx(txt, x + 16, gy, nho, isM ? '#fff' : '#ffe9a3');
    byL += ph + 2;
  }
  if (o.dau != null && (d.tich || d.xa)) {
    const txt = '' + o.dau, pw = 14 + tw_(txt, nho) + 6, ph = nho + 5;
    rr(x + 3, byL, pw, ph, ph / 2, o.dau > 0 ? '#4a310e' : 'rgba(18,28,34,.8)', o.dau >= 5 ? '#ffe58a' : o.dau > 0 ? GOLD : '#8ea0a6', 1.6);
    const gx = x + 10, gy = byL + ph / 2;
    G.save(); G.beginPath(); G.moveTo(gx, gy - 4.5); G.lineTo(gx + 4, gy); G.lineTo(gx, gy + 4.5); G.lineTo(gx - 4, gy); G.closePath(); G.fillStyle = o.dau > 0 ? '#ffd84a' : '#8ea0a6'; G.fill(); G.restore();
    tx(txt, x + 16, gy, nho, o.dau > 0 ? '#ffe9a3' : '#cfd8dc');
  }
  if (o.suat && o.suat.max > 0) {
    const n = o.suat.max, sp1 = 11, sx0 = x + w / 2 - (n - 1) * sp1 / 2, sy = y + ih - 7;
    for (let j = 0; j < n; j++) {
      G.beginPath(); G.arc(sx0 + j * sp1, sy, 4, 0, 7);
      G.fillStyle = j < o.suat.co ? '#8cf29a' : 'rgba(18,26,32,.82)'; G.fill();
      G.lineWidth = 1.6; G.strokeStyle = j < o.suat.co ? INK : '#b6c6cc'; G.stroke();
    }
  }
  if (o.dang === 2 && KN[k] && KN[k].dang2) { G.fillStyle = '#ff9c38'; G.fillRect(x + 3, y + ih - 1, w - 6, 2); }
}
// cỡ chữ không bao giờ hiện dưới 12 thật trên máy: màn thấp bị thu nhỏ (U < 1) thì bù lại
const chuMin = n => Math.max(n, 12.05 / Math.min(1, U));
/* Xếp thẻ kỹ năng: tên chạy ngang trên cùng, tranh bên trái, các ý bằng biểu tượng bên phải (bhKN). Thử chữ to với tranh to trước, chật thì thu dần, rồi mới dồn hai ý một dòng. Không bỏ con số nào.
   Trả về { z cỡ tranh, fs, lh, th cao phần tên, ds các dòng, ok: không phải ép } */
const theNho = new Map();
function xepThe(k, w, h, dang = 1) {
  const key = [k, dang, Math.round(w), Math.round(h), Math.round(chuMin(12) * 10), Math.round(tw_('Khiên', 20, 'x') * 9)].join(); let v = theNho.get(key); if (v) return v;
  const L = bhKN(k, dang), th = h < 62 ? 21 : 24, cho = h - th - 7, z0 = Math.min(cho, w * .36, 78), nho = chuMin(12);
  tim: for (const fs of [19, 17, 15, nho]) { if (fs < nho) continue; for (const q of [1, .84, .68]) { const z = Math.max(Math.min(z0, 30), z0 * q), W1 = w - z - 22; for (const ds of [L, bhDong(L.join('  '), W1, fs)]) if (ds.length * fs * 1.36 <= cho + 1 && ds.every(d => bhW(d, fs) <= W1)) { v = { z, fs, ds, ok: 1 }; break tim; } } }
  if (!v) { const z = Math.min(z0, 32); v = { z, fs: nho, ds: bhDong(L.join('  '), w - z - 20, nho), ok: 0 }; }
  v.th = th; v.lh = Math.min(v.fs * 1.55, cho / v.ds.length); if (theNho.size > 400) theNho.clear(); theNho.set(key, v); return v;
}
// thẻ rộng w phải cao chừng nào thì các dòng của mọi kỹ năng trong ks không dính vào nhau
const theCao = (ks, w, a = 56, b = 84) => { let h = a; while (h < b && ks.some(k => !xepThe(k, w, h).ok)) h += 2; return h; };
/* Thẻ kỹ năng nằm ngang. o: sel, cho (chưa dùng được), so (số lượt chờ), no / noMax (thanh nộ của chiêu cuối), khoa (cấp mở) */
function theKN(x, y, w, h, k, el, i, o = {}) {
  const d = (typeof knEff === 'function' && o.dang === 2) ? knEff(k, 2) : KN[k], E = d.n ? { c: '#7b6a5c', d: '#4d4038' } : EL[el], on = !o.cho, { z, fs, lh, th, ds } = xepThe(k, w, h, o.dang), nho = chuMin(12);
  const ultFull = !!(d.ult && on && o.noMax && (o.no || 0) >= o.noMax);
  if (ultFull) veHaoQuangUlt(x, y, w, h, 12, !!o.sel, 8, 10, 8, { gon: 1 });
  else if (o.sel) { glowBox(x, y, w, h, GOLD); rr(x - 3, y - 3, w + 6, h + 6, 15, null, GOLD, 4); }
  rr(x + 2, y + 4, w, h, 12, 'rgba(12,20,24,.4)'); rr(x, y, w, h, 12, on ? PAPER : '#b9b2a2', d.ult && on ? GOLD : INK, d.ult && on ? 4 : 3);
  if (d.ult && o.noMax) {
    const p = clamp(o.no / o.noMax, 0, 1); G.save(); G.beginPath(); G.roundRect(x + 2, y + 2, w - 4, h - 4, 10); G.clip();
    G.fillStyle = on ? '#ffe9a3' : 'rgba(240,180,46,.55)'; G.fillRect(x, y + h * (1 - p), w, h * p);
    if (ultFull && !calm()) {
      const sp = (now * .0006) % 1;
      if (sp < .55) { const sx = x - w * .35 + (sp / .55) * (w * 1.7), bw = w * .18; G.fillStyle = 'rgba(255,255,236,.5)'; G.beginPath(); G.moveTo(sx, y); G.lineTo(sx + bw, y); G.lineTo(sx + bw - h * .4, y + h); G.lineTo(sx - h * .4, y + h); G.closePath(); G.fill(); }
    }
    G.restore();
  }
  const tx0 = x + 8, ty0 = y + th + (h - th - 6 - z) / 2, X = tx0 + z + 7, y1 = y + th + (h - th - 5 - ds.length * lh) / 2;
  tx(d.ten, x + 10, y + th / 2 + 2, 14.5, on ? E.d : '#4a4540', { max: w - (o.mui ? 38 : 18) }); oKN(tx0, ty0, z, k, el, { toi: !on });
  if (ultFull) veVienUlt(x, y, w, h, h, 12, { padX: 8, padTop: 10, gon: 1, noCrest: 1 });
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
const fxCo = k => { const d = KN[k]; if (!d) return NET[k] ? Object.keys(FX).filter(f => NET[k].mo.includes(FX[f].ten)) : []; const ps = [d, d.dang2, d.sau && d.sau[1], d.khi && d.khi[1], d.bay && d.bay.lam].filter(Boolean); return [...ps.flatMap(p => [...p.gay || [], ...p.cho || [], ...p.tu || [], p.neu || [], p.xa_luot || []]).map(l => l[0]).filter(Boolean)]; };
// một câu của nhanKN() thành dòng biểu tượng: [dòng, màu nền], hoặc null khi nói ra cũng như không
// khung nhỏ ghi rõ bị khắc, kháng, vô hiệu hệ nào (hiển thị bên trong bảng thuộc tính khi nhấn vào ô hệ)
function veKhacThu(idZ, x, y, w, el, el2, o = {}) {
  const ds = o.all ? HE_IDS : heCo(), k = heThu(el, el2, ds), z = chuMin(12.2), zB = 13.2;
  const gop = (l2, l1, m2) => [...l2.map(e => `{${heBT(e)}}${m2}`), ...l1.map(e => `{${heBT(e)}}`)].join('');
  const bk = gop(k.khac2, k.khac, '×2'), kh = gop(k.khang2, k.khang, '×0,5'), vh = k.vo.map(e => `{${heBT(e)}}`).join('');
  const tenL = l => l.length ? l.map(e => EL[e].ten).join(', ') : 'không có';
  const cau = 'Bị khắc: ' + tenL([...k.khac2, ...k.khac]) + '. Kháng: ' + tenL([...k.khang2, ...k.khang]) + '. Vô hiệu: ' + tenL(k.vo) + '.';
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
  if (idZ) {
    mui(x + w - 23, y + h / 2 - 12);
    zone(idZ, x, y, w, h, () => bangHeSheet(el, el2), { ten: 'Khắc hệ khi đỡ (' + EL[el].ten + (el2 ? '/' + EL[el2].ten : '') + ')', cau, ic: el });
  }
  return h;
}
function nhanBH(t) {
  if (Array.isArray(t)) return [(t[2] ? '{' + t[2] + '}' : '') + t[0], t[1]];
  let m;
  if (m = /^Hệ (.+)$/.exec(t)) { const e = HE_IDS.find(e => EL[e].ten === m[1]); return e ? ['{' + heBT(e) + '}', EL[e].l] : null; }
  if (t === 'Không tính hệ') return ['{vohe}', '#e4d3ab'];
  if (t === 'Lượt nào cũng dùng được' || /^(?:Dùng được )?\+\d+ nộ$/.test(t)) return null;
  if (/^Hồi \d+ lượt$/.test(t) || /^Có \d+ suất, nạp \d+ lượt$/.test(t)) return ['{luot}', '#e4d3ab'];
  if (/^(?:Cần|Tốn) \d+ nộ$/.test(t)) return ['{no}', '#f3cf9a'];
  if (/^Trả \d+% máu$/.test(t)) return ['{mau}', '#f6d5cd'];
  if (/^Mở ở cấp \d+$/.test(t)) return ['{khoa}', '#d9cdb8'];
  if (/^Bị động/.test(t)) return ['{net}', '#e4d3ab'];
  return null;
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
function bangKN(x, y, w, k, el, i, u, size = 13.5, ve = 1) { const h = hangNhan(x, y, w, nhanKN(k, el, i, u && u.nt, u && u.dang), ve) + 7; return h + doanKN(x, y + h, w, vanKN(k, u), Math.max(13, size), { co: fxCo(k), ve }); }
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
const hopKN = (id, sc, x, y, w, h, k, el, i, u, size = 13.5, nen) => hopChu(id, sc, x, y, w, h, bangKN(x, y, w, k, el, i, u, size, 0), () => bangKN(x, y, w, k, el, i, u, size), () => moKN(k, el, i, u), { nen, lh: chuMin(Math.max(13, size)) * 1.45, dau: hangNhan(x, y, w, nhanKN(k, el, i, u && u.nt, u && u.dang), 0) + 7 });
// tờ đọc một kỹ năng: dòng dài chừng 65 chữ cái cho dễ đọc, cao theo chữ, quá màn thì cuộn
function moKN(k, el, i, u) {
  const sc = { y: 0 }, z = 14.5, wd = w => w - 122, cao = w => bangKN(0, 0, wd(w), k, el, i, u, z, 0); say(LOI.doc(k, u, i, el));
  openModal(sheet(Math.min(W - 40, 122 + chuMin(z) * 34), w => Math.max(158, 54 + cao(w) + 18), KN[k].ten, (x, y, w, h) => { oKN(x + 18, y + 56, 70, k, el);  hopChu('', sc, x + 104, y + 54, wd(w), h - 66, cao(w), () => bangKN(x + 104, y + 54, wd(w), k, el, i, u, z)); }));
}
// tờ đọc bị động của một con, cho những chỗ chật chỉ hiện được một phần
function moNet(id, evo) {
  const n = netK(id, evo), sc = { y: 0 }, s = vanNet(n), nhan = ['Bị động, tự chạy', ['Áp dụng: ' + apInfo(NET[n]).ten, apInfo(NET[n]).bg]], wd = w => w - 122, cao = w => hangNhan(0, 0, wd(w), nhan, 0) + 7 + doanKN(0, 0, wd(w), s, 14.5, { co: fxCo(n), ve: 0 }); say('Bị động ' + NET[n].ten + '. ' + s);
  openModal(sheet(Math.min(W - 40, 122 + chuMin(14.5) * 34), w => Math.max(144, 54 + cao(w) + 18), NET[n].ten, (x, y, w, h) => { ico(G, 'net', x + 20, y + 56, 66); hopChu('', sc, x + 104, y + 54, wd(w), h - 66, cao(w), () => { const q = y + 54 + hangNhan(x + 104, y + 54, wd(w), nhan) + 7; doanKN(x + 104, q, wd(w), s, 14.5, { co: fxCo(n) }); }); }));
}

/* Thẻ của một con CHƯA CÓ: hình thật, tên đọc rõ, chỉ nhạt màu và viền đứt như chỗ còn chừa trong sổ dán. Nhãn nằm đúng chỗ của nhãn cấp.
   Vẽ một lần rồi nhớ đệm như thẻ thường, nên cả lưới 30 thẻ mỗi khung hình chỉ là 30 lần dán ảnh. Dùng chung cho mọi danh sách */
function lucSheet(ten, p, mo = '') {
  const z = chuMin(13.5), zm = chuMin(12.5), rows = [['cap', 'Cấp và tiến hoá', p.cap, 0], ['do_', 'Trang bị và bộ đồ', p.do, 1], ['suu', 'Sưu tập', p.suu, 1], ['duyen', 'Duyên đôi', p.duyen, 1]];
  const note = mo || 'Tính từ Máu chia 5 cộng Công, Phép, Giáp, Kháng, Tốc và 3% cho mỗi mốc bộ đồ ngoài chỉ số.';
  openModal(sheet(440, w => 52 + rows.length * 39 + 10 + lines(note, w - 36, zm).length * (zm * 1.36) + 14, ten, (x, y, w) => {
    bh('{luc}' + p.tong, x + w - 54, y + 25, 19, RED, { al: 'right', f: 'd', goi: 0 });
    let q = y + 50;
    rows.forEach(([k, t, v, dau], i) => {
      rr(x + 16, q, w - 32, 34, 10, i % 2 ? '#f3e5c5' : '#fff6dd', '#cdb27c', 1.6);
      ico(G, hinhBT(k), x + 24, q + 6, 22);
      tx(t, x + 52, q + 17, z, INK, { max: w - 140 });
      tx(dau && v > 0 ? '+' + v : String(v), x + w - 26, q + 17, 15.5, dau && v > 0 ? '#2d6b4f' : v ? INK : '#7b6a5c', { al: 'right' });
      q += 39;
    });
    para(note, x + 18, q + 4, w - 36, zm, '#5d4a48', { lh: zm * 1.36 });
  }));
}
const coNhan = w => clamp(w * .108, Math.max(12, Math.min(chuMin(12), w * .16)), 17); // cỡ chữ của nhãn ở góc thẻ
function chuaBase(id, evo, w, h) {
  const q = RS(), px = w * 1.02 * q, k = ['chua', id, +evo || 0, Math.round(w * q), Math.round(h * q), anhSo(id, evo, px)].join(); let c = baseCache.get(k); if (c) return c;
  const M = 16, sp = SPECIES[id], E = EL[sp.el], r = w * .085, nen = '#d6ccb3', chu = '#3a262b', vien = sp.mot ? '#4a4591' : '#5b4a45'; c = mkCanvas(Math.ceil((w + M * 2) * q), Math.ceil((h + M * 2) * q)); const g = c.getContext('2d'); g.scale(q, q); g.translate(M, M);
  const T = tenThe(tenThu(id, evo), w, 1), m = w * .055, foot = Math.max(h * .17, T.ls.length * T.lh + 4), wh = h - m - foot; rr(1, 3, w, h, r, 'rgba(12,20,24,.25)', null, 0, g); rr(0, 0, w, h, r, nen, null, 0, g);
  g.save(); g.setLineDash([6, 4]); rr(0, 0, w, h, r, null, vien, 2.5, g); g.restore();
  g.save(); g.beginPath(); g.roundRect(m, m, w - m * 2, wh, r * .6); g.clip(); g.fillStyle = nen; g.fillRect(0, 0, w, h); g.globalAlpha = .62; g.fillStyle = E.l; g.fillRect(0, 0, w, h); g.globalAlpha = .4; g.fillStyle = E.c; g.beginPath(); g.ellipse(w / 2, m + wh * 1.02, w * .62, wh * .22, 0, 0, 7); g.fill(); g.restore();
  rr(m, m, w - m * 2, wh, r * .6, null, vien, 1.8, g); const s = Math.min(w * 1.02, wh * 1.2); g.save(); g.globalAlpha = .74; drawArt(g, id, evo, (w - s) / 2, m + wh - s * .945, s, { px, anim: 0, noFx: 1 }); g.restore();
  T.ls.forEach((n, i) => tx(n, w / 2, h - foot * .5 - (T.ls.length > 1 ? 1 : 0) + (i - (T.ls.length - 1) / 2) * T.lh, T.z, chu, { g, al: 'center', max: w - 6 }));
  const is = w * .23; ico(g, sp.el, w - is * .92, -is * .16, is); ico(g, 'i_chua', -is * .16, -is * .2, is * 1.04);
  if (w >= 54) {
    const vt = vaiTroOf(id, evo), vz = clamp(w * .23, 18, 24), vx = m + 2, vy = m + wh - vz - 2;
    rr(vx - 1, vy - 1, vz + 2, vz + 2, vz * .38, 'rgba(26,34,38,.82)', VAI_TRO[vt].c, 1.8, g);
    ico(g, vtBT(vt), vx + 1, vy + 1, vz - 2);
    if (w >= 78) {
      const su = suuCua(id), sz = chuMin(12), s1 = su.k === 'cong' ? '{cong}+1' : su.k === 'thu' ? '{giap}+1' : su.bh;
      const room = w - m * 2 - vz - 6, txt = bhW(su.bh, sz) + 10 <= room ? su.bh : s1, pw = bhW(txt, sz) + 8, ph = sz + 5;
      if (pw <= room + 2) {
        const sx = w - m - 2 - pw, sy = m + wh - ph - 2;
        rr(sx, sy, pw, ph, ph / 2, 'rgba(26,38,44,.82)', '#b4c9a8', 1.4, g);
        bh(txt, sx + pw / 2, sy + ph / 2, sz, '#e7f0de', { g, al: 'center', goi: 0 });
      }
    }
  }
  baseCache.set(k, c); if (baseCache.size > 90) baseCache.delete(baseCache.keys().next().value); return c;
}
function thuChua(x, y, w, h, id, evo = 0) { const M = 16; G.drawImage(chuaBase(id, evo, w, h), x - M, y - M, w + M * 2, h + M * 2); }
// nhãn vai trò chủ đạo: hiện biểu tượng kèm tên (only: 1 chỉ hiện biểu tượng), chạm vào hiện câu giải thích
function vaiPill(idZ, x, y, vt, o = {}) {
  const V = VAI_TRO[vt]; if (!V) return 0;
  const h = o.h || 24, z = chuMin(o.size || 12.2), ic = Math.max(16, h - 6), only = !!o.only;
  const w = only ? h : Math.min(o.max || 200, ic + 14 + tw_(V.ten, z));
  rr(x, y, w, h, h / 2, o.bg || '#fff6dd', V.c, 2.2);
  ico(G, vtBT(vt), x + (only ? (w - ic) / 2 : 4), y + (h - ic) / 2, ic);
  if (!only) tx(V.ten, x + ic + 8, y + h / 2, z, o.fg || shade(V.c, -.22), { max: w - ic - 12 });
  const sy = scrollNow ? y - scrollNow.y : y;
  if (idZ) zone(idZ, x - 3, y - 4, w + 6, h + 8, () => hienBong({ x, y: sy, w, h, ten: V.ten, cau: V.mo, ic: vtBT(vt) }, 0), { snd: 'tap', ten: V.ten, cau: V.mo, ic: vtBT(vt) });
  else goi(x - 3, y - 4, w + 6, h + 8, V.ten, V.mo, vtBT(vt));
  return w;
}
// chỉ cái nhãn, tâm ở (cx, cy)
function nhanChua(cx, cy, t = 'chưa có', z = chuMin(12), g = G, w = tw_(t, z) + 12) { rr(cx - w / 2, cy - z / 2 - 4.5, w, z + 9, 7, '#6b5a50', '#fff6dd', 1.8, g); tx(t, cx, cy, z, '#fff6dd', { g, al: 'center', max: w - 6 }); }
