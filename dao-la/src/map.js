// ===== Bản đồ, đảo đêm, Cây Đa và các tờ kèm theo. Ải, vùng, đêm, cành chưa mở vẫn xem trước được đủ =====
// nghĩa chỉ có ở mấy màn này, cùng lối với BTG ở bt.js
// chỗ đứng của các ô, theo phần của khoảng trống: [ngang, dọc]
const NODE = [[0, .9], [.34, .08], [.67, 1], [1, 0]], NODE_DA = [[0, 1], [.24, .5], [.5, .88], [.75, .3], [1, 0]];
function duong(pt) { G.save(); G.lineCap = 'round'; for (const [lw, c] of [[13, 'rgba(42,24,32,.75)'], [7, '#f3e2b8']]) { G.lineWidth = lw; G.strokeStyle = c; if (lw === 7) G.setLineDash([2, 13]); G.beginPath(); pt.forEach(([x, y], i) => { if (!i) G.moveTo(x, y); else { const [a, b] = pt[i - 1]; G.bezierCurveTo(a + (x - a) * .5, b, a + (x - a) * .5, y, x, y); } }); G.stroke(); } G.restore(); }
// khung chung: lối đi bên trái, bảng bên phải, dải phụ (hành trang, lực) nằm cùng hàng với nút tròn, ngay dưới bảng
function bdKhung() { const f = oFab(), w = clamp(W * .44, 340, 390), x = W - w - 8; return { x, y: 8, w, h: f.y - 16, sy: f.y, sw: f.x - 8 - x, sh: f.z, x0: 8, L: x - 8 }; }
// rải các ô vào khoảng trống, chừa hàng dưới cùng cho nút hỏi và dòng chữ
function bdRai(N, x0, L, le, top) { const z = Math.min(clamp(H * .215, 62, 104), (L - x0 - le * 2) / (N.length - 1) * .86), y0 = top + z * .57 + 5, y1 = H - 48 - 23 - z / 2; le = Math.max(le, z * .57 + 9); return [z, N.map(([a, b]) => [x0 + le + a * (L - x0 - le * 2), y0 + b * (y1 - y0)])]; }
// một ô ải: f [thú, nhánh], boss, open, done, on, cur, so (con số luôn hiện dưới ô). Tên chỉ hiện ở ô đang chọn, ô khác giữ tay là đọc được. Chưa mở thì vẫn là hình thật, hơi mờ, có ổ khoá nhỏ
function oAi(id, x, y, z, ten, f, o, fn) {
  const q = z * (o.boss ? 1.14 : 1) * (o.cur && !calm() ? 1 + .04 * Math.sin(now * .005) : 1), pf = petFxOf(f[0], f[1]), [c0, c1, c2, c3] = pf.c;
  if (o.on) rr(x - q / 2 - 5, y - q / 2 - 5, q + 10, q + 10, 20, GOLD, INK, 2.5); rr(x - q / 2 + 2, y - q / 2 + 5, q, q, 16, 'rgba(12,20,24,.45)'); rr(x - q / 2, y - q / 2, q, q, 16, o.boss ? '#5a1d2a' : PAPER, INK, 3.5);
  G.save(); G.beginPath(); G.roundRect(x - q / 2 + 3, y - q / 2 + 3, q - 6, q - 6, 13); G.clip();
  const rg = G.createRadialGradient(x, y, q * .08, x, y, q * .68); rg.addColorStop(0, '#fffef4'); rg.addColorStop(.52, o.open ? c3 : EL[SPECIES[f[0]].el].l); rg.addColorStop(1, o.open ? c1 : EL[SPECIES[f[0]].el].l);
  G.fillStyle = rg; G.fillRect(x - q, y - q, q * 2, q * 2);
  drawArt(G, f[0], f[1], x - q * .46, y - q * .44, q * .92, { anim: o.open ? 1 : 0, noFx: !o.open, bac: o.boss || f[1] ? 1 : 0, seed: x * .01 });
  if (!o.open) { G.fillStyle = 'rgba(70,92,100,.34)'; G.fillRect(x - q, y - q, q * 2, q * 2); } G.restore();
  rr(x - q / 2, y - q / 2, q, q, 16, null, o.boss ? GOLD : o.open && f[1] ? c0 : INK, 3.5);
  if (o.open && (o.boss || f[1]) && !calm()) {
    const tt = now * .001;
    for (let i = 0; i < (o.boss ? 4 : 2); i++) {
      const nh = Math.max(0, Math.sin(tt * (2.4 + i * .5) + pf.ph + i * 1.7)); if (nh < .2) continue;
      const ag = i * 1.65 + pf.ph + tt * .25; sao4(x + Math.cos(ag) * q * .56, y + Math.sin(ag) * q * .56, 3.5 + nh * 3.5, i % 2 ? c3 : c1, nh * .9, tt + i);
    }
  }
  if (!o.open) { const a = x + q * .4, b = y - q * .38; G.beginPath(); G.arc(a, b, 13, 0, 7); G.fillStyle = '#33454c'; G.fill(); G.lineWidth = 2.5; G.strokeStyle = INK; G.stroke(); ico(G, 'khoa', a - 9, b - 9.5, 18); }
  if (o.done) { G.save(); G.translate(x + q * .4, y - q * .4); G.rotate(.2); rr(-12, -12, 24, 24, 6, RED, INK, 2.5); G.strokeStyle = '#fff'; G.lineWidth = 4; G.beginPath(); G.moveTo(-6, 0); G.lineTo(-1, 5); G.lineTo(7, -5); G.stroke(); G.restore(); }
  if (o.vat) { const a = x - q / 2 + 2, b = y - q / 2 + 2; rr(a - 17, b - 15, 32, 32, 10, '#fff6dd', INK, 2.5); ico(G, o.vat, a - 14, b - 12, 26); }
  if (o.boss) ico(G, 'i_trum', x - 12, y - q / 2 - 14, 24); const t = o.so || (o.on ? ten : ''); if (t) { const nz = 13.5, nw = tw_(t, nz) + 16; rr(x - nw / 2, y + q / 2 + 2, nw, 21, 8, o.on ? INK : 'rgba(42,24,32,.82)'); tx(t, x, y + q / 2 + 12.5, nz, o.on ? '#ffe9a3' : '#fff', { al: 'center' }); } if (o.an != null) anRow(x - 28.5, y + q / 2 - 9, 18, o.an);
  zone(id, x - z / 2 - 8, y - z / 2 - 6, z + 16, z + 30, fn, { ten, cau: (o.boss ? 'Có trùm. ' : '') + (!o.open ? 'Chưa mở' : o.done ? 'Đã qua' : '') || null });
}
// nhãn nhỏ trên cảnh, s viết như bh(); trả về bề ngang
function bdChu(id, x, y, s, max, fn, o = {}) { const w = Math.min(max, bhW(s, 14) + 20), h = 32; rr(x, y, w, h, 11, o.c || 'rgba(20,34,42,.88)', INK, 2.5); bh(s, x + 10, y + h / 2, 14, o.col || '#f3e2b8', { max: w - 20, cau: o.cau }); if (fn) zone(id, x - 3, y - 7, w + 6, h + 14, fn, { ten: o.cau }); return w; }
/* dải phụ: hành trang, rồi thanh kéo co (xanh là lực đội mình, đỏ là lực địch), dưới là các hệ đánh đau nhất đội này và một ý thêm nếu có: them [dòng hình, câu đầy đủ].
   op: { eff: lực thực chiến dùng cho thanh kéo co và câu dễ/khó (khi vào đêm bị hạ), demHa: { i, tran, dlv } khi đội thật sự vượt mức ải đêm }.
   at null: ải chưa mở thì chỉ xem hành trang, không có nút vào trận */
function demHaSheet(i, P1, P1t) {
  const d = DEM[i], st = STAGES[i];
  const vuotCap = S.team.filter(id => S.own[id].lv > d.tran).map(id => tenCo(id) + ' (cấp ' + S.own[id].lv + ')');
  const vuotDo = S.team.filter(id => gearOf(S, id).some(g => g && g.lv > d.dlv)).map(id => tenCo(id));
  const lines0 = [
    'Cấp thú chỉ tính tối đa: cấp ' + d.tran + (vuotCap.length ? ' (đang vượt: ' + vuotCap.join(', ') + ')' : ' (đội chưa vượt cấp)'),
    'Cấp đồ chỉ tính tối đa: +' + d.dlv + (vuotDo.length ? ' (đồ vượt mức ở: ' + vuotDo.join(', ') + ')' : ' (đồ chưa vượt mức)'),
    'Duyên đôi giảm một nửa (50%), Sưu tập giữ nguyên (100%).',
    'Lực đội gốc của bạn là ' + P1 + '; khi vào ải đêm ' + st.ten + ' (tính theo giới hạn đêm) còn ' + P1t + '.',
  ];
  const cao = w => 66 + lines0.reduce((a, s) => a + lines(s, w - 42, 14).length * 20 + 8, 0);
  openModal(sheet(480, cao, 'Đêm: tính tới cấp ' + d.tran, (x, y, w) => {
    let q = y + 52;
    for (const s of lines0) {
      G.beginPath(); G.arc(x + 22, q + 9, 3.2, 0, 7); G.fillStyle = '#5b3f8c'; G.fill();
      q += para(s, x + 32, q, w - 48, 14, INK, { lh: 20 }) + 8;
    }
  }));
}
function bdDai(k, at, ve, P1, P2, foes, them, fill, op = {}) {
  panel(k.x, k.sy, k.sw, k.sh, { fill }); const x = k.x + 7 + nutHanh(k.x + 7, k.sy + 4, 48, at, ve) + 4, w = k.x + k.sw - 12 - x, eff = op.eff != null ? op.eff : P1, t1 = op.p1 != null ? op.p1 : eff, t2 = op.p2 != null ? op.p2 : P2, r = t1 / t2, ha = op.demHa, y1 = k.sy + (ha ? 11.5 : 17.5), y2 = k.sy + (ha ? 28.5 : 41);
  const d = {}, heL = heCo(), lu = op.luat || (at != null ? tranOf(S, at).luat : null); for (const f of foes) for (const e of heL) { const sp = SPECIES[f.id], m = elMul(e, sp.el, sp.el2); if (m > 1) d[e] = (d[e] || 0) + (f.boss ? 1.5 : 1) * (m >= 2 ? 1.5 : 1); } if (lu) { if (lu.el && heL.includes(lu.el)) d[lu.el] = (d[lu.el] || 0) + 1.25; if (lu.elM) for (const e in lu.elM) if (heL.includes(e)) { const p = lu.elM[e]; if (p > 0) d[e] = (d[e] || 0) + p / 20; else if (d[e]) d[e] = Math.max(0.05, d[e] + p / 25); } } const l = Object.keys(d).sort((a, b) => d[b] - d[a]).slice(0, 3);
  const w1 = tw_(P1, 14), w2 = tw_(P2, 14), bx = x + 23 + w1 + 5, bw = Math.max(24, w - 28 - w1 - w2 - 5), bh_ = ha ? 11 : 14, p = clamp(t1 / (t1 + t2), .1, .9), X = bx + bw * p, c2 = P1 <= P2 * .9 ? '#c8362c' : P1 >= P2 * 1.1 ? '#2d7a47' : INK; ico(G, 'i_luc', x, y1 - 10, 20); tx(P1, x + 23, y1, 14, '#276497'); tx(P2, x + w, y1, 14, c2, { al: 'right' });
  G.save(); G.beginPath(); G.roundRect(bx, y1 - bh_ / 2, bw, bh_, bh_ / 2); G.clip(); G.fillStyle = '#3f8fd0'; G.fillRect(bx, y1 - bh_, X - bx, bh_ * 2); G.fillStyle = '#d8573f'; G.fillRect(X, y1 - bh_, bw, bh_ * 2); G.fillStyle = 'rgba(255,255,255,.28)'; G.fillRect(bx, y1 - bh_ / 2 + 2, bw, 2.5); G.restore(); rr(bx, y1 - bh_ / 2, bw, bh_, bh_ / 2, null, INK, 2.2); G.fillStyle = INK; G.fillRect(bx + bw / 2 - 1, y1 + bh_ / 2, 2, 3.5); G.fillRect(bx + bw / 2 - 1, y1 - bh_ / 2 - 3.5, 2, 3.5); rr(X - 3.5, y1 - bh_ / 2 - 2.5, 7, bh_ + 5, 3.5, '#fff6dd', INK, 2);
  const zN = chuMin(12), t = !ha && them ? bhW(them[0], 13) + 6 : 0;
  bh('{len} Nên mang ' + l.map(e => '{' + heBT(e) + '}').join(''), x - 1, y2, ha ? zN : 13, INK, { max: Math.max(60, w - t) });
  if (ha) {
    const haT = 'Đêm: tính tới cấp ' + ha.tran, haW = Math.min(w, tw_(haT, zN) + 14), px = x + w - haW, y3 = k.sy + 46.5, py = y3 - 9.5;
    rr(px, py, haW, 19, 7.5, '#d8d0ee', '#5b3f8c', 1.6);
    tx(haT, px + haW / 2, y3, zN, '#3c2966', { al: 'center', max: haW - 8 });
  } else if (them) bh(them[0], x + w, y2, 13, INK, { al: 'right', cau: them[1] });
  const cau = 'Lực chiến đội ' + P1 + (eff !== P1 ? ' (vào đêm ' + eff + ')' : '') + ', địch ' + P2 + (r > 1.05 ? ', dễ thở. ' : r > .85 ? ', ngang cơ. ' : ', khó đấy. '); goi(x - 4, k.sy, w + 8, 24, cau.slice(0, -2), 'Thanh nghiêng về bên nào thì bên đó mạnh hơn', 'i_luc');
  zone('luc', x - 2, k.sy, w + 6, k.sh, () => toast(cau + l.map(e => { const kh = [...new Set(foes.filter(f => elMul(e, SPECIES[f.id].el, SPECIES[f.id].el2) > 1).map(f => tenThu(f.id, f.evo)))], loi = lu && (lu.el === e || lu.elM && lu.elM[e] > 0); return 'Hệ ' + EL[e].ten + (kh.length ? ' khắc ' + kh.join(', ') + (loi ? ' và được lợi luật ' + lu.ten : '') : loi ? ' được lợi luật ' + lu.ten : ''); }).join('. ')));
  zone('luc1', x - 2, k.sy, 25 + w1 + 4, 28, () => lucSheet('Lực chiến đội', lucChienDoiPhan(teamUnits(S), sucDoi(S)), 'Lực chiến đội giữ nguyên trên mọi bản đồ.'), { ten: 'Lực chiến đội ' + P1, cau: 'Chạm để xem chi tiết phần cộng', ic: 'i_luc' });
  zone('luc2', x + w - w2 - 4, k.sy, w2 + 8, 28, () => lucSheet('Lực chiến địch', lucChienDoiPhan(foes), 'Tổng lực chiến của đội hình địch trong trận này.'), { ten: 'Lực chiến địch ' + P2, cau: 'Chạm để xem chi tiết lực chiến của địch', ic: 'i_luc' });
  if (ha) { const haT = 'Đêm: tính tới cấp ' + ha.tran, haW = Math.min(w, tw_(haT, zN) + 14); zone('demha', x + w - haW - 3, k.sy + 34, haW + 6, 26, () => demHaSheet(ha.i, P1, eff), { ten: haT, cau: 'Chạm để xem mức tính cấp thú, đồ và duyên ở ải đêm này', ic: 'i_dem' }); }
}

