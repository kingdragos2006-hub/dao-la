// ===== Màn duyên, hội, vùng và các tờ "được cộng gì" =====
// Viết bằng hình: bên trái mũi tên là điều kiện, bên phải là được gì. Câu đủ chữ nằm ở goi(): giữ tay lên thẻ là đọc được
const TIN_XANH = '#2d6b4f', CHU_MO = '#5d4a48', DO_CHU = '#8e2320';
// hàng chấm bậc: b bậc đang có, n tổng số bậc
const chamBac = (x, y, b, n, z = 9) => { for (let i = 0; i < n; i++) { G.save(); G.translate(x + z / 2 + i * (z + 3), y); G.rotate(.785); rr(-z * .38, -z * .38, z * .76, z * .76, 2, i < b ? RED : '#cbbd9c', INK, 1.8); G.restore(); } return n * (z + 3); };
const timNho = (x, y, z, n, max = THAN_MOC.length) => { for (let i = 0; i < max; i++) { G.save(); if (i >= n) G.globalAlpha *= .28; ico(G, 'i_than', x + i * (z + 2), y - z / 2, z); G.restore(); } };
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
// con chưa được gì thì mách việc gần nhất: [còn thiếu mấy con, câu, dòng hình]
function viecGan(id) {
  const l = [], a = QUE[id]; for (const k of duyenCua(id)) { const c = DUYEN[k].c.find(c => c !== id); if (!S.own[c]) l.push([1, 'Rủ ' + tenThu(c, 0) + ' về là có duyên', '{chua}{duyen} ' + tenThu(c, 0)]); }
  for (const k of hoiCua(id)) { const n = hoiMoc(k)[0] - coHoi(S, k); l.push([n, HOI[k].ten + ' thêm ' + n + ' con là có', '{chua}' + HOI[k].ten + '  {thu}+' + n]); } { const n = VUNG[a].moc[0] - coVung(S, a); l.push([n, 'Thêm ' + n + ' con quê ' + AREAS[a].ten + ' là có', `{chua}{v${a}}{thu}+${n}`]); }
  return l.filter(t => t[0] > 0).sort((a, b) => a[0] - b[0])[0] || [0, 'Chưa có gì', '{chua}'];
}
const goiY = id => viecGan(id)[1];
// con chưa có thì tìm nó ở đâu, bằng hình: vùng đang ra chơi, câu đố, hay ải phải tới. Cùng luật với where()
function noiRu(id) {
  if (SPECIES[id].mot) return S.cd[id] === 1 ? '{danh}' : '{cau}'; const a = [0, 1, 2].filter(a => tronMo(S, a) && tronAi(S, a)[id]);
  return a.length ? a.map(i => `{v${i}}`).join('') : '{khoa} ' + STAGES[STAGES.findIndex((t, i) => raO(i).includes(id))].ten;
}
// mặt con chưa có thì thêm dấu hỏi ở góc dưới, con chưa tới ải thì ổ khoá
const matHoi = (id, x, y, z, o) => { matDoi(id, x, y, z, o); if (!S.own[id]) ico(G, noiRu(id)[1] === 'k' ? 'khoa' : 'i_chua', x + z * .62, y + z * .6, z * .46); };
// chỗ tìm, viết trong bề ngang w; chật thì bỏ ổ khoá trước tên ải, vì trên mặt đã có
const veCho = (id, x, y, w, z, them = '') => { let l = noiRu(id) + them; if (bhW(l, 12.1) > w) l = l.replace('{khoa} ', ''); bh(l, x, y, z, '#54433f', { max: w, goi: 0 }); };
// tên dài quá thì xuống hai dòng chứ không thu chữ dưới 12. Trả về 1 nếu phải hai dòng
function tenVua(t, x, y, w, z, col) { if (tw_(t, 12.1) <= w) { tx(t, x, y, z, col, { max: w }); return 0; } lines(t, w, 12.3, 'x').slice(0, 2).forEach((l, i) => tx(l, x, y - 6.5 + i * 13.5, 12.3, col, { max: w })); return 1; }
const rong_ = b => !b.ds.length && !b.vung;
// chữ thưởng rút ngắn cho chỗ hẹp
const HKN = { mau: v => 'Máu +' + v + '%', thu: v => 'Giáp, Kháng +' + v + '%', toc: v => 'Tốc +' + v + '%', cong: v => 'Công, Phép +' + v + '%', chi: v => 'Chí mạng +' + v + '%', khien: v => 'Khiên ' + v + '% máu', nang: v => 'Sẵn ' + v + ' nộ', hoi: v => 'Hồi ' + v + '% máu mỗi vòng', giam: v => 'Nhẹ đòn ' + v + '%' };
const haiCau = (k, v) => [HK[k](so(v)), HKN[k](so(v))];
// tách một thưởng thành phần hình và phần số, để hình chỉ phải vẽ một lần cho cả dãy bậc
const hinhHK = k => bhHK[k]('').match(/\{\w+\}/g), soHK = (k, v) => bhHK[k](so(v)).replace(/\{\w+\}/g, '');
const hinhVung = i => bhVung[i]('').replace('%', '').split(' ');
// điều kiện của bậc i trong một duyên
const dkDuyen = (k, i) => { const t = DUYEN[k].t; return t === 'lon' ? '{lon}×2' : `{${t}}${DK[t].moc[i]}`; };
// bậc sau của duyên, đủ câu
function duyenKe(S, k) { const D = DUYEN[k], b = bacDuyen(S, k); if (!b) return 'Có thì ' + lc(HK[D.k](so(D.h[0]))); if (b >= D.h.length) return 'Đã tới bậc cao nhất'; return duyenThieu(S, k) + ' thì ' + lc(HK[D.k](so(D.h[b]))); }
// nền thẻ, và nền của thứ đang được cộng. m: 2 đang giúp con trong đội, 1 đã có mà chưa con nào trong đội, 0 chưa có
const DAI = [['#e2d9c3', '#b3a488', CHU_MO], ['#f3ebcf', '#a9b08a', '#3f5a3c'], ['#dcebc4', '#57a84c', '#2d5b2f']];
const theNen = (X, Y, w, h, co, on) => rr(X, Y, w, h, 12, co ? '#fff6dd' : '#d9cfb9', on ? GOLD : INK, on ? 4.5 : 2.5);
/* Thẻ trong danh sách: tranh và chấm bậc bên trái; tên, đang được gì, rồi bậc kế ở bên phải.
   o: b bậc đang có, n tổng bậc, on đang chọn, giup (có con trong đội được hưởng), tv, tc (tranh rộng, cao), ve(x, y), ten, kq, ke (hai dòng hình), mats (con trong đội), hm = 1 thì mặt con trong đội nằm cạnh dòng đang được gì, cau */
