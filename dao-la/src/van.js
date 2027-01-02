/* ===== Lời kể kỹ năng: mỗi kỹ năng, mỗi bị động là một đoạn văn liền mạch =====
   Chữ nằm ở van_<hệ>.js, số thì lấy từ KN và FX lúc vẽ nên đổi số ở skills.js là chữ đổi theo. Cả bản 2D lẫn 3D đọc chung một nguồn này.
   Chỗ điền số trong ngoặc nhọn:
   {suc}: "145% Công" hoặc "145% Phép"    {lan}: số nhát    {cd}: "2 lượt" phải chờ
   {gay.bong}: tỉ lệ dính "25%"    {luot.bong}: "2 lượt"    {fx.bong}: con số của chính hiệu ứng đó, xem FXS
   {chi} {neu} {ket} {xuyen} {hoi} {khien} {hut} {hoiM} {hoiY}: phần trăm, có sẵn dấu %    {no} {noM} {cuop}: số nộ, chưa có chữ "nộ" */
const VAN = {}, VAN_NET = {};
// con số nằm trong lời giải thích của từng hiệu ứng (khớp với FX[..].mo)
const FXS = { bong: '6%', uot: '30%', te: '2 lượt', cham: '35%', nut: '30%', cay: '25%', hang: '30%', nhanh: '30%', hoi: '8%', gai: '30%', doc: '4%' };
/* ---- Lời kể v2.6 ---- chiêu nào có vế đầu t (kit26.js) thì phần tác dụng viết thẳng từ số liệu, nên đổi số là chữ đổi theo, và lúc nào cũng đủ: đánh ai, bằng chỉ số gì, hiệu ứng làm gì, kéo dài bao lâu.
   Bộ từ cố định: bản thân, đồng đội, cả đội, kẻ địch, mọi kẻ địch, mục tiêu */
const FX_KE = { bong: 'cuối mỗi lượt mất {m} máu tối đa', uot: 'dập tắt Bỏng, chịu thêm 30% sát thương hệ Điện', te: 'mất lượt kế tiếp, sau đó miễn Tê và Ngủ gật 2 lượt', ngu: 'mất lượt, bị đánh trúng thì tỉnh', cham: 'giảm {m} Tốc', nut: 'giảm {m} Giáp và Kháng', cay: 'giảm {m} sát thương đánh ra', nghen: 'khoá kỹ năng 2 và 3',
  doc: 'cuối mỗi lượt mất 4% máu tối đa mỗi lớp', hang: 'tăng {m} sát thương đánh ra', nhanh: 'tăng {m} Tốc', gong: 'hút mọi đòn đơn của địch về mình', ne: 'tránh hoàn toàn 1 đòn kế tiếp', hoi: 'cuối mỗi lượt hồi {m} máu tối đa', gai: 'dội lại {m} sát thương cho kẻ đánh trúng', khoa: 'không dùng lại được kỹ năng vừa dùng', hen: 'hết lượt thì nổ' };
