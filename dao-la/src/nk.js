/* ===== Nhật ký, dòng tin và chữ nổi trong trận, viết bằng hình =====
   Luật trận (engine.js) vẫn ghi nhật ký bằng câu đầy đủ, phép thử nhatky.cjs đọc câu đó. Ở đây chỉ đổi mỗi câu thành một dòng hình để hiện lên màn;
   giữ tay lên dòng nào thì đọc được nguyên câu. Bản 2D và bản 3D dùng chung. Xem cách viết dòng hình ở bt.js */
Object.assign(BTG, { cham: ['i_tay', 'Chạm vào'], dung: ['i_choi', 'Dùng ngay'], vekn: ['i_kn', 'Về kỹ năng'], can3: ['i_guc', 'Đánh gục cả ba'] });
const matH = u => `{m${u.side ? 1 : 0}_${u.id}_${+u.evo || 0}}`;
const FXT = Object.fromEntries(Object.keys(FX).map(k => [FX[k].ten, k])), FXR = Object.keys(FXT).sort((a, b) => b.length - a.length).join('|');
const fxMat = l => l.split(', ').map(t => FXT[t] ? `{f_${FXT[t]}}×` : t).join(' ');
const nkTim = (o, ten) => Object.keys(o).find(k => o[k].ten === ten);
// lý do đi kèm một con số: ', chí mạng', ', 9% máu tối đa', ', hút 20% của 100'
const nkVi = s => s.split(', ').filter(Boolean).map(t => t === 'chí mạng' ? '{chi}' : t === 'vô hiệu' ? '{vohieu}Vô hiệu' : t === 'đã đầy' ? '' : t.replace(/^([\d,]+)% máu tối đa/, '$1%{mau}').replace(/^hút (\d+)% của \d+$/, '{hut}$1%').replace(/^nhờ duyên$/, '{duyen}').replace(/^nhờ Hồi$/, '{f_hoi}').replace(/^bộ (.+)$/, '{do}$1').replace(/^lúc vào trận$/, '{danh}')).filter(Boolean).map(t => '  ' + t).join('');
const luatH = l => l.ic || l.el || (l.nang ? 'no' : l.hoi != null ? 'hoi' : 'nang');
const F_ = '(\\{m[01]_\\w+\\})', Q_ = '(\\d+)', NKQ = [
  [`^${F_} nhận ${Q_} sát thương(?:, khiên đỡ ${Q_})?, mất ${Q_} máu \\(${Q_} còn ${Q_}\\)(.*)$`, (m, f, d, sh, re, a, z, r) => `${f} ${sh ? `{sat}${d}  {khien}−${sh}  ` : ''}${+re ? `{mau}−${re}  ${a} {sang} ${z}` : ''}${nkVi(r)}`],
  [`^${F_} bị Bỏng, mất ${Q_} máu \\(${Q_} còn ${Q_}\\), (\\d+)% máu tối đa(.*)$`, (m, f, d, a, z, p, r) => `${f} {f_bong}{mau}−${d}  ${a} {sang} ${z}  ${p}%{mau}${r}`],
  [`^${F_} hồi ${Q_} máu \\(${Q_} thành ${Q_}\\)(.*)$`, (m, f, h, a, z, r) => `${f} {hoi}+${h}  ${+h ? `${a} {sang} ${z}` : 'đầy'}${nkVi(r)}`],
  [`^${F_} không hồi được máu$`, '$1 {hoi}×0'], [`^${F_} đứng dậy với ${Q_} máu.*$`, '$1 {song}{mau}$2'],
  [`^${F_} nhận ${Q_} khiên \\(tổng ${Q_}\\), ([\\d,]+)% máu tối đa(.*)$`, (m, f, n, t, p, r) => `${f} {khien}+${n}${n === t ? '' : `  = ${t}`}  ${p}%{mau}${nkVi(r)}`], [`^${F_} bị phá ${Q_} khiên$`, '$1 {pha}{khien}−$2'],
  [`^${F_} ([+−])${Q_} nộ \\(${Q_} thành ${Q_}\\)$`, '$1 {no}$2$3  $4 {sang} $5'], [`^${F_} bị đánh trúng, \\+${Q_} nộ \\(thành ${Q_}\\)$`, '$1 {trung}{no}+$2  {sang} $3'], [`^Tốn ${Q_} nộ, còn 0$`, '{no}−$1  {sang} 0'], [`^${F_} bị lấy ${Q_} nộ \\(còn ${Q_}\\)$`, '$1 {no}−$2  {sang} $3'],
  [`^(Phe địch|Đội mình) \\+${Q_} nộ: (.*)$`, (m, a, n, l) => `${a[0] === 'P' ? '{dich3}' : '{ban3}'}{no}+${n}  ${l.replace(/(\d+) thành (\d+)/g, '$1 {sang} $2').replace(/, /g, '  ')}`],
  [`^${F_} (?:bị|nhận) (${FXR}) (?:${Q_} lượt|hết vòng): .*$`, (m, f, t, n) => `${f} {f_${FXT[t]}}${t}  ${n ? `{luot}${n}` : '{vd}'}`], [`^${F_} không dính (${FXR}) \\(tỉ lệ (\\d+)%\\)$`, (m, f, t, p) => `${f} {f_${FXT[t]}}×  ${p}%`], [`^${F_} không bị (${FXR}) nhờ (.+)$`, (m, f, t, n) => `${f} {f_${FXT[t]}}×  {net}${n}`],
  [`^${F_} vừa mất lượt nên không dính (${FXR})$`, (m, f, t) => `${f} {f_${FXT[t]}}×  vừa mất lượt`], [`^${F_} là trùm, cưỡng lại được (${FXR}) \\(50%\\)$`, (m, f, t) => `${f} {trum}{f_${FXT[t]}}×  50%`],
  [`^${F_} hết Bỏng vì bị Ướt$`, '$1 {f_uot} {f_bong}×'], [`^${F_} đang Ướt nên không Bỏng, nhưng hết Ướt$`, '$1 {f_bong}× {f_uot}×'], [`^${F_} bị đánh nên tỉnh ngủ$`, '$1 {trung} {f_ngu}×'],
  [`^${F_} được gỡ (.+)$`, (m, f, l) => `${f} {sach}${fxMat(l)}`], [`^${F_} (?:hết|mất) (.+)$`, (m, f, l) => `${f} ${fxMat(l)}`],
  [`^${F_} bị đẩy xuống đi cuối vòng này$`, '$1 {cuoi}'], [`^${F_} đã đi rồi, vòng sau phải đi cuối$`, '$1 {vd}+1 {cuoi}'], [`^${F_} được đi ngay sau lượt này$`, '$1 {dau}'], [`^${F_} đã đi rồi, vòng sau được đi đầu$`, '$1 {vd}+1 {dau}'],
  [`^${F_} Né được, không mất máu$`, '$1 {f_ne}Né'], [`^${F_} gục$`, '$1 {guc}'], [`^${F_} (?:bị|đang) (Tê|Ngủ gật) nên mất lượt$`, (m, f, t) => `${f} {f_${FXT[t]}}{luot}−1`], [`^${F_} gọi sét đánh ${F_}$`, '$1 {set}{sang} $2'],
  [`^Bị động (.+?) của ${F_}(?:: (.*))?$`, (m, t, f, r) => `${f} {net}${t}${r ? '  ' + r.replace(/Phép (\d+) lên (\d+)/, '{phep}$1 {sang} $2').replace(/Công (\d+) lên (\d+)/, '{cong}$1 {sang} $2').replace(/Tốc (\d+) lên (\d+)/, '{toc}$1 {sang} $2').replace(' (', '  (').replace(/, /g, '  ') : ''}`],
  ['^Thứ tự đi: (.*)$', (m, l) => '{toc}  ' + l.replace(/ \(Tốc (\d+)\)/g, '$1').replace(/, /g, '  ')], ['^Nắng gắt: .*×([\\d,]+)$', '{nang}{sat}×$1'], ['^(Đội mình (?:thắng|thua))$', (m, t) => (t.endsWith('ng') ? '{cup}' : '{thua}') + t],
].map(([r, f]) => [new RegExp(r), f]);
// một câu nhật ký thành dòng hình. e: dòng trong b.log
function nkHinh(b, e) {
  if (e.h != null && e.hs === e.s) return e.h; if (!b.nkM) b.nkM = new Map(b.units.map(u => [b.goi(u), matH(u)])); const s = e.s.replace(/\[[01][^\]]*\]/g, m => b.nkM.get(m) || m.slice(2, -1)).replace(/[.:]$/, ''), u = e.u; let h = null, m; e.hs = e.s;
  if (e.t === 'vong') h = '{vd}' + e.r;
  else if (e.t === 'kn') { const d = KN[e.k], n = /vào (\d+) chỗ/.exec(s); h = `${matH(u)} {k_${e.k}}${d.ten}` + (d.to === 's' ? '' : d.to === 'e' || d.to === 'a' ? `  {sang} ${e.v === u ? '{minh}' : matH(e.v)}` : d.to === 'A' ? `  {sang} ${u.side ? '{dich3}' : '{ban3}'}` : d.to === 'E' ? `  {sang} ${u.side ? '{ban3}' : '{dich3}'}` : `  {sang} {ngau}×${n ? n[1] : 1}`); }
  else if (m = /^Bảo vật (.+?)(?: đủ (\d+) [^:]+)?: /.exec(s)) { const k = nkTim(BAU, m[1]), B = BAU[k]; h = `{${k}}${B.ten}  ${m[2] ? '' : bhNap(B) + '  {sang} '}${bhHT(B)}`; }
  else if (/^Túi quà: /.test(s)) h = '{tui}  ' + s.slice(9).split(', ').map(t => `{${nkTim(QUA, t)}}`).join(' ');
  else if (m = /^Đội mình dùng (.+?)(?: (?:lên|cho) (\{m\w+\}))?: /.exec(s)) { const k = nkTim(QUA, m[1]); h = `{ban3} {${k}}${m[1]}${m[2] ? '  {sang} ' + m[2] : ''}  ${bhHT(QUA[k])}`; }
  else if (m = /^Sưu tập \((\d+) loài\)/.exec(s)) h = `{suu}${m[1]}  ${bhSuu(b.ht.suu)}`;
  else if (m = /^Luật (.+)$/.exec(s)) h = `{${luatH(b.luat)}}${m[1]}`;
  else if (/được cộng riêng: /.test(s)) h = `${matH(u)} ${bhSuc({ them: u.bo.them })}`;
  else if (e.c && u && u.bo && (m = /^Duyên (.+?) bậc (\d)/.exec(s))) { const d = u.bo.ds.find(d => d.ten === m[1]); h = d ? `{duyen}${d.ten}  ${bhHK[d.n](so(d.v))}` : null; }
  else if (/^Vào trận/.test(s)) h = `{danh}Vào trận${b.luat ? `  {${luatH(b.luat)}}${b.luat.ten}: ${lc(b.luat.mo)}` : ''}`; else if (/^Ban đêm, duyên/.test(s)) h = '{dem}{duyen}50%  {suu}100%'; else if (/soi được bộ sưu tập/.test(s)) h = `{dich3}{duyen}  ${[b.ht.dich && bhSuc({ them: b.ht.dich }), b.ht.dichSuu && b.ht.dichSuu.n && bhSuu(b.ht.dichSuu)].filter(Boolean).join('  ')}`;
  if (h == null) { h = s; for (const [r, f] of NKQ) if (r.test(s)) { h = s.replace(r, f); break; } } return e.h = h.replace(/ {3,}/g, '  ').trim();
}
// cách tính sát thương: mỗi hệ số một hình
const HSO = { 'địch Ướt': '{f_uot}', 'Hăng': '{f_hang}', 'Cay mắt': '{f_cay}', 'địch dưới nửa máu': '{ket}', 'bộ Lửa Rơm': '{do}Lửa Rơm', 'Lửa Rơm vòng đầu': '{do}{vd}1-2', 'bộ Sương Muối': '{do}Sương Muối', 'duyên đỡ bớt': '{duyen}{nhe}', 'nắng gắt': '{nang}', 'chí mạng': '{chi}', 'dao động': ' may rủi' };
const HET = Object.fromEntries(HE_IDS.map(k => [EL[k].ten, k]));
const hetH = s => s.split('/').map(p => HET[p] ? `{${heBT(HET[p])}}` : p).join('');
function hsoH(t, b) { let m; if (HSO[t]) return HSO[t]; if (m = /^(Giáp|Kháng) (\d+)( đã nứt)?$/.exec(t)) return `${m[1] === 'Giáp' ? '{giap}' : '{khang}'}${m[2]}${m[3] ? '{f_nut}' : ''}`; if (m = /^(\S+) (khắc|kháng|vô hiệu) (\S+)$/.exec(t)) if (m[1].split('/').every(p => HET[p]) && m[3].split('/').every(p => HET[p])) return `${hetH(m[1])}${m[2] === 'khắc' ? '{len}' : m[2] === 'kháng' ? '{xuong}' : '{vohieu}'}${hetH(m[3])}`; if ((m = /^địch (.+)$/.exec(t)) && FXT[m[1]]) return `{f_${FXT[m[1]]}}`; if (b.luat && b.luat.ten === t) return `{${luatH(b.luat)}}`; return '{net}' + t; }
const nkTinh = (b, e) => e.cth || (e.cth = e.ct.replace(/^Công /, '{cong}').replace(/^Phép /, '{phep}').replace(/ × ([\d,]+) \(([^()]+)\)/g, (m, x, t) => `  ×${x}${hsoH(t, b)}`).replace(/ = (\d+)$/, '  = $1'));
const nkCau = e => (e.s + (e.ct ? ' Cách tính: ' + e.ct + '.' : '')).replace(/\[[01]([^\]]*)\]/g, '$1');

