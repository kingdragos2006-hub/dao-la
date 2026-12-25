// ===== Luật trận đấu: không đụng tới màn hình, trả về danh sách sự kiện để vẽ =====
function rngFrom(seed) { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

function gearSum(gears, them) {
  const s = { cong: 0, mau: 0, thu: 0, toc: 0, chi: 0, set: {} };
  if (them) for (const k in them) if (k in s) s[k] += them[k];
  for (const g of gears) if (g) {
    for (const [k, v] of gearLines(g)) s[k] += v;
    s.set[g.bo] = (s.set[g.bo] || 0) + 1;
  }
  if (s.set.gom >= 2) s.mau += 10;
  if (s.set.bac >= 2) s.toc += 8;
  if (s.set.bac >= 3) s.chi += 15;
  if (s.set.luavan >= 2) s.thu += 10;
  if (s.set.dong >= 2) s.cong += 6;
  return s;
}
// một món: {id, o, bo, q, lv, main, sub:[[dòng, trị]]}
const gearLines = g => [[g.main, Math.round((LINE[g.main].b + LINE[g.main].up * g.lv) * (1 + (g.q - 1) * 0.2) * 10) / 10], ...g.sub];

// them: phần trăm cộng thêm từ hội và nết của cả đội
function statsOf(id, lv, evo, gears = [], them) {
  const sp = SPECIES[id], lon = evo || sp.mot, m = (16 + lv) / 26 * (lon ? EVO_MUL : 1), g = gearSum(gears, them), b = evo === 2 && sp.st2 ? sp.st2 : sp.st;
  const r = (v, p) => Math.round(v * m * (1 + p / 100));
  return { hp: r(b[0], g.mau), atk: r(b[1], g.cong), mag: r(b[2], g.cong), def: r(b[3], g.thu), res: r(b[4], g.thu),
    spd: Math.round(b[5] * (0.8 + lv * 0.02) * (lon ? 1.1 : 1) * (1 + g.toc / 100)), crit: 8 + g.chi, set: g.set };
}
// phần thưởng của cả đội: hội (2 hoặc 3 con) và bị động có thưởng cho cả đội
// ks: khoá bị động của từng con (nhánh hai có khoá riêng)
function themOf(ids, ks = ids) {
  const o = { mau: 0, thu: 0, toc: 0, cong: 0, chi: 0, khien: 0, nang: 0, hoi: 0, giam: 0 };
  for (const [k, n] of hoiBat(ids)) o[HOI[k].k] += HOI[k].h[n > 2 ? 1 : 0];
  if (ks.includes('thung')) o.khien += 8;
  if (ks.includes('loa')) o.toc += 8;
  if (ks.includes('rua')) o.nang += 20;
  if (ks.includes('lac')) o.cong += 7;
  return o;
}
const powerOf = s => Math.round(s.hp * 0.4 + Math.max(s.atk, s.mag) * 2.4 + (s.def + s.res) * 0.8 + s.spd * 0.8 + s.crit * 1.5);

const HOT_ROUND = 10, CRIT = 1.5;
const r2 = v => Math.round(v * 100) / 100;
const so = v => String(v).replace('.', ',');
const xau = v => Object.keys(v.fx).some(k => FX[k].xau);
const gocMau = v => v.max / (v.boss || 1); // phần trăm máu của trùm tính theo máu gốc
const ptMau = (v, pc) => Math.max(1, Math.round(gocMau(v) * pc / 100));

/* Bị động chạy ở đâu. vong: đầu vòng, luot: đầu lượt mình, cuoi: cuối lượt mình, xong: sau một kỹ năng của mình (n nhát trúng),
   danh: sau một nhát của mình, trung: sau khi trúng một nhát, ra / vao: hệ số nhân sát thương gây ra / nhận vào */
const NET_HK = {
  cualo: { ra: (b, u, v) => v.fx.bong ? 1.25 : 1 },
  cualo2: { xong(b, u, d, n) { if (d.suc && n) { const t = b.yeu(u.side); if (t && t.hp < t.max) { b.net(u); b.healU(t, 6); } } } },
  culi: { ra: (b, u, v) => b.round > 0 && !b.q.includes(v) ? 1.2 : 1 },
  culi2: { cuoi(b, u) { if (b.may(30)) { b.net(u); b.addFx(u, 'ne', 2); } } },
  nieu: { vong(b, u) { const t = b.yeu(u.side); if (t && t.hp < t.max) { b.net(u); b.healU(t, 6); } } },
  nieu2: { trung(b, v, u) { if (u.hp > 0 && b.may(45)) { b.net(v); b.addFx(u, 'bong', 2); } } },
  den: { vong(b, u) { if (b.may(50)) { const t = b.bat(1 - u.side); if (t) { b.net(u); b.addFx(t, 'bong', 2); } } } },
  den2: { xong(b, u, d) { if (d.to === 'a' || d.to === 'A') { b.net(u); b.noDoi(u.side, 10); } } },
  thoiloi: { trung(b, v) { if (!v.lan1 && v.hp > 0 && v.hp < v.max * 0.4) { v.lan1 = 1; b.net(v); b.addFx(v, 'ne', 2); } } },
  thoiloi2: { ra: (b, u, v) => v.fx.cham ? 1.3 : 1 },
  ngheo: { cuoi(b, u) { if (u.hp < u.max) { b.net(u); b.healU(u, 4); } } },
  ngheo2: { ra: (b, u) => u.hp < u.max * 0.5 ? 1.35 : 1 },
  muc: { trung(b, v, u) { if (u.hp > 0 && b.may(35)) { b.net(v); b.addFx(u, 'cay', 1); } } },
  mang: { vong(b, u) { if (b.round > 1 && (u.lon = u.lon || 0) < 5) { u.lon++; const cu = u.mag; u.mag = Math.round(u.mag0 * (1 + 0.06 * u.lon)); b.net(u, `Phép ${cu} lên ${u.mag} (+${6 * u.lon}%)`); } } },
  mang2: { ra: (b, u, v) => 1 + 0.12 * Object.keys(v.fx).filter(k => FX[k].xau).length },
  chung2: {}, chuoi: {}, chung: {}, trau: {}, muc2: {}, coi2: {}, thung: {}, thung2: {}, loa: {}, rua: {}, lac: {}, co: {}, phoi: {}, phich: {}, tivi: {},
  chuoi2: { danh(b, u, v) { if (v.hp > 0 && b.may(45)) { b.net(u); b.addFx(v, 'cham', 2); } } },
  trau2: { danh(b, u, v) { if (v.hp > 0 && b.may(35)) { b.net(u); b.addFx(v, 'cay', 2); } } },
  vere: { danh(b, u, v, d, dg) { if (d.to === 'e' && !d.n) { const x = b.bat(v.side, v); if (x) { b.net(u); b.raw(x, Math.max(1, Math.round(dg * 0.25)), 'dien', `văng 25% của ${dg}`); } } } },
  vere2: { vong(b, u) { if (b.may(45)) { const t = b.bat(1 - u.side); if (t) { b.net(u); b.addFx(t, 'cham', 2); } } } },
  de: { chi: (b, u) => u.hp > u.max * 0.7 ? 20 : 0 },
  de2: { danh(b, u, v, d, dg) { if (d.to === 'e' && b.may(40)) { const x = b.bat(v.side, v); if (x) { b.net(u); b.raw(x, Math.max(1, Math.round(dg * 0.5)), d.n ? null : 'dien', `quờ trúng, 50% của ${dg}`); } } } },
  loa2: { danh(b, u, v) { if (v.no > 0 && b.may(30)) { b.net(u); b.cuop(u, v, 12); } } },
  coc: { trung(b, v, u, real) { if (real > 0 && u.hp > 0) { b.net(v); b.raw(u, Math.max(1, Math.round(real * 0.2)), 'dien', `giật lại 20% của ${real}`); } } },
  coc2: { vong(b, u) { const t = b.bat(1 - u.side); if (t) { b.net(u); b.addFx(t, 'uot', 2); } } },
  nghe: { vao: (b, u, v) => v.fx.gong ? 0.8 : 1 },
  nghe2: { vao: (b, u, v, d) => d.k === 'p' ? 0.7 : 1 },
  rua2: { cuoi(b, u) { if (!b.q.some(x => x !== u && x.hp > 0)) { b.net(u); for (const x of b.live(u.side)) b.shieldU(x, 5); } } },
  heo: { cuoi(b, u) { b.net(u); b.addNo(u, 10); } },
  heo2: { trung(b, v) { if (b.may(30)) { b.net(v); b.noDoi(v.side, 8); } } },
  coi: { ra: (b, u, v) => u.mt === v ? 1 + 0.1 * u.stk : 1 },
  dieu: { ra: (b, u) => u.fx.nhanh ? 1.2 : 1 },
  dieu2: { nua: 30 },
  co2: { luot(b, u) { const t = b.yeu(u.side); if (t && t.hp < t.max) { b.net(u); b.healU(t, 6); } } },
  mocau: { luot(b, u) { const l = [1, 2].filter(i => u.cd[i] > 0); if (l.length && b.may(35)) { const i = l[Math.floor(b.rnd() * l.length)]; u.cd[i] = 0; b.net(u, `${KN[u.kn[i]].ten} hồi xong ngay`); } } },
  mocau2: { vao: (b, u, v) => v.chan !== b.round ? 0.65 : 1, trung(b, v) { v.chan = b.round; } },
  lac2: { trung(b, v) { if (!v.lan1 && v.hp > 0 && v.hp < v.max * 0.5) { v.lan1 = 1; const a = v.atk, t = v.spd; v.atk = Math.round(a * 1.25); v.spd = Math.round(t * 1.25); b.net(v, `Công ${a} lên ${v.atk}, Tốc ${t} lên ${v.spd}`); } } },
  gieng: { vong(b, u) { if (b.round % 2 === 0) { b.net(u); b.noDoi(u.side, 15); } } },
  rom: { ra: b => b.round >= 4 ? 1.25 : 1 },
  voi: { ra: (b, u, v, d) => d.n ? 1.35 : 1 },
};

class Battle {
  // teams: [[{id, lv, evo, gears, boss}], [...]]; luat: luật riêng của cành trên Cây Đa hoặc của ải đêm
  constructor(teams, rnd = Math.random, luat = null) {
    const th = this.th = teams.map(t => themOf(t.map(u => u.id), t.map(u => netK(u.id, u.evo)))); this.luat = luat;
    this.tk = { day: 0, koBong: 0, vong: 0, cuoi: 0, te: 0, guc: 0 }; // sổ của bên người chơi, để xét câu đố và ấn
    this.rnd = rnd; this.round = 0; this.q = []; this.over = 0; this.ev = []; this.log = []; this.cuaU = null; this.moi = new Set();
    this.units = [];
    teams.forEach((t, side) => t.forEach((u, i) => {
      const s = statsOf(u.id, u.lv, u.evo, u.gears || [], th[side]), nt = netK(u.id, u.evo), hp = Math.round(s.hp * (u.hpm || 1));
      const x = { side, i: u.vt == null ? i : u.vt, id: u.id, lv: u.lv, evo: u.evo ? +u.evo : 0, nt, luot: u.luot || 1, el: SPECIES[u.id].el, boss: u.boss ? u.hpm : 0, max: hp, hp, atk: Math.round(s.atk * (u.manh || 1)), mag: Math.round(s.mag * (u.manh || 1)), mag0: Math.round(s.mag * (u.manh || 1)), nk: NET_HK[nt] || {}, giam: th[side].giam, them: th[side], def: s.def, res: s.res, spd: s.spd, crit: s.crit, set: s.set,
        kn: knOf(u.id, u.evo), cd: [0, 0, 0, 0], no: 0, shield: 0, fx: {}, late: 0, som: 0, immune: 0, jit: rnd(), ten: tenThu(u.id, u.evo) };
      this.units.push(x);
    }));
    this.ghi('info', null, 'Vào trận.' + (luat ? ` Luật ở đây: ${luat.ten}. ${luat.mo}.` : ''));
    teams.forEach((t, side) => { for (const [k, n] of hoiBat(t.map(u => u.id))) this.ghi('info', null, `${side ? 'Địch' : 'Đội mình'} bật ${HOI[k].ten} (${n} con): ${lc(hoiMo(k, n))}.`); });
    for (const x of this.units) {
      const th1 = th[x.side]; if (NET[x.nt].doi) this.net(x, NET[x.nt].mo.replace(/\.$/, ''), 1);
      if (x.set.gom >= 3) this.shieldU(x, 18, 'bộ Gốm Cổ'); if (th1.khien) this.shieldU(x, th1.khien, 'vào trận');
      if (th1.nang) this.addNo(x, th1.nang); if (x.nt === 'co') { this.net(x, null, 1); this.addFx(x, 'ne', 2); }
      if (teams[x.side].some(v => netK(v.id, v.evo) === 'thung2')) this.addFx(x, ['hang', 'nhanh', 'hoi'][Math.floor(rnd() * 3)], 2);
    }
    this.ev = [];
  }
  // ---- nhật ký ---- mỗi dòng: { r vòng, t loại, u, v, s chữ, ct cách tính, n số liệu, c dòng con }
  ghi(t, u, s, o) { const e = Object.assign({ r: this.round, t, u, s, c: this.trong ? 1 : 0 }, o); this.log.push(e); return e; }
  goi(u) { return `[${u.side}${u.ten}]`; }
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  may(p) { return this.rnd() * 100 < p; }
  live(side) { return this.units.filter(u => u.side === side && u.hp > 0); }
  bat(side, tru) { const l = this.live(side).filter(x => x !== tru); return l.length ? l[Math.floor(this.rnd() * l.length)] : null; }
  speed(u) { return u.spd * (u.fx.cham ? 0.65 : 1) * (u.fx.nhanh ? 1.3 : 1); }
  yeu(side) { return this.live(side).sort((p, q) => p.hp / p.max - q.hp / q.max)[0]; }
  dauTien(u) { return u.nt === 'phoi' && this.round <= 2 ? 1 : 0; }
  sorted(list) { const k = this.luat && this.luat.nguoc ? -1 : 1; return list.slice().sort((a, b) => ((b.som || 0) - (a.som || 0)) || (a.late - b.late) || (this.dauTien(b) - this.dauTien(a)) || k * (this.speed(b) - this.speed(a)) || a.jit - b.jit); }
  get cur() { return this.q[0]; }
  push(t, o) { this.ev.push(Object.assign({ t }, o)); }
  take() { const e = this.ev; this.ev = []; return e; }
  net(u, s, im) { if (!im) this.push('net', { u, s }); this.ghi('net', u, `Bị động ${NET[u.nt].ten} của ${this.goi(u)}${s ? ': ' + s : ''}.`); }

  // Đi tới lượt kế tiếp. Trả về con được đi, hoặc null nếu trận đã xong
  next() {
    for (;;) {
      if (this.check()) return null;
      this.q = this.q.filter(u => u.hp > 0);
      if (!this.q.length) {
        this.round++; this.trong = 0; this.ghi('vong', null, 'Vòng ' + this.round);
        this.q = this.sorted([...this.live(0), ...this.live(1)]);
        this.units.forEach(u => { u.late = 0; u.som = 0; });
        this.push('round', { n: this.round, hot: this.round >= HOT_ROUND });
        for (const u of this.units) if (u.luot > 1 && u.hp > 0) this.q.push(u); // trùm câu đố đi hai lượt mỗi vòng
        this.ghi('info', null, 'Thứ tự đi: ' + this.q.map(u => `${this.goi(u)} (Tốc ${Math.round(this.speed(u))})`).join(', ') + '.');
        if (this.round >= HOT_ROUND) this.ghi('info', null, `Nắng gắt: vòng này mọi đòn đánh ×${so(r2(1 + 0.2 * (this.round - HOT_ROUND + 1)))}.`);
        this.dauVong();
        for (const u of this.units) if (u.nk.vong && u.hp > 0) u.nk.vong(this, u);
        this.tk.vong = this.round; if (this.check()) return null; this.q = this.q.filter(u => u.hp > 0);
      }
      const u = this.cur; this.trong = 0; this.moi.clear();
      const mat = u.fx.te ? 'te' : u.fx.ngu ? 'ngu' : null;
      if (mat) {
        this.cuaU = u; this.ghi('luot', u, `${this.goi(u)} ${mat === 'te' ? 'bị Tê' : 'đang Ngủ gật'} nên mất lượt.`); this.trong = 1; if (mat === 'te') delete u.fx.te; u.immune = 3; this.push('skip', { u, id: mat }); if (u.side) this.tk.te++;
        const tv = this.live(1 - u.side).find(x => x.nt === 'tivi'); if (tv) { this.net(tv); this.raw(u, ptMau(u, 10), 'dien', '10% máu tối đa'); }
        this.endTurn(u); continue;
      }
      this.cuaU = u; this.push('turn', { u }); this.trong = 1; if (u.nk.luot) u.nk.luot(this, u); this.trong = 0;
      return u;
    }
  }
  // luật của đảo đêm và Cây Đa chạy đầu vòng
  dauVong() {
    const l = this.luat; if (!l) return; const L = () => this.ghi('info', null, `Luật ${l.ten}:`);
    if (l.khoa) { const f = this.live(1); for (const u of f) delete u.fx.gong; if (f.length > 1) { L(); this.addFx(f[this.round % f.length], 'gong', 9); } }
    if (l.nang) { L(); for (const u of this.units) if (u.hp > 0) this.addNo(u, l.nang); }
    if (l.uot) { L(); for (const u of this.units) if (u.hp > 0) this.addFx(u, 'uot', 2); }
    if (l.chay) { L(); for (const u of this.units) if (u.hp > 0 && u.el !== 'lua' && u.el !== 'nuoc') this.addFx(u, 'bong', 1); }
    if (l.set) { L(); for (const s of [0, 1]) { const t = this.live(s).sort((p, q) => q.hp - p.hp)[0]; if (t) this.raw(t, ptMau(t, l.set), 'dien', l.set + '% máu tối đa'); } }
  }
  // ---- nộ ----
  canNo(u) { return u.nt === 'muc2' ? 75 : NO_MAX; }
  addNo(u, n, im) { if (u.hp <= 0) return 0; if (this.luat && this.luat.it) n = Math.round(n * this.luat.it); const a = u.no; u.no = clamp(u.no + n, 0, NO_MAX); const d = u.no - a; if (d) { this.push('no', { u, d, no: u.no }); if (!im) this.ghi('no', u, `${this.goi(u)} ${d > 0 ? '+' + d : '−' + -d} nộ (${a} thành ${u.no}).`); } return d; }
  noDoi(side, n) { const l = this.live(side), cu = l.map(u => u.no); for (const u of l) this.addNo(u, n, 1); this.ghi('no', null, `${side ? 'Phe địch' : 'Đội mình'} +${this.luat && this.luat.it ? Math.round(n * this.luat.it) : n} nộ: ` + l.map((u, i) => `${this.goi(u)} ${cu[i]} thành ${u.no}`).join(', ') + '.'); }
  cuop(u, v, n) { n = Math.min(n, v.no); if (n <= 0 || u.hp <= 0) return; v.no -= n; this.push('no', { u: v, d: -n, no: v.no }); this.ghi('no', v, `${this.goi(v)} bị lấy ${n} nộ (còn ${v.no}).`); this.addNo(u, n); }

  // ---- chọn kỹ năng ---- i: ô 0..3. Trả về lý do nếu chưa dùng được
  vi(u, i) {
    if (KN_MO[i] > u.lv) return `Mở khi đạt cấp ${KN_MO[i]}`;
    if (i === 3) return u.no >= this.canNo(u) ? '' : `Cần đủ ${this.canNo(u)} nộ, đang có ${u.no}`;
    if (i > 0 && u.fx.nghen) return 'Đang Nghẹn, chỉ dùng được ô 1 và chiêu cuối';
    return u.cd[i] > 0 ? `Còn chờ ${u.cd[i]} lượt` : '';
  }
  can(u, i) { return !this.vi(u, i); }
  targets(u, k) {
    const t = KN[k].to, foes = this.live(1 - u.side), own = this.live(u.side);
    if (t === 'e') { const g = foes.filter(f => f.fx.gong); return g.length ? g : foes; }
    if (t === 'a' || t === 'A') return own;
    return t === 's' ? [u] : foes;
  }
  // các hệ số nhân của một đòn, hệ số nào cũng làm tròn 2 số lẻ để nhật ký bấm máy tính ra đúng
  nhan(u, v, d) {
    const F = [], A = d.k === 'c' ? u.atk : u.mag, D0 = d.k === 'c' ? v.def : v.res, D = Math.round(D0 * (v.fx.nut ? 0.7 : 1) * (1 - (d.xuyen || 0) / 100)), l = this.luat;
    const g = r2(A / (A + D)); F.push([`${d.k === 'c' ? 'Giáp' : 'Kháng'} ${D}${v.fx.nut ? ' đã nứt' : ''}`, g]);
    const el = d.n ? null : u.el, m = elMul(el, v.el); if (m !== 1) F.push([m > 1 ? `${EL[el].ten} khắc ${EL[v.el].ten}` : `${EL[v.el].ten} kháng ${EL[el].ten}`, m]);
    if (el === 'dien' && v.fx.uot) F.push(['địch Ướt', 1.3]);
    if (u.fx.hang) F.push(['Hăng', 1.3]); if (u.fx.cay) F.push(['Cay mắt', 0.75]);
    if (d.neu && v.fx[d.neu[0]]) F.push([`địch ${FX[d.neu[0]].ten}`, 1 + d.neu[1] / 100]); if (d.ket && v.hp < v.max * 0.5) F.push(['địch dưới nửa máu', 1 + d.ket / 100]);
    if (u.nk.ra) { const x = u.nk.ra(this, u, v, d); if (x !== 1) F.push([NET[u.nt].ten, r2(x)]); }
    if (v.nk.vao) { const x = v.nk.vao(this, u, v, d); if (x !== 1) F.push([NET[v.nt].ten, r2(x)]); }
    if (u.set.rom >= 2) F.push(['bộ Lửa Rơm', 1.08]); if (u.set.rom >= 3 && this.round <= 2) F.push(['Lửa Rơm vòng đầu', 1.2]); if (u.set.suong >= 3 && xau(v)) F.push(['bộ Sương Muối', 1.18]);
    if (v.giam) F.push(['hội của địch', r2(1 - v.giam / 100)]);
    if (l && l.el && l.el === el) F.push([l.ten, 1.25]); if (l && l.k) F.push([l.ten, d.k === l.k ? 1.35 : 0.65]); if (l && l.nau && d.n) F.push([l.ten, l.nau]);
    if (this.round >= HOT_ROUND) F.push(['nắng gắt', r2(1 + 0.2 * (this.round - HOT_ROUND + 1))]);
    return F;
  }
  goc(u, d) { return Math.round((d.k === 'c' ? u.atk : u.mag) * d.suc / 100); }
  calc(u, v, k) { const d = KN[k]; return d.suc ? this.nhan(u, v, d).reduce((a, f) => a * f[1], this.goc(u, d)) : 0; } // sát thương trung bình, chưa chí mạng, chưa trừ khiên
  critOf(u, d) { return u.crit + (d.chi || 0) + (u.nk.chi ? u.nk.chi(this, u) : 0); }

  // trừ máu: khiên đỡ trước, Bắp Chuối gượng dậy một lần. Trả về phần máu mất thật
  lose(v, d) {
    const sh = Math.min(v.shield, d); v.shield -= sh; const real = Math.min(v.hp, d - sh); v.hp -= real;
    if (real + sh > 0 && v.fx.ngu) { delete v.fx.ngu; this.tinh = v; }
    const day = v.hp <= 0 && v.nt === 'chuoi' && !v.day1; if (day) v.day1 = 1;
    if (v.hp <= 0 && !day) { if (!v.side) this.tk.guc++; else if (v.fx.bong) this.tk.koBong++; }
    return { sh, real, day };
  }
  sau(v, day) {
    if (this.tinh === v) { this.tinh = null; if (v.hp > 0) { v.immune = 2; this.push('fx', { v, id: 'ngu', off: 1 }); this.ghi('fx', v, `${this.goi(v)} bị đánh nên tỉnh ngủ.`); } }
    if (day) { v.hp = ptMau(v, 20); v.fx = {}; this.net(v, `đứng dậy với ${v.hp} máu`); this.push('heal', { v, h: v.hp, hp: v.hp }); }
    else if (v.hp <= 0) { this.push('ko', { v }); this.ghi('ko', v, `${this.goi(v)} gục.`); }
  }
  ketQua(d, o, v, hp0) { return `${d} sát thương${o.sh ? `, khiên đỡ ${o.sh}` : ''}, mất ${o.real} máu (${hp0} còn ${v.hp})`; }
  // sát thương phụ (sét giật lại, văng, dội đòn): không chí mạng, không kéo theo bị động khác
  raw(v, d, el, vi) { const hp0 = v.hp, o = this.lose(v, d); this.push('dmg', { v, d, sh: o.sh, real: o.real, el, hp: v.hp, shield: v.shield }); this.ghi('dmg', v, `${this.goi(v)} nhận ${this.ketQua(d, o, v, hp0)}${vi ? ', ' + vi : ''}.`, { v, d, sh: o.sh, real: o.real, hp0, hp1: v.hp }); this.sau(v, o.day); }
  clean(v) { const k = Object.keys(v.fx).filter(x => FX[x].xau); if (!k.length) return; for (const x of k) delete v.fx[x]; this.push('clean', { v }); this.ghi('fx', v, `${this.goi(v)} được gỡ ${k.map(x => FX[x].ten).join(', ')}.`); }
  tan(v) { const k = Object.keys(v.fx).filter(x => !FX[x].xau); if (!k.length) return; for (const x of k) { delete v.fx[x]; this.push('fx', { v, id: x, off: 1 }); } this.ghi('fx', v, `${this.goi(v)} mất ${k.map(x => FX[x].ten).join(', ')}.`); }
  hit(u, v, k) {
    const d = KN[k], G0 = x => this.goi(x);
    if (v.fx.ne) { delete v.fx.ne; this.push('miss', { u, v }); this.ghi('ne', v, `${G0(v)} Né được, không mất máu.`); return 0; }
    if (d.pha && v.shield > 0) { this.ghi('khien', v, `${G0(v)} bị phá ${v.shield} khiên.`); v.shield = 0; this.push('pha', { v }); }
    if (d.tan) this.tan(v);
    const F = this.nhan(u, v, d), pc = this.critOf(u, d), crit = this.may(pc); if (crit) F.push(['chí mạng', CRIT]);
    if (v.nk.nua && this.may(v.nk.nua)) F.push([NET[v.nt].ten, 0.5]);
    F.push(['dao động', r2(0.95 + this.rnd() * 0.1)]);
    const goc = this.goc(u, d), dg = Math.max(1, Math.round(F.reduce((a, f) => a * f[1], goc))), hp0 = v.hp, mul = elMul(d.n ? null : u.el, v.el), o = this.lose(v, dg);
    if (u.nt === 'coi') { if (u.mt === v) u.stk = Math.min(3, u.stk + 1); else { u.mt = v; u.stk = 1; } }
    this.push('hit', { u, v, d: dg, sh: o.sh, real: o.real, crit, mul, el: d.n ? null : u.el, k: d.k, hp: v.hp, shield: v.shield, big: !!d.ult || crit });
    this.ghi('hit', u, `${G0(v)} nhận ${this.ketQua(dg, o, v, hp0)}${crit ? ', chí mạng' : ''}.`, { v, d: dg, sh: o.sh, real: o.real, hp0, hp1: v.hp, goc, F, crit, pc,
      ct: `${d.k === 'c' ? 'Công' : 'Phép'} ${d.k === 'c' ? u.atk : u.mag} × ${d.suc}% = ${goc}` + F.map(([t, x]) => ` × ${so(x)} (${t})`).join('') + ` = ${dg}` });
    this.sau(v, o.day);
    if (d.hut && o.real > 0) this.healV(u, o.real * d.hut / 100, `hút ${d.hut}% của ${o.real}`);
    if (v.hp <= 0 && u.set.dong >= 3) this.healU(u, 20, 'bộ Đồng Đen');
    if (v.fx.gai && u.hp > 0) this.raw(u, Math.max(1, Math.round(dg * 0.3)), null, `Dội đòn 30% của ${dg}`);
    if (v.nk.trung && v.hp > 0) v.nk.trung(this, v, u, o.real);
    if (u.nk.danh && u.hp > 0) u.nk.danh(this, u, v, d, dg);
    if (v.hp <= 0 && u.nt === 'chung2' && u.hp > 0 && u.lan2 !== this.round) { u.lan2 = this.round; this.net(u, 'được đi thêm một lượt'); this.q.splice(1, 0, u); }
    return 1;
  }
  addFx(v, id, n) {
    if (v.hp <= 0) return; const ten = FX[id].ten, mat = id === 'te' || id === 'ngu';
    if (v.nt === 'coi2' && ['te', 'cham', 'cay', 'ngu'].includes(id)) { this.ghi('fx', v, `${this.goi(v)} không bị ${ten} nhờ ${NET.coi2.ten}.`); return; }
    if (mat && (v.immune > 0 || v.fx.te || v.fx.ngu)) { this.ghi('fx', v, `${this.goi(v)} vừa mất lượt nên không dính ${ten}.`); return; }
    if (mat && v.boss && this.may(50)) { this.ghi('fx', v, `${this.goi(v)} là trùm, cưỡng lại được ${ten} (50%).`); return; }
    if (id === 'uot' && v.fx.bong) { delete v.fx.bong; this.push('fx', { v, id: 'bong', off: 1 }); this.ghi('fx', v, `${this.goi(v)} hết Bỏng vì bị Ướt.`); }
    if (id === 'bong' && v.fx.uot) { delete v.fx.uot; this.push('fx', { v, id: 'uot', off: 1 }); this.ghi('fx', v, `${this.goi(v)} đang Ướt nên không Bỏng, nhưng hết Ướt.`); return; }
    v.fx[id] = Math.max(v.fx[id] || 0, n); if (v === this.cuaU) this.moi.add(id); this.push('fx', { v, id }); this.ghi('fx', v, `${this.goi(v)} ${FX[id].xau ? 'bị' : 'nhận'} ${ten} ${id === 'gong' && n > 5 ? 'hết vòng' : v.fx[id] + ' lượt'}: ${lc(FX[id].mo)}.`);
  }
  // thử gây hiệu ứng theo tỉ lệ, ghi cả lúc trượt
  thu(u, v, f, p, n) { if (v.hp <= 0) return; const q = Math.min(100, Math.round(p * (u.set.suong >= 2 ? 1.15 : 1))); if (this.may(q)) this.addFx(v, f, n); else this.ghi('fx', v, `${this.goi(v)} không dính ${FX[f].ten} (tỉ lệ ${q}%).`); }
  healK(v) { return (1 + v.them.hoi / 100) * (this.luat && this.luat.hoi != null ? this.luat.hoi : 1); }
  healV(v, n, vi) { if (v.hp <= 0) return; const muon = Math.round(n * this.healK(v)), h = Math.min(v.max - v.hp, muon), a = v.hp; if (h > 0) { v.hp += h; this.push('heal', { v, h, hp: v.hp }); } this.ghi('hoi', v, muon <= 0 ? `${this.goi(v)} không hồi được máu.` : `${this.goi(v)} hồi ${h} máu (${a} thành ${v.hp})${h < muon ? ', đã đầy' : ''}${vi ? ', ' + vi : ''}.`, { h, hp0: a, hp1: v.hp }); }
  healU(v, pc, vi) { this.healV(v, gocMau(v) * pc / 100, `${pc}% máu tối đa` + (v.them.hoi ? `, hội +${v.them.hoi}%` : '') + (vi ? ', ' + vi : '')); }
  shieldU(v, pc, vi) { const day = v.nt === 'chung', s = Math.round(gocMau(v) * pc / 100 * (day ? 1.35 : 1)), a = v.shield; v.shield = Math.min(a + s, Math.round(v.max * 0.5)); this.push('shield', { v, s: v.shield - a, shield: v.shield }); this.ghi('khien', v, `${this.goi(v)} nhận ${v.shield - a} khiên (tổng ${v.shield}), ${pc}% máu tối đa${day ? ' × 1,35 (Gói Kỹ Mấy Lớp)' : ''}${v.shield - a < s ? ', chạm trần 50% máu' : ''}${vi ? ', ' + vi : ''}.`); }

  // Dùng kỹ năng ô i lên target
  play(i, target) {
    const u = this.cur, k = u.kn[i], d = KN[k], list = this.targets(u, k); this.moi.clear(); this.trong = 0;
    let hits = d.to === 'e' || d.to === 'a' ? [list.includes(target) ? target : list[0]] : list; const mot = hits[0];
    if (d.lan) hits = Array(d.lan).fill(mot);
    if (d.to === '2') hits = this.shuffle(list).slice(0, 2); if (d.to[0] === 'r') hits = Array.from({ length: +d.to[1] }, () => list[Math.floor(this.rnd() * list.length)]);
    this.ghi('kn', u, `${this.goi(u)} dùng ${d.ten}${d.to === 's' ? '' : d.to === 'e' || d.to === 'a' ? (mot === u ? ' cho chính mình' : ` lên ${this.goi(mot)}`) : d.to === 'A' ? ' cho cả đội' : d.to === 'E' ? ' lên cả đám' : ` vào ${hits.length} chỗ ngẫu nhiên`}.`, { k, i, v: mot }); this.trong = 1;
    this.push('card', { u, c: k, i, v: hits.slice() });
    if (i === 3) { this.ghi('no', u, `Tốn ${this.canNo(u)} nộ, còn 0.`); u.no = 0; this.push('no', { u, d: -100, no: 0 }); if (!u.side) this.tk.cuoi++; }
    else if (d.cd) { u.cd[i] = d.cd + (this.luat && this.luat.cham ? 1 : 0) + 1; }
    let n = 0; const trung = new Set();
    for (let v of hits) {
      if (d.suc) {
        if (u.hp <= 0) break;
        if (v.hp <= 0) { const alive = this.live(1 - u.side); if (d.to[0] !== 'r' || !alive.length) continue; v = alive[Math.floor(this.rnd() * alive.length)]; }
        if (!this.hit(u, v, k)) continue; n++; trung.add(v);
        for (const [f, p, t] of d.gay || []) this.thu(u, v, f, p, t);
        if (d.cuop && v.no > 0) this.cuop(u, v, d.cuop);
        if (d.day && v.hp > 0) { const at = this.q.indexOf(v); if (at > 0) { this.q.splice(at, 1); this.q.push(v); this.ghi('fx', v, `${this.goi(v)} bị đẩy xuống đi cuối vòng này.`); } else { v.late = 1; this.ghi('fx', v, `${this.goi(v)} đã đi rồi, vòng sau phải đi cuối.`); } this.push('delay', { v }); }
      } else {
        if (d.hoi) this.healU(v, d.hoi); if (d.khien) this.shieldU(v, d.khien);
        const go = u.nt === 'trau' && (d.hoi || d.khien); if (go && !d.sach && xau(v)) this.net(u); if (d.sach || go) this.clean(v);
        for (const [f, t] of d.cho || []) this.addFx(v, f, t);
        if (d.nhanh && v !== u) { const at = this.q.indexOf(v); if (at > 1) { this.q.splice(at, 1); this.q.splice(1, 0, v); } else if (at < 0) v.som = 1; this.push('keo', { v }); this.ghi('fx', v, at < 0 ? `${this.goi(v)} đã đi rồi, vòng sau được đi đầu.` : `${this.goi(v)} được đi ngay sau lượt này.`); }
      }
    }
    if (d.suc && u.hp > 0) { if (d.khien) this.shieldU(u, d.khien); if (d.hoiM) this.healU(u, d.hoiM); if (d.hoiY) { const t = this.yeu(u.side); if (t) this.healU(t, d.hoiY); } }
    if (u.hp > 0) for (const [f, t] of d.tu || []) this.addFx(u, f, t);
    if (d.no) { if (d.to === 'a') this.addNo(mot, d.no); else this.noDoi(u.side, d.no); } if (d.noM && u.hp > 0) this.addNo(u, d.noM);
    if (u.nk.xong && u.hp > 0) u.nk.xong(this, u, d, n);
    for (const v of trung) if (v.hp > 0) { const m = this.addNo(v, NO_BI, 1); if (m) this.ghi('no', v, `${this.goi(v)} bị đánh trúng, +${m} nộ (thành ${v.no}).`); }
    if (i !== 3 && u.hp > 0) this.addNo(u, NO_DUNG);
    if (this.luat && this.luat.lun && i > 0) this.addFx(u, 'cham', 2);
    this.endTurn(u);
  }
  endTurn(u) {
    if (u.hp > 0) {
      if (u.fx.bong) { const ph = this.live(1 - u.side).some(x => x.nt === 'phich'), pc = ph ? 9 : 6, hp0 = u.hp, d = Math.min(hp0, ptMau(u, pc)), sh = u.shield; u.shield = 0; const o = this.lose(u, d); u.shield = sh; this.push('burn', { v: u, d, hp: u.hp }); this.ghi('dmg', u, `${this.goi(u)} bị Bỏng, mất ${d} máu (${hp0} còn ${u.hp}), ${pc}% máu tối đa${ph ? ' vì Nóng Cả Ngày' : ''}.`, { v: u, d, sh: 0, real: d, hp0, hp1: u.hp }); this.sau(u, o.day); }
      if (u.fx.hoi && u.hp > 0) this.healU(u, 8, 'nhờ Hồi');
      if (u.set.luavan >= 3 && u.hp > 0 && u.hp < u.max) this.healU(u, 4, 'bộ Lụa Vân');
      if (u.nk.cuoi && u.hp > 0) u.nk.cuoi(this, u);
      const het = []; for (const k of Object.keys(u.fx)) if (!this.moi.has(k) && k !== 'te' && --u.fx[k] <= 0) { delete u.fx[k]; het.push(FX[k].ten); }
      if (het.length) this.ghi('fx', u, `${this.goi(u)} hết ${het.join(', ')}.`);
      if (u.immune) u.immune--; for (let i = 1; i < 3; i++) if (u.cd[i] > 0) u.cd[i]--;
    }
    const at = this.q.indexOf(u); if (at >= 0) this.q.splice(at, 1);
    this.check(); this.trong = 0;
  }
  check() {
    if (this.over) return this.over;
    const a = this.live(0).length, b = this.live(1).length;
    if (!a || !b) { this.over = b ? 2 : 1; this.tk.day = this.live(0).filter(u => u.no >= NO_MAX).length; this.push('end', { win: this.over === 1 }); this.trong = 0; this.ghi('end', null, this.over === 1 ? 'Đội mình thắng.' : 'Đội mình thua.'); }
    return this.over;
  }
  // Máy chọn nước đi. noise 0..1: càng cao càng đánh ngẫu hứng
  think(noise = 0) {
    const u = this.cur; let best = null; const con = this.live(1 - u.side).length;
    u.kn.forEach((k, i) => {
      if (!this.can(u, i)) return;
      const d = KN[k], ts = this.targets(u, k), single = d.to === 'e' || d.to === 'a', opts = single ? ts : [ts[0]];
      for (const v of opts) {
        let s = 0;
        const val = x => {
          const dg = this.calc(u, x, k) * (d.lan || 1) * (u.nt === 'de2' && d.to === 'e' ? 1.2 : 1) * (1 + Math.min(80, this.critOf(u, d)) / 200), hp = x.hp + (d.pha ? 0 : x.shield); let r = Math.min(dg, hp) / u.max * 10; if (dg >= hp) r += 2.2 + (this.q.indexOf(x) > 0 ? 1.1 : 0) + x.no / 100; else r += (1 - hp / x.max) * 0.8;
          for (const [f, p, n] of d.gay || []) r += { bong: 0.45 * n, uot: 0.3, te: 2.2, ngu: 2, cham: 0.6, nut: 1.1, cay: 0.5 * n, nghen: 0.8 }[f] * p / 100 * (x.fx[f] ? 0.2 : 1) * (['te', 'ngu'].includes(f) && x.immune ? 0 : 1);
          if (d.day && this.q.indexOf(x) > 0) r += 0.6; if (d.pha && x.shield > x.max * 0.1) r += 0.8; if (d.hut) r += Math.min(u.max - u.hp, Math.min(dg, hp) * d.hut / 100) / u.max * 8; if (d.cuop) r += Math.min(x.no, d.cuop) / 22; if (x.fx.ne) r *= d.lan ? 0.7 : 0.3; if (x.fx.gai && u.hp < u.max * 0.25) r *= 0.6; return r;
        };
        if (d.suc) s = single ? val(v) : d.to === 'E' ? ts.reduce((a, x) => a + val(x), 0) : ts.reduce((a, x) => a + val(x), 0) / ts.length * (d.to === '2' ? Math.min(2, ts.length) : +d.to[1]);
        const grp = d.to === 'A' ? ts : d.to === 'a' ? [v] : [u];
        const hoiK = this.luat && this.luat.hoi != null ? this.luat.hoi : 1, hv = (x, pc) => Math.min(x.max - x.hp, gocMau(x) * pc / 100) / x.max * 9 * hoiK * (x.hp / x.max < 0.35 ? 1.5 : 1);
        if (d.hoi) for (const x of grp) s += hv(x, d.hoi); if (d.hoiM) s += hv(u, d.hoiM); if (d.hoiY) s += hv(this.yeu(u.side), d.hoiY);
        if (d.khien) for (const x of d.suc ? [u] : grp) s += d.khien / 100 * 6.5 * (x.shield > x.max * 0.2 ? 0.2 : 1) * (x.hp / x.max < 0.6 ? 1.2 : 0.9);
        for (const [f, n] of d.cho || []) for (const x of grp) s += ({ hang: 0.6 * n, nhanh: 0.25 * n, hoi: 0.35 * n }[f] || 0.4) * (x.fx[f] ? 0.2 : 1);
        for (const [f] of d.tu || []) s += { hang: 1.7, gong: 0.7, ne: 1.4, gai: 1, nhanh: 0.4 }[f] * (u.fx[f] ? 0.1 : 1) * (f === 'gong' && this.live(u.side).length < 2 ? 0 : 1);
        if (d.sach || u.nt === 'trau' && d.hoi) for (const x of grp) if (xau(x)) s += x.fx.te || x.fx.ngu ? 2 : 0.7;
        if (d.nhanh && v !== u) { const at = this.q.indexOf(v); s += at > 1 ? 0.5 : at < 0 ? 0.3 : -0.3; }
        if (d.no) for (const x of d.to === 'a' ? [v] : this.live(u.side)) s += Math.min(d.no, 100 - x.no) / 45; if (d.noM) s += Math.min(d.noM, i === 3 ? 100 : 75 - Math.min(75, u.no)) / 32;
        if (i === 3) s = s * 1.02 - (con === 1 && d.to !== 'e' && d.suc ? 0.4 : 0); // chiêu cuối: có thì dùng, trừ khi phí
        if (this.luat && this.luat.lun && i > 0) s -= 0.4;
        s *= 1 + (this.rnd() - 0.5) * (0.12 + noise * 1.6);
        if (!best || s > best.s) best = { s, i, v };
      }
    });
    return best;
  }
  auto(noise) { const m = this.think(noise); this.play(m.i, m.v); }
}
