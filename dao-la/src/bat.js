// ===== Trốn tìm: chế độ bắt thú chơi tay, không có trận đánh nào trong này =====
// Ba bước: úp mặt đếm (hé lá nhìn trộm lúc con canh nhắm mắt), đi tìm theo tiếng động, rồi chạy đua về gốc đa
Object.assign(BTG, { tungla: ['i_tungla', 'Nó tung lá che mắt'], keunho: ['i_keunho', 'Gió át, tiếng kêu nghe nhỏ'], buoc: ['i_buoc', 'Đường chạy về gốc đa'], vap: ['i_vap', 'Vấp', 'Bấm nhầm bên thì đứng lại một chút'], lat: ['i_lat', 'Lần lật', 'Mở một chỗ trốn ra xem'], ga: ['i_ga', 'Tiếng gà, vịt, mèo', 'Chỉ để đánh lạc hướng'] });
const guocNau = a => Object.assign(Object.create(a), { p: (d, c, o) => a.p(d, c === 'C' ? '#c98a45' : c, o) });
Object.assign(ICON, {
  i_tungla: a => { a.p('M4 56Q26 28 50 28Q74 28 96 56Q74 84 50 84Q26 84 4 56Z', '#fffaf0', { lw: 6 }); a.e(50, 56, 17, 17, '#d5402b', { lw: 5 }); a.g.save(); a.g.translate(-4, -6); a.p('M18 66C14 32 40 8 92 14C94 56 66 78 18 66Z', '#6db04c', { lw: 6, sh: [['M24 70Q70 52 92 12L102 90Z', '#3f7d36']] }); a.l('M8 76L66 36', 5); a.g.restore(); },
  i_keunho: a => { a.p('M8 8H62V50H36L20 68V50H8Z', '#fffaf0', { lw: 6 }); a.l('M27 24V34M43 21V37', 7, '#d5402b'); const d = 'M34 74H78Q94 74 92 60Q88 48 76 54M22 92H66M70 38H88'; a.g.lineCap = 'round'; a.l(d, 16); a.l(d, 7, '#7fd0c2'); },
  i_buoc: a => ICON.guoc(guocNau(a)), // guốc mộc: hình 'guoc' trần không có màu thì ra đen
  i_vap: a => { a.g.save(); a.g.translate(50, 50); a.g.rotate(.62); a.g.translate(-56, -40); ICON.guoc(guocNau(a)); a.g.restore(); a.p('M76 48L82 64L98 58L90 74L100 88L83 84L76 99L69 84L52 88L62 74L54 58L70 64Z', '#f7c52e', { lw: 5 }); },
  i_lat: a => { a.p('M12 92Q10 62 34 60H72Q90 62 88 92Z', '#3a262b', { lw: 5 }); a.e(38, 78, 8, 9, '#fffaf0', { lw: 0 }); a.e(62, 78, 8, 9, '#fffaf0', { lw: 0 }); a.e(40, 79, 3.6, 4.5, INK, { lw: 0 }); a.e(64, 79, 3.6, 4.5, INK, { lw: 0 }); a.g.save(); a.g.translate(50, 40); a.g.rotate(-.34); a.g.translate(-50, -40); a.p('M50 2L98 50Q50 66 2 50Z', '#e9cf8a', { lw: 6, sh: [['M54 2L102 50Q80 60 58 60Z', '#c49a4a'], ['M28 28Q50 38 72 28', '#a97f36', 4]] }); a.g.restore(); },
  i_ga: a => { a.p('M34 30Q26 12 38 14Q42 2 52 12Q64 4 64 18Q74 20 64 32Z', '#d5402b', { lw: 5.5 }); a.p('M22 94Q18 28 50 26Q82 28 78 94Z', '#fffaf0', { lw: 6, sh: [['M62 22Q76 60 60 98H86V22Z', '#e3d6b8']] }); a.p('M42 52H62L52 68Z', '#f0b42e', { lw: 5 }); a.e(34, 46, 4.5, 5.5, INK, { lw: 0 }); a.e(68, 46, 4.5, 5.5, INK, { lw: 0 }); a.p('M44 74Q50 90 58 74Z', '#d5402b', { lw: 4.5 }); },
});
const TIENG = { // tiếng mỗi con lỡ phát ra lúc trốn, nghe là đoán được con nào
  cualo: 'tách tách', thoiloi: 'bì bõm', mang: 'cựa cựa', vere: 'rè rè', nghe: 'cộp cộp', dieu: 'vi vu', culi: 'khò khò', ngheo: 'phì phò', de: 'xẹt xẹt', co: 'lò cò', chung: 'sột soạt', rua: 'lạch bạch',
  nieu: 'ùng ục', den: 'lập loè', thung: 'lắc lư', muc: 'tõm tõm', chuoi: 'bụp bụp', trau: 'chẹp chẹp', loa: 'a lô a lô', coc: 'kèn kẹt', heo: 'leng keng', coi: 'ken két', mocau: 'phành phạch', lac: 'cúc cù',
  taudien: 'leng keng', phongdat: 'hự hự', roinuoc: 'tùng tếu', sieuthuoc: 'lục bục', kemdao: 'te te', matna: 'hì hì',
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
// chừng mấy ván thì gặp một lần: dòng hình và câu. ra: con này đang chịu ra chơi chưa
const gapBH = p => '{xx}' + (p > .96 ? '10/10' : p >= .15 ? Math.round(p * 10) + '/10' : '1/' + Math.round(1 / p)), gapMo = (p, ra) => { const n = p > .96 ? '' : p >= .15 ? Math.round(p * 10) + ' trong 10 ván' : '1 trong ' + Math.round(1 / p) + ' ván'; return ra ? n ? 'Gặp chừng ' + n : 'Ván nào cũng gặp' : n ? 'Lúc đó gặp chừng ' + n : 'Lúc đó ván nào cũng gặp'; };
// chuyện chung của một vùng, con nào trốn ở đó cũng vậy: [dòng hình, khó hơn bãi đầu không, câu]
const vungMo = a => { const V = TRON_VUNG[a]; return [['{buoc}' + V.buoc, a > 0, 'Đua ' + V.buoc + ' bước về gốc đa'], ...V.la ? [['{tungla}' + giay1(MU_MS) + 's', 1, 'Nửa chừng nó tung lá che mắt ' + giay1(MU_MS) + ' giây']] : [], ...V.nho ? [['{keunho}', 1, 'Gió át, tiếng kêu nghe nhỏ']] : []]; };
// con nhanh nhất và chậm nhất của vùng về gốc mất mấy giây, tính lúc chưa con nào từng thoát
const giayVe = a => { const l = tronDu(a).map(id => tronChay({ bat: { h: {} } }, id, a)); return [so(Math.min(...l)), so(Math.max(...l))]; };
// phần quà của một ván: chạy thử luật thưởng trên một bản lưu nháp
let quaTron_ = null;
function quaTron() {
  if (quaTron_) return quaTron_; const T = newSave(), ids = tronDu(0).slice(0, 3), a = settleTron(T, 0, ids, [], () => .5), b = settleTron(T, 0, [ids[0]], [], () => .5), h = n => ({ bat: { h: { [ids[0]]: n } } }), c = n => Math.round((tronChay(h(n), ids[0], 0) - tronChay(h(0), ids[0], 0)) * 10) / 10, k = i => tronAi({ clear: 0, own: i ? { [ids[0]]: 1 } : {} }, 0)[ids[0]];
  return quaTron_ = { xu: b.xu, ho: b.ho, xu3: a.xu - b.xu * 3, qua: a.qua.length, cham: c(1), chamMax: c(99), de: Math.round(k(0) / k(1) * 10) / 10 };
}
// một dòng thưởng: làm được gì ở bên trái, được gì ở bên phải. w0: bề ngang chừa cho vế trái
function dongThuong(x, y, w, h, w0, trai, phai, cau, s = 16) { bh(trai, x + w0 / 2, y + h / 2, s, '#4b3a3c', { al: 'center', goi: 0, max: w0 - 4 }); ico(G, 'i_thi', x + w0 + 2, y + h / 2 - 9, 18); bh(phai, x + w0 + 30, y + h / 2, s + .5, INK, { goi: 0, max: w - w0 - 32 }); goi(x, y, w, h, cau); }
const capVe = a => { const l = [0, 1, 2, 3].map(i => stageLv(a * 4 + i)), m = Math.min(...l), n = Math.max(...l); return m === n ? '' + m : m + '-' + n; };

// màn chọn chỗ chơi: vùng nào cũng mở ra đọc được, chỉ vùng đã tới mới chơi được
class BatScr {
  constructor(a, y) { this.name = 'bat'; this.a = a != null ? a : Math.min(2, Math.floor(S.clear / 4)); this.t = 0; this.sc = { y: y || 0 }; if (!S.tut.tron) setTimeout(() => { if (scr === this && !trans && !modals.length) luatTron(); }, 700); }
  // từng con: có trước, rồi con đang ra chơi mà chưa có, rồi con chưa tới. ls: các dòng hình, cau: đủ chữ
  ds() {
    const a = this.a, key = [a, S.clear, Object.keys(S.own).length, S.bat.v].join(); if (this.key === key) return this.l; this.key = key; const w = tronAi(S, a), p = Object.keys(w).length ? tronXac(w) : {}, p2 = tronXac(tronAi({ clear: a * 4 + 3, own: S.own }, a));
    this.l = tronDu(a).map((id, i) => { const co = !!S.own[id], ra = !!w[id], cu = !!S.bat.h[id], v = so(tronChay(S, id, a)), P = ra ? p[id] : p2[id], ai = ra ? '' : STAGES[aiRa(a, id)].ten; return { id, co, ra, cu, ai, gap: gapBH(P), chay: '{buoc}' + v + 's', cau: 'Kêu “' + TIENG[id] + '”. ' + (ra ? '' : 'Tới ải ' + ai + ' mới ra chơi. ') + gapMo(P, ra) + '. ' + (cu ? 'Từng thoát nên chậm hơn, về gốc trong ' : 'Chạy về gốc trong ') + v + ' giây', k: (co ? 0 : ra ? 100 : 200) + (ra ? 0 : aiRa(a, id) * 4) + i / 99 }; }).sort((x, y) => x.k - y.k); return this.l;
  }
  draw(dt) {
    this.t += dt; drawScene(G, AREAS[this.a].sc, 0, 0, W, H); khung('bat', '', ['xu', 'ho']); const a = this.a, x0 = 10, w = W - 20, thap = H < 345, mo = tronMo(S, a), rx = thanh.rx || W - 200, n0 = zones.length;
    const bhZ = chuMin(12.2), bhW0 = Math.max(88, 30 + tw_('Luật chơi', bhZ)), bhX = rx - bhW0 - 8;
    hangTab(13, 3, AREAS.map((A, i) => { const m = tronMo(S, i); return { id: 'ba' + i, k: 'v' + i, ten: i === 2 ? 'Đỉnh Sấm' : A.ten, tat: i === 2 ? 'Đỉnh Sấm' : A.ten, on: i === a, dis: !m && i !== a, cau: m ? null : 'Qua ải ' + STAGES[i * 4 - 1].ten + ' là mở', fn: () => { if (i !== this.a) { this.a = i; this.sc = { y: 0 }; } } }; }), { h: 34, max: bhX - 20 }); zones.slice(n0).forEach((z, i) => { if (!tronMo(S, i)) ico(G, 'khoa', z.x + z.w - 17, 0, 17); });
    { const d = isP('bh') ? 1.5 : 0; rr(bhX, 6 + d, bhW0, 31, 9.5, shade('#2b6a78', -.4), INK, 2.2); rr(bhX, 4 + d, bhW0, 31, 9.5, '#2b6a78', INK, 2.2); veTuyetNut(bhX, 4 + d, bhW0, 31, 9.5, .72); ico(G, hinhBT('sach_'), bhX + 6, 9 + d, 20); tx('Luật chơi', bhX + 29, 19.5 + d, bhZ, '#fff', { max: bhW0 - 34 }); zone('bh', bhX - 3, 0, bhW0 + 6, 40, luatTron, { ten: 'Luật chơi', cau: 'Ba bước chơi, khác biệt ba vùng và phần thưởng', ic: hinhBT('sach_') }); }
    const y = 48, h = H - y - 10, w2 = clamp(W * .29, 232, 272), w1 = w - w2 - 10, gp = 7, col = w1 > 610 ? 3 : 2, cw = (w1 - 20 - gp * (col - 1)) / col, L = this.ds();
    rr(x0, y, w1, h, 12, 'rgba(12,47,58,.88)', INK, 3); { let X = x0 + 10; for (const [t, kho, c] of vungMo(a)) { const ww = bhW(t, 14.5) + 18; rr(X, y + 6, ww, 26, 10, kho ? '#ffe3a0' : '#d5e6dd', INK, 1.8); bh(t, X + 9, y + 19, 14.5, kho ? '#6b3d08' : '#214a3c', { cau: c }); X += ww + 7; } const co = L.filter(q => q.co).length; bh('{thu}' + co + '/' + L.length, x0 + w1 - 14, y + 19, 14.5, '#dfeeee', { al: 'right', cau: 'Đã có ' + co + '/' + L.length + ' con' }); }
    const hg = []; for (let i = 0; i < L.length; i += col) hg.push(L.slice(i, i + col).some(q => !q.ra) ? 86 : 68); let cao = hg.reduce((s, k) => s + k + gp, 0); const du = clamp((h - 42 - cao) / hg.length, 0, 22), z = 50 + du * .28; hg.forEach((k, i) => { hg[i] = k + du; }); cao += du * hg.length; // ít con mà màn cao thì giãn hàng ra cho đầy
    scrollBox(this.sc, x0 + 8, y + 36, w1 - 20, h - 42, cao, () => {
      let Y = y + 37; L.forEach((q, i) => {
        const id = q.id, X = x0 + 8 + (i % col) * (cw + gp), rh = hg[i / col | 0]; if (Y - this.sc.y < H && Y + rh - this.sc.y > y) {
          rr(X, Y, cw, rh, 11, q.co ? '#fff6dd' : q.ra ? PAPER : '#e3dac6', q.co ? '#57a84c' : INK, q.co ? 3 : 2.2); const yz = Y + (rh - z) / 2; mat(id, 0, X + 8, yz, z, { toi: q.co ? 0 : 1 }); ico(G, SPECIES[id].el, X + z - 5, yz - 5, 17); ico(G, q.co ? 'i_tich' : q.ra ? 'i_chua' : 'khoa', X + z - 9, yz + z - 16, 21);
          const A = X + z + 18, wa = cw - z - 25, l = [[TIENG[id], '#7a3a1c', 1], ...q.ra ? [] : [['{khoa} ' + q.ai, '#8e2320']], [q.gap, INK]], dy = 19 + du * .16, y1 = Y + rh / 2 - l.length * dy / 2; tx(tenThu(id, 0), A, y1, 14.5, INK, { max: wa }); l.forEach(([t, m, k], j) => k ? bh('{keu}' + t, A, y1 + dy * (j + 1), 13, m, { goi: 0, f: 'b', max: wa }) : bh(t, A, y1 + dy * (j + 1), 13.5, m, { goi: 0, max: wa })); bh(q.chay, A + bhW(q.gap, 13.5) + 8, y1 + dy * l.length, 13.5, q.cu ? '#2d6b4f' : INK, { goi: 0 }); goi(X, Y, cw, rh, tenThu(id, 0), q.cau, SPECIES[id].el);
          zone('ta' + id, X, Y, cw, rh, () => { const v = this.sc.y; go(new Detail(id, () => new BatScr(a, v))); });
        } if (i % col === col - 1) Y += rh + gp;
      });
    });
    // bên phải: làm được gì thì được gì, rồi nút chơi nằm trên dải bung của nút tròn; máy thấp thì nút nằm ngay bên trái nút tròn
    const F = oFab(), x2 = x0 + w1 + 10, ph = F.y - 8 - y, Q = quaTron(), ai = mo ? '' : STAGES[a * 4 - 1].ten, con = Math.max(0, a * 4 - S.clear); panel(x2, y, w2, ph, { r: 12 });
    const D = [
      ...mo ? [] : [['khoa', 'Qua ải ' + ai + ' để mở', 'Qua ải ' + ai + ' ở ' + AREAS[a - 1].ten + ' là vào chơi được']],
      ['moi', 'Thú mới về đội: cấp ' + (mo ? tronLv(S, a) : capVe(a)), 'Thú mới thì về đội ở cấp ' + (mo ? tronLv(S, a) : capVe(a).replace('-', ' tới '))],
      ['thu', 'Úp 1 con: ' + Q.xu + ' xu, ' + THAN_DUOC.up + ' thân mật', 'Bắt (úp) được 1 thú được ' + Q.xu + ' xu và ' + THAN_DUOC.up + ' thân mật'],
      ['tich', 'Úp trùng: +' + Q.ho + ' hổ phách', 'Bắt (úp) trúng thú đã có sẽ đổi thành +' + Q.ho + ' hổ phách'],
      ['xu', 'Úp đủ 3: +' + Q.xu3 + ' xu, ' + Q.qua + ' quà', 'Bắt (úp) đủ cả 3 thú trong 1 ván thêm ' + Q.xu3 + ' xu và ' + Q.qua + ' món quà quê'],
      ['chua', 'Thú chưa có: dễ gặp ×' + so(Q.de), 'Thú chưa có thì dễ gặp gấp ' + so(Q.de) + ' lần'],
    ];
    const vet = S.bat.v ? 26 : 0, day = y + ph - (thap ? 5 : 62), rh = clamp((day - vet - y - 8) / D.length, 26, 44), sz = chuMin(rh > 36 ? 13 : 12.2), izR = Math.min(20, rh - 6); let q = y + 7;
    D.forEach(([ic, txt, c], i) => {
      if (i) { G.fillStyle = 'rgba(42,24,32,.13)'; G.fillRect(x2 + 12, q, w2 - 24, 1.5); }
      ico(G, hinhBT(ic), x2 + 10, q + (rh - izR) / 2, izR);
      tx(txt, x2 + 14 + izR, q + rh / 2, sz, ic === 'khoa' ? '#8e2320' : INK, { f: 'b', max: w2 - 24 - izR });
      goi(x2 + 8, q, w2 - 16, rh, c, null, hinhBT(ic));
      q += rh;
    });
    if (!thap && day - vet - q > 90) { const m = (q + day - vet) / 2, g = (w2 - 28) / 3; rr(x2 + 12, m - 34, w2 - 24, 68, 12, '#ecdcb8', INK, 2); ['matnham', 'tr_bui', 'guoc'].forEach((k, i) => { const cx = x2 + 14 + g * (i + .5); ico(G, k, cx - 21, m - 21, 42, '#c98a45'); if (i) ico(G, 'i_thi', cx - g / 2 - 8, m - 8, 16); goi(cx - g / 2, m - 34, g, 68, ['Úp mặt đếm', 'Đi tìm', 'Chạy về gốc đa'][i], ['Hé lá nhìn trộm lúc thú canh nhắm mắt', 'Nghe tiếng kêu rồi lật chỗ trốn', 'Bấm đúng bên có dấu guốc để về trước kẻ địch'][i]); }); }
    if (vet && day - q > 20) bh(`{tron}${S.bat.v}  {tich}${S.bat.n}`, x2 + w2 / 2, Math.max((q + day) / 2, day - 18), 15, '#2d6b4f', { al: 'center', cau: 'Đã chơi ' + S.bat.v + ' ván, úp được ' + S.bat.n + ' lần' });
    const choi = () => go(new Tron(a)), o = mo ? w2 < 225 || thap ? { k: 'choi', nk: 'choivan', size: thap ? 15 : 16.5 } : { k: 'choi', nk: 'choivan', size: 18, f: 'd' } : { k: 'khoa', nk: 'choivan', so: ai, size: 15, dis: 1, why: 'Đang ở ải ' + STAGES[Math.min(S.clear, STAGES.length - 1)].ten + '. Qua hết ' + AREAS[a - 1].ten + ' thì vào đây chơi được' }, nh = mo ? 'Chơi một ván' : 'Còn ' + con + ' ải nữa'; if (thap) btn('choi', x2, F.y + 2, F.x - 10 - x2, 54, nh, choi, o); else btn('choi', x2 + 12, y + ph - 62, w2 - 24, 52, nh, choi, o);
  }
}
// tờ luật: ba bước của một ván, ba vùng khác nhau chỗ nào, và ván đó cho gì. Giữ tay lên ô nào thì đọc đủ chữ của ô đó
function luatTron() {
  const Q = quaTron(), ga = Math.round((1 - KEU_THAT) * 10), mu = giay1(MU_MS), T = [
    ['Úp mặt đếm', 'Đè tay để hé lá nhìn trộm. Thú canh mở mắt thì buông ngay.', `{tron}3 · ${Math.round(DEM_MS / 1000)}s`, 'Che mắt đếm chừng ' + Math.round(DEM_MS / 1000) + ' giây trong lúc 3 thú chạy đi trốn. Bị thú canh bắt quả tang đang hé lá sẽ bị che kín tới hết giờ và 1 thú đổi chỗ trốn.'],
    ['Đi tìm', 'Nghe tiếng kêu ở đâu thì chạm vào đó, trừ tiếng gà, vịt, mèo.', `{lat}${VE_LUOT} · ${GIO_TIM}s  {ga}${ga}/10`, '3 thú nấp trong ' + CHO_TRON.length + ' chỗ. Có ' + VE_LUOT + ' lần lật và ' + GIO_TIM + ' giây. Cứ 10 tiếng kêu thì có khoảng ' + ga + ' tiếng gà, vịt, mèo đánh lạc hướng.'],
    ['Chạy về gốc đa', 'Dấu guốc bên nào thì bấm bên đó, về gốc đa trước kẻ địch.', `{vap}${giay1(VAP_MS)}s`, 'Tìm thấy là thú sẽ chạy đua về gốc đa; về trước kẻ địch là bắt được. Bấm nhầm bên sẽ bị vấp ' + giay1(VAP_MS) + ' giây. Số bước đua tuỳ từng vùng.']];
  const D = [['Thú mới', 'Về đội ngay', 'Bắt được thú mới: về đội ngay (cấp tuỳ vùng và ải đã qua)'], ['Trùng thú', '+' + Q.ho + ' hổ phách', 'Bắt trúng thú đã có: đổi thành +' + Q.ho + ' hổ phách'], ['Úp 1 thú', '+' + Q.xu + ' xu, +' + THAN_DUOC.up + ' tim', 'Bắt được mỗi thú đều có +' + Q.xu + ' xu và +' + THAN_DUOC.up + ' thân mật'], ['Úp đủ 3', '+' + Q.xu3 + ' xu, +' + Q.qua + ' quà', 'Bắt đủ cả 3 thú một ván: thêm +' + Q.xu3 + ' xu và ' + Q.qua + ' món quà quê'], ['Chạy thoát', 'Chậm +' + so(Q.cham) + 's', 'Thú nào chạy thoát thì lần gặp sau sẽ chạy chậm hơn ' + so(Q.cham) + ' giây (cộng dồn tối đa ' + so(Q.chamMax) + ' giây). Nếu đã có vẫn nhận +' + THAN_DUOC.thoat + ' thân mật'], ['Chưa có', 'Dễ gặp ×' + so(Q.de), 'Thú chưa về đội dễ gặp gấp ' + so(Q.de) + ' lần so với thú đã có']];
  const VG = AREAS.map((A, i) => { const V = TRON_VUNG[i], [g0, g1] = giayVe(i), mo = tronMo(S, i), ai = mo ? '' : STAGES[i * 4 - 1].ten; return [A.ten, mo, [['{buoc}' + V.buoc + ` · ${g0}-${g1}s`, 1, 'Đua ' + V.buoc + ' bước, thú về trong ' + g0 + ' tới ' + g1 + ' giây'], ['{tungla}' + (V.la ? mu + 's' : ''), V.la, V.la ? 'Nửa chừng thú tung lá che mắt ' + mu + ' giây' : 'Không thú nào tung lá'], [V.nho ? '{keunho}' : '{keu}', V.nho, V.nho ? 'Gió át nên tiếng kêu nhỏ' : 'Tiếng kêu nghe rõ'], ['{moi} {thi} {cap}' + capVe(i), 1, 'Thú mới về đội ở cấp ' + capVe(i).replace('-', ' tới ')], ...mo ? [] : [['{khoa} ' + ai, 1, 'Qua ải ' + ai + ' là mở']]]]; });
  // tranh của từng bước, giữa là (cx, cy)
  const tranh = [(cx, cy, z) => { ico(G, 'matnham', cx - z * .78, cy - z * .5, z); ico(G, 'i_tay', cx + z * .2, cy - z * .42, z * .78); }, (cx, cy, z) => { ico(G, 'tr_bui', cx - z * .75, cy - z * .5, z); ico(G, 'i_keu', cx + z * .1, cy - z * .62, z * .6); }, (cx, cy, z) => { for (const p of [0, 1]) { const x = cx + (p ? z * .1 : -z * .9); rr(x, cy - z * .4, z * .8, z * .8, 13, p ? '#2f7fb8' : '#dd4a2a', p ? GOLD : INK, p ? 4 : 2.5); G.save(); G.translate(x + z * .4, cy); if (p) G.scale(-1, 1); ico(G, 'guoc', -z * .31, -z * .31, z * .62, p ? '#bfe3f7' : '#ffd9a0'); G.restore(); } }];
  let tab = 0; S.tut.tron = 1; openModal(sheet(Math.min(760, W - 24), Math.min(340, H - 12), 'Trốn tìm', (x, y, w, h) => {
    hangTab(x + 146, y + 9, [['sach_', 'Ba bước'], ['dat_', 'Ba vùng'], ['qua', 'Được gì']].map(([k, ten], i) => ({ id: 'lt' + i, k, ten, nk: 'lt' + i, on: tab === i, nen: '#7b6a5c', fn: () => { tab = i; } })), { h: 34, max: w - 146 - 56 });
    const y1 = y + 52, h1 = h - 118, cw = (w - 52) / 3; if (!tab) T.forEach(([a, b, c, d], i) => { const X = x + 16 + i * (cw + 10), n = lines(b, cw - 22, 14).length, hv = h1 - n * 19 - 50; rr(X, y1, cw, h1, 12, '#ecdcb8', INK, 2); tranh[i](X + cw / 2, y1 + 12 + hv / 2, Math.min(hv - 4, 92)); para(b, X + 11, y1 + hv + 20, cw - 22, 14, '#3c2f33', { al: 'center', lh: 19 }); bh(c, X + cw / 2, y1 + h1 - 15, 15, '#7a3a1c', { al: 'center', goi: 0, max: cw - 16 }); tx(i + 1, X + 12, y1 + 17, 19, RED, { f: 'd' }); goi(X, y1, cw, h1, a, d); });
    // cùng một chuyện thì cùng một hàng ở cả ba cột, cho dễ so; thứ vùng đó không có thì mờ
    else if (tab === 1) VG.forEach(([ten, mo, l], i) => { const X = x + 16 + i * (cw + 10), n = VG.some(v => !v[1]) ? 5 : 4, rh = (h1 - 48) / n; rr(X, y1, cw, h1, 12, mo ? '#ecdcb8' : '#d9cfb9', INK, 2); ico(G, hinhBT('v' + i), X + 9, y1 + 6, 34); tx(ten, X + 50, y1 + 24, 15.5, mo ? RED : '#6b4a44', { f: 'd', max: cw - 58 }); l.forEach(([t, co, c], j) => { const Y = y1 + 44 + j * rh; G.fillStyle = 'rgba(42,24,32,.13)'; G.fillRect(X + 10, Y, cw - 20, 1.5); G.save(); if (!co && j === 1) G.globalAlpha = .25; bh(t, X + 14, Y + rh / 2 + 1, 15.5, j === 4 ? '#8e2320' : '#3c2f33', { goi: 0, max: cw - 26 }); G.restore(); goi(X, Y, cw, rh, ten, c); }); });
    else {
      const wl = Math.round((w - 42) * .5), xr = x + 26 + wl, wr = w - 42 - wl, rh = (h1 - 10) / D.length; rr(x + 16, y1, wl, h1, 12, '#ecdcb8', INK, 2); D.forEach(([t, p, c], i) => { const Y = y1 + 5 + i * rh; if (i) { G.fillStyle = 'rgba(42,24,32,.13)'; G.fillRect(x + 28, Y, wl - 24, 1.5); } dongThuong(x + 24, Y, wl - 16, rh, 92, t, p, c, 13.5); });
      rr(xr, y1, wr, h1, 12, '#dcebc4', INK, 2); ico(G, 'la', xr + 12, y1 + 8, 44); bh('{xu}' + LA_GIA, xr + 62, y1 + 31, 21, '#2d5b2f', { f: 'd' }); goi(xr + 8, y1 + 4, 130, 48, 'Thổi lá: ' + LA_GIA + ' xu/lần'); const s = 'Thổi lá lúc đi tìm (' + LA_GIA + ' xu/lần): lá bay tới đúng chỗ còn thú nấp, không tốn lần lật.', n = para(s, xr + 14, y1 + 56, wr - 28, 14, '#33472f', { lh: 19 }); goi(xr, y1 + 54, wr, n + 6, 'Thổi lá', 'Lá sáng ở đó chừng ' + Math.round((LA_MS - LA_BAY) / 1000) + ' giây. Một ván thổi mấy lần cũng được'); const q = y1 + 62 + n, r3 = (y1 + h1 - 6 - q) / 3; [['Đang có', '{xu}' + S.xu, 'Số xu hiện có: ' + S.xu], ['Úp đủ 3', '+' + Q.xu3 + ' xu', 'Úp đủ 3 thú một ván thì thêm ' + Q.xu3 + ' xu'], ['Mỗi lần', LA_GIA + ' xu', 'Mỗi lần thổi lá trừ thẳng ' + LA_GIA + ' xu']].forEach(([t, p, c], i) => { G.fillStyle = 'rgba(42,24,32,.13)'; G.fillRect(xr + 12, q + i * r3, wr - 24, 1.5); dongThuong(xr + 10, q + i * r3, wr - 20, r3, 92, t, p, c, 13.5); });
    }
    btn('ltx', x + w / 2 - 110, y + h - 60, 220, 50, 'Hiểu rồi', closeModal, { k: 'tich', nk: 'ltx', c: '#3d8b57', size: 17, f: 'd' });
  }));
}

class Tron {
  constructor(a) {
    TG.can('tron'); this.name = 'tron'; this.a = a; this.moi = S.bat.v < 3 || !!S.opt.ten; /* vài ván đầu còn câu nhắc bằng lời */ this.t = 0; this.pha = 'mo'; this.pt = 0; this.ba = tronBa(S, a, Math.random); this.he = 0; this.giu = false; this.lo = 0; this.luot = VE_LUOT; this.gio = GIO_TIM * 1000; this.la1 = 0; this.up = []; this.thoat = []; this.thay = {}; this.xong = null; this.bong = []; this.keu = 900; this.lac = CHO_TRON.map(() => 0);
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
  phatGa(x, y) { const s = GA[Math.random() * GA.length | 0]; float(x, y, s + '!', '#ffe58a', 21); sfx('khongco'); TG.keu('ga' + GA.indexOf(s), { tre: .14 }); }
  het() { if (this.dang) return; this.dang = 1; wait(1100).then(() => { this.dang = 0; if (scr === this && this.pha === 'tim') this.ketThuc(); }); }
  // thổi lá: lá bay tới những chỗ có con trốn
  thoi() { if (this.pha !== 'tim' || S.xu < LA_GIA || this.la1) return; S.xu -= LA_GIA; commit(); const ds = this.cho.map((c, i) => [c, i]).filter(([c]) => c.id && !c.mo); this.la1 = { t: 0, ds: ds.map(([, i]) => i) }; sfx('thoila'); }
  // ---- chạy đua ----
  duaBatDau(id, i) {
    if (!calm() && Tran3D.duoc() && Thu3D.hong <= 1 && Tran3D.TEP.ma && Tran3D.TEP['thu/' + id]) { Tran3D.tep('ma').catch(() => {}); Tran3D.tep('thu/' + id).catch(() => {}); }
    const n = tronBuoc(this.a), b = []; let p = Math.random() < .5 ? 0 : 1; for (let k = 0; k < n; k++) { b.push(p); p = Math.random() < .72 ? 1 - p : p; } if (b.every((v, k) => !k || v !== b[k - 1])) b[3] = 1 - b[3]; // lò cò: đôi lúc hai bước cùng một chân
    this.dua = { id, i, n, b, k: 0, vap: 0, tg: tronChay(S, id, this.a) * 1000, t: 0, cho: 900, mu: tungLa(this.a) ? .35 + Math.random() * .25 : 9, muT: 0 }; this.sang('dua');
  }
  buoc(p) {
    const d = this.dua; if (this.pha !== 'dua' || !d || d.cho > 0 || d.vap > 0 || d.xong) return;
    if (d.b[d.k] === p) { d.k++; d.nay = 1; tw(90, e => { d.nay = 1 - e; }); sfx('buoc' + p, { pan: p ? .45 : -.45, nhanh: 1 + .22 * d.k / d.n }); if (d.k >= d.n) this.ketDua(1); } else { d.vap = VAP_MS; d.vn = (d.vn || 0) + 1; sfx('vap', { pan: p ? .4 : -.4 }); if (!calm()) shk = 6; float(W * (p ? .78 : .22), H * .52, 'Vấp!', '#ffc0a8', 24); }
  }
  ketDua(thang) {
    const d = this.dua; if (d.xong) return; d.xong = 1; const id = d.id; this.cho[d.i].id = null; this.thay[id] = thang ? 1 : 2;
    if (thang) { this.up.push(id); d.st = 0; sfx('up', { uu: 1 }); if (!calm()) shk = 7; tw(240, k => { d.st = k; }, 'in'); const [gx, gy] = this.goc(); burst(gx + 60, gy - 60, 30, { c: [RED, GOLD, PAPER], v: 240, k: 'card', s: 9 }); say('Úp được ' + tenThu(id, 0)); } else { this.thoat.push(id); sfx('thoat'); TG.keu(id, { tre: .2, v: .7, nhanh: 1.12 }); say(tenThu(id, 0) + ' chạy thoát'); }
    if (thang) return this.sauUp(id);
    wait(1500).then(() => { if (scr !== this) return; this.dua = null; this.dich = null; const con = this.cho.some(c => c.id); if (!con || this.luot < 1 || this.gio <= 0) this.ketThuc(); else this.sang('tim'); });
  }
  async sauUp(id) {
    let daXong = 0;
    const xong = () => { if (daXong) return; daXong = 1; Thu3D.tha(this); if (scr !== this) return; this.dienBat = null; this.dua = null; this.dich = null; const con = this.cho.some(c => c.id); if (!con || this.luot < 1 || this.gio <= 0) this.ketThuc(); else this.sang('tim'); };
    const co3 = !calm() && Tran3D.duoc() && Thu3D.hong <= 1 && Tran3D.TEP.ma && Tran3D.TEP['thu/' + id];
    if (!co3) { TG.keu(id, { tre: .42, v: .8 }); await wait(1500); return xong(); }
    let resBo; const pBo = new Promise(r => { resBo = r; });
    const db = this.dienBat = { id, hien: 0, bo: 0, yaw: 65, dy: 42, sc: .75, a: 0, dong: () => { if (!db.bo) { db.bo = 1; resBo(); } } };
    const cho = p => Promise.race([p, pBo]), song = () => scr === this && this.dienBat === db, t0 = now;
    try {
      const tai = Promise.all([Tran3D.tep('ma'), Tran3D.tep('thu/' + id)]).then(() => 1, () => 0);
      let ok = await cho(Promise.race([tai, wait(900).then(() => 0)]));
      if (!song()) return; if (db.bo) return xong();
      if (ok) { Thu3D.goi(this, id, 0); while (!(Thu3D.S && Thu3D.S.chu === this && Thu3D.S.k === id && Thu3D.S.o)) { if (!song()) return; if (db.bo) return xong(); if (now - t0 >= 900 || (Thu3D.S && Thu3D.S.hong)) { ok = 0; break; } await cho(wait(25)); } }
      if (!song()) return; if (db.bo) return xong();
      const s = Thu3D.S, c = ok && s && s.chu === this && s.k === id && s.o && s.o.c;
      if (!c) { Thu3D.tha(this); this.dienBat = null; TG.keu(id, { v: .8 }); await wait(Math.max(400, 1500 - (now - t0))); return xong(); }
      if (now - t0 < 240) { await cho(wait(240 - (now - t0))); if (!song()) return; if (db.bo) return xong(); }
      db.hien = 1; c.nhay(.46, 400); burst(W / 2, H * .54, 22, { c: EC[SPECIES[id].el] || [GOLD, PAPER], v: 220, k: 'card', s: 8 });
      await cho(tw(480, k => { if (db.bo || !song()) return; db.a = Math.min(1, k * 2.2); db.yaw = 65 + (-Thu3D.NHIN - 65) * k; db.dy = 42 * (1 - k); db.sc = .75 + .25 * k; }, 'back'));
      if (!song()) return; if (db.bo) return xong();
      TG.keu(id, { uu: 1 }); await cho(c.nhun(.84, 100)); if (!song()) return; if (db.bo) return xong();
      await cho(c.dong({ goc: { s: [.93, 1.12, .93] }, dau: { r: [-12, 0, 0] }, tayT: { r: [0, 0, 22] }, tayP: { r: [0, 0, -22] }, duoi: { r: [14, 0, 0] } }, 220, 'back'));
      if (!song()) return; if (db.bo) return xong(); await cho(wait(380)); if (!song()) return; if (db.bo) return xong();
      await cho(c.ve(240, 'io')); if (!song()) return; if (db.bo) return xong(); await cho(wait(480));
      if (song()) xong();
    } finally { Thu3D.tha(this); if (this.dienBat === db && scr !== this) this.dienBat = null; }
  }
  veDienBat(dt) {
    const db = this.dienBat, id = db.id, E = EL[SPECIES[id].el], as = Math.min(H * .54, 230), Lm = Math.min(W, Math.ceil(as * 2)), x0 = Math.max(0, Math.round(W / 2 - Lm / 2)), cy = H * .52;
    nudge(120); G.fillStyle = `rgba(10,24,30,${.62 * db.a})`; G.fillRect(0, 40, W, H - 40);
    const rg = G.createRadialGradient(W / 2, cy, as * .08, W / 2, cy, as * .72); rg.addColorStop(0, E.l || E.c); rg.addColorStop(.55, E.c); rg.addColorStop(1, 'rgba(0,0,0,0)');
    G.save(); G.globalAlpha = .42 * db.a; G.fillStyle = rg; G.beginPath(); G.arc(W / 2, cy, as * .72, 0, 7); G.fill(); G.restore();
    if (!Thu3D.song(this, id, 0, dt, Lm, H, W / 2 - x0, cy + as * .05, as, x0, { yaw: db.yaw, dy: db.dy, sc: db.sc })) drawArt(G, id, 0, W / 2 - as / 2, cy - as / 2 + db.dy, as);
    const ten = tenThu(id, 0), wP = Math.min(W - 40, Math.max(180, tw_(ten, 22, 'd') + 56)), yP = Math.min(H - 68, cy + as * .46);
    G.save(); G.globalAlpha = db.a; rr(W / 2 - wP / 2, yP, wP, 38, 14, 'rgba(18,16,24,.88)', GOLD, 2.8); ico(G, SPECIES[id].el, W / 2 - wP / 2 + 9, yP + 7, 24); tx(ten, W / 2 + 12, yP + 19, 22, '#ffe9a3', { f: 'd', al: 'center', out: INK, max: wP - 50 });
    tx('Chạm để bỏ qua', W / 2, H - 16, chuMin(12), 'rgba(248,236,210,.82)', { al: 'center', f: 'b', out: INK, ow: 3 }); G.restore();
    zone('bskip', 0, 0, W, H, null, { snd: 0, cham: () => db.dong() });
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
    if (this.pha === 'oa') { const [x, y, z] = this.xy(this.dich.i), k = clamp(this.pt / 260, 0, 1), s = tenThu(this.dich.id, 0) + '!', w = tw_(s, 22, 'd') + 34, X = clamp(x, w / 2 + 8, W - w / 2 - 8), Y = Math.max(74, y - z * 1.45); G.save(); G.translate(X, Y); G.scale(EASE.back(k), EASE.back(k)); rr(-w / 2, -21, w, 42, 14, RED, INK, 3); tx(s, 0, 0, 22, '#fff', { f: 'd', al: 'center' }); G.restore(); }
    G.restore(); if (this.pha === 'mo' || this.pha === 'dem') this.veLa(); if (this.pha === 'dua') this.veDua(); this.veTren(); if (this.pha === 'xong') this.veXong(); if (this.dienBat) { if (this.dienBat.hien) this.veDienBat(dt); else zone('bskip', 0, 0, W, H, null, { snd: 0, cham: () => this.dienBat.dong() }); }
  }
  tinh(dt) {
    if (this.dienBat) { nudge(200); return; }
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
    if (this.pha === 'mo') { G.globalAlpha = 1 - k; const z = 84, y = H * .4; G.beginPath(); G.arc(W / 2, y, z * .72, 0, 7); G.fillStyle = PAPER; G.fill(); G.lineWidth = 4; G.strokeStyle = INK; G.stroke(); ico(G, 'matnham', W / 2 - z / 2, y - z / 2, z); if (this.moi) { tx('Úp mặt vào gốc đa', W / 2, y + z * .72 + 30, 28, PAPER, { f: 'd', al: 'center', out: INK }); tx('Đè tay để hé lá nhìn trộm', W / 2, y + z * .72 + 60, 16, '#dff0e4', { al: 'center', out: INK, ow: 4 }); } G.globalAlpha = 1; return; }
    zone('he', 0, 44, W, H - 44, () => {}, { snd: 0 }); const n = Math.min(9, Math.floor(this.pt / 720)), pz = 1 + .25 * (1 - EASE.out(clamp((this.pt % 720) / 300, 0, 1))); G.save(); G.translate(W / 2, H - 46); G.scale(pz, pz); tx(DEM_SO[n] + '...', 0, 0, 27, '#ffe9a3', { f: 'd', al: 'center', out: INK }); G.restore();
    // mắt con canh và bàn tay nằm chung một dải tối sát thanh trên, không đè lên chỗ trốn nào. Xanh: đè tay được, vàng: sắp mở mắt, đỏ: buông ngay
    const mo = this.mo, sap = this.sapMo, s = !this.moi ? '' : this.lo ? 'Ngồi đếm nốt' : mo ? 'Con canh đang nhìn, buông tay!' : sap ? 'Con canh sắp mở mắt' : 'Con canh nhắm mắt, đè tay hé lá được', w = 104 + (s ? tw_(s, 14.5) + 10 : 0), x = W / 2 - w / 2, cam = mo || this.lo; rr(x, 43, w, 40, 15, cam ? '#8e2320' : sap ? '#9a6a12' : '#1f5a43', cam ? '#ffd0c4' : sap ? GOLD : INK, 3); G.fillStyle = '#f3e6c6'; G.beginPath(); G.arc(x + 27, 63, 16, 0, 7); G.fill(); ico(G, mo ? 'mat' : 'matnham', x + 13, 49, 28); G.save(); if (sap && !mo) G.globalAlpha = .55; ico(G, 'i_tay', x + 58, 47, 31); G.restore(); if (cam) { G.lineCap = 'round'; for (const [c, l] of [[INK, 9], ['#ff8a70', 5]]) { G.beginPath(); G.moveTo(x + 60, 76); G.lineTo(x + 90, 50); G.lineWidth = l; G.strokeStyle = c; G.stroke(); } } if (s) tx(s, x + 100, 63, 14.5, cam ? '#ffe1d8' : '#eaf6ee');
  }
  // thanh trên cùng của ván
  veTren() {
    G.fillStyle = 'rgba(12,30,38,.84)'; G.fillRect(0, 0, W, 40); ibtn('tq', 8, 4, 30, 'la-chay', () => { if (this.pha === 'xong') return go(new BatScr(this.a)); ask('Bỏ ván này?', 'Thú nào đã úp được trong ván cũng không về theo.', 'Bỏ ván', () => { if (this.dienBat) this.dienBat.dong(); Thu3D.tha(this); go(new BatScr(this.a)); }); });
    let x = 50; const mx = Math.min(130, (W - 286) / 3 - 47); this.ba.forEach((id, i) => { const r = this.thay[id], z = 30; rr(x, 5, z, z, 9, r === 1 ? '#ffe9a3' : EL[SPECIES[id].el].l, r === 1 ? '#57a84c' : r ? '#d8573f' : INK, 3); G.save(); G.beginPath(); G.roundRect(x + 1.5, 6.5, z - 3, z - 3, 7); G.clip(); drawArt(G, id, 0, x + 1, 6, z - 2); G.restore(); if (r) { hinh(['i_tich', 'i_thoat', 'i_chua'][r - 1], x + z + 4, 8, 24, ['Úp được', 'Chạy thoát', 'Chưa thấy'][r - 1]); x += z + 42; } else { const t = '“' + TIENG[id] + '”'; tx(t, x + z + 5, 20, 13, '#fff', { max: mx }); x += z + 5 + Math.min(mx, tw_(t, 13)) + 12; } goi(x - 60, 0, 60, 40, tenThu(id, 0), 'Kêu “' + TIENG[id] + '”'); zone('tb' + i, x - 60, 0, 60, 40, null); });
    if (this.pha === 'tim' || this.pha === 'oa' || this.pha === 'dua') {
      const w = 92; let X = W - 8 - w; rr(X, 5, w, 30, 10, 'rgba(255,255,255,.12)'); const p = this.gio / (GIO_TIM * 1000); bar(X + 40, 14, w - 46, 12, p, p > .3 ? '#57a84c' : '#dc4530'); tx(Math.ceil(this.gio / 1000) + 's', X + 8, 20, 14, '#fff'); X -= 8; for (let i = 0; i < VE_LUOT; i++) { G.save(); if (i >= this.luot) G.globalAlpha = .22; ico(G, 'i_lat', X - 27 * (VE_LUOT - i), 7.5, 25); G.restore(); } goi(X - 27 * VE_LUOT - 4, 0, 27 * VE_LUOT + 6, 40, 'Còn ' + this.luot + ' lần lật'); goi(X + 6, 0, w, 40, 'Còn ' + Math.ceil(this.gio / 1000) + ' giây');
      if (this.pha === 'tim') { btn('thoi', W - 154, H - 56, 144, 48, 'Thổi lá', () => this.thoi(), { k: 'la', so: '{xu}' + LA_GIA, size: 15, cau: 'Lá bay tới chỗ thú đang trốn, trừ ' + LA_GIA + ' xu', c: '#3d8b57', dis: S.xu < LA_GIA || !!this.la1, why: S.xu < LA_GIA ? 'Cần ' + LA_GIA + ' xu để thổi lá (đang có ' + S.xu + ' xu)' : 'Lá đang bay' }); if (this.moi && this.pt < 5000 && this.luot === VE_LUOT) { const s = 'Nghe tiếng kêu ở đâu thì chạm vào đó', w2 = tw_(s, 14) + 28; rr(W / 2 - w2 / 2 - 40, H - 42, w2, 30, 12, INK, GOLD, 2.5); tx(s, W / 2 - 40, H - 27, 14, PAPER, { al: 'center' }); } }
    }
  }
  veDua() {
    const d = this.dua; if (!d) return; G.fillStyle = 'rgba(10,24,30,.6)'; G.fillRect(0, 40, W, H - 40); const [x0, x1] = [70, W - 70], y1 = 78, y2 = y1 + clamp(H * .13, 40, 62), pm = d.k / d.n, pt = clamp(d.t / d.tg, 0, 1);
    // hai làn chạy về gốc đa bên trái
    { const a = y1 - 16, b = y2 + 16; G.beginPath(); G.moveTo(x0 + 6, a); G.lineTo(x1 + 14, a - 8); G.quadraticCurveTo(x1 + 34, (a + b) / 2, x1 + 22, b + 8); G.lineTo(x0 - 6, b); G.closePath(); G.fillStyle = '#cfa56c'; G.fill(); G.lineWidth = 3; G.strokeStyle = INK; G.stroke(); G.strokeStyle = 'rgba(255,250,232,.75)'; G.lineWidth = 3; G.setLineDash([12, 14]); G.beginPath(); G.moveTo(x0 + 20, (a + b) / 2); G.lineTo(x1 + 12, (a + b) / 2); G.stroke(); G.setLineDash([]); G.strokeStyle = 'rgba(255,250,232,.9)'; G.beginPath(); G.moveTo(x1 + 4, a - 3); G.lineTo(x1 + 8, b + 4); G.stroke(); G.fillStyle = 'rgba(122,74,42,.35)'; for (let i = 0; i < 26; i++) { const X = x0 + 24 + ((i * 97) % 100) / 100 * (x1 - x0 - 20), Y = a + 6 + ((i * 53) % 100) / 100 * (b - a - 10); G.beginPath(); G.ellipse(X, Y, 3.5, 1.6, 0, 0, 7); G.fill(); } } ico(G, 'goc', 8, y1 - 40, y2 - y1 + 72);
    const xm = x1 - (x1 - x0 - 24) * pm, xt = x1 - (x1 - x0 - 24) * pt, z = clamp(H * .16, 50, 78), nay = Math.abs(Math.sin(d.t * .018)) * 7; drawArt(G, d.id, 0, xt - z / 2, y1 - z * .8 - (d.cho > 0 || d.xong ? 0 : nay), z, { flip: !!FLIP_P[d.id] }); G.save(); G.translate(xm, y2 - 4 - (d.nay || 0) * 9); if (d.vap > 0) G.rotate(-.9); ico(G, 'guoc', -z * .4, -z * .52, z * .8, '#c98a45'); G.restore(); if (this.moi) tx('Bạn', xm, y2 + 24, 13, '#fff', { al: 'center', out: INK, ow: 3 });
    // dấu guốc sắp tới: hai cột giữa hai nút
    const by = y2 + 40, cn = H - by - 10, bw = Math.min(W * .27, 270), cx = W / 2, cw = W - bw * 2 - 60, lw = (cw - 28) / 6;
    const muiBen = (x, y, z, p, c) => { G.beginPath(); const k = p ? 1 : -1; G.moveTo(x - k * z * .3, y - z * .5); G.lineTo(x + k * z * .3, y); G.lineTo(x - k * z * .3, y + z * .5); G.lineCap = G.lineJoin = 'round'; G.lineWidth = z * .5; G.strokeStyle = INK; G.stroke(); G.lineWidth = z * .27; G.strokeStyle = c; G.stroke(); };
    [0, 1].forEach(p => { const x = p ? W - bw - 10 : 10, on = d.b[d.k] === p && !d.xong && d.cho <= 0 && !(d.muT > 0), dn = isP('bc' + p); rr(x, by + 5, bw, cn, 20, p ? '#174a73' : '#8c2415', INK, 3); rr(x, by + (dn ? 4 : 0), bw, cn, 20, p ? '#2f7fb8' : '#dd4a2a', on ? GOLD : INK, on ? 6 : 3); G.save(); G.translate(x + bw / 2 + (p ? -1 : 1) * bw * .07, by + cn / 2 + (dn ? 4 : 0)); if (p) G.scale(-1, 1); const k = Math.min(cn * .78, bw * .6, 170); ico(G, 'guoc', -k / 2, -k / 2, k, p ? '#bfe3f7' : '#ffd9a0'); G.restore(); muiBen(p ? x + bw - 27 : x + 27, by + cn / 2 + (dn ? 4 : 0), 30, p, '#fff'); zone('bc' + p, x - 8, by - 6, bw + 16, cn + 14, null, { cham: () => this.buoc(p) }); });
    rr(cx - cw / 2, by, cw, cn, 16, 'rgba(248,236,210,.95)', INK, 3); const hh = cn / 2; G.fillStyle = 'rgba(42,24,32,.18)'; G.fillRect(cx - cw / 2 + 6, by + hh - 1, cw - 12, 2); muiBen(cx - cw / 2 + 15, by + hh * .5, 15, 0, '#dd4a2a'); muiBen(cx - cw / 2 + 15, by + hh * 1.5, 15, 1, '#2f7fb8');
    for (let j = 0; j < 6 && d.k + j < d.n; j++) { const p = d.b[d.k + j], z2 = Math.min(lw * .92, hh * .82) * (j ? .84 : 1), X = cx - cw / 2 + 26 + lw * (j + .52), Y = by + (p ? hh * 1.5 : hh * .5); if (!j) rr(X - z2 * .58, Y - z2 * .56, z2 * 1.16, z2 * 1.12, 12, p ? '#bfe3f7' : '#ffd0c0', GOLD, 4); G.globalAlpha = j ? .92 - j * .11 : 1; if (d.muT > 0 && j) { ico(G, 'co', X - z2 / 2, by + hh - z2 / 2, z2); } else { G.save(); G.translate(X, Y); if (p) G.scale(-1, 1); ico(G, 'guoc', -z2 / 2, -z2 / 2, z2, p ? '#2f7fb8' : '#dd4a2a'); G.restore(); } G.globalAlpha = 1; }
    // vòng vàng khép lại thì chạy
    if (d.cho > 0) { const y = y1 + (y2 - y1) / 2; if (d.cho > 450) { const k = (d.cho - 450) / 450; G.beginPath(); G.arc(cx, y, 27, 0, 7); G.fillStyle = PAPER; G.fill(); G.lineWidth = 4; G.strokeStyle = INK; G.stroke(); G.lineCap = 'round'; G.beginPath(); G.arc(cx, y, 34, -1.57, -1.57 + 6.283 * k); G.lineWidth = 11; G.strokeStyle = INK; G.stroke(); G.lineWidth = 6; G.strokeStyle = GOLD; G.stroke(); ico(G, 'guoc', cx - 20, y - 22, 40, '#c98a45'); } else tx('Chạy!', cx, y, 38, '#ffe58a', { f: 'd', al: 'center', out: INK }); }
    if (d.xong) { if (this.thay[d.id] === 1) { G.save(); G.translate(cx, H * .5); const s = 2 - (d.st || 0); G.scale(s, s); seal(0, 0, Math.min(150, H * .4), 'ÚP ĐƯỢC'); G.restore(); } else { const s = '{buoc}−' + (d.n - d.k) + (d.vn ? '  {vap}×' + d.vn : ''), w = Math.max(178, bhW(s, 20) + 40), y = H * .5 - 64; rr(cx - w / 2 + 2, y + 5, w, 128, 18, 'rgba(12,20,24,.45)'); rr(cx - w / 2, y, w, 128, 18, PAPER, INK, 3); mat(d.id, 0, cx - 68, y + 13, 62); ico(G, 'i_thoat', cx + 6, y + 13, 62); bh(s, cx, y + 101, 20, RED, { al: 'center', cau: 'Nó về gốc trước. Còn thiếu ' + (d.n - d.k) + ' bước' + (d.vn ? ', vấp ' + d.vn + ' lần' : '') }); } }
  }
  veXong() {
    const o = this.xong, w = Math.min(620, W - 40), h = Math.min(300, H - 54), x = (W - w) / 2, y = 44 + (H - 44 - h) / 2, k = EASE.back(clamp(this.pt / 260, 0, 1)); G.fillStyle = 'rgba(10,24,30,.55)'; G.fillRect(0, 40, W, H - 40); G.save(); G.translate(W / 2, y + h / 2); G.scale(.8 + .2 * k, .8 + .2 * k); G.translate(-W / 2, -y - h / 2); panel(x, y, w, h, { r: 18 });
    const n = this.up.length, q = (o.qua || []).length; ico(G, n ? 'i_tich' : 'i_thoat', x + 18, y + 10, 32); tx(n + '/3', x + 57, y + 26, 25, n ? RED : CHU_MO, { f: 'd' }); goi(x + 14, y + 6, 96, 40, n === 3 ? 'Úp đủ cả ba' : n ? 'Úp được ' + n + ' con' : 'Ván này chúng nó thắng'); bh([o.xu && '{xu}+' + o.xu, o.ho && '{ho}+' + o.ho, q && '{tui}+' + q].filter(Boolean).join('  '), x + w - 20, y + 26, 18, '#2d6b4f', { al: 'right' });
    const cw = (w - 60) / 3, hc = h - 122, a = Math.min(cw - 16, hc - 44); this.ba.forEach((id, i) => {
      const X = x + 20 + i * (cw + 10), r = this.thay[id], moi = o.got.includes(id), su = suuCua(id), v = so(tronChay(S, id, this.a)), t = r === 1 ? moi ? '{cap}' + tronLv(S, this.a) + ' ' + su.bh : '{ho}+1' : r === 2 ? '{buoc}' + v + 's' : '{keu}' + TIENG[id]; rr(X, y + 50, cw, hc, 12, r === 1 ? '#fff6dd' : '#ddd3c0', r === 1 ? GOLD : INK, r === 1 ? 4 : 2); drawArt(G, id, 0, X + cw / 2 - a / 2, y + 52, a); tx(tenThu(id, 0), X + cw / 2, y + 50 + hc - 33, 15, INK, { al: 'center', max: cw - 10 }); bh(t, X + cw / 2, y + 50 + hc - 13, 14.5, r === 1 ? '#2d6b4f' : '#54433f', { al: 'center', goi: 0, max: cw - 12 }); ico(G, r === 1 ? moi ? 'i_moi' : 'i_tich' : r === 2 ? 'i_thoat' : 'i_chua', X + cw - 27, y + 43, 32);
      goi(X, y + 50, cw, hc, tenThu(id, 0), r === 1 ? moi ? 'Thú mới, về đội ở cấp ' + tronLv(S, this.a) + '. Sưu tập cả đàn vừa cộng thêm: ' + su.ten : 'Đã có, đổi 1 hổ phách' : r === 2 ? 'Chạy thoát. Lần sau sẽ chậm hơn, về gốc trong ' + v + ' giây' : 'Chưa thấy, kêu “' + TIENG[id] + '”'); zone('xg' + i, X, y + 50, cw, hc, () => go(new Detail(id)));
    });
    const b1 = (w - 50) * .36; btn('xv', x + 20, y + h - 62, b1, 50, 'Về chỗ chọn', () => go(new BatScr(this.a)), { k: 'tron', nk: 'xv', c: '#2b6a78', size: 15 }); btn('xt', x + 30 + b1, y + h - 62, w - 50 - b1, 50, 'Chơi ván nữa', () => go(new Tron(this.a)), { k: 'lai', nk: 'xt', size: 17, f: 'd' }); G.restore();
  }
}
