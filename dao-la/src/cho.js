// ===== Phiên Chợ (2D): 4 gian hàng (Quà quê, Tiệm đồ, Bán & Rã, Lò rèn) =====
const CHO_GIA_DO = { 1: 60, 2: 120 }; // Chỉ bán bậc 1 và bậc 2; các bậc 3..5 không bán sẵn
const choGiaDo = q => CHO_GIA_DO[q] || 0;
const choBoMo = s => {
  const tier = Math.min(2, Math.floor(((s && s.clear) || 0) / 4));
  return Object.keys(SETS).filter(k => SETS[k].a <= tier);
};
function choMuaQua(s, k) {
  const d = QUA[k];
  if (!d || s.xu < d.gia || (s.qua[k] || 0) >= QUA_CAP) return false;
  s.xu -= d.gia;
  themQua(s, k, 1);
  return true;
}
function choMuaDo(s, o, bo, q, rnd = Math.random) {
  const gia = choGiaDo(q);
  if (!gia || !SLOT[o] || !SETS[bo] || !choBoMo(s).includes(bo)) return null;
  if (s.bag.length >= BAG_CAP || s.xu < gia) return null;
  s.xu -= gia;
  const mains = SLOT[o].mains, main = mains[Math.floor(rnd() * mains.length)];
  const g = { id: s.gid++, o, bo, q, lv: 0, main, sub: [], m: 0 };
  for (let i = 1; i < q && g.sub.length < SUB_CAP; i++) {
    const sb = rollSub(g, rnd);
    if (sb) g.sub.push(sb);
  }
  s.bag.push(g);
  return g;
}
function choBanNhieu(s, ids) {
  const set = new Set(ids), chon = s.bag.filter(g => set.has(g.id) && !wornBy(s, g.id));
  if (!chon.length) return { n: 0, xu: 0 };
  const xu = chon.reduce((a, g) => a + sellOf(g), 0);
  s.xu += xu;
  s.bag = s.bag.filter(g => !chon.includes(g));
  return { n: chon.length, xu };
}
function choRaNhieu(s, ids) {
  const set = new Set(ids), chon = s.bag.filter(g => set.has(g.id) && !wornBy(s, g.id));
  if (!chon.length) return { n: 0, mai: 0 };
  const mai = chon.reduce((a, g) => a + raOf(g), 0);
  s.mai += mai;
  s.bag = s.bag.filter(g => !chon.includes(g));
  return { n: chon.length, mai };
}

// Vẽ biểu tượng bộ đồ (ưu tiên bản động veBoDong nếu có; toạ độ đầu vào là góc trên-trái như veBo)
function choVeBo(bo, x, y, z, on = true) {
  if (typeof veBoDong === 'function') veBoDong(bo, x + z / 2, y + z / 2, z, { on });
  else veBo(bo, x, y, z);
}

// Phân loại tác dụng Quà quê để lọc nhanh trong gian Quà quê
function choQuaNhom(k) {
  const d = QUA[k];
  if (!d) return '';
  if (d.to === 'e' || d.to === 'E' || d.mat || (d.gay && d.gay.length)) return 'cong';
  if (d.no || (d.cho && d.cho.length)) return 'buff';
  return 'hoi';
}

// Thẻ hiển thị hiệu ứng bộ đồ (2 món & 3 món viết đầy đủ, tự xuống dòng) kèm biểu tượng động lớn
function choVeTheBo(bo, x, y, w, zBo, o = {}) {
  const s = SETS[bo];
  if (!s) return 0;
  const padX = 8, padY = 8, gap = 10;
  const fs = chuMin(12), lh = fs * 1.34;
  const txX = x + padX + zBo + gap;
  const txW = Math.max(80, x + w - txX - padX);
  const t2 = '2 món: ' + s.h2;
  const t3 = '3 món: ' + s.h3;
  const l2 = lines(t2, txW, fs, 'b');
  const l3 = lines(t3, txW, fs, 'b');
  const headH = 19;
  const textH = headH + l2.length * lh + 4 + l3.length * lh;
  const boxH = Math.max(zBo + padY * 2 + 4, textH + padY * 2);

  rr(x, y, w, boxH, 11, '#efe1c0', s.c, 2);
  const bx = x + padX, by = y + (boxH - zBo) / 2;
  rr(bx - 2, by - 2, zBo + 4, zBo + 4, 10, '#fff6dd', s.c, 1.8);
  choVeBo(bo, bx, by, zBo, true);

  const mauTieu = s.c === '#4fa79b' ? '#256c63' : shade(s.c, -.22);
  const tieu = o.tieu || ('Bộ ' + s.ten);
  tx(tieu, txX, y + padY + 8, chuMin(13), mauTieu, { max: txW });
  let yy = y + padY + headH;
  const c2 = o.dem != null && o.dem >= 2 ? '#236647' : '#2d5a46';
  const c3 = o.dem != null && o.dem >= 3 ? '#236647' : '#3f4b44';
  l2.forEach(l => { tx(l, txX, yy + lh * .5, fs, c2, { f: 'b' }); yy += lh; });
  yy += 4;
  l3.forEach(l => { tx(l, txX, yy + lh * .5, fs, c3, { f: 'b' }); yy += lh; });
  return boxH;
}

// Một bảng xác nhận duy nhất dùng chung cho Mua, Bán và Rã
function choXacNhan({ tieu, veHinhFn, ten, dong, okTen, okMau, okSo, fn }) {
  openModal(sheet(440, 224, tieu, (x, y, w, h) => {
    if (veHinhFn) veHinhFn(x + 20, y + 52, 68);
    const txX = veHinhFn ? x + 102 : x + 20, txW = w - (txX - x) - 18;
    tx(ten, txX, y + 66, 17, RED, { max: txW });
    let q = y + 88;
    for (const d of dong || []) {
      if (d.bh) bh(d.bh, txX, q, 15, d.c || INK, { max: txW, goi: 0 });
      else tx(d.t, txX, q, 13.5, d.c || '#4b3a3c', { f: 'b', max: txW });
      q += 22;
    }
    const bw = (w - 50) / 2, by = y + h - 62;
    btn('no', x + 20, by, bw, 46, 'Huỷ', closeModal, { c: '#7b6a5c', size: 15.5 });
    btn('yes', x + 30 + bw, by, bw, 46, okTen, () => { closeModal(); fn(); }, { c: okMau || '#3d8b57', size: 15.5, so: okSo || '' });
  }));
}

const CHO_SAP_QUA = ['Mặc định', 'Giá ↑', 'Giá ↓', 'Tên'];
const CHO_SAP_DO = ['Mặc định', 'Giá ↑', 'Giá ↓', 'Bộ'];
const CHO_SAP_BAN = ['Bậc ↑', 'Bậc ↓', 'Cấp ↑', 'Giá ↓'];
const CHO_SAP_REN = ['Bậc ↓', 'Cấp ↓', 'Đang mặc', 'Bộ'];

class ChoScr {
  constructor(tab = 0, opt = null) {
    opt = opt || {};
    this.name = 'cho';
    let t = clamp(tab | 0, 0, 3);
    if (opt.ren) t = 3;
    else if (t === 2 && opt.gId && !opt.ban) t = 3; // tương thích lối gọi cũ từ mục Đồ -> Rèn
    else if (t === 1 && opt.gId && !opt.mua) t = 2; // tương thích lối gọi cũ từ mục Đồ -> Bán
    else if (t === 0 && opt.loai && opt.loai !== 'qua' && SLOT[opt.loai]) t = 1;
    this.tab = clamp(t, 0, 3);
    this.ve = opt.ve || null;
    this.sc = { y: 0 };
    this.sr = { y: 0 };

    // Gian 0: Quà quê
    this.quaTab = 'all'; // 'all' | 'chua' | 'co'
    this.quaSap = 0; // 0 Mặc định, 1 Giá ↑, 2 Giá ↓, 3 Tên
    this.quaLoc = { nhom: '', duXu: 0 }; // nhom: '' | 'hoi' | 'buff' | 'cong'
    this.quaChon = (opt.loai === 'qua' && opt.chon && QUA[opt.chon]) ? opt.chon : Q_IDS[0];

    // Gian 1: Tiệm đồ
    this.doO = (opt.loai && SLOT[opt.loai]) ? opt.loai : ''; // '' | 'vong' | 'ao' | 'guoc'
    this.doSap = 0; // 0 Mặc định, 1 Giá ↑, 2 Giá ↓, 3 Bộ
    this.doLoc = { bo: '', q: 0, chiMo: 0 }; // q: 0 | 1 | 2
    const bo0 = (opt.chon && SETS[opt.chon]) ? opt.chon : (choBoMo(S)[0] || Object.keys(SETS)[0]);
    this.doChon = (this.doO || 'vong') + ':' + bo0 + ':1';

    // Gian 2: Bán & Rã
    this.banO = ''; // '' | 'vong' | 'ao' | 'guoc'
    this.banSap = 0; // 0 Bậc ↑, 1 Bậc ↓, 2 Cấp ↑, 3 Giá ↓
    this.banQ = 0; // 0 tất cả, 1..5 theo bậc
    this.banBo = '';
    this.banChuaMac = 0;
    this.banSet = new Set();
    this.banXem = null;
    if (opt.gId && this.tab === 2) {
      const g = S.bag.find(k => k.id === opt.gId);
      if (g) { this.banXem = g.id; if (!wornBy(S, g.id)) this.banSet.add(g.id); }
    }

    // Gian 3: Lò rèn
    this.renO = ''; // '' | 'vong' | 'ao' | 'guoc'
    this.renSap = 0; // 0 Bậc ↓, 1 Cấp ↓, 2 Đang mặc, 3 Bộ
    this.renQ = 0; // 0 tất cả, 1..5
    this.renBo = '';
    this.renDangMac = 0;
    this.renChuaMax = 0;
    this.renId = opt.gId || null;
    this.renTab = 0; // 0 Nâng, 1 Đổi dòng, 2 Ghép
    this.renDong = 0;
    this.renMoi = null;
    this.renChon = null;
    this.renVua = null;
    this.renNo = '';
  }

  doiTab(t) {
    if (this.renMoi) return toast('Chọn giữ dòng cũ hay lấy dòng mới trước');
    if (this.tab === t) return;
    this.tab = clamp(t | 0, 0, 3);
    this.sc.y = 0;
    this.sr.y = 0;
    this.renVua = null;
    this.renChon = null;
  }