function theBac(X, Y, w, h, o) {
  const veNoi = () => {
    const A = X + o.tv + 19, w1 = X + w - 9 - A, cao = o.b ? o.tc + 13 : o.tc, y0 = Y + (h - cao) / 2, k = o.b ? (h - 74) / 5 : 0, f = clamp(h / 100, 1, 1.22), mats = o.mats || [], n = mats.length, rk = o.b ? [bhW(o.kq, 15 * f) + 14, bhW(o.ke, 13.5 * f)] : [tw_(o.ten, 14 * f)], hm = o.b && (o.hm && w1 - rk[0] > 20 + n * 14 || rk[0] < rk[1] && w1 - rk[1] < 20 + n * 14) ? 0 : rk.length - 1, buoc = n > 1 ? clamp((w1 - rk[hm] - 34) / (n - 1), 12, 27) : 0, wm = n ? 25 + (n - 1) * buoc + 7 : 0; o.ve(X + 9, y0); if (o.b) chamBac(X + 9 + (o.tv - o.n * 12 + 3) / 2, y0 + o.tc + 9, o.b, o.n);
    const y1 = Y + (o.b ? 16 + k * 1.8 : h / 2 - 11), hai = tenVua(o.ten, A, y1, w1 - (o.b ? 0 : wm), 14 * f, o.b ? RED : '#54433f'), y2 = (o.b ? Y + 38 + k * 2.8 : y1 + 23) + hai * 4, hc = k < 0 || hai ? 20 : 23 * f;
    if (o.b) { const m = o.giup ? 2 : 1, ww = Math.min(w1, bhW(o.kq, 15 * f) + 14), y3 = Y + h - 14 - k + hai * 2; rr(A - 3, y2 - hc / 2, ww, hc, 8, DAI[m][0], DAI[m][1], 1.8); bh(o.kq, A + 4, y2, 15 * f, DAI[m][2], { goi: 0, max: ww - 13 }); if (o.ke) bh(o.ke, A, y3, 13.5 * f, CHU_MO, { goi: 0, max: w1 - (hm ? wm : 0) }); else ico(G, 'i_tich', A, y3 - 9, 18); }
    else bh(o.kq, A, y2 + (f - 1) * 14, 14 * f, '#54433f', { goi: 0, max: w1 }); mats.forEach((id, j) => matDoi(id, X + w - 2 - wm + j * buoc, !o.b ? y1 - 13 : hm ? Y + h - 32 - k : y2 - 12.5, 25, { lw: 1.8, koCo: 1 }));
  };
  if (o.b > 0) {
    const bacD = o.b >= o.n ? 4 : o.n <= 2 ? 2 : clamp(o.b + 1, 2, 4);
    const cChinh = o.giup ? (bacD >= 4 ? '#c8362c' : '#3d8b57') : (bacD >= 4 ? '#c98412' : '#9c7838');
    veKhungVat(X, Y, w, h, bacD, cChinh, { c2: o.giup ? '#57a84c' : GOLD, on: o.on, gon: 1, chu: 1, r: 12, seed: (o.ten || '').length * .7 + o.b }, veNoi);
  } else {
    theNen(X, Y, w, h, o.b, o.on);
    veNoi();
  }
  goi(X, Y, w, h, o.ten, o.cau, o.ic);
}
/* Thang bậc: mỗi bậc một ô, trên là điều kiện, dưới là được bao nhiêu; ô đầu là hình của thứ được cộng.
   dau: các dòng hình ở ô đầu, ds: [{ dk (dòng hình) hay mats (mặt thú), kq, m: 2 đã đạt, 1 bậc kế, 0 còn xa, ten: câu đủ chữ }] */
