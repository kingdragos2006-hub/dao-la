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
const cacDang = id => SPECIES[id] && SPECIES[id].mot ? [0] : [0, 1, 2];
const tenDangNgan = (f, hep) => f === 0 ? (hep ? 'Gốc' : 'Dạng gốc') : f === 1 ? (hep ? 'N1' : 'Nhánh 1') : (hep ? 'N2' : 'Nhánh 2');
const lucDangThu = (id, evo) => {
  const o = S && S.own && S.own[id];
  if (!o) return 0;
  if (o.evo === evo) return lucChienThu(S, id);
  return lucChien({ id, lv: o.lv, evo, gears: gearOf(S, id) }, sucCua(S, id).them, suuTong(S));
};
const TONG_DANG = SP_IDS.reduce((a, id) => a + cacDang(id).length, 0);
const docThuCot = () => { try { const v = +localStorage.getItem('daola.thucot'); return v >= 2 && v <= 10 ? v : 0; } catch (e) { return 0; } };
const luuThuCot = v => { try { if (v > 0) localStorage.setItem('daola.thucot', String(v)); else localStorage.removeItem('daola.thucot'); } catch (e) {} };
class ThuScr {
  constructor() { this.name = 'thu'; this.sc = { y: ThuScr.y || 0 }; this.keo = null; this.oDoi = []; this.oLuoi = []; this._gw = 0; this._gx = 0; this._gy = 0; this._vh = 0; this._pinch = null; }
  cotGioi(gw) { return [2, clamp(Math.floor((gw - 12 + 8) / 80), 5, 10)]; }
  cotMac(gw) { const [mn, mx] = this.cotGioi(gw); return clamp(Math.max(3, Math.floor((gw - 12 + 8) / (theMin() - 1 + 8))), mn, mx); }
  cotHien(gw) { const [mn, mx] = this.cotGioi(gw); return ThuScr.cot > 0 ? clamp(ThuScr.cot, mn, mx) : this.cotMac(gw); }
  doiCot(delta, gw = this._gw) {
    if (!gw) return false;
    const [mn, mx] = this.cotGioi(gw), c0 = this.cotHien(gw), c1 = clamp(c0 + delta, mn, mx);
    if (c1 === c0) { sfx('khong'); return false; }
    const ti = this.o && this.o.cao > 0 ? this.sc.y / this.o.cao : 0;
    ThuScr.cot = c1; luuThuCot(c1); this.key = ''; this.keo = null;
    const o = this.xep(gw);
    this.sc.y = clamp(ti * o.cao, 0, Math.max(0, o.cao + 66 - (this._vh || 240)));
    ThuScr.y = this.sc.y;
    sfx('lat', { v: .55 });
    nudge(320);
    return true;
  }
  onPinch(k, dist, cx, cy) {
    if (k === 'start') {
      if (cx >= this._gx - 8 && cy >= this._gy - 8) this._pinch = { d0: Math.max(20, dist) };
      else this._pinch = null;
      return;
    }
    if (k === 'end' || !this._pinch) { this._pinch = null; return; }
    const r = dist / this._pinch.d0;
    if (r >= 1.18) { this._pinch.d0 = Math.max(20, dist); this.doiCot(-1); }
    else if (r <= .84) { this._pinch.d0 = Math.max(20, dist); this.doiCot(1); }
  }
  onWheel(x, y, dy, ctrl) {
    if (!ctrl || !dy || x < this._gx - 8 || y < this._gy - 8) return false;
    this.doiCot(dy > 0 ? 1 : -1);
    return true;
  }
  dichDoi(x, y) { for (let i = 0; i < this.oDoi.length; i++) { const [bx, by, bw, bh] = this.oDoi[i]; if (x >= bx - 10 && x <= bx + bw + 10 && y >= by - 10 && y <= by + bh + 10) return i; } return -1; }
  dichLuoi(x, y) { for (const [id, bx, by, bw, bh] of this.oLuoi) if (!S.team.includes(id) && x >= bx - 8 && x <= bx + bw + 8 && y >= by - 8 && y <= by + bh + 8) return id; return null; }
  keoThu(v, id, tu, x, y, w, h, evo = null) {
    if (v === 'start') { this.keo = { id, tu, x, y, w: Math.min(w, 88), h: Math.min(h, 108), evo }; sfx('chon', { v: .5 }); return; }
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
    thuCard(-k.w / 2, -k.h / 2, k.w, k.h, { id: k.id, lv: u.lv, evo: k.evo != null ? k.evo : u.evo }, { glow: GOLD, dong: 1 });
    G.restore();
  }
  draw() {
    drawScene(G, 'suong', 0, 0, W, H); G.fillStyle = 'rgba(12,47,58,.72)'; G.fillRect(0, 0, W, H); khung('thu', 'Thú'); const x0 = RAIL + 8, lw = Math.min(H > 420 ? 290 : clamp(W * .298, 250, 290), Math.max(250, W - 540)); // màn hẹp thì nhường chỗ cho hàng lọc
    this.oDoi = []; this.oLuoi = [];
    this.doi(x0, lw); const gx = x0 + lw + 9, gw = W - gx - 8; this._gx = gx; this._gw = gw; const y1 = this.loc(gx, 46, gw); this._gy = y1; this._vh = H - y1; this.luoi(gx, y1, gw, H - y1); ThuScr.y = this.sc.y;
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
    const q0 = y + 37 + suuH, cho = het - q0, D = S.team.map(id => { const evo = S.own[id].evo, n = netOf(id, evo), mo = netChu(n.mo, 0), vt = vaiTroOf(id, evo); return { id, evo, n, mo, vt, b: bhSuc(R[id]) || '{duyen}0', co: bhSuc(R[id]) }; }), dong = (d, z, w) => bhDong(d.b, w, z).length * z * 1.4;
    let kieu = [2, 1, 0].find(k => { const z = k ? 40 : 30, w = lw - z - 28; return D.reduce((a, d) => a + Math.max(z, (k ? 20 : 0) + (k > 1 ? lines(d.mo, w, 12.8).length * 16.5 + 2 : 0) + dong(d, 14, w)) + 6, 0) <= cho; }); kieu = kieu || 0;
    const zm = kieu ? 40 : Math.min(32, cho / 3 - 4), X = x0 + 18 + zm, wd = xp - 10 - X, r3 = cho / 3, z = [14, 13.5, 13, 12.5, chuMin(12)].find(z => D.every(d => dong(d, z, wd) <= r3 + 1)) || chuMin(12);
    const cao = D.map(d => Math.max(zm, (kieu ? 20 : 0) + (kieu > 1 ? lines(d.mo, wd, 12.8).length * 16.5 + 2 : 0) + dong(d, z, wd))), du = Math.max(0, cho - cao.reduce((a, b) => a + b, 0)) / 3; let q = q0 + Math.min(du, 14) / 2;
    D.forEach((d, i) => { const h = cao[i]; mat(d.id, d.evo, x0 + 10, kieu > 1 ? q + 1 : q + (h - zm) / 2, zm, { lw: 2 }); ico(G, vtBT(d.vt), x0 + 10 + zm - 13, (kieu > 1 ? q + 1 : q + (h - zm) / 2) + zm - 13, 16); let Y = q; if (kieu) { hinh('net', X - 2, Y, 18); tx(d.n.ten, X + 19, Y + 9, 14, RED, { max: wd - 20 }); Y += 20; } else Y += (h - dong(d, z, wd)) / 2; if (kieu > 1) { const l = lines(d.mo, wd, 12.8); l.forEach((s, j) => tx(s, X, Y + 8 + j * 16.5, 12.8, '#4b3a3c', { f: 'b' })); Y += l.length * 16.5 + 2; } G.save(); if (!d.co) G.globalAlpha *= .5; bhDoan(d.b, X, Y, wd, z, '#23563f', { lh: z * 1.4 }); G.restore(); q += h + Math.min(du, 14); });
  }
  // thanh lọc gọn 1 hàng: nút Lọc thú, chip xem nhanh + nút Bỏ lọc, cụm Thu phóng số thú/hàng (− N +) và nút Sắp xếp theo lực chiến
  loc(x, y, w) {
    const L = ThuScr.loc, h = 40, gp = 6, dang = this.dangLoc(), nDieu = L.el.length + L.que.length + L.vt.length + (L.co ? 1 : 0);
    const zN = chuMin(12.5);
    const xepTen = L.xep === 'lc' ? 'Lực ↓' : L.xep === 'lct' ? 'Lực ↑' : L.xep === 'lv' ? 'Cấp ↓' : 'Sắp xếp';
    const xepOn = !!L.xep;
    const wSort = clamp(Math.ceil(34 + tw_(xepTen, zN)), 94, Math.min(132, w * .3));
    const tLoc = dang ? 'Lọc (' + nDieu + ')' : 'Lọc thú';
    const wLoc = clamp(Math.ceil(38 + tw_(tLoc, zN)), 94, Math.min(132, w * .3));
    // nút Lọc thú bên trái
    const dL = isP('mo_loc') ? 1.5 : 0;
    rr(x, y + 2 + dL, wLoc, h, 11, dang ? '#c28312' : '#17363f', INK, 2.2);
    rr(x, y + dL, wLoc, h, 11, dang ? '#ffe9a3' : '#2b5560', dang ? GOLD : INK, dang ? 3 : 2.2);
    veTuyetNut(x, y + dL, wLoc, h, 11, .7);
    ico(G, 'i_loc', x + 9, y + dL + (h - 20) / 2, 20);
    tx(tLoc, x + 33, y + dL + h / 2, zN, dang ? INK : '#fff', { max: wLoc - 40 });
    zone('mo_loc', x - 1, y - 2, wLoc + 2, h + 4, () => locThuSheet(this), { ten: dang ? 'Đang lọc (' + nDieu + ')' : 'Lọc thú', cau: dang ? this.tenLoc() + '. Chạm để đổi bộ lọc hoặc sắp xếp' : 'Mở bảng lọc nhiều hệ, vai trò, quê, có/chưa và sắp xếp theo lực chiến', ic: 'i_loc', snd: 'mo' });

    // nút Sắp xếp nhanh bên phải
    const sx = x + w - wSort, dS = isP('xep_lc') ? 1.5 : 0;
    rr(sx, y + 2 + dS, wSort, h, 11, xepOn ? '#c28312' : '#17363f', INK, 2.2);
    rr(sx, y + dS, wSort, h, 11, xepOn ? '#ffe9a3' : '#244b55', xepOn ? GOLD : INK, xepOn ? 3 : 2.2);
    veTuyetNut(sx, y + dS, wSort, h, 11, .7);
    ico(G, L.xep === 'lv' ? 'i_cap' : 'i_luc', sx + 8, y + dS + (h - 19) / 2, 19);
    tx(xepTen, sx + 30, y + dS + h / 2, zN, xepOn ? INK : '#ffe9a3', { max: wSort - 36 });
    const nextXep = () => L.xep === '' ? 'lc' : L.xep === 'lc' ? 'lct' : L.xep === 'lct' ? 'lv' : '';
    zone('xep_lc', sx - 1, y - 2, wSort + 2, h + 4, () => { L.xep = nextXep(); this.sc.y = 0; }, { ten: xepOn ? 'Đang xếp: ' + xepTen : 'Sắp xếp thú', cau: 'Chạm để đổi: Mặc định → Lực chiến ↓ → Lực chiến ↑ → Cấp ↓', ic: L.xep === 'lv' ? 'i_cap' : 'i_luc', snd: 'lat' });

    // cụm Thu phóng số thú/hàng (− [N] +) đặt gọn ngay bên trái nút Sắp xếp
    const [cMin, cMax] = this.cotGioi(w), cot = this.cotHien(w);
    const wZBtn = 40, wZMid = w >= 640 ? 44 : 26, wZoom = wZBtn * 2 + wZMid;
    const zx = sx - gp - wZoom;
    let phai = sx;
    if (zx - (x + wLoc + gp) >= (dang ? 48 : 4)) {
      phai = zx;
      const disOut = cot >= cMax, disIn = cot <= cMin;
      rr(zx, y + 2, wZoom, h, 11, '#122b33', INK, 2);
      rr(zx, y, wZoom, h, 11, 'rgba(16,42,50,.88)', 'rgba(248,236,210,.3)', 1.8);
      // nút − (thu nhỏ thẻ -> nhiều thú/hàng hơn)
      const dZo = isP('thu_zo') && !disOut ? 1.5 : 0;
      rr(zx + 1, y + 1 + dZo, wZBtn - 2, h - 2, 10, disOut ? '#32484f' : '#244b55', INK, 1.8);
      G.save(); G.strokeStyle = disOut ? 'rgba(255,255,255,.35)' : '#ffe9a3'; G.lineWidth = 3; G.lineCap = 'round';
      G.beginPath(); G.moveTo(zx + wZBtn / 2 - 6, y + dZo + h / 2); G.lineTo(zx + wZBtn / 2 + 6, y + dZo + h / 2); G.stroke(); G.restore();
      zone('thu_zo', zx, y - 1, wZBtn, h + 2, () => this.doiCot(1, w), { snd: 0, ten: 'Thu nhỏ thẻ', cau: disOut ? 'Đã thu nhỏ tối đa (' + cot + ' thú mỗi hàng)' : 'Thu nhỏ thẻ để xem thêm thú mỗi hàng (' + cot + ' → ' + Math.min(cMax, cot + 1) + ' thú/hàng). Hỗ trợ chụm 2 ngón hoặc Ctrl + cuộn chuột' });
      // nhãn số thú/hàng ở giữa
      const lblCot = wZMid >= 40 ? cot + '/h' : String(cot);
      tx(lblCot, zx + wZBtn + wZMid / 2, y + h / 2, chuMin(12.5), '#ffe9a3', { al: 'center', max: wZMid - 4 });
      goi(zx + wZBtn, y, wZMid, h, cot + ' thú mỗi hàng', 'Chạm − hoặc +, chụm/tách 2 ngón hoặc Ctrl + cuộn chuột để điều chỉnh kích thước thẻ (' + cMin + ' tới ' + cMax + ' thú/hàng)');
      // nút + (phóng to thẻ -> ít thú/hàng hơn)
      const xZi = zx + wZBtn + wZMid, dZi = isP('thu_zi') && !disIn ? 1.5 : 0;
      rr(xZi + 1, y + 1 + dZi, wZBtn - 2, h - 2, 10, disIn ? '#32484f' : '#2b5f6c', INK, 1.8);
      G.save(); G.strokeStyle = disIn ? 'rgba(255,255,255,.35)' : '#ffe9a3'; G.lineWidth = 3; G.lineCap = 'round';
      G.beginPath(); G.moveTo(xZi + wZBtn / 2 - 6, y + dZi + h / 2); G.lineTo(xZi + wZBtn / 2 + 6, y + dZi + h / 2); G.moveTo(xZi + wZBtn / 2, y + dZi + h / 2 - 6); G.lineTo(xZi + wZBtn / 2, y + dZi + h / 2 + 6); G.stroke(); G.restore();
      zone('thu_zi', xZi, y - 1, wZBtn, h + 2, () => this.doiCot(-1, w), { snd: 0, ten: 'Phóng to thẻ', cau: disIn ? 'Đã phóng to tối đa (' + cot + ' thú mỗi hàng)' : 'Phóng to thẻ để nhìn rõ hơn (' + cot + ' → ' + Math.max(cMin, cot - 1) + ' thú/hàng). Hỗ trợ tách 2 ngón hoặc Ctrl + cuộn chuột' });
    }

    // khoảng giữa: hiện nhanh các biểu tượng điều kiện đang lọc + nút Bỏ lọc gọn
    let mx = x + wLoc + gp, mw = phai - gp - mx;
    if (dang && mw >= 42) {
      const wXoa = 42, dX = isP('lx') ? 1.5 : 0, xx = phai - gp - wXoa;
      rr(xx, y + 2 + dX, wXoa, h, 11, '#6b1d17', INK, 2.2);
      rr(xx, y + dX, wXoa, h, 11, RED, INK, 2.2);
      ico(G, 'i_loc', xx + 6, y + dX + (h - 20) / 2, 20);
      G.save(); G.lineCap = 'round';
      for (const [lw1, c1] of [[5.5, INK], [2.6, '#fff']]) { G.beginPath(); G.moveTo(xx + 26, y + dX + 19); G.lineTo(xx + 34, y + dX + 27); G.moveTo(xx + 34, y + dX + 19); G.lineTo(xx + 26, y + dX + 27); G.lineWidth = lw1; G.strokeStyle = c1; G.stroke(); }
      G.restore();
      zone('lx', xx - 1, y - 2, wXoa + 2, h + 4, () => { ThuScr.loc = { el: [], que: [], co: '', vt: [], xep: ThuScr.loc.xep }; this.sc.y = 0; }, { ten: 'Bỏ lọc', cau: this.tenLoc(), ic: 'i_loc', snd: 'lui' });
      const chipW = xx - gp - mx;
      if (chipW >= 34) {
        const ics = [
          ...heCo().filter(e => L.el.includes(e)).map(e => hinhBT(heBT(e))),
          ...VT_IDS.filter(v => L.vt.includes(v)).map(v => vtBT(v)),
          ...[0, 1, 2].filter(q => L.que.includes(q)).map(q => hinhBT('v' + q)),
          ...(L.que.includes(3) ? [hinhBT('cau')] : []),
          ...(L.co ? [hinhBT(L.co === 'co' ? 'tich' : 'chua')] : []),
        ];
        rr(mx, y, chipW, h, 11, 'rgba(16,42,50,.72)', 'rgba(248,236,210,.28)', 1.8);
        const iz = 20, step = iz + 4, maxI = Math.max(1, Math.floor((chipW - 14) / step));
        const show = ics.length > maxI ? ics.slice(0, Math.max(1, maxI - 1)) : ics;
        let cx = mx + 7;
        for (const ic of show) { ico(G, ic, cx, y + (h - iz) / 2, iz); cx += step; }
        if (ics.length > show.length) tx('+' + (ics.length - show.length), cx + 2, y + h / 2, zN, '#ffe9a3');
        zone('loc_chip', mx, y, chipW, h, () => locThuSheet(this), { ten: 'Điều kiện đang lọc', cau: this.tenLoc() + '. Chạm để sửa bộ lọc', ic: 'i_loc', snd: 'mo' });
      }
    }
    return y + h + 6;
  }
  dangLoc() { const L = ThuScr.loc; return L.el.length || L.que.length || L.co || L.vt.length; }
  // câu nói đang lọc gì, đọc khi giữ tay lên nút bỏ lọc
  tenLoc() {
    const L = ThuScr.loc, hoac = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' hoặc ' + l[l.length - 1], el = heCo().filter(e => L.el.includes(e)).map(e => EL[e].ten), q = [0, 1, 2].filter(r => L.que.includes(r)).map(r => AREAS[r].tat), vt = VT_IDS.filter(v => L.vt.includes(v)).map(v => VAI_TRO[v].ten);
    return 'Đang lọc: ' + [el.length ? 'hệ ' + hoac(el) : '', vt.length ? 'vai ' + hoac(vt) : '', [...(q.length ? ['quê ' + q.join(' hoặc ')] : []), ...(L.que.includes(3) ? ['thú câu đố'] : [])].join(' hoặc '), L.co === 'co' ? 'chỉ con đã có' : L.co ? 'chỉ con chưa có' : ''].filter(Boolean).join(', ');
  }
  // xếp thứ tự và chỗ đặt cho TẤT CẢ CÁC DẠNG (gốc + 2 nhánh tiến hoá) theo số thú/hàng đang chọn
  xep(gw) {
    const L = ThuScr.loc, cot = this.cotHien(gw);
    const key = [gw, U, cot, S.team.join(), S.clear, SP_IDS.map(id => S.own[id] ? S.own[id].lv + '_' + S.own[id].evo + '_' + lucChienThu(S, id) : doXong(id) ? 'x' : '').join(), L.el.join(), L.que.join(), L.co, L.vt.join(), L.xep].join('|'); if (this.key === key) return this.o; this.key = key;
    const pad = 6, gp = 8, cw = (gw - pad * 2 - (cot - 1) * gp) / cot, ch = cw * 1.16, sh = 30, rg = Math.max(16, Math.round(cw * .115));
    const hopSp = id => (!L.el.length || L.el.includes(SPECIES[id].el) || (SPECIES[id].el2 && L.el.includes(SPECIES[id].el2))) && (!L.que.length || L.que.includes(SPECIES[id].mot ? 3 : QUE[id]));
    const hopDang = (id, evo) => !L.vt.length || L.vt.includes(vaiTroOf(id, evo));
    const spOrder = [...SP_XEP, ...DO_IDS].filter(hopSp);
    const gan = id => SPECIES[id].mot ? doXong(id) ? -2 : 99 : raNay(id).length ? -1 : RA_AI[id][0];
    const hangSp = id => { const i = S.team.indexOf(id); return i >= 0 ? i - 1000 : -S.own[id].lv; };
    const xs = (l, f) => l.map((it, i) => [it, f(it), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(a => a[0]);

    const coSp = L.co === 'chua' ? [] : xs(spOrder.filter(id => S.own[id]), hangSp);
    const chuaSp = L.co === 'co' ? [] : xs(spOrder.filter(id => !S.own[id]), gan);
    let co = [];
    for (const id of coSp) for (const evo of cacDang(id)) if (hopDang(id, evo)) co.push({ id, evo, lc: lucDangThu(id, evo), lv: S.own[id].lv });
    if (L.xep === 'lc') co = xs(co, d => -d.lc);
    else if (L.xep === 'lct') co = xs(co, d => d.lc);
    else if (L.xep === 'lv') co = xs(co, d => -d.lv * 100000 - d.lc);
    const chua = [];
    for (const id of chuaSp) for (const evo of cacDang(id)) if (hopDang(id, evo)) chua.push({ id, evo, lc: 0, lv: 0 });

    const o = { cw, ch, sh, cot, the: [], dau: [], am: 0 }; let y = 4;
    for (const [l, t, them] of [[co, 0, 0], [chua, 1, sh]]) {
      if (!l.length) continue;
      const nLoai = new Set(l.map(d => d.id)).size;
      o.dau.push([t, y, nLoai, l.length]); y += 34;
      l.forEach((d, i) => { o.the.push({ id: d.id, evo: d.evo, lc: d.lc, x: pad + (i % cot) * (cw + gp), y: y + (i / cot | 0) * (ch + them + rg), h: ch + them, ng: them ? noiBH(d.id) : '' }); });
      y += Math.ceil(l.length / cot) * (ch + them + rg);
    }
    const th = [...new Set(chua.map(d => d.id))].filter(id => !SPECIES[id].mot); o.tron = th.length; o.nhac = !th.length ? 'Giải được câu đố thì thú ra gặp, đấu thắng sẽ về đội' : 'Rủ về ở mục Trốn Tìm' + (th.some(id => !raNay(id).length) ? ', qua thêm ải thì thêm thú ra chơi' : ''); o.cao = y;
    o.sot = L.co && !o.the.length ? spOrder.flatMap(id => cacDang(id).filter(evo => hopDang(id, evo)).map(evo => ({ id, evo }))) : [];
    return this.o = o;
  }
  luoi(gx, y1, gw, vh) {
    const o = this.xep(gw), { cw, ch } = o;
    // không có con nào như vậy: bày mặt những dạng hợp mà đang ở bên kia (đã có hay chưa có)
    if (!o.the.length) { const co = ThuScr.loc.co === 'co', z = 48, fs = chuMin(12.5), cw1 = theMin() + 10, ch1 = z + fs + 15, cot = Math.max(1, Math.floor((gw - 24) / cw1)), hg = Math.ceil(o.sot.length / cot), h = 46 + hg * ch1 + (hg ? 2 : 0), cau = !o.sot.length ? 'Không có thú nào như vậy. Bỏ bớt một điều xem sao' : co ? 'Trong số thú đã có thì không thú nào như vậy. Dưới đây là dạng hợp mà chưa có' : 'Thú như vậy thì có đủ cả rồi, là các dạng dưới đây'; rr(gx, y1 + 4, gw, h, 12, 'rgba(10,28,34,.7)', 'rgba(248,236,210,.35)', 2); bh((co ? '{tich}0' : L0(ThuScr.loc.co)) + (o.sot.length ? (co ? '  {chua}' : '  {tich}') + o.sot.length : ''), gx + 14, y1 + 27, 18, '#ffe9a3', { cau });
      o.sot.forEach(({ id, evo }, i) => { const X = gx + 12 + (i % cot) * cw1, Y = y1 + 48 + (i / cot | 0) * ch1, u = S.own[id], t = tenThu(id, evo); mat(id, evo, X + (cw1 - z) / 2, Y, z, { toi: !u }); tx(t, X + cw1 / 2, Y + z + 4 + fs * .6, fs, '#f3e2b8', { al: 'center', max: cw1 - 4 }); zone('s' + id + '_' + evo, X, Y - 3, cw1, ch1, () => this.mo(id, evo), { ten: t, cau: u ? '' : 'Chưa có. ' + where(id) }); }); this.sc.y = 0; return; }
    scrollBox(this.sc, gx, y1, gw, vh, o.cao + 66, () => {
      const a = this.sc.y - 12, b = this.sc.y + vh + 12;
      for (const [t, y, nLoai, nDang] of o.dau) if (y + 28 > a && y < b) {
        const Y = y1 + y + 12, soDang = nDang > nLoai ? ' · ' + nDang + ' dạng' : '';
        if (!t) bh('{tich}' + nLoai + soDang, gx + 1, Y, 17, '#ffe9a3', { cau: 'Đã có ' + nLoai + ' loài (' + nDang + ' dạng)' });
        else bh('{chua}' + nLoai + soDang + '   ' + (o.tron ? '{tron}' : '{cau}'), gx + 1, Y, 17, '#ffe9a3', { cau: 'Chưa có ' + nLoai + ' loài (' + nDang + ' dạng). ' + o.nhac });
      }
      for (const c of o.the) {
        const id = c.id, evo = c.evo, x = gx + c.x, Y = y1 + c.y, u = S.own[id], mot = SPECIES[id].mot, sy = Y - this.sc.y;
        const chinh = u ? evo === u.evo : evo === 0;
        const zId = chinh ? (mot ? 'cd' : 'c') + id : 'f' + id + '_' + evo;
        const dangTxt = mot ? '' : ' · ' + tenDangNgan(evo, 0);
        const opt = { ten: tenThu(id, evo), cau: u ? VAI_TRO[vaiTroOf(id, evo)].ten + ' · Hệ ' + EL[SPECIES[id].el].ten + dangTxt + ' · Sưu tập ' + suuCua(id).ten + ', cấp ' + u.lv + '. Kéo sang trái để cho vào đội nhanh' : 'Chưa có · ' + VAI_TRO[vaiTroOf(id, evo)].ten + dangTxt + ' · Sưu tập ' + suuCua(id).ten + '. ' + where(id) };
        if (u) { opt.keo = 1; opt.drag = (v, mx, my) => this.keoThu(v, id, -1, mx, my, cw, ch, evo); }
        zone(zId, x, Y, cw, c.h, () => this.mo(id, evo), opt); const xong = !u && chinh && doXong(id); if (xong) zone('gap' + id, x, Y + ch - 14, cw, o.sh + 18, () => doSheet(id), { ten: 'Ra gặp nó', ic: 'i_danh' });
        if (c.y + c.h < a || c.y > b) { if (o.am <= o.the.indexOf(c) && !this.vua) { this.vua = 1; if (anhSo(id, evo, cw * 1.12 * RS()) !== 'c') { thuBase(id, evo, cw, ch, { nb: 1, lv: u ? u.lv : 0 }); o.am = o.the.indexOf(c) + 1; } } continue; } // chưa hiện: mỗi khung hình vẽ sẵn một thẻ để lúc cuộn không khựng
        if (u) {
          if (sy + ch > y1 && sy < y1 + vh) this.oLuoi.push([id, x, Math.max(sy, y1), cw, Math.min(sy + ch, y1 + vh) - Math.max(sy, y1)]);
          const K = this.keo, dim = K && K.tu < 0 && K.id === id && (K.evo == null ? chinh : K.evo === evo);
          const vy0 = Math.max(y1, sy), vy1 = Math.min(y1 + vh, sy + ch);
          const hit = K && K.tu >= 0 && !S.team.includes(id) && K.x >= x - 8 && K.x <= x + cw + 8 && K.y >= vy0 - 8 && K.y <= vy1 + 8;
          G.save(); if (dim) G.globalAlpha *= .42;
          thuCard(x, Y, cw, ch, { id, lv: chinh ? u.lv : 0, evo }, hit ? { glow: GOLD, dong: 1, lc: c.lc } : { dong: 1, lc: c.lc, trongDoi: chinh && S.team.includes(id) });
          if (chinh && canEvo(S, id)) evoTag(x, Y, cw, ch);
          if (!chinh && !mot) {
            const hep = cw < 104, lbl = tenDangNgan(evo, hep), sz = chuMin(12), pw = Math.min(cw * .68, tw_(lbl, sz) + 10), ph = sz + 6;
            rr(x - 2, Math.max(y1 + 1, Y - 3), pw, ph, ph / 2, evo === 0 ? 'rgba(26,56,64,.92)' : evo === 1 ? 'rgba(92,46,24,.92)' : 'rgba(66,34,94,.92)', evo ? GOLD : '#a8d8d0', 1.6);
            tx(lbl, x - 2 + pw / 2, Math.max(y1 + 1, Y - 3) + ph / 2, sz, '#fff6dd', { al: 'center', max: pw - 6 });
          }
          G.restore();
          if (hit) { rr(x + cw / 2 - 16, Y + ch / 2 - 16, 32, 32, 16, '#2b7a6b', INK, 2.4); veDoi(x + cw / 2, Y + ch / 2, 9, '#ffe9a3'); }
          continue;
        }
        if (!xong) { const nay = !mot && raNay(id).length; rr(x + 5, Y + ch - 10, cw - 10, o.sh + 10, 9, '#17363f', nay ? '#ffe9a3' : 'rgba(243,226,184,.4)', 1.8); thuChua(x, Y, cw, ch, id, evo); G.save(); if (!nay && !mot) G.globalAlpha *= .72; bh(c.ng, x + cw / 2, Y + ch + o.sh / 2, nay || mot ? 16 : 14, '#ffe9a3', { al: 'center', max: cw - 16, goi: 0 }); G.restore(); continue; }
        thuChua(x, Y, cw, ch, id, evo); rr(x - 1, Y - 1, cw + 2, ch + 2, 9, null, GOLD, 3); const d = isP('gap' + id) ? 2 : 0; rr(x + 2, Y + ch + 3, cw - 4, o.sh, 10, '#8a5a06', INK, 2.5); rr(x + 2, Y + ch + d, cw - 4, o.sh, 10, GOLD, INK, 2.5); ico(G, 'i_danh', x + cw / 2 - 12, Y + ch + d + o.sh / 2 - 12, 24);
      }
      if (this.vua) { this.vua = 0; nudge(80); }
    });
  }
  mo(id, evo = null) { ThuScr.y = this.sc.y; go(new Detail(id, () => new ThuScr(), evo == null ? {} : { f: evo })); }
}
ThuScr.loc = { el: [], que: [], co: '', vt: [], xep: '' };
ThuScr.cot = docThuCot();
const L0 = co => co ? '{chua}0' : '{thu}0'; // đầu khung khi lọc không ra con nào
// bảng Lọc & Sắp xếp thú đa chọn: gom đủ 12 hệ, 6 vai trò, quê/câu đố/sở hữu và sắp xếp theo lực chiến vào một tờ gọn mắt
function locThuSheet(scr) {
  const demKhop = () => {
    const L = ThuScr.loc;
    let n = 0;
    for (const id of SP_IDS) {
      if (L.el.length && !L.el.includes(SPECIES[id].el) && !(SPECIES[id].el2 && L.el.includes(SPECIES[id].el2))) continue;
      if (L.que.length && !L.que.includes(SPECIES[id].mot ? 3 : QUE[id])) continue;
      if (L.co && (L.co === 'co' ? !S.own[id] : !!S.own[id])) continue;
      for (const evo of cacDang(id)) if (!L.vt.length || L.vt.includes(vaiTroOf(id, evo))) n++;
    }
    return n;
  };
  const bat = (l, k) => { const i = l.indexOf(k); if (i < 0) l.push(k); else l.splice(i, 1); };
  const doi = f => () => {
    const L = ThuScr.loc, nh = heCo().length;
    f();
    if (L.el.length === nh) L.el = [];
    if (L.que.length === 4) L.que = [];
    if (L.vt.length === VT_IDS.length) L.vt = [];
    if (scr && scr.sc) scr.sc.y = 0;
  };
  const caoTo = () => clamp(H - 12, 260, 448);
  const m = sheet(760, caoTo, 'Lọc & sắp xếp thú', (x, y, w, h) => {
    const L = ThuScr.loc, heL = heCo(), nh = heL.length;
    const pad = 14, X0 = x + pad, W0 = w - pad * 2;
    const dang = !!(L.el.length || L.que.length || L.co || L.vt.length);
    const nKhop = demKhop();
    const zLbl = chuMin(12), zBtn = chuMin(12.2);

    // nhãn đếm số dạng khớp ngay bên phải tiêu đề
    {
      const tK = nKhop + '/' + TONG_DANG + ' dạng', wK = tw_(tK, zLbl) + 18;
      const kx = x + w - 50 - wK, ky = y + 10;
      rr(kx, ky, wK, 26, 13, nKhop ? '#dcebc4' : '#f6d5cd', nKhop ? '#57a84c' : RED, 2);
      tx(tK, kx + wK / 2, ky + 13, zLbl, nKhop ? '#23563f' : '#a32a1c', { al: 'center' });
    }

    // chia chiều cao thông minh: màn rộng/cao xếp nhãn phía trên (Hệ 2 hàng x 6 cột), màn ngang thấp xếp nhãn bên trái (4 hàng thoáng, nút cao >= 36px)
    const bodyTop = y + 48, footH = 52, avail = h - (bodyTop - y) - footH - 8;
    const side = avail < 258, gp = side ? 4 : 6;
    const rowH = side ? clamp(Math.floor((avail - 3 * 7) / 4), 36, 48) : clamp(Math.floor((avail - 4 * 20 - 3 * 10 - 5) / 5), 36, 44);
    const lblW = side ? 58 : 0;
    const bx0 = X0 + lblW, bw0 = W0 - lblW;
    let q = bodyTop + (side ? Math.max(0, (avail - (rowH * 4 + 3 * 7)) / 2) : 0);

    const veRow = (txt, sub, hRow, fn) => {
      if (side) {
        tx(txt, X0, q + hRow / 2, zLbl, '#5d4a48', { max: lblW - 5 });
        fn(bx0, q, bw0, hRow);
        q += hRow + 7;
      } else {
        tx(txt, X0 + 2, q + 10, zLbl, '#5d4a48');
        if (sub) tx(sub, X0 + W0 - 2, q + 10, zLbl, '#8a7460', { al: 'right', f: 'b' });
        q += 20;
        fn(X0, q, W0, hRow);
        q += hRow + 10;
      }
    };
    const veO = (id, bx, by, bw, bh1, on, bgOn, borOn, ic, txt, colTxtOn, fn, tip) => {
      const d = isP(id) ? 1.5 : 0;
      rr(bx, by + d, bw, bh1, 9, on ? bgOn : '#efe1c0', on ? borOn : '#b89f72', on ? 3 : 1.6);
      const iz = Math.min(side ? 20 : 21, bh1 - 10, bw - 8);
      const wT = txt ? tw_(txt, zBtn) : 0;
      if (txt && bw >= iz + 10 + wT) {
        const sx = bx + (bw - iz - 3 - wT) / 2;
        if (ic) ico(G, ic, sx, by + d + (bh1 - iz) / 2, iz);
        tx(txt, sx + (ic ? iz + 3 : 0), by + d + bh1 / 2, zBtn, on ? colTxtOn : INK, { max: bw - (ic ? iz + 8 : 8) });
      } else if (ic && txt && bh1 >= 36 && bw >= 38 && !side) {
        ico(G, ic, bx + (bw - iz) / 2, by + d + 4, iz);
        tx(txt, bx + bw / 2, by + d + bh1 - 8, chuMin(12), on ? colTxtOn : INK, { al: 'center', max: bw - 4 });
      } else if (ic) {
        ico(G, ic, bx + (bw - iz) / 2, by + d + (bh1 - iz) / 2, iz);
      } else {
        tx(txt, bx + bw / 2, by + d + bh1 / 2, zBtn, on ? colTxtOn : INK, { al: 'center', max: bw - 10 });
      }
      if (on) {
        G.beginPath(); G.arc(bx + bw - 6, by + d + 6, 4.2, 0, 7);
        G.fillStyle = borOn; G.fill(); G.lineWidth = 1.3; G.strokeStyle = '#fff'; G.stroke();
      }
      zone(id, bx - 1, by - 1, bw + 2, bh1 + 2, fn, tip);
    };

    // 1) HỆ (đa chọn)
    veRow('Hệ', L.el.length ? 'Đang chọn ' + L.el.length + '/' + nh : 'Chọn nhiều được', side ? rowH : rowH * 2 + 5, (rx, ry, rw, rh) => {
      if (side) {
        const wHe = (rw - gp * (nh - 1)) / nh;
        heL.forEach((e, i) => {
          const on = L.el.includes(e), E = EL[e];
          veO('le' + e, rx + i * (wHe + gp), ry, wHe, rh, on, E.l, E.c || GOLD, hinhBT(heBT(e)), '', INK, doi(() => bat(L.el, e)), { ten: 'Hệ ' + E.ten, cau: on ? 'Đang chọn. Chạm để bỏ' : 'Chạm để thêm vào bộ lọc (chọn nhiều hệ được)', ic: hinhBT(heBT(e)), snd: 'lat' });
        });
      } else {
        const cHe = Math.ceil(nh / 2), wHe = (rw - gp * (cHe - 1)) / cHe;
        heL.forEach((e, i) => {
          const col = i % cHe, row = (i / cHe) | 0, bx = rx + col * (wHe + gp), by = ry + row * (rowH + 5);
          const on = L.el.includes(e), E = EL[e];
          veO('le' + e, bx, by, wHe, rowH, on, E.l, E.c || GOLD, hinhBT(heBT(e)), E.ten, INK, doi(() => bat(L.el, e)), { ten: 'Hệ ' + E.ten, cau: on ? 'Đang chọn. Chạm để bỏ' : 'Chạm để thêm vào bộ lọc (chọn nhiều hệ được)', ic: hinhBT(heBT(e)), snd: 'lat' });
        });
      }
    });

    // 2) VAI TRÒ (đa chọn)
    veRow('Vai trò', L.vt.length ? 'Đang chọn ' + L.vt.length + '/' + VT_IDS.length : 'Chọn nhiều được', rowH, (rx, ry, rw, rh) => {
      const wVt = (rw - gp * (VT_IDS.length - 1)) / VT_IDS.length;
      VT_IDS.forEach((v, i) => {
        const V = VAI_TRO[v], on = L.vt.includes(v);
        veO('lv_' + v, rx + i * (wVt + gp), ry, wVt, rh, on, '#fff6dd', V.c, vtBT(v), V.ten, shade(V.c, -.22), doi(() => bat(L.vt, v)), { ten: V.ten, cau: V.mo + '. Chọn nhiều vai cùng lúc được', ic: vtBT(v), snd: 'lat' });
      });
    });

    // 3) QUÊ / LOẠI (đa chọn) & TRẠNG THÁI (Đã có / Chưa có)
    veRow(side ? 'Quê & có' : 'Quê, loại & sở hữu', '', rowH, (rx, ry, rw, rh) => {
      const gMid = 12, w6 = (rw - gp * 4 - gMid) / 6;
      const Bque = [
        ...[0, 1, 2].map(i => ({ id: 'l' + i, k: 'v' + i, t: QUE_NGAN[i], on: L.que.includes(i), ten: 'Quê ' + AREAS[i].ten, fn: () => bat(L.que, i) })),
        { id: 'l4', k: 'cau', t: 'Đố', on: L.que.includes(3), ten: 'Thú câu đố', fn: () => bat(L.que, 3) },
      ];
      Bque.forEach((b, i) => {
        veO(b.id, rx + i * (w6 + gp), ry, w6, rh, b.on, '#ffe9a3', GOLD, hinhBT(b.k), b.t, INK, doi(b.fn), { ten: b.ten, cau: b.on ? 'Đang chọn. Chạm để bỏ' : 'Chạm để thêm vào bộ lọc', ic: hinhBT(b.k), snd: 'lat' });
      });
      const xCo = rx + 4 * w6 + 3 * gp + gMid;
      [['co', 'tich', 'Đã có', '#dcebc4', '#57a84c'], ['chua', 'chua', 'Chưa có', '#f6d5cd', RED]].forEach(([val, k, t, bg, bo], i) => {
        const on = L.co === val;
        veO('l' + val, xCo + i * (w6 + gp), ry, w6, rh, on, bg, bo, hinhBT(k), t, INK, doi(() => { L.co = L.co === val ? '' : val; }), { ten: t, cau: on ? 'Đang chọn. Chạm để xem tất cả' : 'Chỉ hiện thú ' + t.toLowerCase(), ic: hinhBT(k), snd: 'lat' });
      });
    });

    // 4) SẮP XẾP (Mặc định / Lực chiến ↓ / Lực chiến ↑ / Cấp ↓)
    veRow('Sắp xếp', '', rowH, (rx, ry, rw, rh) => {
      const SX = [
        ['', hinhBT('trongdoi'), 'Mặc định', 'Đội đang dùng trước, sau đó cấp cao tới thấp'],
        ['lc', 'i_luc', 'Lực ↓', 'Xếp theo lực chiến từ cao xuống thấp'],
        ['lct', 'i_luc', 'Lực ↑', 'Xếp theo lực chiến từ thấp lên cao'],
        ['lv', 'i_cap', 'Cấp ↓', 'Xếp theo cấp độ từ cao xuống thấp, bằng cấp thì theo lực'],
      ];
      const wSx = (rw - gp * (SX.length - 1)) / SX.length;
      SX.forEach(([val, ic, t, cau], i) => {
        const on = L.xep === val;
        veO('sx_' + (val || 'mac'), rx + i * (wSx + gp), ry, wSx, rh, on, '#ffe9a3', GOLD, ic, t, INK, () => { L.xep = val; if (scr && scr.sc) scr.sc.y = 0; }, { ten: t, cau, ic, snd: 'lat' });
      });
    });

    // chân tờ: Bỏ lọc + Xong
    const by = y + h - footH + 4, bwX = Math.max(124, Math.min(180, W0 * .34)), bwOk = W0 - bwX - 10;
    btn('lx', X0, by, bwX, 42, 'Bỏ lọc', () => { ThuScr.loc = { el: [], que: [], co: '', vt: [], xep: ThuScr.loc.xep }; if (scr && scr.sc) scr.sc.y = 0; }, { k: 'loc', c: dang ? RED : '#8d8274', size: 15, dis: !dang, cau: dang ? scr.tenLoc() : 'Chưa chọn điều kiện lọc nào' });
    btn('loc_ok', X0 + bwX + 10, by, bwOk, 42, 'Xong (' + nKhop + ' dạng)', closeModal, { k: 'tich', c: '#2b7a6b', size: 16, f: 'd', cau: 'Đóng bảng lọc và xem ' + nKhop + ' dạng đang khớp' });
  });
  openModal(m);
}
/* Tờ câu đố: tên, câu đố và ý của nó đều để ngỏ, viết bằng lời. Phần còn lại bằng hình: đi tới bước nào (giải, đấu, về đội) ở góc trên, luật lệ là dãy nhãn, giữ tay thì đọc câu đủ */
function doSheet(id) {
  const c = CAU_DO[id], sp = SPECIES[id], E = EL[sp.el], v = S.own[id] ? 2 : S.cd[id] === 1 ? 1 : 0, gy = c.goi;
  const N = v === 1 ? [['{dich}{danh}{ban3}', 'Một mình kẻ địch đấu cả 3 đồng đội bên bạn'], ['{toc}×2', 'Lượt đi của kẻ địch tới nhanh gấp đôi'], ['{cap}' + doLv(S) + ' {do_}', 'Kẻ địch ở cấp ' + doLv(S) + ', đeo trang bị tương đương một đồng đội bên bạn'], ['{duyen}{suu}', 'Kẻ địch cũng nhận thưởng Sưu tập và Duyên bằng mức trung bình của 3 đồng đội bên bạn'], ['{lai}', 'Thua không mất gì, có thể đấu lại bất cứ lúc nào']]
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