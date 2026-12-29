/* ===== Lời kể kỹ năng: mỗi kỹ năng, mỗi bị động là một đoạn văn liền mạch =====
   Chữ nằm ở van_<hệ>.js, số thì lấy từ KN và FX lúc vẽ nên đổi số ở skills.js là chữ đổi theo. Cả bản 2D lẫn 3D đọc chung một nguồn này.
   Chỗ điền số trong ngoặc nhọn:
   {suc}: "145% Công", biết chỉ số con đang xem thì kèm "(chừng 64 điểm)"    {lan}: số nhát    {cd}: "2 lượt" phải chờ
   {gay.bong}: tỉ lệ dính "25%"    {luot.bong}: "2 lượt"    {fx.bong}: con số của chính hiệu ứng đó, xem FXS
   {chi} {neu} {ket} {xuyen} {hoi} {khien} {hut} {hoiM} {hoiY}: phần trăm, có sẵn dấu %    {no} {noM} {cuop}: số nộ, chưa có chữ "nộ" */
const VAN = {}, VAN_NET = {};
// con số nằm trong lời giải thích của từng hiệu ứng (khớp với FX[..].mo)
const FXS = { bong: '6%', uot: '30%', te: '2 lượt', cham: '35%', nut: '30%', cay: '25%', hang: '30%', nhanh: '30%', hoi: '8%', gai: '30%', doc: '4%' };
// x: con đang xem { atk, mag }
function vanKN(k, x) {
  const d = KN[k], v = VAN[k]; if (!v) return NOI_VAN(k, x); const allGay = () => [...(d.gay || []), ...(d.dang2 && d.dang2.gay || []), ...(d.sau && d.sau[1] && d.sau[1].gay || []), ...(d.khi && d.khi[1] && d.khi[1].gay || []), ...(d.bay && d.bay.lam && d.bay.lam.gay || [])];
  const luot = f => { const e = [...allGay(), ...(d.cho || []), ...(d.tu || []), ...(d.dang2 && d.dang2.cho || []), ...(d.dang2 && d.dang2.tu || [])].find(l => l[0] === f); return e ? e[e.length - 1] + ' lượt' : ''; };
  return v.replace(/\{(\w+)(?:\.(\w+))?\}(?: (Công|Phép|lượt))?/g, (_, a, b, dv) => {
    const ss = dv ? ' ' + dv : '';
    if (a === 'suc') { const ds = d.suc != null ? d : (d.dang2 || d), A = x ? ds.k === 'c' ? x.atk : x.mag : 0; return (ds.suc || 0) + '% ' + (ds.k === 'c' ? 'Công' : 'Phép') + (A ? ' (chừng ' + Math.round(A * (ds.suc || 0) / 100) + ' điểm)' : ''); }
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
  return [d.n ? 'Không tính hệ' : d.suc ? 'Hệ ' + EL[el].ten : '', d.ult ? 'Cần ' + (nt === 'muc2' ? 75 : NO_MAX) + ' nộ' : d.suat ? 'Có ' + d.suat.co + ' suất, nạp ' + d.suat.nap + ' lượt' : d.cd ? 'Hồi ' + d.cd + ' lượt' : d.gia ? '' : 'Lượt nào cũng dùng được', d.gia && d.gia.mau ? 'Trả ' + d.gia.mau + '% máu' : '', d.gia && d.gia.no ? 'Tốn ' + d.gia.no + ' nộ' : '', d.dang ? 'Đổi dáng' : '', d.bay ? 'Gài bẫy ' + d.bay.giu + ' lượt' : '', d.tich ? 'Tích ' + d.tich[1] + ' dấu' : '', d.xa ? 'Xả dấu' : '', d.sau ? 'Nối chuỗi' : '', d.khi ? 'Có điều kiện' : '', d.rut ? 'Rút ' + d.rut + ' lượt chờ' : '', d.ult ? '' : 'Dùng được +' + NO_DUNG + ' nộ', !d.ult && o && KN_MO[o] > 1 ? 'Mở ở cấp ' + KN_MO[o] : ''].filter(Boolean);
}
// bị động: k là khoá trong NET ('cualo', 'cualo2'...). Nơi chật thì vẫn dùng câu ngắn NET[k].mo
const vanNet = k => VAN_NET[k] || NET[k].mo;
