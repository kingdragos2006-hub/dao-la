// ===== Mô hình 3D ở mục Thú =====
// Dùng lại đúng mô hình, vật liệu và cử động đứng chờ của trận 3D (3d/ma.js, 3d/thu/*). Hai cách hiện:
//   hinh(): ảnh tĩnh chụp sẵn từ mô hình, gói trong 3d/anh/<bước lớn>.js, cho thẻ và mặt nhỏ. drawArt tự hỏi hàm này nên thẻ, mặt, bảng đều theo
//   song(): một mô hình sống ở trang từng con, đứng chờ và kéo để xoay. Chỉ có một con một lúc, rời trang thì trả bộ nhớ
// Ảnh tĩnh và mô hình sống cùng một góc máy, nên lúc mô hình tới nơi thì thay vào chỗ ảnh mà không giật. 3D tắt hoặc hỏng thì mọi thứ về hình vẽ.
const Thu3D = window.Thu3D = {
  // [số byte, mã] của ba gói ảnh, do test/chup3d.cjs ghi
  GOI: {'anh/0': [738681, 'd06055c5'], 'anh/1': [687777, '04cd6c22'], 'anh/2': [677313, 'a56a850a']},
  MAN: { thu: 1, detail: 1, nhanh: 1, evo: 1, xemthu: 1, tron: 1, pvp: 1, pvp_result: 1 }, // màn nào dùng hình 3D
  NHIN: 25, NGUOC: 13, NUA: 11, CO: 416, CHO: 900, // hướng mặt, độ ngước của máy, nửa góc mở (độ), cỡ ảnh gói sẵn (px), chờ bao lâu thì thôi chừa trống mà vẽ hình cũ (ms)
  kho: [], nho: new Map(), gan: {}, dem: 0, hong: 0, // kho[bước lớn]: { t, a: {id: base64 rồi Blob} } hoặc { t } khi đang tải
  R: null, S: null, K: {}, // R: máy vẽ, S: con đang sống, K: khung máy của từng con
  o() { return !!this.GOI['anh/0'] && !!this.MAN[scr.name] && Tran3D.duoc(); },

  // ---- ảnh tĩnh ----
  tai(n) { if (this.kho[n]) return; const k = this.kho[n] = { t: now }; Tran3D.tep('anh/' + n).catch(() => { k.hong = 1; }).then(() => nudge(300)); },
  // file ảnh gọi vào đây: { id: webp dạng base64 }. Con nào dùng tới mới đổi ra byte, nên lúc file tới không làm khựng menu
  nhan(n, a) { this.kho[n] = { t: now, a }; },
  tep(a, id) { if (typeof a[id] !== 'string') return a[id]; const s = atob(a[id]), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return a[id] = new Blob([b], { type: 'image/webp' }); },
  // ảnh của một dạng, vừa đúng cỡ px (tính cả lề như artOf); net: chỗ vẽ to hơn ảnh gói sẵn thì chụp lại từ mô hình cho nét. { c, so }: có ảnh; 0: sắp có, cứ để trống; null: dùng hình vẽ
  hinh(id, evo, px, mode, net) {
    if (!this.o()) return null; evo = +evo || 0; const z = Math.max(32, Math.ceil(px * LE_K / 16) * 16), k = id + evo + '_' + z, km = k + mode, key = mode ? km : k, N = this.nho;
    const tot = x => !!(x && x.c && !x.bo && (x.c.width > 0));
    let v = N.get(key);
    const gan = this.gan[id + evo], tam = tot(gan) && gan.z >= z * .6 ? gan : 0;
    if (v) {
      if (tot(v)) { N.delete(key); N.set(key, v); return v; } // làm tươi LRU để ảnh đang vẽ (đội hình / lưới) không bị dọn
      return v.hong ? null : tam;
    }
    if (mode) {
      const h = this.hinh(id, evo, px, null, net); if (!h) return h; if (h.z !== z || !tot(h)) return 0;
      const c = mkCanvas(z, z), g = c.getContext('2d'); g.drawImage(h.c, 0, 0, z, z); g.globalCompositeOperation = 'source-in'; g.fillStyle = mode; g.fillRect(0, 0, z, z);
      v = { c, so: ++this.dem, z }; N.set(km, v); this.don(); return v;
    }
    const K = this.kho[evo]; if (!K) { this.tai(evo); return 0; } if (!K.a) return K.hong || now - K.t > this.CHO ? null : 0; if (!K.a[id] || !window.createImageBitmap) return null;
    v = { c: null, so: 0, z }; N.set(k, v); this.don(); const s = Math.min(z, this.CO), dat = c => { if (N.get(k) !== v) { if (c && c.close) c.close(); return; } v.c = c; v.so = ++this.dem; if (!this.gan[id + evo] || !tot(this.gan[id + evo]) || z >= this.gan[id + evo].z) this.gan[id + evo] = v; nudge(200); };
    createImageBitmap(this.tep(K.a, id), { resizeWidth: s, resizeHeight: s, resizeQuality: 'high' }).then(c => { dat(c); if (net && z > this.CO * 1.12) return this.chup(id, evo, z).then(b => { if (b && N.get(k) === v) dat(b); }); }).catch(() => { if (!v.c) v.hong = 1; }); return tam;
  },
  // nhiều ảnh quá thì bỏ bớt cái lâu dùng nhất (LRU), trì hoãn close() sang nhịp sau để không bao giờ đóng ImageBitmap đang vẽ dở trong khung hình hiện tại
  don() { while (this.nho.size > 360) { const [k, v] = this.nho.entries().next().value; this.nho.delete(k); v.bo = 1; for (const q in this.gan) if (this.gan[q] === v) delete this.gan[q]; const c = v.c; v.c = null; if (c && c.close) setTimeout(() => { try { c.close(); } catch (_) {} }, 120); } },
  bo() { for (const v of this.nho.values()) { v.bo = 1; const c = v.c; v.c = null; if (c && c.close) setTimeout(() => { try { c.close(); } catch (_) {} }, 120); } this.nho.clear(); this.gan = {}; }, // khung đổi cỡ hoặc máy vừa thu bộ nhớ hình
  // lúc rảnh thì tải trước gói ảnh, để vào mục Thú là có ngay
  truoc() { const n = navigator.connection; if (!this.GOI['anh/0'] || !Tran3D.duoc() || n && (n.saveData || n.effectiveType && n.effectiveType !== '4g')) return; const l = [...new Set([0, ...S.team.map(id => S.own[id].evo), 1, 2])]; (async () => { for (const n of l) if (!this.kho[n] && scr.name !== 'battle') { this.tai(n); await Tran3D.tep('anh/' + n).catch(() => {}); } })(); },

  // ---- máy vẽ ----
  may() {
    if (this.R || this.hong > 1) return !!this.R; const T = Tran3D.M.THREE, cv = document.createElement('canvas'); cv.id = 'thu3d'; cv.width = cv.height = 4;
    try {
      const r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, stencil: false, powerPreference: 'high-performance' }); r.setClearColor(0, 0); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.12; r.setPixelRatio(1);
      // cùng hướng đèn ban ngày của sân, sáng hơn một chút cho hợp nền giấy: trời hắt xuống, đất hắt lên, nắng trái phía trước, một vệt lạnh sau lưng
      const s = new T.Scene(), troi = new T.HemisphereLight('#e4efff', '#cfa06c', 2.05), nang = new T.DirectionalLight('#ffeccb', 2.75), lung = new T.DirectionalLight('#a9c8ff', .8); nang.position.set(-4.5, 8, 6); lung.position.set(5, 4, -6); nang.castShadow = true; nang.shadow.mapSize.set(1024, 1024); Object.assign(nang.shadow.camera, { left: -2, right: 2, top: 2.4, bottom: -1.6, near: 1, far: 20 }); nang.shadow.bias = -.0007; nang.shadow.normalBias = .02; nang.shadow.radius = 3; s.add(troi, nang, nang.target, lung);
      cv.addEventListener('webglcontextlost', e => { if (e.preventDefault) e.preventDefault(); if (this.R === R) { if (performance.now() - R.t0 < 8000) this.hong++; this.R = null; this.S = null; nudge(300); } }); // chuyển ứng dụng thì máy hay thu bộ nhớ hình: dựng lại, chỉ tính là hỏng khi vừa mở đã mất
      const R = { t0: performance.now(), neo: {}, r, s, cv, cam: new T.PerspectiveCamera(this.NUA * 2, 1, .3, 60), w: 0, h: 0 }; this.R = R; return true;
    } catch (e) { console.warn('thú 3D', e); this.hong = 9; return false; }
  },
  // khung máy của một con: trục xoay giữa chân, tâm nhìn và khoảng cách sao cho con thú nằm gọn trong ô vuông của hình vẽ, chân chạm đúng chỗ chân của hình vẽ
  khung(k) {
    if (this.K[k]) return this.K[k]; const P = Tran3D.M.hinhLuoi(k).attributes.position.array, n = P.length / 3, R = Math.PI / 180, lo = [9, 9], hi = [-9, -9]; for (let i = 0; i < n; i++) if (P[i * 3 + 1] < .35) for (const j of [0, 1]) { const v = P[i * 3 + j * 2]; lo[j] = Math.min(lo[j], v); hi[j] = Math.max(hi[j], v); }
    const fx = (lo[0] + hi[0]) / 2, fz = (lo[1] + hi[1]) / 2, g = this.NHIN * R, e = this.NGUOC * R, cg = Math.cos(g), sg = Math.sin(g), ce = Math.cos(e), se = Math.sin(e), f = (100 + LE) / Math.tan(this.NUA * R); let bk = 0, X = 0, Y = .7, xa = 7;
    for (let i = 0; i < n; i++) bk = Math.max(bk, Math.hypot(P[i * 3] - fx, P[i * 3 + 2] - fz));
    for (let l = 0; l < 12; l++) {
      let a = 1e9, b = -1e9, t = -1e9, d = 1e9; for (let i = 0; i < n; i++) { const x0 = P[i * 3] - fx, z0 = P[i * 3 + 2] - fz, x = x0 * cg + z0 * sg - X, z = z0 * cg - x0 * sg, y = P[i * 3 + 1] - Y, q = f / (xa - y * se - z * ce), u = x * q, v = (y * ce - z * se) * q; if (u < a) a = u; if (u > b) b = u; if (v > t) t = v; if (v < d) d = v; }
      const q = f / xa, k1 = Math.max((b - a) / 200, (t - d) / 184, bk * 2 * q / 262); X += (a + b) / 2 / q; Y += ((t + d) / 2 + (90 - Math.min(92, (t - d) / k1 / 2)) * k1) / q; xa *= .1 + .9 * k1; // chân nằm ở mức 190 trên 200
    }
    return this.K[k] = { fx, fz, X, Y, xa };
  },
  // con: tạo một con thú đứng một mình, trục xoay ở gốc
  conMoi(id, evo) { const M = Tran3D.M, k = id + (evo || ''), F = this.khung(k), g = new M.THREE.Group(), c = new M.Con({ id, evo, side: 0, i: 1, lv: 1 }, g); c.g.position.set(-F.fx, 0, -F.fz); c.yaw = 0; c.apTu(); return { k, id, evo, F, g, c }; },
  // bỏ một con. Vật liệu đầu tiên của mỗi loại thì giữ lại làm neo, vì bỏ hết là máy phải dịch lại chương trình vẽ cho con sau. giu: con khác còn dùng chung lưới
  boCon(o, giu) {
    const R = this.R; try { const m = o.c.mat, k = m.customProgramCacheKey(); if (R && !R.neo[k]) { R.neo[k] = m; m.dispose = () => {}; } o.c.huy(); } catch (e) { console.warn(e); } o.g.parent && o.g.parent.remove(o.g); const L = Tran3D.M.LUOI[o.k]; if (!giu && L && L.geo) L.geo.dispose();
  },
  // vẽ con o vào khung w x h px. o vuông cạnh z px (tính cả lề), góc trên trái ở (x, y); yaw, cao: người xem xoay thêm bao nhiêu độ
  ve(o, w, h, x, y, z, yaw = 0, cao = 0) {
    const R = this.R, F = o.F, c = R.cam, D = Math.PI / 180, e = (this.NGUOC + cao) * D, X = F.X * Math.max(0, Math.cos(Math.min(90, Math.abs(yaw)) * D)), CL = Tran3D.M.CL, dep = CL.dep.value; if (R.w !== w || R.h !== h) { R.w = w; R.h = h; R.r.setSize(w, h, false); }
    o.g.rotation.y = (this.NHIN + yaw) * D; c.position.set(X, F.Y + Math.sin(e) * F.xa, Math.cos(e) * F.xa); c.lookAt(X, F.Y, 0); c.setViewOffset(z, z, -x, -y, w, h); CL.dep.value = 1; for (const q of R.s.children) if (q.isGroup) q.visible = q === o.g; try { R.r.render(R.s, c); } finally { CL.dep.value = dep; }
  },
  // ảnh chụp to và nét của một dạng, ở đúng tư thế gói sẵn. Trả về canvas hoặc null
  async chup(id, evo, z) {
    const k = id + (evo || ''); if (this.hong > 1 || !Tran3D.TEP['thu/' + k]) return null; await Promise.all([Tran3D.tep('ma'), Tran3D.tep('thu/' + k)]); if (!this.may()) return null; const o = this.conMoi(id, evo);
    try { this.R.s.add(o.g); if (!this.R.san) { await this.R.r.compileAsync(this.R.s, this.R.cam); if (!this.R) return null; this.R.san = 1; } this.dung(o.c); this.ve(o, z, z, 0, 0, z); const c = mkCanvas(z, z); c.getContext('2d').drawImage(this.R.cv, 0, 0); return c; } finally { this.boCon(o, this.S && this.S.k === k); }
  },
  // tư thế chuẩn của ảnh tĩnh: mở mắt, đầu nhịp thở
  dung(c) { c.t = 0; c.ph = 0; c.chop = 1e9; c.nhamT = 0; c.nghiK = 0; c.buoc(0); },

  // ---- con đang sống ----
  // trang chu cần con này: chưa có thì tải rồi dựng, xong thì thay vào ảnh. Đổi dạng thì giữ nguyên góc đang xoay
  goi(chu, id, evo) {
    const k = id + (evo || ''), cu = this.S; if (cu && cu.chu === chu && cu.k === k) return cu; const s = this.S = { chu, k, id, evo, o: null, yaw: 0, cao: 0, vx: 0, t: now }; if (cu && cu.o) this.boCon(cu.o); if (cu && cu.chu === chu) { s.yaw = cu.yaw; s.cao = cu.cao; }
    const T = Tran3D, dung = () => { if (this.S !== s || !this.may()) return; const R = this.R; s.o = 0; const o = this.conMoi(id, evo); this.dung(o.c); R.s.add(o.g); const xong = () => { if (this.S !== s || this.R !== R) { this.boCon(o); return; } R.san = 1; o.c.nghiK = 1; o.c.chop = 1600; s.o = o; s.t = 0; nudge(400); }; if (R.san) xong(); else R.r.compileAsync(R.s, R.cam).then(xong, xong); }, hong = e => { console.warn('thú 3D', k, e); if (this.S === s) s.hong = 1; };
    if (T.da.has('ma') && T.da.has('thu/' + k)) try { dung(); } catch (e) { hong(e); } else Promise.all([T.tep('ma'), T.tep('thu/' + k)]).then(dung).catch(hong); return s;
  },
  // áp tư thế xương 3D từng khung hình cho kỹ năng xem trước (đồng bộ tuyệt đối với hiệu ứng và tự trả về tư thế nghỉ khi hết chiêu)
  apChieu(s, o, p3) {
    const c = o.c, F = o.F;
    if (!p3) {
      if (!s.daDien) return;
      s.daDien = 0;
      const zero = {};
      for (const t in c.k) zero[t] = {};
      c.dat(zero);
      c.ng[0] = c.ng[1] = c.ng[2] = 0;
      c.g.position.set(-F.fx, 0, -F.fz);
      c.nhamGiu = 0;
      if (c.un) { c.un.nhuomK.value = 0; c.un.chop.value = 0; }
      return;
    }
    s.daDien = 1;
    const bones = {};
    for (const t in c.k) bones[t] = p3.b && p3.b[t] ? p3.b[t] : {};
    c.dat(bones);
    const ng = p3.ng || [0, 0, 0], pos = p3.pos || [0, 0, 0];
    c.ng[0] = ng[0] || 0; c.ng[1] = ng[1] || 0; c.ng[2] = ng[2] || 0;
    c.g.position.set(-F.fx + (pos[0] || 0), pos[1] || 0, -F.fz + (pos[2] || 0));
    c.nhamGiu = p3.nham ? 1 : 0;
    if (c.un) {
      if (p3.mau && p3.mk > 0) { c.un.nhuom.value.set(p3.mau).convertSRGBToLinear(); c.un.nhuomK.value = p3.mk; }
      else c.un.nhuomK.value = 0;
      c.un.chop.value = p3.loe || 0;
    }
  },
  /* chỉ ngừng thú 3D khi bảng đang mở che kín hoàn toàn khung thú */
  cheKin(x0, y0, w0, h0) {
    if (!modals.length) return false;
    const m = modals[modals.length - 1], b = m && m.box;
    if (!b || (m.k != null && m.k < .99)) return false;
    return b.x <= x0 + 1 && b.y <= y0 + 1 && b.x + b.w >= x0 + w0 - 1 && b.y + b.h >= y0 + h0 - 1;
  },
  /* vẽ mô hình sống vào khung rộng L cao H đặt ở mép trái x0 của trang chu; ô vuông của con thú có tâm (cx, cy) trong khung, cạnh as. dong: tư thế 3D + độ dịch chuyển khi thả chiêu xem trước. Trả về 1 nếu đã vẽ, 0 thì nơi gọi tự vẽ ảnh tĩnh */
  song(chu, id, evo, dt, L, H, cx, cy, as, x0 = 0, dong = null) {
    if (!this.o() || this.hong > 1) return 0; const s = this.goi(chu, id, evo), o = s.o; if (!o) return 0; const dung = this.cheKin(x0, 0, L, H), q = Math.min(RS(), 2.2, Math.sqrt(1.1e6 / (L * H)));
    if (!s.keo && s.vx) { s.yaw += s.vx * dt; s.vx *= Math.pow(.93, dt / 16); if (Math.abs(s.vx) < .01) s.vx = 0; nudge(60); } if (s.yaw > 180) s.yaw -= 360; else if (s.yaw < -180) s.yaw += 360;
    try {
      const p3 = dong && dong.p3 && !calm() ? dong.p3 : null;
      if (!calm() && !dung) {
        s.t = Math.min(1, s.t + dt / 500);
        o.c.nghiK = p3 ? .18 : s.t;
        this.apChieu(s, o, p3);
        o.c.buoc(dt);
      } else if (calm() && s.daDien) {
        this.apChieu(s, o, null);
        o.c.apTu();
      }
      const sc = dong && !calm() ? dong.sc || 1 : 1, as1 = as * sc, cx1 = cx + (dong && !calm() ? dong.dx || 0 : 0), cy1 = cy + (dong && !calm() ? dong.dy || 0 : 0), dyaw = dong && !calm() ? (dong.yaw || 0) : 0, dcao = dong && !calm() ? (dong.cao || 0) : 0, z = as1 * LE_K, lx = LE / 200 * as1;
      this.ve(o, Math.round(L * q), Math.round(H * q), (cx1 - as1 / 2 - lx) * q, (cy1 - as1 / 2 - lx) * q, z * q, s.yaw + dyaw, s.cao + dcao);
      G.drawImage(this.R.cv, x0, 0, L, H); return 1;
    }
    catch (e) { console.warn('thú 3D', e); this.hong++; this.tha(chu); return 0; }
  },
  // chỗ chạm để xoay; không tự kéo góc về mặc định khi chạm (giữ nguyên góc người chơi, chạm đôi mới đặt lại)
  vungXoay(chu, x, y, w, h, onTap) {
    const s = this.S; if (!s || s.chu !== chu || !s.o) return; let px = 0, py = 0, pt = 0;
    zone('xoay', x, y, w, h, () => {
      if (now - (s.tapT || 0) < 300) { s.tapT = 0; const a = s.yaw, b = s.cao; s.vx = 0; if (Math.abs(a) + Math.abs(b) > .5) tw(calm() ? 1 : 360, k => { s.yaw = a * (1 - k); s.cao = b * (1 - k); }, 'io'); return; }
      s.tapT = now; if (onTap) return onTap(); TG.keu(s.id, { v: .85 });
    }, { snd: 0, ten: onTap ? 'Thả chiêu ngẫu nhiên · Kéo xoay 3D' : '', drag: (viec, X, Y) => {
      const S = this.S; if (!S || S.chu !== chu) return; if (viec === 'start') { S.keo = 1; S.vx = 0; } else if (viec === 'move') { const dx = X - px, dy = Y - py; S.yaw += dx * .75; S.cao = clamp(S.cao + dy * .35, -9, 47); S.vx = S.vx * .5 + dx * .75 / Math.max(8, now - pt || 8) * .5; this.biet = 1; } else { S.keo = 0; if (viec === 'cancel' || now - pt > 90 || calm()) S.vx = 0; else S.vx = clamp(S.vx, -.6, .6); } px = X; py = Y; pt = now; nudge(200); } });
  },
  // rời trang: trả mô hình và khung vẽ, giữ lại máy vẽ đã dịch sẵn
  tha(chu) { const s = this.S; if (!s || chu && s.chu !== chu) return; this.S = null; if (s.o) this.boCon(s.o); const R = this.R; if (R) { R.r.renderLists.dispose(); if (R.w > 4) { R.w = R.h = 4; R.r.setSize(4, 4, false); } } },
};

