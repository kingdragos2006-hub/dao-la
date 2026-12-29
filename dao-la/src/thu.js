// ===== Danh sách thú: con đang có trước, con chưa có sau, tờ câu đố, chỗ rủ từng con =====
const SP_XEP = SP_IDS.filter(i => !SPECIES[i].mot).sort((a, b) => HE_CO.indexOf(SPECIES[a].el) - HE_CO.indexOf(SPECIES[b].el) || QUE[a] - QUE[b]);
// dãy nhãn bằng hình, mỗi nhãn là [dòng, câu đầy đủ khi giữ tay, nền]; chật thì xuống dòng. ve = 0: chỉ đo. Trả về chiều cao
function dayNhan(x, y, w, ds, z = 14.5, ve = 1) { z = chuMin(z); const h = z + 14; let X = 0, q = 0; for (const [s, cau, nen] of ds) { const n = bhW(s, z) + 18; if (X && X + n > w) { X = 0; q += h + 6; } if (ve) { rr(x + X, y + q, n, h, h / 2, nen || '#ecdcb8', '#c2a97f', 1.8); bh(s, x + X + 9, y + q + h / 2, z, INK, { cau }); } X += n + 7; } return ds.length ? q + h : 0; }
const mui = (x, y) => { G.save(); G.translate(x, y); G.scale(.7, .7); G.beginPath(); G.moveTo(12, 8); G.lineTo(22, 17); G.lineTo(12, 26); G.strokeStyle = INK; G.lineWidth = 4; G.lineCap = 'round'; G.lineJoin = 'round'; G.stroke(); G.restore(); };
// ===== Chỗ rủ từng con: suy thẳng từ các ải, đúng luật của trốn tìm (tới ải nào thì con ở ải đó ra chơi) =====
const RA_AI = Object.fromEntries(SP_IDS.map(id => [id, [0, 1, 2].map(a => STAGES.findIndex((t, i) => t.a === a && raO(i).includes(id))).filter(i => i >= 0)])); // ải đầu tiên có nó ở từng vùng
const raNay = id => RA_AI[id].filter(i => S.clear >= i).map(i => STAGES[i].a); // các vùng nó đang chơi trốn tìm
const doDk = id => { const g = CAU_DO[id].goi; return g.slice(g.indexOf('. ') + 2).replace(/\.$/, ''); }; // riêng câu nói điều kiện
const doXong = id => S.cd[id] === 1 && !S.own[id]; // đã giải, đang chờ gặp
const noiVa = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' và ' + l[l.length - 1];
// câu đủ (không có dấu chấm cuối), để đọc khi giữ tay
function where(id) {
  if (SPECIES[id].mot) return S.own[id] ? 'Thú câu đố, đã giải và đã về đội' : doXong(id) ? 'Đã giải câu đố, thú đang chờ ở mục Thú, đấu thắng thì sẽ về đội' : 'Thú câu đố. ' + doDk(id) + ' (có địch từ cấp ' + DO_CAP + ') thì sẽ ra gặp, đấu thắng sẽ về đội';
  const co = raNay(id), t = 'kêu “' + TIENG[id] + '”'; if (co.length) return 'Đang chơi trốn tìm ở ' + noiVa(co.map(a => AREAS[a].ten)) + ', nghe ' + t + ' là nó';
  const i = RA_AI[id][0]; return 'Qua ải ' + STAGES[i - 1].ten + ' (còn ' + (i - S.clear) + ' ải nữa) thì nó ra chơi trốn tìm ở ' + AREAS[STAGES[i].a].ten + ', nghe ' + t + ' là nó';
}
// chỗ rủ viết bằng hình: các vùng nó đang chơi; chưa ra chơi thì ổ khoá, còn mấy trận phải thắng, rồi vùng nó sẽ ra
const noiBH = id => { if (SPECIES[id].mot) return doXong(id) ? '{danh}' : '{cau}'; const co = raNay(id), i = RA_AI[id][0]; return co.length ? co.map(a => `{v${a}}`).join('') : `{khoa}{danh}${i - S.clear}  {v${STAGES[i].a}}`; };
// tên dài nhất phải vừa một thẻ mà chữ không nhỏ hơn mức nhỏ nhất
let theHep = [0, 0]; const theMin = () => { const s = chuMin(12); if (theHep[0] !== s) theHep = [s, Math.max(...SP_IDS.flatMap(id => SPECIES[id].ten.map(t => tw_(t, s)))) + 7]; return theHep[1]; };

