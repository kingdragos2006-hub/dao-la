// ===== Thân mật, hành trang, nút hành trang =====
// ---- hình riêng của mấy tờ này ---- cách nạp bảo vật, và mấy việc làm cho thú thân hơn
// bảo vật nạp bằng việc gì: chỉ hiện 1 biểu tượng nguồn nạp chính (bấm vào để đọc đủ câu)
const NAP_T = { kn: '{kn_}', trung: '{trung}', khac: '{len}', luot: '{luot}', guc: '{guc}' }, bhNap = d => NAP_T[d.nap] || '{kn_}';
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
const AI_H = { a: 'Một đồng đội còn đứng', A: 'Mọi đồng đội còn đứng', e: 'Một kẻ địch còn đứng', E: 'Mọi kẻ địch còn đứng', g: 'Một đồng đội đã gục, chưa có đồng đội nào gục thì chưa dùng được' };
const fxH = d => [...(d.cho || []), ...(d.gay || [])].map(e => FX[e[0]].ten + ': ' + lc(fxDu(e[0], FX[e[0]].muc && (e[2] || FX[e[0]].muc))) + '.').join(' ');
// thử món này lên từng con trong đội trên một trận nháp để ra đúng số máu, số khiên của trận sắp vào
function thuH(d, at) {
  if (S.team.length < 3) return ''; const i = at == null ? 0 : at, tr = tranOf(S, i), lu = tr.luat, l = lu && (d.hoi && lu.hoi != null || d.khien && lu.khien != null || d.no && lu.it != null) ? 'Luật ' + lu.ten + ' của trận này: ' + lc(lu.mo) + '.' : ''; if (!(d.hoi || d.khien || d.dung)) return l;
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
const nutMuaH = (k, x, y, w, h) => { const d = QUA[k], it = S.xu < d.gia, dis = it || (S.qua[k] || 0) >= QUA_CAP, dn = isP('mua') && !dis ? 3 : 0, cy = y + dn + (h - 5) / 2, so1 = '{xu}' + d.gia, w1 = tw_('+1', 19, 'd'), x0 = x + (w - w1 - 10 - bhW(so1, 16)) / 2, c = dis ? '#8f8a80' : '#3d8b57', why = it ? 'Chưa đủ xu, thắng trận là có xu và quà' : 'Kho đầy món này rồi'; rr(x, y + 5, w, h - 5, 13, shade(c, -.32), INK, 3); rr(x, y + dn, w, h - 5, 13, c, INK, 3); G.fillStyle = 'rgba(255,255,255,.2)'; G.beginPath(); G.roundRect(x + 7, y + dn + 4, w - 14, 4, 2); G.fill(); zone('mua', x - 2, y - 2, w + 4, h + 4, dis ? () => toast(why) : () => muaH(k), { snd: dis ? 'khong' : undefined, ten: 'Mua 1 ' + d.ten, cau: dis ? why : d.gia + ' xu', ic: 'xu' }); tx('+1', x0, cy, 19, '#fff', { f: 'd' }); bh(so1, x0 + w1 + 10, cy, 16, '#fff', { goi: 0 }); };
// k: q_... hoặc b_...; ht: màn hành trang đang mở (không có thì tờ chỉ để đọc và mua)
function monSheet(k0, ht) {
  let k = k0; const la = QUA[k] ? 1 : 0, at = ht ? ht.at : null, ds = la ? ht ? ht.xq : truocH(Q_IDS, q => S.qua[q] > 0) : truocH(B_IDS, b => bauMo(S, b)), sc = { y: 0 }, man = scr; let so_ = thuH(la ? QUA[k] : BAU[k], at);
  const doi = n => { k = ds[(ds.indexOf(k) + n + ds.length) % ds.length]; sc.y = 0; so_ = thuH(la ? QUA[k] : BAU[k], at); m.title = (la ? QUA : BAU)[k].ten; if (ht) { if (la) ht.xem = k; else ht.bx = k; } };
  const m = sheet(900, la ? 392 : 348, (la ? QUA : BAU)[k].ten, (x, y, w, h) => {
    const d = la ? QUA[k] : BAU[k], c = la ? S.qua[k] || 0 : 0, co = la ? c > 0 : bauMo(S, k), L = 152, lx = x + 14, day = y + h - 12, X = lx + L + 16, ww = x + w - 16 - X, wa = Math.floor((ww - 20) * .47), xb = X + wa + 20, wb = ww - wa - 20;
    tx(ds.indexOf(k) + 1 + '/' + ds.length, x + w - 146, y + 25, 13.5, CHU_MO, { al: 'right' }); ibtn('tt', x + w - 132, y + 9, 32, 'la-chay', () => doi(-1), '#2b6a78'); { const X1 = x + w - 87; ibtn('ts', X1, y + 9, 32, 'la-chay', () => doi(1), '#2b6a78'); rr(X1 + 3, y + 12 + (isP('ts') ? 2 : 0), 26, 26, 6, '#2b6a78'); G.save(); G.translate(X1 + 32, y + 9 + (isP('ts') ? 2 : 0)); G.scale(-32 / 34, 32 / 34); G.beginPath(); GLY['la-chay'](G); G.strokeStyle = '#fff'; G.lineWidth = 3.6; G.lineCap = G.lineJoin = 'round'; G.stroke(); G.restore(); }
    btn('htxem', x + w - 266, y + 8, 108, 34, 'Xem thử', () => { closeModal(); go(new XemHTScr(k, () => man)); }, { k: 'vua', chu: 1, c: '#2b6a78', size: 13.5 });
    // trái: hình, đang có mấy món, lời quê, nút
    veKhungVat(lx, y + 47, L, 94, la ? bacQua(k) : bacBau(k), la ? mauQua(k) : mauBau(k), { c2: (la ? QUA_STYLE[k] : BAU_STYLE[k]).c2, noi: 1, tat: !co, nen: co ? null : '#d9cfb9', r: 14, lw: 2.5, seed: ds.indexOf(k) + 1 }, (dy, sc) => {
      G.save(); if (!co) G.globalAlpha = .6; G.translate(lx + L / 2, y + 93 + dy); G.scale(sc, sc); ico(G, k, -40, -40, 80); G.restore();
    });
    if (!co) nhanChua(lx + L / 2, y + 128); else if (la) tx('×' + c, lx + L - 9, y + 128, 17, INK, { al: 'right', out: '#fff6dd', ow: 4 }); doanH(d.ta, lx, y + 147, L, 12.8, CHU_MO);
    if (la) { const o = ht ? S.ht.q.findIndex(q => q === k) : -1; nutMuaH(k, lx, day - 46, L, 46); if (ht && co) { if (S.ht.q.filter(q => q === k).length < Math.min(c, 1)) btn('qmang', lx, day - 100, L, 48, 'Mang vào ô ' + (ht.o + 1), () => { if (ht.bo(k)) toast(QUA[k].ten + ' đã vào túi'); }, { k: 'tui', chu: 1, size: 14 }); else { tick(lx + 2, day - 82, 20); ico(G, 'tui', lx + 28, day - 85, 26); tx('ô ' + (o + 1), lx + 60, day - 72, 15, TIN_XANH); goi(lx, day - 88, L, 32, 'Đang mang ở ô ' + (o + 1)); } } }
    else if (co && k !== bauDung(S) && ht) btn('bmang', lx, day - 50, L, 50, 'Mang', () => ht.bat(k), { k, chu: 1, size: 16 }); else if (co) { tick(lx + 2, day - 34, 18); tx(k === bauDung(S) ? 'Đang mang' : 'Có rồi', lx + 27, day - 25, 14, TIN_XANH); }
    else { const n = d.canh || d.mo, v = Math.min(n, d.canh ? S.tang : S.clear); bar(lx, day - 20, L, 18, v / n, '#e07b2f'); tx((d.canh ? 'Cành ' : 'Ải ') + v + '/' + n, lx + L / 2, day - 11, 12.6, '#fff', { al: 'center', out: INK, ow: 3 }); }
    cuonH(sc, X, y + 46, ww, h - 56, () => {
      const q0 = y + 48; let a = q0, b = q0; const dau = (t, X, q) => { tx(t, X, q + 8, 14.5, SAM_H); return 19; }, fx = fxH(d);
      if (!la) { a += dau('Nạp thế nào', X, a); a += doanH(d.cach + '.', X, a, wa) + 5; const z = Math.min(15, (wa - 4) / d.du - 3); for (let i = 0; i < d.du; i++) { G.beginPath(); G.arc(X + z / 2 + 1 + i * (z + 3), a + 8, z / 2, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 1.8; G.strokeStyle = INK; G.stroke(); } a += 20; a += doanH('Đủ ' + d.du + ' ' + d.dv + ' sẽ tự kích hoạt (không mất lượt) rồi nạp lại từ đầu.', X, a, wa) + 9; }
      a += dau(la ? 'Tác dụng' : 'Khi kích hoạt', X, a); a += doanH(moHT(d) + '.', X, a, wa, 14.5, INK, 'x') + 2; if (so_) a += doanH(so_, X, a, wa, 13, TIN_XANH); a += 9;
      if (la) {
        a += dau('Dùng cho ai', X, a); a += doanH(AI_H[d.to] + '.', X, a, wa) + 9;
        const l = truocH(Object.keys(ME).filter(id => ME[id] === k), id => S.own[id]); a += dau('Thú mê món này', X, a); a += doanH(l.length ? 'Cho ăn +' + THAN_DUOC.me + ' thân mật, thú khác +' + THAN_DUOC.an + '.' : 'Chưa thú nào mê, cho thú nào ăn cũng +' + THAN_DUOC.an + ' thân mật.', X, a, wa) + 5; const n = Math.max(1, Math.min(Math.max(4, l.length), Math.floor(wa / 56))), cw = wa / n, z = 38;
        l.forEach((id, i) => { const cx = X + (i % n + .5) * cw, Y = a + (i / n | 0) * 72, o = S.own[id]; mat(id, o ? o.evo : 0, cx - z / 2, Y, z, { toi: !o, lw: 2 }); if (!o) nhanChua(cx, Y + z - 2); lines(tenCo(id), cw - 3, 12, 'x').slice(0, 2).forEach((t, j) => tx(t, cx, Y + z + (o ? 9 : 14) + j * 13.5, 12, o ? INK : NHAT_H, { al: 'center' })); zone('mc' + i, cx - cw / 2, Y - 2, cw, 70, () => go(new Detail(id, () => man))); }); a += Math.ceil(l.length / n) * 72;
        b += dau('Kiếm ở đâu', xb, b); b += doanH('Mua ' + d.gia + ' xu một món, hoặc rơi khi thắng:', xb, b, wb) + 2; roiH().forEach(([t, v], i) => { if (i % 2 === 0) rr(xb - 4, b, wb + 6, 17.5, 5, 'rgba(168,106,58,.13)'); tx(t, xb, b + 8.7, 12.8, NAU_H, { f: 'b' }); tx(v, xb + wb - 3, b + 8.7, 12.8, INK, { al: 'right' }); b += 17.5; }); b += 3; b += doanH(roiDeH(k), xb, b, wb) + 9;
        b += dau('Mang và dùng', xb, b); b += doanH('Túi có ' + SO_O + ' ô. Mỗi lượt dùng một món, không mất lượt. Ban đêm chỉ mở ' + demO + ' ô.', xb, b, wb);
      } else {
        b += dau(co ? 'Đã mở' : 'Muốn có', xb, b); const n = d.canh || d.mo, con = n - (d.canh ? S.tang : S.clear); b += doanH(co ? bauDk(k) + ' là có, đã qua rồi.' : bauDk(k) + ' thì có, còn ' + con + (d.canh ? ' cành' : ' ải') + ' nữa.', xb, b, wb, 14.5, INK, 'x') + 9;
        b += dau('Kích hoạt tác dụng lên', xb, b); b += doanH(AI_H[d.to] + '.', xb, b, wb) + 9; b += dau('Mang và dùng', xb, b); b += doanH('Mỗi trận mang một bảo vật, cả đội dùng chung, không mất ô quà nào. Trong trận nó tự nạp, khỏi phải bấm. Ban đêm vẫn nạp như ban ngày.', xb, b, wb);
      }
      return Math.max(a, b) + 6;
    });
  }); openModal(m);
}

// ===== Thân mật: đường năm tim có mốc điểm và phần thưởng của duyên, dưới là hàng món để cho ăn, cuối là các cách khác. Con chưa có thì chỉ để đọc =====
function thanSheet(id) {
  let an = null, keo = null; const thuTu = truocH(Q_IDS, k => S.qua[k] > 0), co0 = S.own[id], kD = duyenCua(id).find(k => DUYEN[k].t === 'than'), DD = kD && DUYEN[kD], kia = DD && DD.c.find(c => c !== id), M = DK.than.moc, D = THAN_DUOC, max = THAN_MOC.length;
  openModal(sheet(840, Math.min(H - 12, 408), tenThu(id, co0 ? co0.evo : 0), (x, y, w, h) => {
    const o = S.own[id], n = o ? soTim(o) : 0, tm = o ? o.tm || 0 : 0, cao = h > 370, a = cao ? 150 : 124, X0 = x + 15, X = X0 + a + 18, we = x + w - 16 - X, bac = kD ? bacDuyen(S, kD) : 0;
    const hitThu = (mx, my) => mx >= X0 - 12 && mx <= X0 + a + 12 && my >= y + 40 && my <= y + 64 + a;
    const choAnMon = k => {
      const c = S.qua[k] || 0; if (!c) return monSheet(k, null); if (n >= max) return toast('Nó no và thân hết mức rồi');
      const cu = chupBo(S), r = choAn(S, id, k); if (!r) return; commit(); an = { t: now }; nudge(900); sfx(r.tim ? 'tim' : 'an'); TG.keu(id, { tre: r.tim ? .75 : .5, v: .8 }); burst(X0 + a / 2, y + 52 + a * .3, r.me ? 16 : 8, { c: ['#e4574c', '#ffb5ae'], up: 90, v: 80, g: -20 }); const l = moiBo(S, cu); toast(l.length ? l[0].s : (r.me ? 'Trúng món mê, +' : '+') + r.n + ' thân mật' + (r.tim ? ', thêm một tim' : ''));
    };
    // đầu tờ: nấc đang có; bên phải là duyên đếm tim và con kia
    const xt = x + 32 + tw_(tenCo(id), 21, 'd'), xr = x + w - 54; if (o) tx(n >= max ? THAN_TEN[n] + ', thân hết mức' : THAN_TEN[n], xt, y + 27, 14.5, NAU_H, { max: xr - xt - (kD ? 190 : 0) });
    if (kD) { const nk = S.own[kia] ? soTim(S.own[kia]) : 0, wd = Math.min(xr - xt - 10 - (o ? 120 : 0), tw_(DD.ten, 13.5) + 112), xd = xr - wd; rr(xd, y + 9, wd, 34, 17, '#efe1c0', bac ? '#57a84c' : '#b9aa88', 2); ico(G, 'duyen', xd + 7, y + 13, 25); tx(DD.ten, xd + 37, y + 26, 13.5, INK, { max: wd - 110 }); bh(S.own[kia] ? '{mau}' + nk : '{chua}', xd + wd - 40, y + 26, 13.5, INK, { al: 'right', goi: 0 }); matDoi(kia, xd + wd - 34, y + 11, 30, { lw: 2, koCo: 1 }); goi(xd, y + 6, wd, 40, 'Duyên ' + DD.ten + ' với ' + tenCo(kia), 'Tính theo con ít tim hơn.' + (S.own[kia] ? ' ' + tenCo(kia) + ' đang có ' + nk + ' tim.' : ' Còn thiếu ' + tenCo(kia) + '.'), 'duyen'); }
    // trái: mặt nó và món nó mê
    const khHit = keo && hitThu(keo.x, keo.y);
    if (keo) { G.save(); if (!khHit) G.setLineDash([6, 4]); rr(X0 - 4, y + 48, a + 8, a + 8, 16, khHit ? 'rgba(240,180,46,.22)' : null, GOLD, khHit ? 4.5 : 2.5); G.restore(); }
    rr(X0, y + 52, a, a, 14, o ? EL[SPECIES[id].el].l : '#b9c4bd', khHit ? GOLD : INK, khHit ? 4 : 3); G.save(); G.beginPath(); G.roundRect(X0 + 2, y + 54, a - 4, a - 4, 12); G.clip(); const nay = an ? Math.abs(Math.sin((now - an.t) * .012)) * 10 * Math.max(0, 1 - (now - an.t) / 700) : 0; if (!o) G.globalAlpha *= .6; drawArt(G, id, o ? o.evo : 0, X0 + a * .05, y + 52 + a * .06 - nay, a * .9); G.restore(); if (!o) nhanChua(X0 + a / 2, y + 52 + a - 14);
    { const Y = y + 52 + a + 10, hm = y + h - 14 - Y, doc = hm > 116, zz = doc ? Math.min(hm - 66, a - 50, 92) : Math.min(hm - 12, a * .5, 66), l = lines(QUA[ME[id]].ten, doc ? a - 12 : a - zz - 20, 13.5, 'x').slice(0, 3); veKhungVat(X0, Y, a, hm, bacQua(ME[id]), mauQua(ME[id]), { c2: '#e4574c', gon: 1, chu: 1, r: 13, seed: 3 }, () => { if (doc) { const cx = X0 + a / 2, q = Y + (hm - zz - l.length * 17 - 26) / 2; ico(G, ME[id], cx - zz / 2, q, zz); l.forEach((t, i) => tx(t, cx, q + zz + 12 + i * 17, 13.5, INK, { al: 'center' })); bh('{than}+' + D.me, cx, q + zz + 14 + l.length * 17, 15, SAM_H, { al: 'center', goi: 0 }); } else { ico(G, ME[id], X0 + 7, Y + (hm - zz) / 2, zz); const y1 = Y + hm / 2 - l.length * 8.5 - 10; l.forEach((t, i) => tx(t, X0 + zz + 14, y1 + 8 + i * 17, 13.5, INK, { max: a - zz - 18 })); bh('{than}+' + D.me, X0 + zz + 12, y1 + 12 + l.length * 17 + 4, 14.5, SAM_H, { goi: 0 }); } }); zone('me', X0, Y, a, hm, () => monSheet(ME[id], null)); datTen('Mê nhất: ' + QUA[ME[id]].ten, 'Cho ăn món này +' + D.me + ' thân mật', ME[id]); }
    // đường tim: tô tới đúng số điểm đang có. Dưới tim là mốc điểm, dưới nữa là phần duyên được thêm ở mốc đó
    const zt = cao ? 42 : 36, y1 = y + 74, xa = X + 16, buoc = (we - 16 - zt / 2 - 2) / max, nx = i => xa + buoc * i, i0 = n >= max ? max : n + (tm - (n ? THAN_MOC[n - 1] : 0)) / (THAN_MOC[n] - (n ? THAN_MOC[n - 1] : 0)); rr(xa - 8, y1 - 7, nx(max) - xa + 8, 14, 7, '#cdbb93', INK, 2.4); if (o) rr(xa - 6, y1 - 5, Math.max(10, nx(i0) - xa + 6), 10, 5, '#e4574c');
    for (let i = 0; i <= max; i++) { const cx = nx(i), du = o && n >= i, ke = o && n === i - 1, b = kD ? M.indexOf(i) : -1; if (i) { G.beginPath(); G.arc(cx, y1, zt * .62, 0, 7); G.fillStyle = du ? '#ffe1da' : ke ? '#fff0c4' : '#efe3c6'; G.fill(); G.lineWidth = 2.6; G.strokeStyle = ke ? '#c98412' : INK; G.stroke(); G.save(); if (!du) G.globalAlpha *= .3; ico(G, 'tim', cx - zt * .42, y1 - zt * .4, zt * .84); G.restore(); tx(ke ? tm + '/' + THAN_MOC[i - 1] : THAN_MOC[i - 1], cx, y1 + zt * .62 + 11, ke ? 14.5 : 13, ke ? SAM_H : du ? '#8a7460' : NAU_H, { al: 'center' }); goi(cx - buoc * .45, y1 - zt * .7, buoc * .9, zt * 1.4 + 18, i + ' tim: ' + THAN_TEN[i], du ? 'Đã tới' : ke ? 'Còn ' + (THAN_MOC[i - 1] - tm) + ' điểm' : THAN_MOC[i - 1] + ' điểm', 'tim'); }
      if (b >= 0) { const t = bhHK[DD.k](so(DD.h[b])), on = bac > b, fs = cao ? 15 : 13.5, wc = Math.min(bhW(t, fs) + 14, buoc * 2 - 6), xc = clamp(cx - wc / 2, X - 2, x + w - 14 - wc), Y = y1 + zt * .62 + 23; rr(xc, Y, wc, fs + 12, 9, on ? '#dcebc4' : '#efe3c6', on ? '#57a84c' : '#b9aa88', on ? 2.4 : 1.6); G.save(); if (!on) G.globalAlpha *= .85; bh(t, xc + 7, Y + fs / 2 + 6, fs, on ? TIN_XANH : NAU_H, { max: wc - 13, cau: 'Duyên bậc ' + (b + 1) + ': ' + lc(HK[DD.k](so(DD.h[b]))) + (on ? ', đang có' : i <= n && o ? S.own[kia] ? ', chờ ' + tenCo(kia) : ', thiếu ' + tenCo(kia) : '') }); G.restore(); } }
    if (!kD) tx('Thú này chưa có duyên tính theo tim thân mật.', X, y1 + zt * .62 + 36, 13.5, CHU_MO, { f: 'b', max: we });
    // các cách khác để thân hơn
    const hk = n >= max && o ? 0 : 34, yk = y + h - 12 - hk + 4, q = y1 + zt * .62 + (cao ? 62 : 56), C = [['{cup}', D.thang, 'Thắng trận'], ['{thua}', D.thua, 'Thua trận'], ['{tui}', D.qua, 'Ăn quà trong trận'], ['{tron}{tich}', D.up, 'Úp được nó khi trốn tìm'], ['{tron}{thoat}', D.thoat, 'Để nó chạy thoát khi trốn tìm']];
    if (hk) { rr(X, yk, we, hk - 4, 11, '#efe1c0'); ico(G, 'i_than', X + 7, yk + 4, 22); goi(X, yk, 36, hk - 4, 'Cách khác để thân hơn'); const ws = C.map(k => bhW(k[0] + '+' + k[1], 14.5)), khe = (we - 44 - ws.reduce((a, b) => a + b, 0)) / C.length; let A = X + 38 + khe / 2; C.forEach(([k, v, t], i) => { bh(k + '+' + v, A, yk + (hk - 4) / 2, 14.5, INK, { cau: t + ' +' + v }); A += ws[i] + khe; }); }
    const hf = yk - q - 6; if (!o) { rr(X, q, we, hf, 12, '#efe1c0'); const Y = q + hf / 2; ico(G, 'i_chua', X + 16, Y - 20, 40); const l = lines(where(id) + '.', we - 86, 15, 'x').slice(0, 3); l.forEach((t, i) => tx(t, X + 70, Y + (i - (l.length - 1) / 2) * 21, 15, INK)); return; }
    // tám món một hàng, chạm hoặc kéo thả vào mặt thú để ăn
    const cw = (we - 42) / 8, coTen = hf > 128; thuTu.forEach((k, i) => { const A = X + i * (cw + 6), c = S.qua[k] || 0, me = ME[id] === k, z = Math.min(cw - 14, hf - (coTen ? 82 : 46), 58), no_ = n >= max;
      veKhungVat(A, q, cw, hf, bacQua(k), me ? '#e4574c' : mauQua(k), { c2: QUA_STYLE[k].c2, gon: 1, chu: 1, tat: !c, nen: c ? null : '#d9cfb9', vien: me ? '#e4574c' : INK, lw: me ? 3.5 : 2, r: 12, seed: i + 12 }, (dy) => {
        G.save(); if (!c || no_ || keo && keo.k === k) G.globalAlpha = .55; ico(G, k, A + (cw - z) / 2, q + 21 + (hf - (coTen ? 82 : 46) - z) / 2 + dy, z); G.restore();
      });
      if (me && c) rr(A, q, cw, hf, 12, null, '#e4574c', 3.2);
      tx('×' + c, A + cw - 6, q + 13, 14.5, c ? INK : NHAT_H, { al: 'right', out: c ? '#fff6dd' : '#d9cfb9', ow: 4 }); if (me) ico(G, 'tim', A + 3, q + 3, 20); if (!no_) bh('{than}+' + (me ? D.me : D.an), A + cw / 2, q + hf - 14, 14, c ? me ? SAM_H : TIN_XANH : NHAT_H, { al: 'center', goi: 0, max: cw - 8 }); if (coTen) { const l = lines(QUA[k].ten, cw - 5, 12, 'x').slice(0, 2); l.forEach((t, j) => tx(t, A + cw / 2, q + hf - 43 + (j - (l.length - 1) / 2) * 13.5, 12, c ? INK : NHAT_H, { al: 'center' })); }
      const opt = c && !no_ ? { drag: (v, mx, my) => { if (v === 'start') { keo = { k, x: mx, y: my, z: Math.max(z, 48) }; sfx('chon', { v: .5 }); return; } if (v === 'move') { if (keo) { keo.x = mx; keo.y = my; } return; } const d = keo; keo = null; if (v === 'end' && d && hitThu(mx, my)) choAnMon(d.k); } } : {};
      zone('an' + k, A - 2, q - 2, cw + 4, hf + 4, () => choAnMon(k), opt); datTen(QUA[k].ten, c ? (me ? 'Món nó mê. ' : '') + 'Chạm hoặc kéo thả vào mặt thú để cho ăn (+' + (me ? D.me : D.an) + ' thân mật)' : 'Chưa có, chạm để xem chỗ kiếm', k); });
    if (keo) { G.save(); G.translate(keo.x, keo.y); G.rotate(-.08); rr(-keo.z / 2 - 4, -keo.z / 2 - 4, keo.z + 8, keo.z + 8, 14, '#fff6dd', GOLD, 3); ico(G, keo.k, -keo.z / 2, -keo.z / 2, keo.z); G.restore(); }
  }));
}

// ===== Hành trang: ba ô quà, một bảo vật; bên phải là từng con trong đội đang được gì =====
class HanhScr {
  constructor(ve, at) { this.name = 'hanh'; this.ve = ve; this.at = at; const i = S.ht.q.findIndex(k => !k); this.o = i < 0 ? 0 : i; this.xem = S.ht.q[0] || Q_IDS[0]; this.xq = truocH(Q_IDS, k => S.qua[k] > 0); this.keo = null; this.oQua = []; this.oBau = null; this.oDoi = []; if (!S.tut.ht) { S.tut.ht = 1; commit(); } }
  // bỏ món k vào ô đang chọn; mang bảo vật k
  bo(k, o = this.o) { const c = S.qua[k] || 0, dang = S.ht.q.filter((q, j) => q === k && j !== o).length; if (dang >= c) { const cu = S.ht.q.findIndex((q, j) => q === k && j !== o); if (cu >= 0 && o !== this.o) { [S.ht.q[cu], S.ht.q[o]] = [S.ht.q[o], S.ht.q[cu]]; commit(); sfx('lat'); return true; } toast('Chỉ có ' + c + ' món này, đã mang hết'); return false; } S.ht.q[o] = k; const s = S.ht.q.findIndex(q => !q); if (s >= 0) this.o = s; commit(); sfx('chon'); return true; }
  bat(k) { this.bx = k; if (!bauMo(S, k)) return monSheet(k, this); S.ht.b = k; commit(); sfx('deo'); }
  dichO(ds, x, y, p = 10) { for (let i = 0; i < ds.length; i++) { const o = ds[i]; if (o && x >= o[0] - p && x <= o[0] + o[2] + p && y >= o[1] - p && y <= o[1] + o[3] + p) return i; } return -1; }
  keoHT(v, l, k, tu, x, y, z) {
    if (v === 'start') { this.keo = { l, k, tu, x, y, z: Math.min(Math.max(z, 46), 72) }; if (l === 'q' || l === 'qo') this.xem = k; else if (l === 'b') this.bx = k; sfx('chon', { v: .5 }); return; }
    if (v === 'move') { if (this.keo) { this.keo.x = x; this.keo.y = y; } return; }
    const d = this.keo; this.keo = null; if (v !== 'end' || !d) return;
    if (d.l === 'q' || d.l === 'qo') {
      const j = this.dichO(this.oQua, x, y, 12);
      if (j >= 0) {
        if (d.l === 'qo') { if (j !== d.tu) { [S.ht.q[d.tu], S.ht.q[j]] = [S.ht.q[j], S.ht.q[d.tu]]; this.o = j; commit(); sfx('lat'); } }
        else { const c = S.qua[d.k] || 0, dang = S.ht.q.filter((q, m) => q === d.k && m !== j).length; if (dang >= c) { const cu = S.ht.q.findIndex((q, m) => q === d.k && m !== j); if (cu >= 0) { [S.ht.q[cu], S.ht.q[j]] = [S.ht.q[j], S.ht.q[cu]]; this.o = j; commit(); sfx('lat'); toast('Chuyển ' + QUA[d.k].ten + ' sang ô ' + (j + 1)); } else toast('Chỉ có ' + c + ' món này, đã mang hết'); } else { S.ht.q[j] = d.k; this.o = j; commit(); sfx('chon'); toast(QUA[d.k].ten + ' vào ô ' + (j + 1)); } }
      } else if (d.l === 'qo' && this.oQua[d.tu] && y > this.oQua[d.tu][1] + this.oQua[d.tu][3] + 18) { S.ht.q[d.tu] = ''; commit(); sfx('lat'); toast('Đã bỏ ' + QUA[d.k].ten + ' khỏi ô ' + (d.tu + 1)); }
    } else if (d.l === 'b' && this.oBau) {
      const [bx, by, bw, bh] = this.oBau; if (x >= bx - 12 && x <= bx + bw + 12 && y >= by - 12 && y <= by + bh + 18) { this.bat(d.k); toast('Đang mang ' + BAU[d.k].ten); }
    } else if (d.l === 't') {
      const j = this.dichO(this.oDoi, x, y, 6); if (j >= 0 && j !== d.tu) { doiCho(S, d.tu, j); commit(); sfx('lat'); toast(tenCo(d.k) + ' đổi sang ' + lc(CHO_TEN[j])); }
    }
  }
  veKeo() {
    const k = this.keo; if (!k) return; G.save(); G.translate(k.x, k.y); G.rotate(-.05); G.globalAlpha = .95;
    if (k.l === 't') { const z = k.z; glowBox(-z / 2, -z / 2, z, z, GOLD); matDoi(k.k, -z / 2, -z / 2, z, { v: GOLD, lw: 4 }); }
    else { const z = k.z; glowBox(-z / 2 - 4, -z / 2 - 4, z + 8, z + 8, GOLD); rr(-z / 2 - 4, -z / 2 - 4, z + 8, z + 8, 14, '#fff6dd', GOLD, 3.5); ico(G, k.k, -z / 2, -z / 2, z); }
    G.restore();
  }
  draw() {
    drawScene(G, 'nom', 0, 0, W, H); G.fillStyle = 'rgba(12,47,58,.78)'; G.fillRect(0, 0, W, H); const at = this.at, dem = at && at.dem != null; thanh('Hành trang', () => go(this.ve()), ['xu']); const y = 48, h = H - y - 10, g = 8, w1 = (W - 20 - g * 2) * .4, w2 = (W - 20 - g * 2) * .265, w3 = W - 20 - g * 2 - w1 - w2;
    this.oQua = []; this.oBau = null; this.oDoi = [];
    this.tui(10, y, w1, h, dem); this.bau(10 + w1 + g, y, w2, h); this.tung(10 + w1 + w2 + g * 2, y, w3, h, at);
    if (this.keo) this.veKeo();
  }
  /* Hai cột đầu cùng một nhịp: trên là đang mang gì, giữa là món đang xem, dưới là kho để chọn */
  tui(x, y, w, h, dem) {
    panel(x, y, w, h, { r: 12 }); const t = tuiQua(S), dau = t.findIndex(Boolean), { z, y1, y2, y3, ch, cao } = this.nhip(y, h), K = this.keo, kQ = K && (K.l === 'q' || K.l === 'qo');
    S.ht.q.forEach((k, i) => {
      const X = x + 12 + i * (z + 9), on = this.o === i, co = t[i], khoa = dem && dau >= 0 && i !== dau; this.oQua[i] = [X, y1, z, z];
      const hit = kQ && !khoa && this.dichO([this.oQua[i]], K.x, K.y, 12) === 0, dim = K && K.l === 'qo' && K.tu === i;
      if (kQ && !khoa) { G.save(); if (!hit) G.setLineDash([5, 4]); rr(X - 3, y1 - 3, z + 6, z + 6, 15, hit ? 'rgba(240,180,46,.22)' : null, GOLD, hit ? 4 : 2.2); G.restore(); }
      rr(X, y1, z, z, 13, khoa ? '#cdc6de' : co ? '#fff6dd' : '#e2d6bb', hit || on ? GOLD : INK, hit || on ? 5 : 2.5);
      if (k && co && !khoa) {
        veKhungVat(X, y1, z, z, bacQua(k), mauQua(k), { c2: QUA_STYLE[k].c2, on: hit || on, gon: 1, r: 13, seed: i + 1 }, (dy, sc) => {
          G.save(); if (dim) G.globalAlpha = .4; G.translate(X + z / 2, y1 + z / 2 + dy); G.scale(sc, sc); ico(G, k, -z * .4, -z * .4, z * .8); G.restore();
        });
      } else {
        if (k) { G.save(); if (!co || khoa || dim) G.globalAlpha = .4; ico(G, k, X + z * .1, y1 + z * .1, z * .8); G.restore(); if (!co) tx('×0', X + z - 7, y1 + z - 11, 14.5, RED, { al: 'right', out: '#fff', ow: 4 }); } else if (!khoa) tx('+', X + z / 2, y1 + z / 2, 28, '#a4957a', { al: 'center' }); if (khoa) { ico(G, 'khoa', X + z / 2 - 13, y1 + z / 2 - 13, 26); ico(G, 'trang', X + z - 21, y1 + 3, 18); }
      }
      if (on && k && !khoa) { const cx = X + z - 3, cy = y1 + 4; G.beginPath(); G.arc(cx, cy, 9.5, 0, 7); G.fillStyle = '#7b6a5c'; G.fill(); G.lineWidth = 2; G.strokeStyle = INK; G.stroke(); G.beginPath(); G.moveTo(cx - 3.5, cy - 3.5); G.lineTo(cx + 3.5, cy + 3.5); G.moveTo(cx + 3.5, cy - 3.5); G.lineTo(cx - 3.5, cy + 3.5); G.lineWidth = 2.6; G.lineCap = 'round'; G.strokeStyle = '#fff'; G.stroke(); }
      const opt = k && !khoa ? { drag: (v, mx, my) => this.keoHT(v, 'qo', k, i, mx, my, z * .8) } : {};
      zone('qo' + i, X - 3, y1 - 4, z + 7, z + 8, () => { if (on && k) { S.ht.q[i] = ''; commit(); sfx('lat'); } else { this.o = i; if (k) this.xem = k; } }, opt); datTen('Ô quà ' + (i + 1) + (k ? ': ' + QUA[k].ten : ', đang trống'), khoa ? 'Ban đêm túi quà chỉ mở ' + demO + ' ô' : on && k ? 'Chạm lần nữa hoặc kéo ra ngoài để bỏ món ra' : 'Chọn ô rồi chạm hoặc kéo thả món bên dưới vào đây', k || 'tui');
    });
    // công tắc: tự đánh có được dùng quà không
    { const on = S.opt.tq !== 0, X3 = x + 12 + 3 * (z + 9), sw = Math.min(60, x + w - 12 - X3), X = X3 + (x + w - 10 - X3 - sw) / 2, zi = Math.min(27, z * .46), hs = Math.min(z - zi - 4, 31), Y = y1 + zi + 4; G.save(); if (!on) G.globalAlpha *= .5; ico(G, 'i_tu', X + 2, y1 - 1, zi); ico(G, 'tui', X + sw - zi - 2, y1 - 1, zi); G.restore(); rr(X, Y, sw, hs, hs / 2, on ? '#57a84c' : '#a69a88', INK, 2.6); G.beginPath(); G.arc(on ? X + sw - hs / 2 : X + hs / 2, Y + hs / 2, hs / 2 - 4, 0, 7); G.fillStyle = '#fff'; G.fill(); G.lineWidth = 2.2; G.strokeStyle = INK; G.stroke(); zone('tq', X - 5, y1 - 6, sw + 10, z + 11, () => { S.opt.tq = on ? 0 : 1; commit(); }); datTen('Tự đánh dùng quà', on ? 'Đang bật' : 'Đang tắt', 'i_tu'); }
    // món đang xem + nút xem thử hiệu ứng + nút mua
    const d = QUA[this.xem], bw = 96, pw = 42, wt = w - bw - pw - 34, wn = Math.min(tw_(d.ten, 15), wt - 24); G.fillStyle = 'rgba(42,24,32,.14)'; G.fillRect(x + 12, y2 - 6, w - 24, 2); tx(d.ten, x + 12, y2 + 11, 15, RED, { max: wt - 24 }); nutIH(x + 12 + wn + 16, y2 + 11); bh(bhHT(d), x + 12, y2 + 35, 18, INK, { max: wt }); zone('qi', x + 6, y2 - 3, wt + 10, 51, () => monSheet(this.xem, this)); datTen(d.ten, moHT(d) + '. Chạm để đọc kỹ', this.xem);
    { const px = x + w - bw - pw - 14, py = y2 + 2, dn = isP('qxem') ? 2 : 0; rr(px, py + 4, pw, 40, 11, '#1a424d', INK, 2.5); rr(px, py + dn, pw, 40, 11, '#2b6a78', INK, 2.5); ico(G, 'i_vua', px + 9, py + 8 + dn, 24); zone('qxem', px - 2, py - 2, pw + 4, 48, () => go(new XemHTScr(this.xem, () => this)), { ten: 'Xem thử ' + d.ten, cau: 'Xem trước hiệu ứng của ' + d.ten + ' ngay trên sân đấu', ic: 'i_vua' }); }
    nutMuaH(this.xem, x + w - bw - 10, y2, bw, 47);
    const cw = (w - 24 - 18) / 4; this.xq.forEach((k, i) => {
      const X = x + 12 + (i % 4) * (cw + 6), Y = y3 + (i / 4 | 0) * (ch + 6), c = S.qua[k] || 0, on = this.xem === k, co = ch > 100, iz = Math.min(co ? ch - 62 : ch - 8, cw * .7, 78), nen = c ? '#ecdcb8' : '#d3c9b3', dim = K && K.l === 'q' && K.k === k;
      veKhungVat(X, Y, cw, ch, bacQua(k), mauQua(k), { c2: QUA_STYLE[k].c2, gon: 1, chu: 1, tat: !c, nen: c ? null : nen, vien: on ? RED : INK, lw: on ? 3.5 : 2, r: 11, seed: i + 10 }, (dy) => {
        G.save(); if (!c || dim) G.globalAlpha = .55; ico(G, k, co ? X + (cw - iz) / 2 : X + 6, (co ? Y + 22 + (ch - 58 - iz) / 2 : Y + (ch - iz) / 2) + dy, iz); G.restore();
      });
      if (on && c) rr(X, Y, cw, ch, 11, null, RED, 3.2);
      if (co) lines(QUA[k].ten, cw - 6, 12.5, 'x').slice(0, 2).forEach((t, i, a) => tx(t, X + cw / 2, Y + ch - 19 + (i - (a.length - 1) / 2) * 14, 12.5, c ? INK : NHAT_H, { al: 'center' })); tx('×' + c, X + cw - 7, co ? Y + 14 : Y + ch - 13, cao ? 17 : 15, c ? INK : NHAT_H, { al: 'right', out: c ? '#fff6dd' : nen, ow: 4 });
      const opt = c ? { drag: (v, mx, my) => this.keoHT(v, 'q', k, -1, mx, my, iz) } : {};
      zone('qk' + k, X - 2, Y - 2, cw + 4, ch + 4, () => { this.xem = k; if (!c) return monSheet(k, this); this.bo(k); }, opt); datTen(QUA[k].ten, moHT(QUA[k]) + (c ? '. Kéo thả lên ô quà để xếp nhanh' : '. Chưa có, chạm để xem chỗ kiếm'), k);
    });
  }
  nhip(y, h) { const cao = h > 380, z = Math.min(cao ? 84 : clamp(h * .215, 54, 64), ((W - 36) * .4 - 104) / 3 - 9), y1 = y + 12, y2 = y1 + z + (cao ? 18 : 13), y3 = y2 + (cao ? 60 : 54); return { cao, z, y1, y2, y3, ch: (y + h - 10 - y3 - 6) / 2 }; }
  bau(x, y, w, h) {
    panel(x, y, w, h, { r: 12 }); const cur = bauDung(S), xem = this.bx && !bauMo(S, this.bx) ? this.bx : cur || this.bx || B_IDS[0], d = BAU[xem], mo = bauMo(S, xem), { z, y1, y2, y3, ch, cao } = this.nhip(y, h), K = this.keo, kB = K && K.l === 'b';
    this.oBau = [x + 12, y1, w - 24, z]; const hitB = kB && K.x >= x && K.x <= x + w && K.y >= y1 - 12 && K.y <= y1 + z + 18;
    if (kB) { G.save(); if (!hitB) G.setLineDash([5, 4]); rr(x + 9, y1 - 3, z + 6, z + 6, 15, hitB ? 'rgba(240,180,46,.22)' : null, GOLD, hitB ? 4 : 2.2); G.restore(); }
    veKhungVat(x + 12, y1, z, z, bacBau(xem), mauBau(xem), { c2: BAU_STYLE[xem].c2, on: hitB, noi: 1, tat: !mo, nen: mo ? null : '#cfc7b4', r: 13, lw: 2.5, seed: 5 }, (dy, sc) => {
      G.save(); if (!mo) G.globalAlpha = .45; G.translate(x + 12 + z / 2, y1 + z / 2 + dy); G.scale(sc, sc); ico(G, xem, -z * .42, -z * .42, z * .84); G.restore();
    });
    if (!mo) ico(G, 'khoa', x + 12 + z - 25, y1 + z - 26, 24);
    const X1 = x + z + 23, wn = x + w - 12 - X1, l = lines(d.ten, wn, 15.5, 'x').slice(0, 3), lh = 19, yn = y1 + (z - l.length * lh) / 2; l.forEach((t, i) => tx(t, X1, yn + lh * (i + .5), 15.5, mo ? RED : NHAT_H, { max: wn - (i === l.length - 1 ? 24 : 0) })); nutIH(Math.min(X1 + tw_(l[l.length - 1], 15.5) + 17, x + w - 20), yn + lh * (l.length - .5));
    // nạp bằng gì, đủ mấy lần thì kích hoạt làm gì + nút xem thử hiệu ứng bảo vật
    const pbx = x + w - 48, pby = y2 + 3, pbw = 38;
    G.fillStyle = 'rgba(42,24,32,.14)'; G.fillRect(x + 12, y2 - 6, w - 24, 2); if (mo) { const napS = bhNap(d), nw = bhW(napS, 17); bh(napS, x + 12, y2 + 11, 17, NAU_H, { goi: 0 }); const a = x + 12 + nw + 8, n = d.du, r = Math.min(5.5, (pbx - 6 - a) / n / 2 - 1); if (r >= 2.2) for (let i = 0; i < n; i++) { G.beginPath(); G.arc(a + r + i * (r * 2 + 2), y2 + 11, r, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 1.5; G.strokeStyle = INK; G.stroke(); } } else { const n = d.canh || d.mo, v = Math.min(n, d.canh ? S.tang : S.clear), t = v + '/' + n; bh((d.canh ? '{da}' : '{khoa}') + t, x + 12, y2 + 11, 15, SAM_H, { goi: 0 }); tx(d.canh ? 'Cành ' + d.canh : 'Ải ' + STAGES[d.mo - 1].ten, x + 22 + bhW('{da}' + t, 15), y2 + 11, 13.5, SAM_H, { f: 'b', max: pbx - 26 - bhW('{da}' + t, 15) }); }
    muiSang(x + 21, y2 + 35, '#c98412', .9); bh(bhHT(d), x + 36, y2 + 35, 17.5, INK, { max: pbx - x - 42 }); zone('bi', x + 6, y1 - 4, w - 12, y3 - y1 - 2, () => monSheet(xem, this)); datTen(d.ten, (mo ? '' : bauDk(xem) + ' thì có. ') + d.cach + '. Đủ ' + d.du + ' ' + d.dv + ' thì ' + lc(moHT(d)), xem);
    { const dn = isP('bxem') ? 2 : 0; rr(pbx, pby + 4, pbw, 38, 10, '#1a424d', INK, 2.5); rr(pbx, pby + dn, pbw, 38, 10, '#2b6a78', INK, 2.5); ico(G, 'i_vua', pbx + 8, pby + 7 + dn, 22); zone('bxem', pbx - 2, pby - 2, pbw + 4, 46, () => go(new XemHTScr(xem, () => this)), { ten: 'Xem thử ' + d.ten, cau: 'Xem trước hiệu ứng bị động của ' + d.ten + ' ngay trên sân đấu', ic: 'i_vua' }); }
    truocH(B_IDS, k => bauMo(S, k)).forEach((k, i) => {
      const cot = i < 3 ? 3 : 2, cw = (w - 24 - (cot - 1) * 6) / cot, X = x + 12 + (i < 3 ? i : i - 3) * (cw + 6), Y = y3 + (i < 3 ? 0 : ch + 6), m = bauMo(S, k), on = k === cur, ten = ch > 100, lt = ten ? lines(BAU[k].ten, cw - 6, 12.5, 'x') : [], ht = lt.length * 14, iz = Math.min(ch - (ten ? ht + 18 : 10), cw - 12, 76), dim = kB && K.k === k;
      veKhungVat(X, Y, cw, ch, bacBau(k), mauBau(k), { c2: BAU_STYLE[k].c2, on, gon: 1, chu: 1, tat: !m, nen: m ? null : '#cfc7b4', vien: xem === k ? RED : INK, lw: xem === k ? 3.5 : 2, r: 11, seed: i + 40 }, (dy, sc) => {
        G.save(); if (!m || dim) G.globalAlpha = .45; G.translate(X + cw / 2, Y + (ch - (ten ? ht + 6 : 0)) / 2 + dy); G.scale(sc, sc); ico(G, k, -iz / 2, -iz / 2, iz); G.restore();
      });
      if (!on && xem === k && m) rr(X, Y, cw, ch, 11, null, RED, 3.2);
      lt.forEach((t, j) => tx(t, X + cw / 2, Y + ch - 7 - ht + 14 * (j + .5), 12.5, m ? INK : NHAT_H, { al: 'center', max: cw - 6 }));
      if (on) tick(X + cw - 17, Y - 3, 18); if (!m) { const n = BAU[k].canh || BAU[k].mo, v = Math.min(n, BAU[k].canh ? S.tang : S.clear), t = v + '/' + n, wt = tw_(t, 12.5) + 28, Y1 = ten ? Y + 5 : Y + ch - 23; rr(X + cw - wt - 4, Y1, wt, 19, 8, INK); ico(G, 'khoa', X + cw - wt - 1, Y1 + 1.5, 16); tx(t, X + cw - 9, Y1 + 9.5, 12.5, '#fff', { al: 'right' }); }
      const opt = m ? { drag: (v, mx, my) => this.keoHT(v, 'b', k, -1, mx, my, iz) } : {};
      zone('bk' + k, X - 2, Y - 2, cw + 4, ch + 4, () => this.bat(k), opt); datTen(BAU[k].ten, m ? moHT(BAU[k]) + '. Kéo lên trên để mang nhanh' : bauDk(k) + ' thì có', k);
    });
  }
  // từng con trong đội được gì từ duyên và sưu tập + nút đổi thú ngay từ kho
  tung(x, y, w, h, at) {
    const bt = at != null, dem = dem_(at), hs = dem ? .5 : 1, by = bt ? y + h - 60 : y + h - 5, xep = typeof choSheet === 'function', B = sucBo(S), nd = B.ds.length, suu = B.suu; panel(x, y, w, h, { r: 12 });
    { const X = x + 10, wd = w - 20 - (xep ? 88 : 46), Y = y + 9, sp = wd < 165 ? ' ' : '  '; rr(X, Y, wd, 36, 11, dem ? '#e2dcf2' : '#dcebc4', dem ? '#5b3f8c' : '#57a84c', 2.2); bh('{duyen}' + nd + sp + '{suu}' + suu.n + '/' + SP_IDS.length + (dem ? sp + '{dem}50%' : ''), X + 8, Y + 18, wd < 155 ? 14 : 15.5, dem ? '#46306e' : '#2d5b2f', { goi: 0, max: wd - 30 }); mui(X + wd - 20, Y + 6); zone('dvh', X - 2, Y - 5, wd + 2, 46, () => go(new DuyenScr(0, null, () => this))); datTen('Đang có ' + nd + ' duyên, ' + suu.n + '/' + SP_IDS.length + ' loài sưu tập', dem ? 'Ban đêm duyên còn một nửa, sưu tập giữ nguyên' : 'Chạm để xem duyên và sưu tập', 'duyen');
      nutHinh('khothu', x + w - (xep ? 86 : 44), y + 9, 34, 'thu', () => khoThuSheet(at, 0), { c: '#3d8b57', ten: 'Đổi thú trong kho', cau: 'Thay thú trong đội từ kho thú đang có' });
      if (xep) nutHinh('xcho', x + w - 44, y + 9, 34, 'xep', () => choSheet(), { c: '#2b5560' }); }
    const y0 = y + 53, rh = (by - y0) / 3, z = clamp(rh - 18, 34, 62), X = x + 21 + z, T = S.team.map(id => sucCua(S, id, hs)), nho = chuMin(12), K = this.keo, kT = K && K.l === 't';
    S.team.forEach((id, i) => {
      const b = T[i], co = !rong_(b), q = y0 + rh * i, hr = rh - 6, xepDoc = hr >= 52, wt = x + w - (xepDoc ? 48 : 70) - X; this.oDoi[i] = [x + 8, q, w - 16, hr];
      const dim = kT && K.tu === i, hit = kT && !dim && this.dichO([this.oDoi[i]], K.x, K.y, 6) === 0;
      let fs = cao_(rh), l; if (co) { for (; ; fs -= .5) { l = bhDong(bhSuc(b), wt, fs); if (l.length * fs * 1.45 <= hr - 26 && l.every(t => bhW(t, fs) <= wt) || fs <= nho) break; } } else { fs = 12.8; l = dong(goiY(id), wt, fs).slice(0, Math.max(1, Math.floor((hr - 24) / 16))); }
      G.save(); if (dim) G.globalAlpha *= .45;
      rr(x + 8, q, w - 16, hr, 11, hit ? '#fff0c4' : co ? '#fff6dd' : '#d9cfb9', hit ? GOLD : co ? '#57a84c' : INK, hit ? 4 : co ? 2.4 : 1.8); matDoi(id, x + 14, q + (hr - z) / 2, z, { lw: 2, koCo: 1 }); const lh = co ? fs * 1.5 : 16.5, Y = q + (hr - 21 - l.length * lh) / 2; tx(tenCo(id), X, Y + 10, rh > 90 ? 16 : 14.5, RED, { max: wt });
      if (xepDoc) hinh('cho' + i, x + w - 38, q + 4, 21); else hinh('cho' + i, x + w - 64, q + (hr - 20) / 2, 20);
      l.forEach((t, j) => co ? bh(t, X, Y + 21 + lh * (j + .5), fs, INK, { max: wt }) : tx(t, X, Y + 21 + lh * (j + .5), fs, CHU_MO, { f: 'b', max: wt }));
      G.restore();
      const bx = x + w - 40, by1 = xepDoc ? q + hr - 27 : q + (hr - 24) / 2, bh1 = xepDoc ? 23 : 24, dn = isP('dt' + i) ? 1.5 : 0;
      rr(bx, by1 + dn, 28, bh1, 8, '#2b7a6b', INK, 2); veDoi(bx + 14, by1 + bh1 / 2 + dn, 6.2, '#ffe9a3');
      if (hit) { rr(x + w - 42, q + hr / 2 - 14, 28, 28, 14, '#2b7a6b', INK, 2); veDoi(x + w - 28, q + hr / 2, 8, '#ffe9a3'); }
      zone('sc' + i, x + 8, q - 1, w - 58, hr + 2, () => sucSheet(id, hs), { drag: (v, mx, my) => this.keoHT(v, 't', id, i, mx, my, z) });
      zone('dt' + i, x + w - 48, q - 1, 42, Math.max(40, hr + 2), () => khoThuSheet(at, i), { ten: 'Đổi ' + tenCo(id), cau: 'Chọn thú khác từ kho vào ' + lc(CHO_TEN[i]), ic: 'thu' });
    });
    if (bt) btn('fight', x + 10, by, w - 20, 51, at.canh ? 'Leo cành ' + at.canh : at.do ? 'Ra gặp nó' : dem_(at) ? 'Vào đêm' : 'Vào trận', () => vaoTran(at), { k: 'danh', so: at.canh ? '{da}' + at.canh : dem_(at) ? '{dem}' : '', size: 17.5, f: 'd', c: dem_(at) || at.do ? '#5b3f8c' : RED });
  }
}

// ===== Màn xem trước hiệu ứng Hành trang (đủ cả 5 Bảo vật bị động và 8 Quà quê, chạy thật trên sân 3D hoặc 2D) =====
class XemHTScr {
  constructor(k, ve) {
    this.name = 'xemht';
    this.ds = [...B_IDS, ...Q_IDS];
    this.k = this.ds.includes(k) ? k : this.ds[0];
    this.ve = ve || (() => new HanhScr(() => new MapScr()));
    this.t = 0;
    this.p2 = 0;
    this.a2 = 0;
    this.lan = 0;
    this.bat2D();
  }
  bat2D() {
    this.p2 = 0; this.a2 = 1; this.lan++;
    const k = this.k, d = BAU[k] || QUA[k], laBau = !!BAU[k];
    const cMain = laBau ? mauBau(k) : mauQua(k), cSub = (BAU_STYLE[k] || QUA_STYLE[k] || { c2: GOLD }).c2;
    this.fx2 = { cMain, cSub, laBau, d, burst0: 0, burst1: 0 };
    nudge(2600);
  }
  doi(n) {
    const i = (this.ds.indexOf(this.k) + n + this.ds.length) % this.ds.length;
    this.k = this.ds[i];
    sfx('chon');
    this.bat2D();
    if (typeof XemHT3D !== 'undefined' && XemHT3D.duoc()) XemHT3D.dien(this, this.k);
  }
  xemLai() {
    sfx('chon');
    this.bat2D();
    if (typeof XemHT3D !== 'undefined' && XemHT3D.duoc()) XemHT3D.dien(this, this.k);
  }
  thoat() {
    if (typeof XemHT3D !== 'undefined') XemHT3D.tha(this);
    go(this.ve());
  }
  ve2D(dt) {
    const k = this.k, d = BAU[k] || QUA[k], laBau = !!BAU[k];
    const cMain = laBau ? mauBau(k) : mauQua(k), cSub = (BAU_STYLE[k] || QUA_STYLE[k] || { c2: GOLD }).c2;
    drawScene(G, 'da0', 0, 0, W, H);
    G.fillStyle = 'rgba(10,32,40,.34)'; G.fillRect(0, 0, W, H);
    const spd = typeof tocNay === 'function' ? tocNay()[0] : 1;
    if (this.a2) {
      this.p2 += dt * spd / 1850;
      if (this.p2 >= 1) { this.p2 = 1; this.a2 = 0; }
      else nudge(120);
    }
    const p = this.p2, cy = H * .46;
    const allies = (S.team && S.team.length ? S.team : ['cualo', 'mang', 'dieu']).slice(0, 3).map(id => ({ id, evo: (S.own[id] && S.own[id].evo) || 0 }));
    const foes = [{ id: 'cualo', evo: 0 }, { id: 'dieu', evo: 0 }, { id: 'heo', evo: 0 }];
    const cw = clamp(W * .11, 74, 96), ch = cw * 1.18, gap = 10;
    const pheDich = d.to === 'e' || d.to === 'E', don = d.to === 'a' || d.to === 'e' || d.to === 'g';
    const posA = i => [W * .25 - cw * 1.5 + i * (cw + gap), cy - ch / 2 + (i === 1 ? 14 : -10)];
    const posE = i => [W * .75 - cw * 1.5 + i * (cw + gap), cy - ch / 2 + (i === 1 ? 14 : -10)];
    const hitT = clamp((p - .48) / .32, 0, 1);
    const veThe = (arr, side, posFn) => arr.forEach((u, i) => {
      const [x, y] = posFn(i);
      const isT = (side === (pheDich ? 1 : 0)) && (!don || i === (pheDich ? 1 : 0));
      const guc = d.dung && isT && p < .52;
      const nhay = isT && hitT > 0 ? Math.sin(hitT * Math.PI) * (pheDich ? 6 : -14) : 0;
      const rung = isT && pheDich && hitT > 0 ? Math.sin(hitT * 28) * 6 * (1 - hitT) : 0;
      G.save();
      G.translate(x + cw / 2 + rung, y + ch / 2 + nhay + (guc ? 8 : 0));
      if (guc) { G.rotate(-.14); G.scale(.88, .88); }
      thuCard(-cw / 2, -ch / 2, cw, ch, { id: u.id, evo: u.evo, side, lv: 15, ten: tenThu(u.id, u.evo), el: SPECIES[u.id].el }, {
        hp: guc ? 0 : d.hoi && isT ? Math.round(55 + 28 * hitT) : 100, max: 100,
        sh: d.khien && isT ? Math.round(22 * hitT) : 0,
        no: d.no && isT ? Math.round(40 + d.no * hitT) : 40, noMax: 100,
        flip: side === 1, dark: guc ? .68 : 0, glow: isT && hitT > 0 ? cMain : null,
      });
      G.restore();
      if (isT && p >= .5 && !this.fx2['h' + side + i]) {
        this.fx2['h' + side + i] = 1;
        ring(x + cw / 2, y + ch / 2, cMain, laBau ? 88 : 66, laBau ? 10 : 8);
        burst(x + cw / 2, y + ch / 2, laBau ? 20 : 14, { c: [cMain, cSub, '#fff6d8'], v: 200, up: 70, s: 7 });
        const txt = d.dung ? 'Đứng dậy!' : d.hoi ? '+' + d.hoi + '% Máu' : d.khien ? '+' + d.khien + '% Khiên' : d.no ? '+' + d.no + ' Nộ' : d.mat ? '−' + d.mat + '% Máu' : d.day ? 'Đẩy lượt!' : 'Kích hoạt!';
        float(x + cw / 2, y + 6, txt, pheDich ? '#ffb36b' : '#b7f08c', 18);
      }
    });
    veThe(allies, 0, posA);
    veThe(foes, 1, posE);
    // Vật phẩm xuất hiện lớn giữa sân rồi phóng luồng năng lượng về mục tiêu
    if (p < .92) {
      const pop = EASE.back(clamp(p / .22, 0, 1)), fade = clamp((.92 - p) / .2, 0, 1);
      const tx0 = W / 2, ty0 = cy - 10;
      const [tx1, ty1] = pheDich ? posE(1) : posA(don ? 0 : 1);
      const fly = EASE.io(clamp((p - .28) / .26, 0, 1));
      const ix = tx0 + (tx1 + cw / 2 - tx0) * fly;
      const iy = ty0 + (ty1 + ch / 2 - ty0) * fly - Math.sin(fly * Math.PI) * 52;
      const iz = (laBau ? 96 : 82) * pop * (1 - fly * .38);
      if (p >= .12 && !this.fx2.burst0) {
        this.fx2.burst0 = 1;
        ring(tx0, ty0, cMain, laBau ? 170 : 108, laBau ? 15 : 10);
        burst(tx0, ty0, laBau ? 28 : 16, { c: [cMain, cSub, '#fff8dc'], v: 240, up: 80, s: 8 });
      }
      G.save(); G.globalAlpha = fade;
      veKhungVat(ix - iz / 2, iy - iz / 2, iz, iz, laBau ? bacBau(k) : bacQua(k), cMain, { c2: cSub, noi: 1, r: iz * .24, seed: 7 }, (dy, sc) => {
        G.save(); G.translate(ix, iy + dy); G.scale(sc, sc); ico(G, k, -iz * .4, -iz * .4, iz * .8); G.restore();
      });
      G.restore();
    }
  }
  draw(dt) {
    this.t += dt;
    const k = this.k, d = BAU[k] || QUA[k], laBau = !!BAU[k];
    const used3d = typeof XemHT3D !== 'undefined' && XemHT3D.ve(this, k, dt, W, H, 0, 48, 92);
    if (!used3d) this.ve2D(dt);

    // Thanh trên cùng: Quay lại, tên vật phẩm, chuyển trước/sau, tốc độ, Xem lại
    G.fillStyle = 'rgba(12,30,38,.82)'; G.fillRect(0, 0, W, 44);
    ibtn('bk', 8, 6, 32, 'la-chay', () => this.thoat());
    const idx = this.ds.indexOf(k);
    const badge = laBau ? 'Bảo vật · Bị động' : 'Quà quê';
    const wb = tw_(badge, 12, 'x') + 14;
    rr(48, 11, wb, 22, 11, laBau ? '#9a5418' : '#2d7a4f', GOLD, 1.6);
    tx(badge, 48 + wb / 2, 22, 12, '#fff', { al: 'center' });
    tx(d.ten, 56 + wb, 22, 17, '#ffe9a3', { f: 'd', max: W - 340 - wb });

    // Cụm nút phải trên: < | > | tốc độ | Xem lại
    const td = tocNay();
    let rx = W - 8;
    const wLai = 92; rx -= wLai;
    btn('xht_lai', rx, 5, wLai, 34, 'Xem lại', () => this.xemLai(), { k: 'lai', chu: 1, c: RED, size: 13.5 });
    rx -= 6;
    const wSpd = 34; rx -= wSpd;
    rr(rx, 5 + (isP('xht_toc') ? 1.5 : 0), wSpd, 34, 9, td[0] !== 1 ? GOLD : '#2b5560', INK, 2.4);
    ico(G, hinhBT(td[2]), rx + 5, 10 + (isP('xht_toc') ? 1.5 : 0), 24);
    zone('xht_toc', rx - 3, 2, wSpd + 6, 40, () => { NOI.tocDo(); toast('Tốc độ: ' + tocNay()[1]); }, { ten: 'Tốc độ: ' + td[1], cau: 'Chạm đổi Chậm, Vừa, Nhanh', ic: hinhBT(td[2]) });
    rx -= 8;
    ibtn('xht_sau', rx - 32, 6, 32, 'la-chay', () => this.doi(1), '#2b6a78');
    rr(rx - 29, 9 + (isP('xht_sau') ? 2 : 0), 26, 26, 6, '#2b6a78');
    G.save(); G.translate(rx, 6 + (isP('xht_sau') ? 2 : 0)); G.scale(-32 / 34, 32 / 34); G.beginPath(); GLY['la-chay'](G); G.strokeStyle = '#fff'; G.lineWidth = 3.6; G.lineCap = G.lineJoin = 'round'; G.stroke(); G.restore();
    rx -= 38;
    tx((idx + 1) + '/' + this.ds.length, rx - 18, 22, 13, '#dfeeee', { al: 'center' });
    rx -= 38;
    ibtn('xht_truoc', rx - 32, 6, 32, 'la-chay', () => this.doi(-1), '#2b6a78');

    // Khung thông tin gọn ở đáy màn hình
    const bh_ = 74, by = H - bh_ - 8, bx = 12, bw = W - 24;
    rr(bx, by, bw, bh_, 14, 'rgba(12,28,36,.84)', GOLD, 2.2);
    veKhungVat(bx + 10, by + 10, 54, 54, laBau ? bacBau(k) : bacQua(k), laBau ? mauBau(k) : mauQua(k), { c2: (BAU_STYLE[k] || QUA_STYLE[k]).c2, gon: 1, r: 11, seed: idx + 1 }, (dy) => {
      ico(G, k, bx + 16, by + 16 + dy, 42);
    });
    const txX = bx + 74, txW = bw - 88;
    const sub = laBau ? (d.cach + ' · Đủ ' + d.du + ' ' + d.dv + ' tự kích hoạt.') : ('“' + d.ta + '”');
    tx(moHT(d) + '.', txX, by + 24, 14.5, '#fff6dd', { max: txW });
    tx(sub, txX, by + 50, 12.8, '#cde2e0', { f: 'b', max: txW });
  }
}

// ===== Đổi thú từ kho ngay trong Hành trang (bên trái là 3 ô đội hình + vai trò, bên phải là kho thú lọc theo hệ & vai trò) =====
function khoThuSheet(at, slot0 = 0) {
  let slot = clamp(slot0, 0, Math.max(0, S.team.length - 1)), locEl = '', locVt = '', keo = null, xemId = null;
  const sc = { y: 0 }, dem = dem_(at), hs = dem ? .5 : 1;
  const tr = at != null ? tranOf(S, at) : null, foes = tr ? tr.foes() : null, lu = tr ? tr.luat : null;
  const loiHe = e => lu && (lu.el === e || lu.elM && lu.elM[e] > 0);
  const khacDich = id => foes && foes.some(f => khacTot(id, S.own[id] && S.own[id].evo || 0, f.id)) || heDanh(id, S.own[id] && S.own[id].evo || 0).filter(loiHe).length > 1;
  const khacHe = e => foes && foes.some(f => elMul(e, SPECIES[f.id].el, SPECIES[f.id].el2) > 1) || loiHe(e);
  let oDoi = [], oKho = [];
  const dich = (ds, x, y, p = 8) => { for (let i = 0; i < ds.length; i++) { const o = ds[i]; if (o && x >= o[0] - p && x <= o[0] + o[2] + p && y >= o[1] - p && y <= o[1] + o[3] + p) return i; } return -1; };
  const thayVao = (id, j) => {
    xemId = null;
    const cur = S.team.indexOf(id);
    if (cur === j) { slot = j; sfx('chon'); return; }
    if (cur >= 0) {
      doiCho(S, cur, j); slot = j; commit(); sfx('lat');
      toast(tenCo(id) + ' đổi sang ' + lc(CHO_TEN[j]));
    } else {
      const cu = S.team[j]; S.team[j] = id; slot = j; commit(); sfx('dongy');
      toast(tenCo(id) + ' thay ' + tenCo(cu) + ' (' + lc(CHO_TEN[j]) + ')');
    }
  };
  const keoKT = (v, id, tu, x, y, w, h) => {
    if (v === 'start') { keo = { id, tu, x, y, w: Math.min(w, 84), h: Math.min(h, 102) }; sfx('chon', { v: .5 }); return; }
    if (v === 'move') { if (keo) { keo.x = x; keo.y = y; } return; }
    const k = keo; keo = null; if (v !== 'end' || !k) return;
    const j = dich(oDoi, x, y, 10);
    if (j >= 0) { thayVao(k.id, j); return; }
    if (k.tu >= 0) {
      for (const [id2, bx, by, bw, bh] of oKho) {
        if (!S.team.includes(id2) && x >= bx - 6 && x <= bx + bw + 6 && y >= by - 6 && y <= by + bh + 6) {
          thayVao(id2, k.tu); return;
        }
      }
    }
  };
  openModal(sheet(Math.min(W - 14, 790), Math.min(H - 12, 446), 'Đổi thú trong kho', (x, y, w, h) => {
    oDoi = []; oKho = [];
    const B = sucBo(S), R = sucDoi(S, hs), suu = B.suu, pw = lucDoiMinh(), nd = B.ds.length;
    const txT = x + 28 + tw_('Đổi thú trong kho', 21, 'd');
    bh('{luc}' + pw + '   {duyen}' + nd + '  {suu}' + suu.n + '/' + SP_IDS.length, txT, y + 26, 15.5, '#2d5b2f', { max: x + w - 58 - txT, cau: 'Lực chiến đội ' + pw + ', chạm vào số lực chiến để xem chi tiết' });
    zone('kt_luc', txT - 4, y + 8, bhW('{luc}' + pw, 15.5) + 10, 34, () => lucSheet('Lực chiến đội', lucChienDoiPhan(teamUnits(S), sucDoi(S)), 'Tổng lực chiến của 3 đồng đội trong đội hình hiện tại.'), { ten: 'Lực chiến đội ' + pw, cau: 'Chạm để xem phần cộng từ cấp, đồ, Sưu tập và duyên', ic: 'i_luc' });

    const lx = x + 14, ly = y + 48, lw = clamp((w - 36) * .37, 236, 286), lh = h - 58;
    const rx = lx + lw + 10, rw = x + w - 14 - rx;

    // cột trái: 3 ô đội hình hiện tại + vai trò của 3 con đang chọn (không chê, không bắt đủ vai) + thông tin ô đang chọn
    rr(lx, ly, lw, lh, 12, '#efe1c0', '#c2a97f', 2);
    const tw0 = (lw - 22) / 3, th = Math.min(tw0 * 1.15, Math.max(66, lh - 146)), ty0 = ly + 11;
    S.team.forEach((id, i) => {
      const u = S.own[id], cx0 = lx + 6 + i * (tw0 + 5), mid = cx0 + tw0 / 2;
      oDoi[i] = [cx0, ty0, tw0, th + 20];
      const dim = keo && keo.tu === i, hit = keo && !dim && dich([oDoi[i]], keo.x, keo.y, 10) === 0, on = slot === i;
      G.save(); if (dim) G.globalAlpha *= .42;
      thuCard(cx0, ty0 - (hit ? 4 : 0), tw0, th, { id, lv: u.lv, evo: u.evo }, { dong: 1, glow: hit || on ? GOLD : null });
      G.restore();
      if (keo && !dim) {
        G.save(); if (!hit) G.setLineDash([5, 4]); rr(cx0 - 2, ty0 - 2, tw0 + 4, th + 4, 10, hit ? 'rgba(240,180,46,.18)' : null, GOLD, hit ? 3.5 : 2); G.restore();
        if (hit) { rr(mid - 15, ty0 + th / 2 - 15, 30, 30, 15, '#2b7a6b', INK, 2.2); veDoi(mid, ty0 + th / 2, 8.5, '#ffe9a3'); }
      }
      rr(mid - 20, ty0 + th - 1, 40, 19, 9.5, on ? GOLD : '#17363f', INK, 2);
      hinh('cho' + i, mid - 9.5, ty0 + th - 1, 19);
      zone('kt_t' + i, cx0 - 1, ty0 - 4, tw0 + 2, th + 24, () => { slot = i; sfx('chon'); }, {
        ten: tenCo(id), cau: VAI_TRO[vaiTroOf(id, u.evo)].ten + ' · ' + CHO_TEN[i] + '. Chọn ô này rồi chạm thú trong kho để thay, hoặc kéo thả để đổi',
        drag: (v, mx, my) => keoKT(v, id, i, mx, my, tw0, th),
      });
    });
    // vai trò của 3 con đang chọn trong đội
    const vy0 = ty0 + th + 23;
    S.team.forEach((id, i) => {
      const vt = vaiTroOf(id, S.own[id].evo), cx0 = lx + 6 + i * (tw0 + 5);
      vaiPill('kt_vt' + i, cx0, vy0, vt, { h: 22, size: 12, max: tw0 });
    });
    // phần dưới cột trái: đang chọn thay ai + duyên của con đó
    if (xemId && (!S.own[xemId] || S.team.includes(xemId))) xemId = null;
    const sy = vy0 + 26, sh = ly + lh - sy - 6, sid = S.team[slot], zc = chuMin(12);
    if (sid && xemId && sh >= 40) {
      const r = soDoi(S, slot, xemId), bwOk = Math.min(82, lw * .34);
      rr(lx + 6, sy, lw - 12, sh, 9, '#fff6dd', GOLD, 2.4);
      tx(tenCo(xemId) + ' thay ' + tenCo(sid), lx + 12, sy + 12, zc, RED, { max: lw - 24 });
      const yLc = sy + 30, t0 = '{luc}' + r.lc0, w0 = bhW(t0, zc + .5);
      bh(t0, lx + 12, yLc, zc + .5, INK, { goi: 0 });
      muiSang(lx + 12 + w0 + 12, yLc, '#8a7460', .75);
      const x1 = lx + 12 + w0 + 24, t1 = String(r.lc1), w1 = tw_(t1, zc + .5), cD = r.d > 0 ? TIN_XANH : r.d < 0 ? SAM_H : INK;
      tx(t1, x1, yLc, zc + .5, cD);
      if (r.d !== 0) {
        veMui(x1 + w1 + 9, yLc, r.d > 0, cD, 3.8);
        tx((r.d > 0 ? '+' : '−') + Math.abs(r.d), x1 + w1 + 16, yLc, zc, cD, { max: lx + lw - 12 - (x1 + w1 + 16) });
      }
      const wD = lw - 24 - bwOk - 6;
      if (r.them.length || r.mat.length) {
        let qy = sy + 49;
        if (r.them.length) { tx('+' + r.them.map(d => d.ten).join(', '), lx + 12, qy, zc, TIN_XANH, { max: wD }); qy += 17; }
        if (r.mat.length && qy <= sy + sh - 8) tx('−' + r.mat.map(d => d.ten).join(', '), lx + 12, qy, zc, SAM_H, { max: wD });
      } else tx('Duyên không đổi', lx + 12, sy + 52, zc, NHAT_H, { f: 'b', max: wD });
      btn('kt_ok', lx + lw - 10 - bwOk, sy + sh - 34, bwOk, 30, 'Đổi ngay', () => thayVao(xemId, slot), { c: '#3d8b57', size: zc });
    } else if (sid && sh >= 28) {
      const sb = R[sid], hasB = sb && !rong_(sb);
      rr(lx + 6, sy, lw - 12, sh, 9, '#fff6dd', '#c9b07c', 1.6);
      const tChon = 'Đang chọn: ' + tenCo(sid) + ' (' + lc(CHO_TEN[slot]) + ')';
      tx(tChon, lx + 13, sy + 13, zc, RED, { max: lw - 26 });
      if (sh >= 42 && hasB) {
        bh(bhSuc(sb), lx + 13, sy + sh - 13, 13.5, TIN_XANH, { max: lw - 26, goi: 0 });
      }
    }

    // cột phải: hàng lọc hệ + hàng lọc 6 vai trò (bấm lại thì bỏ lọc) + lưới kho thú đang có
    const heL = heCo(), els = ['', ...heL], fh = 32, bw = (rw - (els.length - 1) * 5) / els.length;
    els.forEach((e, i) => {
      const bx = rx + i * (bw + 5), on = locEl === e, dn = isP('kt_f' + i) ? 1.5 : 0;
      rr(bx, ly + dn, bw, fh, 10, on ? (e ? EL[e].l : '#ffe9a3') : '#2b5560', on ? GOLD : INK, on ? 3.5 : 2.2);
      const iz = Math.min(22, bw - 10);
      ico(G, e ? hinhBT(heBT(e)) : 'i_ds', bx + (bw - iz) / 2, ly + dn + (fh - iz) / 2, iz);
      if (e && khacHe(e)) ico(G, 'i_len', bx + bw - 15, ly + dn + 2, 13);
      zone('kt_f' + i, bx - 1, ly - 3, bw + 2, fh + 6, () => { locEl = on ? '' : e; sc.y = 0; sfx('lat'); }, {
        ten: e ? 'Hệ ' + EL[e].ten : 'Tất cả hệ', cau: e && khacHe(e) ? (loiHe(e) ? (foes && foes.some(f => elMul(e, SPECIES[f.id].el, SPECIES[f.id].el2) > 1) ? 'Khắc địch và được lợi luật ' : 'Được lợi luật ') + lu.ten : 'Khắc địch của trận này') : '', ic: e || 'i_ds',
      });
    });
    const fy2 = ly + fh + 4, fh2 = 28, vbw = (rw - (VT_IDS.length - 1) * 5) / VT_IDS.length;
    VT_IDS.forEach((v, i) => {
      const bx = rx + i * (vbw + 5), V = VAI_TRO[v], on = locVt === v, dn = isP('kt_v' + i) ? 1.5 : 0;
      rr(bx, fy2 + dn, vbw, fh2, 9, on ? '#fff6dd' : locVt ? '#1c3e48' : '#2b5560', on ? V.c : INK, on ? 3 : 2);
      G.save(); if (locVt && !on) G.globalAlpha *= .5;
      const iz = Math.min(20, vbw - 10);
      ico(G, vtBT(v), bx + (vbw - iz) / 2, fy2 + dn + (fh2 - iz) / 2, iz);
      G.restore();
      zone('kt_v' + i, bx - 1, fy2 - 2, vbw + 2, fh2 + 4, () => { locVt = on ? '' : v; sc.y = 0; sfx('lat'); }, {
        ten: V.ten, cau: V.mo + '. Bấm lại để bỏ lọc', ic: vtBT(v),
      });
    });

    const gy = fy2 + fh2 + 5, gh = ly + lh - gy;
    const allOwn = Object.keys(S.own).filter(id => (!locEl || SPECIES[id].el === locEl || SPECIES[id].el2 === locEl) && (!locVt || vaiTroOf(id, S.own[id].evo) === locVt));
    allOwn.sort((a, b) => {
      const ia = S.team.includes(a) ? 1 : 0, ib = S.team.includes(b) ? 1 : 0;
      if (ia !== ib) return ia - ib; // thú trong kho lên trước để đổi nhanh
      const ka = khacDich(a) ? 1 : 0, kb = khacDich(b) ? 1 : 0;
      if (ka !== kb) return kb - ka;
      return S.own[b].lv - S.own[a].lv || a.localeCompare(b);
    });

    rr(rx, gy, rw, gh, 12, 'rgba(18,52,62,.86)', INK, 2.2);
    if (!allOwn.length) {
      const miss = [locEl ? 'hệ ' + EL[locEl].ten : '', locVt ? 'vai ' + VAI_TRO[locVt].ten : ''].filter(Boolean).join(', ');
      tx('Chưa có thú ' + (miss || 'phù hợp') + ' trong kho', rx + rw / 2, gy + gh / 2, 15, '#ffe9a3', { al: 'center', max: rw - 24 });
    } else {
      const padX = 10, padTop = 14, gp = 10, cot = Math.max(3, Math.floor((rw - padX * 2 + gp) / 96));
      const cw = (rw - padX * 2 - (cot - 1) * gp) / cot, ch = cw * 1.16;
      const soTrongKho = allOwn.filter(id => !S.team.includes(id)).length;
      const rows = Math.ceil(allOwn.length / cot), fullH = padTop + rows * (ch + 16) + (!soTrongKho && !locEl ? 30 : 8);
      scrollBox(sc, rx + 2, gy + 2, rw - 4, gh - 4, fullH, () => {
        const va = sc.y - 24, vb = sc.y + gh + 24;
        allOwn.forEach((id, i) => {
          const cx0 = rx + padX + (i % cot) * (cw + gp), cy0 = gy + padTop + (i / cot | 0) * (ch + 16), sy0 = cy0 - sc.y;
          const u = S.own[id], inT = S.team.includes(id);
          if (cy0 - gy + ch < va || cy0 - gy > vb) return;
          if (sy0 + ch > gy && sy0 < gy + gh) oKho.push([id, cx0, Math.max(sy0, gy), cw, Math.min(sy0 + ch, gy + gh) - Math.max(sy0, gy)]);
          const dim = keo && keo.tu < 0 && keo.id === id, hit = keo && keo.tu >= 0 && !inT && keo.x >= cx0 - 6 && keo.x <= cx0 + cw + 6 && keo.y >= sy0 - 6 && keo.y <= sy0 + ch + 6;
          G.save(); if (dim) G.globalAlpha *= .42; else if (inT) G.globalAlpha *= .74;
          const isXem = !inT && xemId === id, rSw = !inT ? soDoi(S, slot, id) : null;
          thuCard(cx0, cy0, cw, ch, { id, lv: u.lv, evo: u.evo }, { dong: 1, trongDoi: inT, glow: hit || isXem ? GOLD : null });
          G.restore();
          if (khacDich(id)) { rr(cx0 + cw - 22, cy0 + 23, 19, 19, 9.5, '#2d6b4f', '#fff', 1.6); ico(G, 'i_len', cx0 + cw - 20, cy0 + 25, 15); }
          if (inT) { const ch0 = S.team.indexOf(id); rr(cx0 + 2, cy0 + 24, 21, 21, 10.5, GOLD, INK, 1.8); ico(G, 'i_cho' + ch0, cx0 + 4, cy0 + 26, 17); }
          else if (rSw && rSw.d !== 0) {
            const up = rSw.d > 0, tD = (up ? '+' : '−') + Math.abs(rSw.d), zD = chuMin(12), wD = Math.min(cw - (khacDich(id) ? 28 : 8), tw_(tD, zD) + 18);
            rr(cx0 + 2, cy0 + 23, wD >= 34 ? wD : 19, 19, 9.5, up ? '#2d7a47' : '#b83227', '#fff', 1.6);
            veMui(cx0 + 11, cy0 + 32.5, up, '#fff', 3.8);
            if (wD >= 34) tx(tD, cx0 + 17, cy0 + 32.5, zD, '#fff', { max: wD - 20 });
          }
          if (hit) { rr(cx0 + cw / 2 - 15, cy0 + ch / 2 - 15, 30, 30, 15, '#2b7a6b', INK, 2.2); veDoi(cx0 + cw / 2, cy0 + ch / 2, 8.5, '#ffe9a3'); }
          zone('sw' + i, cx0, cy0, cw, ch, () => {
            if (inT) { slot = S.team.indexOf(id); sfx('chon'); toast('Đang chọn ' + tenCo(id) + ' (' + lc(CHO_TEN[slot]) + ')'); }
            else if (xemId === id) thayVao(id, slot);
            else { xemId = id; sfx('chon'); }
          }, {
            keo: 1, ten: tenCo(id), cau: inT ? 'Đang trong đội. Chạm để chọn ô của nó' : 'Cấp ' + u.lv + (rSw ? ', lực đội ' + (rSw.d > 0 ? '+' + rSw.d : rSw.d < 0 ? '−' + (-rSw.d) : 'không đổi') : '') + (isXem ? '. Chạm lần nữa để đổi vào đội' : '. Chạm để xem trước, chạm lần nữa hoặc kéo thả để đổi'),
            drag: (v, mx, my) => keoKT(v, id, inT ? S.team.indexOf(id) : -1, mx, my, cw, ch),
          });
        });
        if (!soTrongKho && !locEl) {
          tx('Chưa có thêm thú ở nhà — rủ thêm ở Trốn Tìm để đổi đội', rx + rw / 2, gy + padTop + rows * (ch + 16) + 8, chuMin(12.5), '#dfeeee', { al: 'center', max: rw - 24 });
        }
      });
    }

    if (keo && S.own[keo.id]) {
      const u = S.own[keo.id];
      G.save(); G.translate(keo.x, keo.y); G.rotate(-.04); G.globalAlpha = .95;
      thuCard(-keo.w / 2, -keo.h / 2, keo.w, keo.h, { id: keo.id, lv: u.lv, evo: u.evo }, { glow: GOLD, dong: 1 });
      G.restore();
    }
  }));
}
const dem_ = at => at && at.dem != null, cao_ = rh => rh > 110 ? 18 : rh > 80 ? 16.5 : 15.5;
// nút nhỏ cạnh nút vào trận: thấy ngay đang mang gì và mấy con trong đội đang được duyên giúp; chạm để đổi
function nutHanh(x, y, h, at, ve) {
  const w = 82, H1 = hoTro(S, at), z = 17, q = S.ht.q.map((k, i) => tuiQua(S)[i]), dem = dem_(at), l = dem ? [H1.qua[0] || null] : q, nc = S.team.filter(id => H1.rieng[id] && !rong_(H1.rieng[id])).length, d = isP('hanh') ? 2 : 0;
  rr(x, y + 4, w, h, 13, shade('#b98a3a', -.4), INK, 3); rr(x, y + d, w, h, 13, '#f3e2b8', INK, 3);
  const Y = y + d + 4;
  for (let i = 0; i < 3; i++) { const X = x + 5 + i * (z + 2); if (l[i]) ico(G, l[i], X, Y, z); else rr(X + 2.5, Y + 2.5, z - 5, z - 5, 4, 'rgba(42,24,32,.12)', 'rgba(42,24,32,.35)', 1.4); }
  if (H1.bau) ico(G, H1.bau, x + w - z - 5, Y, z); else ico(G, 'khoa', x + w - z - 3, Y + 2, z - 4);
  tx('Hành trang', x + w / 2, y + d + h - 10, chuMin(12), INK, { al: 'center', max: w - 8 });
  if (!S.tut.ht) { G.beginPath(); G.arc(x + w - 3, y + 2, 7, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 2; G.strokeStyle = INK; G.stroke(); }
  zone('hanh', x - 2, y - 3, w + 4, h + 8, () => go(new HanhScr(ve, at))); datTen('Hành trang', [q.filter(Boolean).map(k => QUA[k].ten).join(', ') || 'Chưa mang quà', H1.bau && BAU[H1.bau].ten, nc + '/' + S.team.length + ' đồng đội đang được cộng'].filter(Boolean).join('. '), 'tui'); return w + 6;
}