  draw() {
    drawScene(G, 'nom', 0, 0, W, H);
    G.fillStyle = 'rgba(12,47,58,.78)';
    G.fillRect(0, 0, W, H);
    const rx = thanh('Phiên Chợ', this.ve ? () => go(this.ve()) : null, ['xu', 'ho', 'mai']);
    if (!this.ve) fab.cur = 'cho';
    const xTab = (this.ve ? 52 : 16) + tw_('Phiên Chợ', 18, 'd') + 10;
    hangTab(xTab, 3, [
      { id: 'ct0', k: 'tui', ten: 'Quà quê', tat: 'Quà', on: this.tab === 0, fn: () => this.doiTab(0) },
      { id: 'ct1', k: 'do', ten: 'Tiệm đồ', tat: 'Tiệm đồ', on: this.tab === 1, fn: () => this.doiTab(1) },
      { id: 'ct2', k: 'ban_', ten: 'Bán & Rã', tat: 'Bán/Rã', on: this.tab === 2, fn: () => this.doiTab(2) },
      { id: 'ct3', k: 'bua', ten: 'Lò rèn', tat: 'Lò rèn', on: this.tab === 3, fn: () => this.doiTab(3) },
    ], { h: 34, max: Math.max(180, rx - xTab - 8) });

    const x0 = 10, y0 = 48, h0 = H - y0 - 8;
    const pw = clamp(W * .43, 316, 444), L = W - pw - 10, gw = L - x0 - 10;
    if (this.tab === 0) this.veQua(x0, y0, gw, h0, L, pw);
    else if (this.tab === 1) this.veTiemDo(x0, y0, gw, h0, L, pw);
    else if (this.tab === 2) this.veBan(x0, y0, gw, h0, L, pw);
    else this.veRen(x0, y0, gw, h0, L, pw);
  }

  // Khuôn chung cho ô hàng: cùng cỡ, hình, tên, giá/nhãn cùng vị trí
  luoiKich(gw) {
    const col = Math.max(3, Math.floor((gw + 8) / 98));
    const cw = (gw - (col - 1) * 8) / col;
    const ch = clamp(cw * 1.1, 86, 112);
    return { col, cw, ch };
  }

  // Dải nút lọc/sắp xếp gọn ở trên cột trái (vùng chạm khít khung để không chồng lấn)
  chip(id, x, y, w, h, label, on, fn, o = {}) {
    const dn = isP(id) ? 1.5 : 0;
    const bg = on ? (o.bgOn || '#fff6dd') : (o.bg || '#234a56');
    const bd = on ? (o.bdOn || GOLD) : (o.v || INK);
    rr(x, y + dn, w, h, 8.5, bg, bd, on ? 2.8 : 1.8);
    if (o.ic) {
      const iz = Math.min(16, h - 9);
      ico(G, o.ic, x + 5, y + (h - iz) / 2 + dn, iz, o.tint);
      tx(label, x + 8 + iz, y + h / 2 + dn, chuMin(12), on ? (o.cOn || INK) : (o.c || '#f2e8cf'), { f: 'b', max: w - iz - 12 });
    } else {
      tx(label, x + w / 2, y + h / 2 + dn, chuMin(12), on ? (o.cOn || INK) : (o.c || '#f2e8cf'), { al: 'center', f: 'b', max: w - 8 });
    }
    zone(id, x, y, w, h, fn, { ten: o.ten || label, cau: o.cau });
  }

  // Dải sub-tab 4 ô đồ dùng chung cho Tiệm đồ, Bán & Rã, Lò rèn
  veSubO(prefix, x0, y0, gw, rh, cur, onPick) {
    const tabs = [['', 'Tất cả'], ['vong', 'Vòng'], ['ao', 'Áo'], ['guoc', 'Guốc']];
    const gap = 5, tw = (gw - gap * (tabs.length - 1)) / tabs.length;
    tabs.forEach(([k, t], i) => {
      this.chip(prefix + (k || 'all'), x0 + i * (tw + gap), y0, tw, rh, t, cur === k, () => onPick(k), { ic: k || null, tint: k ? '#e8d3a8' : null });
    });
  }

  // ---- GIAN 0: QUÀ QUÊ ----
  demLocQua() { return (this.quaLoc.nhom ? 1 : 0) + (this.quaLoc.duXu ? 1 : 0); }

  moLocQua() {
    openModal(sheet(480, 236, 'Lọc Quà quê', (x, y, w, h) => {
      const pad = 16, iw = w - pad * 2;
      tx('Công dụng', x + pad, y + 54, 13.5, '#5d4a48');
      const nhoms = [['', 'Tất cả'], ['hoi', 'Hồi & Khiên'], ['buff', 'Nộ & Tăng lực'], ['cong', 'Đánh địch']];
      const nw = (iw - 15) / 4;
      nhoms.forEach(([k, t], i) => {
        const cx = x + pad + i * (nw + 5), on = this.quaLoc.nhom === k;
        rr(cx, y + 66, nw, 34, 9, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 3 : 1.8);
        tx(t, cx + nw / 2, y + 83, chuMin(12), INK, { al: 'center', f: 'b', max: nw - 8 });
        zone('lqn_' + (k || 'all'), cx, y + 66, nw, 34, () => { this.quaLoc.nhom = k; this.sc.y = 0; });
      });

      tx('Khả năng mua', x + pad, y + 116, 13.5, '#5d4a48');
      const muas = [[0, 'Mọi giá'], [1, 'Đủ xu mua ngay']];
      const mw = (iw - 8) / 2;
      muas.forEach(([v, t], i) => {
        const cx = x + pad + i * (mw + 8), on = this.quaLoc.duXu === v;
        rr(cx, y + 128, mw, 34, 9, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 3 : 1.8);
        tx(t, cx + mw / 2, y + 145, chuMin(12.2), INK, { al: 'center', f: 'b', max: mw - 10 });
        zone('lqm_' + v, cx, y + 128, mw, 34, () => { this.quaLoc.duXu = v; this.sc.y = 0; });
      });

      const bw = (iw - 12) / 2, by = y + h - 52;
      btn('lq_rst', x + pad, by, bw, 40, 'Đặt lại', () => { this.quaLoc = { nhom: '', duXu: 0 }; this.sc.y = 0; }, { c: '#7b6a5c', size: 14.5 });
      btn('lq_ok', x + pad + bw + 12, by, bw, 40, 'Xong', closeModal, { c: '#3d8b57', size: 14.5 });
    }));
  }