const DK26 = dk => ({ dich_dinh_xau: 'mục tiêu đang dính hiệu ứng xấu', dich_day_no: 'mục tiêu đang đầy nộ', ban_vua_hoi: 'mục tiêu vừa được hồi máu', ban_vua_danh_cung_dich: 'đồng đội vừa đánh trúng mục tiêu này', minh_duoi_nua: 'bản thân còn dưới 50% máu', minh_co_khien: 'bản thân đang có khiên', dich_duoi_nua: 'mục tiêu còn dưới 50% máu', nhanh_hon: 'bản thân có Tốc cao hơn mục tiêu' }[dk] || (dk.startsWith('dich_') ? 'mục tiêu đang ' + FX[dk.slice(5)].ten : 'bản thân đang ' + FX[dk.slice(5)].ten));
function keKN(k, dang = 1) {
  const d0 = KN[k], ds = d0.dang2 ? [d0, Object.assign({}, d0.dang2)] : [d0], tl = Array.isArray(d0.t) ? d0.t : [d0.t], da = {}, dt = DANG_TEN[d0.chu] || ['1', '2'];
  const mo = (f, m = FX[f].muc) => { if (da[f] === (m || 1)) return ''; da[f] = m || 1; return FX_KE[f] ? ` (${FX_KE[f].replace('{m}', m + '%')}, ${donNgan(f)})` : ''; }, khD = () => { if (da.khien) return ''; da.khien = 1; return ` (${KHIEN_DON})`; }, ghep = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' và ' + l[l.length - 1];
  const hoa = c => c[0].toUpperCase() + c.slice(1), coG = (l, d) => (d[0][1] < 100 ? 'có ' : '') + ghep(l);
  const cuaM = t => t.replace(/máu tối đa(?! của)/g, 'máu tối đa của bản thân'); const chuS = (...a) => cuaM(chuSuc(...a)); // đòn đánh ăn theo máu thì nói rõ là máu của ai
  const phan = (p, cs, minh) => [p ? `${p}% máu tối đa` : '', cs ? chuCS(cs) + (minh && !p ? '' : ' của bản thân') : ''].filter(Boolean).join(' +\u00a0'); // minh: câu đã nói về bản thân thì khỏi nhắc lại
  const gay = l => l.map(([f, p, n, m]) => `${p < 100 ? `${p}% khả năng gây` : 'chắc chắn gây'} ${FX[f].ten} ${n} lượt${mo(f, m)}`);
  const cho = l => ghep(l.map(([f, n, m]) => `${FX[f].ten} ${n} lượt${mo(f, m)}`));
  const them = (b, d, nh) => { // phần thưởng kèm điều kiện
    const t = [], lon = d.lan || d.to[0] === 'r' ? 'mỗi nhát' : 'sát thương'; if (b.suc) t.push(`${lon} tăng thêm ${chuS(d, b.suc)}`); if (b.xuyen) t.push(`bỏ qua ${b.xuyen}% ${d.k === 'c' ? 'Giáp' : 'Kháng'}`); if (b.hoi || b.hoiT) t.push(`hồi thêm ${phan(b.hoi, b.hoiT)}`); if (b.khien || b.khienT) t.push(`thêm khiên bằng ${phan(b.khien, b.khienT)}${khD()}`); if (b.gay) t.push(...gay(b.gay)); if (b.tu) t.push('bản thân nhận ' + cho(b.tu)); if (b.rut) t.push(`rút ${b.rut} lượt chờ cho kỹ năng đang chờ lâu nhất`); if (b.keo) t.push(`kéo dài mọi hiệu ứng xấu trên mục tiêu thêm ${b.keo} lượt (tới tối đa ${KEO_TRAN} lượt)`); if (b.khoa) t.push(`${b.khoa < 100 ? b.khoa + '% ' : ''}gây Khoá chiêu 1 lượt${mo('khoa')}`); if (b.no) t.push(d.to === 'a' ? `mục tiêu nhận ${b.no} nộ` : `cả đội nhận ${b.no} nộ`); if (b.noM) t.push(`bản thân nhận ${b.noM} nộ`);
    return ghep(t); };
  const mot = (d, t, dg) => {
    const C = [], L = [], ai = { e: 'một kẻ địch', E: 'mọi kẻ địch', 2: 'hai kẻ địch ngẫu nhiên', a: 'một đồng đội', A: 'cả đội', s: 'bản thân' }[d.to], r = d.to[0] === 'r' ? +d.to[1] : 0, n = r || d.lan, mt = d.to === 'E' ? 'từng mục tiêu' : 'mục tiêu';
    if (d.gia) L.push(d.gia.mau ? `trả ${d.gia.mau}% máu tối đa của bản thân` : `tiêu ${d.gia.no} nộ`);
    if (d.suc) {
      const tr = []; if (d.pha) tr.push('đập vỡ khiên'); if (d.tan) tr.push('xoá sạch hiệu ứng tốt của ' + mt); let c = tr.length ? ghep(tr) + ' rồi ' : '';
      c += n ? `đánh ${n} nhát ${r ? 'ngẫu nhiên vào phe địch' : 'vào một kẻ địch'}, mỗi nhát gây sát thương bằng ${chuS(d)}${chuThem(d)}` : `gây sát thương bằng ${chuS(d)}${chuThem(d)} lên ${ai}`; if (d.theo && (d.k === 'c' ? !d.theo.cong : !d.theo.phep)) c += ` (trừ theo ${d.k === 'c' ? 'Giáp' : 'Kháng'})`; if (d.xuyen) c += `, bỏ qua ${d.xuyen > 99 ? 'toàn bộ' : d.xuyen + '%'} ${d.k === 'c' ? 'Giáp' : 'Kháng'} của ${mt}`; if (d.xkhien) c += ', đánh thẳng vào máu, khiên không đỡ được'; if (d.chi) c += `, tỉ lệ chí mạng +${d.chi}%`; L.push(c);
      const g = d.gay ? gay(d.gay) : []; if (d.day) g.push(`đẩy ${mt} xuống cuối hàng chờ`); if (g.length) L.push((d.gay && d.gay[0][1] < 100 ? 'có ' : '') + ghep(g));
      if (d.no_xau) C.push(`Đòn này tiêu hết hiệu ứng xấu trên mục tiêu, mỗi cái khiến sát thương tăng ${d.no_xau}%, tính tối đa 3 cái`);
      if (d.neu) C.push(`Mục tiêu đang ${FX[d.neu[0]].ten} thì chịu thêm ${d.neu[1]}% sát thương`); if (d.ket) C.push(`Mục tiêu còn dưới 50% máu thì chịu thêm ${d.ket}% sát thương`);
      if (d.chep) C.push('Đòn mang theo luôn hiệu ứng của đòn thường gần nhất mà đồng đội vừa đánh');
    } else if (d.to === 'e' || d.to === 'E') { const g = []; if (d.cuop) g.push(`cướp ${d.cuop} nộ của ${ai}`); if (d.day) g.push('đẩy mục tiêu xuống cuối hàng chờ'); if (d.gay) g.push(...gay(d.gay)); L.push(ghep(g)); }
    else { const g = []; if (d.hoi || d.hoiT) g.push(`hồi máu cho ${ai} bằng ${phan(d.hoi, d.hoiT)}`); if (d.khien || d.khienT) g.push(`${g.length ? 'thêm' : 'dựng cho ' + ai} khiên bằng ${phan(d.khien, d.khienT)}${khD()}`); if (d.sach) g.push(g.length ? 'gỡ sạch hiệu ứng xấu' : `gỡ sạch hiệu ứng xấu cho ${ai}`); if (d.cho) g.push(`cho ${g.length && d.to === 'a' ? 'đồng đội đó' : ai} ${cho(d.cho)}`); if (g.length) L.push(ghep(g));
      const h = []; if (d.che) h.push(`trong 2 lượt của mục tiêu, bản thân chịu thay ${d.che}% sát thương cho đồng đội đó`); if (d.rutB) h.push(`${d.to === 'A' ? 'mỗi đồng đội' : 'đồng đội đó'} được rút ${d.rutB} lượt chờ`); if (d.nhanh) h.push(d.rutB ? 'được đi ngay sau lượt này' : 'đồng đội đó được đi ngay sau lượt này'); if (h.length) C.push(ghep(h)); }
    // phần của bản thân và cả đội
    const S = []; if (d.keo) C.push(`Mọi hiệu ứng xấu đang có trên mục tiêu kéo dài thêm ${d.keo} lượt (tới tối đa ${KEO_TRAN} lượt)`); if (d.lan_xau) C.push('Một hiệu ứng xấu của mục tiêu lan sang các kẻ địch còn lại, tối đa 2 lượt'); if (d.chuyen) C.push('Một hiệu ứng xấu đang bám đội mình bị ném sang mục tiêu'); if (d.khoa) C.push(`${d.khoa < 100 ? 'Có ' + d.khoa + '% khả năng gây' : 'Chắc chắn gây'} Khoá chiêu 1 lượt${mo('khoa')}`);
    if (d.cuop_tot) C.push(`${d.cuop_tot < 100 ? 'Có ' + d.cuop_tot + '% khả năng cướp' : 'Cướp'} một hiệu ứng tốt của mục tiêu về cho bản thân`);
    if (d.hen) { const h = d.hen[1]; C.push(`Để lại Hẹn nổ: sau ${d.hen[0]} lượt của mục tiêu thì nổ thêm ${chuS(Object.assign({ k: d.k, theo: d.theo }, h))}${h.gay ? ', ' + coG(gay(h.gay), h.gay) : ''}, gỡ hiệu ứng xấu trước thì khỏi nổ`); }
    if (d.suc && d.cuop) S.push(`cướp ${d.cuop} nộ của mục tiêu`); if (d.hut) S.push(`hồi máu bằng ${d.hut}% sát thương gây ra`); if (d.hoiM != null) S.push(`hồi máu bằng ${phan(d.hoiM, d.hoiT, 1)}`); if (d.suc && (d.khien || d.khienT)) S.push(`dựng khiên bằng ${phan(d.khien, d.khienT, 1)}${khD()}`); if (d.tu) S.push('nhận ' + cho(d.tu)); if (d.noM) S.push(`nhận ${d.noM} nộ`); if (d.tich) S.push(`tích ${d.tich[1]} dấu ${dauTen(d.tich[0])} (tối đa 5)`); if (d.rut) S.push(`rút ${d.rut} lượt chờ cho kỹ năng đang chờ lâu nhất`);
    const sS = S.length ? 'ản thân ' + ghep(S) : ''; if (S.length) { if (!L.length || d.to === 's' && L.length === (d.gia ? 1 : 0)) L.push('b' + sS); else C.push('B' + sS); }
    if (d.hoiY != null) C.push(`Đồng đội ít máu nhất hồi máu bằng ${phan(d.hoiY, d.hoiM != null ? null : d.hoiT)}`); if (d.hoiA != null) C.push(`Cả đội hồi máu bằng ${phan(d.hoiA, d.hoiT)}`); if (d.no) C.push(`${d.to === 'a' ? 'Đồng đội đó' : 'Cả đội'} nhận ${d.no} nộ`);
    if (d.xa) C.push(`Xả hết dấu ${dauTen(d.xa[0])}, mỗi dấu +${chuS(d, d.xa[1])}${d.xa_luot ? ` và kéo dài ${FX[d.xa_luot[0]].ten} thêm ${d.xa_luot[1]} lượt (tối đa 3)` : ''}`);
    if (d.dang) C.push(`Đánh xong chuyển sang dáng ${dt[dg ? 0 : 1]}`.replace('Đánh xong', d.suc ? 'Đánh xong' : 'Sau đó'));
    if (d.bay) { const b = d.bay, l = b.lam, x = []; if (l.suc) x.push(`trả đòn bằng ${chuS(l)}${l.chi ? ` (tỉ lệ chí mạng +${l.chi}%)` : ''}`); if (l.gay) x.push(coG(gay(l.gay), l.gay)); if (l.cuop) x.push(`cướp ${l.cuop} nộ`); if (l.chan_cuoi) x.push('chặn chiêu cuối, phải đánh kỹ năng đầu tiên thay vào (trùm vẫn tung được nhưng yếu một nửa)'); if (l.day) x.push('đẩy xuống cuối hàng chờ');
      C.push(`Gài bẫy giữ ${b.giu} lượt, ${{ bi_danh: 'kẻ địch đầu tiên đánh trúng bản thân', dich_hoi: 'kẻ địch đầu tiên hồi máu', dich_cuoi: 'kẻ địch đầu tiên tung chiêu cuối' }[b.khi]} sẽ bị ${ghep(x)}${b.hut_han && b.hut_han.noM ? `, không ai mắc thì bản thân nhận ${b.hut_han.noM} nộ` : ''}`); }
    if (d.sau) { const [ma, b] = d.sau; C.push(`${ma === 'khac' ? 'Nếu lượt trước dùng kỹ năng khác' : `Nếu lượt trước dùng ${KN[ma].ten}${b.cung_dich ? ' lên cùng mục tiêu' : ''}`} thì ${them(b, d)}`); }
    if (d.khi) C.push(`Nếu ${DK26(d.khi[0])} thì ${them(d.khi[1], d)}`);
    return t + (L.length ? ', ' + L.join(', ') : '') + '.' + C.map(c => ' ' + hoa(c) + '.').join('');
  };
  if (ds.length === 1) return mot(ds[0], tl[0], 0); const q = ds.map((d, i) => `Ở dáng ${dt[i]}, ${(x => x[0].toLowerCase() + x.slice(1))(mot(Object.assign({}, d), tl[i] || tl[0], i))}`); return dang === 2 ? q[1] + ' ' + q[0] : q.join(' ');
}

