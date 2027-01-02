// ===== Tiến trình: bản lưu, thưởng, lên cấp, tiến hoá, trang bị (thuần số liệu) =====
// v giữ nguyên 1: bản cũ đọc thẳng vào được, trường nào thiếu thì lấy mặc định ở đây. tang: cành cao nhất đã qua, mai: đá mài
const newSave = () => ({ v: 1, t: 0, dev: '', team: [], own: {}, bag: [], gid: 1, xu: 60, la: 0, ho: 0, mai: 0, tang: 0, clear: 0, wins: 0, bau40: 0, lai: {}, tut: { ho6: 1, la7: 1, do7: 1 }, opt: { snd: 1, nh: 6, tg: 8, spd: 1 }, k: 7, bat: { v: 0, n: 0, h: {} }, dem: STAGES.map(() => 0), moc: 0, cd: {}, nk: { vao: 0, roi: 0, n: 0, loi: '', am: '' }, qua: { q_khoai: 2, q_omai: 1 }, ht: { q: ['q_khoai', 'q_omai', ''], b: '', v: -1 } });
// dem: ấn đã có ở từng ải đêm (bit 1 thắng, 2 không ai gục, 4 thắng nhanh), moc: mốc ấn đã nhận, cd: câu đố (1 đã giải, 2 đã về đội), bat: trốn tìm (v số ván, n số lần úp được, h số lần từng con thoát)
// team: xếp theo chỗ đứng, 0 bên trái, 1 ở giữa, 2 bên phải
// qua: số quà mỗi loại, ht: hành trang (q ba ô quà, b bảo vật, v bản cũ dùng để chọn vùng, giờ mỗi con tự có sức của quê nó), own[id].tm: điểm thân mật
function addThu(S, id, lv, evo = 0) { S.own[id] = { lv: Math.min(lv, LV_CAP), exp: 0, evo: +evo || 0, tm: 0, g: {} }; }
const gearOf = (S, id) => Object.keys(SLOT).map(o => S.bag.find(g => g.id === (S.own[id].g || {})[o]) || null);
const unitOf = (S, id) => { const o = S.own[id]; return { id, lv: o.lv, evo: o.evo, gears: gearOf(S, id) }; };
const CHO_TEN = ['Bên trái', 'Ở giữa', 'Bên phải'];
function doiCho(S, i, j) { const t = S.team; [t[i], t[j]] = [t[j], t[i]]; } // hai con đổi chỗ cho nhau
const teamUnits = S => S.team.map(id => unitOf(S, id));
// lực: chỉ số, cộng phần quy đổi của khiên, hồi máu mỗi lượt, đỡ đòn và nộ sẵn để thưởng nào cũng thấy lực tăng
const powerOfU = (u, them, suu = null) => { const s = statsOf(u.id, u.lv, u.evo, u.gears || [], them, suu), t = them || THEM0(), them2 = s.hp * 0.4 * ((1 + t.khien * 0.0075 + t.hoi * 0.04) / (1 - t.giam / 100) - 1) + t.nang * 0.4; return Math.round((powerOf(s) + them2) * (0.5 + 0.5 * (u.hpm || 1))); };
// rieng: { id: { them } } lấy từ sucDoi (gắn thêm _suu không liệt kê để powerOfT tự cộng Sưu tập)
const powerOfT = (us, rieng, suu = null) => { const ks = us.map(u => netK(u.id, u.evo)), f = suu || (rieng && rieng._suu) || null; return us.reduce((a, u) => a + powerOfU(u, themOf(ks, rieng && rieng[u.id] && rieng[u.id].them), f), 0); };
// lực đội mình: luôn là một con số duy nhất trên mọi bản đồ (ngày, đêm, Cây Đa, mục Thú, hành trang)
const BO_NGOAI = { rom: [2, 3], gom: [3], bac: [3], luavan: [3], suong: [2, 3], dong: [3] };
const mocBoNgoai = set => { let n = 0; if (set) for (const k in BO_NGOAI) for (const m of BO_NGOAI[k]) if ((set[k] || 0) >= m) n++; return n; };
// lực chiến: Máu/5 + Công + Phép + Giáp + Kháng + Tốc từ chỉ số cuối cùng, thưởng bộ đồ không cộng thẳng vào chỉ số tính thêm 3% mỗi mốc
function lucChien(u, them, suu = null) {
  const s = statsOf(u.id, u.lv, u.evo, u.gears || [], them, suu);
  const hp = Math.round(s.hp * (u.hpm || 1)), atk = Math.round(s.atk * (u.manh || 1)), mag = Math.round(s.mag * (u.manh || 1));
  return Math.round((hp / 5 + atk + mag + s.def + s.res + s.spd) * (1 + 0.03 * mocBoNgoai(s.set)));
}
const lucChienDoi = (us, rieng, suu = null) => { const f = suu || (rieng && rieng._suu) || null; return us.reduce((a, u) => a + lucChien(u, rieng && rieng[u.id] && rieng[u.id].them, f), 0); };
function lucChienPhan(u, them, suu = null) {
  const cap = lucChien({ id: u.id, lv: u.lv, evo: u.evo, gears: [], hpm: u.hpm, manh: u.manh }, null, null);
  const coDo = lucChien(u, null, null), coSuu = lucChien(u, null, suu), tong = lucChien(u, them, suu);
  return { cap, do: coDo - cap, suu: coSuu - coDo, duyen: tong - coSuu, tong };
}
function lucChienDoiPhan(us, rieng, suu = null) {
  const f = suu || (rieng && rieng._suu) || null, o = { cap: 0, do: 0, suu: 0, duyen: 0, tong: 0 };
  for (const u of us) { const p = lucChienPhan(u, rieng && rieng[u.id] && rieng[u.id].them, f); o.cap += p.cap; o.do += p.do; o.suu += p.suu; o.duyen += p.duyen; o.tong += p.tong; }
  return o;
}
const lucChienThu = (s, id) => { const x = s || (typeof S !== 'undefined' ? S : null); return x && x.own && x.own[id] ? lucChien(unitOf(x, id), sucCua(x, id).them, suuTong(x)) : 0; };
const lucDoiMinh = s => { const x = s || (typeof S !== 'undefined' ? S : null); return x ? lucChienDoi(teamUnits(x), sucDoi(x)) : 0; };
// ---- Bộ sưu tập: thân mật, duyên, sưu tập ----
const soTim = o => THAN_MOC.filter(m => (o.tm || 0) >= m).length;
function addThan(S, id, n) { const o = S.own[id]; if (!o) return 0; const a = soTim(o); o.tm = Math.min(THAN_MOC[THAN_MOC.length - 1], (o.tm || 0) + n); return soTim(o) - a; }
const mucCua = (S, id, t) => { const o = S.own[id]; return !o ? -1 : t === 'cap' ? o.lv : t === 'than' ? soTim(o) : daLon(id, o.lv, o.evo) ? 1 : 0; };
const mucDuyen = (S, k) => Math.min(...DUYEN[k].c.map(id => mucCua(S, id, DUYEN[k].t)));
const bacDuyen = (S, k) => DK[DUYEN[k].t].moc.filter(m => mucDuyen(S, k) >= m).length; // 0: còn thiếu con
const moThem = t => Object.keys(HK).filter(k => t[k]).map((k, i) => i ? lc(HK[k](so(r2(t[k])))) : HK[k](so(r2(t[k])))).join(', ') || 'chưa có gì';
// MỘT CON được gì từ duyên đôi có nó. hs: 0,5 lúc ban đêm
// trả về { them: tổng từng loại, ds: [{ l, k, b bậc, ten, ai, n loại, v trị, mo chữ }] }
function sucCua(S, id, hs = 1) {
  const them = THEM0(), ds = []; if (!S.own[id]) return { them, ds };
  const cong = (l, k, b, ten, ai, n, h) => { const v = n === 'nang' ? Math.ceil(h * hs) : r2(h * hs); them[n] = r2(them[n] + v); ds.push({ l, k, b, ten, ai, n, v, mo: HK[n](so(v)) }); };
  for (const k of duyenCua(id)) { const b = bacDuyen(S, k), D = DUYEN[k], kia = D.c.find(c => c !== id); if (b) cong('duyen', k, b, D.ten, tenThu(kia, S.own[kia].evo), D.k, D.h[b - 1]); }
  return { them, ds };
}
function sucDoi(S, hs = 1) {
  const o = Object.fromEntries(S.team.map(id => [id, sucCua(S, id, hs)]));
  Object.defineProperty(o, '_suu', { value: suuTong(S) });
  return o;
}
// câu ngắn nói một con đang được gì từ duyên
const moCua = b => b.ds.length ? moThem(b.them) : 'chưa có gì';
const lcN = (s, n) => n ? lc(s) : s;
// mọi duyên đang bật và tổng Sưu tập
function sucBo(S) {
  const ds = [];
  for (const k of D_IDS) { const b = bacDuyen(S, k), D = DUYEN[k]; if (b) ds.push({ l: 'duyen', k, b, ten: D.ten, ai: D.c.map(id => tenThu(id, S.own[id].evo)).join(' và '), mo: HK[D.k](so(D.h[b - 1])) }); }
  return { ds, suu: suuTong(S) };
}
// chụp lại các bậc duyên để biết vừa lên bậc nào
const chupBo = S => { const o = {}; for (const k of D_IDS) o['d' + k] = bacDuyen(S, k); return o; };
const moiBo = (S, cu) => { const m = chupBo(S), l = []; for (const k in m) if (m[k] > cu[k]) l.push({ ic: DK[DUYEN[k.slice(1)].t].ic, l: 'duyen', k: k.slice(1), b: m[k], s: 'Duyên ' + DUYEN[k.slice(1)].ten + (cu[k] ? ' lên bậc ' + m[k] : ' bậc ' + m[k]) + '. ' + DUYEN[k.slice(1)].c.map(id => tenThu(id, S.own[id].evo)).join(' và ') + ': ' + lc(HK[DUYEN[k.slice(1)].k](so(DUYEN[k.slice(1)].h[m[k] - 1]))) }); return l; };
// ---- Hành trang ----
const bauMo = (S, k) => BAU[k].canh ? S.tang >= BAU[k].canh : S.clear >= BAU[k].mo;
const bauDk = k => BAU[k].canh ? 'Qua cành ' + BAU[k].canh + ' của Cây Đa' : 'Qua ải ' + STAGES[BAU[k].mo - 1].ten;
const bauDung = S => bauMo(S, S.ht.b || 'b_mo') ? S.ht.b || 'b_mo' : null; // chưa chọn thì mang mõ
// ba ô quà: chỉ mang được món nào trong kho còn đủ số
const tuiQua = S => { const c = Object.assign({}, S.qua); return S.ht.q.map(k => k && c[k] > 0 ? (c[k]--, k) : null); };
const demO = 1; // ban đêm túi quà chỉ mở được 1 ô
function hoTro(S, at) {
  const dem = at && at.dem != null, hs = dem ? 0.5 : 1, rieng = sucDoi(S, hs), suu = suuTong(S), l = Object.values(rieng); let q = tuiQua(S); if (dem) q = q.filter(Boolean).slice(0, demO);
  // thú câu đố soi được: mỗi loại duyên lấy trung bình cả đội, kèm phần cộng thẳng Sưu tập
  const dich = at && at.do ? Object.fromEntries(Object.keys(HK).map(k => { const v = l.reduce((a, x) => a + x.them[k], 0) / Math.max(1, l.length); return [k, k === 'nang' ? Math.round(v) : Math.round(v * 10) / 10]; })) : null;
  return { rieng, suu, hs, bau: bauDung(S), qua: q, dich, dichSuu: at && at.do ? suu : null };
}
const themQua = (S, k, n = 1) => { S.qua[k] = Math.min(QUA_CAP, (S.qua[k] || 0) + n); };
function roiQua(S, rnd, n) { const o = []; for (let i = 0; i < n; i++) { let r = rnd() * Q_IDS.reduce((a, k) => a + QUA[k].w, 0), k = Q_IDS[0]; for (const j of Q_IDS) if ((r -= QUA[j].w) < 0) { k = j; break; } themQua(S, k); o.push(k); } return o; }
function choAn(S, id, k) { if (!(S.qua[k] > 0) || !S.own[id] || soTim(S.own[id]) >= THAN_MOC.length) return null; S.qua[k]--; const me = ME[id] === k, n = me ? THAN_DUOC.me : THAN_DUOC.an; return { me, n, tim: addThan(S, id, n) }; }
const foesFor = i => STAGES[i].foe.map(([id, lv, evo, hpm]) => ({ id, lv, evo: evo || 0, hpm: (hpm || 1) * (STAGES[i].day || 1), boss: hpm > 1, gears: [] }));
// độ ngẫu hứng của máy theo ải: ải đầu đánh hiền
// ---- Cây Đa: cành n (từ 1) luôn ra đúng một đội, thua thì nghĩ cách rồi leo lại ----
const DA_THU = SP_IDS.filter(i => !SPECIES[i].mot);
const daNho = new Map();
function canhOf(n) {
  if (daNho.has(n)) return daNho.get(n);
  const r = rngFrom(n * 7919 + 1098261), lv = Math.round(5 + n * 0.9 + n * n * 0.002), boss = n % 5 === 0, ids = [], k = Math.floor((n - 1) / 5), evo = lv >= 10 ? 1 : 0;
  // chủ cành đi vòng qua đủ cả 24 con, mấy con còn lại bốc đều nhau
  const pick = () => { let id; do id = DA_THU[Math.floor(r() * DA_THU.length)]; while (ids.includes(id)); ids.push(id); return id; }, mid = boss ? DA_THU[(k * 7 + 4) % DA_THU.length] : null; if (mid) ids.push(mid);
  const a = pick(), b = boss ? mid : pick(), c = pick();
  const r2 = rngFrom(n * 6151 + 1573117), nh = () => evo && r2() < 0.45 ? 2 : evo;
  const st = { n, ten: 'Cành ' + n, sc: 'da', boss: boss ? 1 : 0, luat: LUAT[k % LUAT.length], lv, foe: [[a, lv, nh()], [b, boss ? lv + 1 : lv, nh(), boss ? 1.3 + Math.min(0.5, n * 0.008) : 1], [c, lv, nh()]] };
  daNho.set(n, st); if (daNho.size > 400) daNho.delete(daNho.keys().next().value); return st;
}
const daFoes = n => canhOf(n).foe.map(([id, lv, evo, hpm]) => ({ id, lv, evo, hpm: hpm || 1, boss: hpm > 1, gears: [] }));
const daNoise = n => Math.max(0.08, 0.5 - n * 0.02);
// cành gần nhất phía trên có con này (không tính chủ cành vì không bắt được)
const canhCo = (id, tu) => { for (let n = tu; n < tu + 40; n++) if (canhOf(n).foe.some(f => f[0] === id && !(f[3] > 1))) return n; return 0; };

