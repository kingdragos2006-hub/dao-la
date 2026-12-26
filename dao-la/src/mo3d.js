// ===== Mô hình 3D ở mục Thú =====
// Dùng lại đúng mô hình, vật liệu và cử động đứng chờ của trận 3D (3d/ma.js, 3d/thu/*). Hai cách hiện:
//   hinh(): ảnh tĩnh chụp sẵn từ mô hình, gói trong 3d/anh/<bước lớn>.js, cho thẻ và mặt nhỏ. drawArt tự hỏi hàm này nên thẻ, mặt, bảng đều theo
//   song(): một mô hình sống ở trang từng con, đứng chờ và kéo để xoay. Chỉ có một con một lúc, rời trang thì trả bộ nhớ
// Ảnh tĩnh và mô hình sống cùng một góc máy, nên lúc mô hình tới nơi thì thay vào chỗ ảnh mà không giật. 3D tắt hoặc hỏng thì mọi thứ về hình vẽ.
const Thu3D = window.Thu3D = {
  // [số byte, mã] của ba gói ảnh, do test/chup3d.cjs ghi
  GOI: {'anh/0': [645599, 'f4712a59'], 'anh/1': [588511, 'ed8d530d'], 'anh/2': [581815, 'b551378c']},
  MAN: { thu: 1, detail: 1, nhanh: 1, evo: 1, xemthu: 1 }, // màn nào dùng hình 3D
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
    if (!this.o()) return null; evo = +evo || 0; const z = Math.max(32, Math.ceil(px * LE_K / 16) * 16), k = id + evo + '_' + z, km = k + mode, N = this.nho; let v = N.get(mode ? km : k);
    const gan = this.gan[id + evo], tam = gan && gan.z >= z * .6 ? gan : 0; if (v) { if (v.c) return v; return v.hong ? null : tam; } // tam: trong lúc chờ đúng cỡ thì mượn ảnh cỡ gần đó
    if (mode) { const h = this.hinh(id, evo, px, null, net); if (!h) return h; if (h.z !== z) return 0; const c = mkCanvas(z, z), g = c.getContext('2d'); g.drawImage(h.c, 0, 0, z, z); g.globalCompositeOperation = 'source-in'; g.fillStyle = mode; g.fillRect(0, 0, z, z); v = { c, so: ++this.dem, z }; N.set(km, v); return v; }
    const K = this.kho[evo]; if (!K) { this.tai(evo); return 0; } if (!K.a) return K.hong || now - K.t > this.CHO ? null : 0; if (!K.a[id] || !window.createImageBitmap) return null;
    v = { c: null, so: 0, z }; N.set(k, v); this.don(); const s = Math.min(z, this.CO), dat = c => { if (N.get(k) !== v) { if (c.close) c.close(); return; } v.c = c; v.so = ++this.dem; if (!this.gan[id + evo] || z >= this.gan[id + evo].z) this.gan[id + evo] = v; nudge(200); };
    createImageBitmap(this.tep(K.a, id), { resizeWidth: s, resizeHeight: s, resizeQuality: 'high' }).then(c => { dat(c); if (net && z > this.CO * 1.12) return this.chup(id, evo, z).then(b => { if (b && N.get(k) === v) dat(b); }); }).catch(() => { if (!v.c) v.hong = 1; }); return tam;
  },
  // nhiều ảnh quá thì bỏ bớt cái cũ nhất
  don() { while (this.nho.size > 150) { const [k, v] = this.nho.entries().next().value; this.nho.delete(k); for (const q in this.gan) if (this.gan[q] === v) delete this.gan[q]; if (v.c && v.c.close) v.c.close(); } },
  bo() { this.nho.clear(); this.gan = {}; }, // khung đổi cỡ hoặc máy vừa thu bộ nhớ hình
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
  /* vẽ mô hình sống vào khung rộng L cao H đặt ở mép trái x0 của trang chu; ô vuông của con thú có tâm (cx, cy) trong khung, cạnh as. dong: tư thế 3D + độ dịch chuyển khi thả chiêu xem trước. Trả về 1 nếu đã vẽ, 0 thì nơi gọi tự vẽ ảnh tĩnh */
  song(chu, id, evo, dt, L, H, cx, cy, as, x0 = 0, dong = null) {
    if (!this.o() || this.hong > 1) return 0; const s = this.goi(chu, id, evo), o = s.o; if (!o) return 0; const dung = modals.length > 0, q = Math.min(RS(), 2.2, Math.sqrt(1.1e6 / (L * H)));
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
  // chỗ chạm để xoay; chạm một cái thì gọi onTap (thả chiêu xem trước) hoặc quay về góc đầu
  vungXoay(chu, x, y, w, h, onTap) {
    const s = this.S; if (!s || s.chu !== chu || !s.o) return; let px = 0, py = 0, pt = 0;
    zone('xoay', x, y, w, h, () => { if (onTap) { onTap(); const a = s.yaw, b = s.cao; s.vx = 0; if (Math.abs(a) + Math.abs(b) > 25) tw(calm() ? 1 : 300, k => { s.yaw = a * (1 - k); s.cao = b * (1 - k); }, 'io'); return; } TG.keu(s.id, { v: .85 }); const a = s.yaw, b = s.cao; s.vx = 0; if (Math.abs(a) + Math.abs(b) > .5) tw(calm() ? 1 : 360, k => { s.yaw = a * (1 - k); s.cao = b * (1 - k); }, 'io'); }, { snd: 0, ten: onTap ? 'Thả chiêu ngẫu nhiên · Kéo xoay 3D' : '', drag: (viec, X, Y) => {
      const S = this.S; if (!S || S.chu !== chu) return; if (viec === 'start') { S.keo = 1; S.vx = 0; } else if (viec === 'move') { const dx = X - px, dy = Y - py; S.yaw += dx * .75; S.cao = clamp(S.cao + dy * .35, -9, 47); S.vx = S.vx * .5 + dx * .75 / Math.max(8, now - pt || 8) * .5; this.biet = 1; } else { S.keo = 0; if (viec === 'cancel' || now - pt > 90 || calm()) S.vx = 0; else S.vx = clamp(S.vx, -.6, .6); } px = X; py = Y; pt = now; nudge(200); } });
  },
  // rời trang: trả mô hình và khung vẽ, giữ lại máy vẽ đã dịch sẵn
  tha(chu) { const s = this.S; if (!s || chu && s.chu !== chu) return; this.S = null; if (s.o) this.boCon(s.o); const R = this.R; if (R) { R.r.renderLists.dispose(); if (R.w > 4) { R.w = R.h = 4; R.r.setSize(4, 4, false); } } },
};
Object.assign(Tran3D.TEP, Thu3D.GOI);
{ let n = 0; const h = setInterval(() => { try { if (S && S.team && S.team.length === 3 && !document.hidden && (scr.name === 'thu' || !['title', 'boot', 'battle'].includes(scr.name) && ++n >= 6)) { clearInterval(h); Thu3D.truoc(); } } catch (e) { clearInterval(h); } }, 1000); }