  veQua(x0, y0, gw, h0, L, pw) {
    const rh1 = H >= 440 ? 32 : 28, rh2 = H >= 440 ? 30 : 26;
    const y2 = y0 + rh1 + 5, gy = y2 + rh2 + 5, gh = h0 - (gy - y0);

    // Hàng 1: Trạng thái Quà quê (Tất cả | Chưa mua | Đã có)
    const tabs = [['all', 'Tất cả'], ['chua', 'Chưa mua'], ['co', 'Đã có']];
    const gap1 = 5, tw1 = (gw - gap1 * 2) / 3;
    tabs.forEach(([k, t], i) => {
      this.chip('cqf_' + k, x0 + i * (tw1 + gap1), y0, tw1, rh1, t, this.quaTab === k, () => {
        if (this.quaTab !== k) { this.quaTab = k; this.sc.y = 0; }
      });
    });

    // Hàng 2: Sắp xếp + Lọc (+ Xoá lọc khi đang lọc)
    const nLoc = this.demLocQua();
    const gap2 = 5;
    const wRst = nLoc ? Math.min(78, gw * .2) : 0;
    const wRem = gw - (nLoc ? wRst + gap2 : 0) - gap2;
    const wSap = Math.round(wRem * .55), wLoc = wRem - wSap;
    this.chip('cqs', x0, y2, wSap, rh2, 'Sắp: ' + CHO_SAP_QUA[this.quaSap], this.quaSap > 0, () => {
      this.quaSap = (this.quaSap + 1) % CHO_SAP_QUA.length;
      this.sc.y = 0;
      sfx('lat');
    }, { bg: '#214854', cau: 'Đổi thứ tự sắp xếp Quà quê' });
    this.chip('cql', x0 + wSap + gap2, y2, wLoc, rh2, nLoc ? 'Lọc (' + nLoc + ')' : 'Lọc', nLoc > 0, () => this.moLocQua(), { ic: 'i_loc', bg: '#2b6a78', cau: 'Lọc theo công dụng và số xu hiện có' });
    if (nLoc) {
      this.chip('cqr', x0 + wSap + gap2 + wLoc + gap2, y2, wRst, rh2, 'Đặt lại', false, () => {
        this.quaLoc = { nhom: '', duXu: 0 };
        this.sc.y = 0;
      }, { bg: '#6e584e' });
    }

    // Lọc & sắp xếp danh sách Quà quê
    let ds = Q_IDS.filter(k => {
      const co = S.qua[k] || 0, d = QUA[k];
      if (this.quaTab === 'chua' && co > 0) return false;
      if (this.quaTab === 'co' && co <= 0) return false;
      if (this.quaLoc.nhom && choQuaNhom(k) !== this.quaLoc.nhom) return false;
      if (this.quaLoc.duXu && (S.xu < d.gia || co >= QUA_CAP)) return false;
      return true;
    });
    if (this.quaSap === 1) ds.sort((a, b) => QUA[a].gia - QUA[b].gia || Q_IDS.indexOf(a) - Q_IDS.indexOf(b));
    else if (this.quaSap === 2) ds.sort((a, b) => QUA[b].gia - QUA[a].gia || Q_IDS.indexOf(a) - Q_IDS.indexOf(b));
    else if (this.quaSap === 3) ds.sort((a, b) => QUA[a].ten.localeCompare(QUA[b].ten, 'vi'));

    if (ds.length && !ds.includes(this.quaChon)) this.quaChon = ds[0];
    if (!ds.length) this.quaChon = null;

    const { col, cw, ch } = this.luoiKich(gw);
    const padT = 5, full = Math.max(40, padT + Math.ceil(ds.length / col) * (ch + 8) + 6);
    scrollBox(this.sc, x0, gy, gw, gh, full, () => {
      if (!ds.length) {
        tx('Không có món Quà quê nào khớp bộ lọc.', x0 + 6, gy + 20, 13.5, '#dfeeee', { f: 'b', max: gw - 12 });
        return;
      }
      ds.forEach((k, i) => {
        const cx = x0 + (i % col) * (cw + 8), cy = gy + padT + (i / col | 0) * (ch + 8), on = this.quaChon === k;
        const d = QUA[k], co = S.qua[k] || 0, iz = Math.min(cw * .54, ch * .48);
        veKhungVat(cx, cy, cw, ch, bacQua(k), mauQua(k), { c2: QUA_STYLE[k].c2, on, gon: 1, chu: 1, r: 11, seed: Q_IDS.indexOf(k) + 1 }, (dy) => {
          ico(G, k, cx + (cw - iz) / 2, cy + 7 + dy, iz);
        });
        if (on) rr(cx, cy, cw, ch, 11, null, GOLD, 3.5);
        if (co > 0) tx('×' + co, cx + cw - 6, cy + 12, 12.5, INK, { al: 'right', out: '#fff6dd', ow: 3 });
        tx(d.ten, cx + cw / 2, cy + ch - 30, chuMin(12), INK, { al: 'center', max: cw - 8 });
        bh('{xu}' + d.gia, cx + cw / 2, cy + ch - 13, 13.5, S.xu >= d.gia ? '#7a4a08' : '#a32a1c', { al: 'center', goi: 0, max: cw - 8 });
        zone('cmi_' + k, cx, cy, cw, ch, () => { this.quaChon = k; this.sr.y = 0; sfx('chon', { v: .5 }); }, { ten: d.ten, cau: d.gia + ' xu' });
      });
    });

    // Bảng phải: chi tiết Quà quê + nút Xem 3D + nút Mua
    panel(L, y0, pw, h0);
    const pad = 12, iw = pw - pad * 2, bhBtn = 46, by = this.ve ? y0 + h0 - bhBtn - 8 : Math.min(y0 + h0 - bhBtn - 8, oFab().y + 4);
    const fabW = this.ve ? 0 : 68, btnW = iw - fabW, zMin = chuMin(12.2);

    if (!this.quaChon || !QUA[this.quaChon]) {
      tx('Không có món nào đang chọn.', L + pad, y0 + 26, 14.5, '#5d4a48', { max: iw });
      if (this.quaTab !== 'all' || nLoc) {
        btn('cq_bo', L + pad, y0 + 50, Math.min(160, iw), 42, 'Xoá bộ lọc', () => {
          this.quaTab = 'all'; this.quaLoc = { nhom: '', duXu: 0 }; this.sc.y = 0;
        }, { c: '#2b6a78', size: 14 });
      }
      return;
    }

    const k = this.quaChon, d = QUA[k], co = S.qua[k] || 0, iz = 60;
    veKhungVat(L + pad, y0 + 10, iz, iz, bacQua(k), mauQua(k), { c2: QUA_STYLE[k].c2, noi: 1, r: 12, seed: 3 }, (dy, sc) => {
      G.save(); G.translate(L + pad + iz / 2, y0 + 10 + iz / 2 + dy); G.scale(sc, sc); ico(G, k, -iz * .38, -iz * .38, iz * .76); G.restore();
    });
    const nx = L + pad + iz + 10, nw = L + pw - pad - nx;
    tx(d.ten, nx, y0 + 22, 16, RED, { max: nw });
    bh('{tui} Đang có: ' + co + '/' + QUA_CAP, nx, y0 + 42, zMin, '#4b3a3c', { max: nw, goi: 0 });
    bh('{xu}' + d.gia, nx, y0 + 62, 15, '#7a4a08', { max: nw, goi: 0 });
    const q = y0 + iz + 18;
    scrollBox(this.sr, L + pad, q, iw, Math.max(40, by - 8 - q), this.sr.full || 120, () => {
      let yy = q;
      yy += para(moHT(d) + '.', L + pad, yy, iw, 13.5, INK, { lh: 18 }) + 6;
      yy += para(d.ta, L + pad, yy, iw, 12.8, '#5d4a48', { lh: 17 }) + 6;
      const me = Object.keys(ME).filter(id => ME[id] === k && S.own[id]);
      if (me.length) {
        tx('Thú mê món này:', L + pad, yy + 8, zMin, '#8e2320'); yy += 18;
        me.slice(0, 6).forEach((id, idx) => mat(id, S.own[id].evo, L + pad + idx * 32, yy, 28, { lw: 1.8 }));
        yy += 34;
      }
      this.sr.full = yy - q + 4;
    });
    const it = S.xu < d.gia, day = co >= QUA_CAP, dis = it || day;
    const why = it ? 'Cần ' + d.gia + ' xu, đang có ' + S.xu : 'Kho đầy món này rồi';
    const wXem = clamp(Math.round(btnW * .38), 86, 126), wMua = btnW - wXem - 8;
    btn('cm_xem', L + pad, by, wXem, bhBtn, wXem >= 104 ? 'Xem 3D' : 'Xem', () => go(new XemHTScr(k, () => this)), { k: 'vua', chu: 1, c: '#2b6a78', size: 14.5, cau: 'Xem trước hiệu ứng 3D của ' + d.ten + ' trên sân đấu' });
    btn('cm_mua', L + pad + wXem + 8, by, wMua, bhBtn, 'Mua', () => {
      choXacNhan({
        tieu: 'Xác nhận mua',
        veHinhFn: (x, y, z) => { rr(x, y, z, z, 12, '#fff6dd', mauQua(k), 2.5); ico(G, k, x + 8, y + 8, z - 16); },
        ten: d.ten,
        dong: [{ t: moHT(d) }, { bh: 'Giá: {xu}' + d.gia + '   (còn {xu}' + (S.xu - d.gia) + ')', c: '#7a4a08' }],
        okTen: 'Mua ngay',
        okMau: '#3d8b57',
        okSo: '{xu}' + d.gia,
        fn: () => { if (choMuaQua(S, k)) { commit(); sfx('xu'); toast('+1 ' + d.ten); } },
      });
    }, { k: 'cho', c: '#3d8b57', size: 15.5, so: '{xu}' + d.gia, dis, why });
  }

  // ---- GIAN 1: TIỆM ĐỒ ----
  demLocDo() { return (this.doLoc.bo ? 1 : 0) + (this.doLoc.q ? 1 : 0) + (this.doLoc.chiMo ? 1 : 0); }

  moLocDo() {
    openModal(sheet(540, 272, 'Lọc Tiệm đồ', (x, y, w, h) => {
      const pad = 16, iw = w - pad * 2;
      tx('Bậc đồ & trạng thái', x + pad, y + 50, 13, '#5d4a48');
      const qOpts = [[0, 'Mọi bậc'], [1, QUAL[1].ten], [2, QUAL[2].ten]];
      const wMo = Math.min(138, iw * .3), gap = 6, qw = (iw - wMo - gap * 3) / 3;
      qOpts.forEach(([q, t], i) => {
        const cx = x + pad + i * (qw + gap), on = this.doLoc.q === q;
        rr(cx, y + 62, qw, 32, 9, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 3 : 1.8);
        tx(t, cx + qw / 2, y + 78, chuMin(12), q ? shade(QUAL[q].c, -.2) : INK, { al: 'center', f: 'b', max: qw - 8 });
        zone('ldq_' + q, cx, y + 62, qw, 32, () => { this.doLoc.q = q; this.sc.y = 0; });
      });
      const mx = x + pad + iw - wMo, onMo = !!this.doLoc.chiMo;
      rr(mx, y + 62, wMo, 32, 9, onMo ? '#dcebc4' : '#ecdcb8', onMo ? '#3d8b57' : INK, onMo ? 3 : 1.8);
      tx('Chỉ bộ đã mở', mx + wMo / 2, y + 78, chuMin(12), onMo ? '#235e3e' : INK, { al: 'center', f: 'b', max: wMo - 8 });
      zone('ldm', mx, y + 62, wMo, 32, () => { this.doLoc.chiMo = this.doLoc.chiMo ? 0 : 1; this.sc.y = 0; });

      tx('Bộ trang bị', x + pad, y + 108, 13, '#5d4a48');
      const bos = [['', 'Mọi bộ'], ...Object.keys(SETS).map(k => [k, SETS[k].ten])];
      const bwBo = (iw - (bos.length - 1) * 5) / bos.length, bhBo = 72;
      bos.forEach(([k, t], i) => {
        const cx = x + pad + i * (bwBo + 5), cy = y + 120, on = this.doLoc.bo === k;
        rr(cx, cy, bwBo, bhBo, 10, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 3.5 : 1.8);
        const iz = Math.min(34, bwBo - 10);
        if (k) choVeBo(k, cx + (bwBo - iz) / 2, cy + 5, iz, on);
        else ico(G, 'i_ds', cx + (bwBo - iz) / 2, cy + 5, iz);
        const ls = t.split(' ');
        ls.forEach((p, j) => tx(p, cx + bwBo / 2, cy + 46 + j * 12.5, chuMin(11.5), INK, { al: 'center', max: bwBo - 6 }));
        zone('ldb_' + (k || 'all'), cx, cy, bwBo, bhBo, () => { this.doLoc.bo = k; this.sc.y = 0; });
      });

      const bw = (iw - 12) / 2, by = y + h - 50;
      btn('ld_rst', x + pad, by, bw, 40, 'Đặt lại', () => { this.doLoc = { bo: '', q: 0, chiMo: 0 }; this.sc.y = 0; }, { c: '#7b6a5c', size: 14.5 });
      btn('ld_ok', x + pad + bw + 12, by, bw, 40, 'Xong', closeModal, { c: '#3d8b57', size: 14.5 });
    }));
  }

