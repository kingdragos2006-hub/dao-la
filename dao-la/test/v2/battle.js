// ===== Màn trận đấu =====
let BT = null; // trận đang diễn ra
class Fight {
  // at: số ải, hoặc { canh: n } là một cành trên Cây Đa
  constructor(at) {
    const da = this.da = typeof at === 'object' ? at.canh : 0; this.name = 'battle'; this.at = at; this.i = da ? 99 : at; this.st = da ? canhOf(da) : STAGES[at]; this.sc = da ? daSc(da) : AREAS[this.st.a].sc; this.noise = da ? daNoise(da) : foeNoise(at); this.netN = new Map();
    this.foes = da ? daFoes(da) : foesFor(at, Math.random); this.b = new Battle([teamUnits(S), this.foes], Math.random, da ? this.st.luat : null); this.sel = -1; this.leaf = false; this.auto = !!S.opt.auto; this.caught = []; this.dead = false; this.input = null; this.show = null; this.msg = ''; this.hov = null; this.dragI = -1; this.used = 0; this.t = 0; this.actU = null; this.qv = [];
    this.v = new Map(this.b.units.map(u => [u, { dx: 0, dy: u.side ? -220 : 220, sc: 1, rot: 0, flash: 0, hp: u.hp, ghost: u.hp, sh: u.shield, fx: {}, dk: 0, a: 1, seal: 0, shk: 0 }]));
    this.deal = 0; this.sunP = 0; BT = this;
  }
  async run() {
    TS = S.opt.spd; const b = this.b;
    await Promise.all(b.units.map((u, k) => wait(120 + (u.side ? u.i : u.i + 3) * 80).then(() => tw(420, e => { this.v.get(u).dy = (1 - e) * (u.side ? -220 : 220); }, 'back'))));
    await this.banner(this.st.ten, this.da ? this.st.luat.ten + ': ' + lc(this.st.luat.mo) : this.st.boss ? 'Trận trùm' : 'Đánh hết 3 con để thắng', this.da ? 1300 : 900);
    const h0 = hoiBat(b.units.filter(u => !u.side).map(u => u.id)), h1 = hoiBat(b.units.filter(u => u.side).map(u => u.id)), hs = h => h.map(([k, n]) => HOI[k].ten + ': ' + hoiMo(k, n)).join('. ');
    if (h0.length) await this.banner(h0.length > 1 ? h0.length + ' hội cùng bật' : HOI[h0[0][0]].ten, h0.length > 1 ? hs(h0) : hoiMo(...h0[0]), h0.length > 1 ? 1500 : 1000); if (this.dead) return;
    if (h1.length) await this.banner('Địch cũng có hội', hs(h1), 1000); if (this.dead) return;
    for (;;) {
      const u = b.next(); await this.play(b.take()); if (this.dead) return; if (!u) break;
      this.deal = 0; const mine = u.side === 0;
      if (mine) { tw(260, e => { this.deal = e; }); say(`Lượt của ${tenThu(u.id, u.evo)}`); }
      if (mine && !this.auto) await new Promise(r => { this.input = r; }); // chờ người chơi
      else { await wait(mine ? 420 : 300); if (this.dead) return; const m = b.think(mine ? 0 : this.noise); if (m) { const c = u.hand[m.hi]; await this.reveal(u, c, m.hi); b.play(m.hi, m.v); } else b.gather(); }
      this.sel = -1; this.leaf = false; this.dragI = -1; if (this.dead) return; await this.play(b.take()); if (this.dead) return; await wait(140);
    }
    await wait(500); if (!this.dead) this.finish();
  }
  finish() { this.dead = true; TS = 1; const win = this.b.over === 1; const out = settle(S, this.at, win, this.foes, win ? this.caught : [], Math.random); commit(); sfx(win ? 'win' : 'lose'); go(new Result(this.at, out)); }
  quit() { this.dead = true; TS = 1; const r = this.input; this.input = null; if (r) r(); go(this.da ? new DaScr() : new MapScr()); }
  // ---- vị trí ----
  geo() {
    const g = {}; if (WIDE) {
      const uw = Math.min(136, (W - 70) / 6 - 8), uh = uw * 1.25, side = uw * 3 + 20; g.uw = uw; g.uh = uh; g.ch = Math.min(206, H * .345); g.cw = g.ch * .7; g.handY = H - g.ch - 14;
      const mid = (96 + g.handY - 16) / 2; g.pos = (s, i) => { const k = s ? 2 - i : i, x = s ? W - 16 - side + (2 - k) * (uw + 10) : 16 + k * (uw + 10); return [x, mid - uh / 2 + (k - 1) * 16 + 6]; };
      g.cx = W / 2; g.cy = mid - 6; g.tlY = 50; g.info = [16, g.handY + 2, Math.min(230, W / 2 - g.cw * 1.5 - 44), g.ch - 4];
    } else {
      g.ch = Math.min(168, H * .213); g.cw = g.ch * .705; const bot = 58; g.handY = H - bot - g.ch - 12; g.infoY = g.handY - 58;
      g.uw = Math.min(150, (W - 44) / 3, (g.infoY - 92 - 54) / 2.5); g.uh = g.uw * 1.25; const top = 92, free = g.infoY - top - g.uh * 2, gx = (W - g.uw * 3) / 4; g.pos = (s, i) => [gx + i * (g.uw + gx), s ? top + 8 + free * .1 : g.infoY - g.uh - 10 - free * .06]; g.cx = W / 2; g.cy = (top + g.infoY) / 2; g.tlY = 50;
    } return g;
  }
  pos(u) { const g = this.geo(), [x, y] = g.pos(u.side, u.i), v = this.v.get(u); return [x + g.uw / 2 + v.dx, y + g.uh / 2 + v.dy, g]; }
  // ---- diễn hoạt ----
  async banner(a, s, d = 800) { this.ban = { a, s, k: 0 }; await tw(200, e => { this.ban.k = e; }, 'back'); await wait(d); await tw(150, e => { this.ban.k = 1 - e; }); this.ban = null; }
  async reveal(u, c, hi) { const g = this.geo(), [x, y] = this.pos(u); this.show = { c, u, k: 0, x, y }; if (hi != null && u.side === 0) this.hide = hi; sfx('card'); await tw(230, e => { if (this.show) this.show.k = e; }, 'back'); await wait(u.side ? 430 : 130); }
  async play(evs) {
    for (let i = 0; i < evs.length; i++) {
      const e = evs[i]; if (this.dead) return; const E = u => this.v.get(u);
      if (e.t === 'round') { this.v.forEach((v, u) => { v.fx = Object.assign({}, u.fx); }); if (e.n > 1) { this.sunP = 1; tw(500, k => { this.sunP = 1 - k; }); } if (e.n === HOT_ROUND) await this.banner('Nắng gắt!', 'Từ vòng này đòn nào cũng đau hơn', 900); }
      else if (e.t === 'card') { const all = CARDS[e.c].to; this.cur = e; tw(180, k => { if (this.show) this.show.out = k; }).then(() => { this.show = null; this.hide = null; }); await wait(90); if (CARDS[e.c].ult) { shk = calm() ? 0 : 6; const [x, y] = this.pos(e.u); ring(x, y, EL[e.u.el].l, 130, 14); await wait(200); } if (!CARDS[e.c].pow) { const v = E(e.u); await tw(130, k => { v.dy = -16 * k; }); tw(220, k => { v.dy = -16 * (1 - k); }, 'bounce'); } this.multi = all === 'E' || all === 'A'; }
      else if (e.t === 'hit' || e.t === 'miss') await this.hitAnim(e);
      else if (e.t === 'burn') { const [x, y] = this.pos(e.v); burst(x, y, 12, { c: EC.lua, up: 90, v: 80, g: -60 }); float(x, y, '−' + e.d, '#ffb36b', 21, { sub: 'Bỏng', sc: '#ffcf9a' }); this.hpTo(e.v, e.hp); sfx('hit'); await wait(300); }
      else if (e.t === 'heal') { const [x, y] = this.pos(e.v); if (e.h > 0) { burst(x, y + 20, 10, { c: ['#9ee07a', '#e6f9c8'], up: 120, v: 50, g: -40, k: 'dot' }); float(x, y, '+' + e.h, '#b7f08c', 23); this.hpTo(e.v, e.hp); sfx('heal'); } await wait(this.multi ? 90 : 260); }
      else if (e.t === 'shield') { const [x, y] = this.pos(e.v), v = E(e.v); ring(x, y, '#a9d8ea', 64, 9); float(x, y - 6, 'Khiên ' + e.s, '#bfe9f7', 18); const a = v.sh; tw(260, k => { v.sh = a + (e.shield - a) * k; }); sfx('shield'); await wait(this.multi ? 90 : 240); }
      else if (e.t === 'fx') { const v = E(e.v), [x, y] = this.pos(e.v); if (e.off) delete v.fx[e.id]; else { v.fx[e.id] = 1; float(x, y + 24, FX[e.id].ten, FX[e.id].xau ? '#ffc0a8' : '#d9f7b8', 16, { life: 850 }); } if (!this.multi) await wait(110); }
      else if (e.t === 'delay') { const [x, y] = this.pos(e.v); float(x, y + 24, 'Dạt lượt', '#c9ece0', 16); burst(x, y, 10, { c: EC.gio, an: e.v.side ? -.4 : -2.7, sp: .8, v: 240, g: 0 }); await wait(120); }
      else if (e.t === 'skip') { const [x, y] = this.pos(e.u); float(x, y, 'Tê! Mất lượt', '#ffe58a', 19); burst(x, y, 14, { c: EC.dien, v: 150 }); delete E(e.u).fx.te; await wait(620); }
      else if (e.t === 'sun') { this.sunP = 1; tw(500, k => { this.sunP = 1 - k; }); await wait(80); }
      else if (e.t === 'net') { const n = (this.netN.get(e.u) || 0) + 1; this.netN.set(e.u, n); const [x, y] = this.pos(e.u); if (n < 3 || e.s) { float(x, y + this.geo().uh * .3, e.s || NET[e.u.id].ten, '#ffe58a', 14, { life: 1100 }); if (n < 3) await wait(150); } ring(x, y, '#ffe58a', 40, 4); }
      else if (e.t === 'dmg') { const [x, y] = this.pos(e.v), v = E(e.v), a = v.sh; burst(x, y, 10, { c: EC[e.el || 'x'], v: 150 }); float(x + 12, y + 8, e.real || !e.sh ? '−' + (e.real || e.d) : 'Đỡ', '#ffd0b5', 20); tw(140, k => { v.sh = a + (e.shield - a) * k; }); if (e.real) this.hpTo(e.v, e.hp); sfx('hit'); await wait(210); }
      else if (e.t === 'clean') { const [x, y] = this.pos(e.v), v = E(e.v); for (const k of Object.keys(v.fx)) if (FX[k] && FX[k].xau) delete v.fx[k]; burst(x, y, 10, { c: ['#fff', '#d9f7b8'], v: 90, up: 60, g: -30 }); float(x, y + 24, 'Sạch', '#d9f7b8', 16, { life: 850 }); await wait(90); }
      else if (e.t === 'pha') { const [x, y] = this.pos(e.v), v = E(e.v), a = v.sh; burst(x, y, 18, { c: ['#a9d8ea', '#fff'], v: 220, k: 'card', s: 8 }); float(x, y - 24, 'Vỡ khiên', '#bfe9f7', 18); tw(120, k => { v.sh = a * (1 - k); }); sfx('ko'); await wait(180); }
      else if (e.t === 'keo') { const [x, y] = this.pos(e.v); this.qv = this.b.q.slice(); float(x, y + 24, 'Đi trước', '#c9ece0', 16); burst(x, y, 10, { c: EC.gio, v: 160, g: 0 }); await wait(150); }
      else if (e.t === 'trom') { const [x, y] = this.pos(e.u); float(x, y - 10, 'Lấy ' + e.n + ' nắng', '#ffe58a', 18); burst(x, y, 12, { c: EC.dien, v: 120, up: 60, g: -30 }); this.sunP = 1; tw(500, k => { this.sunP = 1 - k; }); await wait(200); }
      else if (e.t === 'gather') { const [x, y] = this.pos(e.u); burst(x, y, 12, { c: EC.dien, v: 90, up: 80, g: -30 }); float(x, y, '+' + (e.n || 1) + ' nắng', '#ffe58a', 20); this.sunP = 1; tw(500, k => { this.sunP = 1 - k; }); await wait(380); }
      else if (e.t === 'ko') await this.koAnim(e.v);
      else if (e.t === 'leaf') await this.leafAnim(e);
      else if (e.t === 'turn') { this.actU = e.u; this.qv = this.b.q.slice(); this.v.forEach((v, u) => { v.fx = Object.assign({}, u.fx); v.sh = u.shield; }); }
    }
    if (this.show && !this.show.out) this.show = null; this.hide = null;
    this.v.forEach((v, u) => { v.fx = Object.assign({}, u.fx); });
  }
  hpTo(u, hp) { const v = this.v.get(u), a = v.hp, g = v.ghost; tw(200, k => { v.hp = a + (hp - a) * k; }); wait(240).then(() => tw(300, k => { v.ghost = g + (hp - g) * k; })); }
  async hitAnim(e) {
    const { u, v } = e, U1 = this.v.get(u), V = this.v.get(v), [ux, uy] = this.pos(u), [x, y] = this.pos(v), col = EC[e.el || 'x'], first = this.lastU !== this.cur || !this.multi; this.lastU = this.cur;
    if (first) { if (CARDS[this.cur.c].k === 'c') { const tx1 = this.multi ? (this.geo().cx - ux) * .4 : (x - ux) * .72, ty1 = this.multi ? (v.side ? -1 : 1) * (WIDE ? 0 : 70) : (y - uy) * .72; await tw(80, k => { U1.dx = -tx1 * .08 * k; U1.dy = -ty1 * .08 * k; }); await tw(120, k => { U1.dx = tx1 * k; U1.dy = ty1 * k; }, 'in'); wait(70).then(() => tw(260, k => { U1.dx = tx1 * (1 - k); U1.dy = ty1 * (1 - k); }, 'io')); }
      else { const list = this.multi ? this.cur.v.filter(t => t.hp > 0 || t === v) : [v]; await tw(110, k => { U1.dy = (u.side ? 1 : -1) * -10 * k; }); tw(200, k => { U1.dy = (u.side ? 1 : -1) * -10 * (1 - k); }); this.shots = list.map(t => { const [a, b] = this.pos(t); return { x0: ux, y0: uy, x1: a, y1: b, k: 0, el: e.el }; }); await tw(230, k => { for (const s of this.shots) s.k = k; }, 'in'); this.shots = null; } }
    if (e.t === 'miss') { float(x, y, 'Né!', '#e9fbf5', 24); tw(140, k => { V.dx = (v.side ? 1 : -1) * 26 * k; }).then(() => tw(200, k => { V.dx = (v.side ? 1 : -1) * 26 * (1 - k); })); sfx('leaf'); await wait(320); return; }
    burst(x, y, e.big ? 26 : 13, { c: col, v: e.big ? 260 : 170, s: e.big ? 8 : 6, k: e.el === 'co' || !e.el ? 'card' : 'dot' }); ring(x, y, col[1], e.big ? 80 : 46, e.big ? 11 : 7);
    if (e.mul > 1 && !calm()) shk = Math.max(shk, 5); if (e.big && !calm()) shk = Math.max(shk, 10); sfx(e.big ? 'big' : 'hit');
    V.flash = .9; tw(170, k => { V.flash = .9 * (1 - k); }, 'lin'); if (!calm()) tw(280, k => { V.shk = (1 - k); }, 'lin');
    const s0 = V.sh; tw(140, k => { V.sh = s0 + (e.shield - s0) * k; });
    float(x, y - 10, (e.real || !e.sh ? '−' + (e.real || e.d) : 'Đỡ'), e.crit ? '#ffd84a' : e.mul > 1 ? '#ff9a6b' : e.mul < 1 ? '#d7dde0' : '#fff', clamp(20 + e.d / v.max * 40, 21, 38) + (e.crit ? 5 : 0), { sub: e.crit ? 'Chí mạng' + (e.mul > 1 ? ', khắc hệ' : '') : e.mul > 1 ? 'Khắc hệ' : e.mul < 1 ? 'Bị kháng' : '', sc: e.crit ? '#ffe9a3' : e.mul > 1 ? '#ffd0b5' : '#e6ebec' });
    if (e.real) this.hpTo(v, e.hp); await wait(this.multi ? 110 : e.big ? 330 : 250);
  }
  async koAnim(v) { const V = this.v.get(v), [x, y] = this.pos(v); await wait(140); sfx('ko'); burst(x, y, 22, { c: ['#f8ecd2', EL[v.el].c, '#5a4a48'], v: 200, k: 'card', s: 9 }); V.fx = {}; await tw(320, k => { V.dk = .72 * k; V.rot = (v.side ? .16 : -.16) * k; V.sc = 1 - .12 * k; V.dy = 10 * k; }); say(`${tenThu(v.id, v.evo)} gục`); }
  async leafAnim(e) {
    const { u, v, ok } = e, V = this.v.get(v), [ux, uy] = this.pos(u), [x, y] = this.pos(v); sfx('leaf'); this.lf = { x: ux, y: uy, r: 0, s: .5, seal: 0 };
    await tw(420, k => { this.lf.x = ux + (x - ux) * k; this.lf.y = uy + (y - uy) * k - Math.sin(k * 3.14) * 90; this.lf.r = k * 12.56; this.lf.s = .5 + .5 * k; }, 'lin'); this.lf.r = 0;
    burst(x, y, 16, { c: EC.co, k: 'card', v: 160 }); await tw(240, k => { V.sc = 1 - k * .9; V.a = 1 - k; }); await tw(160, k => { this.lf.s = 1 + .1 * Math.sin(k * 3.14); });
    // mực lan dần quanh lá, đủ vòng thì đóng triện
    const end = ok ? 1 : .3 + Math.random() * .5; await tw(ok ? 900 : 700, k => { this.lf.ink = end * k; }, 'io');
    if (ok) { sfx('stamp'); this.lf.st = 1; tw(220, k => { this.lf.st = 2.2 - 1.2 * k; }, 'in'); await wait(220); if (!calm()) shk = 7; ring(x, y, RED, 90, 12); burst(x, y, 24, { c: [RED, GOLD, PAPER], v: 230, k: 'card', s: 8 }); float(x, y - 60, 'Bắt được!', '#ffe58a', 26); this.caught.push({ id: v.id, lv: v.lv, evo: v.evo ? 1 : 0 }); V.a = 0; V.seal = 1; say(`Bắt được ${tenThu(v.id, v.evo)}`); await wait(650); this.lf = null; }
    else { burst(x, y, 20, { c: [PAPER, '#d9cdb8'], v: 220, k: 'card', s: 10 }); this.lf = null; sfx('ko'); float(x, y - 20, 'Rách lá!', '#ffc0a8', 24, { sub: 'Lần sau dễ hơn 10%' }); await tw(260, k => { V.sc = .1 + .9 * k; V.a = k; }, 'back'); V.sc = 1; V.a = 1; await wait(260); }
  }
  // ---- thao tác của người chơi ----
  get mine() { return this.input && this.b.cur && this.b.cur.side === 0; }
  pick(i) { if (!this.mine) return; const u = this.b.cur; if (!this.b.can(u, u.hand[i])) { toast('Chưa đủ nắng, chọn thẻ khác hoặc bấm Gom nắng'); return; } this.leaf = false; if (this.sel === i && !this.need(i)) return this.commit(i, null); this.sel = this.sel === i ? -1 : i; sfx('card'); say(CARDS[u.hand[i]].ten + '. ' + moTa(u.hand[i], u.el)); }
  need(i) { const k = CARDS[this.b.cur.hand[i]].to; return k === 'e' || k === 'a'; }
  async commit(i, v) { const r = this.input, u = this.b.cur; if (!r || !this.mine) return; this.input = null; this.sel = -1; this.used++; await this.reveal(u, u.hand[i], i); if (this.dead) return; this.b.play(i, v); r(); }
  tapUnit(u) {
    if (this.mine) { const c = this.b.cur;
      if (this.leaf) { if (u.side && u.hp > 0 && !u.caught) { if (u.boss) { toast('Trùm không bắt được'); return; } this.throwLeaf(u); return; } this.leaf = false; return; }
      if (this.sel >= 0) { const t = this.b.targets(c, c.hand[this.sel]); if (t.includes(u)) return this.commit(this.sel, u); if (u.side && this.need(this.sel) && u.hp > 0 && CARDS[c.hand[this.sel]].pow) { toast('Có con đang Chắn đòn, phải đánh nó trước'); return; } this.sel = -1; return; } }
    if (u.hp > 0 && !u.caught) openUnit(this, u);
  }
  throwLeaf(v) { const r = this.input; if (!r || S.la < 1) return; this.input = null; this.leaf = false; S.la--; commit(); this.b.throwLeaf(v); r(); }
  dragCard(i, ev, x, y) {
    if (!this.mine) return; const u = this.b.cur; if (!this.b.can(u, u.hand[i])) { if (ev === 'start') toast('Chưa đủ nắng cho thẻ này'); return; }
    if (ev === 'start') { this.leaf = false; this.sel = i; this.dragI = i; sfx('card'); } this.dx = x; this.dy = y; const g = this.geo(), t = this.b.targets(u, u.hand[i]);
    const over = this.b.units.find(k => { const [a, b] = g.pos(k.side, k.i); return x > a - 6 && x < a + g.uw + 6 && y > b - 14 && y < b + g.uh + 14 && t.includes(k); }); this.hov = over || null;
    if (ev === 'end') { this.dragI = -1; this.hov = null; if (this.need(i)) { if (over) this.commit(i, over); } else if (y < g.handY - 20) this.commit(i, null); }
    if (ev === 'cancel') { this.dragI = -1; this.hov = null; this.sel = -1; }
  }
  toggleAuto() { this.auto = !this.auto; S.opt.auto = this.auto ? 1 : 0; commit(); if (this.auto && this.input) { const b = this.b, u = b.cur, r = this.input; this.input = null; this.sel = -1; this.leaf = false; (async () => { const m = b.think(0); if (m) { await this.reveal(u, u.hand[m.hi], m.hi); if (this.dead) return; b.play(m.hi, m.v); } else b.gather(); r(); })(); } }
  // ---- vẽ ----
  draw(dt) {
    this.t += dt; const g = this.geo(), b = this.b, cur = this.actU; drawScene(G, this.sc, 0, 0, W, H);
    G.fillStyle = WIDE ? grad(G, g.handY - 60, H, ['rgba(12,47,58,0)', 'rgba(12,47,58,.82)']) : grad(G, g.infoY - 40, H, ['rgba(12,47,58,0)', 'rgba(12,47,58,.9)', 'rgba(12,47,58,.95)']); G.fillRect(0, (WIDE ? g.handY : g.infoY) - 60, W, H);
    G.save(); if (shk > .2) { G.translate((Math.random() - .5) * shk, (Math.random() - .5) * shk); shk *= Math.pow(.86, dt / 16); } else shk = 0;
    // các thẻ thú
    const act = this.sel >= 0 && this.mine ? b.cur.hand[this.sel] : null, tg = act ? b.targets(cur, act) : this.leaf && this.mine ? b.live(1).filter(v => !v.boss) : null;
    const order = b.units.slice().sort((p, q) => { const f = k => Math.abs(this.v.get(k).dx) + (this.v.get(k).dy < -30 || this.v.get(k).dy > 30 ? 99 : 0); return f(p) - f(q); });
    for (const u of order) {
      const v = this.v.get(u), [x0, y0] = g.pos(u.side, u.i), isT = tg && tg.includes(u), isC = cur === u && u.hp > 0 && !b.over; let x = x0 + v.dx, y = y0 + v.dy; if (v.shk) x += Math.sin(this.t * .09) * 9 * v.shk;
      if (v.seal) { rr(x0, y0, g.uw, g.uh, g.uw * .085, 'rgba(12,30,36,.4)', 'rgba(248,236,210,.6)', 2); seal(x0 + g.uw / 2, y0 + g.uh / 2, g.uw * .52, 'ĐÃ BẮT'); }
      if (v.a > .02) { const alive = u.hp > 0 && !u.caught, bob = alive && !calm() ? Math.sin(this.t * .0024 + u.i * 1.7 + u.side * 2) * 2.2 : 0, lift = isC ? (u.side ? (WIDE ? -7 : 7) : -7) : 0; G.save(); G.globalAlpha = v.a; G.translate(x + g.uw / 2, y + g.uh / 2 + bob + lift); G.rotate(v.rot); G.scale(v.sc, v.sc); const pul = .5 + .5 * Math.sin(this.t * .008);
        thuCard(-g.uw / 2, -g.uh / 2, g.uw, g.uh, u, { hp: v.hp, ghost: v.ghost, max: u.max, sh: v.sh, fx: v.fx, flip: WIDE && !!(u.side ? FLIP_P : FLIP)[u.id], glow: this.hov === u ? '#fff' : isT ? (u.side ? '#ff9a50' : '#8cf08c') : isC ? GOLD : null, ga: isT ? .45 + .55 * pul : 1, dark: v.dk || (tg && !isT && !isC && alive ? .34 : 0), flash: v.flash }); G.restore(); }
      if (isT && act && CARDS[act].pow) this.est(u, act, x0 + g.uw / 2, u.side && !WIDE ? y0 + g.uh + 4 : y0 - 12);
      if (isT && this.leaf) { const p = Math.round(b.catchRate(u) * 100), s = p + '%'; rr(x0 + g.uw / 2 - 40, y0 + g.uh * .3, 80, 34, 17, INK, GOLD, 2.5); tx(s, x0 + g.uw / 2, y0 + g.uh * .3 + 17, 19, p > 60 ? '#b7f08c' : p > 30 ? '#ffe58a' : '#ffb39a', { f: 'd', al: 'center' }); }
      zone('u' + u.side + u.i, x0, y0, g.uw, g.uh, () => this.tapUnit(u), { snd: 0 });
    }
    if (this.shots) for (const s of this.shots) { const x = s.x0 + (s.x1 - s.x0) * s.k, y = s.y0 + (s.y1 - s.y0) * s.k - Math.sin(s.k * 3.14) * 34, z = 40; ico(G, s.el || 'phep', x - z / 2, y - z / 2, z); if (Math.random() < .8) parts.push({ x, y, vx: 0, vy: 0, g: 0, t: 0, life: 260, s: 8, c: EC[s.el || 'x'][0], k: 'dot', r: 0, vr: 0 }); }
    if (this.lf) { const l = this.lf, lw = g.uw * .62, lh = lw * 1.3; G.save(); G.translate(l.x, l.y); G.rotate(l.r); G.scale(l.s, l.s); rr(-lw / 2, -lh / 2, lw, lh, 9, '#fffaf0', INK, 3); ico(G, 'co', -lw * .3, -lw * .3, lw * .6); if (l.ink) { G.strokeStyle = RED; G.lineWidth = 7; G.lineCap = 'round'; G.beginPath(); G.arc(0, 0, lw * .43, -1.57, -1.57 + 6.283 * l.ink); G.stroke(); } if (l.st) { G.scale(l.st, l.st); seal(0, 0, lw * .8, 'ĐÃ BẮT'); } G.restore(); }
    G.restore();
    this.drawTop(g); this.drawLine(g); this.drawHand(g, act);
    if (this.show) { const s = this.show, cw = WIDE ? 128 : 116, ch = cw * 1.42, k = s.k, x = s.x + (g.cx - s.x) * k, y = s.y + (g.cy - s.y) * k; G.save(); G.globalAlpha = s.out ? 1 - s.out : 1; G.translate(x, y); const z = (.35 + .65 * k) * (s.out ? 1 + s.out * .25 : 1); G.scale(z, z); theCard(-cw / 2, -ch / 2, cw, ch, s.c, s.u.el); G.restore(); }
    if (this.ban) { const k = this.ban.k, ls = lines(this.ban.s, W - 36, 15, 'x').slice(0, 4), hh = 46 + (ls.length - 1) * 10; G.save(); G.translate(W / 2, g.cy); G.scale(1, clamp(k, 0, 1.1)); G.fillStyle = 'rgba(18,16,24,.88)'; G.fillRect(-W / 2, -hh, W, hh * 2); G.fillStyle = RED; G.fillRect(-W / 2, -hh - 4, W, 5); G.fillRect(-W / 2, hh - 1, W, 5); tx(this.ban.a, 0, -hh + 34, ls.length > 2 ? 26 : 32, PAPER, { f: 'd', al: 'center', max: W - 30 }); ls.forEach((l, i) => tx(l, 0, -hh + 69 + i * 20, 15, '#ffd9a0', { al: 'center', max: W - 30 })); G.restore(); }
  }
  est(v, c, x, y) { const u = this.b.cur, d = Math.round(this.b.calc(u, v, c)) * (CARDS[c].lan || 1), m = elMul(CARDS[c].n ? null : u.el, v.el), n = CARDS[c].to === 'r2' ? '' : '', s = '~' + d + n, kill = d >= v.hp + v.shield && CARDS[c].to[0] !== 'r'; const t = kill ? 'Hạ được' : m > 1 ? 'Khắc hệ' : m < 1 ? 'Bị kháng' : ''; const w = Math.max(tw_(s, 16), t ? tw_(t, 12.5) : 0) + 20, h = t ? 40 : 26; y = clamp(y, 88, H); rr(x - w / 2, y - 6, w, h, 9, INK, kill ? GOLD : m > 1 ? '#ff9a6b' : '#8fa0a6', 2.5); tx(s, x, y + 7, 16, '#fff', { al: 'center' }); if (t) tx(t, x, y + 23, 12.5, kill ? '#ffe58a' : m > 1 ? '#ffb08a' : '#c9d2d6', { al: 'center' }); }
  drawTop(g) {
    rr(-6, -10, W + 12, 54, 0, 'rgba(12,30,38,.82)'); ibtn('bq', 10, 6, 34, 'la-chay', () => ask('Bỏ trận này?', 'Không mất gì, chỉ là không có thưởng.', 'Bỏ trận', () => this.quit()));
    const n = this.b.round || 1; tx(this.st.ten, 54, 16, 16, '#fff', { max: W - 236 }); tx('Vòng ' + n + (n >= HOT_ROUND ? ', nắng gắt' : this.da ? ', ' + lc(this.st.luat.ten) : ''), 54, 34, 13, n >= HOT_ROUND ? '#ffb36b' : '#bcd3d6', { f: 'b' });
    tbtn('bs', W - 164, 7, 54, S.opt.spd > 1 ? 'Nhanh' : 'Thường', S.opt.spd > 1, () => { S.opt.spd = S.opt.spd > 1 ? 1 : 1.9; TS = S.opt.spd; commit(); }, 66); tbtn('ba', W - 90, 7, 80, 'Tự đánh', this.auto, () => this.toggleAuto());
  }
  drawLine(g) {
    const b = this.b, z = 34, list = this.qv.filter(u => u.hp > 0 && !u.caught), rest = b.over ? [] : b.sorted([...b.live(0), ...b.live(1)]).map(u => u); const n = Math.floor((Math.min(W, 620) - 24) / (z + 5)); const all = [...list.map(u => [u, 0]), ['|'], ...rest.map(u => [u, 1])].slice(0, n), tot = all.reduce((a, k) => a + (k[0] === '|' ? 14 : z + 5), 0); let x = WIDE ? W / 2 - tot / 2 : 12; const y = g.tlY;
    all.forEach(([u, nx], i) => { if (u === '|') { rr(x + 2, y + 4, 4, z - 8, 2, 'rgba(255,255,255,.7)'); x += 14; return; } const c = u.side ? '#d8573f' : '#3f8fd0', q = !nx && !i; if (q) rr(x - 3, y - 3, z + 6, z + 6, 11, GOLD); rr(x, y, z, z, 9, EL[u.el].l, c, 3.5); G.save(); G.beginPath(); G.roundRect(x + 1.5, y + 1.5, z - 3, z - 3, 7); G.clip(); if (nx) G.globalAlpha = .62; drawArt(G, u.id, u.evo, x + 1, y + 1, z - 2); G.restore(); x += z + 5; });
  }
  drawHand(g, act) {
    const b = this.b, u = this.actU, mine = u && u.side === 0 && !b.over, can = this.mine; const { cw, ch } = g;
    const gap = WIDE ? 14 : (W - 24 - cw * 3) / 2 > 14 ? 14 : (W - 24 - cw * 3) / 2, x0 = W / 2 - (cw * 3 + gap * 2) / 2; let info = '', it = '';
    if (act) { it = CARDS[act].ten; info = moTa(act, u.el) + (WIDE ? '\n' : ' ') + (this.need(this.sel) ? (CARDS[act].pow ? 'Chạm con địch muốn đánh.' : 'Chạm con bạn muốn giúp.') : 'Chạm thẻ lần nữa để đánh.'); }
    else if (this.leaf && can) { it = 'Ném lá trắng'; info = 'Chạm con muốn bắt. Máu càng thấp, hoặc đang dính hiệu ứng, thì càng dễ.'; }
    else if (can) { it = 'Lượt của ' + tenThu(u.id, u.evo); info = this.i === 0 && this.used < 1 ? 'Chạm một thẻ rồi chạm con địch, hoặc kéo thẻ lên con đó.' : this.i < 2 && this.used < 3 ? 'Mặt trời ở góc thẻ là số nắng phải trả. Mỗi vòng đội thêm 3 nắng.' : 'Đánh ' + EL[beats(u.el)].ten + ' thì đau hơn, gặp ' + EL[RING[(RING.indexOf(u.el) + 5) % 6]].ten + ' thì yếu.'; }
    else if (mine && this.auto) { it = 'Đang tự đánh'; info = 'Tắt Tự đánh ở góc trên để cầm bài lại.'; }
    else if (u && !b.over) { it = 'Lượt của ' + tenThu(u.id, u.evo) + (u.side ? ' bên địch' : ''); }
    const sunN = b.sun[0], bg = (id, x, y, w, h, l, fn, o) => btn(id, x, y, w, h, l, fn, o), noLa = this.st.boss && !b.live(1).some(v => !v.boss);
    const suns = (x, y, w) => { const z = Math.min(28, (w - (WIDE ? 58 : 18)) / SUN_MAX); rr(x, y, w, 46, 14, 'rgba(10,28,34,.85)', INK, 3); if (WIDE) tx('Nắng', x + 10, y + 23, 13.5, '#ffe9a3'); const x5 = WIDE ? 50 : 9; for (let i = 0; i < SUN_MAX; i++) { const X = x + x5 + i * z; if (i < sunN) { const p = 1 + this.sunP * .3; ico(G, 'nang', X + z / 2 - z * p / 2, y + 23 - z * p / 2, z * p); } else rr(X + z * .28, y + 23 - z * .22, z * .44, z * .44, z, 'rgba(255,255,255,.14)', 'rgba(255,255,255,.35)', 1.5); } };
    const leafBtn = (x, y, w, h) => bg('lf', x, y, w, h, (WIDE ? 'Ném lá trắng: ' : 'Bắt: ') + S.la, () => { this.sel = -1; this.leaf = !this.leaf; }, { c: this.leaf ? '#8d5a12' : '#3d8b57', ic: 'la', size: 15, is: 24, dis: !can || S.la < 1 || noLa, why: !can ? '' : S.la < 1 ? 'Hết lá trắng. Mua thêm ngoài bản đồ.' : 'Trùm không bắt được' });
    const gatBtn = (x, y, w, h) => bg('gt', x, y, w, h, 'Gom nắng', () => { const r = this.input; if (!r) return; this.input = null; this.sel = -1; this.leaf = false; b.gather(); r(); }, { c: '#c98412', size: 15, sub: h > 50 ? '+1 nắng, đổi bài' : '', dis: !can });
    if (WIDE) {
      const [ix, iy, iw, ih] = g.info; panel(ix, iy, iw, ih, { r: 12 }); tx(it || ' ', ix + 12, iy + 20, 17, RED, { f: 'd', max: iw - 22 }); para(info, ix + 12, iy + 38, iw - 22, 14.5); const rx = W - 16 - iw; suns(rx, iy, iw); gatBtn(rx, iy + 54, iw, 58); leafBtn(rx, iy + 120, iw, 54);
    } else { rr(10, g.infoY - 2, W - 20, 48, 11, 'rgba(248,236,210,.96)', INK, 2.5); const s = tw_(it, 13.5) > W - 40 ? 12.5 : 13.5; let fs = 13; let ls = lines((it ? it + (info ? ': ' : '') : '') + info, W - 42, fs); if (ls.length > 2) { fs = 12; ls = lines((it ? it + (info ? ': ' : '') : '') + info, W - 38, fs); } const lh = ls.length > 2 ? 14.6 : 17.5; ls.slice(0, 3).forEach((l, i) => tx(l, 21, g.infoY + 22 - (ls.length - 1) * lh / 2 + i * lh, fs, INK, { f: i ? 'b' : 'b' })); const y = H - 56, sw = W * .43; suns(10, y, sw); const bw = (W - 20 - sw - 14) / 2; gatBtn(17 + sw, y - 1, bw, 50); leafBtn(24 + sw + bw, y - 1, bw, 50); }
    if (mine && u.hand.length) { u.hand.forEach((c, i) => { if (this.hide === i) return; const sel = this.sel === i, dr = this.dragI === i, k = EASE.back(clamp(this.deal * 1.6 - i * .2, 0, 1)); let x = x0 + i * (cw + gap), y = g.handY + (1 - k) * 200 - (sel ? (WIDE ? 12 : 5) : 0); if (dr) { x = this.dx - cw / 2; y = this.dy - ch * .75; } G.save(); if (dr) G.globalAlpha = .93; const f = () => theCard(x, y, cw, ch, c, u.el, { no: !b.can(u, c), sel: sel && !dr }); if (dr) this.late = f; else f(); G.restore(); zone('h' + i, x0 + i * (cw + gap) - gap / 2, g.handY - 10, cw + gap, ch + 14, () => this.pick(i), { drag: (e, a, d) => this.dragCard(i, e, a, d), snd: 0 }); }); }
    if (this.late) { this.late(); this.late = null; }
  }
}
// con triện đỏ
function seal(x, y, s, t) { G.save(); G.translate(x, y); G.rotate(-.12); rr(-s / 2, -s / 2, s, s, s * .1, RED, '#8e2320', 3); rr(-s * .42, -s * .42, s * .84, s * .84, s * .06, null, PAPER, 2.5); const w = t.split(' '); w.forEach((k, i) => tx(k, 0, (i - (w.length - 1) / 2) * s * .36, s * .3, PAPER, { f: 'd', al: 'center', max: s * .74 })); G.restore(); }
