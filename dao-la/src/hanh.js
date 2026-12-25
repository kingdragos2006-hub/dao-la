// ===== Thân mật, hành trang, nút hành trang =====
const NAU_H = '#4b3a3c', SAM_H = '#8e2320', NHAT_H = '#6d6256';
// một đoạn chữ không bẻ số khỏi đơn vị, trả về chiều cao
const doanH = (s, x, y, w, size = 13, col = NAU_H, f = 'b') => { const lh = size * 1.32, l = dong(s.replace(/(\d) (?=lượt|ô|món|xu)/g, '$1\u00a0'), w, size, f); l.forEach((t, i) => tx(t, x, y + lh * (i + .5), size, col, { f })); return l.length * lh; };
// dấu chữ i: chỗ này chạm vào là đọc được đủ
const nutIH = (cx, cy, r = 9.5) => { G.beginPath(); G.arc(cx, cy, r, 0, 7); G.fillStyle = '#2b6a78'; G.fill(); G.lineWidth = 2; G.strokeStyle = INK; G.stroke(); tx('i', cx, cy, 13.5, '#fff', { al: 'center' }); };
// phần cuộn trong tờ giấy: còn chữ ở dưới thì mép dưới mờ đi và có mũi chỉ xuống
function cuonH(sc, x, y, w, h, ve) {
  scrollBox(sc, x, y, w, h, sc.full || h, () => { sc.full = ve() - y; }); if (sc.max < 3 || sc.y > sc.max - 3) return;
  const c = x + w / 2, d = y + h, g = G.createLinearGradient(0, d - 30, 0, d); g.addColorStop(0, 'rgba(248,236,210,0)'); g.addColorStop(.75, PAPER); G.fillStyle = g; G.fillRect(x - 4, d - 30, w + 8, 31); G.beginPath(); G.moveTo(c - 9, d - 11); G.lineTo(c, d - 4); G.lineTo(c + 9, d - 11); G.strokeStyle = SAM_H; G.lineWidth = 3.5; G.lineCap = G.lineJoin = 'round'; G.stroke();
}