  veTiemDo(x0, y0, gw, h0, L, pw) {
    const rh1 = H >= 440 ? 32 : 28, rh2 = H >= 440 ? 30 : 26;
    const y2 = y0 + rh1 + 5, gy = y2 + rh2 + 5, gh = h0 - (gy - y0);
    const boMo = choBoMo(S), slots = Object.keys(SLOT), sets = Object.keys(SETS);

    // Hàng 1: Sub-tabs ô đồ (Tất cả | Vòng | Áo | Guốc)
    this.veSubO('cdf_', x0, y0, gw, rh1, this.doO, k => {
      if (this.doO !== k) { this.doO = k; this.sc.y = 0; }
    });

    // Hàng 2: Sắp xếp + Lọc (+ Đặt lại khi có bộ lọc)
    const nLoc = this.demLocDo();
    const gap2 = 5;
    const wRst = nLoc ? Math.min(78, gw * .2) : 0;
    const wRem = gw - (nLoc ? wRst + gap2 : 0) - gap2;
    const wSap = Math.round(wRem * .55), wLoc = wRem - wSap;
    this.chip('cds', x0, y2, wSap, rh2, 'Sắp: ' + CHO_SAP_DO[this.doSap], this.doSap > 0, () => {
      this.doSap = (this.doSap + 1) % CHO_SAP_DO.length;
      this.sc.y = 0;
      sfx('lat');
    }, { bg: '#214854', cau: 'Đổi thứ tự sắp xếp Tiệm đồ' });
    this.chip('cdl', x0 + wSap + gap2, y2, wLoc, rh2, nLoc ? 'Lọc (' + nLoc + ')' : 'Lọc', nLoc > 0, () => this.moLocDo(), { ic: 'i_loc', bg: '#2b6a78', cau: 'Lọc theo bộ trang bị và bậc đồ' });
    if (nLoc) {
      this.chip('cdr', x0 + wSap + gap2 + wLoc + gap2, y2, wRst, rh2, 'Đặt lại', false, () => {
        this.doLoc = { bo: '', q: 0, chiMo: 0 };
        this.sc.y = 0;
      }, { bg: '#6e584e' });
    }

    // Dựng danh sách mặt hàng (ô × bộ × bậc 1..2)
    const ds = [];
    const slotList = this.doO ? [this.doO] : slots;
    const setList = this.doLoc.bo ? [this.doLoc.bo] : sets;
    const qList = this.doLoc.q ? [this.doLoc.q] : [1, 2];
    for (const bo of setList) {
      const mo = boMo.includes(bo);
      if (this.doLoc.chiMo && !mo) continue;
      for (const o of slotList) {
        for (const q of qList) {
          ds.push({ key: o + ':' + bo + ':' + q, o, bo, q, mo, gia: choGiaDo(q) });
        }
      }
    }
    if (this.doSap === 0) {
      ds.sort((a, b) => (b.mo ? 1 : 0) - (a.mo ? 1 : 0) || SETS[a.bo].a - SETS[b.bo].a || sets.indexOf(a.bo) - sets.indexOf(b.bo) || slots.indexOf(a.o) - slots.indexOf(b.o) || a.q - b.q);
    } else if (this.doSap === 1) {
      ds.sort((a, b) => a.gia - b.gia || (b.mo ? 1 : 0) - (a.mo ? 1 : 0) || sets.indexOf(a.bo) - sets.indexOf(b.bo) || slots.indexOf(a.o) - slots.indexOf(b.o));
    } else if (this.doSap === 2) {
      ds.sort((a, b) => b.gia - a.gia || (b.mo ? 1 : 0) - (a.mo ? 1 : 0) || sets.indexOf(a.bo) - sets.indexOf(b.bo) || slots.indexOf(a.o) - slots.indexOf(b.o));
    } else {
      ds.sort((a, b) => SETS[a.bo].ten.localeCompare(SETS[b.bo].ten, 'vi') || slots.indexOf(a.o) - slots.indexOf(b.o) || a.q - b.q);
    }

    let sel = ds.find(it => it.key === this.doChon) || ds[0] || null;
    this.doChon = sel ? sel.key : null;

    const { col, cw, ch } = this.luoiKich(gw);
    const padT = 5, full = Math.max(40, padT + Math.ceil(ds.length / col) * (ch + 8) + 6);
    scrollBox(this.sc, x0, gy, gw, gh, full, () => {
      if (!ds.length) {
        tx('Không có món đồ nào khớp bộ lọc.', x0 + 6, gy + 20, 13.5, '#dfeeee', { f: 'b', max: gw - 12 });
        return;
      }
      ds.forEach((it, i) => {
        const cx = x0 + (i % col) * (cw + 8), cy = gy + padT + (i / col | 0) * (ch + 8);
        const s = SETS[it.bo], on = sel && sel.key === it.key, iz = Math.min(cw * .44, ch * .4);
        veKhungVat(cx, cy, cw, ch, it.q, QUAL[it.q].c, { c2: s.c, bo: it.bo, on, gon: 1, chu: 1, tat: !it.mo, r: 11, seed: i + 20 }, (dy) => {
          G.save(); if (!it.mo) G.globalAlpha = .45;
          ico(G, doIco(it.o, it.bo), cx + (cw - iz) / 2, cy + 14 + dy, iz, s.c);
          G.restore();
        });
        if (on) rr(cx, cy, cw, ch, 11, null, GOLD, 3.6);
        if (!it.mo) ico(G, 'khoa', cx + cw - 20, cy + 4, 16);
        else saoBac(it.q, cx + 6, cy + 12, 10.5);
        tx(this.doO ? s.ten : tenLoai(it.o, it.bo), cx + cw / 2, cy + ch - 30, chuMin(11.8), it.mo ? INK : '#6d6256', { al: 'center', max: cw - 8 });
        bh(it.mo ? '{xu}' + it.gia : '{khoa}' + AREAS[s.a].tat, cx + cw / 2, cy + ch - 13, 12.8, !it.mo ? '#6d6256' : S.xu >= it.gia ? '#7a4a08' : '#a32a1c', { al: 'center', goi: 0, max: cw - 8 });
        zone('cdi_' + it.o + '_' + it.bo + '_' + it.q, cx, cy, cw, ch, () => {
          this.doChon = it.key;
          this.sr.y = 0;
          sfx('chon', { v: .5 });
        }, { ten: tenLoai(it.o, it.bo), cau: it.mo ? 'Bậc ' + QUAL[it.q].ten + ' · ' + it.gia + ' xu' : 'Mở ở ' + AREAS[s.a].ten });
      });
    });

    // Bảng phải: chi tiết món đồ + thẻ bộ đồ (biểu tượng động lớn 48-52px + đủ chữ 2 món & 3 món) + nút Mua
    panel(L, y0, pw, h0);
    const pad = 12, iw = pw - pad * 2, bhBtn = 46, by = this.ve ? y0 + h0 - bhBtn - 8 : Math.min(y0 + h0 - bhBtn - 8, oFab().y + 4);
    const fabW = this.ve ? 0 : 68, btnW = iw - fabW, zMin = chuMin(12.2);

    if (!sel) {
      tx('Không có món đồ nào đang chọn.', L + pad, y0 + 26, 14.5, '#5d4a48', { max: iw });
      if (this.doO || nLoc) {
        btn('cd_bo', L + pad, y0 + 50, Math.min(160, iw), 42, 'Xoá bộ lọc', () => {
          this.doO = ''; this.doLoc = { bo: '', q: 0, chiMo: 0 }; this.sc.y = 0;
        }, { c: '#2b6a78', size: 14 });
      }
      return;
    }

    const { o: loai, bo, q, gia, mo } = sel, s = SETS[bo], iz = 56;
    veKhungVat(L + pad, y0 + 10, iz, iz, q, QUAL[q].c, { c2: s.c, bo, noi: 1, tat: !mo, r: 12, seed: 7 }, (dy, sc) => {
      G.save(); G.translate(L + pad + iz / 2, y0 + 10 + iz / 2 + dy); G.scale(sc, sc); ico(G, doIco(loai, bo), -iz * .38, -iz * .38, iz * .76, s.c); G.restore();
    });
    const nx = L + pad + iz + 10, nw = L + pw - pad - nx;
    tx(tenLoai(loai, bo), nx, y0 + 21, 15.5, RED, { max: nw });
    saoBac(q, nx, y0 + 40, 14);
    tx('Bậc ' + QUAL[q].ten, nx + q * 14 + 6, y0 + 40, zMin, shade(QUAL[q].c, -.2), { max: nw - q * 14 - 6 });
    bh('{kho} ' + S.bag.length + '/' + BAG_CAP + '   {xu}' + gia, nx, y0 + 58, 13.5, '#4b3a3c', { max: nw, goi: 0 });

    const yy0 = y0 + iz + 18;
    const zBo = H >= 440 ? 52 : 48; // 46–54px biểu tượng động lớn
    scrollBox(this.sr, L + pad, yy0, iw, Math.max(40, by - 8 - yy0), this.sr.full || 180, () => {
      let yy = yy0;
      const mn = SLOT[loai].mains.map(m => LINE[m].ten + ' +' + so(gearLines({ main: m, q, lv: 0, sub: [] })[0][1]) + '%').join(' hoặc ');
      yy += para('Dòng chính: ' + mn + '.', L + pad, yy, iw, 12.8, INK, { lh: 17 }) + 3;
      yy += para((q > 1 ? 'Có sẵn ' + (q - 1) + ' dòng phụ ngẫu nhiên.' : 'Chưa có dòng phụ ban đầu (mở thêm khi rèn +3).'), L + pad, yy, iw, 12.3, '#5d4a48', { lh: 16.5 }) + 6;
      if (!mo) yy += para('Mở khi tới ' + AREAS[s.a].ten + '.', L + pad, yy, iw, 12.8, '#8e2320', { lh: 16.5 }) + 6;
      yy += choVeTheBo(bo, L + pad, yy, iw, zBo) + 6;
      this.sr.full = yy - yy0 + 4;
    });

    const it = S.xu < gia, day = S.bag.length >= BAG_CAP, dis = !mo || it || day;
    const why = !mo ? 'Chưa mở vùng ' + AREAS[s.a].ten : day ? 'Kho đồ đầy (' + BAG_CAP + '/' + BAG_CAP + ')' : 'Cần ' + gia + ' xu, đang có ' + S.xu;
    btn('cm_mua', L + pad, by, btnW, bhBtn, 'Mua', () => {
      choXacNhan({
        tieu: 'Xác nhận mua',
        veHinhFn: (x, y, z) => {
          veKhungVat(x, y, z, z, q, QUAL[q].c, { c2: s.c, bo, gon: 1, r: 12, seed: 7 }, () => {
            ico(G, doIco(loai, bo), x + 9, y + 9, z - 18, s.c);
          });
        },
        ten: tenLoai(loai, bo) + ' (bậc ' + QUAL[q].ten + ')',
        dong: [{ t: 'Dòng chính & dòng phụ ra ngẫu nhiên theo bậc ' + QUAL[q].ten + '.' }, { bh: 'Giá: {xu}' + gia + '   (còn {xu}' + (S.xu - gia) + ')', c: '#7a4a08' }],
        okTen: 'Mua ngay',
        okMau: '#3d8b57',
        okSo: '{xu}' + gia,
        fn: () => {
          const g = choMuaDo(S, loai, bo, q, Math.random);
          if (g) { commit(); sfx('xu'); toast('Đã mua ' + tenLoai(g.o, g.bo) + ' (bậc ' + QUAL[g.q].ten + ')'); }
        },
      });
    }, { k: 'cho', c: '#3d8b57', size: 16, so: '{xu}' + gia, dis, why });
  }

  // ---- GIAN 2: BÁN & RÃ ----
  demLocBan() { return (this.banQ ? 1 : 0) + (this.banBo ? 1 : 0) + (this.banChuaMac ? 1 : 0); }

