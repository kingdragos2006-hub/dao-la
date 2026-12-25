// ===== Danh sách thú: con đang có trước, con chưa có sau, tờ câu đố, chỗ rủ từng con =====
const SP_XEP = SP_IDS.filter(i => !SPECIES[i].mot).sort((a, b) => RING.indexOf(SPECIES[a].el) - RING.indexOf(SPECIES[b].el) || QUE[a] - QUE[b]);
// các thứ MỘT con được cộng, tách riêng từng món; nối lại thì ra đúng câu của moCua
const mucSuc = b => Object.keys(HK).filter(k => b.them[k]).map(k => HK[k](so(r2(b.them[k])))).concat(b.vung ? VUNG[b.vung.i].ngan(b.vung.v) : []);
// xếp vào n dòng: ưu tiên để trọn từng món trên một dòng, chật thì ngắt theo chữ, vẫn chật thì bớt hẳn từng món rồi báo còn mấy thứ
function gonSuc(b, w, size, n) {
  const l = mucSuc(b); if (!l.length) return ['Chưa được cộng gì'];
  for (let k = l.length; ; k--) {
    const m = l.slice(0, k).map((s, i) => i ? lc(s) : s).concat(k < l.length ? 'và ' + (l.length - k) + ' thứ nữa' : []).map((s, i, a) => i < a.length - 1 ? s + ',' : s), o = [''];
    for (const s of m) { const t = o[o.length - 1], c = t ? t + ' ' + s : s; if (t && tw_(c, size, 'b') > w) o.push(s); else o[o.length - 1] = c; }
    if (o.length <= n && o.every(s => tw_(s, size, 'b') <= w)) return o; const ls = lines(m.join(' '), w, size); if (ls.length <= n || k < 2) return ls.slice(0, n);
  }
}
const mui = (x, y) => { G.save(); G.translate(x, y); G.scale(.7, .7); G.beginPath(); G.moveTo(12, 8); G.lineTo(22, 17); G.lineTo(12, 26); G.strokeStyle = INK; G.lineWidth = 4; G.lineCap = 'round'; G.lineJoin = 'round'; G.stroke(); G.restore(); };
// ===== Chỗ rủ từng con: suy thẳng từ các ải, đúng luật của trốn tìm (tới ải nào thì con ở ải đó ra chơi) =====
const RA_AI = Object.fromEntries(SP_IDS.map(id => [id, [0, 1, 2].map(a => STAGES.findIndex((t, i) => t.a === a && raO(i).includes(id))).filter(i => i >= 0)])); // ải đầu tiên có nó ở từng vùng
const raNay = id => RA_AI[id].filter(i => S.clear >= i).map(i => STAGES[i].a); // các vùng nó đang chơi trốn tìm
const doDk = id => { const g = CAU_DO[id].goi; return g.slice(g.indexOf('. ') + 2).replace(/\.$/, ''); }; // riêng câu nói điều kiện
const doXong = id => S.cd[id] === 1 && !S.own[id]; // đã giải, đang chờ gặp
const noiVa = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' và ' + l[l.length - 1];
// câu đủ (không có dấu chấm cuối) và câu thật ngắn cho chỗ hẹp
function where(id) {
  if (SPECIES[id].mot) return S.own[id] ? 'Thú câu đố, đã giải và đã về đội' : doXong(id) ? 'Đã giải câu đố, nó đang chờ ở mục Thú, đấu thắng thì nó về đội' : 'Thú câu đố. ' + doDk(id) + ' (có địch từ cấp ' + DO_CAP + ') thì nó ra gặp, đấu thắng nó thì nó về đội';
  const co = raNay(id), t = 'kêu “' + TIENG[id] + '”'; if (co.length) return 'Đang chơi trốn tìm ở ' + noiVa(co.map(a => AREAS[a].ten)) + ', nghe ' + t + ' là nó';
  const i = RA_AI[id][0]; return 'Qua ải ' + STAGES[i - 1].ten + ' (còn ' + (i - S.clear) + ' ải nữa) thì nó ra chơi trốn tìm ở ' + AREAS[STAGES[i].a].ten + ', nghe ' + t + ' là nó';
}
function whereNgan(id) {
  if (SPECIES[id].mot) return S.own[id] ? 'Đã về đội' : doXong(id) ? 'Đang chờ gặp' : 'Giải câu đố của nó'; const co = raNay(id);
  return co.length > 2 ? 'Ở cả ba vùng' : co.length ? 'Ở ' + co.map(a => AREAS[a].tat).join(', ') : 'Qua ải ' + STAGES[RA_AI[id][0] - 1].ten;
}
// tên dài nhất phải vừa một thẻ mà chữ không nhỏ hơn mức nhỏ nhất
let theHep = [0, 0]; const theMin = () => { const s = chuMin(12); if (theHep[0] !== s) theHep = [s, Math.max(...SP_IDS.flatMap(id => SPECIES[id].ten.map(t => tw_(t, s)))) + 7]; return theHep[1]; };