// ===== Tờ đọc kỹ một món quà hay một bảo vật: có hay chưa đều đọc được, mọi số lấy từ dữ liệu =====
const AI_H = { a: 'Một con đội mình còn đứng', A: 'Mọi con đội mình còn đứng', e: 'Một con địch còn đứng', E: 'Mọi con địch còn đứng', g: 'Một con đội mình đã gục, chưa có con nào gục thì chưa dùng được' };
const fxH = d => [...(d.cho || []), ...(d.gay || [])].map(([f]) => FX[f].ten + ': ' + lc(FX[f].mo) + '.').join(' ');
// thử món này lên từng con trong đội trên một trận nháp để ra đúng số máu, số khiên của trận sắp vào
function thuH(d, at) {
  if (S.team.length < 3) return ''; const i = at == null ? 0 : at, tr = tranOf(S, i), lu = tr.luat, l = lu && (d.hoi && lu.hoi != null || d.no && lu.it != null) ? 'Luật ' + lu.ten + ' của trận này: ' + lc(lu.mo) + '.' : ''; if (!(d.hoi || d.khien || d.dung)) return l;
  const b = new Battle([teamFor(S, i), tr.foes()], () => .5, lu, hoTro(S, i));
  return 'Với đội bây giờ: ' + b.units.filter(u => !u.side).map(u => { u.shield = 0; u.hp = d.dung ? 0 : 1; const c = u.hp; b.giup(d, [u]); return tenThu(u.id, u.evo) + ' ' + (d.khien ? u.shield : u.hp - c); }).join(', ') + (d.khien ? ' khiên.' : ' máu.') + (l ? ' ' + l : '');
}
// quà rơi ở đâu, mấy món: chạy thẳng luật kết toán trên bản lưu nháp, luật đổi thì chữ đổi theo
let roiNhoH = null;
function roiH() {
  if (roiNhoH) return roiNhoH; const ba = SP_IDS.slice(0, 3), nhap = () => { const T = newSave(); ba.forEach(id => { addThu(T, id, 1); T.team.push(id); }); return T; };
  const thu = (at, sua) => { const f = r => { const T = nhap(); sua(T); return settle(T, at, true, [{ id: ba[0], lv: 1 }], () => r, { guc: 0, vong: 1 }).qua.length; }, hi = f(0), lo = f(.999999); let a = 0, b = 1; if (hi > lo) for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (f(m) > lo) a = m; else b = m; } return hi === lo ? hi + ' món' : lo ? lo + ' hoặc ' + hi + ' món' : hi + ' món, ' + Math.round(b * 100) + '% số trận'; };
  const tr = STAGES.findIndex(t => t.boss), c = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].find(n => canhOf(n).boss), l = [];
  const cap = (t1, t2, a, b) => a === b ? l.push([t1 + ', ' + t2, a]) : l.push([t1, a], [t2, b]);
  cap('Ải mới', 'cành mới', thu(0, T => { T.clear = 0; }), thu({ canh: 1 }, T => { T.tang = 0; })); cap('Trùm', 'chủ cành lần đầu', thu(tr, T => { T.clear = tr; }), thu({ canh: c }, T => { T.tang = c - 1; })); cap('Đánh lại ải', 'cành cũ', thu(0, T => { T.clear = 1; }), thu({ canh: 1 }, T => { T.tang = 1; }));
  l.push(['Ải đêm, có ấn mới', thu({ dem: 0 }, T => { T.dem[0] = 0; })], ['Ải đêm, hết ấn mới', thu({ dem: 0 }, T => { T.dem[0] = 7; })], ['Thú câu đố', thu({ do: DO_IDS[0] }, () => {})]);
  for (const n of [1, 2, 3]) { const q = settleTron(nhap(), 0, ba.slice(0, n), ba.slice(n), () => 0).qua.length; if (q) { l.push(['Trốn tìm, úp được ' + n + ' con', q + ' món']); break; } }
  return roiNhoH = l;
}
const QWH = Q_IDS.reduce((a, k) => a + QUA[k].w, 0), QWH1 = Math.max(...Q_IDS.map(k => QUA[k].w)), QWH0 = Math.min(...Q_IDS.map(k => QUA[k].w));
const roiDeH = k => 'Món nào rơi là hên xui, khoảng ' + Math.round(QWH / QUA[k].w) + ' món thì có 1 ' + QUA[k].ten + (QUA[k].w === QWH1 ? ', hay rơi nhất.' : QUA[k].w === QWH0 ? ', ít rơi nhất.' : '.');
const truocH = (l, co) => [...l.filter(co), ...l.filter(k => !co(k))];
function muaH(k) { S.xu -= QUA[k].gia; themQua(S, k); commit(); sfx('xu'); toast('Thêm 1 ' + QUA[k].ten); }
const nutMuaH = (k, x, y, w, h) => { const d = QUA[k], it = S.xu < d.gia; btn('mua', x, y, w, h, 'Mua 1', () => muaH(k), { size: 14.5, c: '#3d8b57', sub: d.gia + ' xu', dis: it || (S.qua[k] || 0) >= QUA_CAP, why: it ? 'Chưa đủ xu, thắng trận là có xu và quà' : 'Kho đầy món này rồi' }); };
// k: q_... hoặc b_...; ht: màn hành trang đang mở (không có thì tờ chỉ để đọc và mua)
function monSheet(k0, ht) {
  let k = k0; const la = QUA[k] ? 1 : 0, at = ht ? ht.at : null, ds = la ? ht ? ht.xq : truocH(Q_IDS, q => S.qua[q] > 0) : truocH(B_IDS, b => bauMo(S, b)), sc = { y: 0 }, man = scr; let so_ = thuH(la ? QUA[k] : BAU[k], at);
  const doi = n => { k = ds[(ds.indexOf(k) + n + ds.length) % ds.length]; sc.y = 0; so_ = thuH(la ? QUA[k] : BAU[k], at); m.title = (la ? QUA : BAU)[k].ten; if (ht) { if (la) ht.xem = k; else ht.bx = k; } };
  const m = sheet(900, la ? 392 : 348, (la ? QUA : BAU)[k].ten, (x, y, w, h) => {
    const d = la ? QUA[k] : BAU[k], c = la ? S.qua[k] || 0 : 0, co = la ? c > 0 : bauMo(S, k), L = 152, lx = x + 14, day = y + h - 12, X = lx + L + 16, ww = x + w - 16 - X, wa = Math.floor((ww - 20) * .47), xb = X + wa + 20, wb = ww - wa - 20;
    tx(ds.indexOf(k) + 1 + '/' + ds.length, x + w - 146, y + 25, 13.5, CHU_MO, { al: 'right' }); ibtn('tt', x + w - 132, y + 9, 32, 'la-chay', () => doi(-1), '#2b6a78'); { const X1 = x + w - 87; ibtn('ts', X1, y + 9, 32, 'la-chay', () => doi(1), '#2b6a78'); rr(X1 + 3, y + 12 + (isP('ts') ? 2 : 0), 26, 26, 6, '#2b6a78'); G.save(); G.translate(X1 + 32, y + 9 + (isP('ts') ? 2 : 0)); G.scale(-32 / 34, 32 / 34); G.beginPath(); GLY['la-chay'](G); G.strokeStyle = '#fff'; G.lineWidth = 3.6; G.lineCap = G.lineJoin = 'round'; G.stroke(); G.restore(); }
    // trái: hình, đang có mấy món, lời quê, nút
    rr(lx, y + 47, L, 94, 14, co ? '#fff6dd' : '#d9cfb9', INK, 2.5); G.save(); if (!co) G.globalAlpha = .6; ico(G, k, lx + L / 2 - 40, y + 53, 80); G.restore(); if (!co) nhanChua(lx + L / 2, y + 128); else if (la) tx('x' + c, lx + L - 9, y + 128, 17, INK, { al: 'right', out: '#fff6dd', ow: 4 }); doanH(d.ta, lx, y + 147, L, 12.8, CHU_MO);
    if (la) { const o = ht ? S.ht.q.findIndex(q => q === k) : -1; nutMuaH(k, lx, day - 46, L, 46); if (ht && co) { if (S.ht.q.filter(q => q === k).length < Math.min(c, 1)) btn('qmang', lx, day - 96, L, 44, 'Mang vào ô ' + (ht.o + 1), () => { if (ht.bo(k)) toast(QUA[k].ten + ' đã vào túi'); }, { size: 14.5 }); else { tick(lx + 2, day - 80, 18); tx('Đang mang ở ô ' + (o + 1), lx + 27, day - 71, 13.5, TIN_XANH, { max: L - 28 }); } } }
    else if (co && k !== bauDung(S) && ht) btn('bmang', lx, day - 48, L, 48, 'Mang món này', () => ht.bat(k), { size: 14.5 }); else if (co) { tick(lx + 2, day - 34, 18); tx(k === bauDung(S) ? 'Đang mang' : 'Có rồi', lx + 27, day - 25, 14, TIN_XANH); }
    else { const n = d.canh || d.mo, v = Math.min(n, d.canh ? S.tang : S.clear); bar(lx, day - 20, L, 18, v / n, '#e07b2f'); tx((d.canh ? 'Cành ' : 'Ải ') + v + '/' + n, lx + L / 2, day - 11, 12.6, '#fff', { al: 'center', out: INK, ow: 3 }); }
    cuonH(sc, X, y + 46, ww, h - 56, () => {
      const q0 = y + 48; let a = q0, b = q0; const dau = (t, X, q) => { tx(t, X, q + 8, 14.5, SAM_H); return 19; }, fx = fxH(d);
      if (!la) { a += dau('Nạp thế nào', X, a); a += doanH(d.cach + '.', X, a, wa) + 5; const z = Math.min(15, (wa - 4) / d.du - 3); for (let i = 0; i < d.du; i++) { G.beginPath(); G.arc(X + z / 2 + 1 + i * (z + 3), a + 8, z / 2, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 1.8; G.strokeStyle = INK; G.stroke(); } a += 20; a += doanH('Đủ ' + d.du + ' ' + d.dv + ' thì tự nổi lên, không mất lượt, rồi nạp lại từ đầu.', X, a, wa) + 9; }
      a += dau(la ? 'Tác dụng' : 'Nổi lên thì', X, a); a += doanH(moHT(d) + '.', X, a, wa, 14.5, INK, 'x') + 2; if (fx) a += doanH(fx, X, a, wa) + 1; if (so_) a += doanH(so_, X, a, wa, 13, TIN_XANH); a += 9;
      if (la) {
        a += dau('Dùng cho ai', X, a); a += doanH(AI_H[d.to] + '.', X, a, wa) + 9;
        const l = truocH(Object.keys(ME).filter(id => ME[id] === k), id => S.own[id]); a += dau('Con mê món này', X, a); a += doanH(l.length ? 'Cho ăn +' + THAN_DUOC.me + ' thân mật, con khác +' + THAN_DUOC.an + '.' : 'Chưa con nào mê, cho con nào ăn cũng +' + THAN_DUOC.an + ' thân mật.', X, a, wa) + 5; const n = Math.max(1, Math.min(Math.max(4, l.length), Math.floor(wa / 56))), cw = wa / n, z = 38;
        l.forEach((id, i) => { const cx = X + (i % n + .5) * cw, Y = a + (i / n | 0) * 72, o = S.own[id]; mat(id, o ? o.evo : 0, cx - z / 2, Y, z, { toi: !o, lw: 2 }); if (!o) nhanChua(cx, Y + z - 2); lines(tenCo(id), cw - 3, 12, 'x').slice(0, 2).forEach((t, j) => tx(t, cx, Y + z + (o ? 9 : 14) + j * 13.5, 12, o ? INK : NHAT_H, { al: 'center' })); zone('mc' + i, cx - cw / 2, Y - 2, cw, 70, () => go(new Detail(id, () => man))); }); a += Math.ceil(l.length / n) * 72;
        b += dau('Kiếm ở đâu', xb, b); b += doanH('Mua ' + d.gia + ' xu một món, hoặc rơi khi thắng:', xb, b, wb) + 2; roiH().forEach(([t, v], i) => { if (i % 2 === 0) rr(xb - 4, b, wb + 6, 17.5, 5, 'rgba(168,106,58,.13)'); tx(t, xb, b + 8.7, 12.8, NAU_H, { f: 'b' }); tx(v, xb + wb - 3, b + 8.7, 12.8, INK, { al: 'right' }); b += 17.5; }); b += 3; b += doanH(roiDeH(k), xb, b, wb) + 9;
        b += dau('Mang và dùng', xb, b); b += doanH('Túi có ' + SO_O + ' ô. Mỗi lượt dùng một món, không mất lượt. Ban đêm chỉ mở ' + demO + ' ô.', xb, b, wb);
      } else {
        b += dau(co ? 'Đã mở' : 'Muốn có', xb, b); const n = d.canh || d.mo, con = n - (d.canh ? S.tang : S.clear); b += doanH(co ? bauDk(k) + ' là có, đã qua rồi.' : bauDk(k) + ' thì có, còn ' + con + (d.canh ? ' cành' : ' ải') + ' nữa.', xb, b, wb, 14.5, INK, 'x') + 9;
        b += dau('Nổi lên giúp ai', xb, b); b += doanH(AI_H[d.to] + '.', xb, b, wb) + 9; b += dau('Mang và dùng', xb, b); b += doanH('Mỗi trận mang một bảo vật, cả đội dùng chung, không mất ô quà nào. Trong trận nó tự nạp, khỏi phải bấm. Ban đêm vẫn nạp như ban ngày.', xb, b, wb);
      }
      return Math.max(a, b) + 6;
    });
  }); openModal(m);
}

// ===== Thân mật: năm nấc tim, kiếm thân ở đâu, và cho ăn. Con chưa có thì chỉ để đọc =====
function thanSheet(id) {
  let an = null; const thuTu = truocH(Q_IDS, k => S.qua[k] > 0), co0 = S.own[id], dl = duyenCua(id).filter(k => DUYEN[k].t === 'than'), sc = { y: 0 };
  openModal(sheet(800, 344, co0 ? 'Thân với ' + tenThu(id, co0.evo) : 'Thân mật của ' + tenThu(id, 0), (x, y, w, h) => {
    const o = S.own[id], n = o ? soTim(o) : 0, tm = o ? o.tm || 0 : 0, max = THAN_MOC.length, a = 122, m1 = THAN_MOC[n], X0 = x + 15, D = THAN_DUOC;
    rr(X0, y + 48, a, a, 14, o ? EL[SPECIES[id].el].l : '#b9c4bd', INK, 3); G.save(); G.beginPath(); G.roundRect(X0 + 2, y + 50, a - 4, a - 4, 12); G.clip(); const nay = an ? Math.abs(Math.sin((now - an.t) * .012)) * 10 * Math.max(0, 1 - (now - an.t) / 700) : 0; if (!o) G.globalAlpha *= .6; drawArt(G, id, o ? o.evo : 0, X0 + a * .05, y + 48 + a * .06 - nay, a * .9); G.restore(); if (!o) nhanChua(X0 + a / 2, y + 48 + a - 14);
    let q = y + 48 + a + 17; timNho(X0 + 2, q, 21, n); q += 24; if (o) { dong(THAN_TEN[n], a + 8, 13, 'x').forEach(t => { tx(t, X0 + a / 2, q, 13, RED, { al: 'center' }); q += 17; }); if (n < max) { bar(X0, q - 6, a, 17, tm / m1, '#e4574c'); tx(tm + '/' + m1, X0 + a / 2, q + 2.5, 12.2, '#fff', { al: 'center', out: INK, ow: 3 }); q += 18; } }
    { const zz = 40, Y = y + h - 14 - zz - 4; rr(X0, Y, a, zz + 4, 11, '#fff6dd', '#e4574c', 2.6); ico(G, ME[id], X0 + 3, Y + 3, zz - 2); tx('Mê nhất', X0 + zz + 5, Y + 11, 12, CHU_MO, { f: 'b' }); const l = lines(QUA[ME[id]].ten, a - zz - 8, 12, 'x'); if (l.length > 1) l.slice(0, 2).forEach((t, i) => tx(t, X0 + zz + 5, Y + 23 + i * 12.5, 12, INK, { max: a - zz - 8 })); else tx(l[0], X0 + zz + 5, Y + 28, 12, INK); zone('me', X0, Y, a, zz + 4, () => monSheet(ME[id], null)); }
    // giữa: năm nấc
    const X = X0 + a + 16, wb = Math.floor((x + w - 14 - X - 14) * .5), kD = dl[0], DD = kD && DUYEN[kD], kia = DD && DD.c.find(c => c !== id), bac = kD ? bacDuyen(S, kD) : 0, M = DK.than.moc;
    cuonH(sc, X, y + 46, wb, h - 56, () => {
      let q = y + 47; tx('Năm nấc tim', X, q + 8, 14.5, SAM_H); q += 19; const c0 = kD ? 'Duyên ' + DD.ten + ' với ' + tenCo(kia) + ' tính theo con ít tim hơn.' : 'Con này không có duyên nào đếm tim, thân chỉ để chơi cho vui.', c1 = kD ? c0 + (bac ? ' Đang bậc ' + bac + '.' : o && !S.own[kia] ? ' Còn thiếu ' + tenCo(kia) + '.' : '') : c0; q += doanH(dong(c1, wb - 2, 13).length < 3 ? c1 : c0, X, q, wb - 2) + 4;
      THAN_MOC.forEach((moc, i) => { const t = i + 1, du = n >= t, ke = o && n === i, b = kD ? M.indexOf(t) : -1, hh = b > 0 ? 38 : 22; rr(X, q, wb, hh, 8, du ? '#dcebc4' : ke ? '#fff0c4' : '#efe3c6', du ? '#57a84c' : ke ? GOLD : '#b9aa88', 1.8); ico(G, 'tim', X + 5, q + 3, 16); tx(t, X + 24, q + 11, 13.5, INK); tx(THAN_TEN[t], X + 38, q + 11, 13, INK, { max: wb - 112 }); if (du) tick(X + wb - 20, q + 3.5, 15); else tx(ke ? 'còn ' + (moc - tm) + ' điểm' : moc + ' điểm', X + wb - 7, q + 11, 12.4, ke ? SAM_H : CHU_MO, { al: 'right' });
        if (b > 0) { const s = haiCau(DD.k, DD.h[b]), c = bac > b ? '' : du ? S.own[kia] ? ', chờ ' + tenCo(kia) : ', thiếu ' + tenCo(kia) : ''; tx(vua(['Duyên bậc ' + (b + 1) + ': ' + lc(s[0]) + c, 'Bậc ' + (b + 1) + ': ' + lc(s[1]) + c, 'Bậc ' + (b + 1) + ': ' + lc(s[1])], wb - 44, 12.6), X + 38, q + 27.5, 12.6, bac > b ? TIN_XANH : NAU_H, { f: 'b' }); } q += hh + 3; });
      return q + 6;
    });
    // phải: cho ăn, hoặc chỗ rủ nếu chưa có
    const khac = 'Cách khác: đi trận thắng +' + D.thang + ', thua +' + D.thua + ', ăn quà trong trận +' + D.qua + ', trốn tìm úp được +' + D.up + ', để thoát\u00a0+' + D.thoat + '.', Xc = X + wb + 14, wc = x + w - 14 - Xc; q = y + 47; if (!o) { tx('Rủ nó về đã', Xc, q + 8, 14.5, SAM_H); q += 19; q += doanH(where(id) + '.', Xc, q, wc, 13.5) + 8; q += doanH('Có nó rồi thì cho ăn ở đây: món thường +' + D.an + ', ' + QUA[ME[id]].ten + ' +' + D.me + '.', Xc, q, wc, 13.5) + 8; doanH(khac, Xc, q, wc, 13.5); return; }
    tx(n >= max ? 'Thân hết mức rồi' : 'Cho ăn', Xc, q + 8, 14.5, SAM_H); q += 19; q += doanH(n >= max ? 'Đừng vỗ béo nữa, để dành quà mang vào trận.' : 'Món thường +' + D.an + ', món mê +' + D.me + '. Chạm là ăn.', Xc, q, wc) + 5;
    const cw = (wc - 18) / 4, hk = n >= max ? 0 : dong(khac, wc, 12.6).length * 12.6 * 1.32 + 5, ch = Math.min(118, (y + h - 12 - q - 6 - hk) / 2); if (hk) doanH(khac, Xc, q + ch * 2 + 12, wc, 12.6); thuTu.forEach((k, i) => { const A = Xc + (i % 4) * (cw + 6), B = q + (i / 4 | 0) * (ch + 6), c = S.qua[k] || 0, me = ME[id] === k, z = Math.min(ch - 50, cw - 18, 50); rr(A, B, cw, ch, 11, c ? '#fff6dd' : '#d9cfb9', me ? '#e4574c' : INK, me ? 3.5 : 2); G.save(); if (!c) G.globalAlpha = .6; ico(G, k, A + 4, B + 14, z); G.restore(); tx('x' + c, A + cw - 6, B + 13, 14.5, c ? INK : NHAT_H, { al: 'right', out: c ? '#fff6dd' : '#d9cfb9', ow: 4 }); if (me) ico(G, 'tim', A + cw - 24, B + 25, 19); const l = lines(QUA[k].ten, cw - 5, 12, 'x').slice(0, 2); l.forEach((t, j) => tx(t, A + cw / 2, B + ch - 17 + (j - (l.length - 1) / 2) * 13.5, 12, c ? INK : NHAT_H, { al: 'center' }));
      zone('an' + k, A, B, cw, ch, () => { if (!c) return monSheet(k, null); if (n >= max) return toast('Nó no và thân hết mức rồi'); const cu = chupBo(S), r = choAn(S, id, k); if (!r) return; commit(); an = { t: now }; nudge(900); sfx(r.tim ? 'tim' : 'an'); TG.keu(id, { tre: r.tim ? .75 : .5, v: .8 }); burst(X0 + a / 2, y + 48 + a * .3, r.me ? 16 : 8, { c: ['#e4574c', '#ffb5ae'], up: 90, v: 80, g: -20 }); const l = moiBo(S, cu); toast(l.length ? l[0].s : (r.me ? 'Trúng món mê, +' : '+') + r.n + ' thân mật' + (r.tim ? ', thêm một tim' : '')); }); });
  }));
}

// ===== Hành trang: ba ô quà, một bảo vật; bên phải là từng con trong đội đang được gì =====
const CHO_H = ['Trái', 'Giữa', 'Phải']; // nhãn chỗ đứng, theo thứ tự trong đội
class HanhScr {
  constructor(ve, at) { this.name = 'hanh'; this.ve = ve; this.at = at; const i = S.ht.q.findIndex(k => !k); this.o = i < 0 ? 0 : i; this.xem = S.ht.q[0] || Q_IDS[0]; this.xq = truocH(Q_IDS, k => S.qua[k] > 0); if (!S.tut.ht) { S.tut.ht = 1; commit(); } }
  // bỏ món k vào ô đang chọn; mang bảo vật k
  bo(k) { const c = S.qua[k] || 0, dang = S.ht.q.filter((q, j) => q === k && j !== this.o).length; if (dang >= c) { toast('Chỉ có ' + c + ' món này, đã mang hết'); return false; } S.ht.q[this.o] = k; const s = S.ht.q.findIndex(q => !q); if (s >= 0) this.o = s; commit(); sfx('chon'); return true; }
  bat(k) { this.bx = k; if (!bauMo(S, k)) return monSheet(k, this); S.ht.b = k; commit(); sfx('deo'); }
  draw() {
    drawScene(G, 'nom', 0, 0, W, H); G.fillStyle = 'rgba(12,47,58,.78)'; G.fillRect(0, 0, W, H); const at = this.at, dem = at && at.dem != null; thanh('Hành trang', () => go(this.ve()), ['xu']); const y = 48, h = H - y - 10, g = 8, w1 = (W - 20 - g * 2) * .4, w2 = (W - 20 - g * 2) * .265, w3 = W - 20 - g * 2 - w1 - w2;
    this.tui(10, y, w1, h, dem); this.bau(10 + w1 + g, y, w2, h); this.tung(10 + w1 + w2 + g * 2, y, w3, h, at);
  }
  tui(x, y, w, h, dem) {
    panel(x, y, w, h, { r: 12 }); tx('Túi quà', x + 12, y + 17, 16, RED, { f: 'd' }); { const t = 'Tự đánh dùng quà', on = S.opt.tq !== 0, wt = tw_(t, 12.8, 'b') + 25, X = x + w - 10 - wt; if (on) tick(X, y + 8, 18); else rr(X, y + 8, 18, 18, 5, '#e2d6bb', INK, 2); tx(t, X + 25, y + 17, 12.8, on ? INK : CHU_MO, { f: 'b' }); zone('tq', X - 6, y, wt + 12, 32, () => { S.opt.tq = on ? 0 : 1; commit(); }); } const t = tuiQua(S), cao = h > 330, z = cao ? 70 : clamp(h * .19, 44, 58), gx = (w - 24 - z * 3) / 2; const y1 = y + 32, dau = t.findIndex(Boolean);
    S.ht.q.forEach((k, i) => { const X = x + 12 + i * (z + 10), on = this.o === i, co = t[i], khoa = dem && i !== dau; rr(X, y1, z, z, 12, co ? '#fff6dd' : '#e2d6bb', on ? GOLD : INK, on ? 5 : 2.5); if (k) { G.save(); if (!co || khoa) G.globalAlpha = .35; ico(G, k, X + z * .1, y1 + z * .1, z * .8); G.restore(); if (!co) tx('hết', X + z / 2, y1 + z - 9, 12.5, RED, { al: 'center', out: '#fff', ow: 3 }); else if (khoa && dau >= 0) ico(G, 'trang', X + z - 21, y1 + z - 21, 18); } else tx('+', X + z / 2, y1 + z / 2, 26, '#a4957a', { al: 'center' }); zone('qo' + i, X - 2, y1 - 3, z + 6, z + 6, () => { if (on && k) { S.ht.q[i] = ''; commit(); sfx('lat'); } else { this.o = i; if (k) this.xem = k; } }); });
    const X3 = x + 12 + 3 * (z + 10) + 2, w4 = x + w - 10 - X3; const nhac = dem ? 'Ban đêm chỉ mở 1 ô.' : 'Chạm ô, rồi chạm món.' + (cao ? ' Chạm lại ô đang chọn để bỏ món ra. Mỗi lượt một món.' : ''); if (!cao && w4 > 60) para(nhac, X3, y1 + 2, w4, 12.3, dem ? '#5b3f8c' : CHU_MO); else if (cao) para(nhac, x + 12, y1 + z + 6, w - 24, 12.8, dem ? '#5b3f8c' : CHU_MO);
    const y2 = y1 + z + (cao ? 50 : 9), hd = 66, cw = (w - 24 - 18) / 4, ch = Math.min(cao ? 118 : 74, (y + h - hd - 6 - y2 - 6) / 2); this.xq.forEach((k, i) => { const X = x + 12 + (i % 4) * (cw + 6), Y = y2 + (i / 4 | 0) * (ch + 6), c = S.qua[k] || 0, on = this.xem === k, iz = Math.min(ch - 10, cw * .62, 60); rr(X, Y, cw, ch, 10, c ? '#ecdcb8' : '#d3c9b3', on ? RED : INK, on ? 3.5 : 2); G.save(); if (!c) G.globalAlpha = .6; const co = ch > 92; ico(G, k, co ? X + (cw - iz) / 2 : X + 5, co ? Y + 15 : Y + (ch - iz) / 2, iz); G.restore(); if (co) lines(QUA[k].ten, cw - 6, 12, 'x').slice(0, 2).forEach((t, i, a) => tx(t, X + cw / 2, Y + ch - 17 + (i - (a.length - 1) / 2) * 14, 12, c ? INK : NHAT_H, { al: 'center' })); tx('x' + c, X + cw - 6, co ? Y + 14 : Y + ch - 13, cao ? 17 : 14.5, c ? INK : NHAT_H, { al: 'right', out: c ? '#ecdcb8' : '#d3c9b3', ow: 4 }); zone('qk' + k, X, Y, cw, ch, () => { this.xem = k; if (!c) return monSheet(k, this); this.bo(k); }); });
    const Y = y + h - hd, d = QUA[this.xem], bw = 92; G.fillStyle = 'rgba(42,24,32,.16)'; G.fillRect(x + 12, Y - 1, w - 24, 2); { const wt = w - bw - 34, wn = Math.min(tw_(d.ten, 14.5), wt - 26); tx(d.ten, x + 12, Y + 13, 14.5, RED, { max: wt - 26 }); nutIH(x + 12 + wn + 16, Y + 13); dong(moHT(d) + '.', wt, 13).slice(0, 2).forEach((l, i) => tx(l, x + 12, Y + 31 + i * 16.5, 13, NAU_H, { f: 'b' })); zone('qi', x + 6, Y + 1, wt + 10, hd - 3, () => monSheet(this.xem, this)); } nutMuaH(this.xem, x + w - bw - 10, Y + 10, bw, 46);
  }
  bau(x, y, w, h) {
    panel(x, y, w, h, { r: 12 }); tx('Bảo vật làng', x + 12, y + 17, 16, RED, { f: 'd', max: w - 20 }); const cur = bauDung(S); let xem = this.bx && !bauMo(S, this.bx) ? this.bx : cur; const hd = clamp(h * .36, 92, 150), rh = Math.min(58, (h - 32 - hd - 6) / 5); let q = y + 32;
    truocH(B_IDS, k => bauMo(S, k)).forEach(k => { const mo = bauMo(S, k), on = k === cur, z = Math.min(rh - 7, 42); rr(x + 8, q, w - 16, rh - 4, 9, on ? '#fff6dd' : mo ? '#ecdcb8' : '#cfc7b4', on ? GOLD : xem === k ? RED : INK, on || xem === k ? 3.5 : 1.8); G.save(); if (!mo) G.globalAlpha = .6; ico(G, k, x + 12, q + (rh - 4 - z) / 2, z); G.restore(); tx(BAU[k].ten, x + 18 + z, q + (rh - 4) / 2, 13.5, mo ? INK : NHAT_H, { max: w - z - (mo ? 32 : 54) }); if (!mo) ico(G, 'khoa', x + w - 32, q + (rh - 4) / 2 - 9, 18); zone('bk' + k, x + 8, q - 1, w - 16, rh - 2, () => this.bat(k)); q += rh; });
    q += 4; G.fillStyle = 'rgba(42,24,32,.16)'; G.fillRect(x + 12, q - 3, w - 24, 2); if (!xem) xem = this.bx || B_IDS[0]; const d = BAU[xem], q0 = q, day = y + h - 5, wt = w - 24, mo = bauMo(S, xem); nutIH(x + w - 19, q + 10); if (!mo) { doanH(bauDk(xem) + ' thì có', x + 12, q + 1, wt - 20, 12.8, SAM_H, 'x'); q += 1 + dong(bauDk(xem) + ' thì có', wt - 20, 12.8, 'x').length * 16.9; }
    // tác dụng trước, cách nạp sau; thiếu chỗ thì bớt cả câu cách nạp, chạm chữ i là đọc đủ
    const l = [...dong('Đủ ' + d.du + ' ' + d.dv + ': ' + lc(moHT(d)) + '.', wt - (mo ? 18 : 0), 12.8, 'x').map(t => [t, INK, 'x'])], l2 = dong(d.cach + '.', wt, 12.6), n = Math.floor((day - q) / 16); if (l.length + l2.length <= n) l.push(...l2.map(t => [t, NAU_H, 'b'])); l.slice(0, n).forEach(([t, c, f], i) => tx(t, x + 12, q + 9 + i * 16, f === 'x' ? 12.8 : 12.6, c, { f })); zone('bi', x + 6, q0 - 2, w - 12, y + h - q0, () => monSheet(xem, this));
  }
  // từng con trong đội được gì từ duyên, hội và quê của nó
  tung(x, y, w, h, at) {
    const bt = at != null, dem = dem_(at), hs = dem ? .5 : 1, by = bt ? y + h - 54 : y + h - 6, gh = 34; panel(x, y, w, h, { r: 12 }); const xep = typeof choSheet === 'function', bw = xep ? 82 : 0; tx(vua(['Từng con được gì', 'Con nào được gì', 'Ai được gì'], w - 20 - bw - (xep ? 6 : 0), 16, 'd'), x + 12, y + 17, 16, RED, { f: 'd' }); const rh = (by - y - 32 - gh - 4) / 3, to = rh > 84, s1 = to ? 15 : 13, s2 = to ? 13.6 : 12.3, lh = to ? 18.5 : 14.6, dau = to ? 22 : 15.5, z = clamp(rh - 19, 28, to ? 54 : 42); let q = y + 32;
    // chật quá thì tên và chữ viết liền một mạch cho đủ chỗ
    const wt = w - Math.max(z, 38) - 35, n = Math.max(1, Math.floor((rh - 9 - dau) / lh)), n2 = Math.max(1, Math.floor((rh - 8) / lh)), T = S.team.map(id => sucCua(S, id, hs)), lien = S.team.some((id, i) => (rong_(T[i]) ? dong(goiY(id), wt, s2) : gonCua(T[i], wt, s2, 9)).length > n);
    S.team.forEach((id, i) => { const b = T[i], co = !rong_(b), X = x + 21 + Math.max(z, 38), ten = tenCo(id) + (lien ? ': ' : ''), wn = tw_(ten, s2), w2 = wt - (lien ? wn - tw_(ten, s2, 'b') : 0), l = co ? gonCua(b, w2, s2, lien ? n2 : n, lien ? ten : '') : dong((lien ? ten : '') + goiY(id), w2, s2).slice(0, lien ? n2 : n), d0 = lien ? 0 : dau, Y = q + (rh - 5 - d0 - l.length * lh) / 2; rr(x + 8, q, w - 16, rh - 5, 10, co ? '#fff6dd' : '#d9cfb9', co ? '#57a84c' : INK, co ? 2.4 : 1.8); { const Z = q + (rh - 5 - z - 7) / 2, a = tw_(CHO_H[i], 12) + 10; const F = x + 13 + Math.max(0, (a - z) / 2); matDoi(id, F, Z, z, { lw: 2, koCo: 1 }); rr(F + z / 2 - a / 2, Z + z - 8, a, 15, 6, '#2b5560', INK, 1.6); tx(CHO_H[i], F + z / 2, Z + z - .5, 12, '#fff', { al: 'center' }); } tx(ten, X, Y + (lien ? lh / 2 : dau / 2), lien ? s2 : s1, RED, { max: wt }); l.forEach((t, j) => { const k = lien && !j; tx(k ? t.slice(ten.length) : t, X + (k ? wn : 0), Y + d0 + lh * (j + .5), s2, co ? TIN_XANH : CHU_MO, { f: 'b' }); }); zone('sc' + i, x + 8, q - 1, w - 16, rh - 3, () => sucSheet(id, hs)); q += rh; });
    if (xep) { const X = x + w - 8 - bw; rr(X, y + 5, bw, 24, 9, isP('xcho') ? '#1f4650' : '#2b5560', INK, 2.2); tx('Xếp chỗ', X + bw / 2, y + 17, 13, '#fff', { al: 'center', max: bw - 8 }); zone('xcho', X - 4, y - 5, bw + 10, 41, () => choSheet()); }
    const B = sucBo(S), nd = B.ds.filter(d => d.l === 'duyen').length, nh = B.ds.length - nd; q = by - gh; rr(x + 8, q, w - 16, gh - 6, 9, dem ? '#e2dcf2' : '#dcebc4', dem ? '#5b3f8c' : '#57a84c', 2); ico(G, dem ? 'trang' : 'duyen', x + 13, q + 3, 22); tx(dem ? 'Đêm: duyên, hội còn một nửa' : nd + nh ? 'Đang có ' + nd + ' duyên, ' + nh + ' hội' : 'Xem duyên, hội và vùng', x + 41, q + (gh - 6) / 2, 12.8, dem ? '#46306e' : '#2d5b2f', { max: w - 76 }); mui(x + w - 34, q + 2); zone('dvh', x + 8, q - 2, w - 16, gh - 2, () => go(new DuyenScr(0, null, () => this)));
    if (bt) btn('fight', x + 10, by, w - 20, 46, at.canh ? 'Leo cành ' + at.canh : at.do ? 'Ra gặp nó' : dem_(at) ? 'Vào đêm' : 'Vào trận', () => vaoTran(at), { size: 17.5, f: 'd', c: dem_(at) || at.do ? '#5b3f8c' : RED });
  }
}
const dem_ = at => at && at.dem != null;
// nút nhỏ cạnh nút vào trận: thấy ngay đang mang gì và mấy con trong đội đang được duyên, hội, vùng giúp; chạm để đổi
function nutHanh(x, y, h, at, ve) {
  const w = 78, H1 = hoTro(S, at), z = 21, q = S.ht.q.map((k, i) => tuiQua(S)[i]), dem = dem_(at), l = dem ? [H1.qua[0] || null] : q, nc = S.team.filter(id => H1.rieng[id] && !rong_(H1.rieng[id])).length; rr(x, y + 4, w, h, 13, shade('#b98a3a', -.4), INK, 3); rr(x, y + (isP('hanh') ? 2 : 0), w, h, 13, '#f3e2b8', INK, 3); const Y = y + (isP('hanh') ? 2 : 0) + h / 2 - z - 1;
  for (let i = 0; i < 3; i++) { const X = x + 6 + i * (z + 1.5); if (l[i]) ico(G, l[i], X, Y, z); else rr(X + 4, Y + 4, z - 8, z - 8, 5, 'rgba(42,24,32,.12)', 'rgba(42,24,32,.35)', 1.5); } if (H1.bau) ico(G, H1.bau, x + 6, Y + z + 1.5, z); else ico(G, 'khoa', x + 8, Y + z + 4, z - 5);
  G.save(); if (!nc) G.globalAlpha = .45; ico(G, 'duyen', x + 30, Y + z + 2.5, 19); G.restore(); tx(nc + '/' + S.team.length, x + 50, Y + z + 12.5, 12.6, nc ? '#2d5b2f' : CHU_MO, { max: 25 });
  if (!S.tut.ht) { G.beginPath(); G.arc(x + w - 3, y + 2, 7, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 2; G.strokeStyle = INK; G.stroke(); } zone('hanh', x - 2, y - 3, w + 4, h + 8, () => go(new HanhScr(ve, at))); return w + 8;
}
