// ===== Màn trận đấu: khung ngang, bốn kỹ năng ở dưới, nhật ký mở bên phải =====
let BT = null; // trận đang diễn ra
class Fight {
  // at: phiếu trận của NOI.tao, hoặc số ải và các kiểu trận khác thì tự lấy phiếu. Chữ, phép tính, thưởng: ở LOI và NOI (noi.js), ở đây chỉ còn vẽ và chạm
  constructor(at) {
    const T = at && at.b instanceof Battle ? at : NOI.tao(at); this.name = 'battle'; this.tran = T; this.at = T.at; this.tr = T.tr; this.i = T.tr.i; this.st = T.st; this.luat = T.luat; this.sc = T.sc; this.noise = T.noise; this.im = 0;
    this.foes = T.foes; this.ht = T.ht; this.b = T.b; TG.sanTran(T.b.units); this.tuiMo = false; this.qs = -1; this.bn = 0; this.hien = null; this.sel = -1; this.auto = !!S.opt.auto; this.dead = false; this.input = null; this.hov = null; this.used = 0; this.t = 0; this.actU = null; this.qv = []; this.netN = new Map();
    this.v = new Map(this.b.units.map(u => [u, { dx: u.side ? 260 : -260, dy: 0, sc: 1, rot: 0, flash: 0, hp: u.hp, ghost: u.hp, sh: u.shield, no: u.no, fx: Object.assign({}, u.fx), dk: 0, a: 1, shk: 0 }]));
    this.nk = nkMoi(); this.tin = ''; this.nh = null; this.the = null; this.dauM = 0; this.sg = 0; this.tia = null; this.lan = 0; this.htk = null; BT = this;
  }
  // chạy trận, lỡ có lỗi thì báo ra chứ không đứng im
  async run() { NOI.vao(this.tran); try { await this.chay(); } catch (e) { if (!this.dead) vuong(e); } }
  async chay() {
    TS = S.opt.spd; const b = this.b;
    await Promise.all(b.units.map((u, k) => wait(60 + (u.side ? u.i : 2 - u.i) * 90).then(() => tw(420, e => { this.v.get(u).dx = (1 - e) * (u.side ? 260 : -260); }, 'back'))));
    await this.banner(this.tran.ten, this.tran.mo, this.tran.moMs);
    if (this.dead) return; await this.baoBo(); if (this.dead) return;
    for (;;) {
      const u = b.next(); this.bao(); await this.play(b.take()); if (this.dead) return; if (!u) break;
      const mine = u.side === 0; if (mine) say(`Lượt của ${u.ten}`);
      // chờ người chơi; dùng quà thì chưa hết lượt, diễn xong lại chờ tiếp
      if (mine && !this.auto) { let k; do { k = await new Promise(r => { this.input = r; }); if (this.dead) return; if (k === 'qua') { await this.play(b.take()); if (this.dead) return; if (!b.over && this.auto) { await wait(200); if (this.dead) return; NOI.may(this.tran); break; } } } while (k === 'qua' && !b.over); }
      else { await wait(mine ? 380 : 320); if (this.dead) return; if (mine) { await this.tuAn(); if (this.dead) return; if (b.over) continue; } NOI.may(this.tran); }
      this.sel = -1; if (this.dead) return; this.bao(); await this.play(b.take()); if (this.dead) return; await wait(150);
    }
    this.ket = this.b.over; await wait(520); if (!this.dead) this.finish();
  }
  finish() { this.dead = true; NOI.xong(this.tran); }
  quit() { this.dead = true; const r = this.input; this.input = null; if (r) r(); NOI.bo(this.tran); }
  // dòng tin ngắn dưới sân: hành động gần nhất và kết quả của nó
  bao() { const s = LOI.tin(this.b); if (s) this.tin = s; }
  // ---- vị trí ----
  geo() {
    const g = {}; g.kh = clamp(H * .27, 88, 132); g.ky = H - g.kh - 8; g.ty = g.ky - 25; const top = 44, free = g.ty - top; g.uh = Math.min(free - 14, ((W / 2 - 34) / 3 - 8) * 1.27); g.uw = g.uh / 1.27; const lech = clamp((free - g.uh) / 2 - 4, 3, 46), mid = top + free / 2 + 1;
    g.pos = (s, i) => { const x = s ? W - 14 - g.uw - i * (g.uw + 8) : 14 + i * (g.uw + 8), k = s ? i : i; return [x, mid - g.uh / 2 + [-lech, lech, -lech * .2][k]]; }; g.cx = W / 2; g.cy = mid; g.top = top; return g;
  }
  pos(u) { const g = this.geo(), [x, y] = g.pos(u.side, u.cho), v = this.v.get(u); return [x + g.uw / 2 + v.dx, y + g.uh / 2 + v.dy, g]; }
  // ---- diễn hoạt ----
  // đầu trận: con nào được duyên, hội hay quê nhà giúp thì thẻ con đó nổi tấm báo riêng, rồi thu về dấu tròn ở góc phải thẻ. Chạy bằng đúng một nhịp nên không thể kẹt
  async baoBo() {
    const l = BTRO.ai(this.b); if (!l.length) { this.dauM = 1; return; } const T = 1600;
    this.the = { t: 0, ds: l.map((u, k) => ({ u, k })) }; this.tin = 'Con nào có tấm vàng là con đó được giúp riêng. Chạm vào thẻ để xem kỹ.'; sfx('duyen'); say(BTRO.loi(l));
    await tw(T, k => { if (this.the) this.the.t = k * T; }, 'lin'); this.the = null; this.tin = ''; this.dauM = 1;
  }
  async banner(a, s, d = 800) { this.ban = { a, s, k: 0 }; await tw(200, e => { if (this.ban) this.ban.k = e; }, 'back'); await wait(d); await tw(150, e => { if (this.ban) this.ban.k = 1 - e; }); this.ban = null; }
  async play(evs) {
    for (let i = 0; i < evs.length; i++) {
      const e = evs[i]; if (this.dead) return; if (TG.NGAY[e.t]) TG.kien(e); const E = u => this.v.get(u), c = LOI.kien(e, this.b);
      if (e.t === 'round' || e.t === 'turn' || e.t === 'skip' || e.t === 'card') this.htk = null;
      if (e.t === 'round') { this.dong(); this.multi = true; if (e.n > 1) await wait(180); if (c) await this.banner(c.s, c.mo, c.life); }
      else if (e.t === 'card') {
        this.cur = e; this.multi = KN[e.c].to === 'E' || KN[e.c].to === 'A'; const [x, y, g] = this.pos(e.u); this.nh = { u: e.u, k: e.c, i: e.i, e: 0 }; TG.kien(e); tw(200, k => { if (this.nh) this.nh.e = k; }, 'back');
        if (KN[e.c].ult) { shk = calm() ? 0 : 6; ring(x, y, EL[e.u.el].l, 130, 14); this.toi = 0; tw(180, k => { this.toi = .45 * k; }); await wait(e.u.side ? 620 : 420); } else await wait(e.u.side ? 430 : 200);
        if (!KN[e.c].suc) { const v = E(e.u); await tw(130, k => { v.dy = -14 * k; }); tw(220, k => { v.dy = -14 * (1 - k); }, 'bounce'); }
        const n = this.nh; wait(700).then(() => { if (this.nh === n) this.nh = null; }); if (this.toi) { const a = this.toi; wait(250).then(() => tw(200, k => { this.toi = a * (1 - k); })); }
      }
      else if (e.t === 'hit' || e.t === 'miss') await this.hitAnim(e);
      else if (e.t === 'burn') { const [x, y] = this.pos(e.v); burst(x, y, 12, { c: EC.lua, up: 90, v: 80, g: -60 }); this.noi(c, x, y); this.hpTo(e.v, e.hp); await wait(260); }
      else if (e.t === 'heal') { const [x, y] = this.pos(e.v); if (e.h > 0) { burst(x, y + 20, 10, { c: ['#9ee07a', '#e6f9c8'], up: 120, v: 50, g: -40, k: 'dot' }); E(e.v).hT = this.t; this.noi(c, x, y); this.hpTo(e.v, e.hp); } await wait(this.multi ? 80 : 220); }
      else if (e.t === 'shield') { const [x, y] = this.pos(e.v), v = E(e.v); ring(x, y, '#a9d8ea', 64, 9); if (this.t - (v.hT || -9999) < 600) this.chuNho(e.v, c.s, c.c, 17); else this.noi(c, x, y - 6); const a = v.sh; tw(260, k => { v.sh = a + (e.shield - a) * k; }); await wait(this.multi ? 80 : 200); }
      else if (e.t === 'fx') { const v = E(e.v); if (e.off) delete v.fx[e.id]; else { v.fx[e.id] = e.v.fx[e.id] || 1; this.nho(e.v, c); if (!this.multi) await wait(100); } }
      else if (e.t === 'delay') { const [x, y] = this.pos(e.v); this.qv = this.b.q.slice(); this.nho(e.v, c); burst(x, y, 10, { c: EC.gio, an: e.v.side ? -.4 : -2.7, sp: .8, v: 240, g: 0 }); await wait(110); }
      else if (e.t === 'skip') { const [x, y] = this.pos(e.u); this.noi(c, x, y); if (e.id === 'te') { burst(x, y, 14, { c: EC.dien, v: 150 }); delete E(e.u).fx.te; } await wait(600); }
      else if (e.t === 'no') { const v = E(e.u), a = v.no; tw(220, k => { v.no = a + (e.no - a) * k; }); if (e.no >= this.b.canNo(e.u) && a < this.b.canNo(e.u)) { const [x, y] = this.pos(e.u); ring(x, y, '#ffd84a', 70, 7); this.nho(e.u, LOI.duNo); } }
      else if (e.t === 'net') { const n = (this.netN.get(e.u) || 0) + 1; this.netN.set(e.u, n); const [x, y] = this.pos(e.u); this.nho(e.u, c); if (n < 3) await wait(130); ring(x, y, '#ffe58a', 40, 4); }
      else if (e.t === 'dmg') { const [x, y] = this.pos(e.v), v = E(e.v), a = v.sh, st = this.htk === VUNG[2].ic, n = st ? this.lan++ : 0; if (st) this.setQue(x, y, n); burst(x, y, 10, { c: EC[e.el || 'x'], v: 150 }); this.noi(c, x + (st ? 0 : 12), y + (st ? n % 3 * 23 - 16 : 8)); tw(140, k => { v.sh = a + (e.shield - a) * k; }); if (e.real) this.hpTo(e.v, e.hp); await wait(st ? 150 : 190); }
      else if (e.t === 'clean') { const [x, y] = this.pos(e.v), v = E(e.v); for (const k of Object.keys(v.fx)) if (FX[k] && FX[k].xau) delete v.fx[k]; burst(x, y, 10, { c: ['#fff', '#d9f7b8'], v: 90, up: 60, g: -30 }); this.nho(e.v, c); await wait(80); }
      else if (e.t === 'pha') { const [x, y] = this.pos(e.v), v = E(e.v), a = v.sh; burst(x, y, 18, { c: ['#a9d8ea', '#fff'], v: 220, k: 'card', s: 8 }); this.noi(c, x, y - 24); tw(120, k => { v.sh = a * (1 - k); }); await wait(160); }
      else if (e.t === 'keo') { const [x, y] = this.pos(e.v); this.qv = this.b.q.slice(); this.nho(e.v, c); burst(x, y, 10, { c: EC.gio, v: 160, g: 0 }); await wait(140); }
      else if (e.t === 'bau') { this.bn = e.n; this.bnT = this.t; }
      else if (e.t === 'ht') await this.htAnim(e);
      else if (e.t === 'day') { const v = E(e.v), [x, y] = this.pos(e.v); v.hp = v.ghost = 0; ring(x, y, '#ffe58a', 80, 9); burst(x, y, 20, { c: ['#ffe58a', '#fff', '#9ee07a'], up: 120, v: 90, g: -30 }); tw(320, k => { v.dk = .72 * (1 - k); v.rot = (e.v.side ? .14 : -.14) * (1 - k); v.sc = .88 + .12 * k; v.dy = 8 * (1 - k); }); this.noi(c, x, y - 10); this.hpTo(e.v, e.h); await wait(420); }
      else if (e.t === 'ko') await this.koAnim(e.v);
      else if (e.t === 'turn') { this.actU = e.u; this.qv = this.b.q.slice(); this.dong(); }
    }
    this.dong();
  }
  noi(c, x, y) { float(x, y, c.s, c.c, c.z, c); }
  nho(u, c) { this.chuNho(u, c.s, c.c, c.z, c.life); }
  // chữ nhỏ (hiệu ứng, bị động) nổi dưới con số; ra dồn dập thì xếp thành hàng, không đè nhau
  chuNho(u, s, c, z = 16, life = 950) { const v = this.v.get(u), [x, y] = this.pos(u); v.cn = this.t - (v.cnT || -9999) < 520 ? (v.cn + 1) % 3 : 0; v.cnT = this.t; float(x, y + 28 + v.cn * 17, s, c, z, { life }); }
  // quà, bảo vật, sức vùng: hiện to giữa sân rồi mới tác dụng
  async htAnim(e) {
    this.htk = e.k; this.lan = 0; const qua = !!QUA[e.k], vg = !qua && !BAU[e.k], g = this.geo(), khe = W - 28 - 6 * g.uw - 32, n = this.hien = { k: e.k, ten: e.ten, e: 0, x: g.cx, y: khe < 116 ? g.cy - 12 : g.cy, z: qua ? 70 : clamp(khe + 26, 76, 104), a: 1, hep: khe < 150 }; if (e.n != null) this.bn = e.n; this.multi = !e.v; if (!qua) { ring(n.x, n.y, '#ffe58a', 150, 14); if (!calm()) shk = 5; }
    await tw(vg ? 160 : 200, k => { n.e = k; }, 'back'); await wait(vg ? 240 : qua ? 260 : 480); if (this.dead) return; if (e.v) { const [x, y] = this.pos(e.v), x0 = n.x, y0 = n.y; await tw(240, k => { n.x = x0 + (x - x0) * k; n.y = y0 + (y - y0) * k - Math.sin(k * 3.14) * 40; n.z = 70 - 34 * k; }, 'io'); } tw(vg ? 420 : 180, k => { n.a = 1 - k; }, vg ? 'in' : 'out').then(() => { if (this.hien === n) this.hien = null; });
  }
  // một nhát sét quê: con thứ n của vùng sấm gọi, đánh xuống (x, y)
  setQue(x, y, n) { const c = this.b.units.filter(u => !u.side && u.vung && u.vung.i === 2 && this.v.get(u).hp > 0)[n]; if (c) { const [a, b, w, h] = this.oDau(c); ring(a + w / 2, b + h / 2, '#ffe58a', 34, 6); } const t = this.tia = { x, y, k: 0, l: Array.from({ length: 5 }, () => (Math.random() - .5) * 34) }; tw(230, k => { t.k = k; }, 'lin').then(() => { if (this.tia === t) this.tia = null; }); }
  // chỗ của dấu tròn trên thẻ, ngay dưới biểu tượng hệ
  oDau(u) { const g = this.geo(), [x, y] = g.pos(u.side, u.cho), v = this.v.get(u), z = Math.max(20, g.uw * .19); return [x + v.dx + g.uw * 1.003 - z / 2 - g.uw * .1, y + v.dy + g.uw * .2, z, z]; }
  dong() { this.v.forEach((v, u) => { v.fx = Object.assign({}, u.fx); v.sh = u.shield; }); }
  hpTo(u, hp) { const v = this.v.get(u), a = v.hp, g = v.ghost; tw(200, k => { v.hp = a + (hp - a) * k; }); wait(240).then(() => tw(300, k => { v.ghost = g + (hp - g) * k; })); }
  async hitAnim(e) {
    const c = LOI.kien(e, this.b), { u, v } = e, U1 = this.v.get(u), V = this.v.get(v), [ux, uy] = this.pos(u), [x, y] = this.pos(v), col = EC[e.el || 'x'], first = this.lastU !== this.cur || !this.multi; this.lastU = this.cur;
    if (first) { if (KN[this.cur.c].k === 'c') { const tx1 = this.multi ? (this.geo().cx - ux) * .6 : (x - ux) * .72, ty1 = this.multi ? 0 : (y - uy) * .72; await tw(80, k => { U1.dx = -tx1 * .08 * k; U1.dy = -ty1 * .08 * k; }); await tw(120, k => { U1.dx = tx1 * k; U1.dy = ty1 * k; }, 'in'); wait(70).then(() => tw(260, k => { U1.dx = tx1 * (1 - k); U1.dy = ty1 * (1 - k); }, 'io')); }
      else { const list = this.multi ? this.cur.v.filter(t => t.hp > 0 || t === v) : [v]; await tw(110, k => { U1.dx = (u.side ? 1 : -1) * 10 * k; }); tw(200, k => { U1.dx = (u.side ? 1 : -1) * 10 * (1 - k); }); this.shots = list.map(t => { const [a, b] = this.pos(t); return { x0: ux, y0: uy, x1: a, y1: b, k: 0, el: e.el }; }); await tw(230, k => { if (this.shots) for (const s of this.shots) s.k = k; }, 'in'); this.shots = null; } }
    if (this.dead) return;
    if (e.t === 'miss') { this.noi(c, x, y); tw(140, k => { V.dx = (v.side ? 1 : -1) * 22 * k; }).then(() => tw(200, k => { V.dx = (v.side ? 1 : -1) * 22 * (1 - k); })); TG.kien(e); await wait(300); return; }
    burst(x, y, e.big ? 26 : 13, { c: col, v: e.big ? 260 : 170, s: e.big ? 8 : 6, k: e.el === 'co' || !e.el ? 'card' : 'dot' }); ring(x, y, col[1], e.big ? 80 : 46, e.big ? 11 : 7);
    if (e.mul > 1 && !calm()) shk = Math.max(shk, 5); if (e.big && !calm()) shk = Math.max(shk, 10); TG.kien(e);
    V.flash = .9; tw(170, k => { V.flash = .9 * (1 - k); }, 'lin'); if (!calm()) tw(280, k => { V.shk = (1 - k); }, 'lin');
    const s0 = V.sh; tw(140, k => { V.sh = s0 + (e.shield - s0) * k; });
    this.noi(c, x, y - 10);
    if (e.real) this.hpTo(v, e.hp); await wait(this.multi ? 100 : e.big ? 320 : 230);
  }
  async koAnim(v) { const V = this.v.get(v), [x, y] = this.pos(v); await wait(130); if (this.dead) return; burst(x, y, 22, { c: ['#f8ecd2', EL[v.el].c, '#5a4a48'], v: 200, k: 'card', s: 9 }); V.fx = {}; await tw(320, k => { V.dk = .72 * k; V.rot = (v.side ? .14 : -.14) * k; V.sc = 1 - .12 * k; V.dy = 8 * k; }); say(`${v.ten} gục`); }
  // ---- thao tác của người chơi ----
  get mine() { return this.input && this.b.cur && this.b.cur.side === 0; }
  can1(i) { return LOI.mot(this.b.cur.kn[i]); }
  khac(u, k) { return LOI.khac(this.b, u, k); } // bản 3D (nap.js) hỏi qua đây
  pick(i) {
    const u = this.actU; if (!u) return; if (!this.mine) { moKN(u.kn[i], u.el, i, u); return; }
    const c = this.b.cur, vi = this.b.vi(c, i); if (vi) { sfx('khong'); if (this.sel === i) this.sel = -1; else { this.sel = i; toast(vi); } return; }
    if (this.sel === i) { if (!this.can1(i)) return this.commit(i, null); this.sel = -1; return; } this.sel = i; sfx('chon'); say(LOI.doc(c.kn[i], c, i));
  }
  commit(i, v) { const r = this.input; if (!r || !this.mine || this.b.vi(this.b.cur, i)) return; this.input = null; this.sel = -1; this.used++; sfx('dongy', { v: .5 }); try { NOI.danh(this.tran, i, v); } catch (e) { return vuong(e); } r(); }
  // ---- quà quê ----
  moTui() { if (!this.b.qua.some(Boolean)) return toast(LOI.tuiRong(this.tran)); this.tuiMo = !this.tuiMo; this.sel = -1; this.qs = -1; sfx(this.tuiMo ? 'mo' : 'dong'); }
  chonQua(i) { const b = this.b, k = b.qua[i]; if (!k) return; const vi = !this.mine ? 'Chờ tới lượt đội mình' : b.viAn(i); if (vi) { sfx('khong'); return toast(vi); } const d = QUA[k]; if (this.qs === i) { if (!LOI.mot(k)) return this.an(i, null); this.qs = -1; return; } this.qs = i; sfx('chon'); say(d.ten + '. ' + moHT(d)); }
  an(i, v) { const r = this.input; if (!r || !this.mine || this.b.viAn(i)) return; this.input = null; this.qs = -1; this.tuiMo = false; try { if (!NOI.an(this.tran, i, v)) { this.input = r; return; } } catch (e) { return vuong(e); } r('qua'); }
  // tự đánh có dùng quà không: bật tắt ở Hành trang
  async tuAn() { if (!NOI.tuAn(this.tran)) return; await this.play(this.b.take()); if (!this.dead) await wait(200); }
  tapUnit(u) {
    if (this.mine && this.qs >= 0) { const l = this.b.anAi(this.qs), k = this.b.qua[this.qs], p = LOI.phi(k, u); if (l.includes(u)) return p ? (sfx('khong'), toast(p)) : this.an(this.qs, LOI.mot(k) ? u : null); this.qs = -1; return; }
    if (this.mine && this.sel >= 0) { const c = this.b.cur, k = c.kn[this.sel], t = this.b.targets(c, k); if (this.b.vi(c, this.sel)) { this.sel = -1; return; } if (t.includes(u)) return this.commit(this.sel, this.can1(this.sel) ? u : null); const p = LOI.chan(k, u); if (p) { sfx('khong'); return toast(p); } this.sel = -1; return; }
    if (u.hp > 0) openUnit(this, u);
  }
  toggleAuto() { this.auto = !this.auto; this.tuiMo = false; this.qs = -1; NOI.tuDanh(this.auto); if (this.auto && this.input) { const r = this.input; this.input = null; this.sel = -1; try { NOI.may(this.tran); } catch (e) { return vuong(e); } r(); } }
  // ---- vẽ ----
  draw(dt) {
    this.t += dt; const g = this.geo(), b = this.b;
    // canh chừng: không chờ ai, không có gì chạy mà trận chưa xong thì là đứng
    if (this.dead || this.input || anims.length || modals.length || trans) this.im = 0; else if ((this.im += dt) > 6000) { this.im = -1e9; vuong(new Error('dung tran')); }
    const cur = this.actU; drawScene(G, this.sc, 0, 0, W, H); G.fillStyle = grad(G, g.ty - 50, H, ['rgba(12,47,58,0)', 'rgba(12,47,58,.86)']); G.fillRect(0, g.ty - 50, W, H);
    this.sg += ((b.round <= 2 && !b.over ? 1 : 0) - this.sg) * Math.min(1, dt / 260); if (this.toi > .02) { G.fillStyle = `rgba(10,14,22,${this.toi})`; G.fillRect(0, 0, W, H); }
    G.save(); if (shk > .2) { G.translate((Math.random() - .5) * shk, (Math.random() - .5) * shk); shk *= Math.pow(.86, dt / 16); } else shk = 0;
    const mine = this.mine, sel = this.sel >= 0 && mine ? b.cur.kn[this.sel] : null, duoc = sel && !b.vi(b.cur, this.sel), qk = mine && this.qs >= 0 ? b.qua[this.qs] : null, tg = duoc ? b.targets(cur, sel) : qk ? b.anAi(this.qs) : null;
    const order = b.units.slice().sort((p, q) => Math.abs(this.v.get(p).dx) - Math.abs(this.v.get(q).dx) || (p === cur) - (q === cur));
    if (this.sg > .02) for (const u of b.live(0)) if (u.vung && !u.vung.i) { const v = this.v.get(u), [x, y] = g.pos(0, u.cho); G.save(); G.translate(x + v.dx + g.uw / 2, y + v.dy + g.uh / 2); this.suong(g, u, this.sg, 0); G.restore(); }
    for (const u of order) {
      const v = this.v.get(u), [x0, y0] = g.pos(u.side, u.cho), isT = tg && tg.includes(u), isC = cur === u && u.hp > 0 && !b.over; let x = x0 + v.dx, y = y0 + v.dy; if (v.shk) x += Math.sin(this.t * .09) * 8 * v.shk;
      const alive = u.hp > 0, bob = alive && !calm() ? Math.sin(this.t * .0024 + u.i * 1.7 + u.side * 2) * 1.6 : 0, lift = isC ? -4 : 0; G.save(); G.translate(x + g.uw / 2, y + g.uh / 2 + bob + lift); G.rotate(v.rot); G.scale(v.sc, v.sc); const pul = .5 + .5 * Math.sin(this.t * .008), sg = u.vung && !u.vung.i && alive ? this.sg : 0;
      thuCard(-g.uw / 2, -g.uh / 2, g.uw, g.uh, u, { hp: v.hp, ghost: v.ghost, max: u.max, sh: v.sh, fx: v.fx, no: v.no, noMax: b.canNo(u), flip: !!(u.side ? FLIP_P : FLIP)[u.id], glow: isT ? (u.side ? '#ff9a50' : '#8cf08c') : isC ? GOLD : null, ga: isT ? .45 + .55 * pul : 1, dark: isT && !alive ? .3 : v.dk || (tg && !isT && !isC && alive ? .34 : 0), flash: v.flash }); if (sg > .02) this.suong(g, u, sg, 1); const dau = BTRO.dau(u); if (dau && this.dauM) this.veDau(g, dau, alive && v.dk < .3 ? 1 : .4); G.restore();
      zone('u' + u.side + u.i, x0, y0, g.uw, g.uh, () => this.tapUnit(u), { snd: 0 });
    }
    if (this.shots) for (const s of this.shots) { const x = s.x0 + (s.x1 - s.x0) * s.k, y = s.y0 + (s.y1 - s.y0) * s.k - Math.sin(s.k * 3.14) * 34, z = 40; ico(G, s.el || 'phep', x - z / 2, y - z / 2, z); if (Math.random() < .8) parts.push({ x, y, vx: 0, vy: 0, g: 0, t: 0, life: 260, s: 8, c: EC[s.el || 'x'][0], k: 'dot', r: 0, vr: 0 }); }
    if (this.tia) this.veTia(this.tia); if (this.the) this.veThe(g); if (this.nh) this.tenKN(g); G.restore();
    this.drawGiua(g, mine); this.drawTop(g); if (this.tuiMo && !b.over) this.drawTui(g, mine); else this.drawSkills(g, mine, sel);
    if (this.hien) { const n = this.hien, z = n.z * n.e; G.save(); G.globalAlpha = clamp(n.a, 0, 1); glowBox(n.x - z / 2, n.y - z / 2, z, z, '#ffe58a', .9); rr(n.x - z / 2, n.y - z / 2, z, z, z * .26, '#fff6dd', INK, 3.5); ico(G, n.k, n.x - z * .41, n.y - z * .41, z * .82); if (n.z > 60) (n.hep ? lines(n.ten, 100, 16, 'd') : [n.ten]).forEach((t, i) => tx(t, n.x, n.y + z / 2 + (n.hep ? 13 : 15) + i * 18, n.hep ? 16 : 19, '#ffe9a3', { f: 'd', al: 'center', out: INK, ow: n.hep ? 5 : 6, max: W - 40 })); G.restore(); }
    if (sel) this.drawMo(g, sel, duoc); if (sel && tg && KN[sel].suc) for (const v of tg) this.est(v, sel, g);
    if (this.ban) { const k = this.ban.k, ls = lines(this.ban.s, W - 80, 15, 'x').slice(0, 4), hh = 42 + (ls.length - 1) * 10; G.save(); G.translate(W / 2, g.cy); G.scale(1, clamp(k, 0, 1.1)); G.fillStyle = 'rgba(18,16,24,.9)'; G.fillRect(-W / 2, -hh, W, hh * 2); G.fillStyle = RED; G.fillRect(-W / 2, -hh - 4, W, 5); G.fillRect(-W / 2, hh - 1, W, 5); tx(this.ban.a, 0, -hh + 30, 28, PAPER, { f: 'd', al: 'center', max: W - 30 }); ls.forEach((l, i) => tx(l, 0, -hh + 61 + i * 20, 15, '#ffd9a0', { al: 'center', max: W - 60 })); G.restore(); }
    if (this.nk.mo) this.drawLog();
  }
  // sương quấn chân một con quê Bãi Sương trong 2 vòng đầu. Gốc toạ độ ở giữa thẻ; tr: 0 lớp sau thẻ, 1 lớp trước thẻ
  suong(g, u, a, tr) {
    const w = g.uw, h = g.uh, t = calm() ? 0 : this.t, L = tr ? [[-.12, .165, .92, .1, .72], [.3, .12, .74, .12, .74], [-.36, .13, .5, .07, .4]] : [[-.2, .47, 1.15, .2, .95], [.26, .5, 1.1, .19, .9], [0, .32, 1.6, .2, .85], [0, .1, 1.5, .16, .66]];
    L.forEach(([x0, y0, rw, rh, o], i) => { const x = x0 * w + Math.sin(t * .0011 + i * 2.1 + u.i * 1.3 + tr) * w * .07, y = y0 * h, r = rw * w / 2, k = rh * h / 2, c = G.createRadialGradient(0, 0, 0, 0, 0, r); c.addColorStop(0, `rgba(246,252,249,${o * a})`); c.addColorStop(.55, `rgba(240,249,245,${o * a * .72})`); c.addColorStop(1, 'rgba(240,249,245,0)'); G.save(); G.translate(x, y); G.scale(1, k / r); G.fillStyle = c; G.beginPath(); G.arc(0, 0, r, 0, 7); G.fill(); G.restore(); });
  }
  // dấu tròn vàng: con này đang được giúp riêng. Gốc toạ độ ở giữa thẻ
  veDau(g, ic, a) { const z = Math.max(20, g.uw * .19), x = g.uw * .403, y = -g.uh / 2 + g.uw * .2 + z / 2; G.save(); G.globalAlpha *= a; G.beginPath(); G.arc(x, y, z / 2 + 1.5, 0, 7); G.fillStyle = INK; G.fill(); G.beginPath(); G.arc(x, y, z / 2 - .5, 0, 7); G.fillStyle = GOLD; G.fill(); G.beginPath(); G.arc(x, y, z / 2 - 2.6, 0, 7); G.fillStyle = '#fff6dd'; G.fill(); ico(G, ic, x - z * .36, y - z * .36, z * .72); G.restore(); }
  // tấm báo đầu trận trên từng thẻ
  veThe(g) {
    const T = this.the, em = calm(); for (const o of T.ds) { const { u, k } = o;
      const vao = clamp((T.t - k * 90) / 230, 0, 1), ra = clamp((T.t - 1400) / 200, 0, 1); if (vao <= 0) continue; const [x0, y0] = g.pos(u.side, u.cho), w = g.uw + 7, M = o.w === w ? o.M : (o.w = w, o.M = BTRO.the(u, w - 9, g.uh + 6)), h = M.h, cx = x0 + g.uw / 2, cy = y0 + g.uh / 2 - 2, [dx, dy, z] = this.oDau(u), e = em ? 1 : EASE.back(vao), r = em ? 0 : EASE.in(ra);
      G.save(); G.globalAlpha = em ? vao * (1 - ra) : Math.min(1, vao * 2) * (1 - ra * ra); G.translate(cx + (dx + z / 2 - cx) * r, cy + (1 - e) * 46 + (dy + z / 2 - cy) * r); G.scale(1 - .86 * r, 1 - .86 * r); rr(-w / 2 + 2, -h / 2 + 4, w, h, 11, 'rgba(12,20,24,.45)'); rr(-w / 2, -h / 2, w, h, 11, '#fff6dd', INK, 3); let q = -h / 2 + 4;
      for (const R of M.l) { if (R.v) { rr(-w / 2 + 3.5, q, w - 7, R.h, 7, '#ffd15c'); } R.ls.forEach((t, i) => { const y = q + 1 + 15 * (i + .5), W1 = tw_(t, 12.5, R.v ? 'x' : 'b') + (R.ic && !i ? 18 : 0); if (R.ic && !i) ico(G, R.ic, -W1 / 2, y - 7.5, 15); tx(t, -W1 / 2 + (R.ic && !i ? 18 : 0), y, 12.5, R.v ? '#6b2a12' : INK, { f: R.v ? 'x' : 'b' }); }); q += R.h + 1; }
      rr(-w / 2, -h / 2, w, h, 11, null, GOLD, 2); G.restore();
    }
  }
  veTia(s) { const n = s.l.length, y0 = 40; G.save(); G.globalAlpha = s.k < .35 ? 1 : (1 - s.k) / .65; G.lineJoin = 'round'; G.beginPath(); G.moveTo(s.x + s.l[0], y0); for (let i = 1; i < n; i++) G.lineTo(s.x + s.l[i] * (1 - i / n), y0 + (s.y - y0) * i / n); G.lineTo(s.x, s.y); G.lineWidth = 9; G.strokeStyle = INK; G.stroke(); G.lineWidth = 5; G.strokeStyle = '#ffd84a'; G.stroke(); G.lineWidth = 2; G.strokeStyle = '#fff'; G.stroke(); G.restore(); }
  // cột giữa sân: bảo vật đang nạp và túi quà
  drawGiua(g, mine) {
    const b = this.b, z = 40, x = g.cx, co = this.ht.qua.some(Boolean); if (b.bau) { const B = BAU[b.bau.k], y = g.top + 28, p = clamp(this.bn / B.du, 0, 1), moi = this.t - (this.bnT || -9999) < 300; G.beginPath(); G.arc(x, y, z / 2 + 3, 0, 7); G.fillStyle = INK; G.fill(); G.beginPath(); G.arc(x, y, z / 2, -1.571, -1.571 + 6.283 * p); G.lineWidth = 5; G.strokeStyle = moi ? '#fff' : GOLD; G.stroke(); G.beginPath(); G.arc(x, y, z / 2 - 4, 0, 7); G.fillStyle = '#f3e2b8'; G.fill(); ico(G, b.bau.k, x - 13, y - 13, 26); tx(this.bn + '/' + B.du, x, y + z / 2 + 10, 13, '#ffe9a3', { al: 'center', out: INK, ow: 4 }); zone('bau', x - 25, y - 24, 50, 58, () => hanhSheet(this)); }
    if (co) { const n = b.qua.filter(Boolean).length, y = g.top + (g.ty - g.top > 150 ? 100 : 92), dn = isP('tui') ? 2 : 0, moi = mine && n && b.daAn !== b.luotSo; if (this.tuiMo) rr(x - 26, y - 4 + dn, 52, 50, 14, null, GOLD, 4); rr(x - 22, y + 3, 44, 42, 12, INK); rr(x - 22, y + dn, 44, 42, 12, n ? moi ? '#f3e2b8' : '#cbbd9c' : '#7d776c', INK, 3); ico(G, 'tui', x - 16, y + 4 + dn, 32); rr(x + 7, y - 7 + dn, 22, 20, 8, n ? RED : '#6d6256', INK, 2); tx(n, x + 18, y + 3.5 + dn, 13, '#fff', { al: 'center' }); zone('tui', x - 26, y - 8, 54, 58, () => this.moTui()); }
  }
  // túi quà mở ra thay cho bốn ô kỹ năng
  drawTui(g, mine) {
    const b = this.b, y = g.ky, h = g.kh, ty = g.ty, w = (W - 16 - 24) / 4; rr(8, ty, W - 16, 21, 8, 'rgba(10,28,34,.82)'); tx(LOI.nhacTui(b, this.qs, mine), 18, ty + 10.5, 13, '#dfeeee', { f: 'b', max: W - 40 });
    [0, 1, 2].forEach(i => { const k = b.qua[i], X = 8 + i * (w + 8), on = this.qs === i, Y = y - (on ? 4 : 0); if (!k) { rr(X, y, w, h, 12, 'rgba(10,28,34,.55)', 'rgba(248,236,210,.35)', 2.5); tx(this.ht.qua[i] ? 'Đã dùng' : 'Trống', X + w / 2, y + h / 2, 13.5, '#a9c3c7', { al: 'center', f: 'b' }); return; } const d = QUA[k], vi = !mine || b.viAn(i), z = Math.min(h - 16, w * .36, 76); if (on) { glowBox(X, Y, w, h, GOLD); rr(X - 3, Y - 3, w + 6, h + 6, 15, null, GOLD, 4); } rr(X + 2, Y + 4, w, h, 12, 'rgba(12,20,24,.4)'); rr(X, Y, w, h, 12, vi ? '#b9b2a2' : '#fff6dd', INK, 3); ico(G, k, X + 7, Y + (h - z) / 2, z); const A = X + z + 13, wa = w - z - 19, ls = lines(moHT(d), wa, 12.5).slice(0, 4), lh = ls.length > 3 && h < 104 ? 14.6 : 16, y0 = Y + h / 2 - (ls.length * lh + 20) / 2; tx(d.ten, A, y0 + 9, 14, RED, { max: wa }); ls.forEach((l, j) => tx(l, A, y0 + 27 + j * lh, 12.5, INK, { f: 'b', max: wa })); zone('q' + i, X - 4, y - 6, w + 8, h + 14, () => this.chonQua(i), { snd: 0 }); });
    const X = 8 + 3 * (w + 8); rr(X + 2, y + 4, w, h, 12, 'rgba(12,20,24,.4)'); rr(X, y, w, h, 12, '#2b5560', INK, 3); ico(G, 'cong', X + w / 2 - 17, y + h / 2 - 28, 34); tx('Về kỹ năng', X + w / 2, y + h / 2 + 18, 14, '#fff', { al: 'center', max: w - 12 }); zone('qd', X - 4, y - 6, w + 8, h + 14, () => { this.tuiMo = false; this.qs = -1; });
  }
  // tên kỹ năng hiện trên đầu con vừa dùng
  tenKN(g) { const n = this.nh, d = KN[n.k], [x0, y0] = g.pos(n.u.side, n.u.cho), t = d.ten, w = tw_(t, 16) + 44, x = clamp(x0 + g.uw / 2 - w / 2, 6, W - w - 6), y = Math.max(g.top, y0 - 6), z = .5 + .5 * n.e; G.save(); G.translate(x + w / 2, y + 15); G.scale(z, z); rr(-w / 2, -15, w, 31, 15, d.ult ? '#8e2320' : INK, d.ult ? GOLD : EL[n.u.el].l, 3); ico(G, n.k, -w / 2 + 6, -12, 25); tx(t, -w / 2 + 35, .5, 16, d.ult ? '#ffe9a3' : '#fff'); G.restore(); }
  // ước lượng sát thương lên từng mục tiêu
  est(v, k, g) { const { s, t, m, kill } = LOI.uoc(this.b, v, k), [x0, y0] = g.pos(v.side, v.cho); const w = Math.max(tw_(s, 14), t ? tw_(t, 12.5) : 0) + 18, h = t ? 38 : 24, x = clamp(x0 + g.uw / 2, w / 2 + 4, W - w / 2 - 4), y = Math.max(g.top + 2, y0 + g.uh * .2); rr(x - w / 2, y, w, h, 9, INK, kill ? GOLD : m > 1 ? '#ff9a6b' : '#8fa0a6', 2.5); tx(s, x, y + 12, 14, '#fff', { al: 'center' }); if (t) tx(t, x, y + 27, 12.5, kill ? '#ffe58a' : m > 1 ? '#ffb08a' : '#c9d2d6', { al: 'center' }); }
  drawTop(g) {
    const b = this.b, n = b.round || 1; G.fillStyle = 'rgba(12,30,38,.84)'; G.fillRect(0, 0, W, 40); ibtn('bq', 8, 4, 30, 'la-chay', () => NOI.hoiBo(this.tran, () => this.quit()));
    const w1 = 150; tx(this.st.ten, 48, 13, 14.5, '#fff', { max: w1 }); tx(LOI.vong(this.tran), 48, 29, 12.5, n >= HOT_ROUND ? '#ffb36b' : '#bcd3d6', { f: 'b', max: w1 }); if (this.luat) zone('lt', 44, 0, w1 + 6, 40, () => luatSheet(this));
    let x = W - 8; const nut = (id, w, t, on, fn) => { x -= w; rr(x, 5, w, 30, 9, on ? GOLD : '#2b5560', INK, 2.5); tx(t, x + w / 2, 20, 13, on ? INK : '#fff', { al: 'center', max: w - 8 }); zone(id, x - 2, 0, w + 4, 42, fn); x -= 6; };
    nut('nk', 74, 'Nhật ký', this.nk.mo, () => { this.nk.mo = !this.nk.mo; this.nk.day = 1; this.sel = -1; }); nut('ba', 68, 'Tự đánh', this.auto, () => this.toggleAuto()); nut('bs', 58, S.opt.spd > 1 ? 'Nhanh' : 'Vừa', S.opt.spd > 1, () => NOI.tocDo());
    // thứ tự đi
    const z = 28, x0 = 206, room = x - x0 - 4, all = LOI.thuTu(b, this.qv); let X = x0; all.forEach(([u, nx], i) => { const w = u === '|' ? 12 : z + 4; if (X + w > x0 + room) return; if (u === '|') { rr(X + 1, 9, 4, 22, 2, 'rgba(255,255,255,.7)'); X += w; return; } if (!nx && !i) rr(X - 2.5, 3.5, z + 5, z + 5, 10, GOLD); rr(X, 6, z, z, 8, EL[u.el].l, u.side ? '#d8573f' : '#3f8fd0', 3); G.save(); G.beginPath(); G.roundRect(X + 1.5, 7.5, z - 3, z - 3, 6); G.clip(); if (nx) G.globalAlpha = .6; drawArt(G, u.id, u.evo, X + 1, 7, z - 2); G.restore(); X += w; }); zone('td', x0 - 4, 0, Math.max(30, X - x0), 40, () => toast('Thứ tự đi: Tốc cao đi trước. Sau vạch là vòng kế tiếp.'));
  }
  drawSkills(g, mine, sel) {
    const b = this.b, u = this.actU, y = g.ky, h = g.kh, ty = g.ty; // dòng tin
    rr(8, ty, W - 16, 21, 8, 'rgba(10,28,34,.82)'); const col = '#dfeeee', t = LOI.nhac(b, { u, mine, i: this.sel, tin: this.tin, moi: this.used < 1 && !S.tut.kn, auto: this.auto }); const ls = gay(t, W - 44, 13, col); ls[0] && veGay([ls[0]], 18, ty + 1, 13, 19); if (ls.length > 1) tx('...', W - 20, ty + 10, 13, col, { al: 'right' }); zone('tin', 8, ty - 2, W - 16, 24, () => { this.nk.mo = true; this.nk.day = 1; });
    if (!u || b.over) return; const own = u.side === 0, aw = Math.min(h, 104);
    // con đang đi
    rr(8, y, aw, h, 12, own ? '#2b5560' : '#6b2f2a', INK, 3); G.save(); G.beginPath(); G.roundRect(10, y + 2, aw - 4, h - 4, 10); G.clip(); G.fillStyle = EL[u.el].l; G.fillRect(8, y, aw, h - 20); drawArt(G, u.id, u.evo, 8 + aw * .06, y + (h - 20 - aw * .86) / 2 + 2, aw * .88); G.restore(); rr(8, y, aw, h, 12, null, own ? GOLD : '#ff9a6b', 3); tx(u.ten, 8 + aw / 2, y + h - 11, 12.5, '#fff', { al: 'center', max: aw - 10 }); zone('au', 8, y, aw, h, () => openUnit(this, u), { snd: 0 });
    const x0 = 8 + aw + 8, w = (W - 8 - x0 - 24) / 4; if (!own) G.globalAlpha = .82;
    u.kn.forEach((k, i) => { const x = x0 + i * (w + 8), vi = b.vi(u, i), kh = KN_MO[i] > u.lv; theKN(x, y - (this.sel === i && mine ? 4 : 0), w, h, k, u.el, i, { sel: mine && this.sel === i, cho: vi, so: !kh && i < 3 ? u.cd[i] : 0, khoa: kh ? KN_MO[i] : 0, no: this.v.get(u).no, noMax: i === 3 ? b.canNo(u) : 0 }); if (u.fx.nghen && (i === 1 || i === 2) && !kh && !u.cd[i]) { rr(x + w - 32, y + 4, 28, 28, 8, '#7e2b33', '#fff', 2); ico(G, 'nghen', x + w - 30, y + 6, 24); } else if (own && !kh) { const m = LOI.khac(b, u, k); if (m) muiKhac(x + w - 10, y + 4 - (this.sel === i && mine ? 4 : 0), m); } zone('k' + i, x - 4, y - 6, w + 8, h + 14, () => this.pick(i), { snd: 0 }); });
    G.globalAlpha = 1;
  }
  /* Bảng đọc kỹ năng: nằm ở nửa sân không phải bấm, nên không bao giờ che con đang nhắm. Tên và nhãn ở trên, dưới là đoạn văn; dài quá thì cuộn, chạm vào bảng thì mở tờ đọc đủ.
     Bình thường chừa cột bảo vật và túi quà ở giữa; đọc không hết mới lấn qua cột đó, tới sát hàng thẻ bên kia thì thôi. Màn thấp nên tiết kiệm từng dòng: nhãn vừa thì đứng cùng hàng với tên, chật thì nói gọn */
  drawMo(g, k, duoc) {
    const u = this.b.cur, d = KN[k], i = this.sel, own = d.to === 'a' || d.to === 'A' || d.to === 's', bt = duoc && !this.can1(i), y = g.top - 2, H1 = g.ty - y - 2, s = vanKN(k, u), co = fxCo(k), bw = bt ? 118 : 0, lh = chuMin(13) * 1.42, tw1 = tw_(d.ten, 17, 'd') + 10, hn = chuMin(12) + 9;
    const L0 = nhanKN(k, u.el, KN_MO[i] > u.lv ? i : 0, u.nt), L1 = L0.map(t => t.replace(/^Dùng được \+/, '+')), vua = (w, L) => w > 0 && hangNhan(0, 0, w, L, 0) < hn;
    const xep = w => { const r = w - 24 - bw, mot = !bt && [L0, L1].find(L => vua(r - tw1, L)), L = mot || (vua(r, L0) ? L0 : L1); return { w, r, mot, L, dau: mot ? 34 : Math.max(28 + hangNhan(0, 0, r, L, 0) + 4, bt ? 51 : 0), cao: doanKN(0, 0, w - 28, s, 13, { co, lh, ve: 0 }) }; }, rong = Math.min(W - 48 - g.uw * 3, 520), giua = this.b.bau || this.ht.qua.some(Boolean);
    let M = xep(giua ? Math.min(W / 2 - 42, rong) : rong); if (M.dau + M.cao + 6 > H1) M = xep(rong); const w = M.w, x = own ? W - w - 8 : 8, vh = caoHop(H1 - M.dau - 6, M.cao, lh), h = M.dau + vh + 6, doc = () => moKN(k, u.el, i, u); if (!this.mc) this.mc = { y: 0 }; if (this.mk !== k) { this.mk = k; this.mc.y = 0; }
    panel(x, y, w, h, { r: 12 }); zone('mo', x, y, w, h, doc); tx(d.ten, x + 12, y + 16, 17, RED, { f: 'd', max: M.r }); if (M.mot) hangNhan(x + 12 + tw1, y + 7, M.r - tw1, M.L); else hangNhan(x + 12, y + 28, M.r, M.L);
    hopChu('modoc', this.mc, x + 12, y + M.dau, w - 28, vh, M.cao, () => doanKN(x + 12, y + M.dau, w - 28, s, 13, { co, lh }), doc, { lh }); if (bt) btn('dung', x + w - bw + 2, y + 6, bw - 10, 41, 'Dùng ngay', () => this.commit(i, null), { size: 15.5, c: d.suc ? RED : '#3d8b57' });
  }
  drawLog() { veNhatKy(this.nk, this.b); }
}
// ---- nhật ký ---- tấm trượt ra từ bên phải, màn nào cũng gọi được: K là trạng thái của tấm (nkMoi()), b là trận. K.mo: đang mở; K.day = 1: kéo xuống dòng mới nhất
const nkMoi = () => ({ mo: false, y: 0, day: 1, ct: S.opt.ct !== 0, at: 0, sc: { y: 0 } });
function veNhatKy(K, b) {
  const L = b.log, w = K.rong = Math.min(620, W * .66), x = W - w, h = H; G.fillStyle = 'rgba(8,20,26,.35)'; G.fillRect(0, 0, x, h); zone('nkx0', 0, 42, x, h, () => { K.mo = false; }, { snd: 0 }); rr(x, -6, w + 20, h + 12, 0, 'rgba(16,30,38,.97)', INK, 3); zone('nkb', x, 0, w, h, null);
  tx('Nhật ký trận', x + 14, 21, 18, '#ffe9a3', { f: 'd' }); tbtn('nkct', x + w - 176, 5, 118, K.ct ? 'Ẩn cách tính' : 'Hiện cách tính', K.ct, () => { K.ct = !K.ct; S.opt.ct = K.ct ? 1 : 0; commit(); }); ibtn('nkx', x + w - 44, 5, 30, 'x', () => { K.mo = false; }, '#7b6a5c');
  // đo chiều cao từng dòng một lần, chỉ vẽ dòng đang thấy
  const kw = Math.round(w) + (K.ct ? 'c' : '') + Math.round(RS() * 100); if (K.kw !== kw) { K.kw = kw; K.at = 0; K.hs = []; K.tot = 0; }
  for (; K.at < L.length; K.at++) { const e = L[K.at], v = {}; if (e.t === 'vong') v.h = 30; else { const dau = e.t === 'kn' || e.t === 'luot' || e.t === 'ht', z = dau ? 13.8 : 13; v.z = z; v.x = e.c ? 24 : 0; v.dau = dau; v.ls = gay(e.s, w - 40 - v.x, z, e.t === 'ht' ? '#ffd970' : dau ? '#fff' : e.t === 'net' ? '#ffe58a' : e.t === 'hoi' ? '#b7f08c' : e.t === 'khien' ? '#bfe9f7' : e.t === 'ko' ? '#ff8f7a' : e.t === 'no' ? '#f3b27c' : '#d5e2e3', dau ? 'x' : 'b'); v.ct = e.ct && K.ct ? gay(e.ct, w - 56 - v.x, 12.3, '#9db7bb') : null; v.h = v.ls.length * 18 + (v.ct ? v.ct.length * 16 + 1 : 0) + (dau ? 6 : 1); } v.y = K.tot; K.tot += v.h; K.hs.push(v); }
  const sc = K.sc, vh = h - 46, day = sc.y >= (sc.max || 0) - 6 || K.day; scrollBox(sc, x + 12, 42, w - 26, vh, K.tot + 8, () => { if (day && !(P && P.sc === sc)) sc.y = sc.max; K.day = 0; for (let i = 0; i < K.hs.length; i++) { const v = K.hs[i], e = L[i], y = 42 + v.y; if (v.y + v.h < sc.y - 4 || v.y > sc.y + vh + 4) continue; if (e.t === 'vong') { rr(x + 12, y + 5, w - 34, 22, 7, '#2b5560'); tx(e.s, x + 24, y + 16, 14, '#ffe9a3'); continue; } if (v.dau) { rr(x + 12, y + 3, 4, v.h - 4, 2, e.t === 'ht' ? GOLD : e.u && e.u.side ? '#d8573f' : '#3f8fd0'); } const n = veGay(v.ls, x + 22 + v.x, y + (v.dau ? 4 : 0), v.z, 18, v.dau ? 'x' : 'b'); if (v.ct) veGay(v.ct, x + 34 + v.x, y + n + (e.t === 'kn' ? 4 : 0), 12.3, 16); } });
  if (!L.length) tx('Chưa có gì', x + 20, 70, 14, '#d5e2e3'); if (sc.max > 0 && sc.y < sc.max - 60) btn('nkd', x + w / 2 - 70, h - 46, 140, 36, 'Xuống mới nhất', () => { K.day = 1; }, { size: 13.5, c: '#2b6a78' });
}
// ---- con nào được giúp riêng (duyên, hội, sức quê) ---- gom vào một tên cho khỏi trùng với màn khác
const BTRO = {
  ai: b => b.units.filter(u => BTRO.dau(u)), // các con đang được giúp
  loi: l => l.map(u => u.ten + ' được ' + lc(moCua(u.bo))).join('. '), // câu đọc cho người khiếm thị
  // biểu tượng của dấu tròn: có duyên thì hiện duyên, không thì hội, không nữa thì sức quê
  dau: u => u.side || !u.bo ? null : u.bo.ds.some(d => d.l === 'duyen') ? 'duyen' : u.bo.ds.length ? 'hoi3' : u.vung ? VUNG[u.vung.i].ic : null,
  // chữ ngắn cho tấm báo trên thẻ
  n: { mau: v => 'Máu +' + v + '%', thu: v => 'Giáp, Kháng +' + v + '%', toc: v => 'Tốc +' + v + '%', cong: v => 'Công, Phép +' + v + '%', chi: v => 'Chí mạng +' + v + '%', khien: v => 'Khiên ' + v + '% máu', nang: v => 'Sẵn ' + v + ' nộ', hoi: v => 'Hồi ' + v + '%/vòng', giam: v => 'Nhẹ đòn ' + v + '%' },
  q: [v => 'Nhẹ đòn ' + v + '%', v => 'Hồi ' + v + '% máu', v => 'Gọi sét ' + v + '%'],
  // các dòng của tấm báo: tên trên nền vàng rồi tới số, duyên nào cũng có tên; không có duyên thì lấy hội hoặc quê làm tên. Còn lại chỉ ghi số cạnh biểu tượng. Quá năm dòng hay chật thì gộp phần cuối
  the(u, w, cao) {
    const l = [], dg = (t, o) => { const ls = lines(t, w - (o.ic ? 18 : 0), 12.5, o.v ? 'x' : 'b'); return Object.assign({ ls, h: ls.length * 15 + 2 }, o); };
    const co = u.bo.ds.some(d => d.l === 'duyen'), m = u.bo.ds.map((d, i) => { const so1 = this.n[d.n](so(d.v)); return d.l === 'duyen' ? [dg(d.ten, { v: 1 }), dg(so1, {})] : co || i ? [dg(so1, { ic: 'hoi3' })] : [dg(d.ten.replace('Hội ', ''), { v: 1, ic: 'hoi3' }), dg(so1, {})]; });
    if (u.vung) { const V = VUNG[u.vung.i], t = this.q[u.vung.i](u.vung.v); m.push(m.length ? [dg(t, { ic: V.ic })] : [dg(V.ten, { v: 1, ic: V.ic }), dg(t, {})]); }
    let h = 7, bo = 0; m.forEach((k, i) => { const c = k.reduce((a, r) => a + r.h + 1, 0), con = i < m.length - 1; if (bo || i && (l.length + k.length + (con ? 1 : 0) > 5 || h + c + (con ? 18 : 0) > cao)) { bo++; return; } l.push(...k); h += c; }); if (bo) { const r = dg('và ' + bo + ' nguồn nữa', {}); l.push(r); h += r.h + 1; } return { l, h };
  },
  // từng nguồn của một con: [biểu tượng, tên, chữ]
  nguon(b, u) {
    const nha = d => { const k = DUYEN[d.k].c.find(c => c !== u.id); return b.units.some(x => !x.side && x.id === k) ? 'đang cùng trận' : 'đang ở nhà'; }, V = u.vung;
    const l = u.bo.ds.map(d => d.l === 'duyen' ? ['duyen', 'Duyên ' + d.ten + ' bậc ' + d.b, 'Với ' + d.ai + ' (' + nha(d) + '): ' + lc(d.mo) + '.'] : ['hoi3', d.ten + ' mức ' + d.b, 'Đã ' + d.ai + ' trong hội: ' + lc(d.mo) + '.']);
    if (V) l.push([VUNG[V.i].ic, VUNG[V.i].ten + ' mức ' + V.m, 'Sức vùng ' + AREAS[V.i].ten + ': ' + lc(VUNG[V.i].ngan(V.v)) + (V.i || b.round < 3 ? '.' : '. Giờ đã qua.')]); return l;
  },
  // thanh cuộn thấy được trên nền giấy sáng
  thanh(sc) { if (!(sc.max > 0)) return; const k = sc.vh * sc.vh / (sc.vh + sc.max); rr(sc.x0 + sc.vw + 1, sc.y0 + (sc.vh - k) * sc.y / sc.max, 4, k, 2, 'rgba(90,60,40,.5)'); },
  ve(l, x, y, w) { let q = y; for (const [ic, a, t] of l) { ico(G, ic, x, q + 3, 26); tx(a, x + 33, q + 9, 13.5, '#7a4a08', { max: w - 34 }); q += 18; q += para(t, x + 33, q, w - 34, 12.8, '#3f3033') + 7; } return q - y; },
};
// mũi tên ở góc ô kỹ năng: lên xanh là khắc hệ, xuống xám là bị kháng
function muiKhac(x, y, m) { G.save(); G.translate(x, y); if (m < 0) G.scale(1, -1); G.beginPath(); G.moveTo(0, -10); G.lineTo(9, 0); G.lineTo(4, 0); G.lineTo(4, 9); G.lineTo(-4, 9); G.lineTo(-4, 0); G.lineTo(-9, 0); G.closePath(); G.lineJoin = 'round'; G.lineWidth = 5; G.strokeStyle = INK; G.stroke(); G.fillStyle = m > 0 ? '#7fd05a' : '#b9c2c6'; G.fill(); G.restore(); }
function luatSheet(f) { const l = f.luat, s = l.mo + '.' + (f.tr.tran < LV_CAP ? ' Đội tối đa cấp ' + f.tr.tran + ', đồ tính tới +' + DEM[f.at.dem].dlv + '.' : ''); openModal(sheet(440, 150, l.ten, (x, y, w) => { ico(G, l.ic || l.el || (l.nang ? 'no' : 'tim'), x + 20, y + 56, 54); para(s, x + 90, y + 60, w - 110, 15); })); }
// tờ thông tin một con trong trận
function openUnit(f, u, the = 0) {
  const sp = SPECIES[u.id], nt = netOf(u.id, u.evo), b = f.b, sc = { y: 0 }, s2 = { y: 0 }, cua = !u.side, s3 = { y: 0 }; openModal(sheet(Math.min(840, W - 24), Math.min(H - 16, 396), '', (x, y, w, h) => {
    nutHoSo(x + w - 52, y + 10, () => hoSo(u.id, u.evo));
    const w1 = Math.min(300, w * .42), X2 = x + w1 + 18, W2 = w - w1 - 34; let q = y + 50; tx(u.ten + (u.side ? ' (địch)' : ''), x + 18, y + 26, 21, RED, { f: 'd', max: w1 - 8 }); chip(x + 16, q, EL[sp.el].ten, EL[sp.el].d, { ic: sp.el }); tx('Cấp ' + u.lv + (u.luot > 1 ? ', đi 2 lượt mỗi vòng' : u.boss ? ', trùm' : ''), x + 110, q + 12, 14, INK, { max: w1 - 100 }); q += 32;
    const st = [['tim', Math.ceil(u.hp) + '/' + u.max], ['no', Math.round(u.no) + '/' + b.canNo(u)], ['cong', u.atk], ['phep', u.mag], ['giap', u.def + (u.fx.nut ? ' −30%' : '')], ['khang', u.res + (u.fx.nut ? ' −30%' : '')], ['toc', Math.round(b.speed(u))], ['sao', so(b.critOf(u, {})) + '% chí mạng']], cw = (w1 - 8) / 2; st.forEach(([k, t], i) => { const X = x + 16 + (i % 2) * cw, Y = q + (i / 2 | 0) * 25; ico(G, k, X, Y, 21); tx(t, X + 26, Y + 11, 14, INK, { max: cw - 30 }); }); q += 106; if (u.shield) { ico(G, 'khien', x + 16, q, 20); tx('Khiên ' + u.shield, x + 42, q + 10, 14); q += 24; }
    const fx = Object.keys(u.fx); scrollBox(sc, x + 14, q, w1 - 6, y + h - q - 10, sc.full || 60, () => { const q0 = q; let r = q; if (u.side && u.bo && Object.values(u.bo.them).some(Boolean)) { ico(G, 'duyen', x + 14, r, 19); r += Math.max(22, para('Soi bộ sưu tập đội mình nên được cộng, số trên đã tính: ' + moThem(u.bo.them) + '.', x + 38, r, w1 - 34, 13, '#7a4a08')) + 5; } if (!fx.length) { tx('Không dính hiệu ứng nào', x + 16, r + 10, 13, '#6d5a55', { f: 'b' }); r += 20; } for (const k of fx) { ico(G, FXI[k], x + 14, r, 19); r += Math.max(22, para(FX[k].ten + (u.fx[k] < 9 ? ' ' + u.fx[k] + ' lượt: ' : ': ') + lc(FX[k].mo) + '.', x + 38, r, w1 - 34, 13, FX[k].xau ? '#8e2320' : '#2d6b4f') + 3); } sc.full = r - q0; });
    let r = y + 47; ico(G, 'net', X2 - 2, y + 15, 22); tx('Bị động: ' + nt.ten, X2 + 24, y + 26, 14.5, RED, { max: W2 - 186 }); /* bị động: tên đứng cùng hàng với tên con thú; đoạn văn được phần còn lại sau khi chừa đủ chỗ cho bốn ô kỹ năng */ r += hopNet('ubd', s3, X2, r, W2 - 6, y + h - 12 - r - 6 - (cua ? 35 : 20) - 8 - theCao(u.kn, (W2 - 8) / 2) * 2, u.id, u.evo) + 6; if (cua) { const l = BTRO.nguon(b, u), tw1 = (W2 - 8) / 2; ['Bốn kỹ năng', l.length ? 'Được giúp riêng (' + l.length + ')' : 'Được giúp riêng'].forEach((t, i) => { const X = X2 + i * (tw1 + 8), on = the === i; rr(X, r, tw1, 27, 9, on ? GOLD : '#e9d9b6', INK, 2.2); if (i) ico(G, 'duyen', X + 7, r + 4, 19); tx(t, X + tw1 / 2 + (i ? 11 : 0), r + 13.5, 13, on ? INK : '#5d4a48', { al: 'center', max: tw1 - (i ? 40 : 14) }); zone('ut' + i, X - 2, r - 4, tw1 + 4, 35, () => { the = i; }); }); r += 35;
      if (the) { const vh = y + h - 12 - r; scrollBox(s2, X2, r, W2, vh, s2.full || vh, () => { let q = r + 1; if (l.length) { q += para('Chỉ riêng con này, số bên trái đã tính sẵn.' + (f.ht.hs !== 1 ? ' Ban đêm duyên và hội còn một nửa.' : ''), X2, q, W2 - 8, 12.8, '#6d5a55') + 5; q += BTRO.ve(l, X2, q, W2 - 8); } else q += para('Chưa có duyên, hội hay sức vùng nào giúp con này. Có đủ hai con của một duyên là cả hai được cộng, con kia ngồi nhà cũng tính.', X2, q, W2 - 8, 13, '#4b3a3c'); s2.full = q - r + 2; }); BTRO.thanh(s2); return; } }
    else { tx('Bốn kỹ năng, chạm để đọc', X2, r + 8, 13, '#5d4a48', { f: 'b' }); r += 20; } const kh = clamp((y + h - 12 - r - 8) / 2, 56, 92), kw = (W2 - 8) / 2;
    u.kn.forEach((k, i) => { const X = X2 + (i % 2) * (kw + 8), Y = r + (i / 2 | 0) * (kh + 8), mo = KN_MO[i] > u.lv; theKN(X, Y, kw, kh, k, u.el, i, { cho: b.vi(u, i), so: !mo && i < 3 ? u.cd[i] : 0, khoa: mo ? KN_MO[i] : 0, no: u.no, noMax: i === 3 ? b.canNo(u) : 0 }); zone('uk' + i, X, Y, kw, kh, () => moKN(k, u.el, i, u)); });
  }));
}
// nút nhỏ mở hồ sơ, mép phải ở xr
function nutHoSo(xr, y, fn) { const t = 'Hồ sơ', z = 13.5, w = tw_(t, z) + 38, d = isP('hso') ? 2 : 0; rr(xr - w, y + 3, w, 30, 10, shade('#2b6a78', -.4), INK, 2.5); rr(xr - w, y + d, w, 30, 10, '#2b6a78', INK, 2.5); ico(G, 'sao', xr - w + 7, y + 5 + d, 20); tx(t, xr - w + 30, y + 15 + d, z, '#fff'); zone('hso', xr - w - 4, y - 6, w + 8, 44, fn); }
/* Hồ sơ của một loài, chỉ để đọc: một tờ đặt chồng lên tờ đang mở, không đổi màn, không ghi gì. Đóng lại là về đúng tờ trước, trận ở dưới vẫn nguyên.
   Trang riêng của con đó (Detail) thì không mở được giữa trận: nó thay cả màn và có nút đổi đội, cho ăn, tiến hoá */
