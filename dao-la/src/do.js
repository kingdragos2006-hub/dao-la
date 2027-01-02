// ===== Kho đồ và lò rèn =====
// ---- hình riêng của phần đồ ---- bac: sao bậc, nhuộm theo màu bậc nên luôn vẽ bằng saoBac()
// bậc của món đồ: q sao sáng, đủ = 1 thì vẽ mờ cả những sao còn thiếu. Trả về bề ngang
const saoBac = (q, x, y, z, du) => { const n = du ? QUAL_MAX : q; for (let i = 0; i < n; i++) { G.save(); if (i >= q) G.globalAlpha *= .3; ico(G, 'i_bac', x + i * z * .98, y - z / 2, z, i < q ? QUAL[q].c : '#b9aa88'); G.restore(); } goi(x - 4, y - z / 2 - 6, n * z + 8, z + 12, 'Bậc ' + QUAL[q].ten, 'Bậc ' + q + ' trên ' + QUAL_MAX, 'sao'); return n * z * .98; };
// gắn tên cho nút vừa vẽ, giữ tay là đọc được
const datTen = (ten, cau, ic) => { const z = zones[zones.length - 1]; if (z) Object.assign(z, { ten, cau, ic }); };
// cả một bộ: vòng, áo, guốc vẽ riêng đúng chất liệu từng bộ
const veBo = (b, x, y, z) => { const k = z * .58; ico(G, doIco('vong', b), x + z * .21, y - z * .03, k, SETS[b].c); ico(G, doIco('ao', b), x - z * .04, y + z * .44, k, SETS[b].c); ico(G, doIco('guoc', b), x + z * .48, y + z * .42, k, SETS[b].c); };
// mũi tên nhỏ chỉ sang phải: từ cái này ra cái kia
const muiSang = (x, y, c = '#8a7460', k = 1) => { G.save(); G.translate(x, y); G.scale(k, k); G.beginPath(); G.moveTo(-9, 0); G.lineTo(7, 0); G.moveTo(1, -6); G.lineTo(8, 0); G.lineTo(1, 6); G.lineCap = G.lineJoin = 'round'; G.lineWidth = 3.6; G.strokeStyle = c; G.stroke(); G.restore(); };
// ô vuông của một món: viền nhiều lớp, shiny, chuyển động và chi tiết tràn viền tăng dần theo bậc 1..5
function oDo(g, x, y, z, on, o = {}) {
  const s = SETS[g.bo], qC = QUAL[g.q].c;
  veKhungVat(x, y, z, z, g.q, qC, { c2: s.c, bo: g.bo, on, gon: !o.noi, noi: !!o.noi, ren: g.lv || 0, seed: (g.id || 1) * .73, r: o.r || 12 }, (dy, sc) => {
    const icZ = z * .68, icY = y + z * (o.sao === 0 ? .16 : .1) + icZ / 2 + dy;
    G.save(); G.translate(x + z / 2, icY); G.scale(sc, sc); ico(G, doIco(g.o, g.bo), -icZ / 2, -icZ / 2, icZ, s.c); G.restore();
  });
  // dải màu chất liệu bộ mảnh ở mép trên trong ô để nhận diện bộ ngay trên lưới
  if (o.sao !== 0 && z >= 48) {
    rr(x + z * .26, y + 3, z * .48, 3.5, 2, s.c);
  }
  const c = clamp(z * .16, 10, 14);
  if (o.sao !== 0) for (let k = 0; k < g.q; k++) ico(G, 'i_bac', x + 4 + k * c * .9, y + z - c - 4, c, qC);
  if (g.lv) {
    const tLv = '+' + g.lv;
    if (z >= 48) {
      const szL = Math.min(12.5, z * .19), lwL = tw_(tLv, szL, 'x') + 8, lhL = szL + 5;
      rr(x + z - lwL - 2, y + 2, lwL, lhL, 6, RED, '#fff', 1.4);
      tx(tLv, x + z - lwL / 2 - 2, y + 2 + lhL / 2, szL, '#fff', { al: 'center' });
    } else {
      tx(tLv, x + z - 5, y + 11, 12.5, RED, { al: 'right', out: '#fff', ow: 3 });
    }
  }
  const w = o.mat !== 0 && wornBy(S, g.id);
  if (w) mat(w, S.own[w].evo, x + z - 26, y + z - 26, 23, { lw: 2 });
  else if (o.sao !== 0 && z >= 56) {
    // huy hiệu bộ nhỏ gọn ở góc dưới phải khi chưa ai mặc
    const ez = 18;
    rr(x + z - ez - 3, y + z - ez - 3, ez, ez, 6, '#fff6dd', s.c, 1.8);
    veBo(g.bo, x + z - ez - 1, y + z - ez - 1, ez - 4);
  }
}
// biểu tượng bộ đồ động (dùng veBoDong nếu có, tự lùi về veBo căn giữa nếu chưa nạp)
function veBoIcon(bo, cx, cy, z, opt = {}) {
  if (typeof veBoDong === 'function') {
    veBoDong(bo, cx, cy, z, opt);
  } else {
    const r = z * .5;
    G.save();
    rr(cx - r, cy - r, z, z, z * .26, opt.on ? '#fff6dd' : 'rgba(236,220,184,.72)', opt.on ? SETS[bo].c : '#9e8b70', opt.on ? 2.6 : 1.8);
    const iz = z * .76;
    veBo(bo, cx - iz / 2, cy - iz / 2, iz);
    G.restore();
  }
}
// thẻ Nội tại bộ: biểu tượng động lớn bên trái + tên bộ, mốc kích hoạt và toàn bộ mô tả tiếng Việt 2 món / 3 món bên phải
function veNoiTaiBo(bo, x, y, w, opt = {}) {
  const s = SETS[bo];
  const icZ = opt.icZ || 52;
  const dem = opt.dem == null ? 0 : opt.dem;
  const on2 = opt.forceOn ? true : dem >= 2;
  const on3 = opt.forceOn ? (opt.cap != null ? opt.cap >= 3 : true) : dem >= 3;
  const cap = opt.cap != null ? opt.cap : (dem >= 3 ? 3 : dem >= 2 ? 2 : 0);
  const zH = chuMin(opt.zH || 13.5);
  const zT = chuMin(opt.zT || 12.2);
  const lh = zT * 1.34;
  const padX = 10, padY = 9, gapX = 11;
  const txX = x + padX + icZ + gapX;
  const txW = Math.max(80, w - (padX + icZ + gapX + padX));
  const t2 = '2 món: ' + s.h2;
  const t3 = '3 món: ' + s.h3;
  const show3 = opt.chi2 ? false : true;
  const l2 = lines(t2, txW, zT, on2 && !opt.forceOn ? 'x' : 'b');
  const l3 = show3 ? lines(t3, txW, zT, on3 && !opt.forceOn ? 'x' : 'b') : [];
  const headH = zH + 8;
  const footH = opt.foot ? chuMin(12) + 8 : 0;
  const textH = headH + l2.length * lh + (l3.length ? 5 + l3.length * lh : 0) + footH;
  const h = Math.max(icZ + padY * 2, textH + padY * 2);

  if (opt.ve === 0) return h;

  const nen = opt.nen || (on2 && !opt.forceOn ? '#e8f3d8' : '#f4ead2');
  const vien = opt.vien || (on2 ? s.c : '#c9b07c');
  const lw = opt.lw || (on2 ? 2.4 : 1.8);
  rr(x, y, w, h, 11, nen, vien, lw);

  G.save();
  G.beginPath(); G.roundRect(x, y, w, h, 11); G.clip();
  G.fillStyle = s.c;
  G.fillRect(x, y, 4.5, h);
  G.restore();

  veBoIcon(bo, x + padX + icZ / 2, y + h / 2, icZ, { on: opt.iconOn != null ? opt.iconOn : on2, cap: opt.iconCap != null ? opt.iconCap : cap });

  const badgeT = opt.badge != null ? opt.badge : (opt.dem != null ? dem + '/3' : '');
  const badgeW = badgeT ? tw_(badgeT, chuMin(12), 'x') + 14 : 0;
  const title = (opt.tieu ? opt.tieu + ' · ' : 'Bộ ') + s.ten;
  tx(title, txX, y + padY + zH * .5, zH, shade(s.c, -.24), { f: 'x', max: txW - (badgeW ? badgeW + 6 : 0) });
  if (badgeT) {
    const bx = x + w - padX - badgeW, by = y + padY - 1, bh0 = zH + 4;
    const bCol = opt.badgeC || (dem >= 2 ? '#2d6b4f' : '#7b6a5c');
    rr(bx, by, badgeW, bh0, bh0 / 2, bCol, INK, 1.5);
    tx(badgeT, bx + badgeW / 2, by + bh0 / 2, chuMin(12), '#fff', { al: 'center' });
  }

  let qy = y + padY + headH;
  const c2 = opt.c2 || (on2 && !opt.forceOn ? '#1e5b3a' : (opt.forceOn ? INK : '#4b3a3c'));
  const c3 = opt.c3 || (on3 && !opt.forceOn ? '#1e5b3a' : (opt.forceOn ? INK : '#4b3a3c'));
  l2.forEach((l, i) => tx(l, txX, qy + lh * (i + .5), zT, c2, { f: on2 && !opt.forceOn ? 'x' : 'b' }));
  qy += l2.length * lh;
  if (l3.length) {
    qy += 5;
    l3.forEach((l, i) => tx(l, txX, qy + lh * (i + .5), zT, c3, { f: on3 && !opt.forceOn ? 'x' : 'b' }));
    qy += l3.length * lh;
  }
  if (opt.foot) {
    qy += 5;
    tx(opt.foot, txX, qy + chuMin(12) * .5, chuMin(12), '#5d4a48', { f: 'b', max: txW });
  }
  return h;
}
// ---- Số liệu của từng loại đồ: chạy thử chính các hàm rơi, rèn, ghép của game rồi đọc kết quả, không gõ lại số nào ----
let doSo = null;
function soDo() {
  if (doSo) return doSo; const Q = Object.keys(QUAL).map(Number), GIAU = () => ({ gid: 1, xu: 1e9, mai: 1e9, ho: 1e9 }), L = Object.keys(LINE), rieng = k => ({ main: '', sub: L.filter(j => j !== k).map(j => [j, 0]) });
  const phu = {}, tang = {}, ren = {}, roi = {}; for (const k of L) { phu[k] = [0, .999999].map(r => gearSub(rollSub(rieng(k), () => r)[1])); tang[k] = [0, .999999].map(r => gearSub(mocGear({ lv: GEAR_MOC, m: 0, main: '', sub: Array.from({ length: SUB_CAP }, () => [k, 0]) }, () => r)[0][1])); }
  // mỗi bậc: số dòng phụ lúc mới có, mỗi mốc thì thêm dòng (số dòng) hay tăng dòng (0), và tổng chi phí tới cấp cao nhất
  for (const q of Q) { const T = GIAU(), g = rollGear(T, () => .5, q, 2, q), r = { dau: g.sub.length, moc: [] }; while (g.lv < GEAR_CAP) for (const o of nangGear(T, g, () => .5)) r.moc.push([g.lv, o[2] ? g.sub.length : 0]); r.xu = 1e9 - T.xu; r.mai = 1e9 - T.mai; ren[q] = r; }
  // mỗi vùng: bậc nào rơi bao nhiêu phần trăm, và một món rơi trúng đúng một loại là 1 trong mấy
  AREAS.forEach((_, a) => { const d = {}; for (let i = 0; i < 1000; i++) { const q = rollGear({ gid: 1 }, () => (i + .5) / 1000, 1, a, gearMaxQ(a, 0)).q; d[q] = (d[q] || 0) + 1; } roi[a] = { q: Q.map(q => Math.round((d[q] || 0) / 10)), n: Object.keys(SLOT).length * Object.keys(SETS).filter(k => SETS[k].a <= a).length }; });
  return doSo = { Q, phu, tang, ren, roi, chinh: (k, q, lv) => gearLines({ main: k, q, lv, sub: [] })[0][1] };
}
const CHO = Object.keys(SLOT), DO_SETS = Object.keys(SETS), DO_SORTS = ['Bậc ↓', 'Cấp ↓', 'Bộ', 'Mới'];
const loaiCo = (o, bo) => S.bag.filter(g => g.o === o && g.bo === bo).sort((a, b) => b.q - a.q || b.lv - a.lv || b.id - a.id), tenLoai = (o, bo) => SLOT[o].ten + ' ' + SETS[bo].ten;
function locHop(g, F) {
  if (F.o && g.o !== F.o) return false;
  if (F.bo && g.bo !== F.bo) return false;
  if (F.q && g.q !== F.q) return false;
  if (F.mac === 1 && wornBy(S, g.id)) return false;
  if (F.mac === 2 && !wornBy(S, g.id)) return false;
  return true;
}
function sortBag(list, mode) {
  const arr = list.slice();
  if (mode === 1) return arr.sort((a, b) => b.lv - a.lv || b.q - a.q || b.id - a.id);
  if (mode === 2) return arr.sort((a, b) => DO_SETS.indexOf(a.bo) - DO_SETS.indexOf(b.bo) || CHO.indexOf(a.o) - CHO.indexOf(b.o) || b.q - a.q || b.lv - a.lv || b.id - a.id);
  if (mode === 3) return arr.sort((a, b) => b.id - a.id);
  return arr.sort((a, b) => b.q - a.q || b.lv - a.lv || b.id - a.id);
}
const demLocActive = F => (F.bo ? 1 : 0) + (F.q ? 1 : 0) + (F.mac ? 1 : 0);
// ===== Trang bị =====
// Trên là tab chỗ đeo + tab Bộ đồ, thanh lọc/sắp xếp gọn, lưới món đang có và bảng mọi loại. sel: món đang xem, loai: [chỗ, bộ] đang xem trước
class DoScr {
  constructor(con, opt) {
    this.name = 'do';
    const isObj = con && typeof con === 'object';
    this.to = isObj ? con : null;
    this.con = typeof con === 'string' ? con : (isObj ? con.id : null);
    this.sel = null;
    this.loai = null;
    this.sc = { y: 0 };
    this.sp = { y: 0 };
    this.sbo = { y: 0 };
    this.ph = 0;
    this.bh = 0;
    this.thu = {};
    this.sm = { y: 0 };
    this.mh = 0;
    const initO = isObj && con.o ? con.o : (opt && opt.o ? opt.o : '');
    this.slot = initO ? Math.max(-1, CHO.indexOf(initO)) : -1;
    this.sort = 0;
    this.loc = { o: initO || '', bo: '', q: 0, mac: 0, co: 0 };
    this.keo = null;
    this.oMat = [];
  }
  datSlot(s) {
    this.slot = s;
    if (s >= 0 && s < CHO.length) this.loc.o = CHO[s];
    else if (s === -1) this.loc.o = '';
    if (s === 3) this.sbo.y = 0;
    else this.sc.y = 0;
  }
  dichMat(x, y) { for (let i = 0; i < this.oMat.length; i++) { const [bx, by, bw, bh] = this.oMat[i]; if (x >= bx - 12 && x <= bx + bw + 12 && y >= by - 12 && y <= by + bh + 12) return i; } return -1; }
  keoDo(v, g, x, y, z) {
    if (v === 'start') { this.sel = g.id; this.loai = null; this.keo = { g, x, y, z: Math.min(z, 68) }; sfx('chon', { v: .5 }); return; }
    if (v === 'move') { if (this.keo) { this.keo.x = x; this.keo.y = y; } return; }
    const k = this.keo; this.keo = null; if (v !== 'end' || !k) return;
    const j = this.dichMat(x, y); if (j < 0) return;
    const id = j < S.team.length ? S.team[j] : this.con, s = SETS[k.g.bo];
    if (!id || !S.own[id]) return;
    this.con = id; delete this.thu[k.g.o];
    if (wornBy(S, k.g.id) !== id) { equip(S, id, k.g); commit(); sfx('deo'); toast(tenThu(id, S.own[id].evo) + ' đeo ' + SLOT[k.g.o].ten.toLowerCase() + ' ' + s.ten); }
  }
  xem(o, bo) { this.loai = [o, bo]; this.sel = null; this.sp.y = 0; }
  // Tab Bộ đồ: trưng bày toàn bộ 6 bộ đồ với biểu tượng động lớn và đầy đủ nội tại 2 món / 3 món
  veBoTab(x0, y0, gw, vh) {
    const cao = H > 400, pad = 6, cols = gw < 660 ? 1 : 2, gap = 10;
    const cw = (gw - gap * (cols - 1)) / cols;
    const icZ = cao ? 58 : 52;
    const con = this.con && S.own[this.con] ? this.con : S.team[0];
    const gs0 = con && S.own[con] ? gearOf(S, con) : [];
    const wornSet = {};
    gs0.forEach(g => { if (g) wornSet[g.bo] = (wornSet[g.bo] || 0) + 1; });

    // tính chiều cao từng hàng theo độ dài chữ thực tế
    const cards = DO_SETS.map(bo => {
      const owned = S.bag.filter(g => g.bo === bo);
      const slCnt = CHO.map(o => SLOT[o].ten + ' ×' + owned.filter(g => g.o === o).length).join(' · ');
      const wornN = wornSet[bo] || 0;
      const foot = slCnt + (wornN ? ' · Đang mặc ' + wornN + '/3' : ' · Chạm để xem món');
      const h = veNoiTaiBo(bo, 0, 0, cw, { ve: 0, icZ, forceOn: 1, cap: 3, badge: owned.length + ' món', foot });
      return { bo, owned: owned.length, wornN, foot, h };
    });
    const rowH = [];
    for (let i = 0; i < cards.length; i += cols) {
      let mh = 0;
      for (let j = 0; j < cols && i + j < cards.length; j++) mh = Math.max(mh, cards[i + j].h);
      rowH.push(mh);
    }
    const full = pad + rowH.reduce((a, b) => a + b + gap, 0) + (this.to ? 8 : 66);

    scrollBox(this.sbo, x0, y0, gw, vh, full, () => {
      let qy = y0 + pad;
      for (let r = 0; r < rowH.length; r++) {
        const rh = rowH[r];
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          if (idx >= cards.length) break;
          const it = cards[idx], cx = x0 + c * (cw + gap), onLoc = this.loc.bo === it.bo;
          const s = SETS[it.bo];
          veNoiTaiBo(it.bo, cx, qy, cw, {
            icZ,
            forceOn: 1,
            iconOn: true,
            iconCap: it.wornN >= 3 ? 3 : it.wornN >= 2 ? 2 : 3,
            nen: onLoc ? '#fff6dd' : (it.wornN >= 2 ? '#e8f3d8' : '#f7eed9'),
            vien: onLoc ? GOLD : (it.wornN >= 2 ? s.c : INK),
            lw: onLoc ? 3.5 : 2.2,
            badge: it.owned + ' món',
            badgeC: it.owned ? '#2d6b4f' : '#7b6a5c',
            foot: it.foot,
          });
          zone('bo_card_' + it.bo, cx - 2, qy - 2, cw + 4, rh + 4, () => {
            this.loc.bo = it.bo;
            this.slot = this.loc.o ? Math.max(-1, CHO.indexOf(this.loc.o)) : -1;
            this.loai = null;
            this.sel = null;
            this.sc.y = 0;
            sfx('chon');
          }, { ten: 'Bộ ' + s.ten + ' (' + it.owned + ' món)', cau: 'Chạm để lọc kho theo bộ ' + s.ten });
        }
        qy += rh + gap;
      }
    });
  }
  draw() {
    if (S.doiDo && !trans && !modals.length) {
      delete S.doiDo; commit();
      toast('Đồ đã đổi ' + QUAL_MAX + ' bậc (' + Object.keys(QUAL).map(k => QUAL[k].ten).join(', ') + ') và cân lại sức, không mất món nào.');
    }
    drawScene(G, 'nom', 0, 0, W, H); G.fillStyle = 'rgba(12,47,58,.74)'; G.fillRect(0, 0, W, H);
    const to = this.to, x0 = 10, kho = ['xu', 'ho', 'mai'], rx = thanh(to ? '' : 'Kho đồ', to ? () => go(new Detail(to.id, to.ve)) : null, kho);
    if (!to) fab.cur = 'do';
    this.oMat = [];

    // đồng bộ loc.o khi đang ở tab chỗ đeo 0..2
    const F = this.loc;
    if (this.slot >= 0 && this.slot < CHO.length) F.o = CHO[this.slot];
    else if (this.slot === -1) F.o = '';

    // thanh tab trên cùng: Tất cả, Vòng, Áo, Guốc, Bộ đồ
    const tabList = [
      { id: 'tb_all', k: 'kho', ten: 'Tất cả', tat: 'Tất cả', on: this.slot === -1, fn: () => this.datSlot(-1) },
      { id: 'tb_0', k: 'd_vong', ten: SLOT.vong.ten, tat: SLOT.vong.ten, on: this.slot === 0, fn: () => this.datSlot(0) },
      { id: 'tb_1', k: 'd_ao', ten: SLOT.ao.ten, tat: SLOT.ao.ten, on: this.slot === 1, fn: () => this.datSlot(1) },
      { id: 'tb_2', k: 'd_guoc', ten: SLOT.guoc.ten, tat: SLOT.guoc.ten, on: this.slot === 2, fn: () => this.datSlot(2) },
      { id: 'tabBo', k: 'ds', ten: 'Bộ đồ', tat: 'Bộ đồ', on: this.slot === 3, fn: () => this.datSlot(3) },
    ];
    if (to) {
      mat(to.id, S.own[to.id].evo, 48, 5, 30, { lw: 2 });
      const nm = tenThu(to.id, S.own[to.id].evo), nmMax = Math.min(110, Math.max(64, (rx - 90) * .28));
      tx(nm, 84, 20, 16, '#fff', { f: 'd', max: nmMax });
      const xTab = 84 + Math.min(tw_(nm, 16, 'd'), nmMax) + 10;
      if (rx - xTab >= 180) hangTab(xTab, 4, tabList, { max: rx - xTab - 8, h: 32, khe: 4 });
    } else {
      const xTab = 18 + tw_('Kho đồ', 18, 'd') + 10;
      hangTab(xTab, 3, tabList, { max: Math.max(200, rx - xTab - 8), h: 34, khe: 5 });
    }

    // nếu đang ở tab Bộ đồ: trưng bày toàn bộ 6 bộ toàn chiều rộng
    if (this.slot === 3) {
      this.veBoTab(x0, 48, W - 20, H - 56);
      return;
    }

    const bag = F.co === 2 ? [] : sortBag(S.bag.filter(g => locHop(g, F)), this.sort);
    const ds = F.co === 1 ? [] : CHO.filter(o => !F.o || o === F.o).map(o => [o, DO_SETS.filter(b => (!F.bo || b === F.bo) && !((to || F.co === 2) && loaiCo(o, b).length))]).filter(k => k[1].length);
    let it = S.bag.find(g => g.id === this.sel);
    if (!this.loai && (!it || !bag.includes(it))) {
      const cur = this.con && S.own[this.con] && F.o && S.own[this.con].g[F.o];
      it = bag.find(g => g.id === cur) || bag[0] || null;
      this.sel = it ? it.id : null;
    }
    if (!this.con || !S.own[this.con]) {
      const w0 = it && wornBy(S, it.id);
      this.con = w0 || S.team[0] || Object.keys(S.own)[0];
    }
    for (const o of CHO) {
      const tid = this.thu[o];
      if (tid) {
        const tg = S.bag.find(k => k.id === tid);
        if (!tg || tg.o !== o || S.own[this.con].g[o] === tid) delete this.thu[o];
      }
    }

    const pw = clamp(W * .45, 344, 444), L = W - pw - 12, gw = L - x0 - 10;
    const barY = 46, barH = 30, y0 = barY + barH + 4;
    const vh = H - y0 - (to ? 8 : 54), day = S.bag.length >= BAG_CAP;
    const nl = demLocActive(F), zMin = chuMin(12);

    // thanh công cụ gọn trên lưới: số lượng + nhãn lọc đang bật (trái), Xoá lọc + Sắp xếp + Lọc (phải)
    const locW = 74, sortTxt = DO_SORTS[this.sort], sortW = Math.max(76, tw_(sortTxt, zMin, 'x') + 22);
    const clrW = nl ? 28 : 0;
    const locX = x0 + gw - locW, sortX = locX - 6 - sortW, clrX = sortX - (nl ? 6 + clrW : 0);
    const leftMax = (nl ? clrX : sortX) - x0 - 6;

    // bên trái thanh công cụ: đếm món + tóm tắt bộ lọc đang bật
    const demT = (nl || F.o) ? `{kho}${bag.length}/${S.bag.length}` : `{kho}${S.bag.length}/${BAG_CAP}`;
    const demW = bh(demT, x0 + 2, barY + barH / 2, chuMin(13.5), day ? '#ffd08a' : '#ffe9b0', { cau: day ? 'Kho đầy nên thắng trận không rơi thêm' : 'Đang có ' + S.bag.length + '/' + BAG_CAP + ' món' });
    if (nl && leftMax - demW - 10 >= 44) {
      const tags = [];
      if (F.bo) tags.push(SETS[F.bo].ten);
      if (F.q) tags.push('Bậc ' + QUAL[F.q].ten);
      if (F.mac === 1) tags.push('Chưa mặc');
      else if (F.mac === 2) tags.push('Đang mặc');
      const tagS = tags.join(' · '), twTag = Math.min(tw_(tagS, zMin, 'x') + 14, leftMax - demW - 10);
      rr(x0 + demW + 8, barY + 3, twTag, barH - 6, 10, 'rgba(240,180,46,.24)', GOLD, 1.6);
      tx(tagS, x0 + demW + 8 + twTag / 2, barY + barH / 2, zMin, '#ffe9b0', { al: 'center', max: twTag - 10 });
    }

    // nút xoá nhanh bộ lọc khi đang lọc
    if (nl) {
      const dnC = isP('loc_clr') ? 1.5 : 0;
      rr(clrX, barY + dnC, clrW, barH, 9, '#7b4338', INK, 2);
      tx('✕', clrX + clrW / 2, barY + barH / 2 + dnC, zMin, '#fff', { al: 'center' });
      zone('loc_clr', clrX - 2, barY - 2, clrW + 4, barH + 4, () => { F.bo = ''; F.q = 0; F.mac = 0; F.co = 0; this.loai = null; this.sel = null; this.sc.y = 0; sfx('lat'); }, { ten: 'Xoá bộ lọc', cau: 'Hiển thị lại tất cả món đồ' });
    }

    // nút Sắp xếp (xoay vòng: Bậc ↓, Cấp ↓, Bộ, Mới)
    {
      const dnS = isP('sort') ? 1.5 : 0;
      rr(sortX, barY + dnS, sortW, barH, 9, '#2b5560', INK, 2);
      tx(sortTxt, sortX + sortW / 2, barY + barH / 2 + dnS, zMin, '#fff', { al: 'center', max: sortW - 10 });
      zone('sort', sortX - 2, barY - 2, sortW + 4, barH + 4, () => { this.sort = (this.sort + 1) % DO_SORTS.length; this.sc.y = 0; sfx('lat'); }, { ten: 'Sắp xếp: ' + sortTxt, cau: 'Chạm để đổi thứ tự (' + DO_SORTS.join(' / ') + ')' });
    }

    // nút Lọc (kèm huy hiệu số bộ lọc đang bật)
    {
      const dnL = isP('loc') ? 1.5 : 0;
      rr(locX, barY + dnL, locW, barH, 9, nl ? '#3a7d8c' : '#2b6a78', nl ? GOLD : INK, nl ? 2.4 : 2);
      ico(G, hinhBT('loc'), locX + 8, barY + dnL + 5, 20);
      tx('Lọc', locX + 32, barY + barH / 2 + dnL, zMin, '#fff', { max: locW - 38 });
      if (nl) {
        G.beginPath(); G.arc(locX + locW - 3, barY + 3, 8.5, 0, 7); G.fillStyle = GOLD; G.fill(); G.lineWidth = 2; G.strokeStyle = INK; G.stroke();
        tx(String(nl), locX + locW - 3, barY + 3, 11, INK, { al: 'center' });
      }
      zone('loc', locX - 2, barY - 2, locW + 4, barH + 4, () => locDo(this), { ten: 'Lọc đồ', cau: nl ? 'Đang bật ' + nl + ' bộ lọc' : 'Lọc theo bộ đồ, bậc và trạng thái mặc', ic: hinhBT('loc') });
    }

    // bố cục phần cuộn: padding trên >= 6px để viền thẻ không bị cắt, lưới món đang có, rồi bảng đủ mọi loại
    const col = Math.max(3, Math.round(gw / 78)), z = (gw - (col - 1) * 8) / col, hang = Math.ceil(bag.length / col);
    const cot = DO_SETS.filter(b => !F.bo || b === F.bo), rh = 40, kw = (gw - rh - 30) / 6, kh = clamp((vh - 42) / 3 - 7, 46, 76);
    const trong = !bag.length && F.co !== 2;
    const dau = F.co !== 2 && day ? 22 : 0, yb = 6 + dau;
    let q = yb;
    if (F.co !== 2) q = yb + (bag.length ? hang * (z + 8) + 2 : (nl ? 68 : 34));
    const yk = F.co === 2 ? 4 : q;
    if (ds.length) q += 34 + ds.length * (kh + 7);
    const full = to || !ds.length || F.co === 2 ? q + 8 : Math.max(q + 8, yk + vh);
    const sang = b => { const a = this.sc.y; b = Math.min(b, this.sc.max || 0); if (calm()) this.sc.y = b; else tw(220, e => { this.sc.y = a + (b - a) * e; }, 'out', true); };

    if (!to) {
      const Y = H - 48, bH = 42;
      const nAll = ds.reduce((a, k) => a + k[1].length, 0), coAll = ds.reduce((a, [o, l]) => a + l.filter(b => loaiCo(o, b).length).length, 0);
      const oDuoi = F.co === 2 || (F.co === 0 && this.sc.max > 0 && this.sc.y >= Math.min(this.sc.max, yk) - 2);
      const w2 = ds.length ? clamp(gw * .38, 118, 152) : 0, w1 = ds.length ? gw - w2 - 8 : gw;
      btn('au', x0, Y, w1, bH, w1 < 168 ? 'Đeo tốt nhất' : 'Đeo đồ tốt nhất', () => xemAutoEquip(this), { k: 'tot', c: '#3d8b57', size: 13.5 });
      if (ds.length) {
        btn('dsl', x0 + w1 + 8, Y, w2, bH, oDuoi ? 'Về kho' : 'Mọi loại', () => sang(oDuoi ? 0 : yk), { k: oDuoi ? 'kho' : 'ds', c: '#2b6a78', size: 13.5, so: oDuoi ? '' : coAll + '/' + nAll });
      }
    }

    scrollBox(this.sc, x0, y0, gw, vh, full, () => {
      if (dau) tx('Kho đầy, thắng trận không rơi thêm', x0 + 2, y0 + 13, 13.5, '#ffd08a', { max: gw - 6 });
      if (trong) {
        if (S.bag.length) {
          tx('Không có món nào khớp bộ lọc hiện tại.', x0 + 2, y0 + yb + 14, zMin, '#dfeeee', { f: 'b', max: gw - 8 });
          if (nl) btn('loc_rst0', x0 + 2, y0 + yb + 28, 128, 34, 'Đặt lại lọc', () => { F.bo = ''; F.q = 0; F.mac = 0; F.co = 0; this.sc.y = 0; }, { c: '#2b6a78', size: zMin });
        } else {
          tx(S.clear ? 'Thắng trận là có lúc rơi đồ' : 'Thắng ải đầu là có đồ', x0 + 2, y0 + yb + 14, 14, '#dfeeee', { f: 'b', max: gw - 6 });
        }
      }
      const conC = this.con && S.own[this.con] ? this.con : S.team[0], oConC = conC && S.own[conC];
      const gs0C = oConC ? gearOf(S, conC) : [null, null, null], thC = oConC ? sucCua(S, conC).them : null, suuC = suuTong(S);
      const lc0C = oConC ? lucChien({ id: conC, lv: oConC.lv, evo: oConC.evo, gears: gs0C }, thC, suuC) : 0;
      bag.forEach((g, i) => {
        const x = x0 + (i % col) * (z + 8), y = y0 + yb + (i / col | 0) * (z + 8), dim = this.keo && this.keo.g === g;
        G.save(); if (dim) G.globalAlpha *= .42;
        const onSel = g.id === this.sel && !this.loai, onThu = this.thu[g.o] === g.id;
        const cungBo = gs0C.some(k => k && k.bo === g.bo);
        oDo(g, x, y, z, onSel || onThu);
        if (cungBo && !onSel && !onThu) rr(x - 1.5, y - 1.5, z + 3, z + 3, 13, null, SETS[g.bo].c, 3);
        if (onThu) rr(x - 2, y - 2, z + 4, z + 4, 13, null, GOLD, 3.6);
        const siC = CHO.indexOf(g.o), curC = gs0C[siC];
        if (oConC && (!curC || curC.id !== g.id)) {
          const gsTC = gs0C.slice(); gsTC[siC] = g;
          const dLc = lucChien({ id: conC, lv: oConC.lv, evo: oConC.evo, gears: gsTC }, thC, suuC) - lc0C;
          if (dLc !== 0) { rr(x + 2, y + 2, 16, 16, 8, dLc > 0 ? '#2d7a47' : '#b83227', '#fff', 1.5); veMui(x + 10, y + 10, dLc > 0, '#fff', 3.8); }
        }
        G.restore();
        const opt = to ? {} : { keo: 1, drag: (v, mx, my) => this.keoDo(v, g, mx, my, z), ten: tenLoai(g.o, g.bo) + (g.lv ? ' +' + g.lv : ''), cau: 'Kéo sang mặt thú bên phải để đeo nhanh' };
        zone('it' + g.id, x, y, z, z, () => { this.sel = g.id; this.loai = null; if (this.con && S.own[this.con]) { if (S.own[this.con].g[g.o] === g.id) delete this.thu[g.o]; else this.thu[g.o] = g.id; } }, opt);
      });
      if (!ds.length) return;
      const X0 = x0 + rh;
      cot.forEach((b, i) => { SETS[b].ten.split(' ').forEach((t, j) => tx(t, X0 + i * (kw + 6) + kw / 2, y0 + yk + 9 + j * 14, 12.6, '#ffe9b0', { al: 'center', max: kw + 4 })); });
      ds.forEach(([o, l], r) => {
        const Y = y0 + yk + 33 + r * (kh + 7), ms = SLOT[o].mains, cs = ms.map(k => ({ cong: '{cong}{phep}', mau: '{mau}', thu: '{giap}{khang}', toc: '{toc}' })[k]), is = Math.min(30, kh - 16 * cs.length);
        ico(G, o, x0 + 3, Y + (kh - is - 16 * cs.length) / 2, is, '#e8d3a8');
        cs.forEach((t, i) => bh(t, x0 + 18, Y + (kh - is - 16 * cs.length) / 2 + is + 8 + i * 16, 11.5, '#fff', { al: 'center', goi: 0 }));
        goi(x0 - 2, Y, rh, kh, SLOT[o].ten, 'Dòng chính ' + ms.map(k => LINE[k].ten).join(' hoặc '));
        for (const b of l) {
          const x = X0 + cot.indexOf(b) * (kw + 6), n = loaiCo(o, b).length, on = this.loai && this.loai[0] === o && this.loai[1] === b, iz = Math.min(kh - 10, kw - 12, 52);
          if (n) rr(x, Y, kw, kh, 11, PAPER, INK, 2.5);
          else { rr(x, Y, kw, kh, 11, 'rgba(214,204,179,.34)'); G.save(); G.setLineDash([6, 4]); rr(x, Y, kw, kh, 11, null, 'rgba(255,246,221,.55)', 2.2); G.restore(); }
          G.save(); if (!n) G.globalAlpha *= .52; ico(G, doIco(o, b), x + kw / 2 - iz / 2, Y + kh / 2 - iz / 2, iz, SETS[b].c); G.restore();
          if (on) rr(x, Y, kw, kh, 11, null, GOLD, 4.5);
          if (n > 1) { const t = '×' + n, w = tw_(t, 12.5) + 9; rr(x + kw - w + 2, Y + kh - 16, w, 18, 8, INK); tx(t, x + kw - w / 2 + 2, Y + kh - 7, 12.5, '#fff', { al: 'center' }); }
          zone('lo' + o + '_' + b, x - 2, Y - 2, kw + 4, kh + 6, () => this.xem(o, b));
          datTen(tenLoai(o, b), n ? 'Có ' + n + ' món' : 'Chưa có', doIco(o, b));
        }
      });
    });

    if (this.loai) this.truoc(this.loai[0], this.loai[1], L, 48, pw, H - 56);
    else this.info(it || null, L, 48, pw, H - 56);
    if (this.keo) { const k = this.keo; G.save(); G.translate(k.x, k.y); G.rotate(-.05); G.globalAlpha = .96; glowBox(-k.z / 2, -k.z / 2, k.z, k.z, GOLD); oDo(k.g, -k.z / 2, -k.z / 2, k.z, 1, { mat: 0 }); G.restore(); }
  }
  // món đang có: trên là thú và 3 ô đang mặc, giữa là bộ kích hoạt / so sánh + chỉ số + thẻ Nội tại bộ lớn, dưới là nút hành động
  info(g, x, y, w, h) {
    panel(x, y, w, h);
    const con = this.con && S.own[this.con] ? this.con : S.team[0], oCon = con && S.own[con];
    if (!oCon) return;
    const to = this.to, cao = h > 340, zMin = chuMin(12), pad = 10, iw = w - pad * 2, K = this.keo;
    const gs0 = gearOf(S, con), gs1 = CHO.map((o, i) => (this.thu[o] ? S.bag.find(k => k.id === this.thu[o]) : null) || gs0[i]);
    const thuSlots = CHO.filter(o => !!this.thu[o]), coThu = thuSlots.length > 0;
    const th = sucCua(S, con).them, suu = suuTong(S);
    const st0 = statsOf(con, oCon.lv, oCon.evo, gs0, th, suu), st1 = statsOf(con, oCon.lv, oCon.evo, gs1, th, suu);
    const lc0 = lucChien({ id: con, lv: oCon.lv, evo: oCon.evo, gears: gs0 }, th, suu);
    const lc1 = lucChien({ id: con, lv: oCon.lv, evo: oCon.evo, gears: gs1 }, th, suu), dLc = lc1 - lc0;

    // 1) đầu bảng phải: 3 mặt thú trong đội + ô cuối chọn con khác
    const y1 = y + 6, fz = cao ? 40 : 30;
    S.team.forEach((id, i) => {
      const X = x + pad + i * (fz + 5), on = con === id;
      this.oMat[i] = [X, y1, fz, fz];
      const hit = K && this.dichMat(K.x, K.y) === i;
      if (K) { G.save(); if (!hit) G.setLineDash([4, 4]); rr(X - 3, y1 - 3, fz + 6, fz + 6, 12, hit ? 'rgba(240,180,46,.24)' : null, hit ? GOLD : '#c98412', hit ? 3.5 : 2); G.restore(); }
      mat(id, S.own[id].evo, X, y1 - (hit ? 2 : 0), fz, { v: hit || on ? GOLD : INK, lw: hit || on ? 4 : 2.5 });
      zone('dc' + i, X - 2, y1 - 2, fz + 4, fz + 4, () => { if (this.con !== id) { this.con = id; this.thu = {}; } sfx('chon'); });
      datTen(tenThu(id, S.own[id].evo), on ? 'Đang phối đồ cho thú này' : 'Chạm để phối đồ cho ' + tenThu(id, S.own[id].evo));
    });
    const X3 = x + pad + 3 * (fz + 5), ngoai = !S.team.includes(con);
    if (ngoai) {
      this.oMat[3] = [X3, y1, fz, fz];
      const hit3 = K && this.dichMat(K.x, K.y) === 3;
      mat(con, oCon.evo, X3, y1 - (hit3 ? 2 : 0), fz, { v: GOLD, lw: 4 });
      rr(X3 + fz - 13, y1 + fz - 13, 15, 15, 7.5, '#2b6a78', '#fff', 1.4); tx('+', X3 + fz - 5.5, y1 + fz - 5.5, 11.5, '#fff', { al: 'center' });
    } else {
      rr(X3, y1, fz, fz, 10, '#ecdcb8', INK, 2.2);
      ico(G, hinhBT('thu'), X3 + 5, y1 + 5, fz - 10);
      rr(X3 + fz - 13, y1 + fz - 13, 15, 15, 7.5, '#3d8b57', '#fff', 1.4); tx('+', X3 + fz - 5.5, y1 + fz - 5.5, 11.5, '#fff', { al: 'center' });
    }
    zone('dck', X3 - 2, y1 - 2, fz + 4, fz + 4, () => chonThuDo(this));
    datTen('Chọn thú khác', 'Mở danh sách thú đang có để phối đồ');
    const nx = X3 + fz + 8, nw = x + w - pad - nx;
    if (nw >= 48) {
      tx(tenThu(con, oCon.evo), nx, y1 + fz * .3, chuMin(13.2), RED, { max: nw });
      bh('{luc}' + lc0, nx, y1 + fz * .76, zMin, INK, { max: nw, goi: 0 });
      zone('dlc', nx - 2, y1, nw + 4, fz, () => lucSheet('Lực chiến: ' + tenThu(con, oCon.evo), lucChienPhan({ id: con, lv: oCon.lv, evo: oCon.evo, gears: gs0 }, th, suu)));
      datTen('Lực chiến ' + lc0, 'Chạm để xem chi tiết phần cộng của ' + tenThu(con, oCon.evo), 'i_luc');
    }

    // 2) hàng đồ đang mặc (3 ô SLOT, chạm để lọc/bỏ lọc và đồng bộ tab chỗ đeo)
    const y2 = y1 + fz + 5, sh = cao ? 54 : 40, sw = (iw - 10) / 3;
    CHO.forEach((o, i) => {
      const X = x + pad + i * (sw + 5), cur = gs0[i], tryG = this.thu[o] ? S.bag.find(k => k.id === this.thu[o]) : null, show = tryG || cur, locOn = this.loc.o === o;
      if (tryG) rr(X, y2, sw, sh, 10, '#fff6dd', GOLD, 3.4);
      else if (cur) rr(X, y2, sw, sh, 10, locOn ? '#fff6dd' : '#efe1c0', locOn ? '#2b6a78' : QUAL[cur.q].c, locOn ? 3 : 2.2);
      else { rr(X, y2, sw, sh, 10, locOn ? 'rgba(43,106,120,.14)' : 'rgba(236,220,184,.55)'); G.save(); G.setLineDash([5, 4]); rr(X, y2, sw, sh, 10, null, locOn ? '#2b6a78' : '#8a7460', 2.2); G.restore(); }
      const iz = sh - 10;
      if (show) {
        oDo(show, X + 4, y2 + 5, iz, 0, { mat: 0, sao: 0, r: 8 });
        if (tryG && cur) {
          const mz = 16;
          rr(X + 2, y2 + sh - mz - 2, mz, mz, 5, '#fff6dd', QUAL[cur.q].c, 1.8);
          ico(G, doIco(o, cur.bo), X + 4, y2 + sh - mz, mz - 4, SETS[cur.bo].c);
        }
      } else { G.save(); G.globalAlpha *= .45; ico(G, o, X + 5, y2 + 6, iz - 2, '#7b6a5c'); G.restore(); }
      const txX = X + iz + 7, txW = sw - iz - 10;
      if (txW >= 24) {
        tx(SLOT[o].ten, txX, y2 + sh * .32, zMin, locOn ? '#2b6a78' : '#5d4a48', { max: txW });
        tx(show ? SETS[show.bo].ten : 'Trống', txX, y2 + sh * .72, zMin, tryG ? '#a35d00' : show ? shade(SETS[show.bo].c, -.18) : '#8a7460', { f: 'b', max: txW });
      }
      if (locOn) { G.beginPath(); G.arc(X + sw - 7, y2 + 7, 4.5, 0, 7); G.fillStyle = '#2b6a78'; G.fill(); }
      zone('sl_' + o, X - 2, y2 - 2, sw + 4, sh + 4, () => { this.datSlot(this.loc.o === o ? -1 : i); sfx('lat'); });
      datTen(SLOT[o].ten + (tryG ? ' (mặc thử ' + tenLoai(tryG.o, tryG.bo) + ')' : cur ? ': ' + tenLoai(cur.o, cur.bo) : ': trống'), locOn ? 'Đang lọc kho theo ô này. Chạm lại để bỏ lọc.' : 'Chạm để kho chỉ hiện đồ ô ' + SLOT[o].ten.toLowerCase() + '.');
    });

    // 4) hàng nút hành động ở đáy (chừa chỗ nút tròn khi !to)
    const bhBtn = cao ? 44 : 38, by = to ? y + h - bhBtn - 7 : Math.min(y + h - bhBtn - 7, oFab().y + 4);
    const fabW = to ? 0 : 72, rowW = iw - fabW;

    // 3) giữa: bộ kích hoạt / so sánh mặc thử + chỉ số món đang chọn + thẻ Nội tại bộ lớn
    const y3 = y2 + sh + 5, vh = Math.max(48, by - 6 - y3);
    scrollBox(this.sm, x + pad, y3, iw, vh, this.mh || vh, () => {
      let q = y3 + 2;
      const X = x + pad;
      if (coThu) {
        // so sánh lực chiến và chỉ số khi mặc thử
        const ST_CMP = [['mau', 'hp', 'Máu', ''], ['cong', 'atk', 'Công', ''], ['phep', 'mag', 'Phép', ''], ['giap', 'def', 'Giáp', ''], ['khang', 'res', 'Kháng', ''], ['toc', 'spd', 'Tốc', ''], ['chi', 'crit', 'Chí mạng', '%']];
        const diffs = ST_CMP.map(([k, p, ten, suf]) => [k, ten, r2(st0[p]), r2(st1[p]), r2(st1[p] - st0[p]), suf]).filter(r => r[4] !== 0);
        const boChg = [];
        for (const bo of DO_SETS) {
          const n0 = st0.set[bo] || 0, n1 = st1.set[bo] || 0, sb = SETS[bo];
          for (const m of [2, 3]) {
            if (n0 < m && n1 >= m) boChg.push({ k: 1, bo, n: n1, m, tieu: '+ Kích hoạt bộ ' + sb.ten + ' (' + n1 + '/3)', mo: m + ' món: ' + (m === 2 ? sb.h2 : sb.h3) });
            else if (n0 >= m && n1 < m) boChg.push({ k: -1, bo, n: n1, m, tieu: '− Mất mốc ' + m + ' bộ ' + sb.ten + ' (' + n1 + '/3)', mo: m + ' món: ' + (m === 2 ? sb.h2 : sb.h3) });
          }
          if (n1 >= 2 && n0 >= 2 && n1 === n0) boChg.push({ k: 0, bo, n: n1, m: n1 >= 3 ? 3 : 2, tieu: 'Giữ bộ ' + sb.ten + ' (' + n1 + '/3)', mo: (n1 >= 3 ? '3 món: ' + sb.h3 : '2 món: ' + sb.h2) });
        }
        const matMap = {};
        for (const o of thuSlots) { const w0 = wornBy(S, this.thu[o]); if (w0 && w0 !== con) (matMap[w0] = matMap[w0] || []).push(this.thu[o]); }
        const matList = Object.entries(matMap).map(([w0, tids]) => {
          const wO = S.own[w0], wGs0 = gearOf(S, w0), wGs1 = wGs0.map(k => k && tids.includes(k.id) ? null : k), wTh = sucCua(S, w0).them;
          return { id: w0, mat: lucChien({ id: w0, lv: wO.lv, evo: wO.evo, gears: wGs0 }, wTh, suu) - lucChien({ id: w0, lv: wO.lv, evo: wO.evo, gears: wGs1 }, wTh, suu) };
        });

        const hCmp = 28 + Math.ceil(diffs.length / 2) * 20 + (diffs.length ? 4 : 0);
        rr(X, q, iw, hCmp, 10, '#fff6dd', GOLD, 2.2);
        const t0 = '{luc}' + lc0, w0 = bhW(t0, chuMin(13.5));
        bh(t0, X + 8, q + 14, chuMin(13.5), INK, { goi: 0 });
        muiSang(X + 8 + w0 + 13, q + 14, '#8a7460', .8);
        const x1 = X + 8 + w0 + 26, t1 = String(lc1), w1 = tw_(t1, chuMin(13.5)), cL = dLc > 0 ? '#2d6b4f' : dLc < 0 ? '#a82f1c' : INK;
        tx(t1, x1, q + 14, chuMin(13.5), cL);
        if (dLc !== 0) {
          veMui(x1 + w1 + 10, q + 14, dLc > 0, cL, 4.2);
          tx((dLc > 0 ? '+' : '−') + Math.abs(dLc), x1 + w1 + 18, q + 14, chuMin(13), cL);
        } else tx('(không đổi)', x1 + w1 + 8, q + 14, zMin, '#5d4a48', { f: 'b' });
        const qy = q + 28, cw2 = (iw - 16) / 2;
        diffs.forEach(([k, ten, v0, v1, d, suf], i) => {
          const cx = X + 8 + (i % 2) * cw2, cy = qy + (i / 2 | 0) * 20 + 9, up = d > 0, mc = up ? '#2d6b4f' : '#a82f1c', ad = so(Math.abs(d));
          ico(G, hinhBT(k), cx, cy - 8, 16);
          veMui(cx + 22, cy, up, mc, 3.6);
          tx((up ? '+' : '−') + ad + suf + ' ' + ten, cx + 29, cy, zMin, mc, { max: cw2 - 32 });
          goi(cx, cy - 10, cw2, 20, ten + ': ' + so(v0) + suf + ' thành ' + so(v1) + suf, (up ? 'Tăng ' : 'Giảm ') + ad + suf + ' cho ' + tenThu(con, oCon.evo), hinhBT(k));
        });
        q += hCmp + 5;

        // mỗi bộ thay đổi / đang giữ hiện biểu tượng động lớn (40–42px) kèm đủ chữ tiếng Việt
        const icB = cao ? 44 : 40, lhB = zMin * 1.32;
        boChg.forEach(bc => {
          const txX = X + 8 + icB + 10, txW = Math.max(80, iw - icB - 26);
          const ls = lines(bc.mo, txW, zMin, 'b');
          const hB = Math.max(icB + 14, 24 + ls.length * lhB + 8);
          const bg = bc.k > 0 ? '#e4f3d6' : bc.k < 0 ? '#fde6de' : '#efe7ce';
          const bd = bc.k > 0 ? '#4d9a44' : bc.k < 0 ? '#c94331' : SETS[bc.bo].c;
          const mc = bc.k > 0 ? '#1e5b3a' : bc.k < 0 ? '#9c261b' : '#4b3a3c';
          rr(X, q, iw, hB, 10, bg, bd, 2);
          veBoIcon(bc.bo, X + 8 + icB / 2, q + hB / 2, icB, { on: bc.k >= 0, cap: bc.k < 0 ? 0 : bc.m });
          tx(bc.tieu, txX, q + 14, chuMin(12.6), mc, { f: 'x', max: txW });
          ls.forEach((l, i) => tx(l, txX, q + 25 + lhB * (i + .5), zMin, mc, { f: bc.k > 0 ? 'x' : 'b' }));
          q += hB + 5;
        });

        matList.forEach(m => {
          rr(X, q, iw, 30, 9, '#fde4d8', '#c94331', 1.8);
          mat(m.id, S.own[m.id].evo, X + 5, q + 3, 24, { lw: 1.8 });
          tx('Lấy từ ' + tenThu(m.id, S.own[m.id].evo) + ': đồng đội đó mất ' + m.mat + ' lực.', X + 35, q + 15, zMin, '#8e2320', { max: iw - 42 });
          q += 34;
        });
      } else {
        // băng bộ đang kích hoạt của thú: biểu tượng động lớn (40–44px) kèm đầy đủ nội tại tiếng Việt
        const activeBos = DO_SETS.filter(bo => (st0.set[bo] || 0) >= 2);
        if (activeBos.length) {
          const icA = cao ? 44 : 40;
          activeBos.forEach(bo => {
            const n = st0.set[bo];
            const hA = veNoiTaiBo(bo, X, q, iw, {
              icZ: icA,
              dem: n,
              chi2: n < 3,
              tieu: 'Đang kích hoạt',
              nen: '#e4f3d6',
              vien: '#57a84c',
              lw: 2,
            });
            q += hA + 5;
          });
        } else {
          rr(X, q, iw, 28, 9, '#efe1c0', '#c9b07c', 1.6);
          tx('Chạm món trong kho để mặc thử cho ' + tenThu(con, oCon.evo) + '.', X + 8, q + 14, zMin, '#5d4a48', { f: 'b', max: iw - 16 });
          q += 33;
        }
      }

      // phần thông tin món đang chọn: chỉ số + thẻ Nội tại bộ nổi bật với biểu tượng động lớn (50–54px)
      if (g) {
        const s = SETS[g.bo], l = gearLines(g), b = bhDo(g), rowsG = Math.ceil(l.length / 2), hG = 32 + rowsG * 21 + 4;
        rr(X, q, iw, hG, 10, '#efe1c0', QUAL[g.q].c, 1.8);
        const tenG = tenLoai(g.o, g.bo) + (g.lv ? ' +' + g.lv : '');
        tx(tenG, X + 8, q + 15, chuMin(13.5), RED, { max: iw - 122 });
        saoBac(g.q, X + iw - 34 - g.q * 13, q + 15, 13);
        ibtn('xl', X + iw - 28, q + 3, 24, 'hoi', () => this.xem(g.o, g.bo));
        datTen('Đọc kỹ', 'Bảng số của loại này, dòng phụ có thể ra, chỗ kiếm');
        const cw2 = (iw - 16) / 2;
        l.forEach(([k, v], i) => {
          const cx = X + 8 + (i % 2) * cw2, cy = q + 32 + (i / 2 | 0) * 21 + 9;
          bh(b[i], cx, cy, zMin, INK, { max: cw2 - 4, cau: LINE[k].ten + ' +' + so(v) + '%' + (i ? '' : ', dòng chính') });
        });
        q += hG + 5;

        // thẻ Nội tại bộ lớn (50–54px) luôn hiển thị đủ 2 món & 3 món tiếng Việt
        const demBo = st1.set[g.bo] || 0;
        const hNT = veNoiTaiBo(g.bo, X, q, iw, {
          icZ: cao ? 54 : 50,
          dem: demBo,
          tieu: 'Nội tại bộ',
        });
        q += hNT + 5;

        const whoG = wornBy(S, g.id);
        if (!coThu && whoG && whoG !== con) {
          const wO = S.own[whoG], wGs0 = gearOf(S, whoG), wGs1 = wGs0.map(k => k && k.id === g.id ? null : k), wTh = sucCua(S, whoG).them;
          const wMat = lucChien({ id: whoG, lv: wO.lv, evo: wO.evo, gears: wGs0 }, wTh, suu) - lucChien({ id: whoG, lv: wO.lv, evo: wO.evo, gears: wGs1 }, wTh, suu);
          rr(X, q, iw, 30, 9, '#fde4d8', '#c94331', 1.8);
          mat(whoG, wO.evo, X + 5, q + 3, 24, { lw: 1.8 });
          tx(tenThu(whoG, wO.evo) + ' đang đeo món này, lấy sang sẽ mất ' + wMat + ' lực.', X + 35, q + 15, zMin, '#8e2320', { max: iw - 42 });
          q += 34;
        }
      } else {
        tx('Không có món nào phù hợp bộ lọc hiện tại.', X + 8, q + 14, zMin, '#5d4a48', { f: 'b', max: iw - 16 });
        q += 28;
      }
      this.mh = q - y3 + 6;
    });

    // 4) hàng nút: Đeo/Tháo, Bỏ thử, Lò rèn (ChoScr tab 3), Bán & Rã (ChoScr tab 2)
    const gapB = 4, w1 = Math.round((rowW - gapB * 3) * .3), w2 = Math.round((rowW - gapB * 3) * .24), w3 = Math.round((rowW - gapB * 3) * .23), w4 = rowW - gapB * 3 - w1 - w2 - w3;
    let bx = x + pad;
    const whoSel = g && wornBy(S, g.id), dangMac = g && whoSel === con;
    if (coThu) {
      btn('eqb', bx, by, w1, bhBtn, thuSlots.length > 1 ? 'Đeo (' + thuSlots.length + ')' : 'Đeo', () => {
        for (const o of thuSlots) { const tg = S.bag.find(k => k.id === this.thu[o]); if (tg) equip(S, con, tg); }
        this.thu = {}; commit(); sfx('deo'); toast(tenThu(con, oCon.evo) + ' đã đeo ' + thuSlots.length + ' món');
      }, { c: '#3d8b57', size: zMin });
    } else if (dangMac) {
      btn('eqb', bx, by, w1, bhBtn, 'Tháo', () => { delete S.own[con].g[g.o]; commit(); toast('Đã tháo ra'); }, { c: '#7b6a5c', size: zMin });
    } else {
      btn('eqb', bx, by, w1, bhBtn, 'Đeo', null, { c: '#3d8b57', size: zMin, dis: 1, why: 'Chọn món trong kho để mặc thử' });
    }
    bx += w1 + gapB;
    btn('bt', bx, by, w2, bhBtn, 'Bỏ thử', () => { this.thu = {}; sfx('lat'); toast('Đã bỏ mặc thử'); }, { c: '#7b6a5c', size: zMin, dis: !coThu, why: 'Chưa mặc thử món nào' });
    bx += w2 + gapB;
    btn('up', bx, by, w3, bhBtn, w3 >= 68 ? 'Lò rèn' : 'Rèn', () => g && go(new ChoScr(3, { ve: () => new DoScr(this.to), gId: g.id })), { c: '#c98412', size: zMin, dis: !g, why: 'Chọn một món để rèn ở Phiên Chợ' });
    bx += w3 + gapB;
    btn('sl', bx, by, w4, bhBtn, w4 >= 74 ? 'Bán & Rã' : 'Bán', () => g && go(new ChoScr(2, { ve: () => new DoScr(this.to), gId: g.id })), { c: '#7b6a5c', size: zMin, dis: !g || !!whoSel, why: !g ? 'Chọn một món để bán hoặc rã ở Phiên Chợ' : 'Đang có con đeo, tháo ra đã' });
  }
  // xem trước cả một loại đồ, có hay chưa có đều xem được. Chỉ là thông tin nên không có nút rèn, bán
  truoc(o, bo, x, y, w, h) {
    panel(x, y, w, h); const s = SETS[bo], cu = loaiCo(o, bo), D = soDo(), N = GEAR_CAP; veKhungVat(x + 8, y + 6, 48, 48, 3, s.c, { c2: GOLD, bo, gon: 1, r: 11, seed: bo.charCodeAt(0) }, (dy, sc) => { G.save(); G.translate(x + 32, y + 30 + dy); G.scale(sc, sc); ico(G, doIco(o, bo), -20, -20, 40, s.c); G.restore(); }); tx(tenLoai(o, bo), x + 64, y + 19, 17, RED, { f: 'd', max: w - 78 }); let cx = x + 64; if (cu.length) { const t = 'đang có ' + cu.length, k = tw_(t, 12) + 14; rr(cx, y + 32, k, 18, 9, '#3d8b57', INK, 1.8); tx(t, cx + k / 2, y + 41, 12, '#fff', { al: 'center' }); cx += k + 7; } else { const k = tw_('chưa có', 12) + 12; nhanChua(cx + k / 2, y + 41); cx += k + 7; } tx('thú nào cũng đeo được', cx, y + 41, 12.8, '#5d4a48', { f: 'b' });
    const X = x + 14, iw = w - 36, vy = y + 58, vh = h - 62, NAU = '#5d4a48', mb = k => shade(QUAL[k].c, -.22);
    scrollBox(this.sp, X, vy, iw + 9, vh, this.ph, () => {
      let q = vy + 4; const dau = t => { G.fillStyle = 'rgba(75,58,60,.22)'; G.fillRect(X, q, iw, 1.5); tx(t, X, q + 14, 14, s.c === '#4fa79b' ? '#2f7f75' : shade(s.c, -.18)); q += 26; }, van = (t, c = INK) => { q += para(t, X, q, iw, 13, c, { lh: 17.5 }) + 4; };
      const hg = (o0, ms, c0 = INK, c1 = INK, z = 13, f1 = 'x') => { tx(o0[0], X, q + 9, z, c0, { f: 'x' }); ms.forEach((m, i) => o0[i + 1] != null && tx(o0[i + 1], X + iw * m, q + 9, z, Array.isArray(c1) ? c1[i] : c1, { f: f1, al: 'right' })); q += 19; };
      if (cu.length) { const cn = Math.floor((iw - 74 + 6) / 46), l = cu.slice(0, cn); tx('Món đang', X, q + 13, 13, NAU, { f: 'b' }); tx('có, xem', X, q + 29, 13, NAU, { f: 'b' }); l.forEach((g, i) => { const a = X + 74 + i * 46; veKhungVat(a, q, 40, 40, g.q, QUAL[g.q].c, { c2: s.c, bo: g.bo, gon: 1, r: 10, ren: g.lv || 0, seed: g.id * .7 }, (dy) => { ico(G, doIco(g.o, g.bo), a + 6, q + 4 + dy, 28, s.c); }); if (g.lv) tx('+' + g.lv, a + 37, q + 9, 12, RED, { al: 'right', out: '#fff', ow: 3 }); zone('cu' + g.id, a - 3, q - 3, 46, 46, () => { this.sel = g.id; this.loai = null; if (!this.to) { this.loc = { o: '', bo: '', q: 0, mac: 0, co: 0 }; this.slot = -1; } }); }); q += 50; }
      // thẻ Nội tại bộ nổi bật với biểu tượng động lớn (44px) + toàn bộ mô tả tiếng Việt 2 món / 3 món
      const bc = CHO.filter(k => loaiCo(k, bo).length);
      const hBo = veNoiTaiBo(bo, X, q, iw, {
        icZ: 44,
        dem: bc.length,
        iconOn: true,
        iconCap: bc.length >= 3 ? 3 : 2,
        tieu: 'Nội tại bộ',
        badge: bc.length + '/3 chỗ',
        badgeC: bc.length >= 2 ? '#2d6b4f' : '#7b6a5c',
      });
      q += hBo + 6;
      van('Mỗi thú đeo ' + CHO.length + ' món: ' + CHO.map(k => SLOT[k].ten).join(', ') + '.', NAU);
      van(bc.length === CHO.length ? 'Đang có đủ ' + CHO.length + ' chỗ của bộ này.' : bc.length ? 'Đang có ' + bc.map(k => SLOT[k].ten).join(', ') + ', còn thiếu ' + CHO.filter(k => !bc.includes(k)).map(k => SLOT[k].ten).join(', ') + '.' : 'Chưa có món nào của bộ này.', NAU);
      const mn = SLOT[o].mains; dau('Dòng chính: ' + mn.map(k => LINE[k].ten).join(' hoặc '));
      if (mn.length > 1) { const a = [.62, 1]; mn.forEach((k, i) => tx(LINE[k].ten, X + iw * a[i], q + 9, 13, NAU, { al: 'right' })); q += 18; hg(['Bậc', '+0', '+' + N, '+0', '+' + N], [.42, .62, .8, 1], NAU, NAU, 12.5, 'b'); for (const k of D.Q) hg([QUAL[k].ten, ...mn.flatMap(m => [0, N].map(l => '+' + so(D.chinh(m, k, l)) + '%'))], [.42, .62, .8, 1], mb(k)); } else { hg(['Bậc', 'Mới có, +0', 'Rèn hết, +' + N], [.62, 1], NAU, NAU, 12.5, 'b'); for (const k of D.Q) hg([QUAL[k].ten, ...[0, N].map(l => '+' + so(D.chinh(mn[0], k, l)) + '%')], [.62, 1], mb(k)); } q += 5;
      dau('Kiếm ở đâu'); const cuoi = AREAS.length - 1, R = AREAS.map((a, i) => [a.ten, i]).filter(k => k[1] >= s.a).concat([['Đêm, Cây Đa', cuoi]]), ms = [.38, .52, .64, .76, .88, 1]; hg(['Nơi rơi', '1/', ...D.Q.map(k => QUAL[k].ten)], ms, NAU, NAU, 11.8, 'b'); for (const [t, a] of R) hg([t, '1/' + D.roi[a].n, ...D.roi[a].q.map(v => v ? v + '%' : '–')], ms, INK, [INK, ...D.Q.map(mb)], 12.2); q += 3;
      const i0 = STAGES.findIndex(k => k.a === s.a); if (S.clear < i0) van(AREAS[s.a].ten + ' mở sau khi qua ải ' + STAGES[i0 - 1].ten + '.', RED); van('Vùng 1 rơi tối đa ' + QUAL[2].ten + ', vùng 2 tối đa ' + QUAL[3].ten + ', vùng 3, đêm và Cây Đa đủ ' + QUAL_MAX + ' bậc. Trùm mỗi vùng tăng thêm 1 bậc trần.'); van('Bảo đảm ' + QUAL[QUAL_MAX].ten + ': rơi đủ ' + BAU_MOC + ' món liền ở nơi có thể ra ' + QUAL[QUAL_MAX].ten + ' mà chưa trúng thì món kế chắc chắn là ' + QUAL[QUAL_MAX].ten + '.'); van('Chắc chắn ' + QUAL[3].ten + ' trở lên: lần đầu hạ trùm từ ' + AREAS[1].ten + ' trở đi, lần đầu thắng mỗi ải đêm, lần đầu hạ mỗi chủ cành Cây Đa.', NAU);
      dau('Dòng phụ có thể ra'); van('Không trùng nhau' + (mn.length > 1 ? ' và không trùng dòng chính' : '') + ', tối đa ' + SUB_CAP + ' dòng.', NAU); const pl = Object.keys(LINE).filter(k => mn.length > 1 || k !== mn[0]), kh = a => so(a[0]) + ' tới ' + so(a[1]) + '%'; hg(['', 'Lúc ra', 'Mỗi lần tăng'], [.7, 1], NAU, NAU, 12.5, 'b'); for (const k of pl) hg([LINE[k].ten, kh(D.phu[k]), kh(D.tang[k])], [.7, 1], INK, INK, 13, 'b'); q += 5;
      const mc = D.ren[1].moc.map(k => k[0]), mr = mc.map((_, i) => 1 - (mc.length - 1 - i) * .145), m0 = mr[0] - .15; dau('Các mốc rèn'); van('Cứ ' + GEAR_MOC + ' cấp: chưa đủ ' + SUB_CAP + ' dòng phụ thì thêm một dòng, đủ rồi thì tăng một dòng đang có.'); hg(['Số dòng phụ', 'Đầu', ...mc.map(k => '+' + k)], [m0, ...mr], NAU, NAU, 12.5, 'b'); for (const k of D.Q) hg([QUAL[k].ten, D.ren[k].dau, ...D.ren[k].moc.map(v => v[1] || 'tăng')], [m0, ...mr], mb(k), INK, 13, 'b'); q += 3; van('Rèn từ +0 tới +' + N + ' tốn ' + D.Q.map(k => D.ren[k].xu + ' xu (' + QUAL[k].ten + ')').join(', ') + ', và ' + D.ren[1].mai + ' đá mài cho các cấp từ +' + (GEAR_DA + 1) + '.', NAU);
      const cuoiQ = D.Q[D.Q.length - 1]; dau('Lên ' + QUAL[cuoiQ].ten); van('Ngoài rơi ở vùng 3, đêm và Cây Đa, ở lò rèn có thể ghép một món với 2 món cùng bậc bất kỳ chưa ai đeo để lên bậc kế, giữ cấp và thêm dòng phụ nếu chưa đủ ' + SUB_CAP + '.'); for (const k of D.Q.slice(0, -1)) { const c = ghepGia({ q: k }); hg(['3 ' + QUAL[k].ten + ' thành 1 ' + QUAL[k + 1].ten, c.xu + ' xu' + (c.ho ? ', ' + c.ho + ' hổ phách' : '')], [1], mb(k + 1)); } q += 3; van('Mốc ' + MOC_AN.slice(1).join(' và ') + ' ấn đêm tặng một món từ ' + QUAL[4].ten + ' trở lên, loại ngẫu nhiên.', NAU);
      this.ph = q - vy + (this.to ? 4 : 66);
    });
    const sc = this.sp; if (sc.max > 0) { if (sc.y < sc.max - 2) { const g = G.createLinearGradient(0, vy + vh - 26, 0, vy + vh); g.addColorStop(0, 'rgba(248,236,210,0)'); g.addColorStop(1, 'rgba(248,236,210,.95)'); G.fillStyle = g; G.fillRect(X - 1, vy + vh - 26, iw + 8, 26); } const k = vh * vh / this.ph; rr(X + iw + 9.5, vy + (vh - k) * sc.y / sc.max, 5, k, 2.5, '#a58d6b'); }
  }
}
// bảng lọc đồ: Trạng thái mặc, Bậc (đọc động từ QUAL), và Bộ đồ (SETS), kèm đếm khớp và nút Đặt lại
function locDo(m) {
  openModal(sheet(Math.min(W - 18, 566), Math.min(H - 14, 326), 'Lọc đồ', (x, y, w, h) => {
    const f = m.loc, pad = 16, iw = w - pad * 2, zMin = chuMin(12);
    const matchN = S.bag.filter(g => locHop(g, f)).length;
    bh('{kho}' + matchN + '/' + S.bag.length + ' món', x + 26 + tw_('Lọc đồ', 21, 'd'), y + 25, 14.5, '#5d4a48');

    const pill = (id, px, py, pw, ph, label, on, fn, accent) => {
      const dn = isP(id) ? 1.5 : 0;
      rr(px, py + dn, pw, ph, 10, on ? '#fff6dd' : '#ecdcb8', on ? (accent || GOLD) : INK, on ? 3.2 : 1.8);
      if (accent && !on) {
        G.beginPath(); G.arc(px + 10, py + ph / 2 + dn, 4, 0, 7); G.fillStyle = accent; G.fill();
      }
      const txX = accent && !on ? px + pw / 2 + 4 : px + pw / 2;
      tx(label, txX, py + ph / 2 + dn, zMin, on ? (accent ? shade(accent, -.22) : RED) : INK, { al: 'center', max: pw - (accent && !on ? 20 : 10) });
      zone(id, px - 2, py - 2, pw + 4, ph + 4, () => { fn(); m.loai = null; m.sel = null; m.sc.y = 0; sfx('lat'); });
    };

    // 1) Trạng thái mặc: Tất cả / Chưa mặc / Đang mặc
    const y1 = y + 48, h1 = 34;
    tx('Trạng thái', x + pad, y1 + 8, zMin, '#5d4a48', { f: 'x' });
    const macOpts = [[0, 'Tất cả'], [1, 'Chưa mặc'], [2, 'Đang mặc']];
    const mw = (iw - 12) / 3;
    macOpts.forEach(([v, t], i) => {
      pill('lm' + i, x + pad + i * (mw + 6), y1 + 18, mw, h1, t, f.mac === v, () => { f.mac = v; });
    });

    // 2) Bậc đồ: Tất cả + QUAL[1..QUAL_MAX].ten
    const y2 = y1 + 18 + h1 + 8, h2 = 34;
    tx('Bậc đồ', x + pad, y2 + 8, zMin, '#5d4a48', { f: 'x' });
    const qOpts = [[0, 'Tất cả', null], ...Object.keys(QUAL).map(Number).map(q => [q, QUAL[q].ten, QUAL[q].c])];
    const qw = (iw - (qOpts.length - 1) * 5) / qOpts.length;
    qOpts.forEach(([v, t, col], i) => {
      pill('lq' + i, x + pad + i * (qw + 5), y2 + 18, qw, h2, t, f.q === v, () => { f.q = v; }, col);
    });

    // 3) Bộ đồ: Mọi bộ + 6 bộ trong SETS
    const y3 = y2 + 18 + h2 + 8, by = y + h - 46;
    tx('Bộ đồ', x + pad, y3 + 8, zMin, '#5d4a48', { f: 'x' });
    const bOpts = [['', 'Mọi bộ'], ...DO_SETS.map(k => [k, SETS[k].ten])];
    const bw = (iw - (bOpts.length - 1) * 5) / bOpts.length;
    const bhCard = clamp(by - (y3 + 18) - 8, 56, 86);
    bOpts.forEach(([v, t], i) => {
      const X = x + pad + i * (bw + 5), Y = y3 + 18, on = f.bo === v, dn = isP('lb' + i) ? 1.5 : 0;
      rr(X, Y + dn, bw, bhCard, 11, on ? '#fff6dd' : '#ecdcb8', on ? (v ? SETS[v].c : GOLD) : INK, on ? 3.5 : 1.8);
      const ls = t.split(' '), icZ = Math.min(34, bhCard - 12 - ls.length * 13);
      if (v) veBoIcon(v, X + bw / 2, Y + dn + 6 + icZ / 2, icZ, { on: true, cap: 2 });
      else ico(G, 'i_ds', X + (bw - icZ) / 2, Y + dn + 6, icZ);
      ls.forEach((wd, j) => tx(wd, X + bw / 2, Y + dn + icZ + 12 + j * 13, 11.8, on && v ? shade(SETS[v].c, -.22) : INK, { al: 'center', max: bw - 6 }));
      zone('lb' + i, X - 2, Y - 2, bw + 4, bhCard + 4, () => { f.bo = v; m.loai = null; m.sel = null; m.sc.y = 0; sfx('lat'); });
      datTen(v ? 'Bộ ' + t : t);
    });

    // 4) hàng nút đáy: Đặt lại & Xong
    const btnW = (iw - 12) / 2, nl = demLocActive(f);
    btn('loc_rst', x + pad, by, btnW, 38, 'Đặt lại', () => {
      f.bo = ''; f.q = 0; f.mac = 0; f.co = 0;
      if (!m.to) { f.o = ''; m.slot = -1; }
      m.loai = null; m.sel = null; m.sc.y = 0;
      sfx('lat');
    }, { c: '#7b6a5c', size: 14, dis: !nl && !f.o && !f.co, why: 'Đang ở mặc định' });
    btn('loc_ok', x + pad + btnW + 12, by, btnW, 38, 'Xem (' + matchN + ' món)', closeModal, { c: '#3d8b57', size: 14 });
  }));
}
// chọn thú bất kỳ trong kho thú để phối đồ
function chonThuDo(m) {
  const ds = Object.keys(S.own).sort((a, b) => (S.team.includes(b) ? 1 : 0) - (S.team.includes(a) ? 1 : 0) || S.own[b].lv - S.own[a].lv || a.localeCompare(b));
  const sc = { y: 0 };
  openModal(sheet(Math.min(W - 20, 520), Math.min(H - 16, 332), 'Chọn thú để phối đồ', (x, y, w, h) => {
    const pad = 12, gy = y + 48, gh = h - 58, col = Math.max(2, Math.floor((w - pad * 2 + 8) / 148)), cw = (w - pad * 2 - (col - 1) * 8) / col, rh = 52;
    const full = Math.ceil(ds.length / col) * (rh + 6) + 4;
    scrollBox(sc, x + pad, gy, w - pad * 2, gh, full, () => {
      ds.forEach((id, i) => {
        const cx = x + pad + (i % col) * (cw + 8), cy = gy + (i / col | 0) * (rh + 6), o = S.own[id], on = m.con === id, inT = S.team.includes(id);
        rr(cx, cy, cw, rh, 10, on ? '#fff6dd' : '#efe1c0', on ? GOLD : inT ? '#57a84c' : INK, on ? 3.2 : 2);
        mat(id, o.evo, cx + 6, cy + 7, 38, { lw: 2 });
        tx(tenThu(id, o.evo), cx + 50, cy + 17, chuMin(12.8), RED, { max: cw - 56 });
        bh('{cap}' + o.lv + '  {luc}' + lucChienThu(S, id), cx + 50, cy + 37, chuMin(12), INK, { max: cw - 56, goi: 0 });
        zone('ctd' + i, cx - 2, cy - 2, cw + 4, rh + 4, () => { m.con = id; m.thu = {}; closeModal(); sfx('chon'); });
      });
    });
  }));
}
// xem trước phương án Đeo đồ tốt nhất cho 3 con trong đội, đồng ý mới đeo
function xemAutoEquip(m) {
  const p = autoEquipPlan(S);
  if (!p.n) return toast(S.bag.length ? 'Đội đang đeo bộ đồ mạnh nhất rồi' : 'Chưa có món nào để đeo');
  openModal(sheet(Math.min(W - 18, 636), Math.min(H - 14, 326), 'Đeo đồ tốt nhất', (x, y, w, h) => {
    const zMin = chuMin(12), dT = p.tong1 - p.tong0;
    const tR = '{luc}' + p.tong0 + '  ' + p.tong1 + ' (+' + dT + ')';
    bh('{luc}' + p.tong0, x + w - 58 - tw_(' ' + p.tong1 + ' (+' + dT + ')', 14) - 24, y + 25, 14, INK, { al: 'right', goi: 0 });
    muiSang(x + w - 58 - tw_(' ' + p.tong1 + ' (+' + dT + ')', 14) - 10, y + 25, '#8a7460', .8);
    tx(p.tong1 + ' (+' + dT + ')', x + w - 54, y + 25, 14, '#2d6b4f', { al: 'right' });
    const y0 = y + 50, by = y + h - 54, rh = Math.min(68, (by - y0 - 8) / Math.max(1, p.rows.length));
    const gz = Math.min(34, rh - 16), gapG = 4;
    p.rows.forEach((r, idx) => {
      const ry = y0 + idx * (rh + 4), o = S.own[r.id], d = r.lc1 - r.lc0;
      rr(x + 14, ry, w - 28, rh, 11, r.khac ? '#fff6dd' : '#efe1c0', r.khac ? GOLD : '#c9b07c', r.khac ? 2.4 : 1.8);
      const fz = Math.min(40, rh - 10);
      mat(r.id, o.evo, x + 22, ry + (rh - fz) / 2, fz, { lw: 2 });
      const nx = x + 28 + fz, nw = Math.min(108, w * .18);
      tx(tenThu(r.id, o.evo), nx, ry + rh * .38, chuMin(13), RED, { max: nw });
      tx(r.khac ? 'Đổi ' + r.khac + ' món' : 'Giữ nguyên', nx, ry + rh * .72, zMin, r.khac ? '#2d6b4f' : '#5d4a48', { f: 'b', max: nw });
      const gx0 = nx + nw + 8, gy0 = ry + (rh - gz) / 2;
      const ve3 = (gs, base, cmp) => CHO.forEach((sl, k) => {
        const X = base + k * (gz + gapG), g = gs[k], chg = cmp && g !== cmp[k];
        if (g) { oDo(g, X, gy0, gz, chg ? 1 : 0, { mat: 0, sao: 0, r: 7 }); goi(X, gy0, gz, gz, tenLoai(g.o, g.bo) + (g.lv ? ' +' + g.lv : '')); }
        else { rr(X, gy0, gz, gz, 7, 'rgba(236,220,184,.5)'); G.save(); G.setLineDash([4, 3]); rr(X, gy0, gz, gz, 7, null, '#8a7460', 1.6); G.restore(); }
      });
      ve3(r.cu, gx0, null);
      muiSang(gx0 + 3 * (gz + gapG) + 9, ry + rh / 2, '#2d6b4f', .95);
      ve3(r.moi, gx0 + 3 * (gz + gapG) + 22, r.cu);
      const rx = x + w - 22, cD = d > 0 ? '#2d6b4f' : d < 0 ? '#a82f1c' : '#5d4a48';
      tx(r.lc0 + ' > ' + r.lc1, rx, ry + rh * .36, zMin, INK, { al: 'right' });
      tx(d > 0 ? '+' + d + ' lực' : d < 0 ? '−' + (-d) + ' lực' : '0 lực', rx, ry + rh * .72, zMin, cD, { al: 'right' });
    });
    const bw = (w - 40) / 2;
    btn('aun', x + 14, by, bw, 44, 'Huỷ', closeModal, { c: '#7b6a5c', size: 15 });
    btn('auy', x + 26 + bw, by, bw, 44, 'Đồng ý đeo', () => {
      const n = applyAutoEquip(S, p);
      if (m) m.thu = {};
      commit(); closeModal(); if (n) sfx('deo');
      toast('Đã đeo ' + n + ' món, tổng lực đội tăng +' + dT);
    }, { k: 'tot', c: '#3d8b57', size: 15 });
  }));
}
// bán lấy xu hoặc rã lấy đá mài
function boDo(g) {
  const suu = suuTong(S), si = CHO.indexOf(g.o), tot = S.team.map(id => {
    const o = S.own[id], gs0 = gearOf(S, id), th = sucCua(S, id).them, gs1 = gs0.slice(); gs1[si] = g;
    return { id, d: lucChien({ id, lv: o.lv, evo: o.evo, gears: gs1 }, th, suu) - lucChien({ id, lv: o.lv, evo: o.evo, gears: gs0 }, th, suu) };
  }).filter(r => r.d > 0).sort((a, b) => b.d - a.d);
  openModal(sheet(440, tot.length ? 256 : 214, 'Không dùng nữa?', (x, y, w, h) => { oDo(g, x + 20, y + 50, 72, 0, { mat: 0, sao: 0, noi: 1 }); tx(tenLoai(g.o, g.bo) + (g.lv ? ' +' + g.lv : ''), x + 108, y + 64, 17, RED, { max: w - 126 }); saoBac(g.q, x + 108, y + 87, 19, 1); tx('Bán hay rã thì món này mất luôn.', x + 108, y + 110, 13.5, '#5d4a48', { f: 'b', max: w - 124 });
    if (tot.length) {
      const wy = y + 132, r0 = tot[0], fz = 26, fm = tot.length * (fz + 4);
      rr(x + 20, wy, w - 40, 38, 10, '#ffe9b0', '#c98412', 2.2);
      tot.forEach((r, i) => mat(r.id, S.own[r.id].evo, x + 26 + i * (fz + 4), wy + 6, fz, { lw: 1.8 }));
      const loi = tot.length === 1 ? 'Tốt hơn đồ của ' + tenThu(r0.id, S.own[r0.id].evo) + ' (+' + r0.d + ' lực).' : 'Tốt hơn đồ của ' + tenThu(r0.id, S.own[r0.id].evo) + ' (+' + r0.d + ' lực) và ' + (tot.length - 1) + ' thú khác.';
      tx(loi, x + 30 + fm, wy + 19, chuMin(12.5), '#7a4a08', { max: w - 58 - fm });
    } const bw = (w - 50) / 2;
    btn('bd1', x + 20, y + h - 72, bw, 56, 'Bán', () => { S.xu += sellOf(g); S.bag = S.bag.filter(k => k !== g); commit(); closeModal(); toast('+' + sellOf(g) + ' xu'); }, { k: 'xu', chu: 1, so: '+' + sellOf(g), c: '#c98412', size: 17, cau: 'Được ' + sellOf(g) + ' xu' }); btn('bd2', x + 30 + bw, y + h - 72, bw, 56, 'Rã', () => { const n = raGear(S, g); commit(); closeModal(); toast('+' + n + ' đá mài'); }, { k: 'mai', chu: 1, so: '+' + raOf(g), c: '#4d7a8c', size: 17, cau: 'Được ' + raOf(g) + ' đá mài, để nâng món khác từ +' + (GEAR_DA + 1) + ' và đổi dòng phụ' }); }));
}
// lò rèn: nâng cấp, đổi một dòng phụ, ghép lên bậc. Bên trái là món đồ và kho, bên phải là việc đang làm
function ren(g) {
  let tab = 0, dong = 0, moi = null, chon = null, no = '', vua_ = null;
  const m = sheet(700, 316, 'Lò rèn', (x, y, w, h) => {
    const s = SETS[g.bo], lw = 168, X = x + lw + 32, W1 = w - lw - 50, by = y + h - 66, NAU = '#5d4a48', XANH = '#2d6b4f', thieu = c => (c.xu && S.xu < c.xu ? 'Cần ' + c.xu + ' xu, đang có ' + S.xu : c.mai && S.mai < c.mai ? 'Cần ' + c.mai + ' đá mài, đang có ' + S.mai + '. Rã đồ thừa hoặc leo Cây Đa thì có.' : c.ho && S.ho < c.ho ? 'Cần ' + c.ho + ' hổ phách, đang có ' + S.ho : ''), gia = c => [c.xu && c.xu + ' xu', c.mai && c.mai + ' đá mài', c.ho && c.ho + ' hổ phách'].filter(Boolean).join(', ');
    const kho = c => [['xu', S.xu], ['mai', S.mai], ['ho', S.ho]].forEach(([k, v], i) => { const Y = y + h - 105 + i * 30, do_ = c && c[k] > v; rr(x + 28, Y, lw - 28, 26, 13, do_ ? '#f6cfc2' : 'rgba(255,250,235,.7)', do_ ? RED : null, 2); bh('{' + k + '}' + v, x + 36, Y + 13, 16, do_ ? '#a32a1c' : INK); if (c && c[k]) tx('−' + c[k], x + lw - 10, Y + 13, 14, do_ ? '#a32a1c' : NAU, { al: 'right' }); });
    rr(x + 14, y + 48, lw, h - 62, 13, '#ecdcb8', INK, 2); const zi = Math.min(74, h - 236), cx = x + 14 + lw / 2;
    veKhungVat(cx - zi / 2 - 7, y + 53, zi + 14, zi + 8, g.q, QUAL[g.q].c, { c2: s.c, bo: g.bo, noi: 1, ren: g.lv || 0, r: 12, seed: g.id * .7 }, (dy, sc) => {
      G.save(); G.translate(cx, y + 57 + zi / 2 + dy); G.scale(sc, sc); ico(G, doIco(g.o, g.bo), -zi / 2, -zi / 2, zi, s.c); G.restore();
    });
    tx(tenLoai(g.o, g.bo) + ' +' + g.lv, cx, y + 55 + zi + 16, 14.5, RED, { al: 'center', max: lw - 12 }); saoBac(g.q, cx - QUAL_MAX * 16 * .98 / 2, y + 55 + zi + 37, 16, 1);
    hangTab(X, y + 9, [['bua', 'Nâng'], ['doi', 'Đổi dòng'], ['ghep', 'Ghép']].map(([k, t], i) => ({ id: 'rt' + i, k, nk: 'ren_' + k, ten: t, on: tab === i, fn: () => { if (moi) return toast('Chọn giữ dòng cũ hay lấy dòng mới đã'); tab = i; chon = null; no = ''; vua_ = null; } })), { max: W1 - 44, h: 34 }); const q = y + 56, cd = by - q;
    const so1 = (k, v) => bhHK[k](so(v)), cau1 = (k, v) => LINE[k].ten + ' +' + so(v) + '%';
    if (tab === 0) {
      const max = g.lv >= GEAR_CAP, a = gearLines(g)[0], b = max ? null : gearLines(Object.assign({}, g, { lv: g.lv + 1 }))[0], c = { xu: upCost(g), mai: upDa(g) }, t = thieu(c); kho(max ? null : c);
      // dòng chính trước và sau, rồi các dòng phụ
      let q1 = q + 16; const w0 = bh(so1(...a), X, q1, 21, INK, { cau: cau1(...a) }); if (b) { muiSang(X + w0 + 22, q1, '#57a84c', 1.2); tx('+' + so(b[1]) + '%', X + w0 + 42, q1, 21, XANH); }
      if (vua_) { const t = '{' + (vua_[2] ? 'dongm' : 'dongt') + '} ' + so1(vua_[0], gearSub(vua_[1])), n = bhW(t, 15) + 18; rr(X + W1 - n, q1 - 15, n, 30, 15, '#dcebc4', '#57a84c', 2.4); bh(t, X + W1 - n + 9, q1, 15, XANH, { cau: no }); }
      q1 += 21; const cs = (W1 - 8) / 2; g.sub.forEach(([k, v], i) => { const A = X + (i % 2) * (cs + 8), B = q1 + (i / 2 | 0) * 33, on = vua_ && vua_[0] === k, sv = gearSub(v); rr(A, B, cs, 29, 9, on ? '#dcebc4' : '#efe1c0', on ? '#57a84c' : null, 2); bh(so1(k, sv), A + 10, B + 14.5, 16, on ? XANH : INK, { cau: cau1(k, sv) }); });
      // mười hai nấc: tới nấc nào thì được gì, từ nấc nào cần đá mài
      const ty = by - 38 - Math.max(0, (by - 74 - q1 - Math.ceil(g.sub.length / 2) * 33) * .42), nw = W1 / GEAR_CAP; for (let i = 0; i < GEAR_CAP; i++) { const n = i + 1, A = X + i * nw, xong_ = i < g.lv, ke = i === g.lv, moc = n % GEAR_MOC === 0; rr(A + 1.5, ty, nw - 3, 13, 5, xong_ ? GOLD : ke ? '#fff6dd' : '#d9cba6', ke ? '#c98412' : INK, ke ? 3 : 1.8); if (n === GEAR_DA + 1) ico(G, 'mai', A + nw / 2 - 9, ty - 21, 18);
        if (moc) { const them = !xong_ && g.sub.length + (n / GEAR_MOC - Math.floor(g.lv / GEAR_MOC)) <= SUB_CAP; G.save(); if (xong_) G.globalAlpha *= .45; ico(G, xong_ ? 'i_tich' : them ? 'i_dongm' : 'i_dongt', A + nw / 2 - 13, ty - 29, 26); G.restore(); tx('+' + n, A + nw / 2, ty + 22, 12.5, xong_ ? '#a08c66' : INK, { al: 'center' }); goi(A - nw * .5, ty - 32, nw * 2, 62, 'Lên +' + n, xong_ ? 'Đã qua' : them ? 'Có thêm một dòng phụ' : 'Một dòng phụ được tăng', them ? 'i_dongm' : 'i_dongt'); } } goi(X + GEAR_DA * nw, ty - 22, nw, 40, 'Đá mài', 'Từ +' + (GEAR_DA + 1) + ' cần thêm đá mài', 'mai');
      btn('up1', X, by + 2, W1, 52, max ? 'Đã tối đa' : 'Nâng', () => { const o = nangGear(S, g, Math.random); if (!o) return; commit(); sfx('ren'); burst(cx, y + 90, 18, { c: [GOLD, '#fff', s.c], up: 80 }); vua_ = o.length ? o[0] : null; no = o.length ? (o[0][2] ? 'Thêm dòng ' : 'Tăng dòng ') + LINE[o[0][0]].ten + ': +' + so(gearSub(o[0][1])) + '%' : ''; if (no) say(no); }, { k: 'bua', chu: max, c: '#c98412', size: 18, f: 'd', so: max ? '+' + GEAR_CAP : '+' + (g.lv + 1) + '   ' + bhGia(c), cau: max ? null : 'Lên +' + (g.lv + 1) + ', tốn ' + gia(c), dis: max || !!t, why: max ? 'Món này nâng hết rồi' : t });
    } else if (tab === 1) {
      const c = doiGia(g), t = thieu(c); if (!g.sub.length) { kho(); G.save(); G.globalAlpha *= .5; ico(G, 'i_doi', X + W1 / 2 - 34, q + 10, 68); G.restore(); tx('Chưa có dòng phụ', X + W1 / 2, q + 96, 16, NAU, { al: 'center' }); const n = '{bua}+' + (Math.floor(g.lv / GEAR_MOC) + 1) * GEAR_MOC + '   {ghep}'; bh(n, X + W1 / 2, q + 126, 20, INK, { al: 'center', cau: 'Nâng lên +' + (Math.floor(g.lv / GEAR_MOC) + 1) * GEAR_MOC + ' hoặc ghép bậc thì có' }); return; }
      if (moi) { kho(); const bw = (W1 - 34) / 2, B = q + 16, hc = Math.min(96, cd - 34); [[g.sub[dong], 0], [moi, 1]].forEach(([[k, v], n]) => { const A = X + n * (bw + 34), sv = gearSub(v); rr(A, B, bw, hc, 13, n ? '#dcebc4' : '#ecdcb8', n ? '#57a84c' : INK, n ? 3.5 : 2); bh(so1(k, sv), A + bw / 2, B + hc / 2, 22, n ? XANH : INK, { al: 'center', max: bw - 16, cau: (n ? 'Dòng mới: ' : 'Dòng cũ: ') + cau1(k, sv) }); }); muiSang(X + bw + 17, B + hc / 2, '#c98412', 1.3); btn('dc', X, by + 2, bw, 52, 'Giữ cũ', () => { moi = null; m.lock = 0; }, { c: '#7b6a5c', size: 17 }); btn('dm', X + bw + 34, by + 2, bw, 52, 'Lấy mới', () => { g.sub[dong] = moi; moi = null; m.lock = 0; commit(); sfx('deo'); }, { c: '#3d8b57', size: 17 }); return; }
      kho(c); dong = Math.min(dong, g.sub.length - 1); const c2 = (W1 - 10) / 2, n2 = Math.ceil(g.sub.length / 2), hc = Math.min(66, (cd - 22) / n2 - 10), q1 = q + (cd - n2 * (hc + 10)) / 2; g.sub.forEach(([k, v], i) => { const on = i === dong, A = X + (i % 2) * (c2 + 10), B = q1 + (i / 2 | 0) * (hc + 10), sv = gearSub(v); rr(A, B, c2, hc, 12, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 4.5 : 2); bh(so1(k, sv), A + 16, B + hc / 2, 20, INK, { goi: 0, max: c2 - 56 }); if (on) ico(G, 'i_doi', A + c2 - 36, B + hc / 2 - 13, 26); zone('dg' + i, A, B - 2, c2, hc + 4, () => { dong = i; }); datTen(cau1(k, sv), 'Chọn dòng này để đổi'); });
      btn('dd', X, by + 2, W1, 52, 'Đổi dòng này', () => { const k = doiDong(S, g, dong, Math.random); if (!k) return; moi = k; m.lock = 1; commit(); sfx('doi'); }, { k: 'doi', c: '#4d7a8c', size: 18, f: 'd', so: bhGia(c), cau: 'Tốn ' + gia(c) + '. Sau khi đổi, bạn được chọn giữ dòng cũ hoặc lấy dòng mới', dis: !!t, why: t });
    } else {
      if (g.q >= QUAL_MAX) { kho(); saoBac(QUAL_MAX, X + W1 / 2 - QUAL_MAX * 32 * .98 / 2, q + 56, 32); tx('Món này đã ở bậc cao nhất', X + W1 / 2, q + 104, 16, NAU, { al: 'center' }); return; } const l = ghepDuoc(S, g), c = ghepGia(g); kho(c); if (!chon) chon = l.slice(0, 2); chon = chon.filter(k => l.includes(k));
      // món này + hai món cùng bậc = món này lên một bậc
      const z = 54, dv = (W1 - z * 4 - 40) / 3; let A = X; const cong_ = () => { G.lineCap = 'round'; G.lineWidth = 4; G.strokeStyle = '#8a7460'; G.beginPath(); G.moveTo(A + dv / 2 - 7, q + 33); G.lineTo(A + dv / 2 + 7, q + 33); G.moveTo(A + dv / 2, q + 26); G.lineTo(A + dv / 2, q + 40); G.stroke(); A += dv; }; oDo(g, A, q + 6, z, 0, { mat: 0 }); goi(A, q, z, z + 8, 'Món này', 'Giữ nguyên cấp, lên một bậc'); A += z;
      for (const i of [0, 1]) { cong_(); const k = chon[i]; if (k) { oDo(k, A, q + 6, z, 0, { mat: 0 }); G.beginPath(); G.arc(A + z - 3, q + 9, 9, 0, 7); G.fillStyle = RED; G.fill(); G.lineWidth = 2; G.strokeStyle = INK; G.stroke(); G.beginPath(); G.moveTo(A + z - 7, q + 9); G.lineTo(A + z + 1, q + 9); G.lineWidth = 3; G.strokeStyle = '#fff'; G.stroke(); goi(A, q, z, z + 8, tenLoai(k.o, k.bo) + (k.lv ? ' +' + k.lv : ''), 'Ghép xong thì món này mất'); } else { G.save(); G.setLineDash([6, 4]); rr(A, q + 6, z, z, 12, 'rgba(236,220,184,.6)', QUAL[g.q].c, 2.5); G.restore(); for (let j = 0; j < g.q; j++) { G.save(); G.globalAlpha *= .5; ico(G, 'i_bac', A + z / 2 - g.q * 7 + j * 14, q + 25, 14, QUAL[g.q].c); G.restore(); } goi(A, q, z, z + 8, 'Còn thiếu một món bậc ' + QUAL[g.q].ten, 'Phải là món chưa ai đeo'); } A += z; }
      muiSang(A + dv / 2 + 4, q + 33, '#57a84c', 1.4); A += dv + 14;
      veKhungVat(A, q + 6, z, z, g.q + 1, QUAL[g.q + 1].c, { c2: s.c, bo: g.bo, gon: 1, ren: g.lv || 0, r: 12, seed: g.id + 5 }, (dy, sc) => {
        G.save(); G.translate(A + z / 2, q + 6 + z * .4 + dy); G.scale(sc, sc); ico(G, doIco(g.o, g.bo), -z * .34, -z * .34, z * .68, s.c); G.restore();
      });
      for (let j = 0; j <= g.q; j++) ico(G, 'i_bac', A + 3 + j * 12, q + 6 + z - 17, 13, QUAL[g.q + 1].c); goi(A, q, z, z + 8, 'Bậc ' + QUAL[g.q + 1].ten); if (g.sub.length < SUB_CAP) { ico(G, 'i_dongm', A + z - 2, q + 1, 26); goi(A + z - 4, q - 2, 32, 32, 'Thêm một dòng phụ'); }
      tx(l.length < 2 ? 'Mới có ' + l.length + ' món cùng bậc để ghép' : 'Hai món ghép vào sẽ mất.', X, q + 78, 14, l.length < 2 ? RED : '#8e2320', { max: W1 }); const q1 = q + 92, o = 48, cn = Math.floor((W1 + 6) / (o + 6)), hg = by - q1 > 104 ? 2 : 1; l.slice(0, cn * hg).forEach((k, i) => { const a = X + (i % cn) * (o + 6), b = q1 + (i / cn | 0) * (o + 6), on = chon.includes(k); oDo(k, a, b, o, on, { mat: 0 }); zone('gh' + i, a - 3, b - 3, o + 6, o + 6, () => { if (on) chon = chon.filter(v => v !== k); else if (chon.length < 2) chon.push(k); else chon = [chon[1], k]; }); datTen(tenLoai(k.o, k.bo) + (k.lv ? ' +' + k.lv : ''), on ? 'Đang chọn để ghép, chạm để bỏ' : 'Chạm để chọn'); });
      const t = l.length < 2 ? 'Cần thêm 2 món cùng bậc ' + QUAL[g.q].ten + ' chưa ai đeo' : chon.length < 2 ? 'Chọn đủ 2 món để ghép' : thieu(c); btn('gp', X, by + 2, W1, 52, 'Ghép', () => { if (!ghepGear(S, g, chon, Math.random)) return; chon = null; commit(); sfx('ghep'); burst(cx, y + 90, 30, { c: [GOLD, '#fff', QUAL[g.q].c], v: 260 }); toast('Lên bậc ' + QUAL[g.q].ten); }, { k: 'ghep', c: RED, size: 18, f: 'd', so: bhGia(c), cau: 'Thành bậc ' + QUAL[g.q + 1].ten + ', tốn ' + gia(c), dis: !!t, why: t });
    }
  }); openModal(m);
}
