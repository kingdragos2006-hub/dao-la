// ===== Bản đồ, đảo đêm, Cây Đa và các tờ kèm theo. Ải, vùng, đêm, cành chưa mở vẫn xem trước được đủ =====
// chỗ đứng của các ô, theo phần của khoảng trống: [ngang, dọc]
const NODE = [[0, .9], [.34, .08], [.67, 1], [1, 0]], NODE_DA = [[0, 1], [.24, .5], [.5, .88], [.75, .3], [1, 0]];
function duong(pt) { G.save(); G.lineCap = 'round'; for (const [lw, c] of [[13, 'rgba(42,24,32,.75)'], [7, '#f3e2b8']]) { G.lineWidth = lw; G.strokeStyle = c; if (lw === 7) G.setLineDash([2, 13]); G.beginPath(); pt.forEach(([x, y], i) => { if (!i) G.moveTo(x, y); else { const [a, b] = pt[i - 1]; G.bezierCurveTo(a + (x - a) * .5, b, a + (x - a) * .5, y, x, y); } }); G.stroke(); } G.restore(); }
// khung chung: lối đi bên trái, bảng bên phải, dải phụ (hành trang, lực) nằm cùng hàng với nút tròn, ngay dưới bảng
function bdKhung() { const f = oFab(), w = clamp(W * .44, 340, 390), x = W - w - 8; return { x, y: 46, w, h: f.y - 8 - 46, sy: f.y, sw: f.x - 8 - x, sh: f.z, x0: 8, L: x - 8 }; }
// rải các ô vào khoảng trống, chừa hàng dưới cùng cho nút hỏi và dòng chữ
function bdRai(N, x0, L, le, top) { const z = Math.min(clamp(H * .19, 60, 92), (L - x0 - le * 2) / (N.length - 1) * .88), y0 = top + z * .57 + 5, y1 = H - 48 - 23 - z / 2; le = Math.max(le, z * .57 + 9); return [z, N.map(([a, b]) => [x0 + le + a * (L - x0 - le * 2), y0 + b * (y1 - y0)])]; }
// một ô ải: f [thú, nhánh], boss, open, done, on, cur. Chưa mở thì vẫn là hình thật, hơi mờ, có ổ khoá nhỏ
function oAi(id, x, y, z, ten, f, o, fn) {
  const q = z * (o.boss ? 1.14 : 1) * (o.cur && !calm() ? 1 + .04 * Math.sin(now * .005) : 1); if (o.on) rr(x - q / 2 - 5, y - q / 2 - 5, q + 10, q + 10, 20, GOLD, INK, 2.5); rr(x - q / 2 + 2, y - q / 2 + 5, q, q, 16, 'rgba(12,20,24,.45)'); rr(x - q / 2, y - q / 2, q, q, 16, o.boss ? '#5a1d2a' : PAPER, INK, 3.5);
  G.save(); G.beginPath(); G.roundRect(x - q / 2 + 3, y - q / 2 + 3, q - 6, q - 6, 13); G.clip(); G.fillStyle = EL[SPECIES[f[0]].el].l; G.fillRect(x - q, y - q, q * 2, q * 2); drawArt(G, f[0], f[1], x - q * .46, y - q * .44, q * .92); if (!o.open) { G.fillStyle = 'rgba(70,92,100,.3)'; G.fillRect(x - q, y - q, q * 2, q * 2); } G.restore(); rr(x - q / 2, y - q / 2, q, q, 16, null, o.boss ? GOLD : INK, 3.5);
  if (!o.open) { const a = x + q * .4, b = y - q * .38; G.beginPath(); G.arc(a, b, 13, 0, 7); G.fillStyle = '#33454c'; G.fill(); G.lineWidth = 2.5; G.strokeStyle = INK; G.stroke(); ico(G, 'khoa', a - 9, b - 9.5, 18); }
  if (o.done) { G.save(); G.translate(x + q * .4, y - q * .4); G.rotate(.2); rr(-12, -12, 24, 24, 6, RED, INK, 2.5); G.strokeStyle = '#fff'; G.lineWidth = 4; G.beginPath(); G.moveTo(-6, 0); G.lineTo(-1, 5); G.lineTo(7, -5); G.stroke(); G.restore(); }
  if (o.vat) { const a = x - q / 2 + 2, b = y - q / 2 + 2; rr(a - 17, b - 15, 32, 32, 10, '#fff6dd', INK, 2.5); ico(G, o.vat, a - 14, b - 12, 26); }
  const nw = tw_(ten, 13) + 14; rr(x - nw / 2, y + q / 2 + 2, nw, 20, 8, o.on ? INK : 'rgba(42,24,32,.82)'); tx(ten, x, y + q / 2 + 12, 13, '#fff', { al: 'center' }); if (o.an != null) anRow(x - 25.5, y + q / 2 - 8, 16, o.an); zone(id, x - z / 2 - 8, y - z / 2 - 6, z + 16, z + 30, fn);
}
// dòng chữ nhỏ trên cảnh; trả về bề ngang
function bdChu(id, x, y, ic, t, max, fn, o = {}) { const w = Math.min(max, tw_(t, 13) + (ic ? 38 : 20)); rr(x, y, w, 28, 11, o.c || 'rgba(20,34,42,.86)', INK, 2.5); if (ic) ico(G, ic, x + 6, y + 3.5, 21); tx(t, x + (ic ? 31 : 10), y + 14.5, 13, o.col || '#f3e2b8', { max: w - (ic ? 39 : 20) }); if (fn) zone(id, x - 3, y - 7, w + 6, 42, fn); return w; }
// dải phụ: hành trang, lực hai bên, các hệ đánh đau nhất đội này (tính từ vòng khắc), thêm một dòng nếu có. at null: ải chưa mở thì chỉ xem hành trang, không có nút vào trận
function bdDai(k, at, ve, P1, P2, foes, them, fill) {
  panel(k.x, k.sy, k.sw, k.sh, { fill }); const x = k.x + 7 + nutHanh(k.x + 7, k.sy + 4, 46, at, ve) + 3, w = k.x + k.sw - 7 - x, Y = them ? [12, 29, 46.5] : [18, 40], r = P1 / P2;
  const d = {}; for (const f of foes) for (const e of RING) { const m = elMul(e, SPECIES[f.id].el); if (m > 1) d[e] = (d[e] || 0) + (f.boss ? 1.5 : 1); } const l = Object.keys(d).sort((a, b) => d[b] - d[a]).slice(0, 3);
  tx('Lực ' + P1 + '/' + P2 + (r > 1.05 ? ', dễ thở' : r > .85 ? ', ngang cơ' : ', khó đấy'), x, k.sy + Y[0], 13, lucMau(r), { max: w }); tx('Nên đem', x, k.sy + Y[1], 12.8, '#5d4a48', { f: 'b' }); const X = x + tw_('Nên đem', 12.8, 'b') + 6; l.forEach((e, i) => ico(G, e, X + i * 21, k.sy + Y[1] - 9.5, 19)); if (them) tx(them, x, k.sy + Y[2], 12.5, INK, { max: w });
  zone('luc', x - 2, k.sy, w + 6, k.sh, () => toast('Lực đội ' + P1 + ', địch ' + P2 + '. ' + l.map(e => 'Hệ ' + EL[e].ten + ' khắc ' + [...new Set(foes.filter(f => elMul(e, SPECIES[f.id].el) > 1).map(f => tenThu(f.id, f.evo)))].join(', ')).join('. ')));
}

