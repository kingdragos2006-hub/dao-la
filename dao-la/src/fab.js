// ===== Nút mở mục: chiếc nón lá nhìn từ trên xuống, ở góc dưới phải. Chạm thì bung một dải giấy ngang sang trái =====
const RAIL = 0, FAB = 58; // FAB: cạnh của nút. Màn nào gọi khung() thì có nút này, và phải chừa trống ô oFab()
const oFab = () => ({ x: W - 8 - FAB, y: H - 8 - FAB, z: FAB });
// cur: mục của màn đang vẽ. mo: đang mở. k: dải đã bung tới đâu, 0 tới 1. t: lúc bấm gần nhất. man: màn của lần vẽ trước
const fab = { cur: null, mo: 0, k: 0, t: -1e4, man: null };
const MUC = [['map', 'Đảo', 'dat_', () => new MapScr()], ['bat', 'Trốn Tìm', 'tron', () => new BatScr()], ['da', 'Cây Đa', 'da', () => new DaScr()], ['thu', 'Thú', 'thu', () => new ThuScr()], ['duyen', 'Duyên', 'duyen', () => new DuyenScr()], ['do', 'Đồ', 'do', () => new DoScr()], ['cho', 'Phiên Chợ', 'cho', () => new ChoScr()], ['st', 'Cài đặt', 'st', null]];
// mục nào đang có việc: chỉ dùng thông tin sẵn có
const mucCham = k => k === 'thu' ? Object.keys(S.own).some(id => canEvo(S, id)) || DO_IDS.some(id => S.cd[id] === 1) : k === 'da' ? S.clear >= DA_MO && !S.tut.da : k === 'bat' ? !S.bat.v : false;

// hai hình riêng của nút: nón lá (chóp nón, các lớp lá xoè đều, vành tre) và cái guồng gỗ cho Cài đặt
{
  const C = (r, t) => (50 + Math.cos(t) * r).toFixed(1) + ' ' + (50 + Math.sin(t) * r).toFixed(1), tia = (n, r0, r1, l = 0) => { let d = ''; for (let i = 0; i < n; i++) { const t = i * Math.PI * 2 / n + l; d += `M${C(r0, t)}L${C(r1, t)}`; } return d; };
  Object.assign(ICON, {
    non: a => {
      a.p(a.E(50, 50, 47), '#f3e2b3', { lw: 0, sh: [['M50 50L97 3V97H22Z', '#e2c88b'], [tia(28, 8, 48), '#c9a765', 1.5], [tia(28, 30, 48, .112), '#d8bb7c', 1.1]] });
      for (const [r, w] of [[41.5, 2.2], [29, 1.7], [17.5, 1.5]]) { a.g.lineWidth = w; a.g.strokeStyle = '#a5803f'; a.g.stroke(a.E(50, 50, r)); }
      a.g.lineWidth = 5.4; a.g.strokeStyle = INK; a.g.stroke(a.E(50, 50, 47));
    },
    lanon: a => { a.p(leaf(26, 66, 56, 19, -.72), '#6db04c', { lw: 5, sh: [['M24 68L70 28L84 40L60 80Z', '#3f7d36']] }); a.l('M20 72L56 41M38 56L37 45M46 50L57 52', 3.6); },
    guong: a => {
      let d = ''; for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4; d += (i ? 'L' : 'M') + `${C(33, t - .27)}L${C(46, t - .2)}L${C(46, t + .2)}L${C(33, t + .27)}`; }
      a.p(d + 'Z', '#b98550', { lw: 6, sh: [['M54 0L62 50L36 100H104V0Z', '#8a5a35']] }); a.e(50, 50, 14, 14, '#fffaf0', { lw: 5.5 }); a.l('M50 38V62M38 50H62', 4);
    },
  });
}