const QUE_NGAN = ['Sương', 'Nồm', 'Sấm']; // tên ngắn dưới nút lọc, chỉ hiện mấy lần đầu
class ThuScr {
  constructor() { this.name = 'thu'; this.sc = { y: ThuScr.y || 0 }; this.keo = null; this.oDoi = []; this.oLuoi = []; }
  dichDoi(x, y) { for (let i = 0; i < this.oDoi.length; i++) { const [bx, by, bw, bh] = this.oDoi[i]; if (x >= bx - 10 && x <= bx + bw + 10 && y >= by - 10 && y <= by + bh + 10) return i; } return -1; }
  dichLuoi(x, y) { for (const [id, bx, by, bw, bh] of this.oLuoi) if (!S.team.includes(id) && x >= bx - 4 && x <= bx + bw + 4 && y >= by - 4 && y <= by + bh + 4) return id; return null; }
  keoThu(v, id, tu, x, y, w, h) {
    if (v === 'start') { this.keo = { id, tu, x, y, w: Math.min(w, 88), h: Math.min(h, 108) }; sfx('chon', { v: .5 }); return; }
    if (v === 'move') { if (this.keo) { this.keo.x = x; this.keo.y = y; } return; }
    const k = this.keo; this.keo = null; if (v !== 'end' || !k) return;
    const j = this.dichDoi(x, y);
    if (j >= 0) {
      const cur = S.team.indexOf(k.id);
      if (cur === j) return;
      if (cur >= 0) { doiCho(S, cur, j); commit(); sfx('lat'); toast(tenThu(k.id, S.own[k.id].evo) + ' đổi sang ' + lc(CHO_TEN[j])); }
      else { S.team[j] = k.id; commit(); sfx('dongy'); toast(tenThu(k.id, S.own[k.id].evo) + ' vào đội, đứng ' + lc(CHO_TEN[j])); }
      return;
    }
    if (k.tu >= 0) { const b = this.dichLuoi(x, y); if (b) { S.team[k.tu] = b; commit(); sfx('dongy'); toast(tenThu(b, S.own[b].evo) + ' vào đội, đứng ' + lc(CHO_TEN[k.tu])); } }
  }
  veKeo() {
    const k = this.keo; if (!k || !S.own[k.id]) return; const u = S.own[k.id];
    G.save(); G.translate(k.x, k.y); G.rotate(-.04); G.globalAlpha = .95;
    thuCard(-k.w / 2, -k.h / 2, k.w, k.h, { id: k.id, lv: u.lv, evo: u.evo }, { glow: GOLD, dong: 1 });
    G.restore();
  }
  draw() {
    drawScene(G, 'suong', 0, 0, W, H); G.fillStyle = 'rgba(12,47,58,.72)'; G.fillRect(0, 0, W, H); khung('thu', 'Thú'); const x0 = RAIL + 8, lw = Math.min(H > 420 ? 290 : clamp(W * .298, 250, 290), Math.max(250, W - 540)); // màn hẹp thì nhường chỗ cho hàng lọc
    this.oDoi = []; this.oLuoi = [];
    this.doi(x0, lw); const gx = x0 + lw + 9, gw = W - gx - 8; const y1 = this.loc(gx, 46, gw); this.luoi(gx, y1, gw, H - y1); ThuScr.y = this.sc.y;
    if (this.keo) this.veKeo();
  }
  // đội hình và những gì đội đang được. Lực đội với nút xếp chỗ nằm trên thanh đầu màn, nhường chỗ cho ba tấm thẻ
  doi(x0, lw) {
    const B = sucBo(S), R = sucDoi(S), suu = B.suu, pw = lucDoiMinh(), nd = B.ds.length, xp = x0 + lw;
    const zN = chuMin(12.4), rxBar = (thanh.rx || W - 210) - 8;
    const wNut = ten => Math.max(78, Math.ceil(38 + tw_(ten, zN)));
    const nutBar = (id, x, k, ten, fn, c, cau) => {
      const w = wNut(ten), h = 30, d = isP(id) ? 1.5 : 0;
      rr(x, 6 + d, w, h, 9.5, shade(c, -.4), INK, 2.2); rr(x, 4 + d, w, h, 9.5, c, INK, 2.2); veTuyetNut(x, 4 + d, w, h, 9.5, .72);
      ico(G, hinhBT(k), x + 6, 9 + d, 20); tx(ten, x + 28, 19 + d, zN, '#fff', { max: w - 33 });
      zone(id, x - 3, 0, w + 6, 40, fn, { ten, cau: cau || tenBT(k), ic: hinhBT(k) });
      return w;
    };
    const wBhe = wNut('Khắc hệ'), wXc = wNut('Đổi chỗ');
    const xBhe = Math.min(rxBar - wBhe, Math.max(xp + 14, 306)), xXc = xBhe - wXc - 7;
    nutBar('xc', xXc, 'xep', 'Đổi chỗ', () => choSheet(), '#2b7a6b', 'Đổi vị trí trái – giữa – phải của 3 đồng đội trong đội');
    nutBar('bhe', xBhe, 'len', 'Khắc hệ', () => bangHeSheet(), '#2b6a78', 'Xem khắc, bị khắc, kháng, vô hiệu của 12 hệ');
    const wLuc = Math.min(Math.max(60, xXc - 104), bhW('{luc}' + pw, 17));
    bh('{luc}' + pw, xXc - 10, 20, 17, '#fff', { al: 'right', max: wLuc, goi: 0 });
    zone('lucdoi', xXc - 14 - wLuc, 0, wLuc + 8, 40, () => lucSheet('Lực chiến đội', lucChienDoiPhan(teamUnits(S), sucDoi(S)), 'Tổng lực chiến của 3 đồng đội trong đội hình hiện tại.'), { ten: 'Lực chiến đội ' + pw, cau: 'Chạm để xem chi tiết phần cộng từ cấp, đồ, Sưu tập và duyên', ic: 'i_luc' });
    let y = 58; const tw0 = (lw - 14) / 3, th = Math.min(tw0 * 1.24, H * .39, H - y - 170), K = this.keo;
    S.team.forEach((id, i) => {
      const u = S.own[id], x = x0 + 2 + i * (tw0 + 5), cx = x + tw0 / 2; this.oDoi[i] = [x, y, tw0, th + 23];
      const dim = K && K.tu === i, hit = K && !dim && this.dichDoi(K.x, K.y) === i;
      G.save(); if (dim) G.globalAlpha *= .42;
      thuCard(x, y - (hit ? 4 : 0), tw0, th, { id, lv: u.lv, evo: u.evo }, hit ? { glow: GOLD, dong: 1 } : { dong: 1 }); if (canEvo(S, id)) evoTag(x, y - (hit ? 4 : 0), tw0, th);
      G.restore();
      if (K && !dim) { G.save(); if (!hit) G.setLineDash([6, 4]); rr(x - 2, y - (hit ? 6 : 2), tw0 + 4, th + 4, 10, hit ? 'rgba(240,180,46,.16)' : null, hit ? GOLD : 'rgba(255,233,163,.75)', hit ? 4 : 2.2); G.restore(); if (hit) { rr(cx - 17, y + th / 2 - 17, 34, 34, 17, '#2b7a6b', INK, 2.5); veDoi(cx, y + th / 2, 10, '#ffe9a3'); } }
      rr(cx - 22, y + th - 1, 44, 21, 10.5, '#17363f', INK, 2.2); zone('t' + i, x, y - 2, tw0, th + 23, () => this.mo(id), { ten: tenThu(id, u.evo), cau: VAI_TRO[vaiTroOf(id, u.evo)].ten + ' · Hệ ' + EL[SPECIES[id].el].ten + ' · Sưu tập ' + suuCua(id).ten + ', cấp ' + u.lv + '. Kéo thả để đổi đội nhanh', drag: (v, mx, my) => this.keoThu(v, id, i, mx, my, tw0, th) }); hinh('cho' + i, cx - 10.5, y + th - 1, 21);
    }); y += th + 25;
    // từng con đang được gì: duyên + sưu tập. Chật thì chỉ có dòng cộng thêm, rộng dần thì thêm tên bị động, rồi thêm cả lời bị động
    const h0 = H - y - 10, het = y + h0 - 5, trong = !S.team.some(id => bhSuc(R[id])); panel(x0, y, lw, h0, { r: 12 }); zone('hoi', x0, y, lw, h0, () => { ThuScr.y = this.sc.y; go(new DuyenScr()); }, { ten: 'Duyên và Sưu tập', cau: (suu.n ? 'Sưu tập ' + suu.n + '/' + SP_IDS.length + ' loài: ' + moSuu(suu) + '. ' : '') + (trong ? 'Có đủ cặp hai thú của một duyên là cả hai được cộng ngay, đồng đội ngồi nhà vẫn tính' : '') });
    const c2 = (lw - 38) / 2; [['duyen', nd + '/' + D_IDS.length], ['suu', suu.n + '/' + SP_IDS.length]].forEach(([k, n], i) => bh('{' + k + '}' + n, x0 + 10 + c2 * (i + .5), y + 18, 16, '#8e2320', { al: 'center', max: c2 - 6 })); mui(xp - 29, y + 6); G.fillStyle = 'rgba(42,24,32,.16)'; G.fillRect(x0 + 12, y + 33, lw - 24, 2);
    const sLine = bhSuu(suu), suuH = sLine && h0 > 130 ? 22 : 0;
    if (suuH) bh('{suu} ' + sLine, x0 + 12, y + 45, 13.5, '#23563f', { max: lw - 24, cau: 'Sưu tập cộng thẳng cho cả đàn: ' + moSuu(suu) });
    const q0 = y + 37 + suuH, cho = het - q0, D = S.team.map(id => { const evo = S.own[id].evo, n = netOf(id, evo), vt = vaiTroOf(id, evo); return { id, evo, n, vt, b: bhSuc(R[id]) || '{duyen}0', co: bhSuc(R[id]) }; }), dong = (d, z, w) => bhDong(d.b, w, z).length * z * 1.4;
    let kieu = [2, 1, 0].find(k => { const z = k ? 40 : 30, w = lw - z - 28; return D.reduce((a, d) => a + Math.max(z, (k ? 20 : 0) + (k > 1 ? lines(d.n.mo, w, 12.8).length * 16.5 + 2 : 0) + dong(d, 14, w)) + 6, 0) <= cho; }); kieu = kieu || 0;
    const zm = kieu ? 40 : Math.min(32, cho / 3 - 4), X = x0 + 18 + zm, wd = xp - 10 - X, r3 = cho / 3, z = [14, 13.5, 13, 12.5, chuMin(12)].find(z => D.every(d => dong(d, z, wd) <= r3 + 1)) || chuMin(12);
    const cao = D.map(d => Math.max(zm, (kieu ? 20 : 0) + (kieu > 1 ? lines(d.n.mo, wd, 12.8).length * 16.5 + 2 : 0) + dong(d, z, wd))), du = Math.max(0, cho - cao.reduce((a, b) => a + b, 0)) / 3; let q = q0 + Math.min(du, 14) / 2;
    D.forEach((d, i) => { const h = cao[i]; mat(d.id, d.evo, x0 + 10, kieu > 1 ? q + 1 : q + (h - zm) / 2, zm, { lw: 2 }); ico(G, vtBT(d.vt), x0 + 10 + zm - 13, (kieu > 1 ? q + 1 : q + (h - zm) / 2) + zm - 13, 16); let Y = q; if (kieu) { hinh('net', X - 2, Y, 18); tx(d.n.ten, X + 19, Y + 9, 14, RED, { max: wd - 20 }); Y += 20; } else Y += (h - dong(d, z, wd)) / 2; if (kieu > 1) { const l = lines(d.n.mo, wd, 12.8); l.forEach((s, j) => tx(s, X, Y + 8 + j * 16.5, 12.8, '#4b3a3c', { f: 'b' })); Y += l.length * 16.5 + 2; } G.save(); if (!d.co) G.globalAlpha *= .5; bhDoan(d.b, X, Y, wd, z, '#23563f', { lh: z * 1.4 }); G.restore(); q += h + Math.min(du, 14); });
  }
  // hàng lọc: khi có trên 6 hệ thì tách hàng 1 riêng cho các hệ (đủ rộng >= 40px) và hàng 2 cho quê/đố/có-chưa/bỏ lọc; hàng cuối là 6 vai trò + sắp xếp lực
  loc(x, y, w) {
    const L = ThuScr.loc, heL = heCo(), nh = heL.length, tach = nh > 6, h = tach ? 34 : 40;
    const bat = (l, k) => { const i = l.indexOf(k); if (i < 0) l.push(k); else l.splice(i, 1); };
    const doi = f => () => { f(); if (L.el.length === nh) L.el = []; if (L.que.length === 4) L.que = []; if (L.vt.length === VT_IDS.length) L.vt = []; this.sc.y = 0; };
    const Bhe = heL.map(e => ({ id: 'le' + e, k: heBT(e), t: EL[e].ten, on: L.el.includes(e), mo: L.el.length, c: EL[e].l, fn: () => bat(L.el, e) }));
    const Bkh = [...[0, 1, 2].map(i => ({ id: 'l' + i, k: 'v' + i, t: QUE_NGAN[i], on: L.que.includes(i), mo: L.que.length, fn: () => bat(L.que, i) })), { id: 'l4', k: 'cau', t: 'Đố', on: L.que.includes(3), mo: L.que.length, fn: () => bat(L.que, 3) }, ...[['co', 'tich', 'Có'], ['chua', 'chua', 'Chưa']].map(([v, k, t]) => ({ id: 'l' + v, k, t, on: L.co === v, mo: L.co, fn: () => { L.co = L.co === v ? '' : v; } }))];
    const veNut = (b, X, Y, rong, ten, fs) => {
      const nhat = b.mo && !b.on, d = isP(b.id) ? 1.5 : 0;
      rr(X + 2, Y + d, rong - 4, h, 10, b.on ? b.c || '#ffe9a3' : nhat ? '#1d434e' : '#2b5560', b.on ? GOLD : INK, b.on ? 3.6 : 2.2);
      G.save(); if (nhat) G.globalAlpha *= .5;
      const z = ten ? Math.min(20, h - 14) : Math.min(26, rong - 10, h - 8);
      ico(G, hinhBT(b.k), X + (rong - z) / 2, Y + d + (ten ? 2 : (h - z) / 2), z);
      if (ten) tx(b.t, X + rong / 2, Y + d + h - 7.5, fs, b.on ? INK : '#fff', { al: 'center' });
      G.restore();
      zone(b.id, X, Y - 3, rong, h + 6, doi(b.fn), { ten: b.id === 'l4' ? 'Thú câu đố' : /^l\d/.test(b.id) ? 'Quê ' + AREAS[+b.id[1]].ten : tenBT(b.k), cau: b.id === 'l4' ? 'Giải được câu đố thì nó ra gặp' : '', ic: hinhBT(b.k), snd: 'lat' });
    };
    const veXoa = (X, Y, rong) => {
      if (!this.dangLoc()) { G.save(); G.globalAlpha *= .45; ico(G, 'i_loc', X + rong / 2 - 11, Y + h / 2 - 11, 22); G.restore(); goi(X, Y - 3, rong, h + 6, 'Lọc thú', 'Bấm vào các hình bên trái hoặc hàng vai trò bên dưới để lọc, bấm lại là thôi', 'i_loc'); return; }
      const d = isP('lx') ? 1.5 : 0; rr(X + 2, Y + d, rong - 4, h, 10, RED, INK, 2.4); ico(G, 'i_loc', X + rong / 2 - 13, Y + d + h / 2 - 12, 24);
      G.save(); G.lineCap = 'round'; for (const [m, c] of [[6.5, INK], [3.2, '#fff']]) { G.beginPath(); const a = X + rong / 2 + 8, b = Y + d + h / 2 + 8; G.moveTo(a - 4.5, b - 4.5); G.lineTo(a + 4.5, b + 4.5); G.moveTo(a + 4.5, b - 4.5); G.lineTo(a - 4.5, b + 4.5); G.lineWidth = m; G.strokeStyle = c; G.stroke(); } G.restore();
      zone('lx', X, Y - 3, rong, h + 6, () => { ThuScr.loc = { el: [], que: [], co: '', vt: [], xep: ThuScr.loc.xep }; this.sc.y = 0; }, { ten: 'Bỏ lọc', cau: this.tenLoc(), ic: 'i_loc', snd: 'lui' });
    };
    let ySau = y + h + 5;
    if (!tach) {
      const tong = nh + 7, cach = clamp((w - tong * 44) / 3, 2, 9), rong = (w - cach * 3) / tong, B = [...Bhe, ...Bkh];
      const fs = Math.min(12.5, 12 * (rong - 7) / Math.max(...B.map(b => tw_(b.t, 12)))), ten = nhanMoi('locthu') && fs * U >= 12;
      let X = x; B.forEach((b, i) => { if (i === nh || i === nh + 4) X += cach; veNut(b, X, y, rong, ten, fs); X += rong; });
      veXoa(X + cach, y, rong);
    } else {
      const r1 = w / nh, fs1 = Math.min(12, 12 * (r1 - 7) / Math.max(...Bhe.map(b => tw_(b.t, 12)))), ten1 = nhanMoi('locthu') && fs1 * U >= 12 && h >= 38;
      let X = x; Bhe.forEach(b => { veNut(b, X, y, r1, ten1, fs1); X += r1; });
      const y1b = y + h + 7, cach = clamp((w - 7 * 52) / 2, 4, 10), r2 = (w - cach * 2) / 7;
      const fs2 = Math.min(12, 12 * (r2 - 7) / Math.max(...Bkh.map(b => tw_(b.t, 12)))), ten2 = nhanMoi('locthu') && fs2 * U >= 12 && h >= 38;
      X = x; Bkh.forEach((b, i) => { if (i === 4) X += cach; veNut(b, X, y1b, r2, ten2, fs2); X += r2; });
      veXoa(X + cach, y1b, r2);
      ySau = y1b + h + 5;
    }
    // hàng cuối: 6 biểu tượng vai trò chủ đạo (chạm lại để bỏ lọc) + nút sắp theo lực chiến
    const y2 = ySau, h2 = tach ? 28 : 30, vg = 5, sw = Math.min(86, Math.max(40, w * .16)), zv = chuMin(12), iz = 18, vw = (w - sw - vg * VT_IDS.length) / VT_IDS.length;
    const showName = vw >= iz + 16 + Math.max(...VT_IDS.map(v => tw_(VAI_TRO[v].ten, zv)));
    VT_IDS.forEach((v, i) => {
      const vx = x + i * (vw + vg), V = VAI_TRO[v], on = L.vt.includes(v), nhat = L.vt.length && !on, d = isP('lv_' + v) ? 1.5 : 0;
      rr(vx, y2 + d, vw, h2, 9.5, on ? '#fff6dd' : nhat ? '#183740' : '#244b55', on ? V.c : INK, on ? 3 : 2);
      G.save(); if (nhat) G.globalAlpha *= .5;
      if (showName) {
        const tw1 = tw_(V.ten, zv), tot = iz + 5 + tw1, sx = vx + (vw - tot) / 2;
        ico(G, vtBT(v), sx, y2 + d + (h2 - iz) / 2, iz);
        tx(V.ten, sx + iz + 5, y2 + d + h2 / 2, zv, on ? shade(V.c, -.22) : '#f3e8d2');
      } else ico(G, vtBT(v), vx + (vw - iz) / 2, y2 + d + (h2 - iz) / 2, iz);
      G.restore();
      zone('lv_' + v, vx - 1, y2 - 2, vw + 2, h2 + 4, doi(() => bat(L.vt, v)), { ten: V.ten, cau: V.mo + '. Bấm lại để bỏ lọc', ic: vtBT(v), snd: 'lat' });
    });
    { const sx = x + w - sw, on = L.xep === 'lc', d = isP('xep_lc') ? 1.5 : 0; rr(sx, y2 + d, sw, h2, 9.5, on ? '#ffe9a3' : '#244b55', on ? GOLD : INK, on ? 3 : 2); const tS = 'Lực', coCh = sw >= iz + 14 + tw_(tS, zv); if (coCh) { const x0 = sx + (sw - iz - 4 - tw_(tS, zv)) / 2; ico(G, 'i_luc', x0, y2 + d + (h2 - iz) / 2, iz); tx(tS, x0 + iz + 4, y2 + d + h2 / 2, zv, on ? INK : '#ffe9a3'); } else ico(G, 'i_luc', sx + (sw - iz) / 2, y2 + d + (h2 - iz) / 2, iz); zone('xep_lc', sx - 1, y2 - 2, sw + 2, h2 + 4, () => { L.xep = on ? '' : 'lc'; this.sc.y = 0; }, { ten: on ? 'Đang sắp theo lực chiến' : 'Sắp theo lực chiến', cau: on ? 'Chạm để về thứ tự đội và cấp như cũ' : 'Xếp các thú đã có từ lực chiến cao tới thấp', ic: 'i_luc', snd: 'lat' }); }
    return y2 + h2 + 6;
  }
  dangLoc() { const L = ThuScr.loc; return L.el.length || L.que.length || L.co || L.vt.length; }
  // câu nói đang lọc gì, đọc khi giữ tay lên nút bỏ lọc
  tenLoc() {
    const L = ThuScr.loc, hoac = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' hoặc ' + l[l.length - 1], el = heCo().filter(e => L.el.includes(e)).map(e => EL[e].ten), q = [0, 1, 2].filter(r => L.que.includes(r)).map(r => AREAS[r].tat), vt = VT_IDS.filter(v => L.vt.includes(v)).map(v => VAI_TRO[v].ten);
    return 'Đang lọc: ' + [el.length ? 'hệ ' + hoac(el) : '', vt.length ? 'vai ' + hoac(vt) : '', [...(q.length ? ['quê ' + q.join(' hoặc ')] : []), ...(L.que.includes(3) ? ['thú câu đố'] : [])].join(' hoặc '), L.co === 'co' ? 'chỉ con đã có' : L.co ? 'chỉ con chưa có' : ''].filter(Boolean).join(', ');
  }
  // xếp thứ tự và chỗ đặt, chỉ tính lại khi có gì đổi. Có: đội trước, rồi cấp cao. Chưa có: con gặp được ngay trước, rồi theo ải
  xep(gw) {
    const L = ThuScr.loc, key = [gw, U, S.team.join(), S.clear, SP_IDS.map(id => S.own[id] ? S.own[id].lv + '_' + S.own[id].evo + '_' + lucChienThu(S, id) : doXong(id) ? 'x' : '').join(), L.el.join(), L.que.join(), L.co, L.vt.join(), L.xep].join('|'); if (this.key === key) return this.o; this.key = key;
    const pad = 6, gp = 8, cot = Math.max(3, Math.floor((gw - pad * 2 + gp) / (theMin() - 1 + gp))), cw = (gw - pad * 2 - (cot - 1) * gp) / cot, ch = cw * 1.16, sh = 30, hop = id => (!L.el.length || L.el.includes(SPECIES[id].el) || (SPECIES[id].el2 && L.el.includes(SPECIES[id].el2))) && (!L.que.length || L.que.includes(SPECIES[id].mot ? 3 : QUE[id])) && (!L.vt.length || L.vt.includes(vaiTroOf(id, S.own[id] ? S.own[id].evo : 0)));
    const all = [...SP_XEP, ...DO_IDS].filter(hop), hang = id => { if (L.xep === 'lc') return -lucChienThu(S, id); const i = S.team.indexOf(id); return i >= 0 ? i - 1000 : -S.own[id].lv; }, gan = id => SPECIES[id].mot ? doXong(id) ? -2 : 99 : raNay(id).length ? -1 : RA_AI[id][0], xs = (l, f) => l.map((id, i) => [id, f(id), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(a => a[0]);
    const co = L.co === 'chua' ? [] : xs(all.filter(id => S.own[id]), hang), chua = L.co === 'co' ? [] : xs(all.filter(id => !S.own[id]), gan), o = { cw, ch, sh, the: [], dau: [], am: 0 }; let y = 4;
    for (const [l, t, them] of [[co, 0, 0], [chua, 1, sh]]) { if (!l.length) continue; o.dau.push([t, y, l.length]); y += 34; l.forEach((id, i) => { o.the.push({ id, x: pad + (i % cot) * (cw + gp), y: y + (i / cot | 0) * (ch + them + 16), h: ch + them, ng: them ? noiBH(id) : '' }); }); y += Math.ceil(l.length / cot) * (ch + them + 16); }
    const th = chua.filter(id => !SPECIES[id].mot); o.tron = th.length; o.nhac = !th.length ? 'Giải được câu đố thì thú ra gặp, đấu thắng sẽ về đội' : 'Rủ về ở mục Trốn Tìm' + (th.some(id => !raNay(id).length) ? ', qua thêm ải thì thêm thú ra chơi' : ''); o.cao = y; o.sot = L.co && !o.the.length ? all : []; return this.o = o;
  }
  luoi(gx, y1, gw, vh) {
    const o = this.xep(gw), { cw, ch } = o;
    // không có con nào như vậy: bày mặt những con hợp mà đang ở bên kia (đã có hay chưa có)
    if (!o.the.length) { const co = ThuScr.loc.co === 'co', z = 48, fs = chuMin(12.5), cw1 = theMin() + 10, ch1 = z + fs + 15, cot = Math.max(1, Math.floor((gw - 24) / cw1)), hg = Math.ceil(o.sot.length / cot), h = 46 + hg * ch1 + (hg ? 2 : 0), cau = !o.sot.length ? 'Không có thú nào như vậy. Bỏ bớt một điều xem sao' : co ? 'Trong số thú đã có thì không thú nào như vậy. Dưới đây là thú hợp mà chưa có' : 'Thú như vậy thì có đủ cả rồi, là các thú dưới đây'; rr(gx, y1 + 4, gw, h, 12, 'rgba(10,28,34,.7)', 'rgba(248,236,210,.35)', 2); bh((co ? '{tich}0' : L0(ThuScr.loc.co)) + (o.sot.length ? (co ? '  {chua}' : '  {tich}') + o.sot.length : ''), gx + 14, y1 + 27, 18, '#ffe9a3', { cau });
      o.sot.forEach((id, i) => { const X = gx + 12 + (i % cot) * cw1, Y = y1 + 48 + (i / cot | 0) * ch1, u = S.own[id], t = tenThu(id, u ? u.evo : 0); mat(id, u ? u.evo : 0, X + (cw1 - z) / 2, Y, z, { toi: !u }); tx(t, X + cw1 / 2, Y + z + 4 + fs * .6, fs, '#f3e2b8', { al: 'center', max: cw1 - 4 }); zone('s' + id, X, Y - 3, cw1, ch1, () => this.mo(id), { ten: t, cau: u ? '' : 'Chưa có. ' + where(id) }); }); this.sc.y = 0; return; }
    scrollBox(this.sc, gx, y1, gw, vh, o.cao + 66, () => {
      const a = this.sc.y - 12, b = this.sc.y + vh + 12;
      for (const [t, y, n] of o.dau) if (y + 28 > a && y < b) { const Y = y1 + y + 12; if (!t) bh('{tich}' + n, gx + 1, Y, 17, '#ffe9a3', { cau: 'Đã có ' + n + ' con' }); else bh('{chua}' + n + '   ' + (o.tron ? '{tron}' : '{cau}'), gx + 1, Y, 17, '#ffe9a3', { cau: 'Chưa có ' + n + ' con. ' + o.nhac }); }
      for (const c of o.the) {
        const id = c.id, x = gx + c.x, Y = y1 + c.y, u = S.own[id], mot = SPECIES[id].mot, sy = Y - this.sc.y;
        const opt = { ten: tenThu(id, u ? u.evo : 0), cau: u ? VAI_TRO[vaiTroOf(id, u.evo)].ten + ' · Hệ ' + EL[SPECIES[id].el].ten + ' · Sưu tập ' + suuCua(id).ten + ', cấp ' + u.lv + '. Kéo sang trái để cho vào đội nhanh' : 'Chưa có · ' + VAI_TRO[vaiTroOf(id, 0)].ten + ' · Sưu tập ' + suuCua(id).ten + '. ' + where(id) };
        if (u) { opt.keo = 1; opt.drag = (v, mx, my) => this.keoThu(v, id, -1, mx, my, cw, ch); }
        zone((mot ? 'cd' : 'c') + id, x, Y, cw, c.h, () => this.mo(id), opt); const xong = !u && doXong(id); if (xong) zone('gap' + id, x, Y + ch - 14, cw, o.sh + 18, () => doSheet(id), { ten: 'Ra gặp nó', ic: 'i_danh' });
        if (c.y + c.h < a || c.y > b) { if (o.am <= o.the.indexOf(c) && !this.vua) { this.vua = 1; if (anhSo(id, u ? u.evo : 0, cw * 1.12 * RS()) !== 'c') { thuBase(id, u ? u.evo : 0, cw, ch, { nb: 1, lv: u ? u.lv : 0 }); o.am = o.the.indexOf(c) + 1; } } continue; } // chưa hiện: mỗi khung hình vẽ sẵn một thẻ để lúc cuộn không khựng
        if (u) {
          if (sy + ch > y1 && sy < y1 + vh) this.oLuoi.push([id, x, Math.max(sy, y1), cw, Math.min(sy + ch, y1 + vh) - Math.max(sy, y1)]);
          const K = this.keo, dim = K && K.tu < 0 && K.id === id, hit = K && K.tu >= 0 && !S.team.includes(id) && K.x >= x - 4 && K.x <= x + cw + 4 && K.y >= sy - 4 && K.y <= sy + ch + 4;
          G.save(); if (dim) G.globalAlpha *= .42;
          thuCard(x, Y, cw, ch, { id, lv: u.lv, evo: u.evo }, hit ? { glow: GOLD, dong: 1 } : { dong: 1, trongDoi: S.team.includes(id) }); if (canEvo(S, id)) evoTag(x, Y, cw, ch);
          G.restore();
          if (hit) { rr(x + cw / 2 - 16, Y + ch / 2 - 16, 32, 32, 16, '#2b7a6b', INK, 2.4); veDoi(x + cw / 2, Y + ch / 2, 9, '#ffe9a3'); }
          continue;
        }
        if (!xong) { const nay = !mot && raNay(id).length; rr(x + 5, Y + ch - 10, cw - 10, o.sh + 10, 9, '#17363f', nay ? '#ffe9a3' : 'rgba(243,226,184,.4)', 1.8); thuChua(x, Y, cw, ch, id); G.save(); if (!nay && !mot) G.globalAlpha *= .72; bh(c.ng, x + cw / 2, Y + ch + o.sh / 2, nay || mot ? 16 : 14, '#ffe9a3', { al: 'center', max: cw - 16, goi: 0 }); G.restore(); continue; }
        thuChua(x, Y, cw, ch, id); rr(x - 1, Y - 1, cw + 2, ch + 2, 9, null, GOLD, 3); const d = isP('gap' + id) ? 2 : 0; rr(x + 2, Y + ch + 3, cw - 4, o.sh, 10, '#8a5a06', INK, 2.5); rr(x + 2, Y + ch + d, cw - 4, o.sh, 10, GOLD, INK, 2.5); ico(G, 'i_danh', x + cw / 2 - 12, Y + ch + d + o.sh / 2 - 12, 24);
      }
      if (this.vua) { this.vua = 0; nudge(80); }
    });
  }
  mo(id) { ThuScr.y = this.sc.y; go(new Detail(id, () => new ThuScr())); }
}
ThuScr.loc = { el: [], que: [], co: '', vt: [], xep: '' };
const L0 = co => co ? '{chua}0' : '{thu}0'; // đầu khung khi lọc không ra con nào
/* Tờ câu đố: tên, câu đố và ý của nó đều để ngỏ, viết bằng lời. Phần còn lại bằng hình: đi tới bước nào (giải, đấu, về đội) ở góc trên, luật lệ là dãy nhãn, giữ tay thì đọc câu đủ */
function doSheet(id) {
  const c = CAU_DO[id], sp = SPECIES[id], E = EL[sp.el], v = S.own[id] ? 2 : S.cd[id] === 1 ? 1 : 0, gy = c.goi;
  const N = v === 1 ? [['{dich}{danh}{ban3}', 'Một mình đối phương đấu cả 3 đồng đội bên bạn'], ['{toc}×2', 'Lượt đi của đối phương tới nhanh gấp đôi'], ['{cap}' + doLv(S) + ' {do_}', 'Đối phương ở cấp ' + doLv(S) + ', đeo trang bị tương đương một đồng đội bên bạn'], ['{duyen}{suu}', 'Đối phương cũng nhận thưởng Sưu tập và Duyên bằng mức trung bình của 3 đồng đội bên bạn'], ['{lai}', 'Thua không mất gì, có thể đấu lại bất cứ lúc nào']]
    : v ? [['{lon}{cap}' + EVO_LV, 'Thú câu đố chỉ có một dạng, tới cấp ' + EVO_LV + ' sẽ tự tiến hoá mà không cần hổ phách']] : [['{dat_}{dem}{da}', 'Trận nào cũng tính: ải ngày, Đảo Đêm và Cây Đa'], ['{dich}{cap}' + DO_CAP + '+', 'Chỉ tính trận có địch từ cấp ' + DO_CAP + ' trở lên']];
  const f1 = 18.5, l1 = 26, f2 = Math.max(15, chuMin(12)), l2 = f2 * 1.4, anh = w => clamp(w * .27, 130, 190), cot = w => w - anh(w) - 54, cao = w => { const k = cot(w); return Math.max(224, 54 + lines(c.do, k, f1, 'x').length * l1 + 12 + Math.max(30, lines(gy, k - 38, f2).length * l2) + 12 + dayNhan(0, 0, k, N, 14.5, 0) + (v === 1 ? 70 : 16)); };
  openModal(sheet(720, cao, sp.ten[0], (x, y, w, h) => {
    // ba bước: giải ra, đấu thắng, về đội
    { const B = [['meo', 'Giải câu đố', 'Thắng một trận đúng ý nó là nó chịu ra gặp'], ['danh', 'Đấu với nó', 'Thắng thì nó về đội'], ['trongdoi', 'Về đội']], z = 28, X0 = x + w - 60 - 3 * z - 2 * 26; B.forEach(([k, t, cau], i) => { const X = X0 + i * (z + 26), q = y + 12, qua = v > i || v === 2, nay = v === i; if (i) { G.save(); G.lineCap = G.lineJoin = 'round'; G.beginPath(); G.moveTo(X - 18, q + z / 2 - 5); G.lineTo(X - 11, q + z / 2); G.lineTo(X - 18, q + z / 2 + 5); G.lineWidth = 3; G.strokeStyle = qua || nay ? INK : '#c2a97f'; G.stroke(); G.restore(); } if (nay) rr(X - 4, q - 4, z + 8, z + 8, 10, '#ffe08a', GOLD, 2.6); G.save(); if (!qua && !nay) G.globalAlpha *= .42; ico(G, hinhBT(k), X, q, z); G.restore(); if (qua) ico(G, 'i_tich', X + z - 11, q + z - 12, 15); goi(X - 8, q - 8, z + 16, z + 16, t, cau, hinhBT(k)); }); }
    const a = anh(w), k = cot(w), X = x + 18 + a + 18, ph = h - 68; rr(x + 18, y + 50, a, ph, 14, E.l, INK, 3); const z = Math.min(a * .96, ph - 12); drawArt(G, id, 0, x + 18 + (a - z) / 2, y + 50 + (ph - z) / 2, z, { net: 1 }); rr(x + 24, y + 56, 34, 34, 17, E.d, INK, 2.5); hinh(sp.el, x + 29, y + 61, 24);
    let q = y + 54; for (const l of lines(c.do, k, f1, 'x')) { tx(l, X, q + l1 / 2, f1, '#5b3f8c'); q += l1; } q += 12; const hg = lines(gy, k - 38, f2).length * l2; hinh('meo', X, q + Math.max(0, (hg - 30) / 2), 30, 'Ý của nó'); q += para(gy, X + 38, q + Math.max(0, (30 - hg) / 2), k - 38, f2, INK, { lh: l2 }) + Math.max(0, 30 - hg) + 12; dayNhan(X, q, k, N);
    if (v === 1) btn('dgap', X, y + h - 62, k, 48, 'Ra gặp nó', () => vaoTran({ do: id }), { k: 'danh', size: 18, f: 'd', c: '#5b3f8c' });
  }));
}
// huy hiệu tiến hoá được, đặt mép phải giữa thẻ để khỏi đè lên nhãn sưu tập ở góc dưới phải
const evoTag = (x, y, w, h) => { const r = clamp(w * .165, 13, 20), cx = x + w - r - 1, cy = y + h * .52; G.beginPath(); G.arc(cx, cy, r + 2.5, 0, 7); G.fillStyle = INK; G.fill(); G.beginPath(); G.arc(cx, cy, r, 0, 7); G.fillStyle = GOLD; G.fill(); G.beginPath(); G.arc(cx, cy, r * .8, 0, 7); G.fillStyle = '#fff3c4'; G.fill(); ico(G, 'i_lon', cx - r * .74, cy - r * .74, r * 1.48); goi(cx - 22, cy - 22, 44, 44, 'Tiến hoá được', 'Đủ cấp và đủ hổ phách rồi, chạm vào để chọn nhánh', 'i_lon'); };
// ===== Xếp chỗ đứng =====
// hai mũi tên ngược chiều, tâm x, y, nửa bề ngang r
function veDoi(x, y, r, c) { G.save(); G.translate(x, y); G.scale(r / 10, r / 10); G.beginPath(); for (const k of [1, -1]) { G.moveTo(-9 * k, -4.5 * k); G.lineTo(9 * k, -4.5 * k); G.lineTo(4 * k, -9.5 * k); } G.lineCap = G.lineJoin = 'round'; G.strokeStyle = INK; G.lineWidth = 7; G.stroke(); G.strokeStyle = c; G.lineWidth = 3.4; G.stroke(); G.restore(); }
// sân làng nhìn từ phía mình: bãi cỏ, sân đất nện loe dần về gần, bụi cỏ mọc lấn mép sân
SCENE.san = (g, w, h) => {
  const r = rngFrom(52), xa = .3, gan = .56, mep = t => w * (xa + (gan - xa) * t); g.fillStyle = grad(g, 0, h, ['#8dbf83', '#5fa55f', '#3f7f4f']); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(47,106,69,.28)' : 'rgba(196,224,154,.3)'; g.beginPath(); g.ellipse(r() * w, h * (.1 + r() * .9), w * (.05 + r() * .08), h * .035, 0, 0, 7); g.fill(); }
  const san = k => { g.beginPath(); g.moveTo(w / 2 - mep(0) + k, h * .035 + k * .5); g.quadraticCurveTo(w / 2, -h * .012 + k * .5, w / 2 + mep(0) - k, h * .035 + k * .5); g.lineTo(w / 2 + mep(1) - k, h + 4); g.lineTo(w / 2 - mep(1) + k, h + 4); g.closePath(); };
  san(0); g.fillStyle = '#b98550'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); san(7); g.fillStyle = grad(g, 0, h, ['#d9b27c', '#e6c497', '#dcb27a']); g.fill(); g.save(); san(7); g.clip();
  for (let i = 0; i < 26; i++) { const t = r(), x = w / 2 + (r() - .5) * 2 * mep(t), l = 6 + t * 16; g.strokeStyle = r() < .5 ? 'rgba(138,90,53,.35)' : 'rgba(255,244,214,.55)'; g.lineWidth = 1.5 + t * 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, h * t); g.quadraticCurveTo(x + l / 2, h * t - 2, x + l, h * t + 1); g.stroke(); } g.restore();
  for (const k of [-1, 1]) for (let i = 0; i < 15; i++) { const t = (i + r() * .6) / 15, x = w / 2 + k * (mep(t) + (r() - .4) * 8), y = h * (.05 + t * .97), q = 5 + t * 9; g.lineCap = 'round'; g.lineWidth = 2 + t * 1.6; for (const a of [-.55, 0, .5]) { g.strokeStyle = a ? '#2f6a45' : '#5aa05a'; g.beginPath(); g.moveTo(x + a * q * .6, y); g.quadraticCurveTo(x + a * q * .7, y - q * .7, x + a * q * 1.7, y - q * 1.25); g.stroke(); } }
};
// một chỗ đứng: cái nong tre. mo: chỗ trống bên địch, chỉ là bóng mờ. on: đang chọn
function veNong(x, y, rx, ry, mo, on) {
  const E = (k, d = 0) => { G.beginPath(); G.ellipse(x, y + d, rx * k, ry * k, 0, 0, 7); }; G.save();
  if (mo) { E(1); G.fillStyle = 'rgba(42,24,32,.16)'; G.fill(); G.setLineDash([6, 5]); G.lineWidth = 2; G.strokeStyle = 'rgba(42,24,32,.5)'; G.stroke(); G.restore(); return; }
  E(1, ry * .24); G.fillStyle = INK; G.fill(); E(1); G.fillStyle = on ? GOLD : '#b9843f'; G.fill(); G.lineWidth = 2.8; G.strokeStyle = INK; G.stroke(); E(.85); G.fillStyle = on ? '#fff1c9' : '#f0d9a4'; G.fill(); G.lineWidth = 1.5; G.strokeStyle = 'rgba(138,90,53,.55)'; for (const k of [.85, .6, .34]) { E(k); G.stroke(); } G.restore();
}
/* Tờ xếp chỗ đứng, màn nào cũng gọi được. xong: gọi lại một lần khi tờ đóng, đóng bằng cách nào cũng vậy; bỏ trống cũng được.
   Chạm một con rồi chạm con khác là đổi chỗ và lưu ngay; chạm lại chính nó thì thôi */
