/* ===== Lời kể kỹ năng: mỗi kỹ năng, mỗi bị động là một đoạn văn liền mạch =====
   Chữ nằm ở van_<hệ>.js, số thì lấy từ KN và FX lúc vẽ nên đổi số ở skills.js là chữ đổi theo. Cả bản 2D lẫn 3D đọc chung một nguồn này.
   Chỗ điền số trong ngoặc nhọn:
   {suc}: "145% Công", biết chỉ số con đang xem thì kèm "(chừng 64 điểm)"    {lan}: số nhát    {cd}: "2 lượt" phải chờ
   {gay.bong}: tỉ lệ dính "25%"    {luot.bong}: "2 lượt"    {fx.bong}: con số của chính hiệu ứng đó, xem FXS
   {chi} {neu} {ket} {xuyen} {hoi} {khien} {hut} {hoiM} {hoiY}: phần trăm, có sẵn dấu %    {no} {noM} {cuop}: số nộ, chưa có chữ "nộ" */
const VAN = {}, VAN_NET = {};
// con số nằm trong lời giải thích của từng hiệu ứng (khớp với FX[..].mo)
const FXS = { bong: '6%', uot: '30%', te: '2 lượt', cham: '35%', nut: '30%', cay: '25%', hang: '30%', nhanh: '30%', hoi: '8%', gai: '30%' };
// x: con đang xem { atk, mag }
function vanKN(k, x) {
  const d = KN[k], v = VAN[k]; if (!v) return NOI_VAN(k, x); const luot = f => { const e = [...d.gay || [], ...d.cho || [], ...d.tu || []].find(l => l[0] === f); return e ? e[e.length - 1] + ' lượt' : '?'; };
  return v.replace(/\{(\w+)(?:\.(\w+))?\}/g, (_, a, b) => {
    if (a === 'suc') { const A = x ? d.k === 'c' ? x.atk : x.mag : 0; return d.suc + '% ' + (d.k === 'c' ? 'Công' : 'Phép') + (A ? ' (chừng ' + Math.round(A * d.suc / 100) + ' điểm)' : ''); }
    if (a === 'lan') return '' + (d.lan || +d.to[1]); if (a === 'cd') return d.cd + ' lượt'; if (a === 'gay') return (d.gay || []).find(l => l[0] === b)[1] + '%'; if (a === 'luot') return luot(b); if (a === 'fx') return FXS[b];
    if (a === 'neu') return d.neu[1] + '%'; if (a === 'no' || a === 'noM' || a === 'cuop') return '' + d[a]; return d[a] + '%';
  });
}
// chưa có lời kể thì nối các ý cũ lại, để không bao giờ trống
const NOI_VAN = (k, x) => dongKN(k, 'lua', 0, x).slice(0, -1).map(l => l[1]).join(' ');
// mấy nhãn nhỏ cạnh tên: hệ, chờ hồi, nộ, cấp mở. Đoạn văn khỏi phải nhắc lại
function nhanKN(k, el, o = 0, nt) {
  const d = KN[k]; return [d.n ? 'Không tính hệ' : d.suc ? 'Hệ ' + EL[el].ten : '', d.ult ? 'Cần ' + (nt === 'muc2' ? 75 : NO_MAX) + ' nộ' : d.cd ? 'Hồi ' + d.cd + ' lượt' : 'Lượt nào cũng dùng được', d.ult ? '' : 'Dùng được +' + NO_DUNG + ' nộ', !d.ult && o && KN_MO[o] > 1 ? 'Mở ở cấp ' + KN_MO[o] : ''].filter(Boolean);
}
// bị động: k là khoá trong NET ('cualo', 'cualo2'...). Nơi chật thì vẫn dùng câu ngắn NET[k].mo
const vanNet = k => VAN_NET[k] || NET[k].mo;