const fabVua = () => now - fab.t < 200; // vừa bấm xong: nuốt cú chạm đúp
// mục nào có việc: xét lại lúc bấm và mỗi nửa giây, không phải mỗi khung hình
const chamNho = { t: -1e4, s: null, l: {} }; const coCham = k => { if (chamNho.s !== S || now - chamNho.t > 500) { chamNho.s = S; chamNho.t = now; for (const m of MUC) chamNho.l[m[0]] = mucCham(m[0]) ? 1 : 0; } return chamNho.l[k]; };
let docTre = 0; // câu đọc cho người khiếm thị: chờ bấm yên rồi mới nói, bấm dồn thì chỉ nói lần cuối
function moFab(v, im) {
  v = v ? 1 : 0; if (v === fab.mo || v && (!fab.cur || trans || modals.length)) return;
  fab.mo = v; fab.t = now; if (!im) sfx(v ? 'bung' : 'gap'); if (calm()) fab.k = v; nudge(210); clearTimeout(docTre); docTre = setTimeout(() => docFab(), 260);
}
function docFab() {
  const v = fab.mo; if (!v && scr.name === 'battle') return; const c = MUC.filter(m => m[0] !== fab.cur && mucCham(m[0])).map(m => m[1]), o = MUC.find(m => m[0] === fab.cur);
  say(v ? 'Đã mở menu: ' + MUC.map(m => m[1]).join(', ') + '.' + (o ? ' Đang ở ' + o[1] + '.' : '') + (c.length ? ' Có việc mới ở ' + c.join(', ') + '.' : '') : '');
}
const doiMuc = m => { if (!fab.mo) return; moFab(0, 1); if (m[0] === 'st') settings(); else if (m[0] !== fab.cur) go(m[3]()); };
function veFab(dt) {
  if (!fab.cur || modals.length || fab.man !== scr) { fab.man = scr; fab.mo = fab.k = 0; if (!fab.cur || modals.length) return; }
  if (fab.k !== fab.mo) { fab.k = clamp(fab.k + (fab.mo ? dt : -dt) / 150, 0, 1); nudge(80); }
  const { x, y, z } = oFab(), k = EASE.out(fab.k), cx = x + z / 2, cy = y + z / 2, cham = (px, py, r) => { G.beginPath(); G.arc(px, py, r, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 2.5; G.strokeStyle = INK; G.stroke(); };
  // đang mở, hoặc vừa đóng xong: không gì bên dưới chạm hay cuộn được
  if (fab.k > 0 || fabVua()) { scrollers = []; zone('fabx', 0, 0, W, H, () => { if (!fabVua()) moFab(0); }, { snd: 0 }); }
  if (k > 0) {
    G.fillStyle = `rgba(8,18,24,${.5 * k})`; G.fillRect(0, 0, W, H);
    const n = MUC.length, cw = Math.min(Math.max(66, 48 / U), (x - 22) / n), w = z + (n * cw + 14) * k, X = x + z - w; rr(X, y + 4, w, z, z / 2, 'rgba(12,20,24,.45)');
    G.save(); G.beginPath(); G.roundRect(X, y, w, z, z / 2); G.fillStyle = PAPER; G.fill(); G.clip();
    MUC.forEach((m, i) => { const [id, t, ic] = m, px = X + 12 + i * cw, on = id === fab.cur, dn = isP('nv' + id) ? 1.5 : 0; if (px > x) return; if (on) rr(px + 1, y + 5, cw - 2, z - 10, 15, RED, INK, 2.5); const chu = nhanMoi('nv_' + id), zz = chu ? 29 : 38; ico(G, hinhBT(ic), px + cw / 2 - zz / 2, y + (chu ? 7 : (z - zz) / 2) + dn, zz); if (chu) tx(t, px + cw / 2, y + z - 14 + dn, 12.5, on ? '#fff' : INK, { al: 'center', max: cw - 5 }); if (!on && coCham(id)) cham(px + cw - 15, y + 13, 5.5); if (fab.mo && fab.k === 1) zone('nv' + id, px, y - 6, cw, z + 14, () => doiMuc(m), { ten: t, ic: hinhBT(ic) }); });
    G.restore(); rr(X, y, w, z, z / 2, null, INK, 3);
    if (w > z + 20) veTuyetNut(X + 8, y, w - z - 12, z, z / 2, .72);
  }
  // nút: đóng là nón lá (điểm xuyết nơ đỏ Tết, hoa mai và chút tuyết), mở là dấu đóng
  const d = isP('fab') ? 2 : 0, r = z / 2 - 1; G.beginPath(); G.arc(cx, cy + 4, r, 0, 7); G.fillStyle = INK; G.fill();
  if (k > .5) { G.beginPath(); G.arc(cx, cy + d, r - 1, 0, 7); G.fillStyle = '#7b6a5c'; G.fill(); G.lineWidth = 3; G.strokeStyle = INK; G.stroke(); }
  G.save(); G.translate(cx, cy + d);
  if (k > .5) { G.rotate((k - 1) * 1.57); G.lineCap = 'round'; G.beginPath(); G.moveTo(-9, -9); G.lineTo(9, 9); G.moveTo(9, -9); G.lineTo(-9, 9); G.strokeStyle = INK; G.lineWidth = 10; G.stroke(); G.strokeStyle = '#fff'; G.lineWidth = 5; G.stroke(); }
  else {
    G.rotate(k * 1.57); const q = z * 1.06; ico(G, 'non', -q / 2, -q / 2, q); ico(G, 'lanon', -16, -21, 32);
    // dải nơ đỏ Tết + bông mai vàng + chút tuyết nhẹ trên vành nón
    G.beginPath(); G.arc(0, 0, r - 3, -2.5, -1.1); G.strokeStyle = 'rgba(255,253,248,.88)'; G.lineWidth = 3.5; G.lineCap = 'round'; G.stroke();
    veHoaTet(13, 12, 5.2, 1);
    veHoaTet(-15, -11, 4.4, 0);
  }
  G.restore();
  if (k < .1) { if (nhanMoi('fab')) { rr(cx - 23, y + z - 17 + d, 46, 18, 9, PAPER, INK, 2.5); tx('Menu', cx, y + z - 8 + d, 12.5, INK, { al: 'center' }); } if (MUC.some(m => m[0] !== fab.cur && coCham(m[0]))) cham(cx + z / 2 - 8, y + 8 + d, 7); }
  const c = Math.max(z + 12, 56 / U); zone('fab', W - c, H - c, c, c, () => { if (!fabVua()) moFab(!fab.mo); }, { snd: 0, ten: 'Menu', ic: 'non' });
}