/* Tấm nhật ký trượt ra từ bên phải, màn nào cũng gọi được: K là trạng thái của tấm (nkMoi()), b là trận. K.mo: đang mở; K.day = 1: kéo xuống dòng mới nhất; K.ct: có hiện cách tính */
const nkMoi = () => ({ mo: false, y: 0, day: 1, ct: S.opt.ct !== 0, at: 0, sc: { y: 0 } });
const NK_LOAI = { hit: 'Trúng đòn', dmg: 'Mất máu', hoi: 'Hồi máu', khien: 'Khiên', no: 'Nộ', fx: 'Hiệu ứng', ne: 'Né', net: 'Bị động', ko: 'Gục', kn: 'Dùng kỹ năng', luot: 'Mất lượt', ht: 'Được giúp', vong: 'Vòng đấu', info: 'Ghi chú', end: 'Hết trận' };
function veNhatKy(K, b) {
  const L = b.log, w = K.rong = Math.min(560, W * .62), x = W - w, h = H, z = 13.6, lh = 21.5; G.fillStyle = 'rgba(8,20,26,.35)'; G.fillRect(0, 0, x, h); zone('nkx0', 0, 42, x, h, () => { K.mo = false; }, { snd: 0 }); rr(x, -6, w + 20, h + 12, 0, 'rgba(16,30,38,.97)', INK, 3); zone('nkb', x, 0, w, h, null); zones.goi = null;
  ico(G, 'nhatky', x + 12, 6, 28); tx('Nhật ký', x + 47, 21, 18, '#ffe9a3', { f: 'd' }); nutHinh('nkct', x + w - 92, 4, 32, 'so', () => { K.ct = !K.ct; S.opt.ct = K.ct ? 1 : 0; commit(); }, { on: K.ct, ten: K.ct ? 'Ẩn cách tính' : 'Hiện cách tính' }); ibtn('nkx', x + w - 44, 5, 30, 'x', () => { K.mo = false; }, '#7b6a5c');
  // đo chiều cao từng dòng một lần, chỉ vẽ dòng đang thấy
  const kw = Math.round(w) + (K.ct ? 'c' : '') + Math.round(RS() * 100); if (K.kw !== kw) { K.kw = kw; K.at = 0; K.hs = []; K.tot = 0; }
  for (; K.at < L.length; K.at++) { const e = L[K.at], v = {}; if (e.t === 'vong') v.h = 32; else { v.dau = e.t === 'kn' || e.t === 'luot' || e.t === 'ht'; v.x = e.c ? 20 : 0; v.w = w - 40 - v.x; v.ls = bhDong(nkHinh(b, e), v.w, z, v.dau ? 'x' : 'b'); v.ct = e.ct && K.ct ? bhDong(nkTinh(b, e), v.w - 14, 12.2, 'b') : null; v.h = v.ls.length * lh + (v.ct ? v.ct.length * 18 + 3 : 0) + (v.dau ? 7 : 1); } v.y = K.tot; K.tot += v.h; K.hs.push(v); }
  const sc = K.sc, vh = h - 46, day = sc.y >= (sc.max || 0) - 6 || K.day; scrollBox(sc, x + 12, 42, w - 26, vh, K.tot + 8, () => {
    if (day && !(P && P.sc === sc)) sc.y = sc.max; K.day = 0; for (let i = 0; i < K.hs.length; i++) {
      const v = K.hs[i], e = L[i], y = 42 + v.y; if (v.y + v.h < sc.y - 4 || v.y > sc.y + vh + 4) continue; const X = x + 22 + (v.x || 0); goi(x + 12, y, w - 26, v.h, NK_LOAI[e.t] || 'Ghi chú', nkCau(e));
      if (e.t === 'vong') { rr(x + 12, y + 6, w - 34, 22, 7, '#2b5560'); bh(nkHinh(b, e), x + 20, y + 17, 14, '#ffe9a3', { goi: 0 }); continue; }
      if (v.dau) rr(x + 12, y + 3, 4, v.h - 4, 2, e.t === 'ht' ? GOLD : e.u && e.u.side ? '#d8573f' : '#3f8fd0'); const c = e.t === 'ht' ? '#ffd970' : v.dau ? '#fff' : e.t === 'net' ? '#ffe58a' : e.t === 'hoi' ? '#b7f08c' : e.t === 'khien' ? '#bfe9f7' : e.t === 'ko' ? '#ff8f7a' : e.t === 'no' ? '#f3b27c' : '#e3ecec';
      let q = y + (v.dau ? 4 : 0); for (const l of v.ls) { bh(l, X, q + lh / 2, z, c, { f: v.dau ? 'x' : 'b', goi: 0, max: v.w }); q += lh; } if (v.ct) for (const l of v.ct) { bh(l, X + 14, q + 8, 12.2, '#9db7bb', { f: 'b', goi: 0, max: v.w - 14 }); q += 18; }
    }
  });
  if (!L.length) tx('Chưa có gì', x + 20, 70, 14, '#d5e2e3'); if (sc.max > 0 && sc.y < sc.max - 60) nutHinh('nkd', x + w / 2 - 19, h - 48, 38, 'xuongcuoi', () => { K.day = 1; });
}

