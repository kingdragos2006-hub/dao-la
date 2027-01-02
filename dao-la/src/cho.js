// ===== Phiên Chợ (2D): một màn duy nhất cho Mua, Bán & Rã, Lò rèn =====
const CHO_GIA_DO = { 1: 60, 2: 120 }; // Chỉ bán Thường (1) và Khá (2); Quý, Hiếm, Báu không bán sẵn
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

class ChoScr {
  constructor(tab = 0, opt = {}) {
    this.name = 'cho';
    this.tab = clamp(tab | 0, 0, 2);
    this.ve = opt.ve || null;
    this.sc = { y: 0 };
    this.sr = { y: 0 };
    // Gian 0: Mua
    this.muaLoai = opt.loai || 'qua'; // 'qua' | 'vong' | 'ao' | 'guoc'
    this.muaQ = 1; // 1 Thường | 2 Khá
    this.muaChon = opt.chon || (this.muaLoai === 'qua' ? Q_IDS[0] : Object.keys(SETS)[0]);
    // Gian 1: Bán & Rã
    this.banQ = 0; // 0 tất cả, 1..5 theo bậc
    this.banSet = new Set();
    this.banXem = null;
    if (opt.gId && this.tab === 1) {
      const g = S.bag.find(k => k.id === opt.gId);
      if (g) { this.banXem = g.id; if (!wornBy(S, g.id)) this.banSet.add(g.id); }
    }
    // Gian 2: Lò rèn
    this.renO = ''; // '' | 'vong' | 'ao' | 'guoc'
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
    this.tab = t;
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
      { id: 'ct0', k: 'tui', ten: 'Mua', on: this.tab === 0, fn: () => this.doiTab(0) },
      { id: 'ct1', k: 'ban_', ten: 'Bán & Rã', on: this.tab === 1, fn: () => this.doiTab(1) },
      { id: 'ct2', k: 'bua', ten: 'Lò rèn', on: this.tab === 2, fn: () => this.doiTab(2) },
    ], { h: 34, max: Math.max(150, rx - xTab - 8) });

    const x0 = 10, y0 = 48, h0 = H - y0 - 8;
    const pw = clamp(W * .43, 316, 444), L = W - pw - 10, gw = L - x0 - 10;
    if (this.tab === 0) this.veMua(x0, y0, gw, h0, L, pw);
    else if (this.tab === 1) this.veBan(x0, y0, gw, h0, L, pw);
    else this.veRen(x0, y0, gw, h0, L, pw);
  }

  // Khuôn chung cho ô hàng: cùng cỡ, hình, tên, giá/nhãn cùng vị trí
  luoiKich(gw, h) {
    const col = Math.max(3, Math.floor((gw + 8) / 96));
    const cw = (gw - (col - 1) * 8) / col;
    const ch = clamp(cw * 1.12, 84, 114);
    return { col, cw, ch };
  }

  // Dải nút lọc gọn ở trên cột trái
  chip(id, x, y, w, h, label, on, fn, o = {}) {
    const dn = isP(id) ? 1.5 : 0;
    rr(x, y + dn, w, h, 9, on ? '#fff6dd' : (o.bg || '#234a56'), on ? GOLD : (o.v || INK), on ? 3 : 2);
    if (o.ic) {
      const iz = Math.min(18, h - 10);
      ico(G, o.ic, x + 6, y + (h - iz) / 2 + dn, iz, o.tint);
      tx(label, x + 10 + iz, y + h / 2 + dn, chuMin(12), on ? INK : (o.c || '#f2e8cf'), { f: 'b', max: w - iz - 14 });
    } else {
      tx(label, x + w / 2, y + h / 2 + dn, chuMin(12), on ? (o.cOn || INK) : (o.c || '#f2e8cf'), { al: 'center', f: 'b', max: w - 8 });
    }
    zone(id, x - 2, y - 2, w + 4, h + 4, fn, { ten: o.ten || label, cau: o.cau });
  }

  // ---- GIAN 0: MUA ----
  veMua(x0, y0, gw, h0, L, pw) {
    const fh = 32, gy = y0 + fh + 6, gh = h0 - fh - 6;
    const loai = this.muaLoai, boMo = choBoMo(S);
    // Dải lọc loại hàng: Quà quê | Vòng | Áo | Guốc (+ Thường/Khá khi xem đồ)
    const tabs = [['qua', 'Quà quê', 'tui'], ['vong', 'Vòng', 'vong'], ['ao', 'Áo', 'ao'], ['guoc', 'Guốc', 'guoc']];
    const coQ = loai !== 'qua';
    const qArea = coQ ? Math.min(168, gw * .36) : 0;
    const tW = (gw - (coQ ? qArea + 8 : 0) - (tabs.length - 1) * 5) / tabs.length;
    tabs.forEach(([k, t, ic], i) => {
      this.chip('cmf_' + k, x0 + i * (tW + 5), y0, tW, fh, t, loai === k, () => {
        if (this.muaLoai !== k) {
          this.muaLoai = k;
          this.muaChon = k === 'qua' ? Q_IDS[0] : (boMo[0] || Object.keys(SETS)[0]);
          this.sc.y = 0;
        }
      }, { ic: k === 'qua' ? 'tui' : ic, tint: k === 'qua' ? null : '#e8d3a8' });
    });
    if (coQ) {
      const qx = x0 + gw - qArea, qw = (qArea - 5) / 2;
      [1, 2].forEach((q, i) => {
        this.chip('cmq' + q, qx + i * (qw + 5), y0, qw, fh, QUAL[q].ten, this.muaQ === q, () => { this.muaQ = q; }, { cOn: shade(QUAL[q].c, -.2), cau: 'Bậc ' + QUAL[q].ten + ': ' + choGiaDo(q) + ' xu' });
      });
    }

    const ds = loai === 'qua' ? Q_IDS : Object.keys(SETS);
    if (!ds.includes(this.muaChon)) this.muaChon = ds[0];
    const { col, cw, ch } = this.luoiKich(gw, gh);
    const full = Math.ceil(ds.length / col) * (ch + 8) + 4;
    scrollBox(this.sc, x0, gy, gw, gh, full, () => {
      ds.forEach((k, i) => {
        const cx = x0 + (i % col) * (cw + 8), cy = gy + (i / col | 0) * (ch + 8), on = this.muaChon === k;
        if (loai === 'qua') {
          const d = QUA[k], co = S.qua[k] || 0, iz = Math.min(cw * .54, ch * .48);
          veKhungVat(cx, cy, cw, ch, bacQua(k), mauQua(k), { c2: QUA_STYLE[k].c2, on, gon: 1, chu: 1, r: 11, seed: i + 1 }, (dy) => {
            ico(G, k, cx + (cw - iz) / 2, cy + 7 + dy, iz);
          });
          if (on) rr(cx, cy, cw, ch, 11, null, GOLD, 3.5);
          if (co > 0) tx('×' + co, cx + cw - 6, cy + 12, 12.5, INK, { al: 'right', out: '#fff6dd', ow: 3 });
          tx(d.ten, cx + cw / 2, cy + ch - 30, chuMin(12), INK, { al: 'center', max: cw - 8 });
          bh('{xu}' + d.gia, cx + cw / 2, cy + ch - 13, 13.5, S.xu >= d.gia ? '#7a4a08' : '#a32a1c', { al: 'center', goi: 0, max: cw - 8 });
          zone('cmi_' + k, cx, cy, cw, ch, () => { this.muaChon = k; sfx('chon', { v: .5 }); }, { ten: d.ten, cau: d.gia + ' xu' });
        } else {
          const s = SETS[k], mo = boMo.includes(k), q = this.muaQ, gia = choGiaDo(q), iz = Math.min(cw * .46, ch * .42);
          veKhungVat(cx, cy, cw, ch, q, QUAL[q].c, { c2: s.c, bo: k, on, gon: 1, chu: 1, tat: !mo, r: 11, seed: i + 20 }, (dy) => {
            G.save(); if (!mo) G.globalAlpha = .45;
            ico(G, doIco(loai, k), cx + (cw - iz) / 2, cy + 14 + dy, iz, s.c);
            G.restore();
          });
          if (on) rr(cx, cy, cw, ch, 11, null, GOLD, 3.5);
          if (!mo) ico(G, 'khoa', cx + cw - 20, cy + 4, 16);
          else saoBac(q, cx + 6, cy + 12, 11);
          tx(s.ten, cx + cw / 2, cy + ch - 30, chuMin(12), mo ? INK : '#6d6256', { al: 'center', max: cw - 8 });
          bh(mo ? '{xu}' + gia : '{khoa}' + AREAS[s.a].tat, cx + cw / 2, cy + ch - 13, 13, !mo ? '#6d6256' : S.xu >= gia ? '#7a4a08' : '#a32a1c', { al: 'center', goi: 0, max: cw - 8 });
          zone('cmi_' + k, cx, cy, cw, ch, () => { this.muaChon = k; sfx('chon', { v: .5 }); }, { ten: tenLoai(loai, k), cau: mo ? QUAL[q].ten + ' · ' + gia + ' xu' : 'Mở ở ' + AREAS[s.a].ten });
        }
      });
    });

    // Bảng phải: chi tiết món đang chọn + 1 nút Mua duy nhất
    panel(L, y0, pw, h0);
    const pad = 12, iw = pw - pad * 2, bhBtn = 46, by = this.ve ? y0 + h0 - bhBtn - 8 : Math.min(y0 + h0 - bhBtn - 8, oFab().y + 4);
    const fabW = this.ve ? 0 : 68, btnW = iw - fabW;
    const zMin = chuMin(12.2);

    if (loai === 'qua') {
      const k = this.muaChon, d = QUA[k], co = S.qua[k] || 0;
      const iz = 62;
      veKhungVat(L + pad, y0 + 10, iz, iz, bacQua(k), mauQua(k), { c2: QUA_STYLE[k].c2, noi: 1, r: 12, seed: 3 }, (dy, sc) => {
        G.save(); G.translate(L + pad + iz / 2, y0 + 10 + iz / 2 + dy); G.scale(sc, sc); ico(G, k, -iz * .38, -iz * .38, iz * .76); G.restore();
      });
      const nx = L + pad + iz + 10, nw = L + pw - pad - nx;
      tx(d.ten, nx, y0 + 23, 16, RED, { max: nw });
      bh('{tui} Đang có: ' + co + '/' + QUA_CAP, nx, y0 + 44, zMin, '#4b3a3c', { max: nw, goi: 0 });
      bh('{xu}' + d.gia, nx, y0 + 64, 15, '#7a4a08', { max: nw, goi: 0 });
      let q = y0 + iz + 20;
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
    } else {
      const bo = this.muaChon, s = SETS[bo], q = this.muaQ, gia = choGiaDo(q), mo = boMo.includes(bo), iz = 62;
      veKhungVat(L + pad, y0 + 10, iz, iz, q, QUAL[q].c, { c2: s.c, bo, noi: 1, tat: !mo, r: 12, seed: 7 }, (dy, sc) => {
        G.save(); G.translate(L + pad + iz / 2, y0 + 10 + iz / 2 + dy); G.scale(sc, sc); ico(G, doIco(loai, bo), -iz * .38, -iz * .38, iz * .76, s.c); G.restore();
      });
      const nx = L + pad + iz + 10, nw = L + pw - pad - nx;
      tx(tenLoai(loai, bo), nx, y0 + 23, 15.5, RED, { max: nw });
      saoBac(q, nx, y0 + 44, 15);
      tx('Bậc ' + QUAL[q].ten, nx + q * 15 + 6, y0 + 44, zMin, shade(QUAL[q].c, -.2), { max: nw - q * 15 - 6 });
      bh('{kho} ' + S.bag.length + '/' + BAG_CAP + '   {xu}' + gia, nx, y0 + 64, 13.5, '#4b3a3c', { max: nw, goi: 0 });
      let yy0 = y0 + iz + 20;
      scrollBox(this.sr, L + pad, yy0, iw, Math.max(40, by - 8 - yy0), this.sr.full || 140, () => {
        let yy = yy0;
        const mn = SLOT[loai].mains.map(m => LINE[m].ten + ' +' + so(gearLines({ main: m, q, lv: 0, sub: [] })[0][1]) + '%').join(' hoặc ');
        yy += para('Dòng chính: ' + mn + '.', L + pad, yy, iw, 13, INK, { lh: 17.5 }) + 4;
        yy += para((q > 1 ? 'Có sẵn ' + (q - 1) + ' dòng phụ ngẫu nhiên.' : 'Chưa có dòng phụ ban đầu (mở thêm khi rèn +3).'), L + pad, yy, iw, 12.5, '#5d4a48', { lh: 17 }) + 6;
        yy += para('2 món ' + s.ten + ': ' + s.h2 + '.', L + pad, yy, iw, 12.5, '#2d6b4f', { lh: 17 }) + 3;
        yy += para('3 món ' + s.ten + ': ' + s.h3 + '.', L + pad, yy, iw, 12.5, '#2d6b4f', { lh: 17 }) + 4;
        if (!mo) yy += para('Mở khi tới ' + AREAS[s.a].ten + '.', L + pad, yy, iw, 13, '#8e2320', { lh: 17 }) + 4;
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
          ten: tenLoai(loai, bo) + ' (' + QUAL[q].ten + ')',
          dong: [{ t: 'Dòng chính & dòng phụ ra ngẫu nhiên theo bậc ' + QUAL[q].ten + '.' }, { bh: 'Giá: {xu}' + gia + '   (còn {xu}' + (S.xu - gia) + ')', c: '#7a4a08' }],
          okTen: 'Mua ngay',
          okMau: '#3d8b57',
          okSo: '{xu}' + gia,
          fn: () => {
            const g = choMuaDo(S, loai, bo, q, Math.random);
            if (g) { commit(); sfx('xu'); toast('Đã mua ' + tenLoai(g.o, g.bo) + ' (' + QUAL[g.q].ten + ')'); }
          },
        });
      }, { k: 'cho', c: '#3d8b57', size: 16, so: '{xu}' + gia, dis, why });
    }
  }

  // ---- GIAN 1: BÁN & RÃ ----
  veBan(x0, y0, gw, h0, L, pw) {
    // Dọn id đã không còn trong kho hoặc đang đeo
    for (const id of [...this.banSet]) {
      if (!S.bag.some(g => g.id === id) || wornBy(S, id)) this.banSet.delete(id);
    }
    const fh = 32, gy = y0 + fh + 6, gh = h0 - fh - 6;
    const bag = S.bag.filter(g => !this.banQ || g.q === this.banQ).sort((a, b) => (wornBy(S, a.id) ? 1 : 0) - (wornBy(S, b.id) ? 1 : 0) || a.q - b.q || a.lv - b.lv || a.id - b.id);
    const chonDuoc = bag.filter(g => !wornBy(S, g.id));
    const daChonHet = chonDuoc.length > 0 && chonDuoc.every(g => this.banSet.has(g.id));

    // Dải lọc bậc (Tất cả + 5 bậc) + nút Chọn hết / Bỏ chọn
    const allW = Math.min(88, gw * .22);
    const fW = (gw - allW - 6 - 5 * 4) / 6;
    const qLabels = [[0, 'Tất cả'], [1, QUAL[1].ten], [2, QUAL[2].ten], [3, QUAL[3].ten], [4, QUAL[4].ten], [5, QUAL[5].ten]];
    qLabels.forEach(([q, t], i) => {
      this.chip('cbf' + q, x0 + i * (fW + 4), y0, fW, fh, t, this.banQ === q, () => { this.banQ = q; this.sc.y = 0; }, { cOn: q ? shade(QUAL[q].c, -.2) : INK });
    });
    this.chip('cb_all', x0 + gw - allW, y0, allW, fh, daChonHet ? 'Bỏ chọn' : 'Chọn hết', daChonHet, () => {
      if (daChonHet) chonDuoc.forEach(g => this.banSet.delete(g.id));
      else chonDuoc.forEach(g => this.banSet.add(g.id));
      sfx('lat');
    }, { bg: '#2b6a78' });

    const { col, cw, ch } = this.luoiKich(gw, gh);
    const padT = 4, full = Math.max(40, Math.ceil(bag.length / col) * (ch + 8) + 4 + padT);
    scrollBox(this.sc, x0, gy, gw, gh, full, () => {
      if (!bag.length) {
        tx('Không có món đồ nào trong bộ lọc này.', x0 + 6, gy + 18, 14, '#dfeeee', { f: 'b', max: gw - 12 });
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
    // Ô tóm tắt tổng thu nếu Bán hoặc Rã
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
        tx('Chọn đồ thừa ở bên trái để bán lấy xu hoặc rã lấy đá mài.', L + pad, yy + 12, 13, '#5d4a48', { f: 'b', max: iw });
        yy += 26;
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

  // ---- GIAN 2: LÒ RÈN (dùng lại đúng các hàm progress.js) ----
  veRen(x0, y0, gw, h0, L, pw) {
    const fh = 32, gy = y0 + fh + 6, gh = h0 - fh - 6;
    const bag = S.bag.filter(g => !this.renO || g.o === this.renO).sort((a, b) => b.q - a.q || b.lv - a.lv || b.id - a.id);
    const tabs = [['', 'Tất cả'], ['vong', 'Vòng'], ['ao', 'Áo'], ['guoc', 'Guốc']];
    const tW = (gw - (tabs.length - 1) * 5) / tabs.length;
    tabs.forEach(([k, t], i) => {
      this.chip('crf_' + k, x0 + i * (tW + 5), y0, tW, fh, t, this.renO === k, () => {
        if (this.renMoi) return toast('Chọn giữ dòng cũ hay lấy dòng mới trước');
        this.renO = k; this.sc.y = 0;
      }, { ic: k || null, tint: k ? '#e8d3a8' : null });
    });

    let g = S.bag.find(k => k.id === this.renId);
    if (!g || (this.renO && g.o !== this.renO)) {
      g = bag[0] || null;
      this.renId = g ? g.id : null;
      this.renChon = null;
      this.renVua = null;
    }

    const { col, cw, ch } = this.luoiKich(gw, gh);
    const padT = 4, full = Math.max(40, Math.ceil(bag.length / col) * (ch + 8) + 4 + padT);
    scrollBox(this.sc, x0, gy, gw, gh, full, () => {
      if (!bag.length) {
        tx('Chưa có món đồ nào để rèn.', x0 + 6, gy + 18, 14, '#dfeeee', { f: 'b', max: gw - 12 });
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
        tx(QUAL[it.q].ten + (it.lv ? ' +' + it.lv : ''), cx + cw / 2, cy + ch - 13, 11.8, shade(QUAL[it.q].c, -.2), { al: 'center', f: 'b', max: cw - 8 });
        zone('cri_' + it.id, cx, cy, cw, ch, () => {
          if (this.renMoi) return toast('Chọn giữ dòng cũ hay lấy dòng mới trước');
          this.renId = it.id; this.renChon = null; this.renVua = null; sfx('chon', { v: .5 });
        }, { ten: tenLoai(it.o, it.bo) + (it.lv ? ' +' + it.lv : '') });
      });
    });

    // Bảng phải: Lò rèn cho món g
    panel(L, y0, pw, h0);
    const pad = 12, X = L + pad, W1 = pw - pad * 2, NAU = '#5d4a48', XANH = '#2d6b4f';
    if (!g) {
      tx('Chưa có món đồ nào.', X, y0 + 26, 15, NAU);
      return;
    }
    const s = SETS[g.bo], bhBtn = 46, by = this.ve ? y0 + h0 - bhBtn - 8 : Math.min(y0 + h0 - bhBtn - 8, oFab().y + 4);
    const fabW = this.ve ? 0 : 68, btnW = W1 - fabW;
    const thieu = c => (c.xu && S.xu < c.xu ? 'Cần ' + c.xu + ' xu, đang có ' + S.xu : c.mai && S.mai < c.mai ? 'Cần ' + c.mai + ' đá mài, đang có ' + S.mai : c.ho && S.ho < c.ho ? 'Cần ' + c.ho + ' hổ phách, đang có ' + S.ho : '');
    const giaT = c => [c.xu && c.xu + ' xu', c.mai && c.mai + ' đá mài', c.ho && c.ho + ' hổ phách'].filter(Boolean).join(', ');
    const so1 = (k, v) => bhHK[k](so(v)), cau1 = (k, v) => LINE[k].ten + ' +' + so(v) + '%';

    // Đầu bảng: hình món + tên + sao + 3 tab con
    oDo(g, X, y0 + 8, 44, 0, { mat: 0, sao: 0, r: 9 });
    tx(tenLoai(g.o, g.bo) + (g.lv ? ' +' + g.lv : ''), X + 52, y0 + 20, 15, RED, { max: W1 - 56 });
    saoBac(g.q, X + 52, y0 + 40, 14, 1);
    hangTab(X, y0 + 56, [
      { id: 'rt0', k: 'bua', ten: 'Nâng', on: this.renTab === 0, fn: () => { if (this.renMoi) return toast('Chọn giữ cũ hay lấy mới trước'); this.renTab = 0; this.renChon = null; this.renVua = null; } },
      { id: 'rt1', k: 'doi', ten: 'Đổi dòng', on: this.renTab === 1, fn: () => { if (this.renMoi) return toast('Chọn giữ cũ hay lấy mới trước'); this.renTab = 1; this.renChon = null; this.renVua = null; } },
      { id: 'rt2', k: 'ghep', ten: 'Ghép', on: this.renTab === 2, fn: () => { if (this.renMoi) return toast('Chọn giữ cũ hay lấy mới trước'); this.renTab = 2; this.renChon = null; this.renVua = null; } },
    ], { h: 32, max: W1 });

    const q = y0 + 96, cd = Math.max(60, by - q - 6);
    if (this.renTab === 0) {
      const max = g.lv >= GEAR_CAP, a = gearLines(g)[0], b = max ? null : gearLines(Object.assign({}, g, { lv: g.lv + 1 }))[0];
      const c = { xu: upCost(g), mai: upDa(g) }, t = thieu(c);
      let q1 = q + 12;
      const w0 = bh(so1(...a), X, q1, 18, INK, { cau: cau1(...a) });
      if (b) { muiSang(X + w0 + 16, q1, '#57a84c', 1); tx('+' + so(b[1]) + '%', X + w0 + 32, q1, 18, XANH); }
      q1 += 20;
      const cs = (W1 - 8) / 2;
      g.sub.forEach(([k, v], i) => {
        const A = X + (i % 2) * (cs + 8), B = q1 + (i / 2 | 0) * 28, on = this.renVua && this.renVua[0] === k, sv = gearSub(v);
        rr(A, B, cs, 24, 8, on ? '#dcebc4' : '#efe1c0', on ? '#57a84c' : null, 1.8);
        bh(so1(k, sv), A + 8, B + 12, 14, on ? XANH : INK, { cau: cau1(k, sv), max: cs - 14 });
      });
      // Thanh 12 cấp rèn
      const ty = by - 28, nw = W1 / GEAR_CAP;
      for (let i = 0; i < GEAR_CAP; i++) {
        const n = i + 1, A = X + i * nw, xong_ = i < g.lv, ke = i === g.lv, moc = n % GEAR_MOC === 0;
        rr(A + 1, ty, nw - 2, 11, 4, xong_ ? GOLD : ke ? '#fff6dd' : '#d9cba6', ke ? '#c98412' : INK, ke ? 2.6 : 1.5);
        if (n === GEAR_DA + 1) ico(G, 'mai', A + nw / 2 - 7, ty - 16, 14);
        if (moc) tx('+' + n, A + nw / 2, ty + 18, 11, xong_ ? '#a08c66' : INK, { al: 'center' });
      }
      btn('up1', X, by, btnW, bhBtn, max ? 'Đã tối đa' : 'Nâng', () => {
        const o = nangGear(S, g, Math.random); if (!o) return;
        commit(); sfx('ren'); burst(X + 22, y0 + 30, 14, { c: [GOLD, '#fff', s.c], up: 70 });
        this.renVua = o.length ? o[0] : null;
        if (o.length) toast((o[0][2] ? 'Thêm dòng ' : 'Tăng dòng ') + LINE[o[0][0]].ten + ': +' + so(gearSub(o[0][1])) + '%');
      }, { k: 'bua', chu: max, c: '#c98412', size: 16, so: max ? '+' + GEAR_CAP : '+' + (g.lv + 1) + '  ' + bhGia(c), cau: max ? null : 'Lên +' + (g.lv + 1) + ', tốn ' + giaT(c), dis: max || !!t, why: max ? 'Món này nâng hết rồi' : t });
    } else if (this.renTab === 1) {
      const c = doiGia(g), t = thieu(c);
      if (!g.sub.length) {
        tx('Chưa có dòng phụ.', X + W1 / 2, q + 36, 15, NAU, { al: 'center' });
        bh('{bua}+' + (Math.floor(g.lv / GEAR_MOC) + 1) * GEAR_MOC + '  {ghep}', X + W1 / 2, q + 66, 18, INK, { al: 'center' });
        return;
      }
      if (this.renMoi) {
        const bw = (btnW - 18) / 2, hc = Math.min(78, cd - 12);
        [[g.sub[this.renDong], 0], [this.renMoi, 1]].forEach(([[k, v], n]) => {
          const A = X + n * (bw + 18), sv = gearSub(v);
          rr(A, q + 8, bw, hc, 11, n ? '#dcebc4' : '#ecdcb8', n ? '#57a84c' : INK, n ? 3 : 2);
          bh(so1(k, sv), A + bw / 2, q + 8 + hc / 2, 18, n ? XANH : INK, { al: 'center', max: bw - 12 });
        });
        btn('dc', X, by, bw, bhBtn, 'Giữ cũ', () => { this.renMoi = null; }, { c: '#7b6a5c', size: 15.5 });
        btn('dm', X + bw + 18, by, bw, bhBtn, 'Lấy mới', () => { g.sub[this.renDong] = this.renMoi; this.renMoi = null; commit(); sfx('deo'); }, { c: '#3d8b57', size: 15.5 });
        return;
      }
      this.renDong = Math.min(this.renDong, g.sub.length - 1);
      const c2 = (W1 - 8) / 2, n2 = Math.ceil(g.sub.length / 2), hc = Math.min(54, (cd - 12) / n2 - 8);
      g.sub.forEach(([k, v], i) => {
        const on = i === this.renDong, A = X + (i % 2) * (c2 + 8), B = q + 4 + (i / 2 | 0) * (hc + 8), sv = gearSub(v);
        rr(A, B, c2, hc, 10, on ? '#fff6dd' : '#ecdcb8', on ? GOLD : INK, on ? 4 : 2);
        bh(so1(k, sv), A + 10, B + hc / 2, 16, INK, { goi: 0, max: c2 - 36 });
        if (on) ico(G, 'i_doi', A + c2 - 28, B + hc / 2 - 10, 20);
        zone('dg' + i, A, B - 2, c2, hc + 4, () => { this.renDong = i; });
      });
      btn('dd', X, by, btnW, bhBtn, 'Đổi dòng', () => {
        const k = doiDong(S, g, this.renDong, Math.random); if (!k) return;
        this.renMoi = k; commit(); sfx('doi');
      }, { k: 'doi', c: '#4d7a8c', size: 16, so: bhGia(c), cau: 'Tốn ' + giaT(c), dis: !!t, why: t });
    } else {
      if (g.q >= QUAL_MAX) {
        saoBac(QUAL_MAX, X + W1 / 2 - QUAL_MAX * 24 * .98 / 2, q + 38, 24);
        tx('Món này đã ở bậc cao nhất.', X + W1 / 2, q + 74, 15, NAU, { al: 'center' });
        return;
      }
      const l = ghepDuoc(S, g), c = ghepGia(g);
      if (!this.renChon) this.renChon = l.slice(0, 2);
      this.renChon = this.renChon.filter(k => l.includes(k));
      const z = 44, dv = Math.max(12, (W1 - z * 4 - 20) / 3);
      let A = X;
      oDo(g, A, q + 2, z, 0, { mat: 0 }); A += z;
      for (const idx of [0, 1]) {
        tx('+', A + dv / 2, q + 2 + z / 2, 18, '#8a7460', { al: 'center' }); A += dv;
        const k = this.renChon[idx];
        if (k) oDo(k, A, q + 2, z, 0, { mat: 0 });
        else { G.save(); G.setLineDash([5, 3]); rr(A, q + 2, z, z, 10, 'rgba(236,220,184,.6)', QUAL[g.q].c, 2); G.restore(); }
        A += z;
      }
      muiSang(A + dv / 2 + 2, q + 2 + z / 2, '#57a84c', 1.1); A += dv + 8;
      veKhungVat(A, q + 2, z, z, g.q + 1, QUAL[g.q + 1].c, { c2: s.c, bo: g.bo, gon: 1, ren: g.lv || 0, r: 10, seed: g.id + 5 }, (dy) => {
        ico(G, doIco(g.o, g.bo), A + 7, q + 9 + dy, z - 14, s.c);
      });
      tx(l.length < 2 ? 'Cần thêm ' + (2 - l.length) + ' món bậc ' + QUAL[g.q].ten + ' chưa đeo.' : 'Hai món ghép vào sẽ mất.', X, q + z + 18, 13, l.length < 2 ? RED : '#8e2320', { max: W1 });
      const q1 = q + z + 30, o = 42, cn = Math.max(1, Math.floor((W1 + 6) / (o + 6))), hg = by - q1 > 92 ? 2 : 1;
      l.slice(0, cn * hg).forEach((k, i) => {
        const ax = X + (i % cn) * (o + 6), bx = q1 + (i / cn | 0) * (o + 6), on = this.renChon.includes(k);
        oDo(k, ax, bx, o, on, { mat: 0 });
        zone('gh' + i, ax - 2, bx - 2, o + 4, o + 4, () => {
          if (on) this.renChon = this.renChon.filter(v => v !== k);
          else if (this.renChon.length < 2) this.renChon.push(k);
          else this.renChon = [this.renChon[1], k];
        });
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