function choSheet(xong) {
  const NOI = 'Chỗ đứng chưa ảnh hưởng gì tới trận đấu. Sau này mới có tác dụng.'; let chon = -1, vt = S.team.map((_, i) => i), luot = 0, truoc = -1, nhip = 0, keo = null; const doc = () => S.team.map((id, i) => CHO_TEN[i] + ' ' + tenThu(id, S.own[id].evo)).join(', ');
  const doiHai = (a, b) => {
    const n = ++luot; chon = -1; doiCho(S, a, b); [vt[a], vt[b]] = [vt[b], vt[a]]; truoc = a; commit(); sfx('lat'); say(doc());
    const tu = vt.slice(), dat = e => { if (n === luot) { vt = tu.map((v, k) => v + (k - v) * e); nhip = Math.sin(Math.PI * e); } }; if (calm()) dat(1); else tw(360, dat, 'io', true);
  };
  const cham = i => {
    if (chon === i) { chon = -1; sfx('tap'); return; } if (chon < 0) { chon = i; sfx('chon'); say('Chạm con muốn đổi chỗ với ' + tenThu(S.team[i], S.own[S.team[i]].evo)); return; }
    doiHai(chon, i);
  };
  // sân chiếm hết tờ: ba cái nong là ba chỗ, tự nói hết nên không cần tên tờ hay lời dặn
  const m = sheet(720, () => Math.min(470, H - 12), '', (x, y, w, h) => {
    const fx = x + 11, fy = y + 11, fw = w - 22, fh = h - 22;
    G.save(); G.beginPath(); G.roundRect(fx, fy, fw, fh, 12); G.clip(); drawScene(G, 'san', fx, fy, fw, fh);
    // bên kia sân: ba chỗ của địch, chỉ để hiểu hướng nhìn
    const cx = fx + fw / 2, hb = 34, yb = fy + fh - 9 - hb, yn = yb - 17, dx = fw * .315, ye = fy + Math.max(27, fh * .11); for (const k of [-1, 0, 1]) { veNong(cx + k * fw * .16, ye, fw * .056, 10, 1); G.save(); G.globalAlpha *= .85; hinh('dich', cx + k * fw * .16 - 12, ye - 16, 24, 'Phía địch'); G.restore(); }
    const z = Math.min(fw * .3, (yn - ye - 9) / .945), rx = Math.min(fw * .135, z * .56), X = v => cx + (v - 1) * dx;
    const dichKeo = (mx, my) => my < ye || my > fy + fh ? -1 : [0, 1, 2].find(j => Math.abs(mx - X(j)) <= dx * .52);
    const dk = keo ? dichKeo(keo.x, keo.y) : -1;
    S.team.forEach((id, i) => veNong(X(i), yn - 3, rx, 18, 0, chon === i || (keo && dk === i && dk !== keo.i)));
    // con đi vòng phía trước (hoặc đang bị kéo) vẽ sau cùng
    S.team.map((id, i) => i).sort((a, b) => (keo ? (a === keo.i) - (b === keo.i) : (a === truoc) - (b === truoc))).forEach(i => {
      const id = S.team[i], u = S.own[id], dangK = keo && keo.i === i;
      const di = !dangK && Math.abs(vt[i] - i) > .001 ? nhip * (i === truoc ? 1 : -1) : 0, q = z * (dangK ? 1.07 : 1 + di * .07);
      const px = dangK ? clamp(keo.x, fx + q * .35, fx + fw - q * .35) : X(vt[i]);
      const py = dangK ? clamp(keo.y + q * .35, ye + q * .6, yn + 6) : yn + 2 + di * 9 - (chon === i ? 5 : 0);
      const ax = px - q / 2, ay = py - q * .945;
      drawArt(G, id, u.evo, ax, ay, q, { px: z * RS(), net: 1, rim: chon === i || dangK ? GOLD : null, bac: bacThe(id, u.evo, u.lv), seed: i * 1.1 });
    });
    // bảng tên: hệ, vai trò, tên, cấp trên một dòng
    S.team.map((id, i) => i).sort((a, b) => Math.abs(vt[b] - b) - Math.abs(vt[a] - a)).forEach(i => {
      const id = S.team[i], u = S.own[id], ten = tenThu(id, u.evo), on = chon === i || (keo && keo.i === i), di = Math.abs(vt[i] - i) > .001, c = '{cap}' + u.lv, wc = bhW(c, 14), zi = 20, wt = Math.min(tw_(ten, 15), dx - wc - zi * 2 - 38), bw = wt + wc + zi * 2 + 34, px = X(vt[i]), A = px - bw / 2, cy = yb + hb / 2;
      G.save(); if (di || keo && keo.i === i) G.globalAlpha *= di ? 1 - nhip * .85 : .55; rr(A, yb + 3, bw, hb, 11, 'rgba(42,24,32,.35)'); rr(A, yb, bw, hb, 11, on ? '#fff1c9' : PAPER, on ? GOLD : INK, on ? 3.5 : 2.5); hinh(SPECIES[id].el, A + 7, cy - zi / 2, zi); hinh(vtBT(vaiTroOf(id, u.evo)), A + 9 + zi, cy - zi / 2, zi); tx(ten, A + 12 + zi * 2, cy, 15, INK, { max: wt }); bh(c, A + bw - 9, cy, 14, '#5d4a48', { al: 'right' }); G.restore();
    });
    // đã chọn một con (hoặc đang kéo qua) thì chỗ đổi hiện mũi tên đổi
    S.team.forEach((id, i) => {
      const doi = chon >= 0 && chon !== i || (keo && dk === i && dk !== keo.i), pw = 46, ph = 24, d = doi && isP('cho' + i) ? 2 : 0, px = X(i) - pw / 2, py = yb - ph + 5 + d;
      rr(px, py, pw, ph, ph / 2, doi ? '#2b7a6b' : chon === i ? GOLD : '#17363f', INK, 2.4); if (doi) veDoi(X(i), py + ph / 2, 10, '#ffe9a3'); else ico(G, 'i_cho' + i, X(i) - 11.5, py + .5, 23);
      zone('cho' + i, X(i) - dx / 2 + 1, ye + 21, dx - 2, fy + fh - ye - 21, () => cham(i), {
        snd: 0, ten: CHO_TEN[i], cau: tenThu(id, S.own[id].evo) + (doi ? '. Chạm là đổi chỗ' : '. Kéo thả sang chỗ khác để đổi nhanh'),
        drag: (v, mx, my) => {
          if (v === 'start') { chon = -1; keo = { i, x: mx, y: my }; sfx('chon', { v: .5 }); return; }
          if (v === 'move') { if (keo) { keo.x = mx; keo.y = my; } return; }
          const k = keo; keo = null; if (v !== 'end' || !k) return;
          const j = dichKeo(mx, my); if (j != null && j >= 0 && j !== k.i) doiHai(k.i, j);
        }
      });
    });
    S.team.forEach((id, i) => {
      const lc = lucChienThu(S, id), zc = chuMin(12.5), t = '{luc}' + lc, pw = bhW(t, zc) + 14, ph = 24, px = X(i) - pw / 2, py = ye + 22;
      rr(px, py, pw, ph, ph / 2, 'rgba(18,38,44,.88)', GOLD, 2);
      bh(t, X(i), py + ph / 2, zc, '#ffe9a3', { al: 'center', goi: 0 });
      zone('cholc' + i, px - 2, py - 2, pw + 4, ph + 4, () => lucSheet('Lực chiến: ' + tenThu(id, S.own[id].evo), lucChienPhan(unitOf(S, id), sucCua(S, id).them, suuTong(S))), { ten: 'Lực chiến ' + tenThu(id, S.own[id].evo) + ': ' + lc, cau: 'Chạm để xem chi tiết phần cộng', ic: 'i_luc' });
    });
    G.restore(); rr(fx, fy, fw, fh, 12, null, INK, 3); nutHinh('chom', fx + 7, fy + 5, 32, 'meo', () => toast(NOI), { ten: 'Chỗ đứng', cau: NOI });
    { const pw0 = lucDoiMinh(), t = '{luc}' + pw0, wl = bhW(t, 15) + 18; rr(fx + 46, fy + 6, wl, 30, 11, 'rgba(18,38,44,.9)', GOLD, 2.2); bh(t, fx + 46 + wl / 2, fy + 21, 15, '#ffe9a3', { al: 'center', goi: 0 }); zone('chot', fx + 44, fy + 3, wl + 4, 36, () => lucSheet('Lực chiến đội', lucChienDoiPhan(teamUnits(S), sucDoi(S)), 'Tổng lực chiến của 3 đồng đội trong đội hình hiện tại.'), { ten: 'Lực chiến đội ' + pw0, cau: 'Chạm để xem chi tiết phần cộng', ic: 'i_luc' }); } ibtn('mx', x + w - 42, y + 9, 32, 'x', closeModal, '#7b6a5c');
  });
  openModal(m); say(doc()); if (xong) { const canh = () => { if (modals.includes(m)) setTimeout(canh, 60); else try { xong(); } catch (e) { vuong(e); } }; setTimeout(canh, 60); }
}