/* ===== Cầu nối giữa luật và màn đánh =====
   Luật trận (engine.js, class Battle) không biết gì về màn hình. Màn đánh chỉ làm hai việc: diễn các sự kiện b.take() trả về, và hỏi người chơi chọn gì.
   NOI: dựng trận, ghi sổ, chia thưởng, nạp và canh màn 3D. LOI: chữ và phép tính mà màn đánh nào cũng cần. Cả hai không vẽ gì và không biết class Fight vẽ ra sao,
   nên bản 2D (class Fight) và bản 3D dùng chung, không bản nào tự tính. Cách gắn bản 3D: xem GHEP3D.md */
const TOC_CAU = 'Tốc cao thì lượt tới nhanh tỉ lệ thuận (Tốc gấp đôi thì số lượt gấp đôi).';
// tốc độ diễn: Chậm (0.35× để soi rõ từng động tác), Vừa (1×), Nhanh (1.9×)
const TOC_DO = [[.35, 'Chậm', 'f_cham'], [1, 'Vừa', 'vua'], [1.9, 'Nhanh', 'nhanh']], tocNay = () => TOC_DO.find(t => t[0] === S.opt.spd) || (S.opt.spd > 0 && S.opt.spd < 1 ? TOC_DO[0] : TOC_DO[1]), tocKe = () => { S.opt.spd = TOC_DO[(TOC_DO.indexOf(tocNay()) + 1) % 3][0]; commit(); };
const NOI = {
  // dựng một trận. at: số ải, { canh }, { dem }, { do }. Trả về phiếu trận T, mọi thứ màn đánh cần đều ở trong đó
  tao(at) {
    const tr = tranOf(S, at), foes = tr.foes(Math.random), ht = hoTro(S, at), l = tr.luat, d = tr.kieu === 'do', dots = [...doiTruoc(S, at, foes), foes], b = new Battle([teamFor(S, at), dots[0]], Math.random, l, ht);
    // ten, mo, moMs: câu mở trận và để nó bao lâu; dong: đã có kết quả; quaDung: quà đã lấy ra dùng
    return { at, tr, kieu: tr.kieu, st: tr.st, ten: tr.st.ten + (tr.kieu === 'dem' ? ' ban đêm' : ''), mo: l ? `{${luatH(l)}}${l.ten}: ${lc(l.mo)}` : d ? 'Lượt nhanh ×2 · Thắng để rủ về đội' : tr.st.boss ? 'Hạ gục Trùm để qua ải' : 'Hạ gục cả 3 địch', moMs: l || d ? 1500 : 900,
      sc: scOf(at), luat: l, noise: tr.noise, foes, ht, b, dong: 0, quaDung: [], dot: 1, tongDot: dots.length, dots };
  },
  // người chơi vừa vào trận / đánh xong / bỏ trận. Gọi mấy lần cũng chỉ tính một lần
  vao(T) { if (T.vaoRoi) return; T.vaoRoi = 1; if (T.pvp) return; S.nk.vao++; commit(); },
  xong(T) {
    if (T.dong) return; if (!T.b.over) return vuong(new Error('bao xong ma tran chua xong'), T.at);
    NOI.chia(T);
  },
  // hạ hết địch của một đợt: dựng đợt kế với đội mình giữ nguyên máu, nộ, quà (hồi thêm 20% máu)
  sangDot(T) {
    const oldAllies = T.b.units.filter(u => !u.side);
    const oldHp = new Map(oldAllies.map(u => [u.id, u.hp]));
    const ht = Object.assign({}, T.ht, { qua: T.b.qua.slice(), mang: { doi: oldAllies, bauN: T.b.bau ? T.b.bau.n : 0, tk: Object.assign({}, T.b.tk, { vong: 0 }), an_: T.b.an_ } });
    const b = new Battle([teamFor(S, T.at), T.dots[T.dot]], Math.random, T.luat, ht);
    const gains = new Map();
    for (const u of b.units) if (!u.side) {
      const h0 = oldHp.get(u.id) || 0;
      if (h0 > 0 && u.hp > h0) gains.set(u.id, u.hp - h0);
    }
    Object.assign(T, { ht, b, dot: T.dot + 1, dong: 0, vaoRoi: 1 });
    return { b, gains };
  },
  chia(T) { if (T.dong) return; T.dong = 1; if (T.pvp) { TS = 1; if (typeof pvpKetThuc === 'function') return pvpKetThuc(T); return go(new MapScr()); } const win = T.b.over === 1; if (win && T.dot < T.tongDot) { const { b } = NOI.sangDot(T); return go(tranMoi(Object.assign({}, T, { b, quaDung: T.quaDung.slice() }))); } TS = 1; const out = settle(S, T.at, win, T.foes, Math.random, T.b.tk); commit(); go(new Result(T.at, out, T.b)); },
  bo(T) { if (T.dong) return; T.dong = 1; TS = 1; if (T.pvp) { if (typeof pvpBoTran === 'function') return pvpBoTran(T); return go(new MapScr()); } S.nk.roi++; commit(); go(veScr(T.at)); },
  // ---- việc trong trận có đụng tới bản lưu ----
  // người chơi dùng kỹ năng ô i lên v; máy tự chọn rồi đánh (cho địch, và cho đội mình lúc tự đánh)
  danh(T, i, v) { if (!T.pvp) S.tut.kn = 1; T.b.play(i, v); },
  // chỉ bên địch từ ải 4, ải đêm, Cây Đa và thú câu đố mới dùng bot; tự đánh của mình, 3 ải đầu và đấu mạng giữ nguyên think()
  dungBot(T) { return !!(T && !T.pvp && typeof botNghiDan === 'function' && T.b && T.b.cur && T.b.cur.side === 1 && (T.kieu !== 'ngay' || (T.tr && T.tr.i >= 3))); },
  nghiBot(T) { return botNghiDan(T.b, { khung: 3.5, tong: 240, nghi: () => new Promise(r => setTimeout(r, 12)) }); },
  may(T, m) { const b = T.b; if (!m) m = b.think(b.cur.side ? T.noise : 0); b.play(m.i, m.v); return m; },
  // lấy món quà ở ô i ra dùng cho v: trừ kho, con được cho ăn thì thân hơn. Chưa hết lượt. Trả về false nếu chưa dùng được
  an(T, i, v) { const side = T.pvp ? T.pvp.mySide : 0, k = (T.b.qua2 ? T.b.qua2[side] : T.b.qua)[i]; if (!T.b.an(i, v, side)) return false; if (T.pvp) return true; T.quaDung.push(k); S.qua[k] = Math.max(0, (S.qua[k] || 0) - 1); if (v && !v.side) addThan(S, v.id, THAN_DUOC.qua); commit(); return true; },
  // lúc tự đánh có nên dùng quà không, nên thì dùng luôn: bật tắt ở Hành trang
  tuAn(T) { const b = T.b, side = T.pvp ? T.pvp.mySide : 0, q = S.opt.tq !== 0 && !b.over && b.cur && b.cur.side === side && b.thinkQua(side); if (!q) return false; NOI.an(T, q[0], q[1]); return true; },
  // trận hỏng, không có kết quả: trả lại quà đã dùng
  tra(T) { if (T.pvp || !T.quaDung.length) return; for (const k of T.quaDung) themQua(S, k); T.quaDung = []; commit(); },
  // hai nút trên thanh: đánh nhanh, tự đánh. Nhớ vào bản lưu nên trận sau vẫn vậy
  tocDo() { tocKe(); TS = tocNay()[0]; },
  tuDanh(on) { S.opt.auto = on ? 1 : 0; commit(); },
  hoiBo(T, f) { if (T.pvp) return ask('Rời trận Đấu Online?', 'Nếu rời trận bây giờ, đối thủ sẽ được xử thắng.', 'Rời trận', f); ask('Bỏ trận này?', T.b.an_ ? 'Không có thưởng, mấy món quà đã dùng cũng không lấy lại được.' : 'Không mất gì, chỉ là không có thưởng.', 'Bỏ trận', f); },

  // chọn màn đánh: 3D nếu máy chạy nổi và không bị tắt trong Cài đặt, còn lại là bản 2D. Màn 3D (nap.js, Fight3) là chính Fight này đổi phần nhìn, nên NOI không cần biết đang là bản nào
  man: at => tranMoi(NOI.tao(at)),
  // màn đang mở có phải một trận chưa xong không
  dang: s => !!(s && s.tran && !s.dead),
};