const foeNoise = i => [0.9, 0.8, 0.7, 0.35, 0.5, 0.35, 0.4, 0.35, 0.3, 0.3, 0.25, 0.15][i];
function gainExp(o, n) { let up = 0; o.exp += n; while (o.lv < LV_CAP && o.exp >= expNeed(o.lv)) { o.exp -= expNeed(o.lv); o.lv++; up++; } if (o.lv >= LV_CAP) o.exp = 0; return up; }
// một dòng phụ mới, loại chưa có trên món
function rollSub(g, rnd, tru) { const pool = Object.keys(LINE).filter(k => k !== g.main && k !== tru && !g.sub.some(s => s[0] === k)); if (!pool.length) return null; const k = pool[Math.floor(rnd() * pool.length)]; return [k, Math.round(LINE[k].b * (0.45 + rnd() * 0.35) * 10) / 10]; }
// tỉ lệ rơi nền của 5 bậc: 60 / 25 / 10 / 4 / 1 phần trăm. Vùng 1 trần Khá (2), vùng 2 trần Quý (3), vùng 3/đêm/Cây Đa đủ 5 bậc; trùm +1 bậc
const GEAR_W = [0, 60, 25, 10, 4, 1];
const gearMaxQ = (tier, boss) => Math.min(QUAL_MAX, (tier >= 2 ? QUAL_MAX : tier + 2) + (boss ? 1 : 0));
function rollGear(S, rnd, minQ = 1, tier = 0, maxQ = null) {
  const pick = a => a[Math.floor(rnd() * a.length)], o = pick(Object.keys(SLOT));
  const hi = clamp(maxQ != null ? maxQ : gearMaxQ(tier, 0), 1, QUAL_MAX), lo = clamp(minQ, 1, hi);
  const coBaoDam = S && typeof S.bau40 === 'number' && hi >= QUAL_MAX;
  let q = lo;
  if (coBaoDam && S.bau40 >= BAU_MOC) {
    q = QUAL_MAX;
    S.bau40 = 0;
  } else {
    let tong = 0; for (let i = lo; i <= hi; i++) tong += GEAR_W[i];
    let r = rnd() * tong;
    for (let i = lo; i <= hi; i++) { r -= GEAR_W[i]; if (r < 0) { q = i; break; } }
    if (coBaoDam) S.bau40 = q >= QUAL_MAX ? 0 : S.bau40 + 1;
  }
  const main = pick(SLOT[o].mains), sub = [];
  const g = { id: S.gid++, o, bo: pick(Object.keys(SETS).filter(k => SETS[k].a <= tier)), q, lv: 0, main, sub, m: 0 };
  for (let i = 1; i < q && g.sub.length < SUB_CAP; i++) { const s = rollSub(g, rnd); if (s) sub.push(s); }
  return g;
}
const upCost = g => Math.round((18 + 16 * g.lv) * (0.7 + g.q * 0.3) / 2) * 2;
const upDa = g => g.lv < GEAR_DA ? 0 : 1 + (g.lv - GEAR_DA);
const sellOf = g => 12 * g.q + 10 * g.lv;
const raOf = g => [0, 1, 1, 2, 5, 8][g.q] + Math.floor(g.lv / 3); // rã ra mấy viên đá mài
// mỗi 3 cấp: thêm một dòng phụ, đủ dòng rồi thì tăng một dòng. Trả về [loại, trị mới, có phải dòng mới không]
function mocGear(g, rnd) {
  const out = []; while ((g.m || 0) < Math.floor(g.lv / GEAR_MOC)) {
    g.m = (g.m || 0) + 1; const moi = g.sub.length < SUB_CAP ? rollSub(g, rnd) : null; if (moi) { g.sub.push(moi); out.push([moi[0], moi[1], 1]); continue; }
    if (!g.sub.length) continue; const s = g.sub[Math.floor(rnd() * g.sub.length)]; s[1] = Math.round((s[1] + LINE[s[0]].b * (0.3 + rnd() * 0.2)) * 10) / 10; out.push([s[0], s[1], 0]);
  } return out;
}
function nangGear(S, g, rnd) { const c = upCost(g), d = upDa(g); if (g.lv >= GEAR_CAP || S.xu < c || S.mai < d) return null; S.xu -= c; S.mai -= d; g.lv++; return mocGear(g, rnd); }
function raGear(S, g) { const n = raOf(g); S.mai += n; S.bag = S.bag.filter(k => k !== g); return n; }
// đổi một dòng phụ: tính ra dòng mới, người chơi chọn lấy hay giữ
const doiGia = g => ({ mai: Math.max(1, g.q - 1), xu: 20 + 20 * g.q });
function doiDong(S, g, i, rnd) { const c = doiGia(g); if (S.xu < c.xu || S.mai < c.mai) return null; S.xu -= c.xu; S.mai -= c.mai; const cu = g.sub[i], k = rollSub(g, rnd) || [cu[0], cu[1]]; k[1] = Math.round((k[1] + Math.max(0, cu[1] - LINE[cu[0]].b * 0.8) / LINE[cu[0]].b * LINE[k[0]].b) * 10) / 10; return k; }
// ghép: món chính cùng 2 món cùng bậc, lên một bậc, giữ cấp và các dòng, thêm một dòng nếu còn chỗ
const ghepGia = g => ({ xu: 60 * g.q, ho: g.q >= 4 ? 5 : g.q >= 3 ? 3 : 0 });
const ghepDuoc = (S, g) => S.bag.filter(k => k !== g && k.q === g.q && !wornBy(S, k.id)).sort((a, b) => a.lv - b.lv || sumSub(a) - sumSub(b));
const sumSub = g => g.sub.reduce((a, [k, v]) => a + v / LINE[k].b, 0);
function ghepGear(S, g, them, rnd) { const c = ghepGia(g); if (g.q >= QUAL_MAX || them.length !== 2 || S.xu < c.xu || S.ho < c.ho || them.some(k => k === g || k.q !== g.q)) return false; S.xu -= c.xu; S.ho -= c.ho; S.mai += them.reduce((a, k) => a + Math.floor(k.lv / 3), 0); S.bag = S.bag.filter(k => !them.includes(k)); g.q++; if (g.sub.length < SUB_CAP) g.sub.push(rollSub(g, rnd)); return true; }
const wornBy = (S, gid) => Object.keys(S.own).find(id => Object.values(S.own[id].g || {}).includes(gid));
function equip(S, id, g) { const w = wornBy(S, g.id); if (w) delete S.own[w].g[g.o]; S.own[id].g[g.o] = g.id; }
function gearScore(id, g) { const s = SPECIES[id].st; return gearLines(g).reduce((a, [k, v]) => a + v * { cong: 1.35, mau: 1.1, thu: 0.75, toc: s[5] > 50 * DIEM_ST / 340 ? 0.8 : 0.6, chi: 0.6 }[k], 0); }
const lucThuDo = (S, id, gs) => { const o = S.own[id]; return o ? lucChien({ id, lv: o.lv, evo: o.evo, gears: gs }, sucCua(S, id).them, suuTong(S)) : 0; };
// chọn bộ 3 món tốt nhất cho một con từ kho avail, chấm cả bộ bằng lucChien() (tính đủ thưởng bộ)
function totBo(S, id, avail, cur) {
  const o0 = S.own[id], th = sucCua(S, id).them, suu = suuTong(S), ks = Object.keys(SLOT);
  const cands = ks.map((o, k) => {
    const byBo = {};
    for (const g of avail) {
      if (g.o !== o) continue;
      const sc = lucChien({ id, lv: o0.lv, evo: o0.evo, gears: [g] }, th, suu), p = byBo[g.bo];
      if (!p || sc > p.sc || (sc === p.sc && (g.q > p.g.q || (g.q === p.g.q && g.lv > p.g.lv)))) byBo[g.bo] = { g, sc };
    }
    const l = Object.values(byBo).map(x => x.g);
    if (cur[k] && avail.includes(cur[k]) && !l.includes(cur[k])) l.push(cur[k]);
    return l.length ? l : [null];
  });
  let best = cur.map(g => g && avail.includes(g) ? g : null);
  let bestLc = lucChien({ id, lv: o0.lv, evo: o0.evo, gears: best }, th, suu);
  let bestSame = best.filter((g, k) => g === cur[k]).length;
  for (const g0 of cands[0]) for (const g1 of cands[1]) for (const g2 of cands[2]) {
    const gs = [g0, g1, g2], lc = lucChien({ id, lv: o0.lv, evo: o0.evo, gears: gs }, th, suu);
    const same = (g0 === cur[0] ? 1 : 0) + (g1 === cur[1] ? 1 : 0) + (g2 === cur[2] ? 1 : 0);
    if (lc > bestLc || (lc === bestLc && same > bestSame)) { best = gs; bestLc = lc; bestSame = same; }
  }
  return { gs: best, lc: bestLc };
}
// tính phương án đeo đồ tốt nhất cho đội mà không đổi bản lưu; chỉ đổi khi tổng lực đội cao hơn
function autoEquipPlan(S) {
  const ids = S.team.slice(), cu = ids.map(id => gearOf(S, id));
  const lc0 = ids.map((id, i) => lucThuDo(S, id, cu[i])), tong0 = lc0.reduce((a, b) => a + b, 0);
  const scoreAll = plan => ids.reduce((a, id, i) => a + lucThuDo(S, id, plan[i]), 0);
  const sameAll = plan => plan.reduce((a, gs, i) => a + gs.filter((g, k) => g === cu[i][k]).length, 0);
  const refine = plan => {
    plan = plan.map(gs => gs.slice());
    for (let pass = 0; pass < 3; pass++) {
      let chg = 0;
      for (let i = 0; i < ids.length; i++) {
        const used = new Set();
        for (let j = 0; j < ids.length; j++) if (j !== i) for (const g of plan[j]) if (g) used.add(g.id);
        const r = totBo(S, ids[i], S.bag.filter(g => !used.has(g.id)), plan[i]);
        if (r.gs.some((g, k) => g !== plan[i][k])) { plan[i] = r.gs; chg = 1; }
      }
      if (!chg) break;
    }
    return plan;
  };
  let bestPlan = cu.map(gs => gs.slice()), bestTong = tong0, bestSame = sameAll(bestPlan);
  const thu = p => {
    const rp = refine(p), t = scoreAll(rp), sm = sameAll(rp);
    if (t > bestTong || (t === bestTong && sm > bestSame)) { bestPlan = rp; bestTong = t; bestSame = sm; }
  };
  thu(cu);
  const perms = ids.length === 3 ? [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]] : ids.length === 2 ? [[0, 1], [1, 0]] : ids.length === 1 ? [[0]] : [];
  for (const ord of perms) {
    const used = new Set(), plan = ids.map(() => [null, null, null]);
    for (const i of ord) {
      const r = totBo(S, ids[i], S.bag.filter(g => !used.has(g.id)), cu[i]);
      plan[i] = r.gs;
      for (const g of r.gs) if (g) used.add(g.id);
    }
    thu(plan);
  }
  if (bestTong <= tong0) bestPlan = cu.map(gs => gs.slice());
  const rows = ids.map((id, i) => {
    const l1 = lucThuDo(S, id, bestPlan[i]), khac = bestPlan[i].filter((g, k) => g !== cu[i][k]).length;
    return { id, cu: cu[i], moi: bestPlan[i], lc0: lc0[i], lc1: l1, khac };
  });
  return { rows, tong0, tong1: rows.reduce((a, r) => a + r.lc1, 0), n: rows.reduce((a, r) => a + r.khac, 0) };
}
function applyAutoEquip(S, p) {
  if (!p || !p.n) return 0;
  const ks = Object.keys(SLOT);
  for (const r of p.rows) for (const g of r.moi) if (g) { const w = wornBy(S, g.id); if (w) delete S.own[w].g[g.o]; }
  for (const r of p.rows) ks.forEach((o, k) => { if (r.moi[k]) S.own[r.id].g[o] = r.moi[k].id; else delete S.own[r.id].g[o]; });
  return p.n;
}
// đeo bộ đồ tốt nhất cho cả đội theo lucChien(), chỉ đổi khi tổng lực cao hơn
function autoEquip(S) { return applyAutoEquip(S, autoEquipPlan(S)); }
// so sánh tổng lực đội và duyên khi đưa newId vào vị trí i (không đổi bản lưu)
function soDoi(S, i, newId, hs = 1) {
  const cu = S.team[i], lc0 = lucChienDoi(teamUnits(S), sucDoi(S, hs));
  if (!newId || !S.own[newId] || S.team.includes(newId)) return { cu, moi: newId, lc0, lc1: lc0, d: 0, them: [], mat: [] };
  const t1 = S.team.slice(); t1[i] = newId;
  const S1 = Object.assign({}, S, { team: t1 }), lc1 = lucChienDoi(teamUnits(S1), sucDoi(S1, hs));
  const d0 = cu ? sucCua(S, cu, hs).ds : [], d1 = sucCua(S, newId, hs).ds;
  return { cu, moi: newId, lc0, lc1, d: lc1 - lc0, them: d1.filter(x => !d0.some(y => y.k === x.k)), mat: d0.filter(x => !d1.some(y => y.k === x.k)) };
}