// ---- Phần thưởng: không chép số, mà cho hàm kết toán thật chạy thử trên một bản nháp rồi đọc ra phần chắc có và phần hên xui ----
const BD_THUONG = [['xu', 'xu', 'xu'], ['ho', 'ho', 'hổ phách'], ['ao', 'ao', 'món đồ'], ['mai', 'mai', 'đá mài'], ['qua', 'tui', 'quà quê']], bdNho = new Map();
function bdChay(at, sua, tk) {
  const foes = tranOf(S, at).foes(), chay = (j, v) => { let n = 0; const T = newSave(); for (const id of S.team) { addThu(T, id, 1); T.team.push(id); } sua(T); const o = settle(T, at, true, foes, () => n++ === j ? v : .9999, tk); return { xu: o.xu, ho: o.ho, mai: o.mai, ao: o.gear.length, q: o.gear.length ? Math.min(...o.gear.map(g => g.q)) : 0, qua: o.qua.length, exp: o.exp[0].gain, n }; };
  const chac = chay(-1), may = {}; for (let j = 0; j < chac.n; j++) { const c = chay(j, 0); for (const [k] of BD_THUONG) if (c[k] > chac[k]) { let a = 0, b = 1; for (let i = 0; i < 8; i++) { const m = (a + b) / 2; if (chay(j, m)[k] > chac[k]) a = m; else b = m; } may[k] = { n: c[k] - chac[k], p: Math.round((a + b) * 50), q: c.q }; } } return { chac, may };
}
// { dau: lần đầu, lai: đánh lại, an: thêm cho mỗi ấn mới (ải đêm) }
function bdThuong(at) {
  const da = at.canh, dem = at.dem, k = JSON.stringify(at) + S.team.includes('heo'); if (bdNho.has(k)) return bdNho.get(k); const r = {}, luoi = (ten, f) => { let v; Object.defineProperty(r, ten, { get: () => v || (v = f()) }); }, tk = { guc: 1, vong: 99, koBong: 0, cuoi: 1, te: 0, day: 0 };
  if (dem != null) { const f = (v, t) => bdChay(at, T => { T.moc = MOC_AN.length; T.dem[dem] = v; }, Object.assign({}, tk, t)); luoi('dau', () => f(0)); luoi('lai', () => f(7)); luoi('an', () => { const a = f(1, { guc: 0 }).chac; return { xu: a.xu - r.lai.chac.xu, mai: a.mai - r.lai.chac.mai }; }); }
  else { const f = m => bdChay(at, T => { T.clear = da ? STAGES.length : m ? at : STAGES.length; T.tang = da ? da - m : 0; }); luoi('dau', () => f(1)); luoi('lai', () => f(0)); } bdNho.set(k, r); return r;
}
// các dòng của một bảng thưởng: [khoá hình, chắc có mấy, thêm mấy, mấy phần trăm, câu đầy đủ, bậc đồ thấp nhất]
const bdDong = t => { const D = [['exp', t.chac.exp, 0, 0, t.chac.exp + ' kinh nghiệm mỗi đồng đội, thú ngồi nhà nhận nửa']]; for (const [k, , ten] of BD_THUONG) { const n = t.chac[k], m = t.may[k], q = k === 'ao' ? n ? t.chac.q : m ? m.q : 1 : 1, tn = q > 1 ? 'đồ ' + QUAL[q].ten + ' trở lên' : ten, kh = k === 'qua' ? 'tui' : k === 'ao' ? 'do' : k; if (n || m) D.push([kh, n, m ? m.n : 0, m ? m.p : 0, n ? n + ' ' + tn + (m ? ', ' + m.p + '% thêm ' + m.n : '') : m.p + '% có ' + m.n + ' ' + tn, q]); } return D; };
// ô thưởng nhỏ ngay trong bảng: chạm thì mở tờ đủ. moi: chưa qua lần nào. Hình ở mép trên: hộp quà là thưởng lần đầu, mũi tên vòng là đánh lại
function bdOThuong(x, y, w, h, at, moi) {
  const t = bdThuong(at)[moi ? 'dau' : 'lai'], l = BD_THUONG.filter(([k]) => t.chac[k] || t.may[k]), rong = w > 200, k0 = moi ? 'qua' : 'lai', xem = () => thuongSheet(at); rr(x, y, w, h, 11, isP('tg') ? '#e0cb9c' : moi ? '#ffe9b0' : '#ecdcb8', moi ? '#c98412' : INK, 2.5);
  const chu = l.map(([k]) => t.chac[k] ? String(t.chac[k]) : t.may[k].p + '%'), nhan = (X, Y) => { rr(X - 13, Y - 12, 26, 24, 9, moi ? '#fff6dd' : '#7b6a5c', INK, 2.2); ico(G, hinhBT(k0), X - 9, Y - 9, 18); };
  if (rong) { const z = 20, sz = 13.5, rg = l.map((_, i) => z + 3 + tw_(chu[i], sz)), X0 = x + 24, gap = l.length > 1 ? (w - 34 - rg.reduce((a, c) => a + c, 0)) / (l.length - 1) : 0, k = gap < 3 ? (w - 34 - 3 * (l.length - 1)) / (w - 34 - gap * (l.length - 1)) : 1; let X = X0; l.forEach(([q, ic], i) => { const Y = y + h / 2; ico(G, ic, X, Y - z * k / 2, z * k, '#c98a45'); tx(chu[i], X + (z + 3) * k, Y, sz * k, t.chac[q] ? INK : '#6b5650'); X += rg[i] * k + Math.max(3, Math.min(gap, 34)); }); nhan(x + 4, y + h / 2); }
  else { const cot = w > 168 ? 3 : 2, hang = Math.ceil(l.length / cot), y0 = y + 12, lh = (h - 15) / hang, z = Math.min(18.5, lh - 2), cw = (w - 8) / cot; l.forEach(([q, ic], i) => { const A = x + 6 + (i % cot) * cw, Y = y0 + lh * ((i / cot | 0) + .5); ico(G, ic, A, Y - z / 2, z, '#c98a45'); tx(chu[i], A + z + 2.5, Y, 13, t.chac[q] ? INK : '#6b5650', { max: cw - z - 3 }); }); nhan(x + w / 2, y); }
  zone('tg', x - 2, y - 2, w + 4, h + 4, xem, { ten: tenBT(k0), cau: 'Chạm để xem đủ thưởng và thứ được mở' });
}

