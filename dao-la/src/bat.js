// ===== Trốn tìm: chế độ bắt thú chơi tay, không có trận đánh nào trong này =====
// Ba bước: úp mặt đếm (hé lá nhìn trộm lúc con canh nhắm mắt), đi tìm theo tiếng động, rồi chạy đua về gốc đa
const TIENG = { // tiếng mỗi con lỡ phát ra lúc trốn, nghe là đoán được con nào
  cualo: 'tách tách', thoiloi: 'bì bõm', mang: 'cựa cựa', vere: 'rè rè', nghe: 'cộp cộp', dieu: 'vi vu', culi: 'khò khò', ngheo: 'phì phò', de: 'xẹt xẹt', co: 'lò cò', chung: 'sột soạt', rua: 'lạch bạch',
  nieu: 'ùng ục', den: 'lập loè', thung: 'lắc lư', muc: 'tõm tõm', chuoi: 'bụp bụp', trau: 'chẹp chẹp', loa: 'a lô a lô', coc: 'kèn kẹt', heo: 'leng keng', coi: 'ken két', mocau: 'phành phạch', lac: 'cúc cù',
};
const CHO_TRON = ['tr_bui', 'tr_chum', 'tr_non', 'tr_thung', 'tr_rom', 'tr_go', 'tr_da', 'tr_la'];
const GA = ['cục tác', 'meo', 'quác quác']; // tiếng của mấy con không chơi, chỉ để đánh lạc hướng
const CHO_XY = [[.31, .5], [.48, .42], [.66, .5], [.85, .42], [.27, .87], [.45, .8], [.65, .88], [.86, .79]];
const VE_LUOT = 5, GIO_TIM = 40, DEM_MS = 7300, LA_BAY = 700, LA_MS = 3000, VAP_MS = 480, MU_MS = 900, KEU_THAT = .68; // LA_BAY: lá bay tới nơi; LA_MS: tới lúc lá tan; KEU_THAT: phần tiếng kêu là của con đang trốn
const DEM_SO = ['Năm', 'mười', 'mười lăm', 'hai mươi', 'hai lăm', 'ba mươi', 'ba lăm', 'bốn mươi', 'bốn lăm', 'năm mươi'];
// chỗ chơi quyết định khó dễ (TRON_VUNG trong progress.js), con nào chơi ở đó cũng vậy
const tungLa = a => TRON_VUNG[a].la, keuNho = a => TRON_VUNG[a].nho;

// ---- các con số để đọc trước khi chơi, đều tính từ luật thật ----
const giay1 = ms => so(Math.round(ms / 100) / 10);
const aiRa = (a, id) => { for (let i = a * 4; i < a * 4 + 4; i++) if (raO(i).includes(id)) return i; return -1; };
// khả năng mỗi con có mặt trong một ván (tronBa bốc 3 con khác nhau theo tỉ trọng)
function tronXac(w) {
  const ks = Object.keys(w), T = ks.reduce((s, k) => s + w[k], 0), o = {};
  for (const i of ks) { let p = w[i] / T; for (const j of ks) if (j !== i) { const T2 = T - w[j]; let q = w[i] / T2; for (const k of ks) if (k !== i && k !== j) q += w[k] / T2 * w[i] / (T2 - w[k]); p += w[j] / T * q; } o[i] = p; } return o;
}
const gapMo = (p, ra, w) => { const n = p > .96 ? '' : p >= .15 ? Math.round(p * 10) + ' trong 10 ván' : '1 trong ' + Math.round(1 / p) + ' ván'; return ra ? n ? 'Gặp chừng ' + n : 'Ván nào cũng gặp' : n ? vua(['Lúc đó gặp chừng ' + n, 'Lúc đó gặp ' + n, 'Gặp chừng ' + n], w, 12.8) : 'Lúc đó ván nào cũng gặp'; };
// chuyện chung của một vùng, nói một lần cho mọi con: [hình, khó hơn không, các câu dài tới ngắn]
const vungMo = a => { const V = TRON_VUNG[a]; return [['guoc', a > 0, ['Đua ' + V.buoc + ' bước về gốc đa', 'Đua ' + V.buoc + ' bước']], ['co', V.la, V.la ? ['Nó tung lá che mắt ' + giay1(MU_MS) + ' giây', 'Có tung lá che mắt', 'Có tung lá'] : ['Không con nào tung lá', 'Không tung lá']], ['keu', V.nho, V.nho ? ['Gió át, tiếng kêu nghe nhỏ', 'Gió át, kêu nhỏ', 'Kêu nhỏ'] : ['Tiếng kêu nghe rõ', 'Kêu nghe rõ', 'Kêu rõ']]]; };
// hình bong bóng tiếng kêu; các hình khác lấy từ bộ hình
const icoTron = (k, x, y, z) => { if (k !== 'keu') return ico(G, k, x, y, z, '#c98a45'); G.save(); G.translate(x, y); G.scale(z / 22, z / 22); G.lineWidth = 2.2; G.strokeStyle = INK; G.fillStyle = '#fffaf0'; G.lineJoin = G.lineCap = 'round'; G.beginPath(); G.moveTo(7, 14); G.lineTo(6, 20.5); G.lineTo(12.5, 15.5); G.lineTo(17, 15.5); G.quadraticCurveTo(20.5, 15.5, 20.5, 12); G.lineTo(20.5, 6); G.quadraticCurveTo(20.5, 2.5, 17, 2.5); G.lineTo(5, 2.5); G.quadraticCurveTo(1.5, 2.5, 1.5, 6); G.lineTo(1.5, 11); G.quadraticCurveTo(1.5, 14, 5, 14); G.closePath(); G.fill(); G.stroke(); G.strokeStyle = '#7a3a1c'; for (const i of [0, 1, 2]) { G.beginPath(); G.moveTo(6 + i * 5, 11); G.lineTo(6 + i * 5, 10 - i * 1.7); G.stroke(); } G.restore(); };
// con nhanh nhất và chậm nhất của vùng về gốc mất mấy giây, tính lúc chưa con nào từng thoát
const giayVe = a => { const l = tronDu(a).map(id => tronChay({ bat: { h: {} } }, id, a)); return [so(Math.min(...l)), so(Math.max(...l))]; };
// phần quà của một ván: chạy thử luật thưởng trên một bản lưu nháp
let quaTron_ = null;
function quaTron() {
  if (quaTron_) return quaTron_; const T = newSave(), ids = tronDu(0).slice(0, 3), a = settleTron(T, 0, ids, [], () => .5), b = settleTron(T, 0, [ids[0]], [], () => .5), h = n => ({ bat: { h: { [ids[0]]: n } } }), c = n => Math.round((tronChay(h(n), ids[0], 0) - tronChay(h(0), ids[0], 0)) * 10) / 10, k = i => tronAi({ clear: 0, own: i ? { [ids[0]]: 1 } : {} }, 0)[ids[0]];
  return quaTron_ = { xu: b.xu, ho: b.ho, la: a.la, qua: a.qua.length, cham: c(1), chamMax: c(99), de: Math.round(k(0) / k(1) * 10) / 10 };
}
const capVe = a => { const l = [0, 1, 2, 3].map(i => stageLv(a * 4 + i)), m = Math.min(...l), n = Math.max(...l); return m === n ? '' + m : m + ' tới ' + n; };