function thang(x, y, w, h, dau, cauDau, ds) {
  const g = 6, s0 = dau.length > 1 ? Math.min(16, h * .31) : 23, w0 = Math.max(30, ...dau.map(t => bhW(t, s0))) + (dau.some(t => /\}./.test(t)) ? 18 : 8), n = ds.length, X0 = x + w0, cw = (x + w - X0 - g * (n - 1)) / n, vua_ = (l, z) => { while (z > 12 && l.some(t => t && bhW(t, z) > cw - 10)) z -= .5; return z; }, s1 = vua_(ds.map(d => d.dk), 14.5), s2 = vua_(ds.map(d => d.kq), h > 56 ? 18 : 17);
  dau.forEach((t, i) => bh(t, x + (w0 - (w0 > 44 ? 14 : 6)) / 2, y + h * (i + .5) / dau.length, s0, INK, { al: 'center', goi: 0 })); goi(x - 2, y, w0, h, cauDau[0], cauDau[1]);
  ds.forEach((d, i) => { const X = X0 + i * (cw + g), M = [['#efe3c6', '#b9aa88'], ['#fff0c4', GOLD], ['#dcebc4', '#57a84c']][d.m], c = X + cw / 2; rr(X, y, cw, h, 9, M[0], M[1], d.m === 1 ? 3 : 2); if (d.mats) d.mats.forEach((id, j) => mat(id, S.own[id] ? S.own[id].evo : 0, c - 21 + j * 22, y + h * .3 - 10, 20, { lw: 1.6, toi: !S.own[id] })); else bh(d.dk, c, y + h * .3, s1, d.m ? INK : CHU_MO, { al: 'center', goi: 0 }); tx(d.kq, c, y + h * .72, s2, d.m === 2 ? '#2d5b2f' : d.m ? INK : CHU_MO, { al: 'center' }); if (d.m === 2) tick(X - 4, y - 5, 16); goi(X - g / 2, y, cw + g, h, d.ten); });
}
// các con của một hội hay một vùng: đã có trước, chưa có sau và mờ đi kèm chỗ tìm. Trả về chiều cao; do_ = 1 thì chỉ đo
function oThu(ids, x, y, w, hc, tt, mo, do_) {
  const cot = Math.max(1, Math.floor((w + 6) / 136)), cw = (w - (cot - 1) * 6) / cot, z = hc - 8, l = [...ids.filter(id => S.own[id]), ...ids.filter(id => !S.own[id])];
  if (!do_) l.forEach((id, i) => { const X = x + (i % cot) * (cw + 6), Y = y + 5 + (i / cot | 0) * (hc + 6), o = S.own[id], A = X + z + 15, wa = cw - z - 20; rr(X, Y, cw, hc, 9, o ? '#ecdcb8' : '#ddd3bd', o ? INK : '#9c8c74', o ? 2 : 1.8); matHoi(id, X + 4, Y + 4, z, { lw: 1.8 }); const hai = tenVua(tenCo(id), A, Y + hc / 2 - 8.5, wa, 13, o ? INK : '#54433f'); if (o) bh('{cap}' + o.lv, A, Y + hc / 2 + 10 + hai * 3.5, 13.5, INK, { goi: 0 }); else veCho(id, A, Y + hc / 2 + 10 + hai * 3.5, wa, 13.5); goi(X, Y, cw, hc, tenCo(id), o ? 'Cấp ' + o.lv + (trongDoi(id) ? ', trong đội' : ', ở nhà') : where(id)); zone(tt + ids.indexOf(id), X, Y - 2, cw, hc + 4, () => mo(id)); });
  return 5 + Math.ceil(l.length / cot) * (hc + 6);
}
// lưới thẻ chia nhóm, đầu nhóm là một hình. N: [[dòng hình, câu, [khoá...]]], cao(k), ve(k, X, Y, w, h)
function luoiNhom(m, N, x, y, lw, h, cao, ve) {
  const cot = Math.max(2, Math.floor(lw / 210)), cw = (lw - (cot - 1) * 8) / cot, O = []; let q = 0;
  for (const [t, c, l] of N) { O.push([[t, c], q]); q += 24; for (let r = 0; r < l.length; r += cot) { const d = l.slice(r, r + cot), ch = Math.max(...d.map(k => cao(k))); d.forEach((k, i) => O.push([k, q, i, ch])); q += ch + 8; } }
  if (m.nhin) { const o = O.find(o => o[3] && o[0] === m.nhin); m.nhin = null; if (o && o[1] + o[3] > h) m.sc.y = o[1] - 26; }
  scrollBox(m.sc, x, y, lw + 2, h, q, () => O.forEach(([k, a, i, ch]) => { if (ch) return ve(k, x + 2 + i * (cw + 8), y + a + 2, cw - 2, ch); const w = bh(k[0], x + 5, y + a + 11, 14.5, '#ffe9a3', { goi: 0 }); goi(x, y + a - 2, Math.max(60, w + 20), 25, k[1]); G.fillStyle = 'rgba(255,233,163,.28)'; G.fillRect(x + 13 + w, y + a + 10.5, Math.max(0, lw - w - 16), 1.5); }));
}