function hoSo(id, evo = 0) {
  const sp = SPECIES[id], E = EL[sp.el], o = S.own[id], sc = { y: 0 }, s1 = { y: 0 }; openModal(sheet(Math.min(740, W - 24), () => Math.min(H - 16, Math.max(350, 62 + (sc.full || 340))), 'Hồ sơ: ' + tenThu(id, evo), (x, y, w, h) => {
    const L = clamp(w * .27, 170, 206), X = x + L + 34, W2 = w - L - 52, y0 = y + 48, vh = h - 60, a = Math.min(L - 40, h * .33); thuCard(x + 18 + (L - a) / 2, y0 + 5, a, a, { id, evo }, { bare: 1 });
    { let q = y0 + a + 14; const qh = y + h - 12 - q; scrollBox(s1, x + 16, q, L + 4, qh, s1.full || qh, () => { const q0 = q, z = 13; const w1 = chip(x + 18, q, E.ten, E.d, { ic: sp.el, size: 12.5 }); chip(x + 24 + w1, q, DIEM_ST + ' điểm', '#5b6a6d', { size: 12.5 }); q += 31; q += para('“' + (evo === 2 ? sp.ta2 : sp.ta) + '”', x + 18, q, L, z, '#4b3a3c') + 5; q += para('Quê ' + AREAS[QUE[id]].ten + '. ' + (o ? 'Đã về đội, cấp ' + o.lv + '.' : where(id) + '.'), x + 18, q, L, z, o ? '#2d6b4f' : '#7a4a08'); s1.full = q - q0 + 2; }); BTRO.thanh(s1); }
    scrollBox(sc, X, y0, W2, vh, sc.full || vh, () => {
      // mỗi nhánh một khối ngang hết khung, nhánh nó đang theo nằm trên: dòng chữ đủ dài thì đoạn văn mới dễ đọc
      let q = y0; const N = sp.mot ? [0] : evo === 2 ? [2, 1] : [1, 2], kw = Math.min(236, W2 * .47), kh = 68; for (const n of N) {
        const nt = netOf(id, n), nk = netK(id, n), on = n === evo, ult = ultOf(id, n), s0 = statsOf(id, o ? o.lv : EVO_LV, n, []), w = W2 - 24, vn = vanNet(nk), cn = fxCo(nk), hv = doanKN(0, 0, w, vn, 13, { co: cn, ve: 0 }), ch = 8 + kh + 8 + 19 + hv + 8, X1 = X + 62, w1 = W2 - kw - 80; rr(X + 1, q + 1, W2 - 2, ch, 12, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 4 : 2); mat(id, n, X + 11, q + 12, 42, { lw: 2 });
        const l = [[sp.mot ? 'Không tiến hoá' : on ? 'Nhánh nó đang theo' : 'Nhánh ' + n, chuMin(12.5), '#5d4a48', 'b'], [tenThu(id, n), 15.5, RED, 'x'], ...sp.mot ? [] : lines(sp.vai[n - 1], w1, chuMin(12.8), 'x').slice(0, 2).map(t => [t, chuMin(12.8), '#2d6b4f', 'x'])], lh = l.length > 3 ? 17 : 20; l.forEach(([t, z, c, f], i) => tx(t, X1, q + 9 + kh / 2 + (i - (l.length - 1) / 2) * lh, z, c, { f, max: w1 }));
        let r = q + kh + 16; ico(G, 'net', X + 10, r, 18); tx('Bị động: ' + nt.ten, X + 32, r + 9, 14, RED, { max: w - 20 }); r += 19; doanKN(X + 12, r, w, vn, 13, { co: cn, col: '#4b3a3c' }); const A = X + W2 - kw - 9, B = q + 9; theKN(A, B, kw, kh, ult, sp.el, 3, {}); zone('hsk' + n, A, B, kw, kh, () => moKN(ult, sp.el, 3, { atk: s0.atk, mag: s0.mag, nt: nk })); q += ch + 9;
      }
      const D = duyenCua(id); for (const k of D) { const Q = DUYEN[k], kia = Q.c.find(c => c !== id), b = bacDuyen(S, k), t = 'Duyên ' + Q.ten + ' với ' + tenThu(kia, S.own[kia] ? S.own[kia].evo : 0) + (b ? ', đang bậc ' + b : ''), m = 'Bậc 1: ' + lc(HK[Q.k](so(Q.h[0]))) + '. Bậc ' + Q.h.length + ': ' + lc(HK[Q.k](so(Q.h[Q.h.length - 1]))) + '. Chỉ hai con này được.'; mat(kia, S.own[kia] ? S.own[kia].evo : 0, X + 2, q + 1, 36, { lw: 2, toi: !S.own[kia] }); tx(t, X + 47, q + 8, 13.5, RED, { max: W2 - 50 }); q += 17; q = Math.max(q + 22, q + para(m, X + 47, q, W2 - 50, 13, '#4b3a3c')) + 7; } if (!D.length) { tx('Con này chưa có duyên với ai', X + 2, q + 8, 13, '#5d4a48', { f: 'b' }); q += 22; } sc.full = q - y0;
    }); BTRO.thanh(sc);
  }));
}
// con triện đỏ
function seal(x, y, s, t) { G.save(); G.translate(x, y); G.rotate(-.12); rr(-s / 2, -s / 2, s, s, s * .1, RED, '#8e2320', 3); rr(-s * .42, -s * .42, s * .84, s * .84, s * .06, null, PAPER, 2.5); const w = t.split(' '); w.forEach((k, i) => tx(k, 0, (i - (w.length - 1) / 2) * s * .36, s * .3, PAPER, { f: 'd', al: 'center', max: s * .74 })); G.restore(); }

