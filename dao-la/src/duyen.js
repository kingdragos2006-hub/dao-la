// ===== Màn duyên, hội, vùng và các tờ "được cộng gì" =====
const TIN_XANH = '#2d6b4f', CHU_MO = '#5d4a48';
// hàng chấm bậc: b bậc đang có, n tổng số bậc
const chamBac = (x, y, b, n, z = 9) => { for (let i = 0; i < n; i++) { G.save(); G.translate(x + z / 2 + i * (z + 3), y); G.rotate(.785); rr(-z * .38, -z * .38, z * .76, z * .76, 2, i < b ? RED : '#cbbd9c', INK, 1.8); G.restore(); } return n * (z + 3); };
const timNho = (x, y, z, n, max = THAN_MOC.length) => { for (let i = 0; i < max; i++) { G.save(); if (i >= n) G.globalAlpha *= .28; ico(G, 'tim', x + i * (z + 2), y - z / 2, z); G.restore(); } };
const mocSau = (k, v) => DK[DUYEN[k].t].moc.find(m => m > v);
// việc một con phải làm để qua mốc m. Thú câu đố không tiến hoá: tới cấp EVO_LV là tự lớn
const docCua = (id, t, m) => t !== 'lon' ? 'lên ' + DK[t].doc(m) : SPECIES[id].mot ? 'tới cấp ' + EVO_LV : 'tiến hoá';
const coMot = k => DUYEN[k].t === 'lon' && DUYEN[k].c.some(id => SPECIES[id].mot); // duyên đếm lớn mà có thú câu đố
const tenDK = k => coMot(k) ? 'Cùng lớn' : DK[DUYEN[k].t].ten;
// một câu nói duyên này còn thiếu gì
function duyenThieu(S, k) {
  const D = DUYEN[k], b = bacDuyen(S, k), T = DK[D.t]; if (!b) { const t = D.c.filter(id => !S.own[id]); return t.length > 1 ? 'Chưa có con nào' : 'Thiếu ' + tenThu(t[0], 0); }
  if (b >= D.h.length) return 'Đã tới bậc cao nhất'; const m = T.moc[b], l = D.c.filter(id => mucCua(S, id, D.t) < m); const v = l.map(id => docCua(id, D.t, m)), n = l.map(id => tenThu(id, S.own[id].evo)); return 'Bậc ' + (b + 1) + ': ' + (v.every(t => t === v[0]) ? n.join(' và ') + ' ' + v[0] : n.map((t, i) => t + ' ' + v[i]).join(', '));
}