  moLocBan() {
    openModal(sheet(560, 296, 'Lọc Bán & Rã', (x, y, w, h) => {
      const pad = 16, iw = w - pad * 2;
      tx('Bậc đồ', x + pad, y + 50, 13, '#5d4a48');
      const qLabels = [[0, 'Tất cả'], ...Object.keys(QUAL).map(Number).map(q => [q, QUAL[q].ten])];
      const qw = (iw - (qLabels.length - 1) * 5) / qLabels.length;
      qLabels.forEach(([q, t], i) => {
        const cx = x + pad + i * (qw + 5), on = this.banQ === q;
        rr(cx, y + 62, qw, 32, 9, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 3 : 1.8);
        tx(t, cx + qw / 2, y + 78, chuMin(12), q ? shade(QUAL[q].c, -.2) : INK, { al: 'center', f: 'b', max: qw - 6 });
        zone('lbq_' + q, cx, y + 62, qw, 32, () => { this.banQ = q; this.sc.y = 0; });
      });

      tx('Bộ trang bị', x + pad, y + 108, 13, '#5d4a48');
      const bos = [['', 'Mọi bộ'], ...Object.keys(SETS).map(k => [k, SETS[k].ten])];
      const bwBo = (iw - (bos.length - 1) * 5) / bos.length, bhBo = 66;
      bos.forEach(([k, t], i) => {
        const cx = x + pad + i * (bwBo + 5), cy = y + 120, on = this.banBo === k;
        rr(cx, cy, bwBo, bhBo, 10, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 3.5 : 1.8);
        const iz = Math.min(30, bwBo - 10);
        if (k) choVeBo(k, cx + (bwBo - iz) / 2, cy + 4, iz, on);
        else ico(G, 'i_ds', cx + (bwBo - iz) / 2, cy + 4, iz);
        t.split(' ').forEach((p, j) => tx(p, cx + bwBo / 2, cy + 42 + j * 12, chuMin(11.4), INK, { al: 'center', max: bwBo - 6 }));
        zone('lbb_' + (k || 'all'), cx, cy, bwBo, bhBo, () => { this.banBo = k; this.sc.y = 0; });
      });

      const onCm = !!this.banChuaMac;
      rr(x + pad, y + 196, iw, 34, 9, onCm ? '#dcebc4' : '#ecdcb8', onCm ? '#3d8b57' : INK, onCm ? 3 : 1.8);
      tx('Chỉ hiện đồ chưa mặc', x + pad + iw / 2, y + 213, chuMin(12.5), onCm ? '#235e3e' : INK, { al: 'center', f: 'b' });
      zone('lbcm', x + pad, y + 196, iw, 34, () => { this.banChuaMac = this.banChuaMac ? 0 : 1; this.sc.y = 0; });

      const bw = (iw - 12) / 2, by = y + h - 48;
      btn('lb_rst', x + pad, by, bw, 38, 'Đặt lại', () => { this.banQ = 0; this.banBo = ''; this.banChuaMac = 0; this.sc.y = 0; }, { c: '#7b6a5c', size: 14.5 });
      btn('lb_ok', x + pad + bw + 12, by, bw, 38, 'Xong', closeModal, { c: '#3d8b57', size: 14.5 });
    }));
  }

  veBan(x0, y0, gw, h0, L, pw) {
    // Dọn id đã không còn trong kho hoặc đang đeo
    for (const id of [...this.banSet]) {
      if (!S.bag.some(g => g.id === id) || wornBy(S, id)) this.banSet.delete(id);
    }
    const rh1 = H >= 440 ? 32 : 28, rh2 = H >= 440 ? 30 : 26;
    const y2 = y0 + rh1 + 5, gy = y2 + rh2 + 5, gh = h0 - (gy - y0);

    // Hàng 1: Sub-tabs ô đồ (Tất cả | Vòng | Áo | Guốc)
    this.veSubO('cbf_', x0, y0, gw, rh1, this.banO, k => {
      if (this.banO !== k) { this.banO = k; this.sc.y = 0; }
    });

    // Lọc & sắp xếp đồ trong kho
    const bag = S.bag.filter(g => {
      if (this.banO && g.o !== this.banO) return false;
      if (this.banQ && g.q !== this.banQ) return false;
      if (this.banBo && g.bo !== this.banBo) return false;
      if (this.banChuaMac && wornBy(S, g.id)) return false;
      return true;
    });
    if (this.banSap === 0) bag.sort((a, b) => (wornBy(S, a.id) ? 1 : 0) - (wornBy(S, b.id) ? 1 : 0) || a.q - b.q || a.lv - b.lv || a.id - b.id);
    else if (this.banSap === 1) bag.sort((a, b) => b.q - a.q || b.lv - a.lv || b.id - a.id);
    else if (this.banSap === 2) bag.sort((a, b) => a.lv - b.lv || a.q - b.q || a.id - b.id);
    else bag.sort((a, b) => sellOf(b) - sellOf(a) || b.q - a.q || b.id - a.id);

    // Hàng 2: Sắp xếp + Lọc + Chọn nhanh bậc 1, bậc 2 + Bỏ chọn
    const nLoc = this.demLocBan(), gap2 = 4, avail = gw - gap2 * 4;
    const wSap = Math.round(avail * .235);
    const wLoc = Math.round(avail * .17);
    const wQ1 = Math.round(avail * .225);
    const wQ2 = Math.round(avail * .19);
    const wClr = avail - wSap - wLoc - wQ1 - wQ2;
    let bx = x0;
    this.chip('cbs', bx, y2, wSap, rh2, 'Sắp: ' + CHO_SAP_BAN[this.banSap], this.banSap > 0, () => {
      this.banSap = (this.banSap + 1) % CHO_SAP_BAN.length;
      this.sc.y = 0;
      sfx('lat');
    }, { bg: '#214854', cau: 'Đổi thứ tự sắp xếp' });
    bx += wSap + gap2;
    this.chip('cbl', bx, y2, wLoc, rh2, nLoc ? 'Lọc (' + nLoc + ')' : 'Lọc', nLoc > 0, () => this.moLocBan(), { ic: 'i_loc', bg: '#2b6a78', cau: 'Lọc theo bậc, bộ và trạng thái mặc' });
    bx += wLoc + gap2;
    const chonBac = q => {
      const dsQ = bag.filter(g => g.q === q && !wornBy(S, g.id));
      if (!dsQ.length) return toast('Không có món ' + QUAL[q].ten + ' chưa mặc trong danh sách');
      dsQ.forEach(g => this.banSet.add(g.id));
      this.banXem = dsQ[dsQ.length - 1].id;
      sfx('lat');
      toast('Đã chọn ' + dsQ.length + ' món ' + QUAL[q].ten);
    };
    const q1Has = bag.some(g => g.q === 1 && !wornBy(S, g.id) && this.banSet.has(g.id));
    const q2Has = bag.some(g => g.q === 2 && !wornBy(S, g.id) && this.banSet.has(g.id));
    this.chip('cb_q1', bx, y2, wQ1, rh2, 'Đồ ' + QUAL[1].ten, q1Has, () => chonBac(1), { bg: '#2e5561', cOn: shade(QUAL[1].c, -.2), cau: 'Chọn nhanh toàn bộ đồ ' + QUAL[1].ten + ' chưa mặc' });
    bx += wQ1 + gap2;
    this.chip('cb_q2', bx, y2, wQ2, rh2, 'Đồ ' + QUAL[2].ten, q2Has, () => chonBac(2), { bg: '#2e5561', cOn: shade(QUAL[2].c, -.2), cau: 'Chọn nhanh toàn bộ đồ ' + QUAL[2].ten + ' chưa mặc' });
    bx += wQ2 + gap2;
    this.chip('cb_clr', bx, y2, wClr, rh2, 'Bỏ chọn', false, () => {
      if (this.banSet.size) { this.banSet.clear(); sfx('lat'); }
    }, { bg: '#6e584e', cau: 'Bỏ chọn toàn bộ các món đang đánh dấu' });

    const { col, cw, ch } = this.luoiKich(gw);
    const padT = 5, full = Math.max(40, padT + Math.ceil(bag.length / col) * (ch + 8) + 6);
    scrollBox(this.sc, x0, gy, gw, gh, full, () => {
      if (!bag.length) {
        tx('Không có món đồ nào trong bộ lọc này.', x0 + 6, gy + 20, 13.5, '#dfeeee', { f: 'b', max: gw - 12 });
        return;
      }
      bag.forEach((g, i) => {
        const cx = x0 + (i % col) * (cw + 8), cy = gy + padT + (i / col | 0) * (ch + 8);
        const wBy = wornBy(S, g.id), on = this.banSet.has(g.id), s = SETS[g.bo], iz = Math.min(cw * .44, ch * .41);
        veKhungVat(cx, cy, cw, ch, g.q, QUAL[g.q].c, { c2: s.c, bo: g.bo, on, gon: 1, chu: 1, tat: !!wBy, ren: g.lv || 0, r: 11, seed: g.id * .7 }, (dy) => {
          G.save(); if (wBy) G.globalAlpha = .5;
          ico(G, doIco(g.o, g.bo), cx + (cw - iz) / 2, cy + 15 + dy, iz, s.c);
          G.restore();
        });
        if (on) rr(cx, cy, cw, ch, 11, null, GOLD, 3.8);
        saoBac(g.q, cx + 5, cy + 11, 10.5);
        if (g.lv) tx('+' + g.lv, cx + cw - 5, cy + 11, 12, RED, { al: 'right', out: '#fff', ow: 3 });
        if (wBy) {
          mat(wBy, S.own[wBy].evo, cx + cw - 24, cy + 20, 20, { lw: 1.6 });
          ico(G, 'khoa', cx + 4, cy + 20, 15);
        } else if (on) {
          tick(cx + cw - 21, cy + 20, 18);
        }
        tx(s.ten, cx + cw / 2, cy + ch - 30, chuMin(11.8), wBy ? '#6d6256' : INK, { al: 'center', max: cw - 8 });
        bh(wBy ? 'Đang đeo' : '{xu}' + sellOf(g) + ' {mai}' + raOf(g), cx + cw / 2, cy + ch - 13, 12, wBy ? '#8e2320' : '#4b3a3c', { al: 'center', goi: 0, max: cw - 6 });
        zone('cbi_' + g.id, cx, cy, cw, ch, () => {
          this.banXem = g.id;
          if (wBy) return toast('Đang có ' + tenThu(wBy, S.own[wBy].evo) + ' đeo, tháo ra trước');
          if (on) this.banSet.delete(g.id); else this.banSet.add(g.id);
          sfx('chon', { v: .5 });
        }, { ten: tenLoai(g.o, g.bo) + (g.lv ? ' +' + g.lv : ''), cau: wBy ? 'Đang đeo, không thể chọn' : 'Bán +' + sellOf(g) + ' xu · Rã +' + raOf(g) + ' đá mài' });
      });
    });

    // Bảng phải: tổng số món đã chọn, tiền nhận & 2 nút Bán / Rã
    panel(L, y0, pw, h0);
    const pad = 12, iw = pw - pad * 2, bhBtn = 46, by = this.ve ? y0 + h0 - bhBtn - 8 : Math.min(y0 + h0 - bhBtn - 8, oFab().y + 4);
    const fabW = this.ve ? 0 : 68, rowW = iw - fabW, zMin = chuMin(12.2);
    const chon = S.bag.filter(g => this.banSet.has(g.id) && !wornBy(S, g.id));
    const tongXu = chon.reduce((a, g) => a + sellOf(g), 0);
    const tongMai = chon.reduce((a, g) => a + raOf(g), 0);

    tx('Đã chọn: ' + chon.length + ' món', L + pad, y0 + 20, 16, RED, { max: iw });
    const bw2 = (iw - 8) / 2, ySum = y0 + 36;
    rr(L + pad, ySum, bw2, 46, 10, '#fff6dd', '#c98412', 2);
    tx('Bán nhận', L + pad + bw2 / 2, ySum + 14, zMin, '#7a4a08', { al: 'center' });
    bh('{xu}+' + tongXu, L + pad + bw2 / 2, ySum + 33, 15.5, '#7a4a08', { al: 'center', goi: 0 });
    rr(L + pad + bw2 + 8, ySum, bw2, 46, 10, '#e3eff2', '#4d7a8c', 2);
    tx('Rã nhận', L + pad + bw2 + 8 + bw2 / 2, ySum + 14, zMin, '#2b5560', { al: 'center' });
    bh('{mai}+' + tongMai, L + pad + bw2 + 8 + bw2 / 2, ySum + 33, 15.5, '#2b5560', { al: 'center', goi: 0 });

    const yDet = ySum + 56, hDet = Math.max(40, by - 8 - yDet);
    scrollBox(this.sr, L + pad, yDet, iw, hDet, this.sr.full || 90, () => {
      let yy = yDet;
      if (chon.length) {
        const dem = {};
        for (const g of chon) dem[g.q] = (dem[g.q] || 0) + 1;
        const tBac = Object.keys(dem).map(Number).sort((a, b) => a - b).map(q => dem[q] + ' món ' + QUAL[q].ten).join(' · ');
        tx(tBac, L + pad, yy + 10, 13, '#4b3a3c', { f: 'b', max: iw }); yy += 24;
      }
      const gx = S.bag.find(g => g.id === this.banXem) || chon[chon.length - 1] || null;
      if (gx) {
        const l = gearLines(gx), b = bhDo(gx), rows = Math.ceil(l.length / 2);
        const hBox = 28 + rows * 20 + 8;
        rr(L + pad, yy, iw, hBox, 10, '#efe1c0', '#c9b07c', 1.6);
        tx(tenLoai(gx.o, gx.bo) + (gx.lv ? ' +' + gx.lv : ''), L + pad + 8, yy + 14, 13.5, RED, { max: iw - 90 });
        saoBac(gx.q, L + pad + iw - 8 - gx.q * 12, yy + 14, 12);
        const cw2 = (iw - 16) / 2;
        l.forEach(([k, v], idx) => {
          bh(b[idx], L + pad + 8 + (idx % 2) * cw2, yy + 32 + (idx / 2 | 0) * 20, zMin, INK, { max: cw2 - 4, goi: 0 });
        });
        yy += hBox + 6;
      } else {
        yy += para('Chọn đồ thừa ở bên trái để bán lấy xu hoặc rã lấy đá mài.', L + pad, yy + 4, iw, 13, '#5d4a48', { lh: 17.5 }) + 4;
      }
      this.sr.full = yy - yDet + 4;
    });

    const wBtn = (rowW - 8) / 2, dis = !chon.length, why = 'Chưa chọn món nào';
    btn('br_ban', L + pad, by, wBtn, bhBtn, 'Bán', () => {
      choXacNhan({
        tieu: 'Xác nhận bán',
        ten: 'Bán ' + chon.length + ' món đồ?',
        dong: [{ t: 'Các món đã chọn sẽ mất vĩnh viễn.' }, { bh: 'Nhận ngay: {xu}+' + tongXu, c: '#7a4a08' }],
        okTen: 'Bán ngay',
        okMau: '#c98412',
        okSo: '{xu}+' + tongXu,
        fn: () => {
          const r = choBanNhieu(S, chon.map(g => g.id));
          if (r.n) { this.banSet.clear(); commit(); sfx('xu'); toast('Đã bán ' + r.n + ' món: +' + r.xu + ' xu'); }
        },
      });
    }, { k: 'xu', c: '#c98412', size: 15, so: chon.length ? '+' + tongXu : '', dis, why });
    btn('br_ra', L + pad + wBtn + 8, by, wBtn, bhBtn, 'Rã', () => {
      choXacNhan({
        tieu: 'Xác nhận rã',
        ten: 'Rã ' + chon.length + ' món đồ?',
        dong: [{ t: 'Các món đã chọn sẽ mất vĩnh viễn.' }, { bh: 'Nhận ngay: {mai}+' + tongMai, c: '#2b5560' }],
        okTen: 'Rã ngay',
        okMau: '#4d7a8c',
        okSo: '{mai}+' + tongMai,
        fn: () => {
          const r = choRaNhieu(S, chon.map(g => g.id));
          if (r.n) { this.banSet.clear(); commit(); sfx('ren'); toast('Đã rã ' + r.n + ' món: +' + r.mai + ' đá mài'); }
        },
      });
    }, { k: 'mai', c: '#4d7a8c', size: 15, so: chon.length ? '+' + tongMai : '', dis, why });
  }