// màn chọn chỗ chơi: vùng nào cũng mở ra đọc được, chỉ vùng đã tới mới chơi được
class BatScr {
  constructor(a, y) { this.name = 'bat'; this.a = a != null ? a : Math.min(2, Math.floor(S.clear / 4)); this.t = 0; this.sc = { y: y || 0 }; if (!S.tut.tron) setTimeout(() => { if (scr === this && !trans && !modals.length) luatTron(); }, 700); }
  // từng con: có trước, rồi con đang ra chơi mà chưa có, rồi con chưa tới
  ds(tw) {
    const a = this.a, key = [a, S.clear, Object.keys(S.own).length, S.bat.v, Math.round(tw)].join(); if (this.key === key) return this.l; this.key = key; const w = tronAi(S, a), p = Object.keys(w).length ? tronXac(w) : {}, p2 = tronXac(tronAi({ clear: a * 4 + 3, own: S.own }, a));
    this.l = tronDu(a).map((id, i) => {
      const co = !!S.own[id], ra = !!w[id], v = so(tronChay(S, id, a)), ls = []; if (!ra) ls.push(['Tới ải ' + STAGES[aiRa(a, id)].ten + ' mới ra chơi', '#b02f1d']); ls.push([gapMo(ra ? p[id] : p2[id], ra, tw), '#2d5b4f']);
      ls.push(S.bat.h[id] ? [vua(['Từng thoát, giờ về trong ' + v + ' giây', 'Từng thoát, về trong ' + v + ' giây', 'Giờ về trong ' + v + ' giây'], tw, 12.8), '#2d6b4f'] : [vua(['Chạy về gốc trong ' + v + ' giây', 'Về gốc trong ' + v + ' giây'], tw, 12.8), '#4b3a3c']);
      return { id, co, ra, ls, k: (co ? 0 : ra ? 100 : 200) + (ra ? 0 : aiRa(a, id) * 4) + i / 99 };
    }).sort((x, y) => x.k - y.k); return this.l;
  }
  draw(dt) {
    this.t += dt; drawScene(G, AREAS[this.a].sc, 0, 0, W, H); khung('bat', 'Trốn Tìm', ['ho', 'la']); const a = this.a, x0 = RAIL + 10, w = W - x0 - 10, y0 = 47, thap = H < 345, mo = tronMo(S, a);
    const hw = 112, tw3 = Math.min(178, (w - hw - 24) / 3); AREAS.forEach((A, i) => { const m = tronMo(S, i), on = i === a, x = x0 + i * (tw3 + 6); rr(x, y0, tw3, 34, 11, on ? RED : m ? '#2b5560' : '#3d4a50', INK, 2.5); if (!m) ico(G, 'khoa', x + 8, y0 + 7, 20); tx(A.ten, x + tw3 / 2 + (m ? 0 : 9), y0 + 17, 14, m || on ? '#fff' : '#d3dcdd', { al: 'center', max: tw3 - (m ? 12 : 40) }); zone('ba' + i, x, y0 - 3, tw3, 42, () => { if (i !== this.a) { this.a = i; this.sc = { y: 0 }; } }); });
    tbtn('bh', x0 + w - hw, y0 + 2, hw, 'Luật và quà', 0, luatTron);
    const y = y0 + 40, h = H - y - 10, w2 = clamp(W * .27, 214, 250), w1 = w - w2 - 10, z = 48, gp = 7, col = w1 > 800 ? 3 : 2, cw = (w1 - 20 - gp * (col - 1)) / col, L = this.ds(cw - z - 26);
    rr(x0, y, w1, h, 12, 'rgba(12,47,58,.88)', INK, 3); { // dải đầu: luật chung của vùng, con nào trốn ở đây cũng vậy; vàng là khó hơn bãi đầu
      const t2 = 'Đã có ' + L.filter(q => q.co).length + '/' + L.length, V = vungMo(a), cho = w1 - 24 - tw_(t2, 13) - 12, sz = 12.8; let n = 0, r; do r = V.map(([, , l]) => tw_(l[Math.min(n, l.length - 1)], sz) + 34); while (r.reduce((s, k) => s + k + 6, -6) > cho && ++n < 3); let X = x0 + 10;
      V.forEach(([ic, kho, l], i) => { rr(X, y + 5, r[i], 22, 9, kho ? '#ffe3a0' : '#d5e6dd', INK, 1.8); icoTron(ic, X + 5, y + 6.5, 19); tx(l[Math.min(n, l.length - 1)], X + 27, y + 16, sz, kho ? '#6b3d08' : '#214a3c'); X += r[i] + 6; }); tx(t2, x0 + w1 - 14, y + 16, 13, '#dfeeee', { al: 'right' });
    }
    const hg = []; for (let i = 0; i < L.length; i += col) hg.push(Math.max(z + 26, 30 + Math.max(...L.slice(i, i + col).map(q => q.ls.length)) * 16.5)); const cao = hg.reduce((s, k) => s + k + gp, 0);
    scrollBox(this.sc, x0 + 8, y + 31, w1 - 20, h - 37, cao, () => {
      let Y = y + 32; L.forEach((q, i) => {
        const id = q.id, X = x0 + 8 + (i % col) * (cw + gp), rh = hg[i / col | 0]; if (Y - this.sc.y < H && Y + rh - this.sc.y > y) {
          rr(X, Y, cw, rh, 11, q.co ? '#fff6dd' : q.ra ? PAPER : '#e3dac6', q.co ? '#57a84c' : INK, q.co ? 3 : 2.2); mat(id, 0, X + 7, Y + 7, z, { toi: q.co ? 0 : 1 }); ico(G, SPECIES[id].el, X + z - 5, Y + 2, 17); if (q.co) { rr(X + 7 + z / 2 - 22, Y + z - 2, 44, 18, 9, '#2f7a4a', INK, 1.8); tx('đã có', X + 7 + z / 2, Y + z + 7, 12, '#fff', { al: 'center' }); } else nhanChua(X + 7 + z / 2, Y + z + 7, q.ra ? 'chưa có' : 'chưa tới');
          const X2 = X + z + 19, w3 = cw - z - 26, wn = tw_(tenThu(id, 0), 15), y3 = Y + (rh - 21 - q.ls.length * 16.5) / 2; tx(tenThu(id, 0), X2, y3 + 10, 15, INK); tx('kêu “' + TIENG[id] + '”', X2 + wn + 7, y3 + 10.5, 12.8, '#7a3a1c', { f: 'b', max: w3 - wn - 7 }); q.ls.forEach(([t, m], j) => tx(t, X2, y3 + 21 + (j + .5) * 16.5, 12.8, m, { f: 'b', max: w3 }));
          zone('ta' + id, X, Y, cw, rh, () => { const v = this.sc.y; go(new Detail(id, () => new BatScr(a, v))); });
        } if (i % col === col - 1) Y += rh + gp;
      });
    });
    // bên phải: ván này được gì, rồi nút chơi nằm trên dải bung của nút tròn; máy thấp thì nút nằm ngay bên trái nút tròn
    const F = oFab(), x2 = x0 + w1 + 10, ph = F.y - 6 - y, Q = quaTron(), het = y + ph - (thap ? 6 : 57), con = Math.max(0, a * 4 - S.clear); panel(x2, y, w2, ph, { r: 12 }); let q = y + 6; const gd = H > 420 ? 5 : 0; tx(mo ? 'Mỗi ván 3 con đi trốn' : 'Vùng này chưa mở', x2 + w2 / 2, q + 9, 14, RED, { f: 'd', al: 'center', max: w2 - 20 }); q += 20;
    const dong = (ic, t, s = 13) => { const l = lines(t, w2 - 50, s), k = Math.max(20.5, l.length * 15.8 + 3); if (q + k > het) return 0; ico(G, ic, x2 + 11, q + k / 2 - 11, 22, '#c98a45'); l.forEach((m, i) => tx(m, x2 + 40, q + k / 2 + (i - (l.length - 1) / 2) * 15.8, s, '#4b3a3c', { f: 'b' })); q += k + gd; return 1; };
    if (!mo) dong('khoa', 'Qua ải ' + STAGES[a * 4 - 1].ten + ' ở ' + AREAS[a - 1].ten + ' là vào chơi được'); dong('tron', mo ? 'Con mới về cấp ' + tronLv(S, a) : 'Con mới về cấp ' + capVe(a)); if (mo) { dong('xu', 'Úp 1 con được ' + Q.xu + ' xu'); dong('ho', 'Con có rồi đổi ' + Q.ho + ' hổ phách'); } dong('la', 'Đủ 3 con thêm ' + Q.la + ' lá trắng và ' + Q.qua + ' món quà quê'); if (!mo) dong('xu', 'Úp 1 con được ' + Q.xu + ' xu'); dong('mat', 'Con chưa có dễ gặp hơn');
    if (het - q > 130) { q += 8; [['matnham', 'Úp mặt đếm, hé lá lúc con canh nhắm mắt'], ['tr_bui', 'Nghe tiếng kêu rồi lật chỗ trốn'], ['guoc', 'Bấm đúng Trái, Phải để về gốc đa trước']].forEach(([ic, t], i) => dong(ic, (i + 1) + '. ' + t)); }
    const choi = () => go(new Tron(a)), o = mo ? { size: 18, f: 'd' } : { size: 15, dis: 1, sub: 'Qua ải ' + STAGES[a * 4 - 1].ten + ' là mở', why: 'Đang ở ải ' + STAGES[Math.min(S.clear, STAGES.length - 1)].ten + '. Qua hết ' + AREAS[a - 1].ten + ' thì vào đây chơi được' }, nh = mo ? 'Chơi một ván' : 'Còn ' + con + ' ải nữa';
    if (thap) { btn('choi', x2, F.y + 2, F.x - 10 - x2, 54, nh, choi, o); if (S.bat.v && y + ph - q > 24) tx('Đã chơi ' + S.bat.v + ' ván, úp được ' + S.bat.n + ' lần', x2 + w2 / 2, y + ph - 15, 12.8, '#2d6b4f', { al: 'center', max: w2 - 16 }); } else { btn('choi', x2 + 12, y + ph - 56, w2 - 24, 49, nh, choi, o); if (S.bat.v) { const cw2 = F.x - 12 - x2; rr(x2, F.y + 8, cw2, 42, 11, 'rgba(12,47,58,.8)', null); tx('Đã chơi ' + S.bat.v + ' ván', x2 + cw2 / 2, F.y + 20, 12.8, '#fff', { al: 'center', max: cw2 - 10 }); tx('Úp được ' + S.bat.n + ' lần', x2 + cw2 / 2, F.y + 38, 12.8, '#cfe5e4', { al: 'center', f: 'b', max: cw2 - 10 }); } }
  }
}
// tờ luật: ba bước của một ván, ba vùng khác nhau chỗ nào, và ván đó cho gì
function luatTron() {
  const Q = quaTron(), ga = Math.round((1 - KEU_THAT) * 10), T = [
    ['matnham', 'Úp mặt đếm', 'Che mắt đếm chừng ' + Math.round(DEM_MS / 1000) + ' giây, 3 con chạy đi trốn. Đè tay lên màn hình là hé lá nhìn trộm. Con canh mở mắt thì buông ngay. Bị bắt quả tang thì che kín tới hết, lại còn một con đổi chỗ.'],
    ['tr_bui', 'Đi tìm', '3 con nấp trong ' + CHO_TRON.length + ' chỗ. Có ' + VE_LUOT + ' lần lật và ' + GIO_TIM + ' giây. Con đang nấp lâu lâu lỡ kêu, nghe ở đâu thì lật ở đó. Nhưng 10 tiếng thì chừng ' + ga + ' tiếng là gà, vịt, mèo.'],
    ['guoc', 'Chạy về gốc đa', 'Tìm thấy là nó chạy. Dấu guốc bên nào thì bấm bên đó, bấm nhầm là vấp ' + giay1(VAP_MS) + ' giây. Về gốc trước nó là úp được. Đua mấy bước thì tuỳ vùng.']];
  const D = [['tron', 'Úp được con mới: nó về đội. Cấp tuỳ vùng và ải đã tới.'], ['ho', 'Úp trúng con đã có: +' + Q.ho + ' hổ phách.'], ['xu', 'Úp được con nào cũng có +' + Q.xu + ' xu và +' + THAN_DUOC.up + ' thân mật.'], ['la', 'Úp đủ 3 con một ván: +' + Q.la + ' lá trắng và ' + Q.qua + ' món quà quê.'], ['guoc', 'Con nào thoát thì lần sau chạy chậm lại ' + so(Q.cham) + ' giây, dồn tối đa ' + so(Q.chamMax) + ' giây. Đã có nó thì vẫn +' + THAN_DUOC.thoat + ' thân mật.'], ['mat', 'Con nào cũng dễ gặp như nhau, chỉ có con chưa về đội thì dễ gặp gấp ' + so(Q.de) + ' lần.']];
  const VG = AREAS.map((A, i) => { const V = TRON_VUNG[i], [g0, g1] = giayVe(i), mo = tronMo(S, i); return [A.ten, mo, [['guoc', 'Đua ' + V.buoc + ' bước, nó về trong ' + g0 + ' tới ' + g1 + ' giây'], ['co', V.la ? 'Nửa chừng nó tung lá che mắt ' + giay1(MU_MS) + ' giây' : 'Không con nào tung lá'], ['keu', V.nho ? 'Gió át nên tiếng kêu nhỏ' : 'Tiếng kêu nghe rõ'], ['tron', 'Con mới về cấp ' + capVe(i)], ...(mo ? [] : [['khoa', 'Qua ải ' + STAGES[i * 4 - 1].ten + ' là mở']])]]; });
  const coChu = (ds, w, h) => { for (let z = 15; z > 13; z -= .5) if (ds.reduce((m, t) => m + lines(t, w, z).length, 0) * z * 1.36 <= h) return z; return 13; };
  let tab = 0; S.tut.tron = 1; openModal(sheet(Math.min(760, W - 24), Math.min(336, H - 12), 'Trốn tìm', (x, y, w, h) => {
    const tb = Math.min(112, (w - 190) / 3); ['Ba bước', 'Ba vùng', 'Được gì'].forEach((t, i) => { const X = x + w - 58 - (3 - i) * (tb + 8); rr(X, y + 10, tb, 30, 10, tab === i ? GOLD : '#ecdcb8', INK, 2.5); tx(t, X + tb / 2, y + 25, 13.5, INK, { al: 'center', max: tb - 8 }); zone('lt' + i, X - 3, y + 5, tb + 6, 40, () => { tab = i; }); });
    const y1 = y + 50, h1 = h - 116; if (!tab) { const cw = (w - 52) / 3, z = Math.min(...T.map(t => coChu([t[2]], cw - 20, h1 - 52))); T.forEach(([ic, a, b], i) => { const X = x + 16 + i * (cw + 10); rr(X, y1, cw, h1, 12, '#ecdcb8', INK, 2); ico(G, ic, X + 8, y1 + 6, 34, '#c98a45'); tx((i + 1) + '. ' + a, X + 48, y1 + 23, 14.5, RED, { max: cw - 54 }); para(b, X + 10, y1 + 45, cw - 20, z, '#3c2f33', { lh: z * 1.36 }); }); }
    else if (tab === 1) {
      // cùng một chuyện thì cùng một hàng ở cả ba cột, cho dễ so
      const cw = (w - 52) / 3, LS = VG.map(v => v[2].map(([ic, t]) => [ic, lines(t, cw - 48, 13)])), hg = [0, 1, 2, 3, 4].map(k => Math.max(...LS.map(L => L[k] ? Math.max(1.35, L[k][1].length) : 0))).filter(Boolean), gian = clamp((h1 - 38 - hg.reduce((s, k) => s + k, 0) * 16.4) / hg.length, 2, 13);
      VG.forEach(([ten, mo], i) => { const X = x + 16 + i * (cw + 10); rr(X, y1, cw, h1, 12, mo ? '#ecdcb8' : '#d9cfb9', INK, 2); tx(ten, X + 12, y1 + 18, 15.5, mo ? RED : '#6b4a44', { f: 'd', max: cw - 24 }); let q = y1 + 33; LS[i].forEach(([ic, l], j) => { const k = hg[j] * 16.4 + gian; icoTron(ic, X + 9, q + k / 2 - 11, 22); l.forEach((t, m) => tx(t, X + 38, q + k / 2 + (m - (l.length - 1) / 2) * 16.4, 13, ic === 'khoa' ? '#8e2320' : '#3c2f33', { f: 'b' })); q += k; }); });
    } else {
      const wl = Math.round((w - 42) * .6), xr = x + 16 + wl + 10, wr = w - 42 - wl; rr(x + 16, y1, wl, h1, 12, '#ecdcb8', INK, 2); const LS = D.map(([ic, t]) => [ic, lines(t, wl - 50, 13)]), n = LS.reduce((s, l) => s + l[1].length, 0), gian = clamp((h1 - 12 - n * 16.4) / LS.length, 3, 12); let q = y1 + (h1 - n * 16.4 - gian * LS.length) / 2; LS.forEach(([ic, l]) => { const k = l.length * 16.4 + gian; ico(G, ic, x + 24, q + k / 2 - 11, 22, '#c98a45'); l.forEach((t, i) => tx(t, x + 54, q + gian / 2 + 16.4 * (i + .5), 13, '#3c2f33', { f: 'b' })); q += k; });
      rr(xr, y1, wr, h1, 12, '#dcebc4', INK, 2); ico(G, 'la', xr + 8, y1 + 6, 34); tx('Lá trắng, đang có ' + S.la, xr + 48, y1 + 23, 14.5, '#2d5b2f', { max: wr - 56 }); const l1 = 'Lúc đi tìm, bấm Thổi lá là mất 1 lá. Lá bay tới đúng mọi chỗ còn con nấp rồi sáng ở đó chừng ' + Math.round((LA_MS - LA_BAY) / 1000) + ' giây, không tốn lần lật. Một ván thổi mấy lần cũng được.', l2 = 'Có thêm khi thắng trận, úp đủ 3 con, hoặc mua ' + LA_GIA + ' xu một lá.', z = coChu([l1, l2], wr - 20, h1 - 62), q2 = para(l1, xr + 10, y1 + 45, wr - 20, z, '#33472f', { lh: z * 1.36 }); para(l2, xr + 10, y1 + 52 + q2, wr - 20, z, '#33472f', { lh: z * 1.36 });
    }
    tx(['Bỏ giữa chừng thì không được gì', 'Khó dễ là do vùng, không do con nào', 'Bỏ giữa chừng thì không được gì'][tab], x + 18, y + h - 34, 12.8, '#5d4a48', { f: 'b', max: w / 2 - 140 }); btn('ltx', x + w / 2 - 110, y + h - 58, 220, 46, 'Hiểu rồi', closeModal, { size: 17, f: 'd' });
  }));
}