// ---- Qua rồi thì mở ra gì ----
// bdMo: mỗi thứ là [hình, tên ngắn, mã bảo vật, câu đầy đủ, 1 nếu chỉ là ải hay cành kế tiếp (nhìn lối đi là thấy, bảng khỏi nói)]
// con nào bắt đầu ra chơi trốn tìm khi vừa tới ải i: hỏi thẳng luật trốn tìm
const bdRa = i => { const a = STAGES[i].a, f = c => c < a * 4 ? [] : Object.keys(tronAi({ clear: c, own: {} }, a)), cu = f(i - 1); return f(i).filter(id => !cu.includes(id)); };
function bdMo(at) {
  const D = []; if (at.canh) { const n = at.canh; for (const k of B_IDS) if (BAU[k].canh === n) D.push([k, BAU[k].ten, k, 'Bảo vật ' + BAU[k].ten]); D.push(['thap', 'Cành ' + (n + 1), 0, 'Leo tiếp cành ' + (n + 1), 1]); if (n % 5 === 0) { const l = canhOf(n + 1).luat; D.push([bdTroi(l), l.ten, 0, 'Trời đổi sang ' + l.ten.toLowerCase() + ': ' + lc(l.mo)]); } return D; }
  const i = at, st = STAGES[i], sau = STAGES[i + 1]; if (sau) D.push(sau.a !== st.a ? [AREAS[sau.a].ic, AREAS[sau.a].ten, 0, 'Vùng ' + AREAS[sau.a].ten + ', từ ải ' + sau.ten] : ['dat', sau.ten, 0, 'Ải ' + sau.ten, 1]); if ((st.a + 1) * 4 === i + 1) D.push(['trang', AREAS[st.a].ten, 0, 'Đảo đêm ở ' + AREAS[st.a].ten]); if (DA_MO === i + 1) D.push(['thap', 'Cây Đa', 0, 'Cây Đa, leo từ cành 1']); for (const k of B_IDS) if (BAU[k].mo === i + 1) D.push([k, BAU[k].ten, k, 'Bảo vật ' + BAU[k].ten]); return D;
}
const bdTroi = l => l.el || (l.nang ? 'no' : 'tim');
/* những thứ mở ra khi qua: hình ổ khoá mở, rồi từng nhãn, đầy hàng thì xuống hàng, hết chỗ thì ghi còn mấy thứ. bot: bỏ thứ hiển nhiên. gon: bảng chật, chạm đâu cũng mở tờ đủ. Trả về y kế tiếp */
function bdMoRa(at, x, y, w, het, bot, gon) {
  const D = bdMo(at).filter(d => !(bot && d[4])), h = 27, kc = 4, hang = Math.floor((het - y + kc) / (h + kc)); if (!D.length || hang < 1) return y; hinh('mo', x, y + 1, 24, 'Qua ' + (at.canh ? 'cành' : 'ải') + ' này thì mở'); let X = x + 31, r = 0;
  for (let i = 0; i < D.length; i++) {
    const [ic, t, k, cau] = D[i], cw = Math.min(w - 31, tw_(t, 13.5) + 39), het_ = r === hang - 1 && i < D.length - 1 ? 32 : 0; if (X + cw + het_ > x + w + 1 && X > x + 31) { if (r === hang - 1) { tx('+' + (D.length - i), X + 4, y + h / 2, 14, '#5d4a48'); goi(X, y, 28, h, D.slice(i).map(d => d[3]).join(', ')); break; } r++; X = x + 31; y += h + kc; i--; continue; }
    rr(X, y, cw, h, 9, '#fff6dd', k ? '#c98412' : INK, 1.8); ico(G, ic, X + 6, y + 3, 21, '#e6c497'); tx(t, X + 31, y + h / 2, 13.5, INK, { max: cw - 38 }); if (k && !gon) zone('bv' + k, X - 2, y - 8, cw + 4, h + 16, () => bdBau(k), { ten: cau }); else goi(X, y - 3, cw, h + 6, cau, null, ic); X += cw + 5;
  }
  if (gon) zone('gon', x - 4, y - 5, w + 8, h + 10, () => thuongSheet(at)); return y + h + 6;
}
// hàng mặt mấy con ra chơi trốn tìm: hình trốn tìm, hình vùng, rồi từng khuôn mặt, chưa có thì nhạt. z: cạnh khuôn mặt
function bdRaMat(ds, a, x, y, z, w, ma, ve, luc) {
  const h = Math.min(27, z * .8), cau = luc + ' thì các thú này ra chơi trốn tìm ở ' + AREAS[a].ten; hinh('tron', x - 1, y + (z - h) / 2, h, cau); hinh('v' + a, x + h + 2, y + (z - h) / 2, h, cau); const X = x + h * 2 + 12, q = Math.min(z, (w - h * 2 - 6) / ds.length - 6);
  ds.forEach((id, k) => { const A = X + k * (q + 6), B = y + (z - q) / 2; mat(id, 0, A, B, q, { toi: !S.own[id], v: S.own[id] ? '#57a84c' : INK }); zone(ma + id, A - 3, B - 4, q + 6, q + 8, () => go(new Detail(id, ve)), { ten: tenThu(id, 0), cau: S.own[id] ? 'Đã có' : 'Chưa có' }); }); return y + z + 7;
}
// ý ngắn về trùm, đứng cạnh tên ải
const bdTrum = foes => { const b = foes.find(u => u.boss); return '{mau}×' + so(r2(b && b.hpm || 1)) + '  {f_te}{f_ngu}50%'; };
// dấu ở góc phải đầu bảng: đã qua hay còn khoá; đang chờ đánh thì để trống, nút đỏ bên dưới đã nói rồi
function bdDau_(x, y, moi, mo) { if (!moi) hinh('tich', x - 25, y - 12.5, 25, 'Đã qua'); else if (!mo) hinh('khoa', x - 25, y - 13.5, 26); }
// ải, đêm hay cành này còn thiếu gì: '' là vào được. Trả về [chữ trên nút, câu nói thêm]
function bdThieu(at) {
  if (at.canh) { const nx = S.tang + 1; if (S.clear < DA_MO) return ['Qua ' + STAGES[DA_MO - 1].ten, 'Cây Đa mở sau ải ' + STAGES[DA_MO - 1].ten + ', giờ mới qua ' + S.clear + '/' + DA_MO + ' ải']; return at.canh > nx ? ['Leo cành ' + (at.canh - 1), 'Đang ở cành ' + nx + ', leo thêm ' + (at.canh - nx) + ' cành nữa là tới đây'] : ''; }
  if (at.dem != null) { const b = STAGES[at.dem].a * 4 + 3; return demMo(S, at.dem) ? '' : ['Hạ trùm ' + STAGES[b].ten, 'Hạ trùm ' + STAGES[b].ten + ' ban ngày thì đêm ở ' + AREAS[STAGES[b].a].ten + ' mở, còn ' + (b + 1 - S.clear) + ' ải']; }
  return at <= S.clear ? '' : ['Qua ' + STAGES[at - 1].ten, at - S.clear > 1 ? 'Đang ở ' + STAGES[S.clear].ten + ', qua thêm ' + (at - S.clear) + ' ải nữa là tới đây' : 'Ải ' + STAGES[at - 1].ten + ' đang mở, qua là tới đây'];
}
// nút chính: vào được thì đánh, chưa thì ổ khoá và chỗ còn thiếu. k: 'danh' hay 'lai'
function bdNut(x, y, w, at, chu, k, c) { const t = bdThieu(at); if (t) btn('fight', x, y, w, 46, t[0], null, { k: 'khoa', chu: 1, is: 26, size: 15.5, dis: 1, why: t[1] }); else { const q = laiDaQua(S, at) ? Math.round(laiMuc(S, at) * 100) + '%' : ''; btn('fight', x, y, w, 46, chu, () => vaoTran(at), { k, is: 34, size: 18, f: 'd', c, so: q, cau: q ? 'Đánh lại nhận ' + q + ' xu, hổ phách, đá mài và tỉ lệ rơi đồ (kinh nghiệm, quà quê giữ nguyên)' : null }); } }