const QUE_NGAN = ['Sương', 'Nồm', 'Sấm'], CHO_NGAN = CHO_TEN.map(t => { const k = t.split(' ').pop(); return k[0].toUpperCase() + k.slice(1); }); // tên ngắn cho nút lọc và nhãn chỗ đứng
class ThuScr {
  constructor() { this.name = 'thu'; this.sc = { y: ThuScr.y || 0 }; }
  draw() {
    drawScene(G, 'suong', 0, 0, W, H); G.fillStyle = 'rgba(12,47,58,.72)'; G.fillRect(0, 0, W, H); khung('thu', 'Thú'); const x0 = RAIL + 8, lw = Math.min(H > 420 ? 290 : clamp(W * .298, 250, 290), Math.max(250, W - 540)); // màn hẹp thì nhường chỗ cho hàng lọc
    this.doi(x0, lw); const gx = x0 + lw + 10, gw = W - gx - 8; const y1 = this.loc(gx, 45, gw); this.luoi(gx, y1, gw, H - y1); ThuScr.y = this.sc.y;
  }
  // đội hình và những gì đội đang được
  doi(x0, lw) {
    const B = sucBo(S), R = sucDoi(S), pw = powerOfT(teamUnits(S), R), nd = B.ds.filter(d => d.l === 'duyen').length, nh = B.ds.length - nd, nv = [0, 1, 2].filter(a => mucVung(S, a)).length;
    tx('Đội hình', x0, 51, 14.5, '#ffe9a3'); tx('Lực đội ' + pw, x0, 67, Math.max(13, chuMin(12)), '#fff'); this.nutCho(x0 + lw, 43);
    let y = 80; const tw0 = (lw - 10) / 3, th = Math.min(tw0 * 1.24, H * .4, Math.max(84, H - 245)) - (this.bu || 0), fc = chuMin(12), hc = fc + 5.5;
    S.team.forEach((id, i) => { const u = S.own[id], x = x0 + i * (tw0 + 5), pc = tw_(CHO_NGAN[i], fc) + 20; thuCard(x, y, tw0, th, { id, lv: u.lv, evo: u.evo }, {}); if (canEvo(S, id)) evoTag(x, y, tw0, th); rr(x + (tw0 - pc) / 2, y + th - 2, pc, hc, hc / 2, '#ffe9a3', INK, 2.2); tx(CHO_NGAN[i], x + tw0 / 2, y + th - 2 + hc / 2, fc, INK, { al: 'center' }); zone('t' + i, x, y, tw0, th + hc - 1, () => this.mo(id)); }); y += th + hc + 3;
    // từng con trong đội đang được gì; khung thấp thì gộp số đếm lên dòng đầu
    const h0 = H - y - 10, gon = h0 < 200, gd = gon || this.chat, het = y + h0 - 4; panel(x0, y, lw, h0, { r: 12 }); zone('hoi', x0, y, lw, h0, () => { ThuScr.y = this.sc.y; go(new DuyenScr()); }); ico(G, 'duyen', x0 + 7, y + 4, gd ? 23 : 28); tx(gd ? 'Duyên ' + nd + '/' + D_IDS.length + ', hội ' + nh + '/' + Object.keys(HOI).length + ', vùng ' + nv + '/3' : 'Duyên, hội và vùng', x0 + (gd ? 35 : 42), y + (gd ? 16 : 20), 14.5, RED, { max: lw - 63 }); mui(x0 + lw - 30, y + (gd ? 4 : 8)); let q = y + (gd ? 31 : 40);
    if (!gd) { const cw3 = (lw - 32) / 3; [['Duyên', nd + '/' + D_IDS.length], ['Hội', nh + '/' + Object.keys(HOI).length], ['Vùng', nv + '/3']].forEach(([t, n], i) => { const X = x0 + 10 + i * (cw3 + 6); rr(X, q, cw3, 25, 8, '#ecdcb8', INK, 1.8); tx(t + ' ' + n, X + cw3 / 2, q + 12.5, 13, INK, { al: 'center', max: cw3 - 8 }); }); q += 33; }
    if (!S.team.some(id => mucSuc(R[id]).length)) q += para('Chưa con nào được cộng. Có đủ hai con của một duyên là hai con đó được cộng ngay, con kia ngồi nhà vẫn tính.', x0 + 12, q + 2, lw - 24, 13, '#4b3a3c') + 10;
    else { const r3 = (het - q) / 3; S.team.forEach(id => { const z = gon ? Math.min(34, r3 - 5) : 34, X = x0 + 16 + z, ls = gonSuc(R[id], lw - z - 26, 12.6, gon ? Math.max(1, Math.floor((r3 - 1) / 15.5)) : 3), co = mucSuc(R[id]).length, rh = gon ? r3 : Math.max(z, ls.length * 15.5) + 7; mat(id, S.own[id].evo, x0 + 8, q + (rh - z) / 2, z, { lw: 2 }); ls.forEach((l, i) => tx(l, X, q + rh / 2 + (i - (ls.length - 1) / 2) * 15.5, 12.6, co ? '#2d6b4f' : '#7b6a68', { f: 'b' })); q += rh; }); q += 5; }
    if (!gon) { G.fillStyle = 'rgba(42,24,32,.16)'; G.fillRect(x0 + 12, q, lw - 24, 2); const doi = S.team.map(id => ({ id, evo: S.own[id].evo })), can = 21 + doi.reduce((a, u) => a + Math.max(36, 20 + lines(netOf(u.id, u.evo).mo, lw - 62, 12.8).length * 16.5) + 5, 0); bangNet(doi, x0 + 12, q + 8, lw - 24, y + h0 - 6, 'Bị động của đội:');
      // thiếu chỗ cho đủ ba bị động thì gộp số đếm lên dòng đầu, vẫn thiếu thì thẻ đội hình thấp lại một chút
      const du = (this.bu || 0) + (this.chat ? 42 : 0) + q + 8 + can - (y + h0 - 6); this.chat = du > 0; this.bu = clamp(du - 42, 0, 20); }
  }
  // nút xếp chỗ đứng, mép phải ở xp
  nutCho(xp, y) {
    const f = chuMin(13.5), w = tw_('Xếp chỗ', f) + 46, x = xp - w, h = 32, d = isP('xc') ? 2.5 : 0; rr(x, y + 4, w, h - 4, 11, shade('#2b7a6b', -.4), INK, 2.5); rr(x, y + d, w, h - 4, 11, '#2b7a6b', INK, 2.5); veDoi(x + 20, y + d + 14, 9, '#ffe9a3'); tx('Xếp chỗ', x + 36, y + d + 14, f, '#fff'); zone('xc', x - 6, 40, w + 10, 40, () => choSheet());
  }
  // hàng lọc: hệ, quê, câu đố, có hay chưa. Nút nào cũng có hình ở trên, tên ở dưới. Nhớ tới khi đóng trang, không ghi vào bản lưu. Trả về chỗ danh sách bắt đầu
  loc(x, y, w) {
    const L = ThuScr.loc, h = 40, g = 3, fs = chuMin(12.2), zy = y - 4, zh = 46, cach = 6, bat = (l, k) => { const i = l.indexOf(k); if (i < 0) l.push(k); else l.splice(i, 1); }, doi = f => () => { f(); if (L.el.length === RING.length) L.el = []; if (L.que.length === 4) L.que = []; this.sc.y = 0; };
    const hang = k => [...RING.map(e => ({ id: 'le' + e, ic: e, t: k > 1 ? '' : EL[e].ten, on: L.el.includes(e), mo: L.el.length, c: EL[e].l, fn: () => bat(L.el, e) })), ...AREAS.map((A, i) => ({ id: 'l' + i, ic: VUNG[i].ic, t: k ? QUE_NGAN[i] : A.tat, on: L.que.includes(i), mo: L.que.length, fn: () => bat(L.que, i) })), { id: 'l4', ic: 'cau', t: k > 1 ? 'Đố' : 'Câu đố', on: L.que.includes(3), mo: L.que.length, fn: () => bat(L.que, 3) }, ...[['co', 'Đã'], ['chua', 'Chưa']].map(([k, t]) => ({ id: 'l' + k, t, on: L.co === k, mo: L.co, fn: () => { L.co = L.co === k ? '' : k; } }))];
    // mỗi nút chạm được ít nhất 40; còn chỗ thì ghi đủ tên vùng, thừa nữa thì chia đều. Máy nhỏ hẳn mới bỏ tên hệ rồi mới bóp nút
    let B, san = 40; const rong = b => Math.max(san, tw_(b.t, fs) + 6 + g), tong = () => B.reduce((a, b) => a + rong(b), 0) + cach * 2; for (const k of [0, 1, 2]) { B = hang(k); if (tong() <= w) break; } while (tong() > w && san > 30) san -= .5; const du = Math.max(0, w - tong()) / B.length; let X = x;
    B.forEach((b, i) => {
      if (i === 6 || i === 10) X += cach; const bw = rong(b) + du - g, cx = X + bw / 2, nhat = b.mo && !b.on, col = b.on ? INK : nhat ? '#a9c6c8' : '#fff'; rr(X, y, bw, h, 10, b.on ? b.c || GOLD : nhat ? '#1d434e' : '#2b5560', b.on ? b.c ? GOLD : '#fff1c9' : INK, b.on ? 3 : 2.2);
      if (b.ic) { G.save(); if (nhat) G.globalAlpha *= .55; if (b.t) ico(G, b.ic, cx - 11, y + 2.5, 22); else ico(G, b.ic, cx - 13, y + 7, 26); G.restore(); tx(b.t, cx, y + h - 9.5, fs, col, { al: 'center', max: bw - 2 }); } else { tx(b.t, cx, y + h / 2 - fs * .57, fs, col, { al: 'center' }); tx('có', cx, y + h / 2 + fs * .57, fs, col, { al: 'center' }); }
      zone(b.id, X - g / 2, zy, bw + g, zh, doi(b.fn)); X += bw + g;
    });
    if (!this.dangLoc()) return y + h + 5;
    const q = y + h + 6, f2 = chuMin(13), bw = tw_('Bỏ lọc', f2) + 30, cho = w - bw - 26; rr(x, q, w, 32, 10, 'rgba(10,28,34,.7)', null); tx(this.tenLoc(t => tw_(t, f2, 'b') <= cho), x + 12, q + 16, f2, '#ffe9a3', { f: 'b', max: cho }); rr(x + w - bw, q, bw, 32, 10, RED, INK, 2.5); tx('Bỏ lọc', x + w - bw / 2, q + 16, f2, '#fff', { al: 'center' }); zone('lx', x + w - bw - 6, q - 2, bw + 10, 40, () => { ThuScr.loc = { el: [], que: [], co: '' }; this.sc.y = 0; });
    return q + 38;
  }
  dangLoc() { const L = ThuScr.loc; return L.el.length || L.que.length || L.co; }
  // câu nói đang lọc gì; dài quá thì đếm số hệ, rồi đếm số vùng, chứ không thu nhỏ chữ
  tenLoc(vua) {
    const L = ThuScr.loc, hoac = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' hoặc ' + l[l.length - 1], el = RING.filter(e => L.el.includes(e)).map(e => EL[e].ten), q = [0, 1, 2].filter(r => L.que.includes(r)).map(r => AREAS[r].tat), cau = L.que.includes(3) ? ['thú câu đố'] : [];
    const viet = (a, b) => 'Đang lọc: ' + [el.length ? a && el.length > 1 ? el.length + ' hệ' : 'hệ ' + hoac(el) : '', [...(q.length ? [b && q.length > 1 ? q.length + ' vùng' : 'quê ' + q.join(' hoặc ')] : []), ...cau].join(' hoặc '), L.co === 'co' ? 'chỉ con đã có' : L.co ? 'chỉ con chưa có' : ''].filter(Boolean).join(', ');
    return [viet(0, 0), viet(1, 0), viet(1, 1)].find(vua) || viet(1, 1);
  }
  // xếp thứ tự và chỗ đặt, chỉ tính lại khi có gì đổi. Có: đội trước, rồi cấp cao. Chưa có: con gặp được ngay trước, rồi theo ải
  xep(gw) {
    const L = ThuScr.loc, key = [gw, U, S.team.join(), S.clear, SP_IDS.map(id => S.own[id] ? S.own[id].lv : doXong(id) ? 'x' : '').join(), L.el.join(), L.que.join(), L.co].join('|'); if (this.key === key) return this.o; this.key = key;
    const gp = 5, cot = Math.max(3, Math.floor((gw + gp) / (theMin() - 1 + gp))), cw = (gw - (cot - 1) * gp) / cot, ch = cw * 1.16, fs = chuMin(12), lh = fs * 1.24, sh = lh * 2 + 9, hop = id => (!L.el.length || L.el.includes(SPECIES[id].el)) && (!L.que.length || L.que.includes(SPECIES[id].mot ? 3 : QUE[id]));
    const all = [...SP_XEP, ...DO_IDS].filter(hop), hang = id => { const i = S.team.indexOf(id); return i >= 0 ? i - 1000 : -S.own[id].lv; }, gan = id => SPECIES[id].mot ? doXong(id) ? -2 : 99 : raNay(id).length ? -1 : RA_AI[id][0], xs = (l, f) => l.map((id, i) => [id, f(id), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(a => a[0]);
    const co = L.co === 'chua' ? [] : xs(all.filter(id => S.own[id]), hang), chua = L.co === 'co' ? [] : xs(all.filter(id => !S.own[id]), gan), o = { cw, ch, sh, fs, lh, the: [], dau: [], am: 0 }; let y = 0;
    for (const [l, t, them] of [[co, 'Đã có', 0], [chua, 'Chưa có', sh]]) { if (!l.length) continue; o.dau.push([t, y]); y += 25; l.forEach((id, i) => { o.the.push({ id, x: (i % cot) * (cw + gp), y: y + (i / cot | 0) * (ch + them + 9), h: ch + them, ng: them ? lines(whereNgan(id), cw - 16, fs, 'x') : null }); }); y += Math.ceil(l.length / cot) * (ch + them + 9); }
    const th = chua.filter(id => !SPECIES[id].mot); o.nhac = !th.length ? 'Giải được câu đố thì nó ra gặp, đấu thắng nó thì nó về đội' : 'Rủ về ở mục Trốn Tìm' + (th.some(id => !raNay(id).length) ? ', qua thêm ải thì thêm con ra chơi' : ''); o.cao = y; o.sot = L.co && !o.the.length ? all : []; return this.o = o;
  }
  luoi(gx, y1, gw, vh) {
    const o = this.xep(gw), { cw, ch, fs, lh } = o, f2 = chuMin(12.5);
    if (!o.the.length) { const s = !o.sot.length ? 'Không có con nào như vậy. Bỏ bớt một điều xem sao.' : (ThuScr.loc.co === 'co' ? 'Trong mấy con đã có thì không con nào như vậy. Con hợp mà chưa có: ' : 'Con như vậy thì có đủ cả rồi: ') + o.sot.map(id => tenThu(id, S.own[id] ? S.own[id].evo : 0)).join(', ') + '.', n = lines(s, gw - 40, 14.5).length * 20; rr(gx, y1 + 6, gw, n + 28, 12, 'rgba(10,28,34,.7)', 'rgba(248,236,210,.35)', 2); para(s, gx + 20, y1 + 20, gw - 40, 14.5, '#f3e2b8', { lh: 20 }); this.sc.y = 0; return; }
    scrollBox(this.sc, gx, y1, gw, vh, o.cao + 66, () => {
      const a = this.sc.y - 12, b = this.sc.y + vh + 12;
      for (const [t, y] of o.dau) if (y + 25 > a && y < b) { const Y = y1 + y + 11; tx(t, gx + 2, Y, 15, '#ffe9a3'); if (t === 'Chưa có') tx(o.nhac, gx + 14 + tw_(t, 15), Y, f2, '#cfe5e4', { f: 'b', max: gw - 24 - tw_(t, 15) }); }
      for (const c of o.the) {
        const id = c.id, x = gx + c.x, Y = y1 + c.y, u = S.own[id], mot = SPECIES[id].mot; zone((mot ? 'cd' : 'c') + id, x, Y, cw, c.h, () => this.mo(id)); const xong = !u && doXong(id); if (xong) zone('gap' + id, x, Y + ch - 3, cw, o.sh + 6, () => doSheet(id));
        if (c.y + c.h < a || c.y > b) { if (o.am <= o.the.indexOf(c) && !this.vua) { this.vua = 1; if (anhSo(id, u ? u.evo : 0, cw * 1.02 * RS()) !== 'c') { thuBase(id, u ? u.evo : 0, cw, ch, { nb: 1 }); o.am = o.the.indexOf(c) + 1; } } continue; } // chưa hiện: mỗi khung hình vẽ sẵn một thẻ để lúc cuộn không khựng
        if (u) { thuCard(x, Y, cw, ch, { id, lv: u.lv, evo: u.evo }, {}); if (S.team.includes(id)) rr(x - 2, Y - 2, cw + 4, ch + 4, 9, null, GOLD, 3.5); if (canEvo(S, id)) evoTag(x, Y, cw, ch); continue; }
        if (!xong) { rr(x + 4, Y + ch - 10, cw - 8, o.sh + 10, 8, '#17363f', 'rgba(243,226,184,.5)', 1.8); const n = c.ng.length, nay = !mot && raNay(id).length; c.ng.forEach((t, i) => tx(t, x + cw / 2, Y + ch + o.sh / 2 + (i - (n - 1) / 2) * lh, fs, nay ? '#ffe9a3' : '#cfe5e4', { al: 'center', max: cw - 12 })); }
        thuChua(x, Y, cw, ch, id);
        if (xong) { rr(x - 1, Y - 1, cw + 2, ch + 2, 9, null, GOLD, 3); const d = isP('gap' + id) ? 2 : 0; rr(x + 2, Y + ch + 5, cw - 4, o.sh - 6, 10, '#8a5a06', INK, 2.5); rr(x + 2, Y + ch + 2 + d, cw - 4, o.sh - 6, 10, GOLD, INK, 2.5); tx('Ra gặp', x + cw / 2, Y + ch + 2 + d + (o.sh - 6) / 2, chuMin(14), INK, { al: 'center', max: cw - 14 }); }
      }
      if (this.vua) { this.vua = 0; nudge(80); }
    });
  }
  mo(id) { ThuScr.y = this.sc.y; go(new Detail(id, () => new ThuScr())); }
}
ThuScr.loc = { el: [], que: [], co: '' };
// tờ câu đố: tên, câu đố và gợi ý đều để ngỏ; giải rồi thì có nút ra gặp
function doSheet(id) {
  const c = CAU_DO[id], sp = SPECIES[id], E = EL[sp.el], v = S.own[id] ? 2 : S.cd[id] === 1 ? 1 : 0, gy = c.goi + (v ? '' : ' Chỉ tính trận có địch từ cấp ' + DO_CAP + '.');
  const cuoi = v === 1 ? 'Một mình nó đấu cả đội, mỗi vòng đi hai lượt. Cấp ' + doLv(S) + ', đeo đồ như một con trong đội. Nó cũng được cộng duyên và hội, bằng mức trung bình của ba con đội mình. Thua thì gặp lại lúc nào cũng được.' : v ? 'Đã giải và đã về đội. Nó chỉ có một dạng, tới cấp ' + EVO_LV + ' là tự lớn, không cần hổ phách.' : 'Trận nào cũng tính: ải, đảo đêm, Cây Đa. Thắng đúng ý nó là nó chịu ra gặp, đấu thắng nó thì nó về đội.';
  const f1 = 16.5, f2 = Math.max(13.5, chuMin(12)), l1 = 23, l2 = f2 * 1.36, anh = w => clamp(w * .27, 130, 190), cot = w => w - anh(w) - 54, cao = w => { const k = cot(w); return Math.max(214, 52 + lines(c.do, k, f1, 'x').length * l1 + 6 + 20 + lines(gy, k, f2).length * l2 + 6 + lines(cuoi, k, f2).length * l2 + (v === 1 ? 72 : 14)); };
  openModal(sheet(720, cao, (v === 1 ? 'Đúng là nó rồi: ' : 'Câu đố của ') + sp.ten[0], (x, y, w, h) => {
    const a = anh(w), k = cot(w), X = x + 18 + a + 18, ph = h - 68; rr(x + 18, y + 50, a, ph, 14, E.l, INK, 3); const z = Math.min(a * .92, ph - 34); drawArt(G, id, 0, x + 18 + (a - z) / 2, y + 50 + (ph - 30 - z) / 2, z, { net: 1 }); const f = chuMin(12), r1 = tw_(E.ten, f) + 22 + f, cx = x + 18 + (a - r1) / 2; chip(cx, y + 50 + ph - f - 18, E.ten, E.d, { ic: sp.el, size: f });
    let q = y + 50; for (const l of lines(c.do, k, f1, 'x')) { tx(l, X, q + l1 / 2, f1, '#5b3f8c'); q += l1; } q += 6; tx(v ? 'Ý của nó' : 'Gợi ý', X, q + 9, chuMin(13), '#8e2320'); q += 20; q += para(gy, X, q, k, f2, INK, { lh: l2 }) + 6; para(cuoi, X, q, k, f2, '#5d4a48', { lh: l2 });
    if (v === 1) btn('dgap', X, y + h - 62, k, 48, 'Ra gặp nó', () => vaoTran({ do: id }), { size: 18, f: 'd', c: '#5b3f8c' });
  }));
}
const evoTag = (x, y, w, h) => { rr(x + 4, y + h * .48, w - 8, 22, 8, GOLD, INK, 2); tx('Tiến hoá!', x + w / 2, y + h * .48 + 11, chuMin(12.5), INK, { al: 'center', max: w - 14 }); };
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
  let chon = -1, vt = S.team.map((_, i) => i), luot = 0, truoc = -1, nhip = 0; const doc = () => S.team.map((id, i) => CHO_TEN[i] + ' ' + tenThu(id, S.own[id].evo)).join(', ');
  const cham = i => {
    if (chon === i) { chon = -1; sfx('tap'); return; } if (chon < 0) { chon = i; sfx('chon'); return; }
    const a = chon, n = ++luot; chon = -1; doiCho(S, a, i); [vt[a], vt[i]] = [vt[i], vt[a]]; truoc = a; commit(); sfx('lat'); say(doc()); const tu = vt.slice(), dat = e => { if (n === luot) { vt = tu.map((v, k) => v + (k - v) * e); nhip = Math.sin(Math.PI * e); } }; if (calm()) dat(1); else tw(360, dat, 'io', true);
  };
  const m = sheet(720, () => Math.min(470, H - 12), 'Xếp chỗ đứng', (x, y, w, h) => {
    const fs = chuMin(12.5), fx = x + 14, fy = y + 46, fw = w - 28, fh = h - 46 - fs - 19, id0 = chon < 0 ? null : S.team[chon];
    tx(id0 ? 'Chạm con muốn đổi chỗ với ' + tenThu(id0, S.own[id0].evo) : 'Chạm hai con là chúng đổi chỗ cho nhau', x + w - 56, y + 26, Math.max(13.5, fs), id0 ? '#8a5a06' : '#5d4a48', { f: id0 ? 'x' : 'b', al: 'right', max: w - 56 - 26 - tw_('Xếp chỗ đứng', 21, 'd') });
    G.save(); G.beginPath(); G.roundRect(fx, fy, fw, fh, 14); G.clip(); drawScene(G, 'san', fx, fy, fw, fh);
    // bên kia sân: ba chỗ trống, chỉ để hiểu hướng nhìn
    const cx = fx + fw / 2, bh = fs + 34, yb = fy + fh - 7 - bh, yn = yb - 15, dx = fw * .315, ye = fy + Math.max(23, fh * .12); for (const k of [-1, 0, 1]) veNong(cx + k * fw * .16, ye, fw * .056, 9, 1); tx('Phía địch', fx + 13, fy + 17, fs, '#fffaf0', { out: INK, ow: 4 });
    const z = Math.min(fw * .27, (yn - ye - 5) / .945), rx = Math.min(fw * .13, z * .56), X = v => cx + (v - 1) * dx; S.team.forEach((id, i) => veNong(X(i), yn - 3, rx, 17, 0, chon === i));
    // con đi vòng phía trước vẽ sau cùng
    S.team.map((id, i) => i).sort((a, b) => (a === truoc) - (b === truoc)).forEach(i => {
      const id = S.team[i], u = S.own[id], di = Math.abs(vt[i] - i) > .001 ? nhip * (i === truoc ? 1 : -1) : 0, q = z * (1 + di * .07), px = X(vt[i]), py = yn + 2 + di * 9 - (chon === i ? 5 : 0), ax = px - q / 2, ay = py - q * .945;
      if (chon === i) for (let k = 0; k < 10; k++) { const t = k * Math.PI / 5; drawArt(G, id, u.evo, ax + Math.cos(t) * 4, ay + Math.sin(t) * 4, q, { mode: GOLD, px: z * RS(), net: 1 }); }
      drawArt(G, id, u.evo, ax, ay, q, { px: z * RS(), net: 1 });
    });
    S.team.map((id, i) => i).sort((a, b) => Math.abs(vt[b] - b) - Math.abs(vt[a] - a)).forEach(i => {
      const id = S.team[i], u = S.own[id], sp = SPECIES[id], ten = tenThu(id, u.evo), on = chon === i, di = Math.abs(vt[i] - i) > .001, t2 = 'Hệ ' + EL[sp.el].ten + ', cấp ' + u.lv, f1 = Math.max(15, fs), r2_ = tw_(t2, fs, 'b') + fs * 1.3 + 4, bw = Math.min(dx - 10, Math.max(tw_(ten, f1), r2_) + 26), px = X(vt[i]);
      G.save(); if (di) G.globalAlpha *= 1 - nhip * .85; rr(px - bw / 2, yb + 3, bw, bh, 11, 'rgba(42,24,32,.35)'); rr(px - bw / 2, yb, bw, bh, 11, on ? '#fff1c9' : PAPER, on ? GOLD : INK, on ? 3.5 : 2.5); tx(ten, px, yb + 13 + f1 * .36, f1, INK, { al: 'center', max: bw - 12 }); const X2 = px - r2_ / 2, y2 = yb + bh - 4 - fs * .72; ico(G, sp.el, X2, y2 - fs * .65, fs * 1.3); tx(t2, X2 + fs * 1.3 + 4, y2, fs, '#5d4a48', { f: 'b' }); G.restore();
    });
    // nhãn chỗ đứng; đã chọn một con thì hai chỗ còn lại hiện mũi tên đổi
    S.team.forEach((id, i) => { const doi = chon >= 0 && chon !== i, pw = tw_(CHO_TEN[i], fs) + (doi ? 46 : 22), ph = fs + 6, d = doi && isP('cho' + i) ? 2 : 0, px = X(i) - pw / 2, py = yb - ph + 5 + d; rr(px, py, pw, ph, ph / 2, doi ? '#2b7a6b' : chon === i ? GOLD : '#ffe9a3', INK, 2.2); if (doi) veDoi(px + 19, py + ph / 2, 8, '#ffe9a3'); tx(CHO_TEN[i], doi ? px + 33 : X(i), py + ph / 2, fs, doi ? '#fff' : INK, { al: doi ? 'left' : 'center' }); zone('cho' + i, X(i) - dx / 2 + 1, ye + 12, dx - 2, fy + fh - ye - 12, () => cham(i), { snd: 0 }); });
    G.restore(); rr(fx, fy, fw, fh, 14, null, INK, 3); tx('Chỗ đứng chưa ảnh hưởng gì tới trận đấu. Sau này mới có tác dụng.', x + w / 2, y + h - 8 - fs * .6, fs, '#5d4a48', { f: 'b', al: 'center', max: w - 30 });
  });
  openModal(m); say(doc()); if (xong) { const canh = () => { if (modals.includes(m)) setTimeout(canh, 60); else try { xong(); } catch (e) { vuong(e); } }; setTimeout(canh, 60); }
}