class DuyenScr {
  constructor(tab = 0, sel, ve) { this.name = 'duyen'; this.tab = tab; this.sel = sel; this.ve = ve || null; this.sc = { y: 0 }; this.s2 = { y: 0 }; this.xep(); }
  // mở trang một con rồi quay lại đúng thẻ và đúng chỗ đang chọn
  trang(id) { const t = this.tab, k = this.sel, ve = this.ve, a = this.sc.y, b = this.s2.y; go(new Detail(id, () => { const d = new DuyenScr(t, k, ve); d.sc.y = a; d.s2.y = b; d.nhin = null; return d; })); }
  // chia nhóm: đang giúp con trong đội, đã có mà nằm nhà, rồi tới cái còn thiếu (thiếu ít và dính tới đội thì lên trước)
  xep() {
    const nhom = (l, loai, diem, ten) => { const o = l.map(k => [loai(k), diem(k), k]).sort((a, b) => b[1] - a[1]); return ten.map(([t, c], i) => [t, c, o.filter(a => a[0] === i).map(a => a[2])]).filter(t => t[2].length); }, doi = l => l.filter(trongDoi).length;
    this.nd = nhom(D_IDS, k => { const b = bacDuyen(S, k), c = DUYEN[k].c; return b ? doi(c) ? 0 : 1 : c.some(id => S.own[id]) ? 2 : 3; }, k => doi(DUYEN[k].c) * 10 + bacDuyen(S, k), [['{i_co}', 'Đang giúp con trong đội'], ['{nha}', 'Đã có, nhưng cả hai con đang ở nhà'], ['{chua}1', 'Còn thiếu một con'], ['{chua}2', 'Chưa có con nào']]);
    this.nh = nhom(Object.keys(HOI), k => mucHoi(S, k) ? doi(HOI[k].tv) ? 0 : 1 : 2, k => mucHoi(S, k) ? doi(HOI[k].tv) * 10 + mucHoi(S, k) : (coHoi(S, k) - hoiMoc(k)[0]) * 10 + doi(HOI[k].tv), [['{i_co}', 'Đang giúp con trong đội'], ['{nha}', 'Đã có, nhưng đội mình không có con nào'], ['{chua}', 'Chưa đủ con']]);
    const co = this.tab ? HOI : DUYEN; if (this.tab < 2) { if (co[this.sel]) this.nhin = this.sel; else this.sel = (this.tab ? this.nh : this.nd)[0][2][0]; } else this.sel = VUNG[this.sel] ? +this.sel : QUE[S.team[0]] || 0;
  }
  draw() {
    drawScene(G, 'suong', 0, 0, W, H); G.fillStyle = 'rgba(12,47,58,.76)'; G.fillRect(0, 0, W, H); const mn = !this.ve, xt = mn ? 13 : 50; if (mn) khung('duyen', '', []); else thanh('', () => go(this.ve()), []); const B = sucBo(S), dem = l => B.ds.filter(d => d.l === l).length;
    hangTab(xt, 3, [['duyen', 'Duyên', dem('duyen') + '/' + D_IDS.length, 'Ở nhà cũng tính, nhưng chỉ hai con có duyên được cộng'], ['hoi3', 'Hội', dem('hoi') + '/' + Object.keys(HOI).length, 'Ở nhà cũng tính, nhưng chỉ con trong hội được cộng'], ['vung', 'Đồng hương', [0, 1, 2].filter(a => mucVung(S, a)).length + '/3', 'Con quê ở đâu tự được đồng hương ở đó, khỏi phải chọn']].map(([k, ten, so, cau], i) => ({ id: 'dt' + i, k, ten, so, cau, on: this.tab === i, fn: () => { if (this.tab === i) return; this.tab = i; this.sel = null; this.sc = { y: 0 }; this.s2 = { y: 0 }; this.xep(); } })), { h: 34, max: W - xt - 12 });
    const y = 48, h = H - y - this.day() - 14; if (this.tab === 0) this.duyen(10, y, h); else if (this.tab === 1) this.hoi(10, y, h); else this.vung(10, y, h);
  }
  // thanh dưới: ba con trong đội, mỗi con đang được gì. Mở từ menu thì chừa ô nút tròn bên phải. Trả về chiều cao
  day() {
    const g = 6, wd = this.ve ? W - 20 : oFab().x - 18, cw = (wd - g * 2) / 3, z = 40, wt = cw - z - 27, R = sucDoi(S), T = S.team.map(id => rong_(R[id]) ? viecGan(id)[2] : bhSuc(R[id])), s = T.some(t => bhDong(t, wt, 15).length > 2) ? 13.5 : 15, L = T.map(t => bhDong(t, wt, s)), hs = Math.max(this.ve ? z + 12 : FAB, Math.max(...L.map(l => l.length)) * s * 1.5 + 10), Y = H - hs - 8;
    zone('tong', 10, Y, wd, hs, () => tongSheet()); S.team.forEach((id, i) => { const X = 10 + i * (cw + g), co = !rong_(R[id]); rr(X, Y, cw, hs, 11, co ? '#fff6dd' : '#e2d9c3', co ? GOLD : INK, 2.6); matDoi(id, X + 8, Y + (hs - z) / 2, z, { lw: 2, koCo: 1 }); L[i].forEach((t, j) => bh(t, X + z + 17, Y + hs / 2 + (j - (L[i].length - 1) / 2) * s * 1.5, s, co ? TIN_XANH : CHU_MO, { goi: 0, max: wt })); goi(X, Y, cw, hs, tenCo(id), co ? moCua(R[id]) : goiY(id)); }); return hs;
  }
  // ---- duyên đôi ----
  duyen(x, y, h) {
    const pw = clamp(W * .37, 282, 350), lw = W - pw - 28; luoiNhom(this, this.nd, x, y, lw, h, k => bacDuyen(S, k) ? 76 : 56, (k, X, Y, cw, rh) => {
      const D = DUYEN[k], b = bacDuyen(S, k), z = cw < 240 ? 34 : 43; theBac(X, Y, cw, rh, { b, n: D.h.length, on: this.sel === k, giup: D.c.some(trongDoi), tv: z * 2 + 4, tc: z, ten: D.ten, kq: bhHK[D.k](so(D.h[Math.max(0, b - 1)])), ke: b && b < D.h.length ? dkDuyen(k, b) + ' {thi} ' + soHK(D.k, D.h[b]) : '', ic: 'duyen',
        cau: (b ? 'Cả hai: ' + lc(HK[D.k](so(D.h[b - 1]))) : duyenThieu(S, k)) + '. ' + duyenKe(S, k), ve: (x, y) => { D.c.forEach((id, j) => matDoi(id, x + j * (z + 4), y, z, { lw: 2, v: S.own[id] ? INK : '#6d6256' })); ico(G, 'duyen', x + z - 8, y + z - 14, 20); } }); zone('dy' + k, X, Y, cw, rh, () => { this.sel = k; this.s2.y = 0; });
    });
    this.mot(this.sel, W - pw - 10, y, pw, h);
  }
  mot(k, x, y, w, h) {
    const D = DUYEN[k], T = DK[D.t], b = bacDuyen(S, k), ke = b > 0 && b < D.h.length, m = T.moc[b]; panel(x, y, w, h, { r: 12 }); tx(D.ten, x + 13, y + 20, 17, RED, { f: 'd', max: w - 60 }); hinh(D.t, x + w - 38, y + 6, 28, 'Duyên theo: ' + lc(tenDK(k)), 'Cả hai con cùng nâng, bậc tính theo con thấp hơn. Chỉ hai con này được cộng');
    // chỗ cao thì mặt thú to, chữ nằm dưới; chỗ thấp thì mặt và chữ nằm ngang để thấy đủ mọi bậc mà khỏi cuộn
    const cw = (w - 32) / 2, dung = h - 44 - 60 - 16 - 62, doc = dung >= 128, du_ = doc ? 0 : clamp((dung - 40) / 70, 0, 1), hT = doc ? 62 : 50 + du_ * 13, z = doc ? Math.min(cw - 22, dung - 54, 124) : clamp(cw * .32, 34, 48) + du_ * 8, hh = doc ? z + 65 : 60 + du_ * 15, zt = doc ? 14 : 13 + du_ * 1.5;
    scrollBox(this.s2, x + 8, y + 37, w - 16, h - 42, this.full || 100, () => {
      let q = y + 41; D.c.forEach((id, j) => {
        const X = x + 12 + j * (cw + 8), o = S.own[id], v = mucCua(S, id, D.t), mt = SPECIES[id].mot, du = v >= m, A = doc ? X + 11 : X + z + (trongDoi(id) ? 17 : 13), wa = X + cw - 6 - A, y1 = doc ? q + z + 22 : q + 15 + du_ * 5; rr(X, q, cw, hh, 11, o ? '#ecdcb8' : '#ddd3bd', o ? INK : '#9c8c74', 2); matHoi(id, doc ? X + (cw - z) / 2 : X + 6, q + (doc ? 9 : (hh - z) / 2), z); const hai = tenVua(tenCo(id), A, y1 + (doc ? 0 : 1), wa, 13.5, o ? INK : '#54433f'), y2 = y1 + (doc ? 19 : 18.5 + du_ * 2) + hai * 6;
        if (o) { const p = D.t === 'cap' ? (o.lv + o.exp / expNeed(o.lv)) / m : D.t === 'than' ? (o.tm || 0) / THAN_MOC[m - 1] : du ? 1 : mt ? o.lv / EVO_LV : 0, t = D.t === 'lon' ? mt ? '{cap}' + o.lv + (ke ? '/' + EVO_LV : '') : '{lon}' + v + '/1' : `{${D.t}}${v}` + (ke ? '/' + m : ''); bh(t, A, y2, 14.5, ke && du ? TIN_XANH : INK, { max: wa, goi: 0 }); if (ke) bar(A, y2 + (hai ? 9.5 : 10.5 + du_), wa, hai ? 7 : 9, Math.min(1, p), p >= 1 ? '#57a84c' : '#e07b2f'); }
        else if (hai && !mt) veCho(id, A, y2 + 3, wa, 14.5, noiRu(id)[1] === 'k' ? '' : ' {keu}'); else { veCho(id, A, y2, wa, 14.5); const t = TIENG[id]; if (!mt && bhW('{keu}' + t, 12.1, 'b') <= wa) bh('{keu}' + t, A, y2 + 17, 12.5, '#7a3a1c', { max: wa, goi: 0, f: 'b' }); else if (!mt) tx(t, A, y2 + 17, 12.3, '#7a3a1c', { max: wa, f: 'b' }); }
        goi(X, q, cw, hh, tenCo(id), o ? T.so(v) + (ke ? du ? ', đủ cho bậc ' + (b + 1) : ', cần ' + docCua(id, D.t, m) : '') + (trongDoi(id) ? '. Trong đội' : '. Đang ở nhà') : where(id)); zone('dc' + j, X, q, cw, hh, () => this.trang(id));
      }); q += hh + 9;
      thang(x + 12, q, w - 24, hT, hinhHK(D.k), [hinhHK(D.k).map(t => tenBT(t.slice(1, -1))).join(', ')], D.h.map((v, i) => ({ mats: i ? null : D.c, dk: i ? dkDuyen(k, i) : '', kq: soHK(D.k, v), m: i < b ? 2 : i === b ? 1 : 0, ten: (i ? coMot(k) ? 'Cả hai đã lớn' : (D.t === 'lon' ? 'Cả hai ' : 'Cùng ') + T.doc(T.moc[i]) : 'Đủ hai con') + ': ' + lc(HK[D.k](so(v))) }))); q += hT + 8;
      q += para(D.ta, x + 14, q, w - 28, zt, CHU_MO, { lh: zt * 1.4 }) + 5; this.full = q - y - 37;
    });
  }
  // ---- hội ----
  hoi(x, y, h) {
    const pw = clamp(W * .42, 306, 380), lw = W - pw - 28; luoiNhom(this, this.nh, x, y, lw, h, k => mucHoi(S, k) ? 76 : 56, (k, X, Y, cw, rh) => {
      const A = HOI[k], c = coHoi(S, k), b = mucHoi(S, k), M = hoiMoc(k), them = b < 3 ? `{thu}${c}/${M[b]} {thi} ` : '', cau = i => lc(HK[A.k](so(A.h[i]))); theBac(X, Y, cw, rh, { b, n: 3, on: this.sel === k, giup: A.tv.some(trongDoi), tv: 36, tc: 36, ten: A.ten, kq: b ? bhHK[A.k](so(A.h[b - 1])) : them + bhHK[A.k](so(A.h[0])), ke: b && b < 3 ? them + soHK(A.k, A.h[b]) : '', mats: A.tv.filter(trongDoi), hm: 1, ic: A.ic,
        cau: 'Có ' + c + '/' + A.tv.length + ' con. ' + (b ? 'Mỗi con: ' + cau(b - 1) + '. ' : '') + (b < 3 ? 'Thêm ' + (M[b] - c) + ' con thì ' + cau(b) : 'Đã đủ cả hội'), ve: (x, y) => ico(G, A.ic, x, y, 36, '#b5713c') }); zone('hk' + k, X, Y, cw, rh, () => { this.sel = k; this.s2.y = 0; });
    });
    const k = this.sel, A = HOI[k], c = coHoi(S, k); this.bang(W - pw - 10, y, pw, h, { ic: A.ic, ten: A.ten, c, tv: A.tv, M: hoiMoc(k), m: mucHoi(S, k), dau: hinhHK(A.k), cauDau: [hinhHK(A.k).map(t => tenBT(t.slice(1, -1))).join(', '), 'Chỉ con trong hội này được cộng'], kq: i => soHK(A.k, A.h[i]), cau: i => HK[A.k](so(A.h[i])), tt: 'hv' });
  }
  // khung bên phải của hội và vùng: các mức luôn hiện, phần cuộn là từng con
  bang(X, y, pw, h, o) {
    const n = o.tv.length, hT = h > 300 ? 60 : 50, d = `{thu}${o.c}/${n}`, wd = bhW(d, 15); panel(X, y, pw, h, { r: 12 }); ico(G, o.ic, X + 10, y + 5, 29, '#b5713c'); const wt = pw - 46 - wd - 26; tx(o.ten, X + 46, y + 20, 17, RED, { f: 'd', max: wt }); const a = Math.min(wt, tw_(o.ten, 17, 'd')); if (o.phu && wt - a > 60) tx(o.phu, X + 56 + a, y + 21, 13, CHU_MO, { max: wt - a - 14 }); bh(d, X + pw - 14, y + 20, 15, INK, { al: 'right', cau: 'Có ' + o.c + '/' + n + ' con' });
    thang(X + 12, y + 44, pw - 24, hT, o.dau, o.cauDau, o.M.map((v, i) => ({ dk: '{thu}' + (i === o.m ? o.c + '/' : '') + v, kq: o.kq(i), m: i < o.m ? 2 : i === o.m ? 1 : 0, ten: (v === n ? 'Đủ cả ' : 'Có ') + v + ' con: ' + lc(o.cau(i)) })));
    const q = y + 48 + hT, vh = y + h - 5 - q, w = pw - 26, hc = [66, 56, 50].find(c => oThu(o.tv, 0, 0, w, c, o.tt, null, 1) <= vh) || 46; scrollBox(this.s2, X + 8, q, pw - 18, vh, oThu(o.tv, 0, 0, w, hc, o.tt, null, 1), () => oThu(o.tv, X + 12, q, w, hc, o.tt, id => this.trang(id)));
  }
  // ---- sức vùng: tự có, khỏi chọn ----
  vung(x, y, h) {
    const lw = clamp(W * .32, 236, 290), ch = Math.min(140, (h - 16) / 3), k = this.sel;
    VUNG.forEach((V, a) => {
      const Y = y + a * (ch + 8), b = mucVung(S, a), c = coVung(S, a), z = clamp(ch * .46, 34, 58), tr = S.team.filter(id => QUE[id] === a), them = b < 3 ? `{thu}${c}/${V.moc[b]} {thi} ` : ''; theBac(x, Y, lw, ch, { b, n: 3, on: k === a, giup: tr.length, tv: z, tc: z, ten: AREAS[a].ten, kq: b ? bhVung[a](so(V.h[b - 1])) : them + bhVung[a](so(V.h[0])), ke: b && b < 3 ? them + V.h[b] + '%' : '', mats: tr, ic: V.ic,
        cau: V.ten + ', cho con quê ở đây. ' + (b ? V.mo(V.h[b - 1]) + '. ' : '') + (b < 3 ? 'Thêm ' + (V.moc[b] - c) + ' con thì ' + V.h[b] + '%' : 'Đã đủ cả vùng'), ve: (x, y) => ico(G, V.ic, x, y, z) }); zone('vg' + a, x, Y - 2, lw, ch + 4, () => { this.sel = a; this.s2.y = 0; });
    });
    const V = VUNG[k], X = x + lw + 8; this.bang(X, y, W - 10 - X, h, { ic: V.ic, ten: AREAS[k].ten, phu: V.ten, c: coVung(S, k), tv: dongHuong(k), M: V.moc, m: mucVung(S, k), dau: hinhVung(k), cauDau: [V.ten, V.mo(V.h[Math.max(0, mucVung(S, k) - 1)]) + '. Chỉ con quê ở đây được cộng'], kq: i => V.h[i] + '%', cau: i => V.ngan(V.h[i]), tt: 'vv' + k });
  }
}