// tờ đủ: lần đầu, đánh lại, mở ra gì và cách mở
function thuongSheet(at) {
  const da = at.canh, dem = at.dem, st = da ? canhOf(da) : STAGES[dem != null ? dem : at], T = bdThuong(at), moi = da ? da > S.tang : dem != null ? !S.dem[dem] : at >= S.clear, thieu = bdThieu(at), ve = da ? () => new DaScr(da) : dem != null ? () => new MapScr(dem, 1) : () => new MapScr(at), tier = da || dem != null ? 2 : st.a, bo = Object.keys(SETS).filter(k => SETS[k].a <= tier);
  openModal(sheet(da ? 690 : 784, 318, st.ten, (x, y, w, h) => {
    { let X = x + 26 + tw_(st.ten, 21, 'd'); for (const k of [dem != null ? 'dem' : '', st.boss ? 'trum' : '']) if (k) { hinh(k, X, y + 13, 26); X += 32; } }
    // hai bảng thưởng: lần đầu, đánh lại. Con số đậm là chắc có, xúc xắc là phần hên xui
    const c = (w - 48) * (da ? .345 : .295), c3 = w - 48 - c * 2, y0 = y + 48, hb = h - 48 - 46;
    [[T.dau, 'qua', dem != null ? 'Thắng lần đầu' : 'Qua lần đầu', moi], [T.lai, 'lai', 'Đánh lại', !moi]].forEach(([t, k, ten, on], i) => {
      const X = x + 16 + i * (c + 8), D = bdDong(t), xong = !i && !moi; rr(X, y0, c, hb, 12, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 4 : 2); rr(X + 9, y0 + 8, 34, 32, 10, i ? '#7b6a5c' : '#ffe9b0', INK, 2.2); hinh(k, X + 13, y0 + 11, 26, ten); if (xong) hinh('tich', X + 26, y0 + 27, 17, 'Đã nhận');
      bh('{exp}' + D[0][1], X + 54, y0 + 24, 17, INK, { cau: D[0][4] }); const L = D.slice(1), lh = Math.min(30, (hb - 50) / L.length); G.fillStyle = 'rgba(42,24,32,.16)'; G.fillRect(X + 10, y0 + 45, c - 20, 2);
      L.forEach(([k2, n, n2, p, cau, q], j) => { const Y = y0 + 49 + lh * (j + .5), z = Math.min(24, lh - 1); ico(G, hinhBT(k2), X + 12, Y - z / 2, z, '#c98a45'); const a = n ? INK : '#6b5650'; tx(n || n2, X + 42, Y, 15, a); if (q > 1) { const ws = saoBac(q, X + 58, Y, 14); if (q < QUAL_MAX) tx('+', X + 60 + ws, Y, 14, a); } if (p) { if (n) tx('+' + n2, X + c - 74, Y, 13.5, '#6b5650', { al: 'right' }); bh('{xx}' + p + '%', X + c - 11, Y, 13.5, '#6b5650', { al: 'right', goi: 0 }); } goi(X + 6, Y - lh / 2, c - 12, lh, cau, null, hinhBT(k2)); });
    });
    { const Y = y + h - 23, W1 = c * 2 + 8, nua = '{nha}{exp}½'; bh('{i_ao}' + bo.map(k => SETS[k].ten).join(', '), x + 16, Y, 13, '#5d4a48', { f: 'x', max: da ? w - 90 : W1, cau: 'Đồ rơi thuộc các bộ: ' + bo.map(k => SETS[k].ten).join(', ') }); bh(nua, x + w - 18, Y, 13.5, '#5d4a48', { al: 'right', cau: 'Con ngồi nhà nhận nửa kinh nghiệm' }); }
    const X = x + 32 + c * 2, het = y + h - 38; let q = y0; if (thieu) { ico(G, 'khoa', X - 2, q - 1, 24); lines(thieu[1], c3 - 30, 13.5, 'x').forEach(t => { tx(t, X + 28, q + 10, 13.5, '#8e2320'); q += 18; }); q += 9; }
    if (dem != null) {
      // ba ấn của ải này, mỗi ấn sau ấn đầu cho thêm chút xu và đá mài
      const co = S.dem[dem], cw = (c3 - 16) / 3, ha = 66; AN.forEach((t, k) => { const A = X + k * (cw + 8), on = co >> k & 1, kh = ['cup', 'song', 'vd'][k]; rr(A, q, cw, ha, 12, on ? '#fff6dd' : '#e2d8c4', on ? GOLD : INK, on ? 3.5 : 2); if (k === 2) bh('{vd}' + DEM[dem].vong, A + cw / 2, q + ha / 2, 24, INK, { al: 'center', goi: 0, max: cw - 16 }); else ico(G, hinhBT(kh), A + cw / 2 - 18, q + ha / 2 - 18, 36); an(A + cw - 8, q + 8, 22, on); goi(A, q, cw, ha, t + (k === 2 ? ' trong ' + DEM[dem].vong + ' lượt' : ''), on ? 'Đã lấy ấn này' : 'Chưa lấy, mỗi ấn lấy một lần', hinhBT(kh)); }); q += ha + 12;
      bh('{son}  {xu}+' + T.an.xu + '  {mai}+' + T.an.mai, X, q + 10, 15.5, INK, { max: c3, cau: 'Mỗi ấn sau ấn đầu: +' + T.an.xu + ' xu, +' + T.an.mai + ' đá mài' }); q += 34; btn('moc', X, q, c3, 46, 'Quà theo mốc ấn', demSheet, { k: 'son', so: soAn(S) + '/' + STAGES.length * 3, c: '#5b3f8c', size: 15 }); return;
    }
    const z = 40, ra = da ? [] : bdRa(at), sau = !da && at + 1 < STAGES.length ? bdRa(at + 1) : []; if (ra.length) q = bdRaMat(ra, st.a, X, q, z, c3, 'rm', ve, 'Tới ải này') + 5; q = bdMoRa(at, X, q, c3, het); if (sau.length && q + z < het) { q += 5; hinh('mo', X, q + 8, 24, 'Qua ải này thì mở'); bdRaMat(sau, STAGES[at + 1].a, X + 31, q, z, c3 - 31, 'rs', ve, 'Qua ải này'); }
  }));
}
// tờ của một bảo vật làng, đọc được cả khi chưa có
function bdBau(k) {
  const d = BAU[k], s = d.cach + '. Đủ ' + d.du + ' ' + d.dv + ' thì nổi lên.', co = bauMo(S, k), cao = w => lines(s, w - 128, 14).length * 19.4 + lines(d.ta, w - 128, 13.5).length * 18.6;
  openModal(sheet(480, w => (co ? 132 : 162) + Math.max(58, cao(w) + 8), d.ten, (x, y, w, h) => {
    veKhungVat(x + 16, y + 48, 84, 84, bacBau(k), mauBau(k), { c2: BAU_STYLE[k].c2, noi: 1, tat: !co, nen: co ? null : '#d9cfb9', r: 14, seed: B_IDS.indexOf(k) + 2 }, (dy, sc) => {
      G.save(); if (!co) G.globalAlpha = .65; G.translate(x + 58, y + 90 + dy); G.scale(sc, sc); ico(G, k, -36, -36, 72); G.restore();
    });
    let q = y + 48; q += veNhanAp(x + 112, q, w - 130, d, 0, 0) + 6; bh(bhHT(d), x + 112, q + 14, 18, INK, { max: w - 130, cau: moHT(d) }); q += 34; q += para(s, x + 112, q, w - 130, 14, INK) + 6; para(d.ta, x + 112, q, w - 130, 13.5, '#5d4a48'); if (co) hinh('tich', x + 26 + tw_(d.ten, 21, 'd'), y + 13, 25, 'Có rồi, chọn ở Hành trang'); else bh('{khoa}' + bauDk(k), x + 16, y + h - 26, 14.5, '#8e2320', { max: w - 40, cau: bauDk(k) + ' thì có' });
  }));
}
// bộ đệm tính sẵn cho bảng thông tin ải (tránh gọi foesFor/lucChienDoi/powerOfT/teamUnits 60 lần/giây khi kéo đảo 3D hoặc Cây Đa)
const _bdInfC = new Map();
function bdInfCache(key, fn) {
  let gKey = '';
  for (let i = 0; i < S.team.length; i++) {
    const id = S.team[i], o = S.own[id], gs = gearOf(S, id);
    gKey += id + ':' + (o ? o.lv + ',' + o.evo : '') + ':';
    for (let j = 0; j < gs.length; j++) if (gs[j]) gKey += gs[j].id + '.' + gs[j].lv + '.' + gs[j].q + ',';
    gKey += ';';
  }
  const ht = S.ht, k = key + '|' + S.clear + '|' + S.tang + '|' + gKey + '|' + Object.keys(S.own).length + '|' + (ht && ht.qua ? ht.qua.join(',') : '') + ':' + (ht && ht.bau || '');
  let v = _bdInfC.get(k);
  if (!v) { if (_bdInfC.size > 48) _bdInfC.clear(); v = fn(); _bdInfC.set(k, v); }
  return v;
}
// bộ đệm gradient vignette của đảo 3D
let _mapGradK = '', _mapGrad = null;
function mapGrad(D, vx, vy, vw, vh) {
  const k = D + '|' + vx + '|' + vy + '|' + vw + '|' + vh;
  if (_mapGradK === k && _mapGrad) return _mapGrad;
  _mapGradK = k;
  if (D) {
    const vg = G.createRadialGradient(vx + vw * .5, vy + vh * .5, Math.min(vw, vh) * .28, vx + vw * .5, vy + vh * .5, Math.max(vw, vh) * .72);
    vg.addColorStop(0, 'rgba(10,16,44,0)'); vg.addColorStop(1, 'rgba(4,8,26,.42)');
    return _mapGrad = vg;
  }
  const sg = G.createRadialGradient(vx + vw * .18, vy + vh * .05, 8, vx + vw * .18, vy + vh * .05, vw * .55);
  sg.addColorStop(0, 'rgba(255,248,208,.22)'); sg.addColorStop(1, 'rgba(255,240,180,0)');
  return _mapGrad = sg;
}
// màn cao còn chỗ: ghi luôn bị động của cả ba con; chật thì chỉ ghi tên, chạm vào là đọc đủ. t: dòng đầu, bỏ trống cũng được
const _bnNho = new Map();
function bangNet(us, x, y, w, het, t) {
  const bk = us.map(u => u.id + u.evo).join(',') + '|' + Math.round(w);
  let L = _bnNho.get(bk);
  if (!L) { if (_bnNho.size > 64) _bnNho.clear(); L = us.map(u => lines(netMo(u.id, u.evo, 1), w - 38, 12.8)); _bnNho.set(bk, L); }
  const dau = t ? 21 : 0, du = dau + L.reduce((a, l) => a + Math.max(36, 20 + l.length * 16.5) + 5, 0) <= het - y; if (!du && het - y < dau + us.length * 25) return y; if (t) { bh(t, x, y + 8, 13, '#5d4a48', { f: 'b' }); y += dau; }
  const rh = Math.min(36, (het - y) / us.length); us.forEach((u, k) => { const nt = netOf(u.id, u.evo), l = L[k], ten = tenThu(u.id, u.evo); if (!du) { const z = rh - 4; mat(u.id, u.evo, x, y, z, { lw: 2 }); goi(x - 2, y, z + 4, z, ten); hinh('net', x + z + 7, y + z / 2 - 10, 20); tx(nt.ten, x + z + 32, y + z / 2, 14, '#4b3a3c', { max: w - z - 56 }); veDauAp(x + w - 12, y + z / 2, apInfo(nt, 1).phe, 4); zone('bn' + k, x + z + 4, y - 2, w - z - 4, rh, () => moNetDich(u.id, u.evo, 1), { ten: nt.ten, cau: ten + '. Áp dụng: ' + apInfo(nt, 1).ten }); y += rh; return; } mat(u.id, u.evo, x, y, 30, { lw: 2 }); goi(x - 2, y - 2, 34, 34, ten); tx(nt.ten, x + 38, y + 8, 13.5, RED, { max: w - 62 }); veDauAp(x + w - 12, y + 8, apInfo(nt, 1).phe, 4); l.forEach((s, i) => tx(s, x + 38, y + 24 + i * 16.5, 12.8, '#4b3a3c', { f: 'b' })); zone('bn' + k, x + 36, y - 2, w - 36, Math.max(36, 20 + l.length * 16.5), () => moNetDich(u.id, u.evo, 1), { ten: nt.ten, cau: ten + '. Áp dụng: ' + apInfo(nt, 1).ten }); y += Math.max(36, 20 + l.length * 16.5) + 5; }); return y;
}
function hangDich(us, x, y, cw, ch, ve, khe = 8) { us.forEach((u, k) => { const X = x + k * (cw + khe); thuCard(X, y, cw, ch, { id: u.id, evo: u.evo, boss: u.boss, lv: u.lv }, { bare: 1, lc: cw >= 62 ? lucChien(u) : 0 }); if (S.own[u.id]) tick(X + cw - 22, cw >= 62 ? y + 22 : y + ch - 22); zone('fd' + k, X - 2, y - 4, cw + 4, ch + 6, () => dichSheet(u, ve, us.length === 3 ? k : null), { ten: tenThu(u.id, u.evo), cau: 'Cấp ' + u.lv + (u.boss ? ', trùm' : '') + (S.own[u.id] ? ', đã có' : '') }); }); }
// hàng đầu của bảng: ba con địch và ô thưởng. Đủ cao cho thẻ địch to thì ô thưởng nằm riêng một hàng bên dưới. duoi: chỗ phải chừa cho phần sau, nua: chừa thêm khi dùng thẻ to. Trả về y kế tiếp
function bdDau(us, x, y, w, het, duoi, at, moi, ve, nua = 0) {
  { const cw = Math.min(112, (w - 16) / 3, (het - y - 58 - duoi - nua) / 1.04), ch = cw * 1.04; if (cw >= 84) { hangDich(us, x, y, cw, ch, ve, (w - cw * 3) / 2); bdOThuong(x, y + ch + 9, w, 40, at, moi); return y + ch + 58; } }
  const cw = Math.min((w - 24 - 112) / 3, Math.max(50, het - y - duoi) / 1.04), ch = cw * 1.04, X = x + cw * 3 + 24, ho = Math.max(ch - 2, x + w - X > 168 ? 55 : 70); hangDich(us, x, y, cw, ch, ve); bdOThuong(X, y + 4, x + w - X, ho, at, moi); return y + Math.max(ch + 8, ho + 9);
}
// xem trước một con địch: chỉ số, đồ đeo, bị động, bốn kỹ năng, và lối sang trang đủ của nó
function dichSheet(u, ve, cho) { // cho: nó đứng chỗ nào, cùng số với con nào đội mình thì đối mặt con đó
  const sp = SPECIES[u.id], nt = netOf(u.id, u.evo), sn = { y: 0 }, g = (u.gears || []).filter(Boolean), s = statsOf(u.id, u.lv, u.evo, u.gears || []), hp = Math.round(s.hp * (u.hpm || 1)), ten = tenThu(u.id, u.evo), gq = g.length ? Math.min(...g.map(k => k.q)) : 0, gl = g.length ? Math.min(...g.map(k => k.lv)) : 0;
  openModal(sheet(Math.min(760, W - 24), 372, ten, (x, y, w, h) => {
    // cạnh tên: cấp, hệ, trùm, đồ đang đeo; sát nút đóng: chỗ nó đứng và con mình sẽ đối mặt
    let X = x + 28 + tw_(ten, 21, 'd'); X += nhanCap(X, y + 15, u.lv, 15, { c: u.boss ? RED : INK, v: u.boss ? GOLD : null, boss: u.boss }) + 9; hinh(sp.el, X, y + 13.5, 26); X += 33; if (u.boss) { hinh('trum', X, y + 13, 26); X += 33; } if (g.length) { const wa = bh('{i_ao}' + g.length, X, y + 27, 15, INK, { goi: 0 }) + 8, ws = saoBac(gq, X + wa, y + 27, 15) + 8, wb = bh('{bua}+' + gl, X + wa + ws, y + 27, 15, INK, { goi: 0 }); goi(X - 4, y + 8, wa + ws + wb + 8, 38, 'Đeo ' + g.length + ' món ' + QUAL[gq].ten + ' +' + gl); }
    if (S.team[cho]) { const A = x + w - 128, id = S.team[cho], cau = 'Đứng ' + CHO_TEN[cho].toLowerCase() + ', đối mặt ' + tenCo(id); ico(G, 'i_cho' + cho, A, y + 13, 27); mat(id, S.own[id].evo, A + 34, y + 11, 30, { lw: 2 }); goi(A - 4, y + 5, 74, 42, cau, 'Chỗ đứng giờ chưa tính vào trận', 'i_cho' + cho); }
    const a = 112, a0 = x + 26, y1 = y + 48; thuCard(a0, y1, a, a * 1.02, { id: u.id, evo: u.evo, boss: u.boss }, { bare: 1, el: 0 }); if (S.own[u.id]) hinh('tich', a0 + a - 20, y1 + a * 1.02 - 20, 25); else hinh('chua', a0 + a - 20, y1 + a * 1.02 - 20, 25);
    vaiPill('dvt', x + 18, y1 + a * 1.02 + 5, vaiTroOf(u.id, u.evo), { h: 22, size: 12, max: 134 });
    const lcD = lucChien(u), lcDP = lucChienPhan(u), y2 = y1 + a * 1.02 + 31, lh = Math.min(25, (y + h - 88 - y2) / 3); [['mau', hp], ['toc', s.spd], ['cong', s.atk], ['phep', s.mag], ['giap', s.def], ['khang', s.res]].forEach(([k, v], i) => { const A = x + 18 + (i % 2) * 68, B = y2 + lh * ((i / 2 | 0) + .5); hinh(k, A, B - 10, 20); tx(v, A + 24, B, 14, INK, { max: 42 }); });
    { const ly = y + h - 84; rr(x + 16, ly, 134, 24, 10, '#17363f', GOLD, 2); bh('{luc}' + lcD, x + 83, ly + 12, chuMin(13.5), '#ffe9a3', { al: 'center', goi: 0 }); zone('dlc', x + 14, ly - 2, 138, 28, () => lucSheet('Lực chiến: ' + ten, lcDP, u.boss ? 'Đã tính hệ số máu của trùm trong trận.' : ''), { ten: 'Lực chiến ' + lcD, cau: 'Chạm để xem chi tiết lực chiến', ic: 'i_luc' }); }
    btn('dtr', x + 16, y + h - 56, 134, 44, 'Trang của nó', () => go(new Detail(u.id, ve || (() => new MapScr()))), { k: 'thu', nk: 'trangthu', size: 13.5, c: '#2b6a78' });
    const X2 = x + 166, w2 = w - 182, kn = knOf(u.id, u.evo); let q = y + 50; hinh('net', X2 - 2, q - 2, 24); tx(nt.ten, X2 + 28, q + 10, 15.5, RED, { max: w2 - 30 }); q += 25; q += veHopNet(sn, X2, q, w2 - 6, y + h - 12 - q - 16 - theCao(kn, (w2 - 8) / 2) * 2, u.id, u.evo, 1) + 8;
    const kh = clamp((y + h - 12 - q - 8) / 2, 56, 92), kw = (w2 - 8) / 2; kn.forEach((k, i) => { const A = X2 + (i % 2) * (kw + 8), B = q + (i / 2 | 0) * (kh + 8), mo = KN_MO[i] > u.lv; theKN(A, B, kw, kh, k, sp.el, i, { khoa: mo ? KN_MO[i] : 0, cho: mo ? 'x' : '' }); zone('dk' + i, A, B, kw, kh, () => moKN(k, sp.el, i, s)); });
  }));
}
// tab nào đang khoá thì thêm ổ khoá nhỏ ở góc
const bdKhoaTab = id => { const z = zones.find(k => k.id === id); if (z) ico(G, 'khoa', z.x + z.w - 19, z.y + 1, 18); };
// các đợt địch đứng trước đội chính: mỗi đợt một hàng
function dotSheet(at, foes, dem) {
  const ds = doiTruoc(S, at, foes), n = ds.length + 1, nen = dem ? '#e7e3f3' : '#f7eed7', vien = dem ? '#5b3f8c' : INK, hh = 62;
  openModal(sheet(430, 92 + ds.length * (hh + 8), n + ' đợt địch', (x, y, w) => {
    tx('Hạ hết ' + (n - 1 > 1 ? n - 1 + ' đợt này' : 'đợt này') + ' thì gặp đội chính ở đợt ' + n + '.', x + w / 2, y + 54, chuMin(13.5), '#5d4a48', { al: 'center', max: w - 32 });
    ds.forEach((d, r) => {
      const Y = y + 74 + r * (hh + 8); rr(x + 16, Y, w - 32, hh, 14, nen, vien, 2.5); tx('Đợt ' + (r + 1), x + 28, Y + hh / 2, chuMin(14.5), dem ? '#5b3f8c' : RED, { f: 'b', max: 56 });
      const cw = (w - 32 - 72) / 2; d.forEach((f, k) => { const cx = x + 84 + k * cw; mat(f.id, f.evo || 0, cx, Y + 9, 44); tx(tenThu(f.id, f.evo || 0), cx + 52, Y + 22, chuMin(13.5), INK, { f: 'b', max: cw - 58 }); nhanCap(cx + 51, Y + 34, f.lv, 13); });
    });
  }));
}
function bdDot(at, foes, x, y, dem) {
  const n = tranOf(S, at).soDot; if (n < 2) return;
  const t = n + ' đợt', z = chuMin(12.5), w = tw_(t, z) + 14, x0 = x + 32 - w; rr(x0, y, w, 20, 10, dem ? '#37326b' : 'rgba(42,24,32,.86)', INK, 2); tx(t, x0 + w / 2, y + 10, z, GOLD, { al: 'center', f: 'b' });
  zone('dot1', x0 - 6, y - 6, w + 12, 32, () => dotSheet(at, foes, dem), { ten: 'Ải ' + n + ' đợt', cau: 'Chạm để xem địch của từng đợt. Đội mình thắng đủ ' + n + ' đợt mới qua ải.' });
}
const docMayMo = () => { try { const r = JSON.parse(localStorage.getItem('daola.maymo')); return r && typeof r.clear === 'number' ? r : null; } catch (e) { return null; } };
const luuMayMo = o => { try { localStorage.setItem('daola.maymo', JSON.stringify(o)); } catch (e) {} };
class MapScr {
  constructor(sel, dem) { this.name = 'map'; this.dem = dem ? 1 : 0; if (!S.tut.v8) { const cu = S.tut.v2 || S.wins, { v4, v6, v7 } = S.tut, moi = () => { for (const k of ['v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8']) S.tut[k] = 1; if (!v4) S.opt.auto = 0; commit(); }; if (cu) setTimeout(() => { if (scr === this && !trans && !modals.length && S && !S.tut.v8) { moi(); coGiMoi(v4, v6, v7); } }, 650); else moi(); } const n = Math.min(S.clear, STAGES.length - 1); this.sel = sel == null ? n : sel; this.a = STAGES[this.sel].a; this.t = 0; this.yen = 0; this.song3 = typeof Dao3D !== 'undefined' && Dao3D.duoc() ? 1 : 0; this._p0 = 0; this._v3 = null; this._mayCheck = 0; }
  huy() { if (typeof Dao3D !== 'undefined') Dao3D.nhuong(this); }
  onWheel(x, y, dy) {
    if (!this._v3 || x < this._v3.x || x > this._v3.x + this._v3.w || y < this._v3.y || y > this._v3.y + this._v3.h) return false;
    Dao3D.phong(dy > 0 ? 1.12 : 0.89); return true;
  }
  onPinch(viec, d, mx, my) {
    if (!this._v3) return;
    if (viec === 'start') { this._p0 = d; return; }
    if (viec === 'move' && this._p0 > 8 && d > 8) { Dao3D.phong(this._p0 / d); this._p0 = d; }
    else if (viec === 'end') { this._p0 = 0; }
  }
  // tờ v9 chờ tới lúc màn đứng yên, không còn tờ nào khác, rồi mới hiện: người bỏ lâu đọc tờ v8 xong mới thấy nó. Người chơi mới cũng thấy một lần
  bao(dt) {
    if (!S.tut.v8) return;
    if (!S.tut.v9) { this.yen = scr === this && !trans && !modals.length && !fab.mo && !P && !cloud.pend ? this.yen + dt : 0; if (this.yen > 650) { S.tut.v9 = 1; commit(); itChu(); } return; }
    if (S.traLa > 0 && scr === this && !trans && !modals.length && !fab.mo && !P && !cloud.pend) {
      const xu = S.traLa; delete S.traLa; const coDo = !!S.doiDo; if (coDo) delete S.doiDo; commit();
      toast('Đã đổi ' + Math.round(xu / LA_GIA) + ' lá thành +' + xu + ' xu' + (coDo ? '. Đồ đã đổi 5 bậc và cân lại sức, không mất món nào.' : ''));
    } else if (S.doiDo && scr === this && !trans && !modals.length && !fab.mo && !P && !cloud.pend) {
      delete S.doiDo; commit();
      toast('Đồ đã đổi 5 bậc (Thường, Khá, Quý, Hiếm, Báu) và cân lại sức, không mất món nào.');
    }
  }
  // vẽ 1 mốc ải gọn bằng hình trên hòn đảo 3D (chỉ ải đang chọn kèm tên nhỏ; ải nên đánh tiếp có mũi tên vàng nảy ngay)
  _pinAi(i, sx, sy, D, cur, open, done) {
    const st = STAGES[i], on = i === this.sel, boss = !!st.boss, f = D ? DEM[i].foe[boss ? 1 : 0] : st.foe[boss ? 1 : 0];
    const r = (boss ? 21 : on ? 19 : 16.5) * (1 - .42 * (this._xa || 0)) * (cur && !calm() ? 1 + .07 * Math.sin(now * .006) : 1);
    if (cur && !calm()) {
      const p = (now * .0014) % 1;
      G.save(); G.globalAlpha = (1 - p) * .85; G.beginPath(); G.arc(sx, sy, r + 4 + p * 14, 0, 7); G.strokeStyle = GOLD; G.lineWidth = 3; G.stroke(); G.restore();
    }
    if (D && open && !on) {
      G.save(); G.globalAlpha = .34; G.beginPath(); G.arc(sx, sy, r + 6.5, 0, 7); G.fillStyle = boss ? '#ffc848' : '#9c86ff'; G.fill(); G.restore();
    }
    if (on) { G.beginPath(); G.arc(sx, sy, r + 4.5, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 2.5; G.strokeStyle = INK; G.stroke(); }
    G.beginPath(); G.arc(sx, sy + 2.5, r, 0, 7); G.fillStyle = 'rgba(10,18,24,.48)'; G.fill();
    G.beginPath(); G.arc(sx, sy, r, 0, 7); G.fillStyle = !open ? '#4c5c66' : boss ? '#6a2030' : D ? '#3c3168' : PAPER; G.fill();
    G.save(); G.beginPath(); G.arc(sx, sy, r - 2.2, 0, 7); G.clip();
    if (open) {
      drawArt(G, f[0], D ? f[1] : f[2] || 0, sx - r * .88, sy - r * .88, r * 1.76, { anim: 0, noFx: 1, seed: i * .4 });
    } else {
      G.globalAlpha = .42;
      drawArt(G, f[0], D ? f[1] : f[2] || 0, sx - r * .88, sy - r * .88, r * 1.76, { anim: 0, noFx: 1, seed: i * .4 });
      G.globalAlpha = 1;
      ico(G, 'khoa', sx - 9, sy - 9, 18);
    }
    G.restore();
    G.beginPath(); G.arc(sx, sy, r, 0, 7); G.lineWidth = on ? 3 : 2.5; G.strokeStyle = boss ? GOLD : done ? '#57a84c' : INK; G.stroke();
    if (boss) ico(G, 'i_trum', sx - 9, sy - r - 11, 18);
    if (done) { rr(sx + r * .42 - 7, sy - r * .72 - 7, 15, 15, 4, RED, INK, 1.8); G.strokeStyle = '#fff'; G.lineWidth = 2.5; G.beginPath(); G.moveTo(sx + r * .42 - 3.5, sy - r * .72); G.lineTo(sx + r * .42 - .5, sy - r * .72 + 3); G.lineTo(sx + r * .42 + 4, sy - r * .72 - 3); G.stroke(); }
    if (D && open && !(this._xa > .25)) anRow(sx - 19, sy + r - 3, 12, S.dem[i]);
    if (cur) {
      const by = sy - r - (boss ? 19 : 10) + (calm() ? 0 : Math.sin(now * .007) * 3.5);
      G.save(); G.beginPath(); G.moveTo(sx, by + 8); G.lineTo(sx - 7, by - 4); G.lineTo(sx + 7, by - 4); G.closePath(); G.fillStyle = GOLD; G.fill(); G.lineWidth = 2; G.strokeStyle = INK; G.stroke(); G.restore();
    }
    if (on) {
      const nw = tw_(st.ten, 12.5) + 14;
      rr(sx - nw / 2, sy + r + (D && open ? 8 : 3), nw, 19, 7, INK, GOLD, 1.6);
      tx(st.ten, sx, sy + r + (D && open ? 17.5 : 12.5), 12.5, '#ffe9a3', { al: 'center' });
    }
    zone('nd' + i, sx - r - 6, sy - r - 6, r * 2 + 12, r * 2 + 16, () => { this.sel = i; this.a = st.a; Dao3D.toiAi(i); }, { ten: st.ten, cau: (boss ? 'Có trùm. ' : '') + (!open ? 'Chưa mở' : done ? 'Đã qua' : 'Nên đánh tiếp') });
  }
  _pinDac(id, sx, sy, ic, ten, mo, fn) {
    const r = 17.5 * (1 - .42 * (this._xa || 0));
    G.beginPath(); G.arc(sx, sy + 2.5, r, 0, 7); G.fillStyle = 'rgba(10,18,24,.48)'; G.fill();
    G.beginPath(); G.arc(sx, sy, r, 0, 7); G.fillStyle = mo ? '#fff4d4' : '#58666e'; G.fill(); G.lineWidth = 2.6; G.strokeStyle = mo ? GOLD : INK; G.stroke();
    ico(G, hinhBT(ic), sx - r * .714, sy - r * .714, r * 1.43);
    if (!mo) ico(G, 'khoa', sx + 5, sy - 16, 14);
    zone(id, sx - r - 6, sy - r - 6, r * 2 + 12, r * 2 + 12, fn, { ten, cau: mo ? 'Chạm để mở ' + ten : 'Qua ải ' + STAGES[DA_MO - 1].ten + ' để mở ' + ten, ic: hinhBT(ic) });
  }
  draw(dt) {
    this.t += dt; this.bao(dt); const D = this.dem, ar = AREAS[this.a], K = bdKhung(), { x0, L } = K, mo = S.clear >= 4;
    const dung3 = typeof Dao3D !== 'undefined' && Dao3D.duoc();
    this.song3 = dung3 ? 1 : 0;
    const moL = STAGES.map((_, i) => D ? demMo(S, i) : i <= S.clear);
    const quaL = STAGES.map((_, i) => D ? !!(S.dem[i] & 1) : i < S.clear);
    const cur = D ? this.demSel(Math.min(2, Math.floor(S.clear / 4))) : Math.min(S.clear, STAGES.length - 1);
    let pts = null;
    if (dung3) {
      G.fillStyle = D ? '#070c22' : '#1b3d4a'; G.fillRect(0, 0, W, H);
      const vx = 0, vy = 0, vw = K.x - 2, vh = H;
      this._v3 = { x: vx, y: vy, w: vw, h: vh };
      pts = Dao3D.ve(this, dt, vx, vy, vw, vh, { sel: this.sel, cur, dem: D, mo: moL, qua: quaL, daMo: S.clear >= DA_MO });
      if (pts && !this._mayCheck) {
        this._mayCheck = 1;
        const demMask = STAGES.reduce((m, _, i) => m | (demMo(S, i) ? 1 << i : 0), 0);
        const curSt = { clear: S.clear, da: S.clear >= DA_MO ? 1 : 0, dem: demMask };
        const prev = docMayMo();
        if (!prev) {
          luuMayMo(curSt);
        } else if (S.clear < prev.clear) {
          luuMayMo(curSt);
        } else {
          const ais = [], vungs = [];
          let daMoi = false;
          if (!D && S.clear > prev.clear) {
            for (let k = prev.clear + 1; k <= Math.min(S.clear, STAGES.length - 1); k++) ais.push(k);
            if (S.clear >= 4 && prev.clear < 4) vungs.push(1);
            if (S.clear >= 8 && prev.clear < 8) vungs.push(2);
            if (curSt.da && !prev.da) daMoi = true;
          } else if (D && (demMask & ~prev.dem)) {
            for (let k = 0; k < STAGES.length; k++) if ((demMask >> k & 1) && !(prev.dem >> k & 1)) ais.push(k);
            if (demMo(S, 4) && !(prev.dem & (1 << 4))) vungs.push(1);
            if (demMo(S, 8) && !(prev.dem & (1 << 8))) vungs.push(2);
          }
          if (ais.length || vungs.length || daMoi) {
            Dao3D.xuaMay({ ais, vungs, da: daMoi });
            luuMayMo({ clear: Math.max(prev.clear, curSt.clear), da: prev.da || curSt.da, dem: prev.dem | curSt.dem });
          }
        }
      }
      if (pts) {
        G.save();
        G.fillStyle = mapGrad(D, vx, vy, vw, vh); G.fillRect(vx, vy, vw, vh);
        G.restore();
      }
    }
    if (!pts) {
      this._v3 = null;
      drawScene(G, ar.sc + (D ? '_d' : ''), 0, 0, W, H);
      if (typeof veKhongKhiMap === 'function') veKhongKhiMap(dt, D, null);
    }
    fab.cur = 'dau';
    // ba vùng kèm số ải đã qua (ban đêm là số ấn), cạnh đó là nút nhỏ chuyển ngày/đêm. Trên bản đồ 3D vùng chưa mở phủ mây mù và không tương tác vào vùng khóa
    const moV = i => D ? demMo(S, i * 4) : S.clear >= i * 4, dem1 = i => D ? [0, 1, 2, 3].reduce((a, k) => a + [0, 1, 2].filter(q => S.dem[i * 4 + k] >> q & 1).length, 0) + '/12' : clamp(S.clear - i * 4, 0, 4) + '/4';
    const ds = AREAS.map((a, i) => ({ id: 'ar' + i, k: 'v' + i, ten: i === 2 ? 'Đỉnh Sấm' : a.ten, tat: i === 2 ? 'Đỉnh Sấm' : a.ten, on: i === this.a, khoa: !moV(i), dis: !moV(i) && i !== this.a, so: moV(i) ? dem1(i) : '', cau: moV(i) ? null : 'Hạ trùm ' + STAGES[(D ? i : i - 1) * 4 + 3].ten + (D ? ' ban ngày' : '') + ' thì mở', fn: () => { if (pts && !moV(i)) { toast('Vùng này còn phủ mây mù — hạ trùm ' + STAGES[(D ? i : i - 1) * 4 + 3].ten + (D ? ' ban ngày' : '') + ' để mở'); return; } this.a = i; this.sel = D ? this.demSel(i) : clamp(S.clear, i * 4, i * 4 + 3); if (pts) Dao3D.toiVung(i); } }));
    if (pts) {
      this._xa = pts.xa || 0; // nhìn từ xa thì mốc nhỏ lại cho khỏi chen nhau
      const vx = this._v3.x, vy = this._v3.y, vw = this._v3.w, vh = this._v3.h;
      let px = 0, py = 0;
      zone('dao3d', vx, vy, vw, vh, null, {
        snd: 0,
        drag: (viec, X, Y) => {
          if (viec === 'start') { px = X; py = Y; }
          else if (viec === 'move') { Dao3D.keo(X - px, Y - py, vw, vh); px = X; py = Y; }
          else { Dao3D.thaKeo(); }
        },
      });
      // Thú của người chơi đi lại quanh quê (chỉ hiện và tương tác ở vùng đã mở khóa)
      for (const p of pts.thu) {
        if (!p.ok || !moV(p.que)) continue;
        const sx = vx + p.x, sy = vy + p.y;
        if (sx < vx + 16 || sx > vx + vw - 16 || sy < 48 || sy > H - 48) continue;
        zone('td_' + p.id, sx - 18, sy - 18, 36, 36, () => {
          Dao3D.nhay(p.id);
          TG.keu(p.id, { v: .9 });
          burst(sx, sy - 10, 6, { c: [GOLD, '#ff8aa8', '#fff6dd'], s: 4, v: 90, g: -40, life: 520 });
          float(sx, sy - 18, '♪', GOLD, 20, { life: 680 });
        }, { snd: 0, ten: tenThu(p.id, p.evo), cau: 'Chạm để gọi ' + tenThu(p.id, p.evo) });
      }
      // Cây Đa (chỉ hiện & tương tác khi đã mở khóa; khi chưa mở phủ kín mây mù) & Trốn Tìm
      if (pts.da.ok && S.clear >= DA_MO) {
        const sx = vx + pts.da.x, sy = vy + pts.da.y;
        if (sx > vx + 18 && sx < vx + vw - 18 && sy > 48 && sy < H - 48) {
          this._pinDac('moc_da', sx, sy, 'da', 'Cây Đa', true, () => go(new DaScr()));
        }
      }
      if (pts.bat.ok) {
        const sx = vx + pts.bat.x, sy = vy + pts.bat.y;
        if (sx > vx + 18 && sx < vx + vw - 18 && sy > 48 && sy < H - 48) {
          this._pinDac('moc_bat', sx, sy, 'tron', 'Trốn Tìm', true, () => go(new BatScr()));
        }
      }
      // Chỉ hiển thị & cho phép tương tác các ải đã mở khóa (ải chưa mở được mây mù 3D che phủ hoàn toàn!)
      const thuTu = pts.ai.filter(a => moL[a.i]).sort((a, b) => (a.i === this.sel ? 1 : b.i === this.sel ? -1 : a.y - b.y));
      for (const a of thuTu) {
        if (!a.ok) continue;
        const sx = vx + a.x, sy = vy + a.y;
        if (sx < vx + 16 || sx > vx + vw - 16 || sy < 48 || sy > H - 48) continue;
        this._pinAi(a.i, sx, sy, D, a.i === cur, true, quaL[a.i]);
      }
    }
    const demW = 42, demH = 34, demX = L - demW, demY = 8;
    hangTab(x0, 8, ds, { h: 34, max: L - x0 - demW - 6, deu: 1 }); ds.forEach(d => d.khoa && bdKhoaTab(d.id));
    {
      const demKhoa = !D && !mo, demC = D ? '#c98412' : demKhoa ? '#2d2952' : '#37326b', d = isP('dem') ? 1.5 : 0;
      rr(demX, demY + 2.5, demW, demH, 11, shade(demC, -.4), INK, 2.5);
      rr(demX, demY + d, demW, demH, 11, demC, INK, 2.5);
      veTuyetNut(demX, demY + d, demW, demH, 11, .65);
      G.save(); if (demKhoa) G.globalAlpha = .55;
      ico(G, hinhBT(D ? 'ngay' : 'dem'), demX + (demW - 22) / 2, demY + (demH - 22) / 2 + d, 22);
      G.restore();
      if (demKhoa) ico(G, 'khoa', demX + demW - 15, demY - 4 + d, 16);
      zone('dem', demX - 2, demY - 4, demW + 4, demH + 8, () => {
        if (demKhoa) return toast('Hạ trùm ' + STAGES[3].ten + ' thì mở Đảo đêm');
        if (pts) { this.dem = D ? 0 : 1; this.sel = this.dem ? this.demSel(mo ? Math.min(this.a, Math.floor(S.clear / 4) - 1) : this.a) : this.sel; this.a = STAGES[this.sel].a; Dao3D.toiAi(this.sel); if (typeof Nhac !== 'undefined' && Nhac.may) try { Nhac.buoc(); } catch (_) {} }
        else go(new MapScr(D ? this.sel : this.demSel(mo ? Math.min(this.a, Math.floor(S.clear / 4) - 1) : this.a), !D));
      }, { snd: 'lat', ten: D ? 'Ngày' : 'Đêm', cau: demKhoa ? 'Hạ trùm ' + STAGES[3].ten + ' thì mở' : (D ? 'Về Đảo ngày' : 'Chuyển sang Đảo đêm'), ic: hinhBT(D ? 'ngay' : 'dem') });
    }
    // hàng dưới cùng: nút hỏi hoặc số ấn, điều khiển phóng to/thu nhỏ trên đảo 3D, và nếu vùng còn khoá thì hạ trùm nào mới mở
    let X = x0; if (D) X += bdChu('san', x0, H - 43, '{son}' + soAn(S) + '/' + STAGES.length * 3, 200, demSheet, { c: '#37326b', col: '#ffe9a3', cau: 'Đang có ' + soAn(S) + '/' + STAGES.length * 3 + ' ấn, đủ mốc thì có quà' }) + 9; else { ibtn('hp', x0 + 1, H - 44, 33, 'hoi', help); X += 45; }
    if (pts) {
      ibtn('dzp', X, H - 44, 33, 'plus', () => Dao3D.phong(0.84), '#2b6a78'); X += 40;
      const d = isP('dzm') ? 2 : 0;
      rr(X, H - 41, 33, 33, 10, shade('#2b6a78', -.4), INK, 2.5); rr(X, H - 44 + d, 33, 33, 10, '#2b6a78', INK, 2.5); veTuyetNut(X, H - 44 + d, 33, 33, 10, .72);
      G.strokeStyle = '#fff'; G.lineWidth = 3.5; G.lineCap = 'round'; G.beginPath(); G.moveTo(X + 9, H - 27.5 + d); G.lineTo(X + 24, H - 27.5 + d); G.stroke();
      zone('dzm', X - 4, H - 48, 41, 41, () => Dao3D.phong(1.18), { ten: 'Thu nhỏ đảo' }); X += 40;
      nutHinh('dcur', X, H - 44, 33, 'danh', () => { this.sel = cur; this.a = STAGES[cur].a; Dao3D.toiAi(cur); }, { c: '#c98412', ten: 'Tới ải nên đánh tiếp' }); X += 42;
    }
    if (!moV(this.a)) { const tr = STAGES[(D ? this.a : this.a - 1) * 4 + 3]; bdChu('', X, H - 43, '{khoa}{trum}' + tr.ten + (D ? ' {ngay}' : ''), L - X, null, { cau: 'Hạ trùm ' + tr.ten + (D ? ' ban ngày' : '') + ' thì mở' }); }
    if (!pts) {
      const [z, pt] = bdRai(NODE, x0, L, 47, 50); duong(pt);
      pt.forEach(([x, y], k) => { const i = this.a * 4 + k, st = STAGES[i], f = D ? DEM[i].foe[st.boss ? 1 : 0] : st.foe[st.boss ? 1 : 0], open = D ? demMo(S, i) : i <= S.clear; oAi('nd' + i, x, y, z, st.ten, [f[0], D ? f[1] : f[2] || 0], { boss: st.boss, open, done: !D && i < S.clear, on: i === this.sel, cur: !D && i === S.clear, an: D && open ? S.dem[i] : null }, () => { this.sel = i; }); });
    }
    if (D) this.infoDem(K); else this.info(K);
  }
  demSel(a) { for (let i = a * 4; i < a * 4 + 4; i++) if (!(S.dem[i] & 1)) return i; return a * 4; }
  info(K) {
    const { x, y, w, h } = K, i = this.sel, st = STAGES[i], moi = i >= S.clear, mo = i <= S.clear, ve = () => new MapScr(i), X = x + 14, w2 = w - 28, by = y + h - 54;
    const C = bdInfCache('m' + i, () => { const foes = foesFor(i); return { foes, P1: lucDoiMinh(), P2: lucChienDoi(foes), p1: powerOfT(teamUnits(S), sucDoi(S)), p2: powerOfT(foes), ra: bdRa(i) }; });
    const { foes, P1, P2, p1, p2, ra } = C;
    panel(x, y, w, h);
    const dauR = (!moi || !mo) ? 30 : 0, luR = st.luat ? 62 : 0; tx(st.ten, X, y + 20, 20, RED, { f: 'd', max: w2 - dauR - luR - 6 }); bdDau_(X + w2, y + 20, moi, mo); if (st.luat) veLuatHai('lt', X + w2 - dauR - 56, y + 7, st.luat, () => luatSheet({ luat: st.luat, at: i, tr: tranOf(S, i) }), { z: 26 }); if (st.boss) { const X1 = X + tw_(st.ten, 20, 'd') + 8; hinh('trum', X1, y + 7, 25); bh(bdTrum(foes), X1 + 32, y + 20, 13.5, '#5d4a48', { max: Math.max(40, X + w2 - dauR - luR - X1 - 36), cau: BTG.trum[2] }); }
    const y0 = y + 41, cao = by - y0 > 230; let q = bdDau(foes, X, y0, w2, by - 4, 41, i, moi, ve); bdDot(i, foes, X + w2 - 34, q - y0 > 130 ? q - 58 : y0 - 9, 0); const zr = Math.min(cao ? 38 : 34, by - q - 5);
    // con nào sẽ ra chơi trốn tìm nhờ ải này, rồi qua ải thì mở ra gì (chỉ mở mỗi ải kế thì khỏi nói), còn chỗ nữa thì bị động của địch
    if (ra.length) q = bdRaMat(ra, st.a, X, q, zr, w2, 'ra', ve, 'Tới ải này') + (cao ? 3 : 0); const them = moi && bdMo(i).some(d => !d[4]); if (them && !cao && ra.length) { const c = Math.min(27, zr * .8) * 2 + 24 + ra.length * (zr + 6), D = bdMo(i).filter(d => !d[4]); if (w2 - c >= 31 + tw_(D[0][1], 13.5) + 39 + (D.length > 1 ? 32 : 0)) bdMoRa(i, X + c, q - 7 - zr / 2 - 13.5, w2 - c, q - 7 - zr / 2 + 14, 1, 1); } else if (them) q = bdMoRa(i, X, q, w2, by - 3, 1, !cao); bangNet(foes, X, q + 2, w2, by - 4);
    bdNut(X, by, w2, i, st.boss ? 'Đánh trùm' : 'Vào trận', 'danh', RED); bdDai(K, mo ? i : null, ve, P1, P2, foes, null, null, { luat: st.luat, p1, p2 });
  }
  infoDem(K) {
    const { x, y, w, h } = K, i = this.sel, st = STAGES[i], d = DEM[i], at = { dem: i }, c0 = S.dem[i], ve = () => new MapScr(i, 1), X = x + 14, w2 = w - 28, by = y + h - 54, mo = demMo(S, i), nen = '#e7e3f3';
    const C = bdInfCache('d' + i + '_' + c0, () => { const foes = demFoes(i), tu = teamFor(S, at), sd = sucDoi(S, .5); return { foes, P1: lucDoiMinh(), P1t: lucChienDoi(tu, sd), P2: lucChienDoi(foes), p1: powerOfT(tu, sd), p2: powerOfT(foes), biHa: S.team.some(id => S.own[id].lv > d.tran || gearOf(S, id).some(g => g && g.lv > d.dlv)) }; });
    const { foes, P1, P1t, P2, p1, p2, biHa } = C;
    panel(x, y, w, h, { fill: nen });
    // ba ấn nằm cùng hàng tên ải: con dấu đỏ là đã lấy, cạnh nó là việc phải làm
    const A = ['{cup}', '{song}', '{vd}' + d.vong], lw = A.map(t => bhW(t, 14.5) + 23), tong = lw.reduce((a, b) => a + b + 9, -9); { let X1 = X + w2 - tong; tx(st.ten, X, y + 20, 20, '#5b3f8c', { f: 'd', max: w2 - tong - 8 }); A.forEach((t, k) => { const on = c0 >> k & 1; an(X1 + 10, y + 20, 19, on); bh(t, X1 + 22, y + 20, 14.5, on ? '#8e2320' : '#5d4a48', { goi: 0 }); goi(X1 - 3, y + 4, lw[k] + 6, 32, AN[k] + (k === 2 ? ' trong ' + d.vong + ' lượt' : ''), on ? 'Đã lấy ấn này' : 'Chưa lấy ấn này', hinhBT(['cup', 'song', 'vd'][k])); X1 += lw[k] + 9; }); }
    const hl = 30; let q = bdDau(foes, X, y + 41, w2, by - 4, hl + 8, at, !c0, ve); bdDot(at, foes, X + w2 - 34, q - y > 171 ? q - 58 : y + 32, 1); veLuatHai('lt', X, q + 2, d.luat, () => luatSheet({ luat: d.luat, at, tr: tranOf(S, at) }), { z: 26, ten: 1, max: w2, col: '#3c3350' }); q += hl; bangNet(foes, X, q + 8, w2, by - 4);
    btn('meo', X, by, 58, 46, 'Mẹo', () => openModal(sheet(440, w3 => 70 + lines(d.meo, w3 - 40, 15).length * 20.7, d.luat.ten, (a, b, w3) => { hinh('meo', a + 26 + tw_(d.luat.ten, 21, 'd'), b + 13, 26); para(d.meo, a + 20, b + 48, w3 - 40, 15); })), { k: 'meo', c: '#7b6a9c', size: 13 }); bdNut(X + 66, by, w2 - 66, at, c0 === 7 ? 'Đánh lại' : 'Vào đêm', c0 === 7 ? 'lai' : 'danh', '#5b3f8c'); bdDai(K, mo ? at : null, ve, P1, P2, foes, null, nen, { eff: P1t, p1, p2, demHa: biHa ? { i, tran: d.tran, dlv: d.dlv } : null, luat: d.luat });
  }
}
// con ấn son nhỏ: đã có thì đỏ ánh kim nhẹ, chưa có thì nét nhạt
function an(x, y, s, co) {
  G.save(); G.translate(x, y); G.rotate(-.08);
  if (co) {
    rr(-s / 2, -s / 2, s, s, s * .16, RED, INK, 2);
    rr(-s * .32, -s * .32, s * .64, s * .64, s * .08, null, PAPER, s * .09);
    G.fillStyle = PAPER; G.strokeStyle = PAPER;
    G.beginPath(); G.moveTo(-s * .17, s * .15); G.quadraticCurveTo(-s * .2, -s * .17, s * .17, -s * .17); G.quadraticCurveTo(s * .2, s * .15, -s * .17, s * .15); G.fill();
    G.lineWidth = s * .06; G.beginPath(); G.moveTo(-s * .24, s * .23); G.lineTo(-s * .1, s * .08); G.stroke();
    if (!calm() && s >= 18) {
      const t = now * .001, p = ((t + x * .03) % 3.2) / 3.2;
      if (p < .38) {
        const q = p / .38, sx = -s * .7 + s * 1.4 * q;
        G.save(); G.beginPath(); G.roundRect(-s / 2 + 1, -s / 2 + 1, s - 2, s - 2, s * .14); G.clip();
        G.globalAlpha *= .35; G.fillStyle = '#ffe9a3';
        G.beginPath(); G.moveTo(sx, -s); G.lineTo(sx + s * .28, -s); G.lineTo(sx - s * .05, s); G.lineTo(sx - s * .33, s); G.closePath(); G.fill();
        G.restore();
      }
      const nh = Math.max(0, Math.sin(t * 2.6 + x * .05));
      if (nh > .45) sao4(s * .48, -s * .48, s * .22 * nh, GOLD, nh * .9, t);
    }
  } else { rr(-s / 2, -s / 2, s, s, s * .16, '#d9d5ea', '#6d6486', 2); }
  G.restore();
}
const anRow = (x, y, s, v) => { for (let k = 0; k < 3; k++) an(x + s / 2 + k * (s + 1), y, s, v >> k & 1); };
// quà của từng mốc ấn, cũng đọc từ hàm kết toán: [dòng hình, câu đầy đủ]
const bdMoc = m => { const T = newSave(); for (const id of S.team) { addThu(T, id, 1); T.team.push(id); } T.moc = m; T.dem = STAGES.map((_, i) => i < MOC_AN[m] / 3 ? 7 : 0); const o = settle(T, { dem: 0 }, true, demFoes(0), () => .9999, { guc: 0, vong: 1, koBong: 0, cuoi: 1, te: 0, day: 0 }), q = o.gear.length ? o.gear[o.gear.length - 1].q : 1; return [q, o.ho, 'Một món đồ ' + QUAL[q].ten + (q < QUAL_MAX ? ' trở lên' : '') + ', ' + o.ho + ' hổ phách']; };
function demSheet() {
  const T = MOC_AN.map((n, m) => [n, ...bdMoc(m)]), tong = STAGES.length * 3; openModal(sheet(640, 266, 'Đảo đêm', (x, y, w, h) => {
    // luật chung của ban đêm, mỗi ý một nhãn
    let q = y + 48; { const l = [['{cap}{bua} ≤', 'Cấp và đồ chỉ tính tới một mức'], ['{duyen} 50%', 'Duyên còn một nửa'], ['{suu} 100%', 'Sưu tập giữ nguyên'], ['{tui} ×1', 'Túi quà mở 1 ô']], cw = (w - 36 - 24) / 4; l.forEach(([s, cau], i) => { const X = x + 18 + i * (cw + 8); s = s.replace(' ≤', '{khoa}'); rr(X, q, cw, 38, 11, '#e7e3f3', '#5b3f8c', 2); bh(s, X + cw / 2, q + 19, 15.5, '#3c3350', { al: 'center', max: cw - 12, goi: 0 }); goi(X, q, cw, 38, cau); }); q += 52; }
    // thanh ấn: ba mốc, mỗi mốc một món quà
    const n = soAn(S), bx = x + 26, bw = w - 52, cw = (w - 52) / 3, by = q + 13; bh('{son}' + n + '/' + tong, x + w / 2, q + 1, 17, INK, { al: 'center', cau: 'Đang có ' + n + '/' + tong + ' ấn' }); bar(bx, by + 8, bw, 14, n / tong, RED);
    T.forEach(([m, bac, ho, cau], i) => { const co = S.moc > i, X = x + 18 + i * (cw + 8), Y = by + 38, hh = y + h - 14 - Y, mx = bx + bw * m / tong; G.fillStyle = INK; G.fillRect(mx - 1.5 - (i === 2 ? 7 : 0), by + 5, 3, 20); veKhungVat(X, Y, cw, hh, bac, QUAL[bac].c, { c2: GOLD, gon: 1, chu: 1, tat: !co, nen: co ? null : '#ecdcb8', r: 12, seed: i + 50 }, () => { an(X + 25, Y + 26, 28, co); tx(m, X + 46, Y + 26, 20, RED, { f: 'd' }); if (co) hinh('tich', X + cw - 34, Y + 13, 25, 'Đã nhận'); { const Y2 = Y + hh - 23, wa = bh('{i_ao}1', X + 14, Y2, 16, INK, { goi: 0 }) + 6, ws = saoBac(bac, X + 14 + wa, Y2, 14); if (bac < QUAL_MAX) tx('+', X + 16 + wa + ws, Y2, 15, INK); bh('{ho}' + ho, X + cw - 14, Y2, 16, INK, { al: 'right', goi: 0 }); goi(X + 6, Y2 - 20, cw - 12, 40, cau); } }); });
  }));
}

// ===== Cây Đa: xem theo cụm 5 cành, cụm nào cũng kết bằng một chủ cành và có một kiểu trời =====
const daSc = n => n <= 10 ? 'da0' : n <= 25 ? 'da1' : 'da2';
const DA_CUM = 3; // xem trước được mấy cụm phía trên cụm đang leo
const docDaSel = () => { try { const v = Math.floor(+localStorage.getItem('daola.dasel')); return v >= 1 ? v : 0; } catch (e) { return 0; } };
const luuDaSel = v => { try { if (v >= 1) localStorage.setItem('daola.dasel', String(Math.floor(v))); else localStorage.removeItem('daola.dasel'); } catch (e) {} };
const DA_MOHET = new Array(12).fill(true);
class DaScr {
  huy() { if (typeof Dao3D !== 'undefined') Dao3D.nhuong(this); }
  constructor(sel) {
    this.name = 'da'; this.t = 0;
    const nx = S.tang + 1, maxSel = (Math.floor((nx - 1) / 5) + DA_CUM + 1) * 5;
    const s = sel ? Math.floor(+sel) : docDaSel();
    this.sel = s >= 1 ? Math.min(s, maxSel) : nx;
    this.g = Math.floor((this.sel - 1) / 5);
    if (sel) luuDaSel(this.sel);
    if (S.clear >= DA_MO && !S.tut.da) { S.tut.da = 1; commit(); }
  }
  draw(dt) {
    this.t += dt; const nx = S.tang + 1, open = S.clear >= DA_MO, g = this.g, lo = g * 5 + 1, gx = Math.floor((nx - 1) / 5), lt = canhOf(lo).luat, K = bdKhung(), { x0, L } = K, ty = 8, th = 34, gd = (g + 1) % 3, vw = K.x - 2; // mỗi cụm một buổi: chiều, đêm, sáng
    const d3 = Dao3D.ve(this, dt, 0, 0, vw, H, { leo: g, luat: lt.ten, buoi: g % 3, sel: -1, cur: 0 }); if (d3) { G.fillStyle = gd === 2 ? '#101c40' : '#1b3d4a'; G.fillRect(vw, 0, W - vw, H); } else drawScene(G, daSc(lo), 0, 0, W, H);
    fab.cur = 'dau';
    // đổi cụm: về cụm đang leo thì chọn cành đang leo, không thì chọn cành đầu cụm
    const doi = k => { this.g = g + k; this.sel = this.g === gx ? nx : this.g * 5 + (k < 0 ? 5 : 1); luuDaSel(this.sel); }, mui = (id, x, k, co) => { rr(x, ty, 48, th, 11, co ? '#2b5560' : '#3d4a50', INK, 2.5); G.save(); if (!co) G.globalAlpha = .4; G.beginPath(); G.moveTo(x + 24 - 4 * k, ty + 9); G.lineTo(x + 24 + 5 * k, ty + 17); G.lineTo(x + 24 - 4 * k, ty + 25); G.lineWidth = 4.5; G.lineCap = 'round'; G.lineJoin = 'round'; G.strokeStyle = '#fff'; G.stroke(); G.restore(); zone(id, x - 2, ty - 5, 52, 44, () => co ? doi(k) : toast(k < 0 ? 'Đây là gốc cây rồi' : 'Cây leo mãi không hết, xem trước tới đây thôi'), { ten: 'Cụm cành ' + (k < 0 ? 'dưới' : 'trên') }); };
    mui('cx0', x0, -1, g > 0); mui('cx1', L - 48, 1, g < gx + DA_CUM); rr(x0 + 53, ty, L - x0 - 106, th, 11, '#7a4a1e', INK, 2.5); bh('{da}' + lo + '–' + (lo + 4) + '  {' + bdTroi(lt) + '}' + lt.ten, (x0 + L) / 2 - 8, ty + th / 2, 15, '#fff', { al: 'center', max: L - x0 - 138, cau: 'Cành ' + lo + ' đến ' + (lo + 4) + '. Áp dụng: ' + apInfo(lt).ten + '. ' + lt.ten + ': ' + lc(lt.mo) }); veDauAp(L - 68, ty + th / 2, apInfo(lt).phe, 4);
    if (!open) bdChu('', x0, 48, '{khoa}{dat_}' + S.clear + '/' + DA_MO, 200, null, { cau: 'Mở sau ải ' + STAGES[DA_MO - 1].ten + ', giờ qua ' + S.clear + '/' + DA_MO + ' ải' });
    B_IDS.filter(k => BAU[k].canh).forEach((k, i) => bdChu('cxk', x0, H - 43 - i * 38, '{' + k + '}' + BAU[k].ten + (bauMo(S, k) ? '  {tich}' : '  {khoa}{da}' + BAU[k].canh), L - x0, () => bdBau(k), { cau: bauMo(S, k) ? 'Đã có ' + BAU[k].ten : bauDk(k) + ' thì có ' + BAU[k].ten }));
    const [z0, p2] = bdRai(NODE_DA, x0, L, 52, 50), q3 = d3 && d3.leo, z = q3 ? Math.max(54, z0 * .74) : z0; if (!q3) duong(p2);
    // có cây 3D: mỗi ô cắm đúng đầu nhánh nhỏ của nó, bấm vào đâu cũng là nhánh ấy
    const pt = q3 ? q3.p.map(p => [clamp(p.x, x0 + z / 2, L - z / 2), clamp(p.y, 50 + z / 2, H - 52 - z / 2)]) : p2; pt.forEach(([x, y], k) => { const n = lo + k, st = canhOf(n), f = st.foe[st.boss ? 1 : 0]; oAi('cn' + n, x, y, z, st.boss ? 'Chủ cành ' + n : 'Cành ' + n, [f[0], f[2]], { boss: st.boss, so: String(n), open: open && n <= nx, done: n <= S.tang, on: n === this.sel, cur: n === nx && open, vat: B_IDS.find(b => BAU[b].canh === n) }, () => { this.sel = n; luuDaSel(n); }); });
    this.info(K);
  }
  info(K) {
    const { x, y, w, h } = K, n = this.sel, at = { canh: n }, st = canhOf(n), moi = n > S.tang, mo = !bdThieu(at), ve = () => new DaScr(n), X = x + 14, w2 = w - 28, by = y + h - 54;
    const C = bdInfCache('da' + n, () => { const foes = daFoes(n); return { foes, P1: lucDoiMinh(), P2: lucChienDoi(foes), p1: powerOfT(teamUnits(S), sucDoi(S)), p2: powerOfT(foes) }; });
    const { foes, P1, P2, p1, p2 } = C;
    panel(x, y, w, h);
    const ten = 'Cành ' + n; tx(ten, X, y + 20, 20, RED, { f: 'd', max: w2 - 40 }); bdDau_(X + w2, y + 20, moi, mo); if (st.boss) { const X1 = X + tw_(ten, 20, 'd') + 8; hinh('trum', X1, y + 7, 25, 'Có chủ cành'); bh(bdTrum(foes), X1 + 32, y + 20, 13.5, '#5d4a48', { max: X + w2 - 32 - X1 - 32, cau: BTG.trum[2] }); }
    const lt = st.luat, hl = 30, cao = by - y - 41 > 230, them = moi && bdMo(at).some(d => !d[4]); let q = bdDau(foes, X, y + 41, w2, by - 4, hl + 8, at, moi, ve, them && !cao ? 33 : 0); veLuatHai('lt', X, q + 2, lt, () => luatSheet({ luat: lt, at, tr: tranOf(S, at) }), { z: 26, ten: 1, max: w2, col: '#4b3a3c' }); q += hl + 7; if (them) q = bdMoRa(at, X, q, w2, by - 3, 1, !cao); bangNet(foes, X, q + 2, w2, by - 4);
    bdNut(X, by, w2, at, !moi ? 'Leo lại' : st.boss ? 'Đánh chủ cành' : 'Leo', moi ? 'danh' : 'lai', RED); bdDai(K, mo ? at : null, ve, P1, P2, foes, S.tang ? ['{da}' + S.tang, 'Cao nhất: cành ' + S.tang] : null, null, { luat: lt, p1, p2 });
  }
}