// ---- Đảo đêm ----
const demMo = (S, i) => S.clear >= (STAGES[i].a + 1) * 4;
// địch ban đêm cũng đeo đồ, món nào cũng cố định theo ải
const demNho = [];
function demDo(i) {
  if (demNho[i]) return demNho[i]; const d = DEM[i], r = rngFrom(i * 997 + 13), T = { gid: 1, xu: 1e9, mai: 1e9, bag: [] };
  return demNho[i] = d.foe.map(([id]) => Object.keys(SLOT).map(o => { let best = null; for (let k = 0; k < 40; k++) { const g = rollGear(T, r, d.dq, 2); if (g.o !== o || g.q !== d.dq) continue; if (!best || gearScore(id, g) > gearScore(id, best)) best = g; } while (best && best.lv < d.dc) nangGear(T, best, r); return best; }).filter(Boolean));
}
const demFoes = i => DEM[i].foe.map(([id, evo, hpm], k) => ({ id, lv: DEM[i].lv, evo, hpm: (hpm || 1) * (DEM[i].day || 1), boss: hpm > 1, gears: demDo(i)[k] }));
const soAn = S => S.dem.reduce((a, v) => a + (v & 1) + (v >> 1 & 1) + (v >> 2 & 1), 0);
const MOC_AN = [12, 24, 36];
// ---- Thú câu đố: một con, lượt tới nhanh gấp đôi, mạnh ngang đội của người chơi ----
const doLv = S => clamp(Math.round(S.team.reduce((a, id) => a + S.own[id].lv, 0) / 3), 8, LV_CAP);
// nó soi đồ của con mạnh nhì đội mà đeo y như vậy
const doFoes = (S, id) => { const g = teamUnits(S).sort((a, b) => powerOfU(b) - powerOfU(a))[1].gears.filter(Boolean); return [{ id, lv: doLv(S), evo: 0, hpm: CAU_DO[id].hpm || 2.8, manh: CAU_DO[id].manh || 1, boss: true, luot: 2, vt: 1, gears: g }]; };
const DO_CAP = 5; // câu đố chỉ tính ở trận có địch từ cấp này
const evoCost = () => GIA_LON;
const canEvo = (S, id) => { const o = S.own[id]; return o && !o.evo && !SPECIES[id].mot && o.lv >= EVO_LV && S.ho >= evoCost(id); };
function evolve(S, id, nh = 1) { if (!canEvo(S, id)) return false; S.ho -= evoCost(id); S.own[id].evo = nh === 2 ? 2 : 1; return true; }
// đổi sang nhánh kia: tốn hổ phách như lúc tiến hoá, con nào lớn từ bản trước thì được đổi miễn phí một lần (dn)
const doiNhGia = (S, id) => S.own[id].dn ? 0 : evoCost(id);
function doiNhanh(S, id) { const o = S.own[id], c = doiNhGia(S, id); if (!o.evo || SPECIES[id].mot || S.ho < c) return false; S.ho -= c; delete o.dn; o.evo = o.evo === 2 ? 1 : 2; return true; }
// số đợt địch của từng ải (ban đêm cũng vậy): ải đầu một đợt cho quen tay, càng về sau càng đông
const SO_DOT = [1, 2, 2, 2, 2, 2, 3, 3, 2, 3, 3, 3];
// Mọi thứ cần biết về một trận. at: số ải, { canh: n } Cây Đa, { dem: i } ải đêm, { do: id } thú câu đố
function tranOf(S, at) {
  if (typeof at !== 'object') return { kieu: 'ngay', i: at, st: STAGES[at], sc: STAGES[at].sc || null, luat: STAGES[at].luat || null, noise: foeNoise(at), tran: LV_CAP, soDot: SO_DOT[at], foes: () => foesFor(at) };
  if (at.canh) { const st = canhOf(at.canh); return { kieu: 'da', i: 99, st, luat: st.luat, noise: daNoise(at.canh), tran: LV_CAP, soDot: 1, foes: () => daFoes(at.canh) }; }
  if (at.dem != null) { const d = DEM[at.dem]; return { kieu: 'dem', i: 99, st: STAGES[at.dem], luat: d.luat, noise: 0.05, tran: d.tran, soDot: SO_DOT[at.dem], foes: () => demFoes(at.dem) }; }
  return { kieu: 'do', i: 99, st: { ten: SPECIES[at.do].ten[0], boss: 1 }, luat: null, noise: 0.05, tran: LV_CAP, soDot: 1, foes: () => doFoes(S, at.do) };
}
// các đợt đứng trước đợt cuối: mỗi đợt hai con lính của chính ải đó, xoay vòng nên không đợt nào giống đợt nào; trùm (nếu có) chỉ ra ở đợt cuối
const doiTruoc = (S, at, cuoi) => { const n = tranOf(S, at).soDot, l = cuoi.filter(f => !f.boss), ra = []; for (let k = 0; k + 1 < n; k++) { const lui = Math.max(1, n - 1 - k), a = l[k * 2 % l.length], b = l[(k * 2 + 1) % l.length]; ra.push((a === b ? [a] : k && l.length < 3 ? [b, a] : [a, b]).map(f => Object.assign({}, f, { lv: Math.max(1, f.lv - lui) }))); } return ra; };
const teamFor = (S, at) => { const t = tranOf(S, at).tran; return teamUnits(S).map(u => Object.assign(u, { lv: Math.min(u.lv, t), gears: at.dem != null ? u.gears.map(g => g && g.lv > DEM[at.dem].dlv ? Object.assign({}, g, { lv: DEM[at.dem].dlv }) : g) : u.gears })); };
const stageLv = i => Math.round(STAGES[i].foe.reduce((a, f) => a + f[1], 0) / 3);
// ---- Thưởng giảm dần khi đánh lại cùng một ải đã thắng: 100% -> 60% -> 30%, thắng ải khác hồi 1 nấc ----
const LAI_MUC = [1, 0.6, 0.3];
const laiKey = at => typeof at === 'number' ? 'n' + at : at && at.dem != null ? 'd' + at.dem : at && at.canh ? 'c' + at.canh : null;
const laiDaQua = (S, at) => typeof at === 'number' ? at < S.clear : at && at.dem != null ? !!(S.dem && S.dem[at.dem] & 1) : at && at.canh ? at.canh <= S.tang : false;
const laiMuc = (S, at) => { const k = laiKey(at); if (!k || !laiDaQua(S, at)) return 1; return LAI_MUC[clamp((S.lai && S.lai[k]) || 0, 0, 2)]; };
function laiSauThang(S, at, first) {
  if (!S.lai || typeof S.lai !== 'object') S.lai = {};
  const k = laiKey(at);
  for (const j of Object.keys(S.lai)) {
    if (j === k) continue;
    const v = (S.lai[j] || 0) - 1;
    if (v > 0) S.lai[j] = v; else delete S.lai[j];
  }
  if (k && !first) S.lai[k] = Math.min(2, (S.lai[k] || 0) + 1);
}
// kết toán sau trận; at: số ải, hoặc { canh: n } nếu là Cây Đa
function settle(S, at, win, foes, rnd, tk) {
  if (typeof at === 'object' && !at.canh) return settleDem(S, at, win, foes, rnd, tk);
  const cu = chupBo(S), da = typeof at === 'object' ? at.canh : 0, i = da ? -1 : at, st = da ? canhOf(da) : STAGES[i], first = win && (da ? da > S.tang : i >= S.clear), rate = win && !first ? laiMuc(S, at) : 1, out = { da, mai: 0, win, first, lai: win && !first ? rate : 0, exp: [], xu: 0, la: 0, ho: 0, gear: [], got: [], dup: [], full: win && S.bag.length >= BAG_CAP };
  const base = foes.reduce((a, f) => a + 6 + 7 * f.lv, 0) * (win ? 1 : 0.5), bench = Object.keys(S.own).filter(id => !S.team.includes(id));
  for (const id of S.team) { const o = S.own[id], a = { id, lv0: o.lv, e0: o.exp, lc0: lucChienThu(S, id) }; a.up = gainExp(o, Math.round(base)); a.lv1 = o.lv; a.e1 = o.exp; a.gain = Math.round(base); out.exp.push(a); }
  for (const id of bench) gainExp(S.own[id], Math.round(base * 0.5));
  if (win) {
    S.wins++;
    if (da) {
      out.xu = Math.round(((first ? 24 + da * 4 : 10 + st.lv * 2) + (first && da % 5 === 2 ? 40 : rnd() < 0.3 ? 20 : 0)) * rate);
      out.mai = first ? 1 + (st.boss ? 2 : 0) + Math.floor(da / 20) : rnd() < 0.25 * rate ? 1 : 0;
      out.ho = first && st.boss ? 3 : rnd() < 0.25 * rate ? 1 : 0;
      if (S.bag.length < BAG_CAP && (first && st.boss || rnd() < 0.35 * rate)) out.gear.push(rollGear(S, rnd, first && st.boss ? 3 : 1, 2, QUAL_MAX));
      if (first) S.tang = da;
    } else {
      out.xu = Math.round((14 + stageLv(i) * 5 + (first ? 60 : 0) + (rnd() < 0.4 ? 20 : 0)) * rate);
      out.mai = st.a > 0 && (first || rnd() < 0.3 * rate) ? 1 + (st.boss && first ? 2 : 0) : 0;
      out.ho += (first ? (st.boss ? 3 : 1) : 0) + (rnd() < 0.35 * rate ? 1 : 0);
      const maxQ = gearMaxQ(st.a, st.boss);
      if (S.bag.length < BAG_CAP && (first || rnd() < 0.45 * rate)) out.gear.push(rollGear(S, rnd, st.boss ? (first && st.a > 0 ? 3 : 2) : 1, st.a, maxQ));
      if (first && i === 0 && S.bag.length < BAG_CAP) out.gear.push(rollGear(S, rnd, 1, 0, maxQ));
      if (first) S.clear = i + 1;
    }
    if (S.team.includes('heo')) out.xu = Math.round(out.xu * 1.25);
    laiSauThang(S, at, first);
  } else out.xu = 6;
  if (win) out.cau = xetDo(S, foes, tk);
  S.xu += out.xu; S.ho += out.ho; S.mai += out.mai; S.bag.push(...out.gear);
  return thanTran(S, out, cu, rnd, first ? (st.boss ? 3 : 2) : rnd() < 0.45 ? 1 : 0);
}
// sau trận: đội thân nhau hơn, nhặt quà, và xem có duyên, hội, vùng nào vừa lên bậc
function thanTran(S, out, cu, rnd, quaN) {
  out.than = out.win ? THAN_DUOC.thang : THAN_DUOC.thua; for (const id of S.team) addThan(S, id, out.than);
  for (const a of out.exp || []) a.lc1 = lucChienThu(S, a.id);
  out.qua = out.win ? roiQua(S, rnd, quaN) : []; out.len = moiBo(S, cu); return out;
}
// thắng rồi thì xem có giải được câu đố nào không
function xetDo(S, foes, tk) { if (!tk || Math.max(...foes.map(f => f.lv)) < DO_CAP) return []; const l = DO_IDS.filter(id => !S.cd[id] && CAU_DO[id].xet(tk)); for (const id of l) S.cd[id] = 1; return l; }
function settleDem(S, at, win, foes, rnd, tk = {}) {
  const cu = chupBo(S), daThang = at.dem != null && !!(S.dem[at.dem] & 1), rate = win && daThang ? laiMuc(S, at) : 1, out = { da: 0, mai: 0, win, first: false, lai: win && daThang ? rate : 0, exp: [], xu: 0, la: 0, ho: 0, gear: [], got: [], dup: [], full: false, an: 0, anMoi: 0, moc: 0, cau: [] };
  const base = foes.reduce((a, f) => a + 6 + 7 * f.lv, 0) * (win ? 1.2 : 0.5) * (at.do ? 1.6 : 1);
  for (const id of S.team) { const o = S.own[id], a = { id, lv0: o.lv, e0: o.exp, lc0: lucChienThu(S, id) }; a.up = gainExp(o, Math.round(base)); a.lv1 = o.lv; a.e1 = o.exp; a.gain = Math.round(base); out.exp.push(a); }
  for (const id of Object.keys(S.own)) if (!S.team.includes(id)) gainExp(S.own[id], Math.round(base * 0.5));
  if (!win) out.xu = 6;
  else {
    S.wins++;
    if (at.do) { out.first = S.cd[at.do] !== 2; S.cd[at.do] = 2; out.xu = 60; if (!S.own[at.do]) { addThu(S, at.do, foes[0].lv); out.got.push(at.do); } }
    else {
      const i = at.dem, a = STAGES[i].a, d = DEM[i], cu0 = S.dem[i] || 0; out.an = 1 | (tk.guc ? 0 : 2) | (tk.vong <= d.vong ? 4 : 0); out.anMoi = out.an & ~cu0; out.first = !cu0; S.dem[i] = cu0 | out.an;
      const n = (out.anMoi & 1) + (out.anMoi >> 1 & 1) + (out.anMoi >> 2 & 1);
      out.xu = Math.round((20 + d.lv * 5 + (rnd() < 0.3 ? 20 : 0)) * rate) + n * (30 + 15 * a);
      out.mai = n + (rnd() < 0.4 * rate ? 1 : 0);
      out.ho = (out.anMoi & 1 ? 1 + a : 0) + (rnd() < 0.35 * rate ? 1 : 0);
      if (S.bag.length < BAG_CAP && (out.anMoi & 1 || rnd() < 0.4 * rate)) out.gear.push(rollGear(S, rnd, out.anMoi & 1 ? 3 : 1, 2, QUAL_MAX));
      while (S.moc < MOC_AN.length && soAn(S) >= MOC_AN[S.moc]) { S.moc++; out.moc = MOC_AN[S.moc - 1]; out.ho += 3; out.gear.push(rollGear(S, rnd, S.moc > 1 ? 4 : 3, 2, QUAL_MAX)); }
      laiSauThang(S, at, !daThang);
    }
    if (S.team.includes('heo')) out.xu = Math.round(out.xu * 1.25);
    out.cau = xetDo(S, foes, tk);
  }
  S.xu += out.xu; S.ho += out.ho; S.mai += out.mai; S.bag.push(...out.gear);
  return thanTran(S, out, cu, rnd, at.do ? 3 : (out.anMoi ? 2 : 0) + (rnd() < 0.5 ? 1 : 0));
}
// giá tiến hoá của bản cũ, chỉ dùng để trả lại phần chênh
const GIA_CU = Object.assign({}, ...['culi', 'ngheo', 'de', 'co', 'nieu', 'trau', 'loa', 'heo'].map(k => ({ [k]: 5 })), ...['chung', 'rua', 'den', 'muc', 'coc', 'lac'].map(k => ({ [k]: 6 })));
// đọc bản lưu lạ hoặc cũ một cách an toàn
function cleanSave(x) {
  if (!x || typeof x !== 'object' || !x.own || typeof x.own !== 'object') return null;
  const S = newSave(), num = (v, d, a = 0, b = 1e6) => Number.isFinite(+v) ? clamp(Math.floor(+v), a, b) : d;
  S.t = num(x.t, 0, 0, 1e15); S.dev = String(x.dev || '').slice(0, 20);
  for (const k of ['xu', 'ho', 'wins', 'mai']) S[k] = num(x[k], S[k]); S.tang = num(x.tang, 0, 0, 1e5); S.clear = num(x.clear, 0, 0, STAGES.length); S.gid = num(x.gid, 1, 1);
  for (const g of Array.isArray(x.bag) ? x.bag : []) if (g && SLOT[g.o] && SETS[g.bo] && QUAL[g.q] && LINE[g.main]) S.bag.push({ id: num(g.id, 1), o: g.o, bo: g.bo, q: +g.q, lv: num(g.lv, 0, 0, GEAR_CAP), main: g.main, m: num(g.m, 0, 0, 9), sub: (Array.isArray(g.sub) ? g.sub : []).filter(Boolean).map(s => Array.isArray(s) ? s : [s.k, s.v]).filter(s => LINE[s[0]] && Number.isFinite(+s[1])).map(s => [s[0], Math.round(+s[1] * 10) / 10]) });
  for (const g of S.bag) { g.sub = g.sub.slice(0, SUB_CAP); mocGear(g, rngFrom(g.id * 131 + g.lv + 7)); } // đồ nâng từ bản trước được bù dòng phụ của các mốc đã qua
  S.gid = Math.max(S.gid, ...S.bag.map(g => g.id + 1), 1);
  for (const id of SP_IDS) { const o = x.own[id]; if (!o) continue; S.own[id] = { lv: num(o.lv, 1, 1, LV_CAP), exp: num(o.exp, 0), evo: SPECIES[id].mot ? 0 : num(o.evo === true ? 1 : o.evo, 0, 0, 2), tm: 0, g: {} };
    // bản lưu trước khi có thân mật: suy từ cấp, tối đa 2 tim
    S.own[id].tm = o.tm == null ? Math.min(THAN_MOC[1], 2 * (S.own[id].lv - 1)) : num(o.tm, 0, 0, THAN_MOC[THAN_MOC.length - 1]); if (S.own[id].evo && (o.dn || !(x.k >= 3))) S.own[id].dn = 1; for (const k in SLOT) { const gid = o.g && o.g[k]; if (S.bag.some(g => g.id === gid && g.o === k)) S.own[id].g[k] = gid; } }
  S.team = [...new Set((Array.isArray(x.team) ? x.team : []).filter(id => SP_IDS.includes(id) && S.own[id]))].slice(0, 3);
  for (const id of Object.keys(S.own)) if (S.team.length < 3 && !S.team.includes(id)) S.team.push(id);
  if (S.team.length < 3) return null;
  // bản lưu trước k 6: hồi đó có con tốn 5 hay 6 hổ phách mới tiến hoá, giờ con nào cũng 3 nên trả lại phần chênh. tra: số đã trả, để báo một lần
  if (!(x.k >= 6 || x.tut && x.tut.ho6)) { let n = 0; for (const id in S.own) if (S.own[id].evo) n += (GIA_CU[id] || GIA_LON) - GIA_LON; S.ho += n; if (n) S.tra = n; } else if (x.tra) S.tra = num(x.tra, 0);
  // bản lưu trước k 7: bỏ lá trắng, đổi mỗi lá đang có thành 40 xu đúng một lần và giữ khoá la = 0. traLa: số xu đã đổi, để báo một lần
  if (!(x.k >= 7 || x.tut && x.tut.la7)) { const n = num(x.la, 0); if (n > 0) { S.xu += n * LA_GIA; S.traLa = n * LA_GIA; } } else if (x.traLa) S.traLa = num(x.traLa, 0);
  if (!(x.k >= 7 || x.tut && x.tut.do7)) { if (S.bag.length) S.doiDo = 1; } else if (x.doiDo) S.doiDo = 1;
  S.la = 0;
  S.bau40 = num(x.bau40, 0, 0, BAU_MOC);
  S.lai = {}; if (x.lai && typeof x.lai === 'object') for (const k in x.lai) if (/^[ndc]\d+$/.test(k)) { const v = num(x.lai[k], 0, 0, 2); if (v > 0) S.lai[k] = v; }
  S.dem = STAGES.map((_, i) => num(Array.isArray(x.dem) ? x.dem[i] : 0, 0, 0, 7)); S.moc = num(x.moc, 0, 0, MOC_AN.length);
  for (const id of DO_IDS) { const v = num((x.cd || {})[id], 0, 0, 2); if (S.own[id]) S.cd[id] = 2; else if (v) S.cd[id] = v === 2 ? 1 : v; }
  if (x.bat) { S.bat.v = num(x.bat.v, 0); S.bat.n = num(x.bat.n, 0); for (const id of SP_IDS) { const h = num((x.bat.h || {})[id], 0, 0, 9); if (h) S.bat.h[id] = h; } }
  if (x.nk) S.nk = { vao: num(x.nk.vao, 0), roi: num(x.nk.roi, 0), n: num(x.nk.n, 0), loi: String(x.nk.loi || '').slice(0, 220), am: String(x.nk.am || '').slice(0, 260) }; // nk: số trận đã vào, đã bỏ, và lỗi gần nhất nếu có
  // hành trang: bản lưu cũ được một ít quà để thử
  if (x.k >= 5) { S.qua = {}; for (const k of Q_IDS) { const n = num((x.qua || {})[k], 0, 0, QUA_CAP); if (n) S.qua[k] = n; } const h = x.ht || {}; S.ht = { q: [0, 1, 2].map(i => Q_IDS.includes((h.q || [])[i]) ? h.q[i] : ''), b: B_IDS.includes(h.b) ? h.b : '', v: [0, 1, 2].includes(h.v) ? h.v : -1 }; }
  else { S.qua = { q_khoai: 3, q_omai: 2, q_bong: 2, q_nha: 1 }; S.ht = { q: ['q_khoai', 'q_omai', 'q_bong'], b: '', v: -1 }; }
  S.tut = Object.assign({}, x.tut, { ho6: 1, la7: 1, do7: 1 }); S.opt = Object.assign(S.opt, x.opt); if (x.opt && x.opt.snd === 0 && x.opt.nh == null) S.opt.nh = S.opt.tg = 0;
  return S;
}
// bản ghi lên kho: không có mảng lồng mảng
const packSave = S => JSON.parse(JSON.stringify(Object.assign({}, S, { bag: S.bag.map(g => Object.assign({}, g, { sub: g.sub.map(([k, v]) => ({ k, v })) })) })));