// ---- Phần thưởng: không chép số, mà cho hàm kết toán thật chạy thử trên một bản nháp rồi đọc ra phần chắc có và phần hên xui ----
const BD_THUONG = [['xu', 'xu', 'xu'], ['ho', 'ho', 'hổ phách'], ['la', 'la', 'lá trắng'], ['ao', 'ao', 'món đồ'], ['mai', 'mai', 'đá mài'], ['qua', 'tui', 'quà quê']], bdNho = new Map();
function bdChay(at, sua, tk) {
  const foes = tranOf(S, at).foes(), chay = (j, v) => { let n = 0; const T = newSave(); for (const id of S.team) { addThu(T, id, 1); T.team.push(id); } sua(T); const o = settle(T, at, true, foes, () => n++ === j ? v : .9999, tk); return { xu: o.xu, ho: o.ho, la: o.la, mai: o.mai, ao: o.gear.length, q: o.gear.length ? Math.min(...o.gear.map(g => g.q)) : 0, qua: o.qua.length, exp: o.exp[0].gain, n }; };
  const chac = chay(-1), may = {}; for (let j = 0; j < chac.n; j++) { const c = chay(j, 0); for (const [k] of BD_THUONG) if (c[k] > chac[k]) { let a = 0, b = 1; for (let i = 0; i < 8; i++) { const m = (a + b) / 2; if (chay(j, m)[k] > chac[k]) a = m; else b = m; } may[k] = { n: c[k] - chac[k], p: Math.round((a + b) * 50), q: c.q }; } } return { chac, may };
}
// { dau: lần đầu, lai: đánh lại, an: thêm cho mỗi ấn mới (ải đêm) }
function bdThuong(at) {
  const da = at.canh, dem = at.dem, k = JSON.stringify(at) + S.team.includes('heo'); if (bdNho.has(k)) return bdNho.get(k); const r = {}, luoi = (ten, f) => { let v; Object.defineProperty(r, ten, { get: () => v || (v = f()) }); }, tk = { guc: 1, vong: 99, koBong: 0, cuoi: 1, te: 0, day: 0 };
  if (dem != null) { const f = (v, t) => bdChay(at, T => { T.moc = MOC_AN.length; T.dem[dem] = v; }, Object.assign({}, tk, t)); luoi('dau', () => f(0)); luoi('lai', () => f(7)); luoi('an', () => { const a = f(1, { guc: 0 }).chac; return { xu: a.xu - r.lai.chac.xu, mai: a.mai - r.lai.chac.mai }; }); }
  else { const f = m => bdChay(at, T => { T.clear = da ? STAGES.length : m ? at : STAGES.length; T.tang = da ? da - m : 0; }); luoi('dau', () => f(1)); luoi('lai', () => f(0)); } bdNho.set(k, r); return r;
}
// các dòng chữ của một bảng thưởng: [hình, chữ]
const bdDong = t => { const D = [['sao', t.chac.exp + ' kinh nghiệm mỗi con']]; for (const [k, ic, ten] of BD_THUONG) { const n = t.chac[k], m = t.may[k], q = k === 'ao' ? n ? t.chac.q : m ? m.q : 1 : 1, tn = q > 1 ? 'đồ ' + QUAL[q].ten + ' trở lên' : ten; if (n) D.push([ic, n + ' ' + tn + (m ? ', ' + m.p + '% thêm ' + m.n : '')]); else if (m) D.push([ic, m.p + '% có ' + m.n + ' ' + tn]); } return D; };
// ô thưởng nhỏ ngay trong bảng: chạm thì mở tờ đủ. moi: chưa qua lần nào
function bdOThuong(x, y, w, h, at, moi) {
  const t = bdThuong(at)[moi ? 'dau' : 'lai'], l = BD_THUONG.filter(([k]) => t.chac[k] || t.may[k]), rong = w > 200, tt = moi ? 'Lần đầu' : 'Đánh lại'; rr(x, y, w, h, 11, isP('tg') ? '#e0cb9c' : '#ecdcb8', INK, 2.5);
  const z = rong ? 20 : 15, sz = rong ? 13 : 12.2, chu = l.map(([k]) => t.chac[k] ? String(t.chac[k]) : t.may[k].p + '%'), rg = l.map((_, i) => z + 3 + tw_(chu[i], sz, t.chac[l[i][0]] ? 'x' : 'b')), cot = w > 168 ? 3 : 2, hang = Math.ceil(l.length / cot), lh = (h - 19) / hang, gap = rong ? Math.min(22, (w - 76 - rg.reduce((a, c) => a + c, 0)) / Math.max(1, l.length - 1)) : 0; let X = x + 68;
  if (rong) { tx('Thưởng', x + 9, y + h / 2 - 8, 13, INK); tx(tt, x + 9, y + h / 2 + 9, 12, '#5d4a48', { f: 'b' }); } else tx(tt, x + w / 2, y + 11, 12.5, INK, { al: 'center', max: w - 10 });
  l.forEach(([k, ic], i) => { const n = t.chac[k], A = rong ? X : x + 6 + (i % cot) * (w - 8) / cot, Y = rong ? y + h / 2 : y + 17 + lh * ((i / cot | 0) + .5); ico(G, ic, A, Y - z / 2, z, '#c98a45'); tx(chu[i], A + z + 3, Y, sz, n ? INK : '#6b5650', { f: n ? 'x' : 'b' }); X += rg[i] + gap; }); zone('tg', x - 2, y - 2, w + 4, h + 4, () => thuongSheet(at));
}

