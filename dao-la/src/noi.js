/* ===== Cầu nối giữa luật và màn đánh =====
   Luật trận (engine.js, class Battle) không biết gì về màn hình. Màn đánh chỉ làm hai việc: diễn các sự kiện b.take() trả về, và hỏi người chơi chọn gì.
   NOI: dựng trận, ghi sổ, chia thưởng, nạp và canh màn 3D. LOI: chữ và phép tính mà màn đánh nào cũng cần. Cả hai không vẽ gì và không biết class Fight vẽ ra sao,
   nên bản 2D (class Fight) và bản 3D dùng chung, không bản nào tự tính. Cách gắn bản 3D: xem GHEP3D.md */
const NOI = {
  // dựng một trận. at: số ải, { canh }, { dem }, { do }. Trả về phiếu trận T, mọi thứ màn đánh cần đều ở trong đó
  tao(at) {
    const tr = tranOf(S, at), foes = tr.foes(Math.random), ht = hoTro(S, at), l = tr.luat, d = tr.kieu === 'do', b = new Battle([teamFor(S, at), foes], Math.random, l, ht);
    // ten, mo, moMs: câu mở trận và để nó bao lâu; dong: đã có kết quả; quaDung: quà đã lấy ra dùng
    return { at, tr, kieu: tr.kieu, st: tr.st, ten: tr.st.ten + (tr.kieu === 'dem' ? ' ban đêm' : ''), mo: l ? l.ten + ': ' + lc(l.mo) : d ? 'Mỗi vòng nó đi hai lượt. Thắng thì nó về đội' : tr.st.boss ? 'Trận trùm' : 'Đánh gục cả 3 con để thắng', moMs: l || d ? 1500 : 850,
      sc: scOf(at), luat: l, noise: tr.noise, foes, ht, b, dong: 0, quaDung: [] };
  },
  // người chơi vừa vào trận / đánh xong / bỏ trận. Gọi mấy lần cũng chỉ tính một lần
  vao(T) { if (T.vaoRoi) return; T.vaoRoi = 1; S.nk.vao++; commit(); },
  xong(T) {
    if (T.dong) return; if (!T.b.over) return vuong(new Error('bao xong ma tran chua xong'), T.at);
    NOI.chia(T);
  },
  chia(T) { T.dong = 1; TS = 1; const win = T.b.over === 1, out = settle(S, T.at, win, T.foes, Math.random, T.b.tk); commit(); go(new Result(T.at, out, T.b)); },
  bo(T) { if (T.dong) return; T.dong = 1; TS = 1; S.nk.roi++; commit(); go(veScr(T.at)); },
  // ---- việc trong trận có đụng tới bản lưu ----
  // người chơi dùng kỹ năng ô i lên v; máy tự chọn rồi đánh (cho địch, và cho đội mình lúc tự đánh)
  danh(T, i, v) { S.tut.kn = 1; T.b.play(i, v); },
  may(T) { const b = T.b, m = b.think(b.cur.side ? T.noise : 0); b.play(m.i, m.v); return m; },
  // lấy món quà ở ô i ra dùng cho v: trừ kho, con được cho ăn thì thân hơn. Chưa hết lượt. Trả về false nếu chưa dùng được
  an(T, i, v) { const k = T.b.qua[i]; if (!T.b.an(i, v)) return false; T.quaDung.push(k); S.qua[k] = Math.max(0, (S.qua[k] || 0) - 1); if (v && !v.side) addThan(S, v.id, THAN_DUOC.qua); commit(); return true; },
  // lúc tự đánh có nên dùng quà không, nên thì dùng luôn: bật tắt ở Hành trang
  tuAn(T) { const b = T.b, q = S.opt.tq !== 0 && !b.over && b.cur && !b.cur.side && b.thinkQua(); if (!q) return false; NOI.an(T, q[0], q[1]); return true; },
  // trận hỏng, không có kết quả: trả lại quà đã dùng
  tra(T) { if (!T.quaDung.length) return; for (const k of T.quaDung) themQua(S, k); T.quaDung = []; commit(); },
  // hai nút trên thanh: đánh nhanh, tự đánh. Nhớ vào bản lưu nên trận sau vẫn vậy
  tocDo() { S.opt.spd = S.opt.spd > 1 ? 1 : 1.9; TS = S.opt.spd; commit(); },
  tuDanh(on) { S.opt.auto = on ? 1 : 0; commit(); },
  hoiBo(T, f) { ask('Bỏ trận này?', T.b.an_ ? 'Không có thưởng, mấy món quà đã dùng cũng không lấy lại được.' : 'Không mất gì, chỉ là không có thưởng.', 'Bỏ trận', f); },

  // chọn màn đánh: 3D nếu máy chạy nổi và không bị tắt trong Cài đặt, còn lại là bản 2D. Màn 3D (nap.js, Fight3) là chính Fight này đổi phần nhìn, nên NOI không cần biết đang là bản nào
  man: at => tranMoi(NOI.tao(at)),
  // màn đang mở có phải một trận chưa xong không
  dang: s => !!(s && s.tran && !s.dead),
};