// ---- chữ của trận bằng hình ---- cùng việc với các hàm trùng tên ở LOI (noi.js), nhưng trả về dòng hình
const LOIH = {
  // hành động gần nhất; het: thêm kết quả của nó
  tin(b, het = 1) {
    const L = b.log; let i = L.length - 1; while (i > 0 && L[i].t !== 'kn' && L[i].t !== 'luot') i--; const e = L[i]; if (!e || e.t !== 'kn' && e.t !== 'luot') return ''; let s = nkHinh(b, e); if (!het) return s; const kq = new Map(); for (let j = i + 1; j < L.length && L[j].c; j++) { const q = L[j]; if (q.t === 'hit') { const c = kq.get(q.v) || { r: 0, d: 0 }; c.r += q.real; c.d += q.d; kq.set(q.v, c); } }
    const mot = kq.size === 1 && kq.has(e.v); for (const [v, c] of kq) s += (mot ? ' ' : '  ' + matH(v)) + (c.r ? `{mau}−${c.r}` : c.d ? '{khien}' : '{vohieu}') + (v.hp <= 0 ? '{guc}' : ''); return s;
  },
  // câu nhắc ở thanh tin. o: { mine đang chờ người chơi, i ô đang chọn (không chọn thì -1), tin dòng hình của hành động gần nhất, moi người mới chưa dùng kỹ năng lần nào (vẫn đọc bằng lời), auto }
  nhac(b, o) {
    if (o.mine && !(o.i >= 0)) return o.moi ? 'Chạm kỹ năng để chọn đánh, giữ tay lên kỹ năng để xem mô tả' : o.tin; if (o.mine) { const k = b.cur.kn[o.i], vi = b.vi(b.cur, o.i); const dk = typeof knEff === 'function' ? knEff(k, b.cur.dang) : KN[k]; return vi ? `{k_${k}} ${vi}` : LOI.mot(k, b.cur.dang) ? `{cham}{sang}${dk.to === 'e' ? '{dich}' : '{ban}'}` : `{cham}{sang}{k_${k}}`; } return o.tin || (o.auto ? '{tu}' : '');
  },
  // câu nhắc lúc mở túi quà. i: ô quà đang chọn, không chọn thì -1
  nhacTui(b, i, mine) { const k = i >= 0 ? b.qua[i] : null, d = k && QUA[k]; return !mine ? 'Chờ tới lượt đội mình' : d ? `{cham}{sang}${{ a: '{ban}', e: '{dich}', g: '{guc}' }[d.to] || '{' + k + '}'}` : b.daAn === b.luotSo ? '{tui}{tich}  {sang} {kn_}' : nhanMoi('tui') ? 'Dùng một món không mất lượt' : '{tui}{luot}×0'; },
  // ước lượng: khoảng bao nhiêu, mỗi nhát, và khắc hệ hay hạ được. o: { n, m, kill, ne, nhat }
  uoc: o => o.m === 0 ? '{vohieu}×0' : `~${o.n}${o.nhat ? '{ngau}' : ''}${o.ne ? '{f_ne}' : o.kill ? '{guc}' : o.m >= 2 ? '{len}×2' : o.m > 1 ? '{len}' : o.m <= 0.5 ? '{xuong}×0,5' : o.m < 1 ? '{xuong}' : ''}`,
  // dòng nhỏ dưới tên trận: vòng mấy, luật gì
  vong(T, n = T.b.round || 1) { return '{vd}' + n + (T.luat && !T.luat.tot ? `  {${luatH(T.luat)}}${T.luat.ten}` : '') + (n >= HOT_ROUND ? '  {nang}+' + 20 * (n - HOT_ROUND + 1) + '%' : ''); },
  // tên hiệu ứng: ba lần đầu gặp thì còn kèm chữ
  fx: id => `{f_${id}}` + (nhanMoi('f_' + id) ? FX[id].ten : ''),
};
// thanh tin: dòng hình t nằm trong viên tối, chạm thì mở nhật ký, giữ tay thì đọc nguyên câu. f: màn trận; vang: đang báo vì sao chưa dùng được
function veTin(t, f, y, vang, x = 8, maxW = W - 16) { if (!t || maxW < 60) return; const z = 14, w = Math.min(maxW, bhW(t, z) + 22); rr(x, y - 1, w, 23, 11.5, vang ? '#7e2b33' : 'rgba(10,28,34,.82)', vang ? GOLD : null, 2); bh(t, x + 11, y + 10.5, z, '#eef6f5', { max: w - 22, goi: 0 }); const cu = t === f.tinH && f.tin; zone('tin', x - 4, y - 7, w + 8, 34, () => { f.nk.mo = true; f.nk.day = 1; f.soi = -1; }, cu ? { ten: 'Vừa rồi', cau: cu.replace(/\[[01]([^\]]*)\]/g, '$1'), ic: 'nhatky' } : {}); }
/* Hàng nút góc phải trên cùng của trận. ds từ phải sang trái: { id, k, ten, on, fn, so, c }. x: mép phải, y, h: khung nút; cho: bề ngang được dùng. Luôn hiện tên khi đủ chỗ cho chuMin(12). Trả về mép trái của cả hàng */
function nutTran(ds, x, y, h, cho) {
  const nho = chuMin(12), z = h * .72, w0 = Math.max(38, h * 1.2), khe = 5;
  let cs = 12.5;
  const wt = (d, s) => z + 16 + tw_(d.ten, s) + (d.so ? tw_(d.so, nho) + 4 : 0);
  let coTen = ds.reduce((a, d) => a + wt(d, cs) + khe, 0) <= cho;
  if (!coTen) { cs = nho; coTen = ds.reduce((a, d) => a + wt(d, cs) + khe, 0) <= cho + 40; }
  const lon = Math.max(0, (44 / Math.min(1, U) - h) / 2);
  for (const d of ds) {
    const w = coTen ? wt(d, cs) : w0 + (d.so ? tw_(d.so, nho) + 2 : 0), p = isP(d.id) ? 1.5 : 0, m = d.on ? INK : '#fff';
    x -= w; rr(x, y + p, w, h, 9, d.on ? GOLD : d.c || '#2b5560', INK, 2.5);
    let q = x + (w - z - (coTen ? tw_(d.ten, cs) + 4 : 0) - (d.so ? tw_(d.so, nho) + 3 : 0)) / 2;
    ico(G, hinhBT(d.k), q, y + p + (h - z) / 2, z); q += z;
    if (d.so) { tx(d.so, q + 3, y + p + h / 2, nho, m); q += tw_(d.so, nho) + 3; }
    if (coTen) tx(d.ten, q + 4, y + p + h / 2, cs, m);
    zone(d.id, x - khe / 2, y - lon, w + khe, h + lon * 2, d.fn, { ten: d.ten, cau: d.cau, ic: hinhBT(d.k) }); x -= khe;
  }
  return x + khe;
}