// x: con đang xem { atk, mag }
function vanKN(k, x) {
  if (KN[k].t) return keKN(k, x && x.dang);
  const d = KN[k], v = VAN[k]; if (!v) return NOI_VAN(k, x); const allGay = () => [...(d.gay || []), ...(d.dang2 && d.dang2.gay || []), ...(d.sau && d.sau[1] && d.sau[1].gay || []), ...(d.khi && d.khi[1] && d.khi[1].gay || []), ...(d.bay && d.bay.lam && d.bay.lam.gay || [])];
  const luot = f => { const e = [...allGay(), ...(d.cho || []), ...(d.tu || []), ...(d.dang2 && d.dang2.cho || []), ...(d.dang2 && d.dang2.tu || [])].find(l => l[0] === f); return e ? e[e.length - 1] + ' lượt' : ''; };
  return v.replace(/\{(\w+)(?:\.(\w+))?\}(?: (Công|Phép|lượt))?/g, (_, a, b, dv) => {
    const ss = dv ? ' ' + dv : '';
    if (a === 'suc') { const ds = d.suc != null ? d : (d.dang2 || d); return chuSuc(ds, ds.suc || 0); }
    if (a === 'lan') return '' + (d.lan || +d.to[1] || 1) + ss; if (a === 'cd') return (d.cd || (d.dang2 && d.dang2.cd) || 0) + ' lượt'; if (a === 'gay') { const e = allGay().find(l => l[0] === b); return (e ? e[1] + '%' : '') + ss; } if (a === 'luot') return luot(b); if (a === 'fx') return (FXS[b] || '') + ss;
    if (a === 'neu') return (d.neu ? d.neu[1] + '%' : '') + ss;
    if (a === 'gia') return b === 'mau' ? ((d.gia && d.gia.mau) || 0) + '%' + ss : '' + ((d.gia && d.gia.no) || 0) + ss;
    if (a === 'suat') return ((d.suat && d.suat[b]) || 0) + (b === 'nap' ? ' lượt' : ss);
    if (a === 'tich') return '' + ((d.tich && d.tich[1]) || 0) + ss;
    if (a === 'xa') return ((d.xa && d.xa[1]) || 0) + '%' + ss;
    if (a === 'bay') return ((d.bay && d.bay[b || 'giu']) || 0) + (!b || b === 'giu' ? ' lượt' : ss);
    if (a === 'no' || a === 'noM' || a === 'cuop' || a === 'rut') { const val = d[a] != null ? d[a] : (d.dang2 && d.dang2[a]); return (val != null ? '' + val : '0') + ss; }
    const val = d[a] != null ? d[a] : (d.dang2 && d.dang2[a]); return val != null ? val + '%' + ss : '';
  });
}
// chưa có lời kể thì nối các ý cũ lại, để không bao giờ trống
const NOI_VAN = (k, x) => dongKN(k, 'lua', 0, x).slice(0, -1).map(l => l[1]).join(' ');
// mấy nhãn nhỏ cạnh tên: hệ, chờ hồi, nộ, cấp mở. Đoạn văn khỏi phải nhắc lại
function nhanKN(k, el, o = 0, nt, dang = 1) {
  const d = (typeof knEff === 'function' && dang === 2) ? knEff(k, 2) : KN[k];
  return [
    d.el ? 'Hệ ' + EL[d.el].ten : d.n ? 'Không tính hệ' : d.suc ? 'Hệ ' + EL[el].ten : '',
    d.ult ? 'Cần ' + (nt === 'muc2' ? 75 : NO_MAX) + ' nộ' : d.suat ? 'Có ' + d.suat.co + ' suất, nạp ' + d.suat.nap + ' lượt' : d.cd ? 'Hồi ' + d.cd + ' lượt' : d.gia ? '' : 'Lượt nào cũng dùng được',
    d.gia && d.gia.mau ? 'Trả ' + d.gia.mau + '% máu' : '',
    d.gia && d.gia.no ? 'Tốn ' + d.gia.no + ' nộ' : '',
    d.ult ? '' : 'Dùng được +' + NO_DUNG + ' nộ',
    !d.ult && o && KN_MO[o] > 1 ? 'Mở ở cấp ' + KN_MO[o] : ''
  ].filter(Boolean);
}
// bị động: k là khoá trong NET ('cualo', 'cualo2'...). Nơi chật thì vẫn dùng câu ngắn NET[k].mo
const donNet = k => { const mo = NET[k].mo, l = Object.keys(FX).filter(f => mo.replace('không tính Hồi', '').includes(FX[f].ten)), a = l.filter(f => !FX[f].lop).map(f => FX[f].ten), b = l.filter(f => FX[f].lop).map(f => `${FX[f].ten} ${donNgan(f)}`), c = [a.length ? a.join(', ') + ' không cộng dồn' : '', ...b, /khiên/i.test(mo) ? KHIEN_DON : ''].filter(Boolean).join('; '); return c ? ' ' + c[0].toUpperCase() + c.slice(1) + '.' : ''; };
const vanNet = (k, dich = 0) => netChu((VAN_NET[k] || NET[k].mo) + donNet(k), dich);