const DEM_NUA = '{dem}{duyen}{hoi3}50%', DEM_CAU = 'Ban đêm duyên và hội còn một nửa, đồng hương giữ nguyên';
// một con đang được gì, từng nguồn một. Con chưa có thì tính thử như đã về
function sucSheet(id, hs = 1) {
  const co = !!S.own[id], T = co ? S : Object.assign({}, S, { own: Object.assign({}, S.own, { [id]: { lv: 1, exp: 0, evo: 0, tm: 0, g: {} } }) }), b = sucCua(T, id, hs), ten = tenCo(id), ve = scr, di = !scr.tran, a = QUE[id], sc = { y: 0 }, tri = (n, h) => n === 'nang' ? Math.ceil(h * hs) : r2(h * hs), R = [];
  // mỗi nguồn: b bậc đang có, l trị từng bậc, kq dòng hình của bậc đang có (chưa có thì bậc đầu), dk điều kiện của bậc kế
  for (const k of duyenCua(id)) { const D = DUYEN[k], m = (b.ds.find(t => t.l === 'duyen' && t.k === k) || { b: 0 }).b, kia = D.c.find(c => c !== id), l = D.h.map(h => tri(D.k, h)); R.push({ b: m, ic: 'duyen', ten: D.ten, kia, dk: m ? m < l.length ? dkDuyen(k, m) : '' : S.own[kia] ? '' : noiRu(kia), l: l.map(v => soHK(D.k, v)), kq: bhHK[D.k](so(l[Math.max(0, m - 1)])), cau: (m ? 'Với ' + tenCo(kia) + '. ' + duyenThieu(T, k) : (co ? 'Rủ ' : 'Rủ cả ') + tenCo(kia) + ' về là có') + '. ' + HK[D.k](so(l[Math.max(0, m - 1)])), tab: 0, k }); }
  for (const k of hoiCua(id)) { const A = HOI[k], m = (b.ds.find(t => t.l === 'hoi' && t.k === k) || { b: 0 }).b, n = hoiMoc(k)[m], c = coHoi(T, k), l = A.h.map(h => tri(A.k, h)); R.push({ b: m, ic: A.ic, ten: A.ten, dk: `{thu}${c}/${n || A.tv.length}`, l: l.map(v => soHK(A.k, v)), kq: bhHK[A.k](so(l[Math.max(0, m - 1)])), cau: (co ? 'Có ' : 'Có nó là ') + c + '/' + A.tv.length + ' con. ' + (n ? 'Thêm ' + (n - c) + ' con ' + (m ? 'là lên mức ' + (m + 1) : 'nữa là có') : 'Đã đủ cả hội') + '. ' + HK[A.k](so(l[Math.max(0, m - 1)])), tab: 1, k }); }
  { const V = VUNG[a], c = coVung(T, a), m = b.vung ? b.vung.m : 0, n = V.moc[m]; R.push({ b: m, ic: V.ic, ten: AREAS[a].ten, dk: `{thu}${c}/${n || dongHuong(a).length}`, l: V.h.map(v => v + '%'), kq: bhVung[a](V.h[Math.max(0, m - 1)]), cau: 'Quê ở đây, có ' + (co ? '' : 'nó là ') + c + ' con. ' + (n ? 'Thêm ' + (n - c) + ' con ' + (m ? 'là lên mức ' + (m + 1) : 'nữa là có') : 'Đã tới mức cao nhất') + '. ' + V.mo(V.h[Math.max(0, m - 1)]), tab: 2, k: a }); }
  R.sort((p, q) => !!q.b - !!p.b); const non = R.findIndex(r => !r.b), rg = rong_(b), tong = rg ? co ? viecGan(id)[2] : '{chua}' : bhSuc(b), phu = !co ? noiRu(id) + (SPECIES[id].mot ? '' : '  {keu}' + TIENG[id]) : hs !== 1 ? DEM_NUA : '', dH = w => bhDong(tong, w - 122, 17), cao = w => Math.max(66, dH(w).length * 25 + (phu ? 25 : 0) + 8), full = w => cao(w) + R.length * 54 + (non > 0 ? 22 : 0) + 4;
  openModal(sheet(640, w => 58 + full(w) + 6, ten, (x, y, w, h) => { if (!co) hinh('chua', x + 26 + Math.min(w - 110, tw_(ten, 21, 'd')), y + 14, 24); scrollBox(sc, x + 12, y + 46, w - 24, h - 54, full(w), () => {
    let q = y + 50; const c0 = cao(w), l = dH(w), y0 = q + (c0 - 10 - l.length * 25 - (phu ? 25 : 0)) / 2; matHoi(id, x + 22, q + (c0 - 64) / 2 + 5, 54); if (di) zone('sf', x + 18, q - 2, 62, 62, () => { if (ve instanceof Detail && ve.id === id) closeModal(); else go(new Detail(id, () => ve)); }); l.forEach((t, i) => bh(t, x + 96, y0 + 25 * (i + .5), 17, rg ? CHU_MO : TIN_XANH, { max: w - 122 })); if (phu) bh(phu, x + 96, y0 + 25 * (l.length + .5), 14, co ? '#5b3f8c' : '#54433f', { max: w - 122, cau: co ? DEM_CAU : where(id) }); q += c0;
    R.forEach((r, i) => {
      if (i === non && non) { hinh('chua', x + 20, q, 17, 'Còn mấy thứ chưa có'); G.fillStyle = 'rgba(42,24,32,.2)'; G.fillRect(x + 44, q + 8, w - 64, 1.5); q += 22; } const X = x + 16, ww = w - 32, xr = X + ww - (di ? 32 : 13), m = r.b ? 2 : 0, wk = bhW(r.kq, 16), nd = r.b ? r.l.length * 12 + 6 : 0; rr(X, q, ww, 48, 10, r.b ? '#fff6dd' : '#e2d9c3', r.b ? '#57a84c' : '#b3a488', 2); G.save(); if (!r.b) G.globalAlpha = .7; ico(G, r.ic, X + 8, q + 7, 34, '#b5713c'); G.restore();
      tx(r.ten, X + 52, q + 15, 14, r.b ? RED : '#5a4a44', { max: xr - wk - 14 - X - 52 }); let A = X + 52; if (r.b) A += chamBac(A, q + 34, r.b, r.l.length) + 6; if (r.kia) { mat(r.kia, S.own[r.kia] ? S.own[r.kia].evo : 0, A, q + 23, 21, { lw: 1.8, toi: !S.own[r.kia] }); A += 28; } if (r.dk) bh(r.dk, A, q + 34, 13.5, r.b ? INK : '#54433f', { goi: 0, max: xr - 150 - A });
      bh(r.kq, xr, q + 15, 16, DAI[m][2], { al: 'right', goi: 0 }); let B = xr; for (let j = r.l.length - 1; j >= 0; j--) { const on = j === r.b - 1, t = r.l[j].replace(/^\+/, '').replace(/%$/, j === r.l.length - 1 ? '%' : ''), z = on ? 14 : 13; tx(t, B, q + 34, z, on ? '#2d5b2f' : '#7d6c60', { al: 'right', f: on ? 'x' : 'b' }); B -= tw_(t, z, on ? 'x' : 'b') + 5; if (j) { tx('·', B, q + 34, 13, '#7d6c60', { al: 'right' }); B -= 9; } }
      goi(X, q, ww, 48, r.ten, r.cau, r.ic); if (di) { mui(X + ww - 31, q + 12); zone('ss' + i, X, q, ww, 48, () => go(new DuyenScr(r.tab, r.k, () => ve))); } q += 54;
    });
  }); }));
}
// cả ba con trong đội, mỗi con một cột: cộng lại được gì, rồi từng nguồn
function tongSheet() {
  const R = sucDoi(S), sc = { y: 0 }, rong = w => (w - 48) / S.team.length, dH = (id, cw) => bhDong(rong_(R[id]) ? viecGan(id)[2] : bhSuc(R[id]), cw - 22, 15.5), ng = id => { const b = R[id]; return [...b.ds.map(d => { const D = d.l === 'duyen' ? DUYEN[d.k] : HOI[d.k]; return { ic: d.l === 'duyen' ? 'duyen' : HOI[d.k].ic, ten: d.ten, b: d.b, n: d.l === 'duyen' ? D.h.length : 3, kq: bhHK[d.n](so(d.v)), kia: d.l === 'duyen' ? D.c.find(c => c !== id) : null, cau: (d.l === 'duyen' ? 'Với ' : '') + d.ai.replace(/^có/, 'Có') + ': ' + lc(d.mo) }; }), ...b.vung ? [{ ic: VUNG[b.vung.i].ic, ten: AREAS[b.vung.i].ten, b: b.vung.m, n: 3, kq: bhVung[b.vung.i](so(b.vung.v)), cau: 'Quê ở đây. ' + VUNG[b.vung.i].mo(b.vung.v) }] : []]; };
  const N = S.team.map(ng), cao = w => Math.max(...S.team.map((id, i) => 62 + dH(id, rong(w)).length * 24 + (N[i].length ? 11 + N[i].length * 44 : 4))), full = w => cao(w) + 4;
  openModal(sheet(820, w => 54 + full(w) + 4, 'Cả đội', (x, y, w, h) => { bh(DEM_NUA, x + 34 + tw_('Cả đội', 21, 'd'), y + 27, 14, '#5b3f8c', { cau: DEM_CAU + '. Con nào hưởng phần con nấy. Thú câu đố được bằng mức trung bình của đội mình' }); const cw = rong(w), ch = cao(w); scrollBox(sc, x + 12, y + 44, w - 24, h - 50, full(w), () => { S.team.forEach((id, i) => {
    const X = x + 16 + i * (cw + 8), Y = y + 47, co = !rong_(R[id]); rr(X, Y, cw, ch, 12, co ? '#fff6dd' : '#e2d9c3', co ? GOLD : '#b3a488', 2.5); matDoi(id, X + 9, Y + 9, 44, { lw: 2, koCo: 1 }); tx(tenCo(id), X + 63, Y + 22, 15.5, RED, { f: 'd', max: cw - 92 }); bh('{cap}' + S.own[id].lv, X + 63, Y + 42, 13.5, INK, { cau: 'Cấp ' + S.own[id].lv }); mui(X + cw - 27, Y + 18); zone('tc' + i, X, Y, cw, ch, () => sucSheet(id));
    let q = Y + 60; const l = dH(id, cw); l.forEach((t, j) => bh(t, X + 11, q + 24 * (j + .5), 15.5, co ? TIN_XANH : CHU_MO, { max: cw - 22 })); q += l.length * 24 + 6; if (N[i].length) { G.fillStyle = 'rgba(42,24,32,.16)'; G.fillRect(X + 11, q, cw - 22, 1.5); q += 5; }
    for (const r of N[i]) { ico(G, r.ic, X + 9, q + 8, 28, '#b5713c'); tx(r.ten, X + 45, q + 13, 13.2, '#54433f', { max: cw - 54 }); let A = X + 45; A += chamBac(A, q + 32, r.b, r.n) + 6; if (r.kia) { mat(r.kia, S.own[r.kia].evo, A, q + 22, 20, { lw: 1.8 }); A += 26; } bh(r.kq, A, q + 32, 14, INK, { goi: 0, max: X + cw - 9 - A }); goi(X + 6, q, cw - 12, 43, r.ten, r.cau, r.ic); q += 44; }
  }); }); }));
}