// tờ hành trang trong trận: bên trái là bảo vật và quà, giúp cả đội; bên phải là từng con đang được gì riêng
function hanhSheet(f) {
  const b = f.b, sc = { y: 0 }, L = b.units.filter(u => !u.side); openModal(sheet(740, 400, 'Đang giúp đội mình', (x, y, w, h) => { scrollBox(sc, x + 12, y + 46, w - 24, h - 58, sc.full || 200, () => {
    const w1 = Math.round((w - 40) * .36), X2 = x + 14 + w1 + 14, W2 = x + w - 18 - X2, dau = (t, X, w0) => { rr(X, y + 47, w0, 24, 8, '#ffd15c', INK, 2); tx(t, X + w0 / 2, y + 59.5, 13.5, '#6b2a12', { al: 'center', max: w0 - 12 }); }; dau('Giúp cả đội', x + 14, w1); dau('Giúp riêng từng con, chạm để xem kỹ', X2, W2);
    let q = y + 79; const o = (ic, a, t) => { ico(G, ic, x + 14, q, 28); tx(a, x + 48, q + 9, 13.5, RED, { max: w1 - 36 }); q += 18; q += para(t, x + 48, q, w1 - 36, 12.6, '#4b3a3c') + 8; };
    if (b.bau) { const B = BAU[b.bau.k]; o(b.bau.k, B.ten + ' ' + b.bau.n + '/' + B.du, B.cach + '. Đủ ' + B.du + ' ' + B.dv + ': ' + lc(moHT(B)) + '.'); }
    const qu = b.qua.filter(Boolean); for (const k of new Set(qu)) o(k, QUA[k].ten + (qu.filter(c => c === k).length > 1 ? ' x' + qu.filter(c => c === k).length : ''), moHT(QUA[k]) + '.'); if (!qu.length) o('tui', 'Túi quà', b.qua.length && f.ht.qua.some(Boolean) ? 'Dùng hết rồi.' : 'Trận này không mang quà.');
    let r = y + 79; for (const u of L) { const l = BTRO.nguon(b, u), z = 38, r0 = r; mat(u.id, u.evo, X2, r, z, { toi: u.hp <= 0 }); tx(u.ten + (u.hp > 0 ? '' : ' (đã gục)'), X2 + z + 9, r + 9, 14.5, RED, { max: W2 - z - 12 }); let k = r + 19; k += para('Tổng: ' + moCua(u.bo) + '.', X2 + z + 9, k, W2 - z - 12, 13, INK) + 2; k += para(l.length ? 'Từ ' + [...u.bo.ds.map(d => d.l === 'duyen' ? 'duyên ' + d.ten : lc(d.ten)), u.vung && 'quê ' + AREAS[u.vung.i].ten].filter(Boolean).join(', ') + '.' : 'Chưa có duyên, hội hay sức vùng nào.', X2 + z + 9, k, W2 - z - 12, 12.6, '#6d5a55'); r = Math.max(k, r + z) + 11; zone('hc' + u.i, X2, r0 - 4, W2, r - r0 - 3, () => openUnit(f, u, 1)); }
    if (f.ht.hs !== 1) r += para('Ban đêm duyên và hội còn một nửa, số trên đã tính rồi.', X2, r - 3, W2, 12.6, '#6d5a55'); sc.full = Math.max(q, r) - y - 44;
  }); BTRO.thanh(sc); }));
}