// ---- Qua rồi thì mở ra gì ----
// con nào bắt đầu ra chơi trốn tìm khi vừa tới ải i: hỏi thẳng luật trốn tìm
const bdRa = i => { const a = STAGES[i].a, f = c => c < a * 4 ? [] : Object.keys(tronAi({ clear: c, own: {} }, a)), cu = f(i - 1); return f(i).filter(id => !cu.includes(id)); };
function bdMo(at) {
  const D = []; if (at.canh) { const n = at.canh; for (const k of B_IDS) if (BAU[k].canh === n) D.push([k, 'Bảo vật ' + BAU[k].ten, k]); D.push(['thap', 'Cành ' + (n + 1)]); if (n % 5 === 0) D.push([bdTroi(canhOf(n + 1).luat), 'Trời đổi sang ' + canhOf(n + 1).luat.ten.toLowerCase()]); return D; }
  const i = at, st = STAGES[i], sau = STAGES[i + 1]; if (sau) D.push(['dat', sau.a !== st.a ? 'Vùng ' + AREAS[sau.a].ten + ', từ ải ' + sau.ten : 'Ải ' + sau.ten]); if ((st.a + 1) * 4 === i + 1) D.push(['trang', 'Đảo đêm ở ' + AREAS[st.a].ten]); if (DA_MO === i + 1) D.push(['thap', 'Cây Đa, leo từ cành 1']); for (const k of B_IDS) if (BAU[k].mo === i + 1) D.push([k, 'Bảo vật ' + BAU[k].ten, k]); return D;
}
const bdTroi = l => l.el || (l.nang ? 'no' : 'tim');
// ải, đêm hay cành này còn thiếu gì: '' là vào được. Trả về [chữ trên nút, câu nói thêm]
function bdThieu(at) {
  if (at.canh) { const nx = S.tang + 1; if (S.clear < DA_MO) return ['Qua ' + STAGES[DA_MO - 1].ten + ' trước đã', 'Cây Đa mở sau ải ' + STAGES[DA_MO - 1].ten + ', giờ mới qua ' + S.clear + '/' + DA_MO + ' ải']; return at.canh > nx ? ['Leo cành ' + (at.canh - 1) + ' trước đã', 'Đang ở cành ' + nx + ', leo thêm ' + (at.canh - nx) + ' cành nữa là tới đây'] : ''; }
  if (at.dem != null) { const b = STAGES[at.dem].a * 4 + 3; return demMo(S, at.dem) ? '' : ['Hạ trùm ' + STAGES[b].ten + ' đã', 'Hạ trùm ' + STAGES[b].ten + ' ban ngày thì đêm ở ' + AREAS[STAGES[b].a].ten + ' mở, còn ' + (b + 1 - S.clear) + ' ải']; }
  return at <= S.clear ? '' : ['Qua ' + STAGES[at - 1].ten + ' trước đã', at - S.clear > 1 ? 'Đang ở ' + STAGES[S.clear].ten + ', qua thêm ' + (at - S.clear) + ' ải nữa là tới đây' : 'Ải ' + STAGES[at - 1].ten + ' đang mở, qua là tới đây'];
}
// nút chính: vào được thì đánh, chưa thì nói còn thiếu gì
function bdNut(x, y, w, at, chu, c) { const t = bdThieu(at); if (t) btn('fight', x, y, w, 46, t[0], null, { size: 15.5, ic: 'khoa', is: 21, dis: 1, why: t[1] }); else btn('fight', x, y, w, 46, chu, () => vaoTran(at), { size: 18, f: 'd', c }); }