class Tron {
  constructor(a) {
    TG.can('tron'); this.name = 'tron'; this.a = a; this.t = 0; this.pha = 'mo'; this.pt = 0; this.ba = tronBa(S, a, Math.random); this.he = 0; this.giu = false; this.lo = 0; this.luot = VE_LUOT; this.gio = GIO_TIM * 1000; this.la1 = 0; this.up = []; this.thoat = []; this.thay = {}; this.xong = null; this.bong = []; this.keu = 900; this.lac = CHO_TRON.map(() => 0);
    const ds = CHO_TRON.map((_, i) => i).sort(() => Math.random() - .5); this.cho = CHO_TRON.map((_, i) => ({ k: CHO_TRON[ds[i]], mo: 0, id: null, d: 0 })); const c3 = this.cho.map((_, i) => i).sort(() => Math.random() - .5).slice(0, 3);
    this.chay = this.ba.map((id, i) => ({ id, tu: 700 + i * 2050, d: 1500 + Math.random() * 500, i: c3[i] })); // lúc bắt đầu chạy, chạy mất bao lâu, tới chỗ nào
    this.canh = []; let q = 900 + Math.random() * 500; while (q < 7000) { const d = 750 + Math.random() * 450; this.canh.push([q, q + d]); q += d + 850 + Math.random() * 900; } // quãng con canh mở mắt
  }
  // toạ độ
  xy(i) { const [a, b] = CHO_XY[i], z = clamp(H * .2, 62, 104) * (b > .6 ? 1.12 : .94); return [W * a, 52 + (H - 120) * b, z]; }
  goc() { const z = H * .62; return [W * .065, H * .9 - 26, z]; }
  sang(p) { this.pha = p; this.pt = 0; nudge(2000); }
  get mo() { const e = this.canh.find(c => this.pt >= c[0] && this.pt < c[1]); return !!e; }
  get sapMo() { return this.canh.some(c => c[0] - this.pt < 380 && c[0] - this.pt > 0); }
  // tiếng từ một chỗ
  phat(i, s, that) { const [x, y, z] = this.xy(i); this.bong.push({ x: clamp(x + (Math.random() - .5) * z * .5, 60, W - 60), y: y - z * .62, s, t: 0, d: 1250, n: that && keuNho(this.a) ? .84 : 1 }); this.lac[i] = 1; const o = { pan: (x - W / 2) / W * 1.6, v: that && keuNho(this.a) ? .5 : .9, vang: .35 }; if (that) TG.keu(this.cho[i].id, o); else TG.keu('ga' + GA.indexOf(s), o); }
  lat(i) {
    if (this.pha !== 'tim' || this.luot < 1) return; const c = this.cho[i]; if (c.mo) return; c.mo = 1; this.luot--; const [x, y, z] = this.xy(i); sfx('vach', { pan: (x - W / 2) / W * 1.4 }); tw(260, k => { c.d = k; }, 'back'); burst(x, y - z * .3, 12, { c: EC.co, k: 'card', v: 150 });
    if (c.id) { const id = c.id; this.sang('oa'); this.dich = { id, i }; sfx('thay', { tre: .08 }); TG.keu(id, { tre: .5 }); say('Tìm thấy ' + tenThu(id, 0)); wait(1000).then(() => { if (scr === this) this.duaBatDau(id, i); }); }
    else { this.phatGa(x, y - z * .4); if (this.luot < 1) this.het(); }
  }
  phatGa(x, y) { const s = GA[Math.random() * GA.length | 0]; float(x, y, s + '!', '#ffe58a', 19, { sub: 'Không có ai' }); sfx('khongco'); TG.keu('ga' + GA.indexOf(s), { tre: .14 }); }
  het() { if (this.dang) return; this.dang = 1; wait(1100).then(() => { this.dang = 0; if (scr === this && this.pha === 'tim') this.ketThuc(); }); }
  // thổi lá: lá bay tới những chỗ có con trốn
  thoi() { if (this.pha !== 'tim' || S.la < 1 || this.la1) return; S.la--; commit(); const ds = this.cho.map((c, i) => [c, i]).filter(([c]) => c.id && !c.mo); this.la1 = { t: 0, ds: ds.map(([, i]) => i) }; sfx('thoila'); }
  // ---- chạy đua ----
  duaBatDau(id, i) {
    const n = tronBuoc(this.a), b = []; let p = Math.random() < .5 ? 0 : 1; for (let k = 0; k < n; k++) { b.push(p); p = Math.random() < .72 ? 1 - p : p; } if (b.every((v, k) => !k || v !== b[k - 1])) b[3] = 1 - b[3]; // lò cò: đôi lúc hai bước cùng một chân
    this.dua = { id, i, n, b, k: 0, vap: 0, tg: tronChay(S, id, this.a) * 1000, t: 0, cho: 900, mu: tungLa(this.a) ? .35 + Math.random() * .25 : 9, muT: 0 }; this.sang('dua');
  }
  buoc(p) {
    const d = this.dua; if (this.pha !== 'dua' || !d || d.cho > 0 || d.vap > 0 || d.xong) return;
    if (d.b[d.k] === p) { d.k++; d.nay = 1; tw(90, e => { d.nay = 1 - e; }); sfx('buoc' + p, { pan: p ? .45 : -.45, nhanh: 1 + .22 * d.k / d.n }); if (d.k >= d.n) this.ketDua(1); } else { d.vap = VAP_MS; d.vn = (d.vn || 0) + 1; sfx('vap', { pan: p ? .4 : -.4 }); if (!calm()) shk = 6; float(W * (p ? .78 : .22), H * .52, 'Vấp!', '#ffc0a8', 24); }
  }
  ketDua(thang) {
    const d = this.dua; if (d.xong) return; d.xong = 1; const id = d.id; this.cho[d.i].id = null; this.thay[id] = thang ? 1 : 2;
    if (thang) { this.up.push(id); d.st = 0; sfx('up', { uu: 1 }); TG.keu(id, { tre: .42, v: .8 }); if (!calm()) shk = 7; tw(240, k => { d.st = k; }, 'in'); const [gx, gy] = this.goc(); burst(gx + 60, gy - 60, 30, { c: [RED, GOLD, PAPER], v: 240, k: 'card', s: 9 }); say('Úp được ' + tenThu(id, 0)); } else { this.thoat.push(id); sfx('thoat'); TG.keu(id, { tre: .2, v: .7, nhanh: 1.12 }); say(tenThu(id, 0) + ' chạy thoát'); }
    wait(1500).then(() => { if (scr !== this) return; this.dua = null; this.dich = null; const con = this.cho.some(c => c.id); if (!con || this.luot < 1 || this.gio <= 0) this.ketThuc(); else this.sang('tim'); });
  }
  ketThuc() { if (this.xong) return; this.sot = this.cho.map((c, i) => c.id && !c.mo ? i : -1).filter(i => i >= 0); for (const i of this.sot) this.thay[this.cho[i].id] = 3; this.xong = settleTron(S, this.a, this.up, this.thoat, Math.random); commit(); this.sang('xong'); }
  // ---- vẽ ----
  draw(dt) {
    this.t += dt; if (!modals.length && !trans) this.tinh(dt); drawScene(G, AREAS[this.a].sc, 0, 0, W, H); G.save(); if (shk > .2) { G.translate((Math.random() - .5) * shk, (Math.random() - .5) * shk); shk *= Math.pow(.86, dt / 16); } else shk = 0;
    const [gx, gy, gz] = this.goc(); G.fillStyle = 'rgba(12,20,24,.25)'; G.beginPath(); G.ellipse(gx, gy + 2, gz * .4, 11, 0, 0, 7); G.fill(); ico(G, 'goc', gx - gz / 2, gy - gz + 4, gz);
    // con chạy đi trốn, vẽ sau chỗ trốn hàng trên và trước hàng dưới
    const order = this.cho.map((c, i) => i).sort((a, b) => CHO_XY[a][1] - CHO_XY[b][1]); const dangChay = this.pha === 'dem' ? this.chay.filter(c => this.pt >= c.tu && this.pt < c.tu + c.d) : [];
    for (const i of order) { const c = this.cho[i], [x, y, z] = this.xy(i); let lx = 0; if (this.lac[i] > 0) { lx = calm() ? 0 : Math.sin(this.t * .06) * 4 * this.lac[i]; this.lac[i] = Math.max(0, this.lac[i] - dt / 420); } G.fillStyle = 'rgba(12,20,24,.3)'; G.beginPath(); G.ellipse(x, y + 1, z * .52, z * .1, 0, 0, 7); G.fill(); const sot = this.pha === 'xong' && this.sot.includes(i);
      if (c.mo && this.dich && this.dich.i === i || sot) { const id = sot ? c.id : this.dich.id, up = sot ? .55 : Math.min(1, c.d); if (!(this.pha === 'dua')) drawArt(G, id, 0, x - z * .5, y - z * (.5 + .55 * up), z); }
      G.save(); if (c.mo) G.globalAlpha = .78; G.translate(x + lx, y); if (c.mo) { G.translate(z * .34 * c.d, -z * .1 * c.d); G.rotate(.42 * c.d); } ico(G, c.k, -z / 2, -z * .94, z); G.restore(); zone('cho' + i, x - z * .55, y - z, z * 1.1, z * 1.12, this.pha === 'tim' ? () => this.lat(i) : null, { snd: 0 }); }
    for (const c of dangChay) { const k = (this.pt - c.tu) / c.d, [x, y, z] = this.xy(c.i), e = EASE.io(k), X = gx + 40 + (x - gx - 40) * e, Y = gy + (y - gy) * e - Math.abs(Math.sin(k * 26)) * 9, s = z * .92 * (k > .86 ? 1 - (k - .86) * 5 : 1); if (s > 6) drawArt(G, c.id, 0, X - s / 2, Y - s, s, { flip: !!FLIP[c.id] }); }
    if (this.la1) { const L = this.la1; for (const i of L.ds) { const [x, y, z] = this.xy(i), k = clamp(L.t / LA_BAY, 0, 1), e = EASE.out(k), a = L.t * .006 + i; for (let j = 0; j < 3; j++) { const r = 8 + z * .5 * (k >= 1 ? 1 : k), X = W * .5 + (x - W * .5) * e + Math.cos(a + j * 2.1) * r * .7, Y = H * .1 + (y - z * .5 - H * .1) * e + Math.sin(a + j * 2.1) * r * .42; ico(G, 'co', X - 11, Y - 11, 22); } if (k >= 1) { G.globalAlpha = .5 + .4 * Math.sin(L.t * .012); rr(x - z * .56, y - z * 1.02, z * 1.12, z * 1.1, 14, null, GOLD, 4); G.globalAlpha = 1; } } }
    for (const b of this.bong) { const k = b.t / b.d, a = k < .12 ? k / .12 : k > .75 ? (1 - k) / .25 : 1, z = 15.5 * b.n, w = tw_(b.s, z) + 22, y = b.y - 12 * k; G.globalAlpha = clamp(a, 0, 1); G.beginPath(); G.moveTo(b.x - 6, y + 12); G.lineTo(b.x + 1, y + 23); G.lineTo(b.x + 8, y + 12); G.closePath(); G.fillStyle = PAPER; G.strokeStyle = INK; G.lineWidth = 2.5; G.stroke(); rr(b.x - w / 2, y - 14, w, 28, 13, PAPER, INK, 2.5); G.fillStyle = PAPER; G.fill(); G.beginPath(); G.moveTo(b.x - 5, y + 11); G.lineTo(b.x + 1, y + 20); G.lineTo(b.x + 7, y + 11); G.fill(); tx(b.s, b.x, y, z, '#4b2a30', { al: 'center' }); G.globalAlpha = 1; }
    if (this.pha === 'oa') { const [x, y, z] = this.xy(this.dich.i), k = clamp(this.pt / 260, 0, 1), s = tenThu(this.dich.id, 0) + ' đây rồi!', w = tw_(s, 22, 'd') + 34, X = clamp(x, w / 2 + 8, W - w / 2 - 8), Y = Math.max(74, y - z * 1.45); G.save(); G.translate(X, Y); G.scale(EASE.back(k), EASE.back(k)); rr(-w / 2, -21, w, 42, 14, RED, INK, 3); tx(s, 0, 0, 22, '#fff', { f: 'd', al: 'center' }); G.restore(); }
    G.restore(); if (this.pha === 'mo' || this.pha === 'dem') this.veLa(); if (this.pha === 'dua') this.veDua(); this.veTren(); if (this.pha === 'xong') this.veXong();
  }
  tinh(dt) {
    this.pt += dt; this.bong = this.bong.filter(b => (b.t += dt) < b.d); if (this.la1 && (this.la1.t += dt) > LA_MS) this.la1 = 0; if (this.pha !== 'xong') nudge(300);
    if (this.pha === 'mo') { this.he = Math.max(0, this.he - dt / 260); if (this.pt > 1500) this.sang('dem'); }
    else if (this.pha === 'dem') {
      const so = Math.min(9, Math.floor(this.pt / 720)); if (so !== this.so) { this.so = so; sfx('dem', { nhanh: 1 + so * .03 }); } for (const r of this.chay) if (!r.keu && this.pt > r.tu) { r.keu = 1; sfx('la', { v: .8 }); }
      const giu = !!(P && P.z && P.z.id === 'he') && !this.lo; this.he = clamp(this.he + (giu ? dt / 170 : -dt / 130), 0, 1);
      if (this.he > .3 && this.mo) { const c = this.canh.find(k => this.pt >= k[0] && this.pt < k[1]); if (this.pt - c[0] > 230) { this.lo = 1; sfx('lo'); if (!calm()) shk = 8; toast('Bị bắt quả tang! Che kín lá, đếm tiếp'); const r = this.chay.find(k => this.pt < k.tu + k.d); if (r) { const tr = this.cho.map((_, i) => i).filter(i => !this.chay.some(k => k.i === i)); r.i = tr[Math.random() * tr.length | 0]; } } }
      if (this.pt > DEM_MS) { for (const c of this.chay) this.cho[c.i].id = c.id; this.sang('di'); }
    } else if (this.pha === 'di') { if (this.pt > 650) this.sang('tim'); }
    else if (this.pha === 'tim') {
      if (!this.dang) this.gio -= dt; if (this.gio <= 0) { this.gio = 0; toast('Hết giờ'); this.ketThuc(); return; }
      if ((this.keu -= dt) <= 0) { this.keu = 1050 + Math.random() * 650; const co = this.cho.map((c, i) => i).filter(i => this.cho[i].id && !this.cho[i].mo), ko = this.cho.map((c, i) => i).filter(i => !this.cho[i].id && !this.cho[i].mo); if (co.length && (Math.random() < KEU_THAT || !ko.length)) { const i = co[Math.random() * co.length | 0]; this.phat(i, TIENG[this.cho[i].id], 1); } else if (ko.length) this.phat(ko[Math.random() * ko.length | 0], GA[Math.random() * GA.length | 0]); }
    } else if (this.pha === 'dua' && this.dua && !this.dua.xong) {
      const d = this.dua; if (d.cho > 0) { d.cho -= dt; return; } d.t += dt; if (d.vap > 0) d.vap -= dt; if (d.muT > 0) d.muT -= dt; else if (d.t / d.tg > d.mu) { d.mu = 9; d.muT = MU_MS; toast(tenThu(d.id, 0) + ' tung lá che mắt!'); } if (d.t >= d.tg) this.ketDua(0);
    }
  }
  // hai tấm lá che mắt, đè tay thì hé ra
  veLa() {
    const k = this.pha === 'mo' ? 1 - EASE.io(clamp(this.pt / 900, 0, 1)) : EASE.out(this.he), hW = W / 2 + 40, gap = this.pha === 'mo' ? k * hW * 1.1 : k * Math.min(W * .3, 260);
    for (const s of [-1, 1]) { G.save(); G.translate(W / 2 + s * gap, 0); G.scale(s, 1); G.beginPath(); G.moveTo(-14, -20); G.quadraticCurveTo(26 * (k > .05 ? 1 : 0) - 14, H * .5, -14, H + 20); G.lineTo(hW + 80, H + 20); G.lineTo(hW + 80, -20); G.closePath(); G.fillStyle = s < 0 ? '#2f6b45' : '#37774c'; G.fill(); G.lineWidth = 5; G.strokeStyle = INK; G.stroke(); G.strokeStyle = 'rgba(16,46,30,.55)'; G.lineWidth = 4; for (let i = 0; i < 7; i++) { G.beginPath(); G.moveTo(0, H * (i + .5) / 7); G.quadraticCurveTo(hW * .5, H * (i + .1) / 7, hW + 60, H * (i - .5) / 7); G.stroke(); } G.restore(); }
    if (this.pha === 'mo') { G.globalAlpha = 1 - k; tx('Úp mặt vào gốc đa', W / 2, H * .42, 30, PAPER, { f: 'd', al: 'center', out: INK }); tx('Đè tay để hé lá nhìn trộm', W / 2, H * .42 + 34, 16, '#dff0e4', { al: 'center', out: INK, ow: 4 }); G.globalAlpha = 1; return; }
    zone('he', 0, 44, W, H - 44, () => {}, { snd: 0 }); const n = Math.min(9, Math.floor(this.pt / 720)), pz = 1 + .25 * (1 - EASE.out(clamp((this.pt % 720) / 300, 0, 1))); G.save(); G.translate(W / 2, H - 46); G.scale(pz, pz); tx(DEM_SO[n] + '...', 0, 0, 27, '#ffe9a3', { f: 'd', al: 'center', out: INK }); G.restore();
    // mắt con canh và lời nhắc nằm chung một dải tối sát thanh trên, không đè lên chỗ trốn nào
    const mo = this.mo, sap = this.sapMo, s = this.lo ? 'Bị bắt quả tang, ngồi đếm nốt' : mo ? 'Con canh đang nhìn, buông tay!' : sap ? 'Con canh sắp mở mắt' : 'Con canh nhắm mắt, đè tay hé lá được', w = tw_(s, 14.5) + 62, x = W / 2 - w / 2; rr(x, 43, w, 35, 14, mo ? '#8e2320' : sap ? '#7d5410' : '#12352b', mo ? '#ffd0c4' : INK, 3); if (!mo) { G.fillStyle = '#e9dcb8'; G.beginPath(); G.arc(x + 26, 60.5, 13, 0, 7); G.fill(); } ico(G, mo ? 'mat' : 'matnham', x + (mo ? 11 : 14), mo ? 45 : 48, mo ? 31 : 25); tx(s, x + 49, 60.5, 14.5, mo ? '#ffe1d8' : '#eaf6ee');
  }
  // thanh trên cùng của ván
  veTren() {
    G.fillStyle = 'rgba(12,30,38,.84)'; G.fillRect(0, 0, W, 40); ibtn('tq', 8, 4, 30, 'la-chay', () => { if (this.pha === 'xong') return go(new BatScr(this.a)); ask('Bỏ ván này?', 'Con nào đã úp được trong ván cũng không về theo.', 'Bỏ ván', () => go(new BatScr(this.a))); });
    let x = 50; const mx = Math.min(130, (W - 286) / 3 - 47); this.ba.forEach((id, i) => { const r = this.thay[id], z = 30; rr(x, 5, z, z, 9, r === 1 ? '#ffe9a3' : EL[SPECIES[id].el].l, r === 1 ? '#57a84c' : r ? '#d8573f' : INK, 3); G.save(); G.beginPath(); G.roundRect(x + 1.5, 6.5, z - 3, z - 3, 7); G.clip(); drawArt(G, id, 0, x + 1, 6, z - 2); G.restore(); const t = r === 1 ? 'Úp được' : r === 2 ? 'Chạy thoát' : r === 3 ? 'Chưa thấy' : '“' + TIENG[id] + '”'; tx(t, x + z + 5, 20, 12.5, r === 1 ? '#b7f08c' : r ? '#ffb39a' : '#fff', { max: mx }); x += z + 5 + Math.min(mx, tw_(t, 12.5)) + 12; zone('tb' + i, x - 60, 0, 60, 40, null); });
    if (this.pha === 'tim' || this.pha === 'oa' || this.pha === 'dua') {
      const w = 92; let X = W - 8 - w; rr(X, 5, w, 30, 10, 'rgba(255,255,255,.12)'); const p = this.gio / (GIO_TIM * 1000); bar(X + 40, 14, w - 46, 12, p, p > .3 ? '#57a84c' : '#dc4530'); tx(Math.ceil(this.gio / 1000) + 's', X + 8, 20, 14, '#fff'); X -= 8; for (let i = 0; i < VE_LUOT; i++) ico(G, 'mat', X - 24 * (i + 1), 9, 21); G.save(); G.globalAlpha = 1; for (let i = this.luot; i < VE_LUOT; i++) { rr(X - 24 * (VE_LUOT - i), 8, 23, 23, 6, 'rgba(20,34,40,.86)'); } G.restore();
      if (this.pha === 'tim') { btn('thoi', W - 168, H - 54, 158, 46, 'Thổi lá: ' + S.la, () => this.thoi(), { ic: 'la', is: 24, size: 14.5, c: '#3d8b57', dis: S.la < 1 || !!this.la1, why: S.la < 1 ? 'Hết lá trắng. Thắng trận hoặc úp đủ 3 con thì có thêm' : 'Lá đang bay' }); if (this.pt < 5000 && this.luot === VE_LUOT) { const s = 'Nghe tiếng rồi chạm vào chỗ muốn lật. Còn ' + this.luot + ' lần lật.', w2 = tw_(s, 14) + 28; rr(W / 2 - w2 / 2 - 40, H - 42, w2, 30, 12, INK, GOLD, 2.5); tx(s, W / 2 - 40, H - 27, 14, PAPER, { al: 'center' }); } }
    }
  }
  veDua() {
    const d = this.dua; if (!d) return; G.fillStyle = 'rgba(10,24,30,.6)'; G.fillRect(0, 40, W, H - 40); const [x0, x1] = [70, W - 70], y1 = 78, y2 = y1 + clamp(H * .13, 40, 62), pm = d.k / d.n, pt = clamp(d.t / d.tg, 0, 1);
    // hai làn chạy về gốc đa bên trái
    { const a = y1 - 16, b = y2 + 16; G.beginPath(); G.moveTo(x0 + 6, a); G.lineTo(x1 + 14, a - 8); G.quadraticCurveTo(x1 + 34, (a + b) / 2, x1 + 22, b + 8); G.lineTo(x0 - 6, b); G.closePath(); G.fillStyle = '#cfa56c'; G.fill(); G.lineWidth = 3; G.strokeStyle = INK; G.stroke(); G.strokeStyle = 'rgba(255,250,232,.75)'; G.lineWidth = 3; G.setLineDash([12, 14]); G.beginPath(); G.moveTo(x0 + 20, (a + b) / 2); G.lineTo(x1 + 12, (a + b) / 2); G.stroke(); G.setLineDash([]); G.strokeStyle = 'rgba(255,250,232,.9)'; G.beginPath(); G.moveTo(x1 + 4, a - 3); G.lineTo(x1 + 8, b + 4); G.stroke(); G.fillStyle = 'rgba(122,74,42,.35)'; for (let i = 0; i < 26; i++) { const X = x0 + 24 + ((i * 97) % 100) / 100 * (x1 - x0 - 20), Y = a + 6 + ((i * 53) % 100) / 100 * (b - a - 10); G.beginPath(); G.ellipse(X, Y, 3.5, 1.6, 0, 0, 7); G.fill(); } } ico(G, 'goc', 8, y1 - 40, y2 - y1 + 72);
    const xm = x1 - (x1 - x0 - 24) * pm, xt = x1 - (x1 - x0 - 24) * pt, z = clamp(H * .16, 50, 78), nay = Math.abs(Math.sin(d.t * .018)) * 7; drawArt(G, d.id, 0, xt - z / 2, y1 - z * .8 - (d.cho > 0 || d.xong ? 0 : nay), z, { flip: !!FLIP_P[d.id] }); G.save(); G.translate(xm, y2 - 4 - (d.nay || 0) * 9); if (d.vap > 0) G.rotate(-.9); ico(G, 'guoc', -z * .32, -z * .42, z * .64, '#c98a45'); G.restore(); tx('Bạn', xm, y2 + 22, 13, '#fff', { al: 'center', out: INK, ow: 3 });
    // dấu guốc sắp tới: hai cột giữa hai nút
    const by = y2 + 40, bh = H - by - 10, bw = Math.min(W * .27, 270), cx = W / 2, cw = W - bw * 2 - 60, lw = cw / 6;
    ['Trái', 'Phải'].forEach((t, p) => { const x = p ? W - bw - 10 : 10, on = d.b[d.k] === p && !d.xong && d.cho <= 0 && !(d.muT > 0), dn = isP('bc' + p); rr(x, by + 5, bw, bh, 20, p ? '#174a73' : '#8c2415', INK, 3); rr(x, by + (dn ? 4 : 0), bw, bh, 20, p ? '#2f7fb8' : '#dd4a2a', on ? GOLD : INK, on ? 6 : 3); G.save(); G.translate(x + bw / 2, by + bh / 2 - 12 + (dn ? 4 : 0)); if (p) G.scale(-1, 1); const k = Math.min(bh * .5, 84); ico(G, 'guoc', -k / 2, -k / 2, k, p ? '#bfe3f7' : '#ffd9a0'); G.restore(); tx(t, x + bw / 2, by + bh - 20 + (dn ? 4 : 0), 19, '#fff', { f: 'd', al: 'center' }); zone('bc' + p, x - 8, by - 6, bw + 16, bh + 14, null, { cham: () => this.buoc(p) }); });
    rr(cx - cw / 2, by, cw, bh, 16, 'rgba(248,236,210,.95)', INK, 3); const hh = bh / 2; tx('Trái', cx - cw / 2 + 10, by + 14, 12.5, '#8c2415'); tx('Phải', cx - cw / 2 + 10, by + bh - 13, 12.5, '#174a73'); G.fillStyle = 'rgba(42,24,32,.18)'; G.fillRect(cx - cw / 2 + 6, by + hh - 1, cw - 12, 2);
    for (let j = 0; j < 6 && d.k + j < d.n; j++) { const p = d.b[d.k + j], z2 = Math.min(lw * .92, hh * .82) * (j ? .84 : 1), X = cx - cw / 2 + lw * (j + .62), Y = by + (p ? hh * 1.5 : hh * .5); if (!j) rr(X - z2 * .58, Y - z2 * .56, z2 * 1.16, z2 * 1.12, 12, p ? '#bfe3f7' : '#ffd0c0', GOLD, 4); G.globalAlpha = j ? .92 - j * .11 : 1; if (d.muT > 0 && j) { ico(G, 'co', X - z2 / 2, by + hh - z2 / 2, z2); } else { G.save(); G.translate(X, Y); if (p) G.scale(-1, 1); ico(G, 'guoc', -z2 / 2, -z2 / 2, z2, p ? '#2f7fb8' : '#dd4a2a'); G.restore(); } G.globalAlpha = 1; }
    if (d.cho > 0) { tx(d.cho > 450 ? 'Sẵn sàng' : 'Chạy!', cx, y1 + (y2 - y1) / 2, 34, '#ffe58a', { f: 'd', al: 'center', out: INK }); } if (d.xong) { if (this.thay[d.id] === 1) { G.save(); G.translate(cx, H * .5); const s = 2 - (d.st || 0); G.scale(s, s); seal(0, 0, Math.min(150, H * .4), 'ÚP ĐƯỢC'); G.restore(); } else { tx('Nó về gốc trước mất rồi', cx, H * .47, 28, '#ffd0b5', { f: 'd', al: 'center', out: INK }); tx('Bạn còn thiếu ' + (d.n - d.k) + ' bước' + (d.vn ? ', vấp ' + d.vn + ' lần' : ', bấm nhanh hơn chút là kịp'), cx, H * .47 + 32, 16, '#fff', { al: 'center', out: INK, ow: 4 }); } }
  }
  veXong() {
    const o = this.xong, w = Math.min(620, W - 40), h = Math.min(286, H - 56), x = (W - w) / 2, y = 46 + (H - 46 - h) / 2, k = EASE.back(clamp(this.pt / 260, 0, 1)); G.fillStyle = 'rgba(10,24,30,.55)'; G.fillRect(0, 40, W, H - 40); G.save(); G.translate(W / 2, y + h / 2); G.scale(.8 + .2 * k, .8 + .2 * k); G.translate(-W / 2, -y - h / 2); panel(x, y, w, h, { r: 18 }); const n = this.up.length; tx(n === 3 ? 'Úp đủ cả ba!' : n ? 'Úp được ' + n + ' con' : 'Ván này chúng nó thắng', x + 20, y + 26, 22, RED, { f: 'd' }); const th = [o.xu && '+' + o.xu + ' xu', o.ho && '+' + o.ho + ' hổ phách', o.la && '+1 lá trắng'].filter(Boolean).join(', '); tx(th, x + w - 20, y + 26, 14, '#2d6b4f', { al: 'right' });
    const cw = (w - 60) / 3, a = Math.min(cw - 20, h - 156); this.ba.forEach((id, i) => { const X = x + 20 + i * (cw + 10), r = this.thay[id], moi = o.got.includes(id), t = r === 1 ? (moi ? 'Về đội, cấp ' + tronLv(S, this.a) : 'Trùng, đổi 1 hổ phách') : r === 2 ? 'Chạy thoát, lần sau chậm hơn' : 'Chưa thấy, kêu “' + TIENG[id] + '”'; rr(X, y + 48, cw, h - 116, 12, r === 1 ? '#fff6dd' : '#ddd3c0', r === 1 ? GOLD : INK, r === 1 ? 4 : 2); drawArt(G, id, 0, X + cw / 2 - a / 2, y + 50, a); tx(tenThu(id, 0), X + cw / 2, y + h - 102, 15, INK, { al: 'center', max: cw - 10 }); tx(t, X + cw / 2, y + h - 84, 12.5, r === 1 ? '#2d6b4f' : '#6d5a55', { al: 'center', f: 'b', max: cw - 8 }); if (moi) { rr(X + cw - 44, y + 42, 46, 23, 8, RED, INK, 2); tx('Mới', X + cw - 21, y + 53.5, 13, '#fff', { al: 'center' }); } zone('xg' + i, X, y + 48, cw, h - 116, () => go(new Detail(id))); });
    const bw = (w - 50) / 2; btn('xv', x + 20, y + h - 58, bw, 46, 'Về chỗ chọn', () => go(new BatScr(this.a)), { c: '#2b6a78', size: 16 }); btn('xt', x + 30 + bw, y + h - 58, bw, 46, 'Chơi ván nữa', () => go(new Tron(this.a)), { size: 16 }); G.restore();
  }
}