// ---- từng con đang được gì ----
const trongDoi = id => S.team.includes(id), tenCo = id => tenThu(id, S.own[id] ? S.own[id].evo : 0);
// cờ đuôi nheo đỏ ở góc mặt: con này đang đứng trong đội
const coDoi = (x, y, z) => { G.save(); G.translate(x, y); G.lineCap = G.lineJoin = 'round'; G.strokeStyle = INK; G.beginPath(); G.moveTo(-z * .42, -z * .5); G.lineTo(z * .62, -z * .22); G.lineTo(z * .28, 0); G.lineTo(z * .62, z * .2); G.lineTo(-z * .42, z * .22); G.closePath(); G.lineWidth = 4.5; G.stroke(); G.beginPath(); G.moveTo(-z * .42, -z * .55); G.lineTo(-z * .42, z * .72); G.lineWidth = 3.4; G.stroke(); G.beginPath(); G.moveTo(-z * .42, -z * .5); G.lineTo(z * .62, -z * .22); G.lineTo(z * .28, 0); G.lineTo(z * .62, z * .2); G.lineTo(-z * .42, z * .22); G.closePath(); G.fillStyle = RED; G.fill(); G.restore(); };
const matDoi = (id, x, y, z, o = {}) => { mat(id, S.own[id] ? S.own[id].evo : 0, x, y, z, Object.assign({ toi: !S.own[id] }, o)); if (trongDoi(id) && !o.koCo) coDoi(x + z - 3, y + 3, clamp(z * .3, 11, 17)); };
// chọn câu dài nhất còn vừa chỗ
const vua = (l, w, size, f = 'b') => l.find(s => tw_(s, size, f) <= w) || l[l.length - 1];
const phanCua = b => [...Object.keys(HK).filter(k => b.them[k]).map(k => HK[k](so(b.them[k]))), ...(b.vung ? [VUNG[b.vung.i].ngan(b.vung.v)] : [])];
// tách dòng mà không bẻ con số khỏi chữ đi kèm
const dong = (s, w, size, f) => lines(s.replace(/(chí) (?=mạng)/gi, '$1\u00a0').replace(/(\d%?) (?=(máu|nộ|vòng|con)(?![a-zà-ỹ]))/g, '$1\u00a0').replace(/ (?=\+?\d+(,\d+)?%)/g, '\u00a0').replace(/(bậc|mức|cấp) (?=\d)/g, '$1\u00a0').replace(/(vòng) (\d), (\d), (\d)/gi, '$1\u00a0$2,\u00a0$3,\u00a0$4'), w, size, f).map(l => l.replace(/\u00a0/g, ' '));
// chữ một con đang được gì, gói trong n dòng; dài quá thì gộp phần đuôi thành "và 2 thứ nữa"
function gonCua(b, w, size, n, dau = '') { const p = phanCua(b); for (let m = p.length; m > 0; m--) { const t = dau + p.slice(0, m).map((t, i) => i ? lc(t) : t).join(', ') + (m < p.length ? ' và ' + (p.length - m) + ' thứ nữa' : ''); let l = dong(t, w, size); if (l.length > n) l = lines(t, w, size); if (l.length <= n || m === 1) return l; } return []; }
// con chưa được gì thì mách việc gần nhất
function goiY(id) {
  const l = [], a = QUE[id]; for (const k of duyenCua(id)) { const c = DUYEN[k].c.find(c => c !== id); if (!S.own[c]) l.push([1, 'Rủ ' + tenThu(c, 0) + ' về là có duyên']); }
  for (const k of hoiCua(id)) l.push([hoiMoc(k)[0] - coHoi(S, k), HOI[k].ten + ' thêm ', ' con là có']); l.push([VUNG[a].moc[0] - coVung(S, a), 'Thêm ', ' con quê ' + AREAS[a].ten + ' là có']);
  const m = l.filter(t => t[0] > 0).sort((a, b) => a[0] - b[0])[0]; return m ? m[2] ? m[1] + m[0] + m[2] : m[1] : 'Chưa có gì';
}
// chỗ rủ một con chưa có, câu dài trước câu ngắn sau. Cùng luật với where()
function noiRu(id) {
  if (SPECIES[id].mot) return S.cd[id] === 1 ? ['Đã giải, ra gặp ở trang Thú', 'Ra gặp ở trang Thú', 'Ra gặp được rồi', 'Ra gặp được'] : ['Giải câu đố ở trang Thú', 'Giải câu đố']; const a = [0, 1, 2].filter(a => tronMo(S, a) && tronAi(S, a)[id]); if (a.length) return ['Trốn tìm ở ' + a.map(i => AREAS[i].ten).join(', '), 'Ở ' + AREAS[a[0]].ten, AREAS[a[0]].ten];
  const t = STAGES[STAGES.findIndex((t, i) => raO(i).includes(id))].ten; return ['Trốn tìm từ ải ' + t, 'Từ ải ' + t, 'Ải ' + t];
}
// chỗ rủ của cả một nhóm, viết cùng một kiểu dài hay ngắn cho đều; thú câu đố thì tính riêng
function ruDeu(ids, w, size) { const vt = l => { const i = l.findIndex(s => tw_(s, size, 'b') <= w); return i < 0 ? 9 : i; }, m = Math.max(0, ...ids.filter(id => !SPECIES[id].mot).map(id => vt(noiRu(id)))); return id => { const l = noiRu(id); return l[Math.min(l.length - 1, SPECIES[id].mot ? vt(l) : m)]; }; }
const DO_CHU = '#8e2320', NHAN_W = () => tw_('chưa có', 12) + 12, nhanC = (x, cy) => nhanChua(x + NHAN_W() / 2, cy);
// các con của một hội hay một vùng: đã có trước, chưa có sau; mỗi ô có mặt, tên, và cấp hoặc chỗ rủ. Trả về chiều cao; do = 1 thì chỉ đo
function oThu(ids, x, y, w, hc, tt, mo, do_) {
  const cot = Math.max(1, Math.floor((w + 6) / 138)), cw = (w - (cot - 1) * 6) / cot, z = hc - 6; let q = y;
  for (const [t, l] of [['Đã có ', ids.filter(id => S.own[id])], ['Chưa có ', ids.filter(id => !S.own[id])]]) if (l.length) {
    if (!do_) { const c = t[0] === 'C' ? DO_CHU : TIN_XANH, a = t + (l.length === ids.length ? 'cả ' : '') + l.length + ' con'; tx(a, x + 2, q + 8, 12.6, c); G.fillStyle = 'rgba(42,24,32,.16)'; G.fillRect(x + 10 + tw_(a, 12.6), q + 8, Math.max(0, w - 12 - tw_(a, 12.6)), 1.5); } q += 18; const ru = do_ || t[0] !== 'C' ? null : ruDeu(l, cw - z - 16, 12.2);
    if (!do_) l.forEach((id, i) => { const X = x + (i % cot) * (cw + 6), Y = q + (i / cot | 0) * (hc + 5), o = S.own[id], A = X + z + 12, wa = cw - z - 16; rr(X, Y, cw, hc, 9, o ? '#ecdcb8' : '#ddd3bd', o ? INK : '#9c8c74', o ? 2 : 1.8); matDoi(id, X + 3, Y + 3, z, { lw: 1.8 }); tx(tenCo(id), A, Y + hc / 2 - 7, 12.6, o ? INK : '#54433f', { max: wa }); tx(o ? vua(['Cấp ' + o.lv + (trongDoi(id) ? ', trong đội' : ', ở nhà'), 'Cấp ' + o.lv], wa, 12.2) : ru(id), A, Y + hc / 2 + 8, 12.2, o ? TIN_XANH : DO_CHU, { f: 'b', max: wa }); zone(tt + ids.indexOf(id), X, Y - 2, cw, hc + 4, () => mo(id)); });
    q += Math.ceil(l.length / cot) * (hc + 5) + 2;
  } return q - y;
}
// các mức của hội hay vùng. Chỗ cao thì mỗi mức một dòng, chỗ thấp thì ba ô ngang. c: đang có mấy con, n: đủ cả là mấy
function hangMuc(x, y, w, M, V, c, m, n, cau, cao) {
  if (cao) { M.forEach((v, i) => hangBac(x, y + i * 24, w, v === n ? 'Đủ cả ' + v + ' con' : 'Có ' + v + ' con', cau(i), i < m ? 2 : i === m ? 1 : 0)); return M.length * 24 + 2; }
  const w1 = (w - 10) / 3; M.forEach((v, i) => { const X = x + i * (w1 + 5), co = i < m, sau = i === m, t = co ? 17 : 0; rr(X, y, w1, 24, 8, co ? '#dcebc4' : sau ? '#fff0c4' : '#efe3c6', co ? '#57a84c' : sau ? GOLD : '#b9aa88', 1.8); if (t) tick(X + 4, y + 4.5, 15); tx(vua(sau ? ['Thêm ' + (v - c) + ' con: ' + V[i], 'Thêm ' + (v - c) + ': ' + V[i]] : ['Có ' + v + ' con: ' + V[i], v + ' con: ' + V[i]], w1 - t - 13, 12.5), X + t + (w1 - t) / 2, y + 12, 12.5, co ? '#2d5b2f' : INK, { al: 'center', max: w1 - t - 6 }); }); return 28;
}
const rong_ = b => !b.ds.length && !b.vung;
// dải nói rõ ai được cộng. m: 2 đang giúp con trong đội, 1 đã có mà chưa con nào trong đội, 0 chưa có
const DAI = [['#e2d9c3', '#b3a488', CHU_MO], ['#f3ebcf', '#a9b08a', '#4c5b46'], ['#dcebc4', '#57a84c', '#2d5b2f']];
const dai = (x, y, w, h, s, m, size = 12.6) => { rr(x, y, w, h, 7, DAI[m][0], DAI[m][1], 1.8); tx(s, x + 4.5, y + h / 2, size, DAI[m][2], { f: m === 2 ? 'x' : 'b', max: w - 7 }); };
// dải một dòng, chữ nằm giữa; đưa nhiều câu thì lấy câu dài nhất còn vừa
const daiMot = (x, y, w, l, m) => { rr(x, y, w, 23, 8, DAI[m][0], DAI[m][1], 2); tx(vua(l, w - 14, 12.8, 'x'), x + w / 2, y + 11.5, 12.8, m ? '#2d5b2f' : INK, { al: 'center', max: w - 12 }); return 23; };
// chữ thưởng rút ngắn cho chỗ hẹp, và riêng con số để nói bậc sau
const HKN = { mau: v => 'Máu +' + v + '%', thu: v => 'Giáp, Kháng +' + v + '%', toc: v => 'Tốc +' + v + '%', cong: v => 'Công, Phép +' + v + '%', chi: v => 'Chí mạng +' + v + '%', khien: v => 'Khiên ' + v + '% máu', nang: v => 'Sẵn ' + v + ' nộ', hoi: v => 'Hồi ' + v + '% máu mỗi vòng', giam: v => 'Nhẹ đòn ' + v + '%' };
const soHK = (k, v) => HK[k](so(v)).match(/\+?[\d,]+(%( máu)?| nộ)/)[0], haiCau = (k, v) => [HK[k](so(v)), HKN[k](so(v))];
// một dòng bậc. m: 2 đã có (dấu tích), 1 bậc kế, 0 còn xa. b là [câu dài, câu ngắn]
const hangBac = (x, y, w, a, b, m) => { rr(x, y, w, 22, 7, ['#efe3c6', '#fff0c4', '#dcebc4'][m], ['#b9aa88', GOLD, '#57a84c'][m], 1.8); const f = m ? 'x' : 'b', c = m === 2 ? '#2d5b2f' : INK, t = m === 2 ? 20 : 0; if (t) tick(x + 5, y + 3.5, 15); if (m === 1) a = 'Tiếp: ' + lc(a); const wb = w - 20 - t - tw_(a, 12.6, f), l = vua(b, wb, 12.6, f); tx(a, x + 7 + t, y + 11, 12.6, c, { f }); tx(l, x + w - 7, y + 11, 12.6, c, { al: 'right', f, max: wb }); };
// bậc sau của duyên: ai cần gì thì được bao nhiêu
function duyenKe(S, k) { const D = DUYEN[k], b = bacDuyen(S, k); if (b >= D.h.length) return ['Đã tới bậc cao nhất']; const T = DK[D.t], m = T.moc[b], l = D.c.filter(id => mucCua(S, id, D.t) < m), t = ' thì ' + soHK(D.k, D.h[b]); if (coMot(k)) return [l.length > 1 ? 'Cả hai cùng lớn' + t : tenCo(l[0]) + ' ' + docCua(l[0], D.t, m) + t, 'Cùng lớn' + t]; const c = ' ' + docCua(l[0], D.t, m) + t; return [(l.length > 1 ? 'Cả hai' : tenCo(l[0])) + c, 'Một con' + c]; }
// lưới thẻ chia nhóm có tiêu đề. N: [[tiêu đề, [khoá...]]], cao(k, 1) khác 0 thì thẻ đứng một mình trong nhóm được trải hết bề ngang, ve(k, X, Y, w, h, rộng)
function luoiNhom(m, N, x, y, lw, h, cao, ve) {
  const cot = Math.max(2, Math.floor(lw / 210)), cw = (lw - (cot - 1) * 8) / cot, O = []; let q = 0;
  for (const [t, l] of N) { O.push([t, q]); q += 21; if (l.length === 1 && cao(l[0], 1)) { O.push([l[0], q, 0, cao(l[0], 1), 1]); q += cao(l[0], 1) + 9; continue; } for (let r = 0; r < l.length; r += cot) { const d = l.slice(r, r + cot), ch = Math.max(...d.map(k => cao(k))); d.forEach((k, i) => O.push([k, q, i, ch])); q += ch + 8; } q += 1; }
  if (m.nhin) { const o = O.find(o => o[3] && o[0] === m.nhin); m.nhin = null; if (o && o[1] + o[3] > h) m.sc.y = o[1] - 24; }
  scrollBox(m.sc, x, y, lw + 2, h, q, () => O.forEach(([k, a, i, ch, mot]) => { if (ch) return ve(k, x + 2 + i * (cw + 8), y + a + 2, mot ? lw - 2 : cw - 2, ch, mot); tx(k, x + 5, y + a + 10, 13, '#ffe9a3'); const w = tw_(k, 13); G.fillStyle = 'rgba(255,233,163,.28)'; G.fillRect(x + 13 + w, y + a + 9.5, Math.max(0, lw - w - 16), 1.5); }));
}
// hai dòng của thẻ đã có: đang được gì (dải màu), rồi bậc sau cần gì
const haiDong = (X, Y, w, mot, a, b, m) => { const x = mot ? X + w * .46 + 4 : X + 5, y = Y + (mot ? 7 : 49), ww = X + w - 5 - x; dai(x, y, ww, 20, vua(a, ww - 9, 12.8, 'x'), m, 12.8); tx(vua(b, ww - 8, 12.4), x + 5, y + (mot ? 32 : 29), 12.4, CHU_MO, { f: 'b', max: ww - 6 }); };
const theNen = (X, Y, w, h, co, on) => rr(X, Y, w, h, 12, co ? '#fff6dd' : '#d9cfb9', on ? GOLD : INK, on ? 4.5 : 2.5);