// tờ đủ: lần đầu, đánh lại, mở ra gì và cách mở
function thuongSheet(at) {
  const da = at.canh, dem = at.dem, st = da ? canhOf(da) : STAGES[dem != null ? dem : at], T = bdThuong(at), moi = da ? da > S.tang : dem != null ? !S.dem[dem] : at >= S.clear, thieu = bdThieu(at), ve = da ? () => new DaScr(da) : dem != null ? () => new MapScr(dem, 1) : () => new MapScr(at), tier = da || dem != null ? 2 : st.a;
  const bo = 'Đồ rơi thuộc các bộ: ' + Object.keys(SETS).filter(k => SETS[k].a <= tier).map(k => SETS[k].ten).join(', ') + '. Con ngồi nhà nhận nửa kinh nghiệm.';
  openModal(sheet(784, 318, (dem != null ? 'Đêm ' : '') + st.ten + ': thưởng và mở khoá', (x, y, w, h) => {
    const c = (w - 48) * .295, c3 = w - 48 - c * 2, y0 = y + 48, bl = lines(bo, c * 2 + 6, 12.6), hb = h - 48 - 14 - bl.length * 16;
    [[T.dau, dem != null ? 'Thắng lần đầu' : 'Qua lần đầu', moi], [T.lai, 'Đánh lại', !moi]].forEach(([t, ten, on], i) => {
      const X = x + 16 + i * (c + 8), xong = !i && !moi; rr(X, y0, c, hb, 12, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 4 : 2); tx(ten, X + 11, y0 + 15, 14.5, RED, { f: 'd', max: c - 46 }); if (xong) tick(X + c - 28, y0 + 5, 20); let q = y0 + 29; const D = bdDong(t), L = D.map(([, s]) => lines(s, c - 40, 13, 'x')), kc = Math.min(6, (hb - 34 - L.reduce((a, l) => a + Math.max(20, l.length * 16), 0)) / D.length);
      D.forEach(([ic, s], j) => { const l = L[j], hh = Math.max(20, l.length * 16); ico(G, ic, X + 8, q + hh / 2 - 10, 20, '#c98a45'); l.forEach((t2, m) => tx(t2, X + 33, q + hh / 2 + (m - (l.length - 1) / 2) * 16, 13, INK)); q += hh + kc; });
    }); bl.forEach((l, i) => tx(l, x + 18, y0 + hb + 15 + i * 16, 12.6, '#5d4a48', { f: 'b' }));
    const X = x + 32 + c * 2; let q = y0; const muc = t => { tx(t, X, q + 8, 13.5, '#8e2320'); q += 20; }, mats = (l, id) => { const z = Math.min(36, (c3 - 4) / l.length - 5); l.forEach((k, j) => { mat(k, 0, X + j * (z + 6), q, z, { toi: !S.own[k], v: S.own[k] ? '#57a84c' : INK }); zone(id + k, X + j * (z + 6) - 3, q - 3, z + 6, 42, () => go(new Detail(k, ve))); }); q += z + 7; };
    if (thieu) { ico(G, 'khoa', X - 2, q - 1, 20); lines(thieu[1] + '.', c3 - 24, 13, 'x').forEach(t => { tx(t, X + 22, q + 9, 13, '#8e2320'); q += 16.5; }); q += 7; } else if (dem == null) { tick(X, q - 1, 18); tx('Đã mở, đánh được', X + 25, q + 8, 13, '#2d6b4f'); q += 25; }
    if (dem != null) { const co = S.dem[dem]; muc('Ba ấn, mỗi ấn lấy một lần'); AN.forEach((t, k) => { an(X + 10, q + 10, 18, co >> k & 1); tx(t + (k === 2 ? ', trong ' + DEM[dem].vong + ' vòng' : '') + (co >> k & 1 ? ', có rồi' : ''), X + 26, q + 10, 13, INK, { max: c3 - 28 }); q += 23; }); tx('Mỗi ấn sau ấn đầu: +' + T.an.xu + ' xu, +' + T.an.mai + ' đá mài', X, q + 8, 13, '#4b3a3c', { f: 'b', max: c3 }); q += 24; muc('Đủ mốc ấn thì có quà lớn'); btn('moc', X, q, Math.min(c3, 210), 42, 'Đang có ' + soAn(S) + '/' + STAGES.length * 3 + ' ấn', demSheet, { c: '#5b3f8c', size: 14.5 }); return; }
    if (!da) { const ra = bdRa(at); if (ra.length) { muc('Tới ải này, ra trốn tìm ở ' + AREAS[st.a].ten + ':'); mats(ra, 'rm'); } }
    const D = bdMo(at), sau = !da && at + 1 < STAGES.length ? bdRa(at + 1) : []; if (D.length) { muc(da ? 'Qua cành này thì mở:' : 'Qua ải này thì mở:'); for (const [ic, t, k] of D) { ico(G, ic, X, q, 21, '#e6c497'); tx(t, X + 27, q + 11, 13, INK, { max: c3 - (k ? 52 : 29) }); if (k) { const m = X + 27 + Math.min(c3 - 52, tw_(t, 13)) + 7; G.save(); G.beginPath(); G.moveTo(m, q + 6); G.lineTo(m + 6, q + 11); G.lineTo(m, q + 16); G.strokeStyle = RED; G.lineWidth = 3; G.lineCap = 'round'; G.lineJoin = 'round'; G.stroke(); G.restore(); zone('bv' + k, X - 4, q - 9, c3 + 4, 40, () => bdBau(k)); } q += 24; } } else if (st.boss && !da) { muc('Trùm cuối của ban ngày'); }
    if (sau.length && q + 56 < y + h) { q += 3; muc('và ra trốn tìm ở ' + AREAS[STAGES[at + 1].a].ten + ':'); mats(sau, 'rs'); }
  }));
}
// tờ của một bảo vật làng, đọc được cả khi chưa có
function bdBau(k) { const d = BAU[k], s = d.cach + '. Đủ ' + d.du + ' ' + d.dv + ': ' + lc(moHT(d)) + '.', co = bauMo(S, k); openModal(sheet(480, w => 86 + Math.max(82, lines(d.ta, w - 128, 14).length * 19.4 + lines(s, w - 128, 14).length * 19.4 + 10), d.ten, (x, y, w, h) => { G.save(); if (!co) G.globalAlpha = .7; ico(G, k, x + 18, y + 50, 78); G.restore(); let q = y + 50; q += para(s, x + 110, q, w - 128, 14, INK) + 8; para(d.ta, x + 110, q, w - 128, 14, '#5d4a48'); ico(G, co ? 'sao' : 'khoa', x + 18, y + h - 33, 20); tx(co ? 'Có rồi, chọn ở Hành trang' : bauDk(k) + ' thì có', x + 44, y + h - 22, 13.5, co ? '#2d6b4f' : '#8e2320', { max: w - 60 }); })); }
// màn cao còn chỗ: ghi luôn bị động của cả ba con; chật thì chỉ ghi tên, chạm vào mặt con địch để đọc đủ
function bangNet(us, x, y, w, het, t) {
  const L = us.map(u => lines(netOf(u.id, u.evo).mo, w - 38, 12.8)), du = 21 + L.reduce((a, l) => a + Math.max(36, 20 + l.length * 16.5) + 5, 0) <= het - y; if (!du && het - y < 20 + us.length * 27) return y; tx(t, x, y + 8, 13, '#5d4a48', { f: 'b' }); y += 21;
  us.forEach((u, k) => { const nt = netOf(u.id, u.evo), l = L[k]; if (!du) { mat(u.id, u.evo, x, y, 24, { lw: 2 }); const a = tenThu(u.id, u.evo) + ': '; tx(a, x + 31, y + 12, 13, '#4b3a3c', { f: 'b' }); tx(nt.ten, x + 31 + tw_(a, 13, 'b'), y + 12, 13, RED, { max: w - 33 - tw_(a, 13, 'b') }); y += 27; return; } mat(u.id, u.evo, x, y, 30, { lw: 2 }); tx(nt.ten, x + 38, y + 8, 13.5, RED, { max: w - 38 }); l.forEach((s, i) => tx(s, x + 38, y + 24 + i * 16.5, 12.8, '#4b3a3c', { f: 'b' })); y += Math.max(36, 20 + l.length * 16.5) + 5; }); return y;
}
function hangDich(us, x, y, cw, ch, ve) { us.forEach((u, k) => { const X = x + k * (cw + 8); thuCard(X, y, cw, ch, { id: u.id, evo: u.evo, boss: u.boss }, { bare: 1 }); const t = 'Cấp ' + u.lv, z = cw > 90 ? 13 : 12, lw = tw_(t, z) + 11; rr(X - 4, y - 5, lw, z + 8, 7, u.boss ? RED : INK, u.boss ? GOLD : null, 2); tx(t, X + 1.5, y - 1 + z / 2, z, '#fff'); if (S.own[u.id]) tick(X + cw - 22, y + ch - 22); zone('fd' + k, X - 2, y - 4, cw + 4, ch + 6, () => dichSheet(u, ve, us.length === 3 ? k : null)); }); }
// hàng đầu của bảng: ba con địch và ô thưởng. Bảng cao thì ô thưởng nằm riêng một hàng bên dưới. duoi: chỗ phải chừa cho phần sau. Trả về y kế tiếp
function bdDau(us, x, y, w, het, duoi, at, moi, ve) {
  if (het - y > 230) { const cw = Math.min(112, (w - 16) / 3), ch = cw * 1.04; hangDich(us, x, y, cw, ch, ve); bdOThuong(x, y + ch + 9, w, 40, at, moi); return y + ch + 57; }
  const cw = Math.min((w - 24 - 100) / 3, Math.max(50, het - y - duoi) / 1.04), ch = cw * 1.04, X = x + cw * 3 + 24; hangDich(us, x, y, cw, ch, ve); bdOThuong(X, y - 2, x + w - X, Math.max(ch + 3, x + w - X > 168 ? 55 : 72), at, moi); return y + ch + 7;
}
// các dòng "qua rồi thì mở" cho bảng cao
function bdHangMo(at, x, y, w, het) { const D = bdMo(at); if (!D.length || het - y < 20 + D.length * 23) return y; tx(at.canh ? 'Qua cành này thì mở:' : 'Qua ải này thì mở:', x, y + 8, 13, '#5d4a48', { f: 'b' }); y += 20; for (const [ic, t, k] of D) { ico(G, ic, x, y, 20, '#e6c497'); tx(t, x + 26, y + 10, 13.5, INK, { max: w - 28 }); if (k) zone('bv' + k, x - 3, y - 9, w, 40, () => bdBau(k)); y += 23; } return y + 5; }
// bảng thấp mà còn một dòng trống thì tóm lại trong một câu
function bdGon(at, x, y, w, het) { const D = bdMo(at).map((d, i, l) => l.length > 1 ? d[1].split(', ')[0] : d[1]); if (!D.length || het - y < 18) return; let n = D.length, t; do t = 'Qua rồi mở: ' + D.slice(0, n).map((s, i) => i ? lc(s) : s).join(', ') + (n < D.length ? ' và ' + (D.length - n) + ' thứ nữa' : ''); while (tw_(t, 13, 'b') > w && --n > 0); tx(t, x, y + (het - y) / 2, 13, '#5d4a48', { f: 'b', max: w }); zone('gon', x - 4, y - 4, w + 8, het - y + 6, () => thuongSheet(at)); }
// xem trước một con địch: chỉ số, đồ đeo, bị động, bốn kỹ năng, và lối sang trang đủ của nó
function dichSheet(u, ve, cho) { // cho: nó đứng chỗ nào, cùng số với con nào đội mình thì đối mặt con đó
  const sp = SPECIES[u.id], nt = netOf(u.id, u.evo), sn = { y: 0 }, g = (u.gears || []).filter(Boolean), s = statsOf(u.id, u.lv, u.evo, u.gears || []), hp = Math.round(s.hp * (u.hpm || 1)), dong = 'Hệ ' + EL[sp.el].ten + (u.boss ? ', trùm' : '') + (g.length ? ', đeo ' + g.length + ' món ' + QUAL[Math.min(...g.map(k => k.q))].ten + ' +' + Math.min(...g.map(k => k.lv)) : ''); openModal(sheet(Math.min(760, W - 24), 372, tenThu(u.id, u.evo) + ', cấp ' + u.lv, (x, y, w, h) => {
    const a = 112, a0 = x + 26; thuCard(a0, y + 50, a, a * 1.04, { id: u.id, evo: u.evo, boss: u.boss }, { bare: 1 }); if (S.own[u.id]) tick(a0 + a - 22, y + 50 + a * 1.04 - 22); else nhanChua(a0 + a / 2, y + 50 + a * 1.04 - 3); [['tim', hp], ['toc', s.spd], ['cong', s.atk], ['phep', s.mag], ['giap', s.def], ['khang', s.res]].forEach(([k, v], i) => { ico(G, k, x + 18 + (i % 2) * 68, y + 181 + (i / 2 | 0) * 25, 19); tx(v, x + 41 + (i % 2) * 68, y + 191 + (i / 2 | 0) * 25, 13.5); });
    btn('dtr', x + 16, y + h - 56, 134, 44, 'Trang của nó', () => go(new Detail(u.id, ve || (() => new MapScr()))), { size: 13.5, c: '#2b6a78' });
    const X = x + 166, w2 = w - 182; const Xd = Math.max(X, x + 34 + tw_(tenThu(u.id, u.evo) + ', cấp ' + u.lv, 21, 'd')); let q = y + 48; ico(G, sp.el, Xd - 2, y + 17, 20); tx(dong, Xd + 23, y + 27, 13.5, EL[sp.el].d, { max: x + w - 54 - Xd - 23 }); ico(G, 'net', X - 2, q - 1, 21); tx('Bị động: ' + nt.ten, X + 25, q + 9, 14.5, RED, { max: w2 - 25 }); q += 22; q += hopNet('dbd', sn, X, q, w2 - 6, y + h - 12 - q - 8 - (S.team[cho] ? 19 : 0) - 8 - theCao(knOf(u.id, u.evo), (w2 - 8) / 2) * 2, u.id, u.evo) + 8; if (S.team[cho]) { tx('Đứng ' + CHO_TEN[cho].toLowerCase() + ', đối mặt ' + tenCo(S.team[cho]) + '. Chỗ đứng giờ chưa tính vào trận.', X, q + 5, 12.8, '#5d4a48', { f: 'b', max: w2 }); q += 19; } const kh = clamp((y + h - 12 - q - 8) / 2, 56, 88), kw = (w2 - 8) / 2; knOf(u.id, u.evo).forEach((k, i) => { const A = X + (i % 2) * (kw + 8), B = q + (i / 2 | 0) * (kh + 8), mo = KN_MO[i] > u.lv; theKN(A, B, kw, kh, k, sp.el, i, { khoa: mo ? KN_MO[i] : 0, cho: mo ? 'x' : '' }); zone('dk' + i, A, B, kw, kh, () => moKN(k, sp.el, i, s)); });
  }));
}
class MapScr {
  constructor(sel, dem) { this.name = 'map'; this.dem = dem ? 1 : 0; if (!S.tut.v8) { const cu = S.tut.v2 || S.wins, { v4, v6, v7 } = S.tut, moi = () => { for (const k of ['v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8']) S.tut[k] = 1; if (!v4) S.opt.auto = 0; commit(); }; if (cu) setTimeout(() => { if (scr === this && !trans && !modals.length && S && !S.tut.v8) { moi(); coGiMoi(v4, v6, v7); } }, 650); else moi(); } const n = Math.min(S.clear, STAGES.length - 1); this.sel = sel == null ? n : sel; this.a = STAGES[this.sel].a; this.t = 0; }
  draw(dt) {
    this.t += dt; const D = this.dem, ar = AREAS[this.a]; drawScene(G, ar.sc + (D ? '_d' : ''), 0, 0, W, H); khung('map', D ? 'Đảo đêm' : 'Đảo Lá'); const K = bdKhung(), { x0, L } = K, ty = 47, mo = S.clear >= 4;
    // vùng nào cũng mở ra xem được, vùng chưa tới thì có ổ khoá nhỏ
    const hep = L - x0 < 470, tn = hep ? (D ? 'Ngày' : 'Đêm') : D ? 'Ban ngày' : 'Đảo đêm', nw = tw_(tn, 13.5) + 42, tw3 = Math.min(142, (L - x0 - nw - 17) / 3), moV = i => D ? demMo(S, i * 4) : S.clear >= i * 4;
    AREAS.forEach((a, i) => { const open = moV(i), on = i === this.a, x = x0 + i * (tw3 + 5); rr(x, ty, tw3, 33, 11, on ? (D ? '#5b3f8c' : RED) : open ? '#2b5560' : '#3d4a50', INK, 2.5); if (!open) ico(G, 'khoa', x + 5, ty + 7, 19); tx(hep ? a.tat : a.ten, x + tw3 / 2 + (open ? 0 : 10), ty + 16.5, 13.5, open || on ? '#fff' : '#d5dfe0', { al: 'center', max: tw3 - (open ? 10 : 32) }); zone('ar' + i, x, ty - 4, tw3, 42, () => { this.a = i; this.sel = D ? this.demSel(i) : clamp(S.clear, i * 4, i * 4 + 3); }); });
    const nx = x0 + 3 * (tw3 + 5) + 2; rr(nx, ty, nw, 33, 11, D ? '#c98412' : mo ? '#37326b' : '#4a4d6b', INK, 2.5); ico(G, D ? 'nang' : 'trang', nx + 6, ty + 5, 23); if (!D && !mo) ico(G, 'khoa', nx + 17, ty + 15, 15); tx(tn, nx + 34, ty + 16.5, 13.5, '#fff'); zone('dem', nx - 2, ty - 4, nw + 4, 42, () => go(new MapScr(D ? this.sel : this.demSel(mo ? Math.min(this.a, Math.floor(S.clear / 4) - 1) : this.a), !D)));
    // hàng dưới cùng: hỏi hoặc số ấn, rồi một câu về vùng này
    let X = x0; if (D) { const t2 = soAn(S) + '/' + STAGES.length * 3 + ' ấn', w2 = tw_(t2, 13.5) + 40, Y = H - 42; rr(X, Y, w2, 32, 11, '#37326b', INK, 2.5); an(X + 18, Y + 16, 19, 1); tx(t2, X + 33, Y + 16, 13.5, '#ffe9a3'); zone('san', X - 3, Y - 4, w2 + 6, 42, demSheet); X += w2 + 9; } else { ibtn('hp', x0, H - 41, 30, 'hoi', help); X += 42; }
    const tr = STAGES[(D ? this.a : this.a - 1) * 4 + 3]; bdChu('', X, H - 40, moV(this.a) ? '' : 'khoa', moV(this.a) ? (D ? 'Mỗi ải đêm một luật, ba ấn' : 'Đã qua ' + clamp(S.clear - this.a * 4, 0, 4) + '/4 ải của ' + ar.ten) : 'Hạ trùm ' + tr.ten + (D ? ' ban ngày' : '') + ' thì mở', L - X);
    const [z, pt] = bdRai(NODE, x0, L, 47, 86); duong(pt);
    pt.forEach(([x, y], k) => { const i = this.a * 4 + k, st = STAGES[i], f = D ? DEM[i].foe[st.boss ? 1 : 0] : st.foe[st.boss ? 1 : 0], open = D ? demMo(S, i) : i <= S.clear; oAi('nd' + i, x, y, z, st.ten, [f[0], D ? f[1] : f[2] || 0], { boss: st.boss, open, done: !D && i < S.clear, on: i === this.sel, cur: !D && i === S.clear, an: D && open ? S.dem[i] : null }, () => { this.sel = i; }); });
    if (D) this.infoDem(K); else this.info(K);
  }
  demSel(a) { for (let i = a * 4; i < a * 4 + 4; i++) if (!(S.dem[i] & 1)) return i; return a * 4; }
  info(K) {
    const { x, y, w, h } = K, i = this.sel, st = STAGES[i], foes = foesFor(i), P1 = powerOfT(teamUnits(S), sucDoi(S)), P2 = powerOfT(foes), moi = i >= S.clear, mo = i <= S.clear, ve = () => new MapScr(i), X = x + 14, w2 = w - 28, by = y + h - 54; panel(x, y, w, h);
    const tt = !moi ? 'Đã qua' : mo ? 'Đang chờ đánh' : 'Chưa mở', wt = tw_(tt, 12.5) + 16; rr(x + w - 12 - wt, y + 9, wt, 22, 11, !moi ? '#57a84c' : mo ? '#c98412' : '#5b6b70', INK, 2); tx(tt, x + w - 4 - wt, y + 20, 12.5, '#fff'); tx(st.ten + (st.boss ? ', ải trùm' : ''), X, y + 20, 19, RED, { f: 'd', max: w2 - wt - 8 });
    const ra = bdRa(i), y0 = y + 41, cao = by - y0 > 230; let q = bdDau(foes, X, y0, w2, by - 4, 41, i, moi, ve);
    // con nào sẽ ra chơi trốn tìm nhờ ải này; không có con nào mới thì nói về trùm
    if (ra.length) { const z = Math.min(34, by - q - 5), l = lines('Tới ải này, trốn ở ' + AREAS[st.a].tat + ':', 98, 12.5); if (cao) { tx('Tới ải này thì ra chơi trốn tìm ở ' + AREAS[st.a].ten + ':', X, q + 8, 13, '#5d4a48', { f: 'b' }); q += 20; } else l.forEach((t, k) => tx(t, X, q + z / 2 + (k - (l.length - 1) / 2) * 15.5, 12.5, '#5d4a48', { f: 'b' })); const X1 = cao ? X : X + 104; ra.forEach((id, k) => { mat(id, 0, X1 + k * (z + 7), q, z, { toi: !S.own[id], v: S.own[id] ? '#57a84c' : INK }); zone('ra' + id, X1 - 3 + k * (z + 7), q - 3, z + 7, z + 6, () => go(new Detail(id, ve))); }); q += z + 9; }
    else if (st.boss) q += para('Trùm máu dày, cưỡng lại Tê và Ngủ gật một nửa số lần.', X, q, w2, 13, '#5d4a48') + 6;
    if (cao) { const q0 = q; q = bdHangMo(i, X, q, w2, by - 4); if (q === q0 && bdMo(i).length) { bdGon(i, X, q, w2, q + 22); q += 27; } bangNet(foes, X, q, w2, by - 4, 'Bị động của địch:'); } else bdGon(i, X, q - 4, w2, by - 2);
    bdNut(X, by, w2, i, st.boss ? 'Đánh trùm' : 'Vào trận', RED); bdDai(K, mo ? i : null, ve, P1, P2, foes);
  }
  infoDem(K) {
    const { x, y, w, h } = K, i = this.sel, st = STAGES[i], d = DEM[i], at = { dem: i }, foes = demFoes(i), P1 = powerOfT(teamFor(S, at), sucDoi(S, .5)), P2 = powerOfT(foes), c0 = S.dem[i], ve = () => new MapScr(i, 1), X = x + 14, w2 = w - 28, by = y + h - 54, mo = demMo(S, i), nen = '#e7e3f3'; panel(x, y, w, h, { fill: nen });
    // ba ấn: đủ chỗ thì nằm cùng hàng tên ải, không thì xuống dưới
    const T = ['Thắng', 'Không gục', d.vong + ' vòng'], lw = T.map(t => tw_(t, 12.5) + 22), tong = lw.reduce((a, b) => a + b, 0), tenW = tw_(st.ten, 19, 'd'), tren = tenW + tong + 28 <= w2, veAn = (X1, Y, gap) => T.forEach((t, k) => { an(X1 + 8, Y, 16, c0 >> k & 1); tx(t, X1 + 19, Y, 12.5, c0 >> k & 1 ? '#8e2320' : '#5d4a48'); X1 += lw[k] + gap; }); tx(st.ten, X, y + 20, 19, '#5b3f8c', { f: 'd', max: w2 }); if (tren) veAn(X + w2 - tong - 12, y + 20, 6); else if (!mo) tx('Chưa mở', X + w2, y + 20, 12.5, '#5d4a48', { al: 'right' });
    const ls = lines(d.luat.ten + ': ' + lc(d.luat.mo) + '.', w2 - 30, 13, 'x').slice(0, 3), hl = Math.max(26, ls.length * 16 + 3); let q = bdDau(foes, X, y + 41, w2, by - 4, hl + (tren ? 8 : 29), at, !c0, ve); ico(G, d.luat.ic, X - 2, q + hl / 2 - 13, 23); ls.forEach((l, k) => tx(l, X + 28, q + hl / 2 + (k - (ls.length - 1) / 2) * 16 - 1, 13, '#3c3350')); q += hl; if (!tren) { veAn(X, q + 10, Math.min(24, (w2 - tong) / 2)); q += 24; } bangNet(foes, X, q + 6, w2, by - 4, 'Bị động của địch:');
    btn('meo', X, by, 58, 46, 'Mẹo', () => openModal(sheet(440, w3 => 70 + lines(d.meo, w3 - 40, 15).length * 20.7, 'Mẹo ' + d.luat.ten.toLowerCase(), (a, b, w3) => para(d.meo, a + 20, b + 48, w3 - 40, 15))), { c: '#7b6a9c', size: 15 }); bdNut(X + 66, by, w2 - 66, at, c0 === 7 ? 'Đánh lại' : 'Vào đêm', '#5b3f8c'); bdDai(K, mo ? at : null, ve, P1, P2, foes, 'Tối đa cấp ' + d.tran + ', đồ +' + d.dlv, nen);
  }
}
// con ấn son nhỏ: đã có thì đỏ, chưa có thì nét nhạt
function an(x, y, s, co) { G.save(); G.translate(x, y); G.rotate(-.08); if (co) { rr(-s / 2, -s / 2, s, s, s * .16, RED, INK, 2); rr(-s * .32, -s * .32, s * .64, s * .64, s * .08, null, PAPER, s * .09); G.fillStyle = PAPER; G.strokeStyle = PAPER; G.beginPath(); G.moveTo(-s * .17, s * .15); G.quadraticCurveTo(-s * .2, -s * .17, s * .17, -s * .17); G.quadraticCurveTo(s * .2, s * .15, -s * .17, s * .15); G.fill(); G.lineWidth = s * .06; G.beginPath(); G.moveTo(-s * .24, s * .23); G.lineTo(-s * .1, s * .08); G.stroke(); } else { rr(-s / 2, -s / 2, s, s, s * .16, '#d9d5ea', '#6d6486', 2); } G.restore(); }
const anRow = (x, y, s, v) => { for (let k = 0; k < 3; k++) an(x + s / 2 + k * (s + 1), y, s, v >> k & 1); };
// quà của từng mốc ấn, cũng đọc từ hàm kết toán
const bdMoc = m => { const T = newSave(); for (const id of S.team) { addThu(T, id, 1); T.team.push(id); } T.moc = m; T.dem = STAGES.map((_, i) => i < MOC_AN[m] / 3 ? 7 : 0); const o = settle(T, { dem: 0 }, true, demFoes(0), () => .9999, { guc: 0, vong: 1, koBong: 0, cuoi: 1, te: 0, day: 0 }), q = o.gear.length ? o.gear[o.gear.length - 1].q : 1; return 'Một món đồ ' + QUAL[q].ten + (q < 4 ? ' trở lên' : '') + ', ' + o.ho + ' hổ phách'; };
function demSheet() {
  const T = MOC_AN.map((n, m) => [n + ' ấn', bdMoc(m)]); openModal(sheet(640, 268, 'Đảo đêm', (x, y, w, h) => {
    let q = y + 46; q += para('Mỗi ải đêm có một luật. Cấp và đồ chỉ tính tới một mức, duyên và hội còn một nửa, sức vùng giữ nguyên, túi quà mở 1 ô. Mỗi ấn lấy một lần: thắng, thắng mà không con nào gục, thắng nhanh.', x + 18, q, w - 36, 14, '#4b3a3c') + 10; const n = soAn(S), cw = (w - 52) / 3;
    T.forEach(([a, b], i) => { const co = S.moc > i, X = x + 18 + i * (cw + 8); rr(X, q, cw, 84, 12, co ? '#fff6dd' : '#ecdcb8', co ? GOLD : INK, co ? 4 : 2); an(X + 24, q + 24, 26, co); tx(a + (co ? ', đã nhận' : ''), X + 44, q + 24, 14.5, RED, { max: cw - 52 }); para(b, X + 12, q + 43, cw - 22, 12.8, '#4b3a3c'); }); tx('Đang có ' + n + '/' + STAGES.length * 3 + ' ấn' + (S.clear < 4 ? '. Hạ trùm ' + STAGES[3].ten + ' ban ngày thì đảo có ban đêm' : ''), x + w / 2, y + h - 22, 14.5, INK, { al: 'center', max: w - 36 });
  }));
}