  // ---- GIAN 3: LÒ RÈN ----
  demLocRen() { return (this.renQ ? 1 : 0) + (this.renBo ? 1 : 0) + (this.renDangMac ? 1 : 0) + (this.renChuaMax ? 1 : 0); }

  moLocRen() {
    if (this.renMoi) return toast('Chọn giữ dòng cũ hay lấy dòng mới trước');
    openModal(sheet(560, 296, 'Lọc Lò rèn', (x, y, w, h) => {
      const pad = 16, iw = w - pad * 2;
      tx('Bậc đồ', x + pad, y + 50, 13, '#5d4a48');
      const qLabels = [[0, 'Tất cả'], ...Object.keys(QUAL).map(Number).map(q => [q, QUAL[q].ten])];
      const qw = (iw - (qLabels.length - 1) * 5) / qLabels.length;
      qLabels.forEach(([q, t], i) => {
        const cx = x + pad + i * (qw + 5), on = this.renQ === q;
        rr(cx, y + 62, qw, 32, 9, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 3 : 1.8);
        tx(t, cx + qw / 2, y + 78, chuMin(12), q ? shade(QUAL[q].c, -.2) : INK, { al: 'center', f: 'b', max: qw - 6 });
        zone('lrq_' + q, cx, y + 62, qw, 32, () => { this.renQ = q; this.sc.y = 0; });
      });

      tx('Bộ trang bị', x + pad, y + 108, 13, '#5d4a48');
      const bos = [['', 'Mọi bộ'], ...Object.keys(SETS).map(k => [k, SETS[k].ten])];
      const bwBo = (iw - (bos.length - 1) * 5) / bos.length, bhBo = 66;
      bos.forEach(([k, t], i) => {
        const cx = x + pad + i * (bwBo + 5), cy = y + 120, on = this.renBo === k;
        rr(cx, cy, bwBo, bhBo, 10, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 3.5 : 1.8);
        const iz = Math.min(30, bwBo - 10);
        if (k) choVeBo(k, cx + (bwBo - iz) / 2, cy + 4, iz, on);
        else ico(G, 'i_ds', cx + (bwBo - iz) / 2, cy + 4, iz);
        t.split(' ').forEach((p, j) => tx(p, cx + bwBo / 2, cy + 42 + j * 12, chuMin(11.4), INK, { al: 'center', max: bwBo - 6 }));
        zone('lrb_' + (k || 'all'), cx, cy, bwBo, bhBo, () => { this.renBo = k; this.sc.y = 0; });
      });

      const tw2 = (iw - 8) / 2;
      const onDm = !!this.renDangMac, onCm = !!this.renChuaMax;
      rr(x + pad, y + 196, tw2, 34, 9, onDm ? '#dcebc4' : '#ecdcb8', onDm ? '#3d8b57' : INK, onDm ? 3 : 1.8);
      tx('Đang mặc', x + pad + tw2 / 2, y + 213, chuMin(12.2), onDm ? '#235e3e' : INK, { al: 'center', f: 'b' });
      zone('lrdm', x + pad, y + 196, tw2, 34, () => { this.renDangMac = this.renDangMac ? 0 : 1; this.sc.y = 0; });

      rr(x + pad + tw2 + 8, y + 196, tw2, 34, 9, onCm ? '#dcebc4' : '#ecdcb8', onCm ? '#3d8b57' : INK, onCm ? 3 : 1.8);
      tx('Chưa max cấp (+' + GEAR_CAP + ')', x + pad + tw2 + 8 + tw2 / 2, y + 213, chuMin(12.2), onCm ? '#235e3e' : INK, { al: 'center', f: 'b', max: tw2 - 10 });
      zone('lrcm', x + pad + tw2 + 8, y + 196, tw2, 34, () => { this.renChuaMax = this.renChuaMax ? 0 : 1; this.sc.y = 0; });

      const bw = (iw - 12) / 2, by = y + h - 48;
      btn('lr_rst', x + pad, by, bw, 38, 'Đặt lại', () => { this.renQ = 0; this.renBo = ''; this.renDangMac = 0; this.renChuaMax = 0; this.sc.y = 0; }, { c: '#7b6a5c', size: 14.5 });
      btn('lr_ok', x + pad + bw + 12, by, bw, 38, 'Xong', closeModal, { c: '#3d8b57', size: 14.5 });
    }));
  }