class DuyenScr {
  constructor(tab = 0, sel, ve) { this.name = 'duyen'; this.tab = tab; this.sel = sel; this.ve = ve || null; this.sc = { y: 0 }; this.s2 = { y: 0 }; this.xep(); }
  // mở trang một con rồi quay lại đúng thẻ và đúng chỗ đang chọn
  trang(id) { const t = this.tab, k = this.sel, ve = this.ve, a = this.sc.y, b = this.s2.y; go(new Detail(id, () => { const d = new DuyenScr(t, k, ve); d.sc.y = a; d.s2.y = b; d.nhin = null; return d; })); }
  // chia nhóm: đang giúp con trong đội, đã có mà nằm nhà, rồi tới cái còn thiếu (thiếu ít và dính tới đội thì lên trước)
  xep() {
    const nhom = (l, loai, diem, ten) => { const o = l.map(k => [loai(k), diem(k), k]).sort((a, b) => b[1] - a[1]); return ten.map((t, i) => [t, o.filter(a => a[0] === i).map(a => a[2])]).filter(t => t[1].length); }, doi = l => l.filter(trongDoi).length;
    this.nd = nhom(D_IDS, k => { const b = bacDuyen(S, k), c = DUYEN[k].c; return b ? doi(c) ? 0 : 1 : c.some(id => S.own[id]) ? 2 : 3; }, k => doi(DUYEN[k].c) * 10 + bacDuyen(S, k), ['Đang giúp con trong đội', 'Đã có, nhưng cả hai con đang ở nhà', 'Còn thiếu một con', 'Chưa có con nào']);
    this.nh = nhom(Object.keys(HOI), k => mucHoi(S, k) ? doi(HOI[k].tv) ? 0 : 1 : 2, k => mucHoi(S, k) ? doi(HOI[k].tv) * 10 + mucHoi(S, k) : (coHoi(S, k) - hoiMoc(k)[0]) * 10 + doi(HOI[k].tv), ['Đang giúp con trong đội', 'Đã có, nhưng đội mình không có con nào', 'Chưa đủ con']);
    const co = this.tab ? HOI : DUYEN; if (this.tab < 2) { if (co[this.sel]) this.nhin = this.sel; else this.sel = (this.tab ? this.nh : this.nd)[0][1][0]; } else this.sel = VUNG[this.sel] ? +this.sel : QUE[S.team[0]] || 0;
  }
  draw() {
    drawScene(G, 'suong', 0, 0, W, H); G.fillStyle = 'rgba(12,47,58,.76)'; G.fillRect(0, 0, W, H); const mn = !this.ve, xt = mn ? 13 : 50; if (mn) khung('duyen', '', []); else thanh('', () => go(this.ve()), []); const B = sucBo(S);
    const T = [['Duyên', B.ds.filter(d => d.l === 'duyen').length + '/' + D_IDS.length], ['Hội', B.ds.filter(d => d.l === 'hoi').length + '/' + Object.keys(HOI).length], ['Vùng', [0, 1, 2].filter(a => mucVung(S, a)).length + '/3']], tw3 = 104; T.forEach(([t, n], i) => tbtn('dt' + i, xt + i * (tw3 + 6), 5, tw3, t + ' ' + n, this.tab === i, () => { if (this.tab === i) return; this.tab = i; this.sel = null; this.sc = { y: 0 }; this.s2 = { y: 0 }; this.xep(); }));
    const X0 = xt + 3 * (tw3 + 6) + 8, l = lines(['Ở nhà cũng tính, nhưng chỉ hai con có duyên được cộng.', 'Ở nhà cũng tính, nhưng chỉ con trong hội được cộng.', 'Con quê ở đâu tự được sức vùng ở đó, khỏi phải chọn.'][this.tab], W - X0 - 12, 13); l.forEach((t, i) => tx(t, X0, 20 + (i - (l.length - 1) / 2) * 16, 13, '#ffe9a3', { f: 'b' }));
    const y = 48, h = H - y - this.day() - 14; if (this.tab === 0) this.duyen(10, y, h); else if (this.tab === 1) this.hoi(10, y, h); else this.vung(10, y, h);
  }
  // thanh dưới: ba con trong đội, mỗi con đang được gì. Mở từ menu thì chừa ô nút tròn bên phải. Trả về chiều cao
  day() {
    const g = 6, wd = this.ve ? W - 20 : oFab().x - 18, cw = (wd - g * 2) / 3, z = 34, wt = cw - z - 22, R = sucDoi(S), T = S.team.map(id => rong_(R[id]) ? dong(goiY(id), wt, 12.4) : gonCua(R[id], wt, 12.4, H > 420 ? 4 : 3)), hs = Math.max(this.ve ? z + 8 : FAB, Math.max(...T.map(l => l.length)) * 15 + 9), Y = H - hs - 8;
    S.team.forEach((id, i) => { const X = 10 + i * (cw + g), co = !rong_(R[id]); rr(X, Y, cw, hs, 11, co ? '#fff6dd' : '#e2d9c3', co ? GOLD : INK, 2.6); matDoi(id, X + 6, Y + (hs - z) / 2, z, { lw: 2 }); T[i].forEach((t, j) => tx(t, X + z + 15, Y + hs / 2 + (j - (T[i].length - 1) / 2) * 15, 12.4, co ? TIN_XANH : CHU_MO, { f: 'b' })); }); zone('tong', 10, Y, wd, hs, () => tongSheet()); return hs;
  }
  // ---- duyên đôi ----
  duyen(x, y, h) {
    const pw = clamp(W * .37, 282, 350), lw = W - pw - 28; luoiNhom(this, this.nd, x, y, lw, h, (k, mot) => bacDuyen(S, k) ? mot ? 56 : 88 : mot ? 0 : 58, (k, X, Y, cw, rh, mot) => {
      const D = DUYEN[k], T = DK[D.t], b = bacDuyen(S, k), tr = D.c.some(trongDoi), on = this.sel === k, z = cw < 240 ? 34 : 36, A = X + z * 2 + 22, w1 = (mot ? cw * .46 : cw) - z * 2 - 27; theNen(X, Y, cw, rh, b, on); D.c.forEach((id, j) => matDoi(id, X + 7 + j * (z + 4), Y + (b ? 8 : 11), z, { lw: 2, v: S.own[id] ? INK : '#6d6256' })); ico(G, 'duyen', X + z, Y + z - (b ? 5 : 2), 19);
      if (b) { tx(D.ten, A, Y + 16, 13.8, RED, { max: w1 }); const a = chamBac(A - 1, Y + 35, b, D.h.length, 9); ico(G, T.ic, A + a + 3, Y + 26, 17); tx(D.t === 'lon' ? tenDK(k) : T.so(mucDuyen(S, k)), A + a + 22, Y + 35, 12.6, INK, { f: 'b', max: w1 - a - 21 }); const t = haiCau(D.k, D.h[b - 1]); haiDong(X, Y, cw, mot, ['Cả hai: ' + lc(t[0]), ...t], duyenKe(S, k), tr ? 2 : 1); }
      else { const t = haiCau(D.k, D.h[0]); tx(D.ten, A, Y + 13, 13.5, '#5a4a44', { max: w1 }); tx(vua([...(D.c.some(id => S.own[id]) ? [] : ['Chưa có ' + D.c.map(tenCo).join(', ')]), duyenThieu(S, k)], w1, 12.4), A, Y + 29.5, 12.4, DO_CHU, { f: 'b', max: w1 }); tx(vua(['Có thì ' + lc(t[0]), 'Có thì ' + lc(t[1]), t[1]], w1, 12.4), A, Y + 45.5, 12.4, CHU_MO, { f: 'b', max: w1 }); }
      zone('dy' + k, X, Y, cw, rh, () => { this.sel = k; this.s2.y = 0; });
    });
    this.mot(this.sel, W - pw - 10, y, pw, h);
  }
  mot(k, x, y, w, h) {
    const D = DUYEN[k], T = DK[D.t], b = bacDuyen(S, k), tr = D.c.filter(trongDoi), ke = b > 0 && b < D.h.length, m = T.moc[b]; panel(x, y, w, h, { r: 12 }); tx(D.ten, x + 12, y + 18, 17, RED, { f: 'd', max: w - 34 - tw_(tenDK(k), 12.5) - 35 }); chip(x + w - 10 - tw_(tenDK(k), 12.5) - 35, y + 7, tenDK(k), '#37326b', { ic: T.ic, size: 12.5 });
    // mặt thú co lại để mọi bậc luôn hiện mà khỏi cuộn; chật quá thì xếp mặt và chữ nằm ngang
    const cw = (w - 32) / 2, du_ = h - 42 - 3 - 5 - D.h.length * 24 - 2, thieu = !b, z0 = Math.min(clamp(h * .24, 54, cw * .47), thieu ? cw - NHAN_W() - 15 : D.t === 'lon' ? cw - 86 : 99, du_ - 39), ngang = z0 < 42, z = ngang ? 34 : z0, hh = ngang ? du_ >= 59 ? 59 : 44 : z + 39;
    scrollBox(this.s2, x + 8, y + 36, w - 16, h - 42, this.full || 100, () => {
      let q = y + 39; const ruC = ruDeu(D.c.filter(id => !S.own[id]), cw - 14, 12.4); D.c.forEach((id, j) => {
        const X = x + 12 + j * (cw + 8), o = S.own[id], v = mucCua(S, id, D.t), du = v >= m, A = X + z + 17, wa = cw - (A - X) - 5, w9 = cw - 14, ru = o ? '' : ruC(id); rr(X, q, cw, hh, 11, o ? '#ecdcb8' : '#ddd3bd', o ? INK : '#9c8c74', 2); matDoi(id, X + (ngang ? 5 : 6), q + (ngang ? 5 : 6), z);
        const can = ke && D.t !== 'lon' ? du ? ['Đủ cho bậc ' + (b + 1), 'Đủ bậc ' + (b + 1), 'Đủ rồi'] : ['Cần ' + T.doc(m), 'Cần ' + (D.t === 'cap' ? m : T.doc(m))] : null, mau = du ? TIN_XANH : DO_CHU, o_ = ke && !can && !du ? 'Cần ' + docCua(id, D.t, m) : trongDoi(id) ? 'Trong đội' : 'Đang ở nhà';
        const thanhTien = (Y, h1) => { const p = D.t === 'cap' ? (o.lv + o.exp / expNeed(o.lv)) / m : (o.tm || 0) / THAN_MOC[m - 1]; bar(X + 8, Y, cw - 16, h1, Math.min(1, p), p >= 1 ? '#57a84c' : '#e07b2f'); };
        if (ngang) { tx(tenCo(id), A, q + 13, 13, o ? INK : '#54433f', { max: wa }); if (!o) nhanC(A - 2, q + 31); else { const t = T.so(v); tx(can ? vua([t + ', ' + lc(can[0]), t + ', ' + lc(can[can.length - 1]), lc(can[can.length - 1])], wa, 12.2) : t, A, q + 30, 12.2, can ? mau : INK, { f: 'b', max: wa }); }
          if (hh > 44) { if (o && can) thanhTien(q + 44, 9); else tx(o ? o_ : ru, X + 7, q + 48.5, 12.4, o ? CHU_MO : DO_CHU, { f: 'b', max: w9 }); } }
        else { tx(tenCo(id), X + 8, q + z + (o && can ? 16 : 14.5), 13.5, o ? INK : '#54433f', { max: w9 }); if (!o) nhanC(X + cw - 5 - NHAN_W(), q + 18); else { if (D.t === 'than') timNho(A, q + 21, Math.min(13, wa / 5 - 2), v); else tx(T.so(v), A, q + 21, D.t === 'lon' ? 12.6 : 13.5, INK, { max: wa }); if (can) tx(vua(can, wa, 12.3), A, q + 39, 12.3, mau, { f: 'b', max: wa }); }
          if (o && can) thanhTien(q + z + 25, 9); else tx(o ? o_ : ru, X + 8, q + z + 30.5, 12.4, o ? CHU_MO : DO_CHU, { f: 'b', max: w9 }); }
        zone('dc' + j, X, q, cw, hh, () => this.trang(id));
      }); q += hh + 5;
      D.h.forEach((v, i) => { hangBac(x + 12, q, w - 24, i ? coMot(k) ? 'Cả hai đã lớn' : (D.t === 'lon' ? 'Cả hai ' : 'Cùng ') + T.doc(T.moc[i]) : 'Đủ hai con', haiCau(D.k, v), i < b ? 2 : i === b ? 1 : 0); q += 24; });
      q += 5; q += daiMot(x + 12, q, w - 24, [...(b && tr.length === 1 ? ['Chỉ hai con này được cộng, đang giúp ' + tenCo(tr[0])] : []), 'Chỉ hai con này được cộng'], b ? tr.length ? 2 : 1 : 0);
      q += 7; for (const id of D.c) if (!S.own[id]) q += para(tenCo(id) + ': ' + lc(where(id)) + '.', x + 14, q, w - 28, 12.8, DO_CHU) + 5; q += para(D.ta, x + 14, q, w - 28, 12.8, CHU_MO) + 6; this.full = q - y - 36;
    });
  }
  // ---- hội ----
  hoi(x, y, h) {
    const pw = clamp(W * .42, 306, 380), lw = W - pw - 28; luoiNhom(this, this.nh, x, y, lw, h, (k, mot) => mucHoi(S, k) ? mot ? 56 : 88 : mot ? 0 : 62, (k, X, Y, cw, rh, mot) => {
      const A = HOI[k], c = coHoi(S, k), m = mucHoi(S, k), M = hoiMoc(k), tr = A.tv.filter(trongDoi), z = 22, wt = tr.length * (z + 7), t = haiCau(A.k, A.h[Math.max(0, m - 1)]); theNen(X, Y, cw, rh, m, this.sel === k); ico(G, A.ic, X + 8, Y + (m ? 11 : 9), 27, '#b5713c'); tx(A.ten, X + 42, Y + (m ? 15 : 14), 13.8, m ? RED : '#5a4a44', { max: (mot ? cw * .46 : cw) - 46 }); tr.forEach((id, j) => matDoi(id, X + (mot ? cw * .46 : cw) - 6 - wt + j * (z + 7), Y + (mot ? 27 : 24), z, { lw: 1.8, koCo: 1 }));
      if (m) { const a = chamBac(X + 41, Y + 35, m, 3); tx('có ' + c + '/' + A.tv.length, X + 45 + a, Y + 35, 12.6, INK, { f: 'b' }); haiDong(X, Y, cw, mot, ['Mỗi con: ' + lc(t[0]), ...t], [m < 3 ? 'Thêm ' + (M[m] - c) + ' con thì ' + soHK(A.k, A.h[m]) : 'Đã đủ cả hội'], tr.length ? 2 : 1); }
      else { const w1 = cw - 48; tx(vua(['Thêm ' + (M[0] - c) + ' con là có', 'Thiếu ' + (M[0] - c) + ' con'], w1 - wt, 12.4), X + 42, Y + 31, 12.4, '#8e2320', { f: 'b' }); { const w2 = cw - 20 - (wt ? wt + 4 : 0); tx(vua(['Mỗi con: ' + lc(t[0]), 'Mỗi con: ' + lc(t[1]), t[0], t[1]], w2, 12.4), X + 11, Y + 49, 12.4, CHU_MO, { f: 'b', max: w2 }); } }
      zone('hk' + k, X, Y, cw, rh, () => { this.sel = k; this.s2.y = 0; });
    });
    const k = this.sel, A = HOI[k], X = W - pw - 10, c = coHoi(S, k), m = mucHoi(S, k), M = hoiMoc(k), tr = A.tv.filter(trongDoi), co = 'Có ' + c + '/' + A.tv.length; panel(X, y, pw, h, { r: 12 }); ico(G, A.ic, X + 10, y + 6, 26, '#b5713c'); tx(A.ten, X + 42, y + 19, 17, RED, { f: 'd', max: pw - 42 - 26 - tw_(co, 14) }); tx(co, X + pw - 14, y + 19, 14, INK, { al: 'right' });
    // các mức luôn nằm ngoài phần cuộn; phần cuộn là từng con trong hội
    const cao = h > 300, vv = A.h[Math.max(0, m - 1)], gi = [HK[A.k](so(vv)), HKN[A.k](so(vv))]; let q = y + 39; q += hangMuc(X + 12, q, pw - 24, M, A.h.map(v => soHK(A.k, v).replace(' máu', '')), c, m, A.tv.length, i => haiCau(A.k, A.h[i]), cao); tx(vua(['Mỗi con trong hội: ' + lc(gi[0]), 'Mỗi con: ' + lc(gi[0]), 'Mỗi con: ' + lc(gi[1])], pw - 28, 12.8), X + 14, q + 8, 12.8, m ? TIN_XANH : CHU_MO, { f: 'b', max: pw - 28 }); q += 20;
    if (cao) q += daiMot(X + 12, q, pw - 24, [tr.length && m ? 'Đang giúp ' + tr.map(tenCo).join(', ') : 'Chỉ con trong hội này được cộng', 'Chỉ con trong hội này được cộng'], m ? tr.length ? 2 : 1 : 0) + 7; this.cacCon(A.tv, X, q, pw, y + h - 5 - q, 'hv');
  }
  // phần cuộn trong khung bên phải: từng con, cao thấp tuỳ chỗ
  cacCon(ids, X, q, pw, vh, tt) { const w = pw - 26, hc = [52, 44].find(c => oThu(ids, 0, 0, w, c, tt, null, 1) <= vh) || 34, full = oThu(ids, 0, 0, w, hc, tt, null, 1); scrollBox(this.s2, X + 8, q, pw - 18, vh, full, () => oThu(ids, X + 12, q, w, hc, tt, id => this.trang(id))); }
  // ---- sức vùng: tự có, khỏi chọn ----
  vung(x, y, h) {
    const lw = clamp(W * .32, 236, 290), ch = Math.min(106, (h - 16) / 3), giup = a => S.team.filter(id => QUE[id] === a), k = this.sel;
    VUNG.forEach((V, a) => {
      const Y = y + a * (ch + 8), m = mucVung(S, a), c = coVung(S, a), n = dongHuong(a).length, tr = giup(a), z = ch > 84 ? 40 : 32, A = x + z + 16, w1 = lw - z - 24, v = V.h[Math.max(0, m - 1)]; theNen(x, Y, lw, ch, m, k === a); ico(G, V.ic, x + 8, Y + (ch > 84 ? 10 : 7), z); const d = c + '/' + n, y1 = Y + (ch > 84 ? 18 : 15);
      tx(AREAS[a].ten, A, y1, 14.5, m ? RED : '#5a4a44', { f: 'd', max: w1 - tw_(d, 13.2) - 8 }); tx(d, x + lw - 9, y1, 13.2, INK, { al: 'right' }); tx(vua([(m ? '' : 'Có thì ') + lcN(V.ngan(v), !m), V.ngan(v)], w1, 12.4), A, y1 + 18, 12.4, m ? TIN_XANH : CHU_MO, { f: m ? 'x' : 'b', max: w1 });
      const p = chamBac(A, y1 + 35.5, m, 3), t = m < 3 ? 'Thêm ' + (V.moc[m] - c) + ' con thì ' + V.h[m] + '%' : 'Đã đủ cả vùng'; tx(t, A + p + 4, y1 + 35.5, 12.4, m ? CHU_MO : DO_CHU, { f: 'b', max: w1 - p - 4 }); if (ch > 84) { const N = tr.map(tenCo).join(', '); dai(x + 8, Y + ch - 30, lw - 16, 22, vua(m && tr.length ? ['Đang giúp ' + N, 'Đang giúp ' + tr.length + ' con trong đội'] : tr.length ? ['Trong đội có ' + N, 'Trong đội có ' + tr.length + ' con quê ở đây'] : ['Đội mình chưa có con quê ở đây'], lw - 26, 12.4), m ? tr.length ? 2 : 1 : 0, 12.4); }
      zone('vg' + a, x, Y - 2, lw, ch + 4, () => { this.sel = a; this.s2.y = 0; });
    });
    const V = VUNG[k], X = x + lw + 8, pw = W - 10 - X, l = dongHuong(k), c = coVung(S, k), m = mucVung(S, k), tr = giup(k), cao = h > 300, co = 'Có ' + c + '/' + l.length, w = pw - 24; panel(X, y, pw, h, { r: 12 }); ico(G, V.ic, X + 9, y + 5, 28); tx(AREAS[k].ten, X + 44, y + 19, 17, RED, { f: 'd' }); { const a = tw_(AREAS[k].ten, 17, 'd'); tx(V.ten, X + 54 + a, y + 20, 13, CHU_MO, { max: pw - 78 - a - tw_(co, 14) }); } tx(co, X + pw - 14, y + 19, 14, INK, { al: 'right' });
    let q = y + 39; q += hangMuc(X + 12, q, w, V.moc, V.h.map(v => v + '%'), c, m, l.length, i => [V.ngan(V.h[i])], cao); const vv = V.h[Math.max(0, m - 1)]; dong('Mỗi con quê ở đây: ' + lc(V.mo(vv)) + '.', w - 4, 12.8).forEach(t => { tx(t, X + 14, q + 8, 12.8, m ? TIN_XANH : CHU_MO, { f: 'b' }); q += 17; }); q += 3;
    if (cao && m && tr.length) q += daiMot(X + 12, q, w, ['Đang giúp ' + tr.map(tenCo).join(', ')], 2) + 7; this.cacCon(l, X, q, pw, y + h - 5 - q, 'vv' + k);
  }
}