// ===== Cây Đa: xem theo cụm 5 cành, cụm nào cũng kết bằng một chủ cành và có một kiểu trời =====
const daSc = n => n <= 10 ? 'da0' : n <= 25 ? 'da1' : 'da2';
const DA_CUM = 3; // xem trước được mấy cụm phía trên cụm đang leo
class DaScr {
  constructor(sel) { this.name = 'da'; this.t = 0; this.sel = sel || S.tang + 1; this.g = Math.floor((this.sel - 1) / 5); if (S.clear >= DA_MO && !S.tut.da) { S.tut.da = 1; commit(); } }
  draw(dt) {
    this.t += dt; const nx = S.tang + 1, open = S.clear >= DA_MO, g = this.g, lo = g * 5 + 1, gx = Math.floor((nx - 1) / 5), lt = canhOf(lo).luat; drawScene(G, daSc(lo), 0, 0, W, H); khung('da', 'Cây Đa'); const K = bdKhung(), { x0, L } = K, ty = 47;
    // đổi cụm: về cụm đang leo thì chọn cành đang leo, không thì chọn cành đầu cụm
    const doi = k => { this.g = g + k; this.sel = this.g === gx ? nx : this.g * 5 + (k < 0 ? 5 : 1); }, mui = (id, x, k, co) => { rr(x, ty, 44, 33, 11, co ? '#2b5560' : '#3d4a50', INK, 2.5); G.save(); if (!co) G.globalAlpha = .4; G.beginPath(); G.moveTo(x + 22 - 4 * k, ty + 9); G.lineTo(x + 22 + 5 * k, ty + 16.5); G.lineTo(x + 22 - 4 * k, ty + 24); G.lineWidth = 4; G.lineCap = 'round'; G.lineJoin = 'round'; G.strokeStyle = '#fff'; G.stroke(); G.restore(); zone(id, x - 2, ty - 5, 48, 43, () => co ? doi(k) : toast(k < 0 ? 'Đây là gốc cây rồi' : 'Cây leo mãi không hết, xem trước tới đây thôi')); };
    mui('cx0', x0, -1, g > 0); mui('cx1', L - 44, 1, g < gx + DA_CUM); rr(x0 + 49, ty, L - x0 - 98, 33, 11, '#7a4a1e', INK, 2.5); { const a = 'Cành ' + lo + ' đến ' + (lo + 4), b = lt.ten, wa = tw_(a, 14), wb = tw_(b, 13, 'b'), X = (x0 + L) / 2 - (wa + wb + 36) / 2; tx(a, X, ty + 16.5, 14, '#fff'); ico(G, bdTroi(lt), X + wa + 10, ty + 6.5, 20); tx(b, X + wa + 36, ty + 16.5, 13, '#fbe9c4', { f: 'b' }); }
    if (!open) bdChu('', x0, 87, 'khoa', 'Mở sau ải ' + STAGES[DA_MO - 1].ten + ', giờ qua ' + S.clear + '/' + DA_MO + ' ải', L - x0 - 120);
    B_IDS.filter(k => BAU[k].canh).forEach((k, i) => bdChu('cxk', x0, H - 40 - i * 34, k, bauMo(S, k) ? 'Đã có ' + BAU[k].ten : bauDk(k).replace(' của Cây Đa', '') + ' thì có ' + BAU[k].ten, L - x0, () => bdBau(k)));
    const [z, pt] = bdRai(NODE_DA, x0, L, 52, 86); duong(pt); pt.forEach(([x, y], k) => { const n = lo + k, st = canhOf(n), f = st.foe[st.boss ? 1 : 0]; oAi('cn' + n, x, y, z, st.boss ? 'Chủ cành ' + n : 'Cành ' + n, [f[0], f[2]], { boss: st.boss, open: open && n <= nx, done: n <= S.tang, on: n === this.sel, cur: n === nx && open, vat: B_IDS.find(b => BAU[b].canh === n) }, () => { this.sel = n; }); });
    this.info(K);
  }
  info(K) {
    const { x, y, w, h } = K, n = this.sel, at = { canh: n }, st = canhOf(n), foes = daFoes(n), P1 = powerOfT(teamUnits(S), sucDoi(S)), P2 = powerOfT(foes), moi = n > S.tang, mo = !bdThieu(at), ve = () => new DaScr(n), X = x + 14, w2 = w - 28, by = y + h - 54; panel(x, y, w, h);
    const tt = !moi ? 'Đã qua' : mo ? 'Đang leo tới' : 'Chưa mở', wt = tw_(tt, 12.5) + 16; rr(x + w - 12 - wt, y + 9, wt, 22, 11, !moi ? '#57a84c' : mo ? '#c98412' : '#5b6b70', INK, 2); tx(tt, x + w - 4 - wt, y + 20, 12.5, '#fff'); tx('Cành ' + n + (st.boss ? ', có chủ cành' : ''), X, y + 20, 19, RED, { f: 'd', max: w2 - wt - 8 });
    const lt = st.luat, ls = lines(lt.ten + ': ' + lc(lt.mo) + '.', w2 - 30, 13, 'x'), hl = Math.max(26, ls.length * 16 + 3); let q = bdDau(foes, X, y + 41, w2, by - 4, hl + 8, at, moi, ve); ico(G, bdTroi(lt), X - 2, q + hl / 2 - 13, 23); ls.forEach((l, k) => tx(l, X + 28, q + hl / 2 + (k - (ls.length - 1) / 2) * 16 - 1, 13, '#4b3a3c')); q += hl + 6; if (by - q > 60) q = bdHangMo(at, X, q, w2, by - 4); else bdGon(at, X, q - 2, w2, by - 2); bangNet(foes, X, q, w2, by - 4, 'Bị động của địch:');
    bdNut(X, by, w2, at, !moi ? 'Leo lại' : st.boss ? 'Đánh chủ cành' : 'Leo', RED); bdDai(K, mo ? at : null, ve, P1, P2, foes, S.tang ? 'Cao nhất: cành ' + S.tang : 'Chưa leo cành nào');
  }
}