// ===== Xem trước kỹ năng 3D thật ở mục Thú: dùng đúng Tran3D.M.SAN (dienKN, DIEN, dienChung, Hieu), Battle tạm cô lập hoàn toàn với S =====
const Xem3D = window.Xem3D = {
  S: null, hong: 0,
  duoc() { return Tran3D.duoc() && Thu3D.hong <= 1 && this.hong <= 1; },
  M() { return Tran3D.M; },
  san() { const M = this.M(); return M && M.SAN && M.SAN.mo_ && !M.SAN.dong_ && M.SAN.xemThu ? M.SAN : null; },
  dangDien() { const N = this.san(); return !!(N && N.dangDien > 0); },
  daChinh() { const N = this.san(); return !!(N && N.cam && N.cam.daChinh); },
  laCham() { const M = this.M(); return !(M && M.CU && !M.CU.laCham()); },
  cuoi() { return this.S ? this.S.cuoi : -1; },
  gocDau() { const N = this.san(); if (N) { N.cam.gocDau(); nudge(500); } },
  nutGoc(x, y, z) { const M = this.M(); if (M && M.nutGoc) M.nutGoc(x, y, z); },
  // dựng Battle tạm hoàn toàn tách biệt với S, kinh nghiệm, nhật ký và bản lưu
  dungTran(id, evo, lv, idx, dang = 1) {
    const sp = SPECIES[id], petEl = sp.el, dumEl = Object.keys(EL).find(e => elMul(petEl, e) === 1) || 'co';
    const kn = knOf(id, evo), k = idx != null ? kn[idx] : null, d = k ? (typeof knEff === 'function' ? knEff(k, dang) : KN[k]) : null, nt = netK(id, evo);
    const canBan = !!d && (d.to === 'a' || d.to === 'A' || d.hoiY != null || d.hoiA != null || nt === 'cualo2');
    const can3Dich = !!d && (d.to === 'E' || d.to === '2' || /^r\d/.test(d.to || '') || nt === 'vere' || nt === 'de2');
    const lvEff = Math.max(lv || 1, idx != null ? (KN_MO[idx] || 1) : 1);
    const team0 = canBan ? [{ id: 'rom', lv: lvEff, evo: 0 }, { id, lv: lvEff, evo }, { id: 'rom', lv: lvEff, evo: 0 }] : [{ id, lv: lvEff, evo }];
    const team1 = can3Dich ? [{ id: 'rom', lv: lvEff, evo: 0 }, { id: 'rom', lv: lvEff, evo: 0 }, { id: 'rom', lv: lvEff, evo: 0 }] : [{ id: 'rom', lv: lvEff, evo: 0 }];
    const b = new Battle([team0, team1], Math.random);
    const caster = b.units.find(u => !u.side && u.i === 1) || b.units[0];
    caster.dang = dang === 2 ? 2 : 1;
    for (const u of b.units) {
      if (u === caster) continue;
      u.rom = u.side ? 1 : 2;
      u.ten = u.side ? 'Hình nhân rơm' : 'Đồng đội rơm';
      u.el = dumEl; u.el2 = null; u.nt = 'rom'; u.nk = {};
      u.max = u.hp = Math.max(2400, caster.max * 4);
      u.shield = 0; u.fx = {}; u.no = 0;
    }
    return { b, caster, k, d };
  },
  // nạp mã sân và lưới của con đang xem, rồi bày sân ở trạng thái đứng chờ (giữ nguyên góc nếu chỉ đổi nhánh cùng trang)
  mo(chu, id, evo, lv) {
    evo = +evo || 0; const k = id + (evo || ''), cu = this.S;
    if (cu && cu.chu === chu && cu.k === k) { cu.lv = lv; return cu; }
    const cungChu = !!(cu && cu.chu === chu), s = this.S = { chu, id, evo, lv, k, san: 0, cuoi: -1, dang: 1, choChieu: null, doi: (cu ? cu.doi : 0) + 1, tVe: 0 };
    if (cu && cu.tVe) { clearTimeout(cu.tVe); cu.tVe = 0; }
    const T = Tran3D, tep = ['ma', ...T.goiDC([id])]; if (T.TEP['thu/' + k]) tep.push('thu/' + k);
    const bat = async () => {
      if (this.S !== s || scr !== chu) return;
      const M = T.M; if (!M || !M.SAN || M.H3 && M.H3.chuan) return;
      const N = M.SAN;
      try {
        if (!N.mo_) {
          N.canh = null; N.cons = [];
          const cv = M.H3.cv || M.taoSan(); N.cv = cv;
          if (!N.mo(cv, 'xem', 0)) { this.hong = 9; return; }
          if (S.opt.c3 === 'nhe') N.datChat('nhe');
        } else {
          N.moLai(); N.doiSan('xem', 0);
        }
        N.cv.style.display = 'none';
        N.xemThu = 1; N.cam.xem = 1; N.cam.khoaNC = 0; N.cam.emVe = 0; N.ngoai = null;
        N.canNo = u => u.nt === 'muc2' ? 75 : 100;
        if (!cungChu) { N.cam.nc = { goc: 0, cao: 0, gan: 1, x: 0, z: 0 }; N.cam.toanCanh = true; N.cam.vua_ = {}; }
        if (typeof TG !== 'undefined' && TG.noi3d) TG.noi3d(N);
        M.CU.nghe(); M.canhCua();
        const { b, caster } = this.dungTran(id, evo, lv, null);
        if (!M.LUOI[k] && M.CAT) await M.CAT.chuan([caster]);
        if (this.S !== s || scr !== chu || M.H3 && M.H3.chuan) return;
        await N.vao(b.units, { ngay: true });
        if (this.S !== s || scr !== chu) return;
        s.san = 1; nudge(400);
        if (s.choChieu != null) { const idx = s.choChieu; s.choChieu = null; this.chieu(chu, id, evo, lv, idx); }
      } catch (e) { console.warn('xem 3D', k, e); this.hong++; }
    };
    if (tep.every(t => T.da.has(t))) bat(); else Promise.all(tep.map(t => T.tep(t))).then(bat, e => { console.warn('tải 3D xem', k, e); if (this.S === s) s.hong = 1; });
    return s;
  },
  // thả đúng một kỹ năng (0..3, bỏ trống là ngẫu nhiên khác lần trước) qua Battle tạm -> SAN.vao -> SAN.dien
  async chieu(chu, id, evo, lv, idx = null) {
    evo = +evo || 0;
    const s = this.mo(chu, id, evo, lv);
    if (idx == null) { const ds = [0, 1, 2, 3].filter(j => j !== s.cuoi); idx = ds[(Math.random() * ds.length) | 0]; }
    s.cuoi = idx;
    if (!s.san) { s.choChieu = idx; return; }
    const N = this.san(); if (!N) return;
    if (s.tVe) { clearTimeout(s.tVe); s.tVe = 0; }
    const doi = ++s.doi;
    try {
      const dang0 = s.dang || 1;
      const { b, caster, k, d } = this.dungTran(id, evo, lv, idx, dang0);
      if (!d) return;
      try { if (typeof TG !== 'undefined' && TG.sanTran) TG.sanTran([caster]); } catch (e) {}
      b.next(); b.take();
      for (const u of b.units) { u.shield = 0; u.fx = {}; } // xóa khiên/bổ trợ đầu trận của bị động hay bộ đồ để xem chiêu luôn bắt đầu sạch
      const allies = b.units.filter(u => !u.side && u !== caster), foes = b.units.filter(u => u.side);
      b.q = [caster, ...foes, ...allies]; b.cuaU = b.dang = caster; caster.no = 100; caster.cd = [0, 0, 0, 0]; caster.dang = dang0;
      if (d.hoi || d.hoiT || caster.nt === 'cualo2') for (const u of [caster, ...allies]) u.hp = Math.round(u.max * .55);
      if (d.sach || caster.nt === 'trau' && (d.hoi || d.khien || d.hoiT || d.khienT)) for (const u of [caster, ...allies]) u.fx.cham = 2;
      if (d.pha) for (const u of foes) u.shield = Math.round(caster.max * .45);
      if (d.cuop) for (const u of foes) u.no = 50;
      if (d.tan) for (const u of foes) u.fx.hang = 2;
      if (d.neu) for (const u of foes) u.fx[d.neu[0]] = 2;
      const tgt = d.to === 'a' ? (allies[0] || caster) : d.to === 'e' ? (foes.find(u => u.i === 1) || foes[0]) : b.targets(caster, k)[0];
      const chupTT = () => b.units.map(u => ({
        u, hp: u.hp, shield: u.shield, no: u.no, dang: u.dang || 1,
        fx: Object.assign({}, u.fx), dau: Object.assign({}, u.dau),
        bay: u.bay ? Object.assign({}, u.bay) : null,
      }));
      const traTT = ds => {
        for (const t of ds) {
          t.u.hp = t.hp; t.u.shield = t.shield; t.u.no = t.no; t.u.dang = t.dang;
          t.u.fx = Object.assign({}, t.fx); t.u.dau = Object.assign({}, t.dau);
          t.u.bay = t.bay ? Object.assign({}, t.bay) : null;
        }
      };
      const truoc = chupTT();
      b.play(idx, tgt);
      const evs = b.take();
      const sau = chupTT();
      const dangMoi = caster.dang || 1;
      traTT(truoc); // trả về đúng trạng thái trước khi ra chiêu để SAN.vao không bật sẵn khiên/hiệu ứng sớm
      await N.vao(b.units, { em: 1 });
      if (this.S !== s || s.doi !== doi || !N.xemThu) return;
      traTT(sau); // khôi phục số liệu cuối để mot('fx') và finally đồng bộ chuẩn sau khi diễn
      TS = typeof tocNay === 'function' ? tocNay()[0] : (S && S.opt && S.opt.spd || 1);
      nudge(Math.round(2800 / Math.max(.25, TS)));
      try {
        await N.dien(evs);
      } finally {
        if (this.S === s && s.doi === doi) TS = 1;
      }
      if (this.S !== s || s.doi !== doi || !N.xemThu) return;
      s.dang = dangMoi;
      caster.dang = dangMoi;
      const conC = N.con(caster);
      if (conC) { conC.datDang(dangMoi); if (N.tt) N.tt.dongBo(conC); }
      if (b.units.length > 2) {
        await new Promise(r => { s.tVe = setTimeout(r, 480); });
        s.tVe = 0;
        if (this.S !== s || s.doi !== doi || !N.xemThu || N.dangDien > 0) return;
        const idle = this.dungTran(id, evo, lv, null, s.dang);
        await N.vao(idle.b.units, { ngay: true });
      }
      nudge(300);
    } catch (e) { console.error('xem chiêu 3D', id, evo, idx, e); }
  },
  // vẽ sân 3D xem trước vào khung (x0, 0, L, H) trên canvas 2D CV. Trả về 1 nếu đã vẽ, 0 thì rơi về tĩnh/2D
  ve(chu, id, evo, lv, dt, L, H, x0 = 0, topH = 48, botH = 72) {
    if (!this.duoc()) return 0;
    const M = this.M(); if (M && M.H3 && M.H3.chuan) return 0;
    const s = this.mo(chu, id, evo, lv); if (!s || !s.san) return 0;
    const N = this.san(); if (!N) return 0;
    try {
      const pxW = Math.max(8, Math.round(L * U)), pxH = Math.max(8, Math.round(H * U));
      N.xemOff = [(x0 + OX) * U, OY * U];
      N.dprMay = Math.min(window.devicePixelRatio || 1, 2);
      if (Math.abs(pxW - N.w) >= 2 || Math.abs(pxH - N.h) >= 2) N.co(pxW, pxH);
      N.che(Math.round(topH * U), Math.round(botH * U));
      N.cv.style.display = 'none';
      const dung = Thu3D.cheKin(x0, 0, L, H);
      if (!dung) {
        if (N.dangDien > 0) TS = typeof tocNay === 'function' ? tocNay()[0] : 1;
        N.buoc(Math.min(dt, 50));
      }
      N.ve();
      G.drawImage(N.cv, x0, 0, L, H);
      if (!dung && N.ban) nudge(140);
      return 1;
    } catch (e) { console.warn('vẽ xem 3D', e); this.hong++; this.tha(chu); return 0; }
  },
  // rời trang: trả hết bộ nhớ hình của sân xem trước, để vào trận ngay sau đó vẫn chạy mượt
  tha(chu) {
    const s = this.S; if (!s || chu && s.chu !== chu) return;
    if (s.tVe) { clearTimeout(s.tVe); s.tVe = 0; }
    this.S = null; s.doi++; TS = 1;
    const M = this.M(), N = M && M.SAN;
    if (N && N.mo_ && N.xemThu && !(M.H3 && M.H3.chuan) && !(scr instanceof M.Fight3)) {
      M.dongSan ? M.dongSan() : N.cat();
    }
  },
};
// ===== Xem trước 3D toàn bộ 13 vật phẩm Hành Trang (5 Bảo vật + 8 Quà quê) dùng đúng SAN + dienHanhTrang =====
const XemHT3D = window.XemHT3D = {
  S: null, hong: 0,
  duoc() { return Tran3D.duoc() && Thu3D.hong <= 1 && this.hong <= 1; },
  M() { return Tran3D.M; },
  san() { const M = this.M(); return M && M.SAN && M.SAN.mo_ && !M.SAN.dong_ && M.SAN.xemThu ? M.SAN : null; },
  dangDien() { const s = this.S; return !!(s && s.dang); },
  dungTran(k) {
    const d = BAU[k] || QUA[k];
    const team0 = (S && S.team && S.team.length ? S.team : ['cualo', 'mang', 'dieu']).slice(0, 3).map(id => {
      const o = S && S.own && S.own[id];
      return { id, lv: o ? o.lv : 15, evo: o ? o.evo : 1 };
    });
    while (team0.length < 3) team0.push({ id: SP_IDS[team0.length], lv: 15, evo: 1 });
    const team1 = [{ id: 'cualo', lv: 15, evo: 0 }, { id: 'dieu', lv: 15, evo: 0 }, { id: 'heo', lv: 15, evo: 0 }];
    const b = new Battle([team0, team1], () => .5);
    const allies = b.units.filter(u => !u.side), foes = b.units.filter(u => u.side);
    for (const u of b.units) { u.shield = 0; u.fx = {}; u.no = 40; }
    if (d.hoi || d.hoiT && !d.suc) for (const u of allies) u.hp = Math.round(u.max * .55);
    if (d.sach) for (const u of allies) { u.fx.bong = 2; u.fx.cham = 2; }
    if (d.dung) { allies[0].hp = 0; }
    if (d.to === 'e' || d.to === 'E') for (const u of foes) u.hp = u.max;
    const tgts = d.to === 'a' ? [allies[0]] : d.to === 'g' ? [allies[0]] : d.to === 'A' ? allies : d.to === 'e' ? [foes[1] || foes[0]] : foes;
    return { b, d, allies, foes, tgts };
  },
  mo(chu, k) {
    const cu = this.S;
    if (cu && cu.chu === chu) {
      if (cu.san && cu.k !== k) this.dien(chu, k);
      else cu.k = k;
      return cu;
    }
    Xem3D.tha(); Thu3D.tha(); if (typeof Dao3D !== 'undefined' && Dao3D.dong) Dao3D.dong();
    const s = this.S = { chu, k, san: 0, dang: 0, doi: (cu ? cu.doi : 0) + 1, hong: 0 };
    const { b } = this.dungTran(k);
    const T = Tran3D, tep = ['ma', 'san/da', ...T.goiDC([k])];
    for (const u of b.units) {
      const tk = 'thu/' + u.id + (+u.evo || '');
      if (T.TEP[tk] && !tep.includes(tk)) tep.push(tk);
    }
    const bat = async () => {
      if (this.S !== s || scr !== chu) return;
      const M = T.M; if (!M || !M.SAN || M.H3 && M.H3.chuan) return;
      const N = M.SAN;
      try {
        if (!N.mo_) {
          N.canh = null; N.cons = [];
          const cv = M.H3.cv || M.taoSan(); N.cv = cv;
          if (!N.mo(cv, 'da', 0)) { this.hong = 9; s.hong = 1; return; }
          if (S.opt.c3 === 'nhe') N.datChat('nhe');
        } else {
          N.moLai(); N.doiSan('da', 0);
        }
        N.cv.style.display = 'none';
        N.xemThu = 1; N.cam.xem = 0; N.cam.khoaNC = 0; N.cam.emVe = 0; N.ngoai = null;
        N.canNo = u => u.nt === 'muc2' ? 75 : 100;
        N.cam.nc = { goc: 0, cao: 0, gan: 1, x: 0, z: 0 }; N.cam.toanCanh = true; N.cam.vua_ = {};
        if (typeof TG !== 'undefined' && TG.noi3d) TG.noi3d(N);
        M.CU.nghe(); M.canhCua();
        const cat = b.units.filter(u => !M.LUOI[u.id + (+u.evo || '')]);
        if (cat.length && M.CAT) await M.CAT.chuan(cat);
        if (this.S !== s || scr !== chu || M.H3 && M.H3.chuan) return;
        await N.vao(b.units, { ngay: true });
        if (this.S !== s || scr !== chu) return;
        s.san = 1; nudge(500);
        this.dien(chu, s.k);
      } catch (e) { console.warn('xem HT 3D', k, e); this.hong++; s.hong = 1; }
    };
    if (tep.every(t => T.da.has(t))) bat(); else Promise.all(tep.map(t => T.tep(t).catch(() => {}))).then(bat, () => { if (this.S === s) s.hong = 1; });
    return s;
  },
  async dien(chu, k) {
    if (this.S && this.S.chu === chu) this.S.k = k; // ghi món mới trước khi gọi mo, không thì mo và dien gọi nhau mãi
    const s = this.mo(chu, k);
    s.k = k;
    if (!s.san) return;
    const M = this.M(), N = this.san();
    if (!M || !N) return;
    const doi = ++s.doi;
    s.dang = 1;
    try {
      N.catDien();
      const { b, d, tgts } = this.dungTran(k);
      const chup = () => b.units.map(u => ({ u, hp: u.hp, shield: u.shield, no: u.no, fx: Object.assign({}, u.fx) }));
      const tra = ds => { for (const x of ds) { x.u.hp = x.hp; x.u.shield = x.shield; x.u.no = x.no; x.u.fx = Object.assign({}, x.fx); } };
      const truoc = chup();
      b.take();
      b.giup(d, tgts, d.ten);
      const evs = b.take();
      const sau = chup();
      tra(truoc);
      await N.vao(b.units, { ngay: true });
      if (this.S !== s || s.doi !== doi || !N.xemThu) return;
      if (d.dung) {
        const c0 = N.con(tgts[0]);
        if (c0) { c0.song = false; c0.guc(); N.bien.guc(c0); }
      }
      TS = typeof tocNay === 'function' ? tocNay()[0] : 1;
      nudge(Math.round(3600 / Math.max(.25, TS)));
      const motMuc = d.to === 'a' || d.to === 'e' || d.to === 'g' ? tgts[0] : null;
      if (typeof M.dienHanhTrang === 'function') {
        await M.dienHanhTrang({ t: 'ht', k, ten: d.ten, v: motMuc }, { b, hien: null });
      }
      if (this.S !== s || s.doi !== doi || !N.xemThu) return;
      tra(sau);
      if (evs.length) await N.dien(evs);
      nudge(400);
    } catch (e) {
      console.error('xem HT 3D dien', k, e);
    } finally {
      if (this.S === s && s.doi === doi) { s.dang = 0; TS = 1; }
    }
  },
  ve(chu, k, dt, L, H, x0 = 0, topH = 48, botH = 88) {
    if (!this.duoc()) return 0;
    const M = this.M(); if (M && M.H3 && M.H3.chuan) return 0;
    const s = this.mo(chu, k); if (!s || !s.san || s.hong) return 0;
    const N = this.san(); if (!N) return 0;
    try {
      const pxW = Math.max(8, Math.round(L * U)), pxH = Math.max(8, Math.round(H * U));
      N.xemOff = [(x0 + OX) * U, OY * U];
      N.dprMay = Math.min(window.devicePixelRatio || 1, 2);
      if (Math.abs(pxW - N.w) >= 2 || Math.abs(pxH - N.h) >= 2) N.co(pxW, pxH);
      N.che(Math.round(topH * U), Math.round(botH * U));
      N.cv.style.display = 'none';
      if (s.dang) TS = typeof tocNay === 'function' ? tocNay()[0] : 1;
      N.buoc(Math.min(dt, 50));
      N.ve();
      G.drawImage(N.cv, x0, 0, L, H);
      nudge(120);
      return 1;
    } catch (e) { console.warn('ve xem HT 3D', e); this.hong++; this.tha(chu); return 0; }
  },
  tha(chu) {
    const s = this.S; if (!s || chu && s.chu !== chu) return;
    this.S = null; s.doi++; s.dang = 0; TS = 1;
    const M = this.M(), N = M && M.SAN;
    if (N && N.mo_ && N.xemThu && !(M.H3 && M.H3.chuan) && !(scr instanceof M.Fight3)) {
      M.dongSan ? M.dongSan() : N.cat();
    }
  },
};
// ===== Bản đồ sống 3D (4.2): hòn đảo đất nặn nhìn từ trên chéo xuống, kéo & phóng to, thú đi lại quanh quê, rời màn trả sạch GPU =====
const Dao3D = window.Dao3D = {
  B: null, chu: null, hong: 0, tai: 0, _taiDc: 0, gio: null, taiThu: new Set(),
  duoc() { return Tran3D.duoc() && this.hong <= 1; },
  gioMay() { return typeof this.gio === 'number' ? this.gio : new Date().getHours(); },
  // chọn tối đa 8 con thú đang có, ưu tiên đội đang đánh rồi rải đều ba vùng quê
  chonThu(save) {
    if (!save || !save.own) return [];
    const out = [], da = new Set();
    const them = id => {
      if (!save.own[id] || da.has(id) || out.length >= 8) return;
      da.add(id);
      const sp = typeof SPECIES !== 'undefined' && SPECIES[id];
      out.push({ id, evo: save.own[id].evo || 0, que: QUE[id] != null ? QUE[id] : 0, el: sp ? sp.el : 'dat' });
    };
    for (const id of (save.team || [])) them(id);
    const theo = [[], [], []];
    for (const id of Object.keys(save.own)) if (!da.has(id)) theo[QUE[id] != null ? QUE[id] : 0].push(id);
    for (let k = 0; out.length < 8 && k < 12; k++) {
      let them1 = 0;
      for (let v = 0; v < 3; v++) if (theo[v][k]) { them(theo[v][k]); them1 = 1; }
      if (!them1) break;
    }
    return out;
  },
  _chonThuNho(save) {
    if (!save || !save.own) return [];
    const tm = save.team || [], own = save.own;
    let k = tm.join(',') + '|' + Object.keys(own).length;
    for (let i = 0; i < tm.length; i++) { const o = own[tm[i]]; k += ':' + (o ? o.evo : 0); }
    if (this._ctK === k && this._ctV) return this._ctV;
    this._ctK = k;
    return this._ctV = this.chonThu(save);
  },
  mo(chu, sel) {
    if (!this.duoc()) return null;
    if (this.B && this.B.mo_) { if (this.chu !== chu) { const m = Tran3D.M.DAO_AI && Tran3D.M.DAO_AI[sel]; if (m) this.B.ngay(m.x, m.z, 15.5); if (this.B.leoC) this.B.leoC.gg = null; } this.chu = chu; return this.B; }
    const T = Tran3D;
    if (T.M && T.M.Bando3D && T.M.LUOI && T.M.LUOI.dao_so) {
      try {
        const b = new T.M.Bando3D();
        if (!b.mo(420, 320, S && S.opt && S.opt.c3 || 'thuong')) { this.hong = 9; return null; }
        const m = T.M.DAO_AI && T.M.DAO_AI[sel] || T.M.DAO_AI && T.M.DAO_AI[0];
        if (m) b.ngay(m.x, m.z, 15.5);
        this.B = b; this.chu = chu;
        nudge(400);
        return b;
      } catch (e) { console.warn('đảo 3D', e); this.hong++; return null; }
    }
    if (!this.tai) {
      this.tai = 1;
      Promise.all([T.tep('ma'), T.tep('dao')]).then(() => { this.tai = 0; nudge(400); }, e => { console.warn('tải đảo 3D', e); this.tai = 0; this.hong++; });
    }
    return null;
  },
  ve(chu, dt, x0, y0, w, h, st) {
    if (!this.duoc()) return null;
    const b = this.mo(chu, st.sel);
    if (!b || !b.mo_) return null;
    if (st.leo != null) { const T = Tran3D, L = T.M && T.M.LUOI, t = ['troi', 'cay'].filter((k, i) => !L[i ? 'cl_so' : 'tr_giot'] && T.TEP[k]); if (t.length) { if (!this._taiLeo && !(this._hongLeo > 1)) { this._taiLeo = 1; Promise.all(t.map(k => T.tep(k))).then(() => { this._taiLeo = 0; nudge(400); }, e => { console.warn('tải Cây Đa', e); this._taiLeo = 0; this._hongLeo = (this._hongLeo || 0) + 1; }); } return null; } } // cành lá và thời tiết tải riêng, chưa xong thì vẽ cảnh phẳng
    try {
      const nhe3 = S && S.opt && S.opt.c3 === 'nhe';
      const q = Math.min(Math.max(RS(), nhe3 ? 1.15 : 1.65), nhe3 ? 1.25 : 2.25, Math.sqrt((nhe3 ? 9.5e5 : 2.4e6) / Math.max(1, w * h)));
      b.co(Math.round(w * q), Math.round(h * q));
      const ds = st.leo != null ? [] : this._chonThuNho(S), T = Tran3D, L = T.M && T.M.LUOI;
      if (L && T.TEP && ds.length) {
        for (let i = 0; i < ds.length; i++) {
          const p = ds[i], k = p.id + (p.evo || '');
          if (!L[k] && T.TEP['thu/' + k] && !this.taiThu.has(k)) {
            this.taiThu.add(k);
            T.tep('thu/' + k).then(() => {
              if (this.B && this.B.mo_ && this.B.nangCapThu3D) this.B.nangCapThu3D();
              nudge(300);
            }).catch(() => {});
          }
        }
      }
      if (ds.length) b.dongBoThu(ds, (id, evo) => artOf(id, evo, 96));
      const dung = Thu3D.cheKin(x0, y0, w, h);
      if (!dung) {
        const oSt = this._st || (this._st = {});
        oSt.gio = this.gioMay(); oSt.tet = typeof tetOn !== 'function' || tetOn() ? 1 : 0; oSt.it = calm() ? 1 : 0;
        for (const k in oSt) if (k !== 'gio' && k !== 'tet' && k !== 'it' && !(k in st)) delete oSt[k];
        Object.assign(oSt, st);
        b.buoc(dt, oSt);
        b.ve();
      }
      const sm0 = G.imageSmoothingEnabled, sq0 = G.imageSmoothingQuality;
      G.imageSmoothingEnabled = true; G.imageSmoothingQuality = 'high';
      G.drawImage(b.cv, x0, y0, w, h);
      G.imageSmoothingEnabled = sm0; if (sq0) G.imageSmoothingQuality = sq0;
      return b.diem(w, h);
    } catch (e) { console.warn('vẽ đảo 3D', e); this.hong++; this.dong(chu); return null; }
  },
  keo(dx, dy, w, h) { if (this.B && this.B.mo_) { this.B.c.keo = 1; this.B.keo(dx, dy, w, h); nudge(200); } },
  thaKeo() { if (this.B && this.B.mo_) { this.B.thaKeo(); nudge(300); } },
  phong(he) { if (this.B && this.B.mo_) { this.B.phong(he); nudge(300); } },
  toiAi(i) { const M = Tran3D.M; if (this.B && this.B.mo_ && M && M.DAO_AI && M.DAO_AI[i]) { const m = M.DAO_AI[i]; this.B.toi(m.x, m.z); nudge(400); } },
  toiVung(a) { const M = Tran3D.M; if (this.B && this.B.mo_ && M && M.DAO_VUNG && M.DAO_VUNG[a]) { const v = M.DAO_VUNG[a]; this.B.toi(v.x, v.z, v.dist); nudge(400); } },
  nhay(id) { if (this.B && this.B.mo_) { this.B.nhayThu(id); nudge(600); } },
  xuaMay(req) { if (this.B && this.B.mo_ && this.B.xuaMay) { this.B.xuaMay(req); nudge(2400); } },
  // rời màn mà màn mới cũng cần hòn đảo (Đảo và Cây Đa) thì giữ lại, khỏi dựng lần nữa
  nhuong(chu) { if (this.B && scr !== chu && (scr instanceof MapScr || scr instanceof DaScr)) return; this.dong(chu); },
  dong(chu) {
    if (chu && this.chu && this.chu !== chu) return;
    if (this.B) { try { this.B.dong(); } catch (e) { console.warn(e); } this.B = null; }
    this.chu = null;
  },
};
Object.assign(Tran3D.TEP, Thu3D.GOI);
{ let n = 0; const h = setInterval(() => { try { if (S && S.team && S.team.length === 3 && !document.hidden && (scr.name === 'thu' || !['title', 'boot', 'battle'].includes(scr.name) && ++n >= 6)) { clearInterval(h); Thu3D.truoc(); } } catch (e) { clearInterval(h); } }, 1000); }