  veRen(x0, y0, gw, h0, L, pw) {
    const rh1 = H >= 440 ? 32 : 28, rh2 = H >= 440 ? 30 : 26;
    const y2 = y0 + rh1 + 5, gy = y2 + rh2 + 5, gh = h0 - (gy - y0);

    // Hàng 1: Sub-tabs ô đồ (Tất cả | Vòng | Áo | Guốc)
    this.veSubO('crf_', x0, y0, gw, rh1, this.renO, k => {
      if (this.renMoi) return toast('Chọn giữ dòng cũ hay lấy dòng mới trước');
      if (this.renO !== k) { this.renO = k; this.sc.y = 0; }
    });

    // Hàng 2: Sắp xếp + Lọc (+ Đặt lại khi đang lọc)
    const nLoc = this.demLocRen(), gap2 = 5;
    const wRst = nLoc ? Math.min(78, gw * .2) : 0;
    const wRem = gw - (nLoc ? wRst + gap2 : 0) - gap2;
    const wSap = Math.round(wRem * .55), wLoc = wRem - wSap;
    this.chip('crs', x0, y2, wSap, rh2, 'Sắp: ' + CHO_SAP_REN[this.renSap], this.renSap > 0, () => {
      if (this.renMoi) return toast('Chọn giữ dòng cũ hay lấy dòng mới trước');
      this.renSap = (this.renSap + 1) % CHO_SAP_REN.length;
      this.sc.y = 0;
      sfx('lat');
    }, { bg: '#214854', cau: 'Đổi thứ tự sắp xếp Lò rèn' });
    this.chip('crl', x0 + wSap + gap2, y2, wLoc, rh2, nLoc ? 'Lọc (' + nLoc + ')' : 'Lọc', nLoc > 0, () => this.moLocRen(), { ic: 'i_loc', bg: '#2b6a78', cau: 'Lọc theo bậc, bộ, đang mặc và chưa max cấp' });
    if (nLoc) {
      this.chip('crr', x0 + wSap + gap2 + wLoc + gap2, y2, wRst, rh2, 'Đặt lại', false, () => {
        if (this.renMoi) return toast('Chọn giữ dòng cũ hay lấy dòng mới trước');
        this.renQ = 0; this.renBo = ''; this.renDangMac = 0; this.renChuaMax = 0;
        this.sc.y = 0;
      }, { bg: '#6e584e' });
    }

    // Lọc & sắp xếp đồ để rèn
    const bag = S.bag.filter(g => {
      if (this.renO && g.o !== this.renO) return false;
      if (this.renQ && g.q !== this.renQ) return false;
      if (this.renBo && g.bo !== this.renBo) return false;
      if (this.renDangMac && !wornBy(S, g.id)) return false;
      if (this.renChuaMax && g.lv >= GEAR_CAP) return false;
      return true;
    });
    if (this.renSap === 0) bag.sort((a, b) => b.q - a.q || b.lv - a.lv || b.id - a.id);
    else if (this.renSap === 1) bag.sort((a, b) => b.lv - a.lv || b.q - a.q || b.id - a.id);
    else if (this.renSap === 2) bag.sort((a, b) => (wornBy(S, b.id) ? 1 : 0) - (wornBy(S, a.id) ? 1 : 0) || b.q - a.q || b.lv - a.lv || b.id - a.id);
    else bag.sort((a, b) => SETS[a.bo].ten.localeCompare(SETS[b.bo].ten, 'vi') || b.q - a.q || b.lv - a.lv || b.id - a.id);

    let g = S.bag.find(k => k.id === this.renId);
    if (!this.renMoi && (!g || !bag.includes(g))) {
      g = bag[0] || null;
      this.renId = g ? g.id : null;
      this.renChon = null;
      this.renVua = null;
      this.sr.y = 0;
    }

    const { col, cw, ch } = this.luoiKich(gw);
    const padT = 5, full = Math.max(40, padT + Math.ceil(bag.length / col) * (ch + 8) + 6);
    scrollBox(this.sc, x0, gy, gw, gh, full, () => {
      if (!bag.length) {
        tx(S.bag.length ? 'Không có món đồ nào khớp bộ lọc.' : 'Chưa có món đồ nào để rèn.', x0 + 6, gy + 20, 13.5, '#dfeeee', { f: 'b', max: gw - 12 });
        return;
      }
      bag.forEach((it, i) => {
        const cx = x0 + (i % col) * (cw + 8), cy = gy + padT + (i / col | 0) * (ch + 8);
        const on = g && it.id === g.id, s = SETS[it.bo], wBy = wornBy(S, it.id), iz = Math.min(cw * .44, ch * .41);
        veKhungVat(cx, cy, cw, ch, it.q, QUAL[it.q].c, { c2: s.c, bo: it.bo, on, gon: 1, chu: 1, ren: it.lv || 0, r: 11, seed: it.id * .7 }, (dy) => {
          ico(G, doIco(it.o, it.bo), cx + (cw - iz) / 2, cy + 15 + dy, iz, s.c);
        });
        if (on) rr(cx, cy, cw, ch, 11, null, GOLD, 3.8);
        saoBac(it.q, cx + 5, cy + 11, 10.5);
        if (it.lv) tx('+' + it.lv, cx + cw - 5, cy + 11, 12, RED, { al: 'right', out: '#fff', ow: 3 });
        if (wBy) mat(wBy, S.own[wBy].evo, cx + cw - 24, cy + 20, 20, { lw: 1.6 });
        tx(s.ten, cx + cw / 2, cy + ch - 30, chuMin(11.8), INK, { al: 'center', max: cw - 8 });
        tx((it.lv ? 'Bậc ' + QUAL[it.q].ten + ' +' + it.lv : QUAL[it.q].ten), cx + cw / 2, cy + ch - 13, 11.8, shade(QUAL[it.q].c, -.2), { al: 'center', f: 'b', max: cw - 8 });
        zone('cri_' + it.id, cx, cy, cw, ch, () => {
          if (this.renMoi) return toast('Chọn giữ dòng cũ hay lấy dòng mới trước');
          this.renId = it.id; this.renChon = null; this.renVua = null; this.sr.y = 0; sfx('chon', { v: .5 });
        }, { ten: tenLoai(it.o, it.bo) + (it.lv ? ' +' + it.lv : '') });
      });
    });

    // Bảng phải: Lò rèn cho món g + thẻ bộ đồ lớn (46–50px) với đầy đủ 2 món & 3 món
    panel(L, y0, pw, h0);
    const pad = 12, X = L + pad, W1 = pw - pad * 2, NAU = '#5d4a48', XANH = '#2d6b4f';
    if (!g) {
      tx(S.bag.length ? 'Không có món đồ nào khớp bộ lọc.' : 'Chưa có món đồ nào.', X, y0 + 26, 14.5, NAU, { max: W1 });
      if (S.bag.length && (this.renO || nLoc)) {
        btn('cr_bo', X, y0 + 50, Math.min(160, W1), 42, 'Xoá bộ lọc', () => {
          this.renO = ''; this.renQ = 0; this.renBo = ''; this.renDangMac = 0; this.renChuaMax = 0; this.sc.y = 0;
        }, { c: '#2b6a78', size: 14 });
      }
      return;
    }

    const s = SETS[g.bo], wBy = wornBy(S, g.id);
    const demBo = wBy ? gearOf(S, wBy).filter(k => k && k.bo === g.bo).length : null;
    const tieuBo = wBy ? 'Bộ ' + s.ten + ' (' + demBo + '/3 đang mặc)' : 'Bộ ' + s.ten;
    const zBo = H >= 440 ? 50 : 46; // 44–52px biểu tượng động lớn

    const bhBtn = 46, by = this.ve ? y0 + h0 - bhBtn - 8 : Math.min(y0 + h0 - bhBtn - 8, oFab().y + 4);
    const fabW = this.ve ? 0 : 68, btnW = W1 - fabW;
    const thieu = c => (c.xu && S.xu < c.xu ? 'Cần ' + c.xu + ' xu, đang có ' + S.xu : c.mai && S.mai < c.mai ? 'Cần ' + c.mai + ' đá mài, đang có ' + S.mai : c.ho && S.ho < c.ho ? 'Cần ' + c.ho + ' hổ phách, đang có ' + S.ho : '');
    const giaT = c => [c.xu && c.xu + ' xu', c.mai && c.mai + ' đá mài', c.ho && c.ho + ' hổ phách'].filter(Boolean).join(', ');
    const so1 = (k, v) => bhHK[k](so(v)), cau1 = (k, v) => LINE[k].ten + ' +' + so(v) + '%';

    // Đầu bảng: hình món + tên + sao + 3 tab con lò rèn
    const hepR = H < 440, izH = hepR ? 38 : 44, yTabR = y0 + (hepR ? 49 : 56), hTabR = hepR ? 28 : 30;
    oDo(g, X, y0 + 7, izH, 0, { mat: 0, sao: 0, r: 9 });
    tx(tenLoai(g.o, g.bo) + (g.lv ? ' +' + g.lv : ''), X + izH + 8, y0 + (hepR ? 17 : 20), 15, RED, { max: W1 - izH - 12 });
    saoBac(g.q, X + izH + 8, y0 + (hepR ? 35 : 40), hepR ? 13 : 14, 1);
    hangTab(X, yTabR, [
      { id: 'rt0', k: 'bua', ten: 'Nâng', on: this.renTab === 0, fn: () => { if (this.renMoi) return toast('Chọn giữ cũ hay lấy mới trước'); this.renTab = 0; this.renChon = null; this.renVua = null; this.sr.y = 0; } },
      { id: 'rt1', k: 'doi', ten: 'Đổi dòng', on: this.renTab === 1, fn: () => { if (this.renMoi) return toast('Chọn giữ cũ hay lấy mới trước'); this.renTab = 1; this.renChon = null; this.renVua = null; this.sr.y = 0; } },
      { id: 'rt2', k: 'ghep', ten: 'Ghép', on: this.renTab === 2, fn: () => { if (this.renMoi) return toast('Chọn giữ cũ hay lấy mới trước'); this.renTab = 2; this.renChon = null; this.renVua = null; this.sr.y = 0; } },
    ], { h: hTabR, max: W1 });

    const q = yTabR + hTabR + 6, cd = Math.max(54, by - q - 6);
    if (this.renTab === 0) {
      const max = g.lv >= GEAR_CAP, a = gearLines(g)[0], b = max ? null : gearLines(Object.assign({}, g, { lv: g.lv + 1 }))[0];
      const c = { xu: upCost(g), mai: upDa(g) }, t = thieu(c);
      scrollBox(this.sr, X, q, W1, cd, this.sr.full || 200, () => {
        let yy = q + (hepR ? 8 : 10);
        const w0 = bh(so1(...a), X, yy, hepR ? 16 : 17, INK, { cau: cau1(...a) });
        if (b) { muiSang(X + w0 + 16, yy, '#57a84c', 1); tx('+' + so(b[1]) + '%', X + w0 + 32, yy, hepR ? 16 : 17, XANH); }
        yy += hepR ? 15 : 18;
        if (g.sub.length) {
          const cs = (W1 - 8) / 2, sh = hepR ? 20 : 22, sg = hepR ? 24 : 26;
          g.sub.forEach(([k, v], i) => {
            const A = X + (i % 2) * (cs + 8), B = yy + (i / 2 | 0) * sg, on = this.renVua && this.renVua[0] === k, sv = gearSub(v);
            rr(A, B, cs, sh, 8, on ? '#dcebc4' : '#efe1c0', on ? '#57a84c' : null, 1.8);
            bh(so1(k, sv), A + 8, B + sh / 2, 13.5, on ? XANH : INK, { cau: cau1(k, sv), max: cs - 14 });
          });
          yy += Math.ceil(g.sub.length / 2) * sg + 4;
        } else {
          yy += 3;
        }
        // Thanh 12 cấp rèn
        const ty = yy + 12, nw = W1 / GEAR_CAP;
        for (let i = 0; i < GEAR_CAP; i++) {
          const n = i + 1, A = X + i * nw, xong_ = i < g.lv, ke = i === g.lv, moc = n % GEAR_MOC === 0;
          rr(A + 1, ty, nw - 2, 10, 4, xong_ ? GOLD : ke ? '#fff6dd' : '#d9cba6', ke ? '#c98412' : INK, ke ? 2.4 : 1.4);
          if (n === GEAR_DA + 1) ico(G, 'mai', A + nw / 2 - 7, ty - 14, 13);
          if (moc) tx('+' + n, A + nw / 2, ty + 17, 11, xong_ ? '#a08c66' : INK, { al: 'center' });
        }
        yy = ty + 25;
        yy += choVeTheBo(g.bo, X, yy, W1, zBo, { tieu: tieuBo, dem: demBo }) + 6;
        this.sr.full = yy - q + 4;
      });
      btn('up1', X, by, btnW, bhBtn, max ? 'Đã tối đa' : 'Nâng', () => {
        const o = nangGear(S, g, Math.random); if (!o) return;
        commit(); sfx('ren'); burst(X + 22, y0 + 30, 14, { c: [GOLD, '#fff', s.c], up: 70 });
        this.renVua = o.length ? o[0] : null;
        if (o.length) toast((o[0][2] ? 'Thêm dòng ' : 'Tăng dòng ') + LINE[o[0][0]].ten + ': +' + so(gearSub(o[0][1])) + '%');
      }, { k: 'bua', chu: max, c: '#c98412', size: 16, so: max ? '+' + GEAR_CAP : '+' + (g.lv + 1) + '  ' + bhGia(c), cau: max ? null : 'Lên +' + (g.lv + 1) + ', tốn ' + giaT(c), dis: max || !!t, why: max ? 'Món này nâng hết rồi' : t });
    } else if (this.renTab === 1) {
      const c = doiGia(g), t = thieu(c);
      if (!g.sub.length) {
        scrollBox(this.sr, X, q, W1, cd, this.sr.full || 160, () => {
          let yy = q + 16;
          tx('Chưa có dòng phụ.', X + W1 / 2, yy, 14.5, NAU, { al: 'center' });
          bh('{bua}+' + (Math.floor(g.lv / GEAR_MOC) + 1) * GEAR_MOC + '  {ghep}', X + W1 / 2, yy + 24, 16.5, INK, { al: 'center' });
          yy += 46;
          yy += choVeTheBo(g.bo, X, yy, W1, zBo, { tieu: tieuBo, dem: demBo }) + 6;
          this.sr.full = yy - q + 4;
        });
        return;
      }
      if (this.renMoi) {
        const bw = (btnW - 18) / 2;
        scrollBox(this.sr, X, q, W1, cd, this.sr.full || 180, () => {
          let yy = q + 6;
          const hc = 56, bwC = (W1 - 14) / 2;
          [[g.sub[this.renDong], 0], [this.renMoi, 1]].forEach(([[k, v], n]) => {
            const A = X + n * (bwC + 14), sv = gearSub(v);
            rr(A, yy, bwC, hc, 11, n ? '#dcebc4' : '#ecdcb8', n ? '#57a84c' : INK, n ? 3 : 2);
            bh(so1(k, sv), A + bwC / 2, yy + hc / 2, 17, n ? XANH : INK, { al: 'center', max: bwC - 12 });
          });
          yy += hc + 10;
          yy += choVeTheBo(g.bo, X, yy, W1, zBo, { tieu: tieuBo, dem: demBo }) + 6;
          this.sr.full = yy - q + 4;
        });
        btn('dc', X, by, bw, bhBtn, 'Giữ cũ', () => { this.renMoi = null; }, { c: '#7b6a5c', size: 15.5 });
        btn('dm', X + bw + 18, by, bw, bhBtn, 'Lấy mới', () => { g.sub[this.renDong] = this.renMoi; this.renMoi = null; commit(); sfx('deo'); }, { c: '#3d8b57', size: 15.5 });
        return;
      }
      this.renDong = Math.min(this.renDong, g.sub.length - 1);
      scrollBox(this.sr, X, q, W1, cd, this.sr.full || 190, () => {
        let yy = q + 4;
        const c2 = (W1 - 8) / 2, hc = 40;
        g.sub.forEach(([k, v], i) => {
          const on = i === this.renDong, A = X + (i % 2) * (c2 + 8), B = yy + (i / 2 | 0) * (hc + 7), sv = gearSub(v);
          rr(A, B, c2, hc, 10, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 3.5 : 2);
          bh(so1(k, sv), A + 9, B + hc / 2, 15, INK, { goi: 0, max: c2 - 34 });
          if (on) ico(G, 'i_doi', A + c2 - 26, B + hc / 2 - 9, 18);
          zone('dg' + i, A, B, c2, hc, () => { this.renDong = i; });
        });
        yy += Math.ceil(g.sub.length / 2) * (hc + 7) + 4;
        yy += choVeTheBo(g.bo, X, yy, W1, zBo, { tieu: tieuBo, dem: demBo }) + 6;
        this.sr.full = yy - q + 4;
      });
      btn('dd', X, by, btnW, bhBtn, 'Đổi dòng', () => {
        const k = doiDong(S, g, this.renDong, Math.random); if (!k) return;
        this.renMoi = k; commit(); sfx('doi');
      }, { k: 'doi', c: '#4d7a8c', size: 16, so: bhGia(c), cau: 'Tốn ' + giaT(c), dis: !!t, why: t });
    } else {
      if (g.q >= QUAL_MAX) {
        scrollBox(this.sr, X, q, W1, cd, this.sr.full || 160, () => {
          let yy = q + 22;
          saoBac(QUAL_MAX, X + W1 / 2 - QUAL_MAX * 22 * .98 / 2, yy, 22);
          tx('Món này đã ở bậc cao nhất.', X + W1 / 2, yy + 30, 14.5, NAU, { al: 'center' });
          yy += 48;
          yy += choVeTheBo(g.bo, X, yy, W1, zBo, { tieu: tieuBo, dem: demBo }) + 6;
          this.sr.full = yy - q + 4;
        });
        return;
      }
      const l = ghepDuoc(S, g), c = ghepGia(g);
      if (!this.renChon) this.renChon = l.slice(0, 2);
      this.renChon = this.renChon.filter(k => l.includes(k));
      scrollBox(this.sr, X, q, W1, cd, this.sr.full || 220, () => {
        let yy = q + 2;
        const z = 42, dv = Math.max(10, (W1 - z * 4 - 20) / 3);
        let A = X;
        oDo(g, A, yy, z, 0, { mat: 0 }); A += z;
        for (const idx of [0, 1]) {
          tx('+', A + dv / 2, yy + z / 2, 17, '#8a7460', { al: 'center' }); A += dv;
          const k = this.renChon[idx];
          if (k) oDo(k, A, yy, z, 0, { mat: 0 });
          else { G.save(); G.setLineDash([5, 3]); rr(A, yy, z, z, 10, 'rgba(236,220,184,.6)', QUAL[g.q].c, 2); G.restore(); }
          A += z;
        }
        muiSang(A + dv / 2 + 2, yy + z / 2, '#57a84c', 1.05); A += dv + 8;
        veKhungVat(A, yy, z, z, g.q + 1, QUAL[g.q + 1].c, { c2: s.c, bo: g.bo, gon: 1, ren: g.lv || 0, r: 10, seed: g.id + 5 }, (dy) => {
          ico(G, doIco(g.o, g.bo), A + 7, yy + 7 + dy, z - 14, s.c);
        });
        yy += z + 14;
        tx(l.length < 2 ? 'Cần thêm ' + (2 - l.length) + ' món bậc ' + QUAL[g.q].ten + ' chưa đeo.' : 'Hai món ghép vào sẽ mất.', X, yy, 12.8, l.length < 2 ? RED : '#8e2320', { max: W1 });
        yy += 14;
        const o = 40, cn = Math.max(1, Math.floor((W1 + 6) / (o + 6))), show = l.slice(0, cn * 2);
        show.forEach((k, i) => {
          const ax = X + (i % cn) * (o + 6), bx = yy + (i / cn | 0) * (o + 6), on = this.renChon.includes(k);
          oDo(k, ax, bx, o, on, { mat: 0 });
          zone('gh' + i, ax, bx, o, o, () => {
            if (on) this.renChon = this.renChon.filter(v => v !== k);
            else if (this.renChon.length < 2) this.renChon.push(k);
            else this.renChon = [this.renChon[1], k];
          });
        });
        if (show.length) yy += Math.ceil(show.length / cn) * (o + 6) + 4;
        else yy += 4;
        yy += choVeTheBo(g.bo, X, yy, W1, zBo, { tieu: tieuBo, dem: demBo }) + 6;
        this.sr.full = yy - q + 4;
      });
      const t = l.length < 2 ? 'Cần thêm 2 món cùng bậc ' + QUAL[g.q].ten + ' chưa đeo' : this.renChon.length < 2 ? 'Chọn đủ 2 món để ghép' : thieu(c);
      btn('gp', X, by, btnW, bhBtn, 'Ghép', () => {
        if (!ghepGear(S, g, this.renChon, Math.random)) return;
        this.renChon = null; commit(); sfx('ghep');
        burst(X + 22, y0 + 30, 22, { c: [GOLD, '#fff', QUAL[g.q].c], v: 220 });
        toast('Lên bậc ' + QUAL[g.q].ten);
      }, { k: 'ghep', c: RED, size: 16, so: bhGia(c), cau: 'Lên bậc ' + QUAL[g.q + 1].ten + ', tốn ' + giaT(c), dis: !!t, why: t });
    }
  }
}