/* ===== Chữ và phép tính chung cho mọi màn đánh ===== b: trận, u, v: con thú, k: khoá kỹ năng hoặc quà, i: số ô. Tên thú trong câu có dạng [0Tên] phe mình, [1Tên] phe địch: vẽ bằng gay() và veGay() */
const LOI = {
  // nhãn đợt đang đánh trên tổng số đợt
  dot: T => 'Đợt ' + T.dot + '/' + T.tongDot,
  duNo: { s: '{no}{tich}', c: '#ffe58a', z: 17, nho: 1, life: 800 },
  // chữ nổi lên cho một sự kiện, null nếu sự kiện đó không có chữ. s: chữ (có thể lẫn hình, xem bt.js), c: màu, z: cỡ, sub và sc: dòng nhỏ ở dưới và màu của nó, nho: chữ nhỏ đi kèm, life: hiện bao lâu, mo: có thì là băng chữ giữa màn
  kien(e, b) {
    const t = e.t, tru = () => e.real || !e.sh ? '−' + (e.real || e.d) : '{khien}';
    if (t === 'hit') {
      if (e.mul === 0) return { s: 'Vô hiệu!', c: '#d7dde0', z: 22, sub: '{vohieu}×0', sc: '#ffd0c4' };
      return { s: tru(), c: e.crit ? '#ffd84a' : e.mul > 1 ? '#ff9a6b' : e.mul < 1 ? '#d7dde0' : '#fff', z: clamp(20 + e.d / e.v.max * 40, 21, 36) + (e.crit ? 5 : 0), sub: LOI.dau(e.crit, e.mul), sc: e.crit ? '#ffe9a3' : e.mul > 1 ? '#ffd0b5' : '#e6ebec' };
    }
    if (t === 'miss') return { s: 'Né!', c: '#e9fbf5', z: 24 };
    if (t === 'dmg') return { s: tru(), c: '#ffd0b5', z: 20 };
    if (t === 'burn') return e.doc ? { s: '−' + e.d, c: '#d088f2', z: 21, sub: '{f_doc}', sc: '#e5baff' } : { s: '−' + e.d, c: '#ffb36b', z: 21, sub: '{f_bong}', sc: '#ffcf9a' };
    if (t === 'heal') return e.h > 0 ? { s: '+' + e.h, c: '#b7f08c', z: 23 } : null;
    if (t === 'shield') return { s: '{khien}+' + e.s, c: '#bfe9f7', z: 19 };
    if (t === 'pha') return { s: '{pha}', c: '#bfe9f7', z: 25 };
    if (t === 'fx') return e.off ? null : { s: LOIH.fx(e.id), c: FX[e.id].xau ? '#ffc0a8' : '#d9f7b8', z: 17, nho: 1, life: 850 };
    if (t === 'clean') return { s: '{sach}', c: '#d9f7b8', z: 20, nho: 1, life: 850 };
    if (t === 'delay') return { s: '{cuoi}', c: '#c9ece0', z: 20, nho: 1, life: 950 };
    if (t === 'keo') return { s: '{dau}', c: '#c9ece0', z: 20, nho: 1, life: 950 };
    if (t === 'skip') return { s: `{f_${e.id}}{luot}−1`, c: '#ffe58a', z: 22 };
    if (t === 'net') return { s: '{net}' + NET[e.u.nt].ten, c: '#ffe58a', z: 14, nho: 1, life: 1000 };
    if (t === 'no') return e.no >= b.canNo(e.u) && e.no - e.d < b.canNo(e.u) ? LOI.duNo : null;
    if (t === 'day') return { s: '{song}', c: '#ffe58a', z: 26 };
    if (t === 'round') return e.hot ? { s: 'Nắng gắt!', mo: '{sat}+20%', life: 900 } : null;
    if (t === 'gia_mau') return { s: '−' + e.d, c: '#ff8a8a', z: 19, sub: '{mau}', sc: '#ffc0c0' };
    if (t === 'suat') return e.nap ? { s: '+1 suất', c: '#b7f08c', z: 15, nho: 1, life: 800 } : null;
    if (t === 'dau') return e.d > 0 ? { s: '{sao}+' + e.d, c: '#ffe58a', z: 17, nho: 1, life: 800 } : e.d < 0 ? { s: '{sao}Xả ' + (-e.d), c: '#ffd080', z: 18, nho: 1, life: 850 } : null;
    if (t === 'dang') return { s: '{doi}Dáng ' + e.dang, c: '#c9ece0', z: 18, nho: 1, life: 900 };
    if (t === 'bay') return e.no ? { s: 'Bẫy nổ!', c: '#ffd84a', z: 22, life: 950 } : e.on ? { s: 'Gài bẫy', c: '#e8c4ff', z: 18, nho: 1, life: 900 } : e.het ? { s: 'Hết bẫy', c: '#d7dde0', z: 16, nho: 1, life: 800 } : null;
    if (t === 'rut') return { s: '{luot}−1', c: '#bfe9f7', z: 17, nho: 1, life: 800 };
    if (t === 'nghi') return { s: 'Nghỉ', c: '#dfeeee', z: 20, sub: '{no}+' + NO_DUNG, sc: '#ffe58a', life: 850 };
    return null;
  },
  // dấu dưới con số sát thương: chí mạng, khắc hệ (×1,25 / ×2), bị kháng (×0,8 / ×0,5), vô hiệu (×0)
  dau: (chi, mul) => (chi ? '{chi}' : '') + (mul === 0 ? '{vohieu}×0' : mul >= 2 ? '{len}×2' : mul > 1 ? '{len}' : mul <= 0.5 ? '{xuong}×0,5' : mul < 1 ? '{xuong}' : ''),
  // dòng tin: hành động gần nhất và kết quả của nó. null: chưa có gì mới
  tin(b) { const L = b.log; let i = L.length - 1; while (i > 0 && L[i].t !== 'kn' && L[i].t !== 'luot') i--; const e = L[i]; if (!e || e.t !== 'kn' && e.t !== 'luot') return null; const kq = new Map(); for (let j = i + 1; j < L.length && L[j].c; j++) if (L[j].t === 'hit') { const k = b.goi(L[j].v), c = kq.get(k) || { r: 0, d: 0 }; c.r += L[j].real; c.d += L[j].d; kq.set(k, c); } return e.s + (kq.size ? ' ' + [...kq].map(([k, c]) => c.r ? `${k} mất ${c.r} máu` : c.d ? `${k} đỡ hết bằng khiên` : `${k} vô hiệu`).join(', ') + '.' : ''); },
  tuiRong: T => T.ht.qua.some(Boolean) ? 'Túi quà hết rồi' : 'Trận này không mang quà',
  // câu đọc cho người khiếm thị lúc chọn hay mở một kỹ năng: tên, mấy nhãn nhỏ, rồi đúng đoạn văn đang hiện trên màn. i: ô thứ mấy, el: hệ của con đó (có u thì khỏi đưa)
  doc: (k, u, i, el) => KN[k].ten + '. ' + nhanKN(k, el || u && u.el, i, u && u.nt, u && u.dang).join(', ') + '. ' + vanKN(k, u),
  // kỹ năng hay món quà này phải chỉ vào một con không
  mot: (k, dang) => { const d = (typeof knEff === 'function' && KN[k] && dang === 2) ? knEff(k, 2) : (KN[k] || QUA[k]), t = d && d.to; return t === 'e' || t === 'a' || t === 'g'; },
  // kỹ năng này gặp địch đang đứng thì sao: 1 có con bị khắc, -2 toàn bộ địch vô hiệu, -1 không con nào bị khắc mà có con kháng/vô hiệu, 0 bình thường
  khac(b, u, k) { const d = typeof knEff === 'function' ? knEff(k, u.dang) : KN[k]; if (!d.suc || !heKN(d, u)) return 0; const l = b.targets(u, k).map(v => elMul(heKN(d, u), v.el, v.el2)); if (l.length && l.every(m => m === 0)) return -2; return l.some(m => m > 1) ? 1 : l.some(m => m < 1) ? -1 : 0; },
  // ước lượng con đang đi dùng k lên v: n sát thương, kill hạ được, m hệ số khắc hệ, ne địch đang Né, nhat tính cho mỗi nhát, s dòng hình, c màu viền
  uoc(b, v, k) { const u = b.cur, d = b.effD ? b.effD(u, k, v) : KN[k], m = elMul(heKN(d, u), v.el, v.el2), n = m === 0 ? 0 : Math.round(b.calc(u, v, k)) * (d.lan || 1), o = { n, m, kill: m > 0 && d.to[0] !== 'r' && d.to !== '2' && n >= v.hp + v.shield, ne: m > 0 && !!v.fx.ne, nhat: d.to[0] === 'r' }; o.s = LOIH.uoc(o); o.c = m === 0 ? '#d8573f' : o.ne ? '#8fa0a6' : o.kill ? GOLD : m > 1 ? '#ff9a6b' : '#8fa0a6'; return o; },
  // chạm v không được thì nói vì sao; chuỗi rỗng là không có gì để nói
  phi(k, v) { const d = QUA[k]; return d.to === 'a' && (d.hoi && v.hp >= v.max || d.no && v.no >= 100) ? v.ten + (d.hoi ? ' đang đầy máu' : ' đang đầy nộ') : ''; },
  chan(k, v, dang) { const d = (typeof knEff === 'function' && KN[k] && dang === 2) ? knEff(k, 2) : KN[k]; return v.side && LOI.mot(k, dang) && v.hp > 0 && d && (d.suc || d.to === 'e') ? 'Có kẻ địch đang Chắn đòn, phải đánh mục tiêu đó trước' : ''; },
};