/* ===== Chữ và phép tính chung cho mọi màn đánh ===== b: trận, u, v: con thú, k: khoá kỹ năng hoặc quà, i: số ô. Tên thú trong câu có dạng [0Tên] phe mình, [1Tên] phe địch: vẽ bằng gay() và veGay() */
const LOI = {
  duNo: { s: 'Đủ nộ', c: '#ffe58a', z: 15, nho: 1, life: 800 },
  // chữ nổi lên cho một sự kiện, null nếu sự kiện đó không có chữ. s: chữ, c: màu, z: cỡ, sub và sc: dòng nhỏ ở dưới và màu của nó, nho: chữ nhỏ đi kèm, life: hiện bao lâu, mo: có thì là băng chữ giữa màn
  kien(e, b) {
    const t = e.t, tru = () => e.real || !e.sh ? '−' + (e.real || e.d) : 'Đỡ';
    if (t === 'hit') return { s: tru(), c: e.crit ? '#ffd84a' : e.mul > 1 ? '#ff9a6b' : e.mul < 1 ? '#d7dde0' : '#fff', z: clamp(20 + e.d / e.v.max * 40, 21, 36) + (e.crit ? 5 : 0), sub: e.crit ? 'Chí mạng' + (e.mul > 1 ? ', khắc hệ' : '') : e.mul > 1 ? 'Khắc hệ' : e.mul < 1 ? 'Bị kháng' : '', sc: e.crit ? '#ffe9a3' : e.mul > 1 ? '#ffd0b5' : '#e6ebec' };
    if (t === 'miss') return { s: 'Né!', c: '#e9fbf5', z: 24 };
    if (t === 'dmg') return { s: tru(), c: '#ffd0b5', z: 20 };
    if (t === 'burn') return { s: '−' + e.d, c: '#ffb36b', z: 21, sub: 'Bỏng', sc: '#ffcf9a' };
    if (t === 'heal') return e.h > 0 ? { s: '+' + e.h, c: '#b7f08c', z: 23 } : null;
    if (t === 'shield') return { s: 'Khiên ' + e.s, c: '#bfe9f7', z: 18 };
    if (t === 'pha') return { s: 'Vỡ khiên', c: '#bfe9f7', z: 18 };
    if (t === 'fx') return e.off ? null : { s: FX[e.id].ten, c: FX[e.id].xau ? '#ffc0a8' : '#d9f7b8', z: 16, nho: 1, life: 850 };
    if (t === 'clean') return { s: 'Gỡ sạch', c: '#d9f7b8', z: 16, nho: 1, life: 850 };
    if (t === 'delay') return { s: 'Đi sau cùng', c: '#c9ece0', z: 16, nho: 1, life: 950 };
    if (t === 'keo') return { s: 'Đi ngay', c: '#c9ece0', z: 16, nho: 1, life: 950 };
    if (t === 'skip') return { s: e.id === 'ngu' ? 'Đang ngủ, mất lượt' : 'Tê! Mất lượt', c: '#ffe58a', z: 19 };
    if (t === 'net') return { s: NET[e.u.nt].ten, c: '#ffe58a', z: 14, nho: 1, life: 1000 };
    if (t === 'no') return e.no >= b.canNo(e.u) && e.no - e.d < b.canNo(e.u) ? LOI.duNo : null;
    if (t === 'day') return { s: 'Đứng dậy', c: '#ffe58a', z: 22 };
    if (t === 'round') return e.n === HOT_ROUND ? { s: 'Nắng gắt!', mo: 'Từ vòng này mỗi vòng mọi đòn đau thêm 20%', life: 900 } : null;
    return null;
  },
  // dòng tin: hành động gần nhất và kết quả của nó. null: chưa có gì mới
  tin(b) { const L = b.log; let i = L.length - 1; while (i > 0 && L[i].t !== 'kn' && L[i].t !== 'luot') i--; const e = L[i]; if (!e || e.t !== 'kn' && e.t !== 'luot') return null; const kq = new Map(); for (let j = i + 1; j < L.length && L[j].c; j++) if (L[j].t === 'hit') { const k = b.goi(L[j].v); kq.set(k, (kq.get(k) || 0) + L[j].real); } return e.s + (kq.size ? ' ' + [...kq].map(([k, n]) => n ? `${k} mất ${n} máu` : `${k} đỡ hết bằng khiên`).join(', ') + '.' : ''); },
  // câu nhắc ở thanh tin. o: { u con đang đi, mine đang chờ người chơi, i ô đang chọn (không chọn thì -1), tin dòng tin gần nhất, moi người mới chưa dùng kỹ năng lần nào, auto }
  nhac(b, o) {
    if (o.mine && !(o.i >= 0)) return o.moi ? `Lượt của [0${o.u.ten}]. Chạm một kỹ năng để đọc, rồi chạm con địch muốn đánh.` : `Lượt của [0${o.u.ten}]. ${o.tin ? 'Vừa rồi: ' + o.tin : ''}`;
    if (o.mine) { const k = b.cur.kn[o.i], vi = b.vi(b.cur, o.i); return vi ? `${KN[k].ten}: ${lc(vi)}.` : LOI.mot(k) ? (KN[k].suc ? 'Chạm con địch muốn đánh.' : 'Chạm con bạn muốn giúp.') : 'Chạm lần nữa, hoặc bấm Dùng ngay.'; }
    return o.tin || (o.auto ? 'Đang tự đánh, tắt ở góc trên.' : '');
  },
  // câu nhắc lúc mở túi quà. i: ô quà đang chọn, không chọn thì -1
  nhacTui(b, i, mine) { const k = i >= 0 ? b.qua[i] : null, d = k && QUA[k]; return !mine ? 'Tới lượt đội mình mới dùng được quà.' : d ? d.ten + ': ' + (d.to === 'a' ? 'chạm con muốn cho ăn.' : d.to === 'e' ? 'chạm con địch muốn dính.' : d.to === 'g' ? 'chạm con đã gục.' : 'chạm lần nữa để dùng.') : b.daAn === b.luotSo ? 'Lượt này dùng một món rồi, giờ chọn kỹ năng.' : 'Dùng một món không mất lượt. Chạm món, rồi chạm con muốn cho.'; },
  tuiRong: T => T.ht.qua.some(Boolean) ? 'Túi quà hết rồi' : 'Trận này không mang quà',
  // dòng nhỏ dưới tên trận: vòng mấy, luật gì
  vong(T) { const n = T.b.round || 1; return 'Vòng ' + n + (T.luat ? ', ' + T.luat.ten : '') + (n >= HOT_ROUND ? ', nắng gắt' : ''); },
  // thứ tự đi: [con, 0] của vòng này, rồi ['|'], rồi [con, 1] của vòng sau. q: hàng đang hiện (b.q chụp lúc có sự kiện turn, delay, keo)
  thuTu: (b, q) => [...q.filter(u => u.hp > 0).map(u => [u, 0]), ['|'], ...(b.over ? [] : b.sorted([...b.live(0), ...b.live(1)])).map(u => [u, 1])],
  // câu đọc cho người khiếm thị lúc chọn hay mở một kỹ năng: tên, mấy nhãn nhỏ, rồi đúng đoạn văn đang hiện trên màn. i: ô thứ mấy, el: hệ của con đó (có u thì khỏi đưa)
  doc: (k, u, i, el) => KN[k].ten + '. ' + nhanKN(k, el || u && u.el, i, u && u.nt).join(', ') + '. ' + vanKN(k, u),
  // kỹ năng hay món quà này phải chỉ vào một con không
  mot: k => { const t = (KN[k] || QUA[k]).to; return t === 'e' || t === 'a' || t === 'g'; },
  // kỹ năng này gặp địch đang đứng thì sao: 1 có con bị khắc, -1 không con nào bị khắc mà có con kháng, 0 bình thường
  khac(b, u, k) { const d = KN[k]; if (!d.suc || d.n) return 0; const l = b.targets(u, k).map(v => elMul(u.el, v.el)); return l.some(m => m > 1) ? 1 : l.some(m => m < 1) ? -1 : 0; },
  // ước lượng con đang đi dùng k lên v: n sát thương, s chữ, t chữ nhỏ, kill hạ được, m hệ số khắc hệ
  uoc(b, v, k) { const u = b.cur, d = KN[k], n = Math.round(b.calc(u, v, k)) * (d.lan || 1), m = elMul(d.n ? null : u.el, v.el), kill = d.to[0] !== 'r' && d.to !== '2' && n >= v.hp + v.shield; return { n, m, kill, s: 'khoảng ' + n + (d.to[0] === 'r' ? ' mỗi nhát' : ''), t: v.fx.ne ? 'Đang Né' : kill ? 'Hạ được' : m > 1 ? 'Khắc hệ' : m < 1 ? 'Bị kháng' : '' }; },
  // chạm v không được thì nói vì sao; chuỗi rỗng là không có gì để nói
  phi(k, v) { const d = QUA[k]; return d.to === 'a' && (d.hoi && v.hp >= v.max || d.no && v.no >= 100) ? v.ten + (d.hoi ? ' đang đầy máu' : ' đang đầy nộ') : ''; },
  chan(k, v) { return v.side && LOI.mot(k) && v.hp > 0 && KN[k].suc ? 'Có con đang Chắn đòn, phải đánh nó trước' : ''; },
};