// một con đang được gì, từng nguồn một. Con chưa có thì tính thử như đã về
function sucSheet(id, hs = 1) {
  const co = !!S.own[id], T = co ? S : Object.assign({}, S, { own: Object.assign({}, S.own, { [id]: { lv: 1, exp: 0, evo: 0, tm: 0, g: {} } }) }), b = sucCua(T, id, hs), ten = tenCo(id), ve = scr, di = !scr.tran, a = QUE[id], sc = { y: 0 };
  const tri = (n, h) => n === 'nang' ? Math.ceil(h * hs) : r2(h * hs), mo = (n, h) => HK[n](so(tri(n, h))), max = (n, l, b) => b < l.length ? 'cao nhất ' + soHK(n, tri(n, l[l.length - 1])) : '', R = [];
  for (const k of duyenCua(id)) { const d = b.ds.find(t => t.l === 'duyen' && t.k === k), D = DUYEN[k], kia = D.c.find(c => c !== id); R.push({ on: d ? 1 : 0, ic: 'duyen', a: 'Duyên ' + D.ten + (d ? ' bậc ' + d.b : ''), s: d ? 'Với ' + tenCo(kia) + '. ' + duyenThieu(T, k) : (co ? 'Rủ ' : 'Rủ cả ') + tenCo(kia) + ' về là có', v: d ? d.mo : mo(D.k, D.h[0]), c: max(D.k, D.h, d ? d.b : 0), tab: 0, k }); }
  for (const k of hoiCua(id)) { const d = b.ds.find(t => t.l === 'hoi' && t.k === k), A = HOI[k], M = hoiMoc(k), c = coHoi(T, k), n = M[d ? d.b : 0]; R.push({ on: d ? 1 : 0, ic: A.ic, a: A.ten + (d ? ' mức ' + d.b : ''), s: (co ? 'Có ' : 'Có nó là ') + c + '/' + A.tv.length + ' con. ' + (n ? 'Thêm ' + (n - c) + ' con ' + (d ? 'là lên mức ' + (d.b + 1) : 'nữa là có') : 'Đã đủ cả hội'), v: d ? d.mo : mo(A.k, A.h[0]), c: max(A.k, A.h, d ? d.b : 0), tab: 1, k }); }
  { const V = VUNG[a], c = coVung(T, a), m = b.vung ? b.vung.m : 0, n = V.moc[m]; R.push({ on: m ? 1 : 0, ic: V.ic, a: 'Sức vùng ' + AREAS[a].ten + (m ? ' mức ' + m : ''), s: 'Quê ở đây, có ' + (co ? '' : 'nó là ') + c + ' con. ' + (n ? 'Thêm ' + (n - c) + ' con ' + (m ? 'là lên mức ' + (m + 1) : 'nữa là có') : 'Đã tới mức cao nhất'), v: V.ngan(V.h[Math.max(0, m - 1)]), c: m < 3 ? 'cao nhất ' + V.h[2] + '%' : '', tab: 2, k: a }); }
  R.sort((p, q) => q.on - p.on); const non = R.findIndex(r => !r.on), tong = rong_(b) ? (co ? 'Chưa được gì. ' + goiY(id) + '.' : 'Rủ về thì chưa được gì ngay, dưới đây là thứ còn thiếu.') : (co ? '' : 'Rủ về là được ngay: ') + (co ? moCua(b) : lc(moCua(b))) + '.', phu = !co ? where(id) + '.' : hs !== 1 ? 'Ban đêm duyên và hội còn một nửa, sức vùng giữ nguyên.' : co && !rong_(b) ? 'Phần này của riêng nó, con khác trong đội có phần riêng.' : '', cao = w => { const n = lines(tong, w - 118, 14, 'x').length * 19.4 + (phu ? lines(phu, w - 118, 12.6, 'b').length * 17 + 3 : 0); return Math.max(co ? 56 : 62, n) + 8; };
  openModal(sheet(680, w => 62 + cao(w) + R.length * 49 + (non >= 0 ? 22 : 0) + 6, co ? ten + ' đang được gì' : 'Có ' + ten + ' thì được gì', (x, y, w, h) => { const full = cao(w) + R.length * 49 + (non >= 0 ? 22 : 0) + 8; scrollBox(sc, x + 12, y + 46, w - 24, h - 56, full, () => {
    let q = y + 52; matDoi(id, x + 22, q, 54); if (!co) nhanChua(x + 49, q + 53); if (di) zone('sf', x + 18, q - 4, 62, 66, () => { if (ve instanceof Detail && ve.id === id) closeModal(); else go(new Detail(id, () => ve)); }); { const n = para(tong, x + 94, q, w - 118, 14, rong_(b) ? CHU_MO : TIN_XANH, { f: 'x' }); if (phu) para(phu, x + 94, q + n + 1, w - 118, 12.6, !co ? DO_CHU : hs !== 1 ? '#5b3f8c' : CHU_MO, { f: 'b', lh: 17 }); } q += cao(w);
    R.forEach((r, i) => { if (i === non) { tx(non ? 'Còn mấy thứ chưa có' : 'Còn thiếu gì', x + 20, q + 9, 13.5, RED); q += 22; } const X = x + 16, ww = w - 32, wv = Math.max(tw_(r.v, 13.2), r.c ? tw_(r.c, 12.2, 'b') : 0), wa = ww - 46 - wv - (di ? 40 : 20); rr(X, q, ww, 43, 10, r.on ? '#fff6dd' : '#e2d9c3', r.on ? '#57a84c' : '#b3a488', 2); G.save(); if (!r.on) G.globalAlpha = .7; ico(G, r.ic, X + 7, q + 6, 31, '#b5713c'); G.restore(); tx(r.a, X + 46, q + 13, 13.6, r.on ? RED : '#5a4a44', { max: wa }); tx(r.s, X + 46, q + 30.5, 12.5, CHU_MO, { f: 'b', max: wa }); tx(r.v, X + ww - (di ? 30 : 12), q + (r.c ? 13.5 : 21.5), 13.2, r.on ? TIN_XANH : '#64534c', { al: 'right' }); if (r.c) tx(r.c, X + ww - (di ? 30 : 12), q + 30.5, 12.2, CHU_MO, { al: 'right', f: 'b' }); if (di) { mui(X + ww - 30, q + 9.5); zone('ss' + i, X, q, ww, 43, () => go(new DuyenScr(r.tab, r.k, () => ve))); } q += 49; });
  }); }));
}
// cả ba con trong đội, mỗi con một cột
function tongSheet() {
  const R = sucDoi(S), sc = { y: 0 }, chan = 'Con nào hưởng phần con nấy. Ban đêm duyên, hội còn một nửa. Thú câu đố được bằng mức trung bình của đội mình.';
  // mỗi cột là một dãy khối chữ [chữ, thụt, cỡ, màu, kiểu, biểu tượng, cách dưới]
  const cot = (id, w) => { const b = R[id], l = []; if (rong_(b)) return [['Chưa được gì', 0, 13.4, CHU_MO, 'x', '', 4], [goiY(id) + '.', 0, 12.8, CHU_MO, 'b', '', 4]]; l.push([moCua(b), 0, 13.2, TIN_XANH, 'x', '', 8]);
    b.ds.forEach(d => l.push([(d.l === 'duyen' ? 'Duyên ' : '') + d.ten + (d.l === 'duyen' ? ' bậc ' : ' mức ') + d.b, 25, 12.8, RED, 'x', d.l === 'duyen' ? 'duyen' : HOI[d.k].ic, 0], [(d.l === 'duyen' ? 'Với ' + d.ai : 'Có ' + d.ai.slice(3)) + ': ' + lc(d.mo), 25, 12.5, '#4b3a3c', 'b', '', 6])); if (b.vung) l.push(['Quê ' + AREAS[b.vung.i].ten + ' mức ' + b.vung.m, 25, 12.8, RED, 'x', VUNG[b.vung.i].ic, 0], [VUNG[b.vung.i].ngan(b.vung.v), 25, 12.5, '#4b3a3c', 'b', '', 6]); return l; };
  const lh = 1.32, caoK = (k, w) => dong(k[0], w - k[1], k[2], k[4]).length * k[2] * lh + k[6], rong = w => (w - 32 - 16) / S.team.length, cao = w => Math.max(...S.team.map(id => cot(id).reduce((a, k) => a + caoK(k, rong(w) - 20), 0))) + 56, caoC = w => lines(chan, w - 40, 12.6).length * 17.4 + 8;
  openModal(sheet(820, w => 56 + cao(w) + caoC(w) + 8, 'Từng con trong đội đang được gì', (x, y, w, h) => { const cw = rong(w), ch = cao(w); scrollBox(sc, x + 12, y + 46, w - 24, h - 56, ch + caoC(w) + 6, () => { S.team.forEach((id, i) => { const X = x + 16 + i * (cw + 8), Y = y + 49, co = !rong_(R[id]); rr(X, Y, cw, ch, 12, co ? '#fff6dd' : '#e2d9c3', co ? GOLD : '#b3a488', 2.5); matDoi(id, X + 9, Y + 9, 38, { lw: 2, koCo: 1 }); tx(tenCo(id), X + 56, Y + 20, 15, RED, { f: 'd', max: cw - 84 }); tx(co ? 'Cộng lại được' : 'Cấp ' + S.own[id].lv, X + 56, Y + 38, 12.4, CHU_MO, { f: 'b' }); mui(X + cw - 26, Y + 16);
      let q = Y + 54; for (const k of cot(id)) { if (k[5]) ico(G, k[5], X + 9, q, 19, '#b5713c'); const l = dong(k[0], cw - 20 - k[1], k[2], k[4]); l.forEach((t, j) => tx(t, X + 10 + k[1], q + k[2] * lh * (j + .5), k[2], k[3], { f: k[4] })); q += l.length * k[2] * lh + k[6]; } zone('tc' + i, X, Y, cw, ch, () => sucSheet(id)); }); para(chan, x + 20, y + 49 + ch + 7, w - 40, 12.6, CHU_MO); }); }));
}