// ===== Trốn tìm: con nào trốn ở vùng nào suy ra từ các ải đã tới =====
const tronMo = (S, a) => S.clear >= a * 4;
// tỉ trọng gặp từng con ở vùng a: ải đã tới mới góp con vào, con nào cũng như nhau, con chưa có thì dễ gặp hơn
function tronAi(S, a) {
  const w = {}; for (let i = a * 4; i < a * 4 + 4; i++) { if (i > S.clear) break; for (const id of raO(i)) w[id] = S.own[id] ? 10 : 18; } return w;
}
const raO = i => [...STAGES[i].foe.map(f => f[0]), ...(STAGES[i].them || [])]; // tới ải i thì những con này chịu ra chơi
const tronDu = a => { const o = new Set(); for (let i = a * 4; i < a * 4 + 4; i++) raO(i).forEach(id => o.add(id)); return [...o]; };
const tronLv = (S, a) => stageLv(Math.max(a * 4, Math.min(S.clear, a * 4 + 3)));
function tronBa(S, a, rnd) { const w = tronAi(S, a), o = []; while (o.length < 3) { const ks = Object.keys(w).filter(k => !o.includes(k)); let r = rnd() * ks.reduce((s, k) => s + w[k], 0); let id = ks[ks.length - 1]; for (const k of ks) { if ((r -= w[k]) < 0) { id = k; break; } } o.push(id); } return o; }
// Khó dễ là do chỗ chơi, không phải do con thú. buoc: số bước của mình lúc chạy đua, giay: con thú tốc 50 chạy về gốc mất bấy nhiêu, la: tung lá che mắt, nho: gió át nên tiếng kêu nhỏ
const TRON_VUNG = [{ buoc: 11, giay: 6.2, la: 0, nho: 0 }, { buoc: 13, giay: 5.9, la: 1, nho: 0 }, { buoc: 15, giay: 5.7, la: 1, nho: 1 }];
const tronBuoc = a => TRON_VUNG[a].buoc;
// con nào nhanh chân thì về sớm hơn, từng chạy thoát thì lần sau chậm hơn
const tronChay = (S, id, a) => Math.round((TRON_VUNG[a].giay - (SPECIES[id].st[5] * 340 / DIEM_ST - 50) * 0.018 + Math.min(4, S.bat.h[id] || 0) * 0.5) * 10) / 10;
// kết một ván: up các con úp được, thoat các con chạy thoát
function settleTron(S, a, up, thoat, rnd) {
  const out = { got: [], dup: [], xu: 4 * up.length + (up.length === 3 ? 20 : 0), ho: 0, la: 0 }, lv = tronLv(S, a), cu = chupBo(S); S.bat.v++; S.bat.n += up.length;
  for (const id of up) { delete S.bat.h[id]; if (S.own[id]) { out.dup.push(id); out.ho++; } else { addThu(S, id, lv); out.got.push(id); } } for (const id of thoat) S.bat.h[id] = Math.min(9, (S.bat.h[id] || 0) + 1);
  for (const id of up) addThan(S, id, THAN_DUOC.up); for (const id of thoat) addThan(S, id, THAN_DUOC.thoat); out.qua = up.length === 3 ? roiQua(S, rnd, 1) : [];
  S.xu += out.xu; S.ho += out.ho; out.len = moiBo(S, cu); return out;
}
