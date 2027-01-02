// ===== Sân 3D: thú, camera, chất lượng, đo khung hình, và chỗ diễn mọi sự kiện của trận =====
const RAD = Math.PI / 180, v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
// Tâm mặt sân phẳng thực tế của từng vùng (sân gạch gốc đa z∈[-3.15,6.53], Bãi Sương [-4.14,5.98], Đỉnh Sấm [-4.65,6.05], Vịnh Nồm [-4.32,4.92], xem trước [0,0])
const TAM_SAN = { da: [0, 1.35], suong: [0, .72], sam: [0, .65], nom: [0, .3], xem: [0, 0] };
const tamSan = () => (typeof SAN !== 'undefined' && TAM_SAN[SAN.vung]) || [0, 0];
// Ba chỗ đứng [x, z, hướng nhìn] của đội mình quanh tâm sân: 0 cánh trái, 1 giữa (đứng nhô lên), 2 cánh phải. Đội địch quay ngược 180 độ quanh tâm sân. Đội chỉ có 2 con đứng cân đối hai cánh
const CHO = [[-2.45, -2.45, 60], [-1.9, -.6, 60], [-2.75, 1.3, 60]], CHO2 = [[-2.4, -1.45, 60], [-2.4, .65, 60]], TEN_CHO = ['Cánh trái', 'Giữa', 'Cánh phải'], QUAY_DICH = -100; // QUAY_DICH: hướng nhìn của địch, hơi nghiêng về máy cho thấy mặt
const choDung = (i, side, tong) => { const [tx, tz] = tamSan(), [x, z, h] = (tong === 2 && !(typeof SAN !== 'undefined' && SAN.xemThu) ? CHO2[i] : CHO[i]) || CHO[1]; return side ? { x: tx - x, z: tz - z, yaw: QUAY_DICH } : { x: tx + x, z: tz + z, yaw: h }; };
const TO_TRUM = 1.42, khoaDang = u => u.id + (+u.evo || ''), daNan = u => !!LUOI[khoaDang(u)]; // trùm to gấp rưỡi; mỗi dáng tiến hoá một lưới riêng
const DIEN = {}, NGHI = {}; // DIEN[id][kỹ năng](c): cách đánh của từng con. NGHI[id](con, t): cử động riêng lúc đứng chờ
// chữ nổi trong trận. Trong game thì viết bằng hình (bt.js, nk.js); trang thử dùng bản game cũ, chưa có bh(), nên vẫn viết bằng lời
const CHU3 = typeof LOIH === 'object' ? { do_: '{khien}', khien: '{khien}+', fx: (id, ten) => ten ? LOIH.fx(id) : `{f_${id}}`, cuoi: '{cuoi}', dau: '{dau}', mat: id => `{f_${id}}{luot}−1`, net: '{net}', sach: '{sach}', vo: '{pha}', day: '{song}', duNo: '{no}{tich}', dau_: (chi, m) => LOI.dau(chi, m) }
  : { do_: 'Đỡ', khien: 'Khiên ', fx: id => FX[id].ten, cuoi: 'Đi sau cùng', dau: 'Đi ngay', mat: id => id === 'ngu' ? 'Đang ngủ, mất lượt' : 'Tê! Mất lượt', net: '', sach: 'Gỡ sạch', vo: 'Vỡ khiên', day: 'Đứng dậy', duNo: 'Đủ nộ', dau_: (chi, m) => chi ? 'Chí mạng' + (m > 1 ? ', khắc hệ' : '') : m > 1 ? 'Khắc hệ' : m < 1 ? 'Bị kháng' : '' };
const VA = { lua: 'lua', co: 'co', dat: 'dat', dien: 'dien', nuoc: 'nuoc', gio: 'gio', bang: 'bang', sat: 'sat', doc: 'doc', vo: 'vo', via: 'via', dem: 'dem' }; // 12 hệ, 12 chất riêng
const AN_SAN = { luoi: 0, nham: 1, matDu: 1 }; // khớp mặc định thu về 0 ở lớp diễn (lưỡi cóc)
const coS = (ten, s) => s == null ? (AN_SAN[ten] === 0 ? [0, 0, 0] : [1, 1, 1]) : typeof s === 'number' ? [s, s, s] : s;
const MAU_CHINH = { lua: '#f7661e', nuoc: '#248ae0', co: '#5eb83e', dat: '#b8763e', dien: '#ffca18', gio: '#4cccb5', bang: '#4ad4fa', sat: '#7d99b0', doc: '#9634cc', vo: '#d62839', via: '#7c6ee6', dem: '#3c2668' };
const KHIEN = { lua: '#ff8a48', co: '#7ed454', dat: '#d49a56', dien: '#ffd84a', nuoc: '#48b2f0', gio: '#66dec8', bang: '#68e2ff', sat: '#9cb8cc', doc: '#b85ee6', vo: '#eb4d5a', via: '#9b8ef5', dem: '#6c50a8' }; // màu khiên chủ đạo theo 12 hệ
const MAU_ROI = { lua: '#ffbd80', nuoc: '#98dcff', co: '#b8f596', dat: '#f2cb94', dien: '#fff098', gio: '#a2f5e6', bang: '#a8ecff', sat: '#d2e2f0', doc: '#dca2ff', vo: '#ff9ca4', via: '#c8beff', dem: '#9e80f2' };
const _VM_BAN = new THREE.Color('#6fd862'), _VM_DICH = new THREE.Color('#ff682a'), _VM_LUOT = new THREE.Color('#ffd84e');
const TAY0 = x => ({ r: [0, 0, 0], p: [0, 0, 0], s: coS(x && x[0]).slice() });

/* Một con thú trên sân. Tư thế = lớp nghỉ (I) cộng lớp diễn (A); lớp diễn do các hàm đánh điều khiển.
   Khớp đổi bằng c.dong({ten: {r:[độ x,y,z], p:[x,y,z] dời thêm, s:số hoặc [x,y,z]}}, ms, ease). Số nào không ghi thì về mặc định */
class Con {
  constructor(u, scene, tong = 3) {
    this.u = u; this.id = u.id; this.side = u.side; this.i = u.i; this.evo = +u.evo || 0; this.to = u.boss ? TO_TRUM : 1; this.tong = tong; const L = this.luoi(u), X = L.xuong; this.diem = Object.assign({ cao: 1.6, tam: [0, .7, 0], mieng: [0, .7, .5], tay: [.4, .7, .4], beo: .6 }, L.diem); this.ph = u.i * 1.7 + u.side * 2.3; this.song = true; this.t = 0;
    const s = u.side ? -1 : 1; this.nha = choDung(u.i, u.side, tong); this.s = s; // s: 1 thì địch ở +x, -1 thì địch ở -x
    this.g = new THREE.Group(); this.lat = new THREE.Group(); this.g.add(this.lat); this.g.position.set(this.nha.x, 0, this.nha.z); this.yaw = this.nha.yaw; this.ng = [0, 0, 0]; // ng: ngả cả con (độ)
    this.B = X.map(() => new THREE.Bone()); this.R0 = []; this.k = {}; X.forEach(([ten, p, a, b, c], i) => { const q = p < 0 ? [0, 0, 0] : X[p].slice(2); this.R0[i] = [a - q[0], b - q[1], c - q[2]]; this.B[i].rotation.order = 'YXZ'; if (p >= 0) this.B[p].add(this.B[i]); this.k[ten] = i; });
    this.mat = this.chatLieu(); this.un = this.mat.userData.u; this.mesh = new THREE.SkinnedMesh(this.hinh(), this.mat); this.mesh.add(this.B[0]); X.forEach(([, p, a, b, c], i) => this.B[i].position.set(...this.R0[i])); this.mesh.updateMatrixWorld(true); this.mesh.bind(new THREE.Skeleton(this.B)); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 3); /* khai sẵn: không có thì lần vẽ đầu three đi tính xương cho từng đỉnh, khựng 20 tới 60 ms */ this.lat.add(this.mesh); this.lat.scale.setScalar(this.to);
    this.I = X.map(() => TAY0()); this.A = X.map(x => TAY0(x)); this.cu = X.map(() => 0); this.nhin = 1; this.chop = 1500 + Math.random() * 3000; this.nhamT = 0; this.nhamGiu = 0; this.n = 0; this.nghiK = 1; this.dang = (u && u.dang) || 1; this.dangK = this.dang === 2 ? 1 : 0; this.set = (ten, r, p, s) => { const i = this.k[ten]; if (i == null) return; const a = this.I[i]; if (r) { a.r[0] = r[0]; a.r[1] = r[1]; a.r[2] = r[2]; } if (p) { a.p[0] = p[0]; a.p[1] = p[1]; a.p[2] = p[2]; } if (s) { a.s[0] = s[0]; a.s[1] = s[1]; a.s[2] = s[2]; } }; if (this.co('matDu')) { const du = this.dang === 2; this.I[this.k.matDu].s = du ? [1, 1, 1] : [.0001, .0001, .0001]; if (du) { if (this.co('matCuoi')) this.I[this.k.matCuoi].s = [.0001, .0001, .0001]; if (this.co('mat')) this.I[this.k.mat].s = [.0001, .0001, .0001]; } } scene.add(this.g); this.khopYaw(); this.apTu();
  }
  datDang(d) { this.dang = d === 2 ? 2 : 1; }
  luoi() { return LUOI[khoaDang(this.u)]; }
  chatLieu() { return matDat({ goclua: this.id === 'cualo' ? 1.25 : 0, luc: .42, tt: 1 }); }
  hinh() { return hinhLuoi(khoaDang(this.u)); }
  co(ten) { return this.k[ten] != null; }
  khopYaw() { this.g.rotation.y = this.yaw * RAD; this.lat.rotation.set(this.ng[0] * RAD, this.ng[1] * RAD, this.ng[2] * RAD); }
  // ---- khớp ----
  dat(o) { for (const ten in o) { const i = this.k[ten]; if (i == null) continue; this.cu[i]++; const a = this.A[i], q = o[ten], s = coS(ten, q.s); a.r = (q.r || [0, 0, 0]).slice(); a.p = (q.p || [0, 0, 0]).slice(); a.s = s.slice(); } }
  dong(o, ms = 200, ease = 'out') {
    const ds = []; for (const ten in o) { const i = this.k[ten]; if (i == null) continue; const a = this.A[i], q = o[ten], s = coS(ten, q.s); ds.push([i, ++this.cu[i], a.r.slice(), a.p.slice(), a.s.slice(), q.r || [0, 0, 0], q.p || [0, 0, 0], s]); }
    return tw(ms, k => { for (const [i, n, r, p, s, r1, p1, s1] of ds) { if (this.cu[i] !== n) continue; const a = this.A[i]; for (let j = 0; j < 3; j++) { a.r[j] = r[j] + (r1[j] - r[j]) * k; a.p[j] = p[j] + (p1[j] - p[j]) * k; a.s[j] = s[j] + (s1[j] - s[j]) * k; } } }, ease);
  }
  ve(ms = 220, ease = 'io') { const o = {}; for (const t in this.k) o[t] = {}; return this.dong(o, ms, ease); } // mọi khớp về tư thế đứng
  // trả thú về vị trí và tư thế nghỉ thật êm khi bị cắt ngang chiêu (không giật tức thời)
  veEm(ms = 85) {
    this.song = true; this.nghiK = 1; this.nhamGiu = 0; this.nhamT = 0; this.dangDanh = 0; this.banDien = 0;
    const p = this.g.position, lp = this.lat.position, dyaw = leGoc(this.nha.yaw - this.yaw);
    const x0 = p.x, y0 = p.y, z0 = p.z, w0 = this.yaw, ng0 = this.ng.slice(), lx0 = lp.x, ly0 = lp.y, lz0 = lp.z, sc0 = this.lat.scale.x || this.to;
    const u = this.un, ch0 = u && u.chop ? u.chop.value : 0, nh0 = u && u.nhuomK ? u.nhuomK.value : 0, to0 = u && u.toi ? u.toi.value : 0;
    const lech = Math.hypot(x0 - this.nha.x, y0, z0 - this.nha.z) > .04 || Math.abs(dyaw) > 1.5 || Math.hypot(ng0[0], ng0[1], ng0[2]) > 1.5 || Math.hypot(lx0, ly0, lz0) > .02 || Math.abs(sc0 - this.to) > .03;
    if (calm() || ms <= 1) {
      this.n++; this.tdN = (this.tdN || 0) + 1; this.loeN = (this.loeN || 0) + 1; this.nhN = (this.nhN || 0) + 1;
      p.set(this.nha.x, 0, this.nha.z); this.yaw = this.nha.yaw; this.ng = [0, 0, 0]; lp.set(0, 0, 0); this.lat.scale.setScalar(this.to);
      if (u) { u.toi.value = 0; u.nhuomK.value = 0; u.chop.value = 0; }
      const o0 = {}; for (const t in this.k) o0[t] = {}; this.dat(o0); this.apTu();
      return Promise.resolve();
    }
    this.ve(ms, 'out');
    if (u && (ch0 > .01 || nh0 > .01 || to0 > .01)) {
      const ln = this.loeN = (this.loeN || 0) + 1, nn = this.nhN = (this.nhN || 0) + 1;
      tw(ms, k => { if (this.loeN === ln) u.chop.value = ch0 * (1 - k); if (this.nhN === nn) { u.nhuomK.value = nh0 * (1 - k); u.toi.value = to0 * (1 - k); } }, 'out');
    }
    if (!lech) {
      p.set(this.nha.x, 0, this.nha.z); this.yaw = this.nha.yaw; this.ng = [0, 0, 0]; lp.set(0, 0, 0); this.lat.scale.setScalar(this.to);
      return Promise.resolve();
    }
    const n = ++this.n, tn = this.tdN = (this.tdN || 0) + 1;
    return tw(ms, k => {
      if (this.n !== n || this.tdN !== tn) return;
      p.set(x0 + (this.nha.x - x0) * k, y0 * (1 - k), z0 + (this.nha.z - z0) * k);
      this.yaw = w0 + dyaw * k;
      this.ng[0] = ng0[0] * (1 - k); this.ng[1] = ng0[1] * (1 - k); this.ng[2] = ng0[2] * (1 - k);
      lp.set(lx0 * (1 - k), ly0 * (1 - k), lz0 * (1 - k));
      this.lat.scale.setScalar(sc0 + (this.to - sc0) * k);
    }, 'out');
  }
  nhun(k, ms = 120, ease = 'out') { return this.dong({ goc: { s: [1 / Math.sqrt(k), k, 1 / Math.sqrt(k)] } }, ms, ease); } // bẹp (k<1) hoặc vươn (k>1) cả con, giữ nguyên thể tích
  // ---- dời cả con ---- o: {x, z, y, yaw}; cao: nhảy vòng cung cao bao nhiêu
  di(o, ms = 260, { cao = 0, ease = 'io' } = {}) { const n = ++this.n, p = this.g.position, a = [p.x, p.y, p.z, this.yaw], b = [o.x == null ? a[0] : o.x, o.y == null ? 0 : o.y, o.z == null ? a[2] : o.z, o.yaw == null ? a[3] : o.yaw]; return tw(ms, k => { if (this.n !== n) return; p.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + Math.sin(clamp(k, 0, 1) * Math.PI) * cao, a[2] + (b[2] - a[2]) * k); if (!o.xoay) this.yaw = a[3] + (b[3] - a[3]) * k; }, ease); }
  huongToi(q) { const p = q.g ? q.g.position : q, d = Math.atan2(p.x - this.g.position.x, p.z - this.g.position.z) / RAD; return d; } // góc để nhìn thẳng vào một con hoặc một điểm
  truoc(q, cach = 1.25) { const p = q.g.position, dx = this.nha.x - p.x, dz = this.nha.z - p.z, l = Math.hypot(dx, dz) || 1; return { x: p.x + dx / l * cach, z: p.z + dz / l * cach, yaw: this.huongToi(q) }; } // chỗ đứng sát trước mặt con q
  // sang đứng chỗ khác (0, 1, 2) cùng phe
  doiCho(i, ms = 420) { this.u.i = this.i = i; this.nha = choDung(i, this.side, this.tong); this.nhun(.85, 70).then(() => this.nhun(1, 200, 'back')); return this.veNha(ms, .55); }
  aoSat(q, cach, ms, cao, ease = 'in') { return this.di(this.truoc(q, cach), ms, { cao, ease }); }
  veNha(ms = 320, cao = .25, ease = 'io') { this.yaw = this.nha.yaw + leGoc(this.yaw - this.nha.yaw); /* vừa xoay mấy vòng xong thì quay về theo đường ngắn, không tháo ngược lại cả mấy vòng */ return this.di({ x: this.nha.x, z: this.nha.z, y: 0, yaw: this.nha.yaw }, ms, { cao, ease }); }
  // vị trí thật trên sân của một điểm: 'mieng' 'tay' 'tam' 'dinh' 'chan', tên khớp, hoặc [x,y,z] trong toạ độ con thú
  noi(d = 'tam') { if (d === 'chan') return this.g.position.clone(); if (d === 'dinh') d = [0, this.diem.cao, 0]; if (typeof d === 'string' && this.diem[d] == null && this.k[d] != null) { this.g.updateMatrixWorld(true); return this.B[this.k[d]].getWorldPosition(v3()); } const q = typeof d === 'string' ? this.diem[d] : d; this.g.updateMatrixWorld(); return this.lat.localToWorld(v3(...q)); }
  // ---- phản ứng chung ----
  loe(k = .55, ms = 200) { const n = this.loeN = (this.loeN || 0) + 1; this.un.chop.value = k; return tw(ms, e => { if (this.loeN === n) this.un.chop.value = k * (1 - e); }, 'lin'); } // loé trắng
  nhuom(mau, k, ms = 200) { const n = this.nhN = (this.nhN || 0) + 1, a = this.un.nhuomK.value; if (mau) this.un.nhuom.value.set(mau).convertSRGBToLinear(); return tw(ms, e => { if (this.nhN === n) this.un.nhuomK.value = a + (k - a) * e; }); } // phủ màu (nóng đỏ, xỉn...), k 0 là hết
  nham(giu) { this.nhamGiu = giu ? 1 : 0; } // nhắm mắt cho tới khi mở
  async trungDon(luc = 1, tu) { // bị đánh: loé, bẹp, bật lùi rồi về
    if (!this.song) return; this.loe(.35 + .2 * luc); this.nhamT = 260; const p = this.lat.position, d = tu ? v3().subVectors(this.g.position, tu.g ? tu.g.position : tu).setY(0) : v3(-this.s, 0, 0); if (d.lengthSq() < .01) d.set(-this.s, 0, 0); d.normalize().multiplyScalar(.16 + .16 * luc).applyAxisAngle(v3(0, 1, 0), -this.yaw * RAD); const n = this.tdN = (this.tdN || 0) + 1;
    this.dong({ goc: { s: [1.12, .84, 1.12] }, dau: { r: [-14, 0, 0] } }, 70).then(() => this.song && this.tdN === n && this.dong({ goc: {}, dau: {} }, 260, 'back')); await tw(80, k => { if (this.tdN === n) p.set(d.x * k, 0, d.z * k); }); return tw(240, k => { if (this.tdN === n) p.set(d.x * (1 - k), 0, d.z * (1 - k)); }, 'io');
  }
  async neDon() { const n = this.tdN = (this.tdN || 0) + 1, p = this.lat.position, h = this.i === 0 ? 1 : -1; await tw(130, k => { if (this.tdN === n) { p.x = .75 * h * k; p.y = .28 * Math.sin(k * Math.PI); this.ng[2] = -16 * h * k; } }); await wait(90); return tw(200, k => { if (this.tdN === n) { p.x = .75 * h * (1 - k); p.y = 0; this.ng[2] = -16 * h * (1 - k); } }, 'io'); }
  async guc() { this.song = false; this.nhamGiu = 1; const n = this.tdN = (this.tdN || 0) + 1, p = this.lat.position; this.nghiK = 0; this.ve(200); await tw(140, k => { if (this.tdN === n) { p.set(0, .3 * Math.sin(k * 1.57), 0); this.ng[2] = -this.s * 14 * k; } }); tw(600, k => { this.un.toi.value = .55 * k; }, 'lin'); await tw(360, k => { if (this.tdN === n) { const b = this.diem.beo * .55; p.set(this.s * -.1 * k, .3 * (1 - k) + b * k, 0); this.ng[2] = -this.s * (14 + 72 * k); } }, 'bounce'); SAN.hieu && SAN.hieu.bui(this.noi('chan'), 6); }
  async dungDay() { this.song = true; this.tdN = (this.tdN || 0) + 1; const n = this.tdN, p = this.lat.position, a = this.ng[2], y = p.y, x = p.x; tw(300, k => { this.un.toi.value = .55 * (1 - k); }); await tw(340, k => { if (this.tdN === n) { this.ng[2] = a * (1 - k); p.set(x * (1 - k), y * (1 - k) + .35 * Math.sin(Math.min(1, k) * Math.PI), 0); } }, 'io'); this.nghiK = 1; this.nhamGiu = 0; }
  async nhay(cao = .5, ms = 380) { this.nhun(.82, 90); await wait(90); this.nhun(1.12, 120); await this.di({ x: this.g.position.x, z: this.g.position.z }, ms, { cao, ease: 'lin' }); await this.nhun(.86, 70); this.nhun(1, 200, 'back'); }
  // ---- mỗi khung hình ----
  buoc(dt) {
    this.t += dt; const t = this.t * .001 + this.ph, I = this.I, K = this.k;
    const sr = (ten, x, y, z) => { const i = K[ten]; if (i != null) { const r = I[i].r; r[0] = x; r[1] = y; r[2] = z; } };
    const ss = (ten, x, y, z) => { const i = K[ten]; if (i != null) { const s = I[i].s; s[0] = x; s[1] = y; s[2] = z; } };
    const q = this.nghiK, h = Math.sin(t * 2.3) * q;
    ss('goc', 1 - h * .012, 1 + h * .02, 1 - h * .012);
    sr('than', Math.sin(t * 1.15) * .8 * q, 0, Math.sin(t * 1.15 + 1) * 1.1 * q);
    sr('dau', Math.sin(t * 2.3 - .6) * 1.2 * q, Math.sin(t * .6) * 4 * q, 0);
    sr('tayT', 0, 0, h * 2.4); sr('tayP', 0, 0, -h * 2.4); sr('duoi', 0, Math.sin(t * 2.6) * 7 * q, 0);
    this.dangK += ((this.dang === 2 ? 1 : 0) - this.dangK) * Math.min(1, dt / 145);
    { const f = NGHI[khoaDang(this.u)] || NGHI[this.id]; if (f) f(this, t, q); }
    this.chop -= dt; if (this.chop < 0) { this.nhamT = Math.max(this.nhamT, 120); this.chop = 1800 + Math.random() * 3600; } if (this.nhamT > 0) this.nhamT -= dt; const m = this.nhamGiu || this.nhamT > 0;
    ss('mat', 1, m ? .05 : 1, 1); ss('nham', m ? 1 : .0001, m ? 1 : .0001, m ? 1 : .0001);
    if (K.matDu != null) {
      const du = this.dangK > .5;
      ss('matCuoi', du ? .0001 : 1, du ? .0001 : 1, du ? .0001 : 1);
      ss('matDu', du ? 1 : .0001, du ? 1 : .0001, du ? 1 : .0001);
      if (du) { ss('mat', .0001, .0001, .0001); ss('nham', .0001, .0001, .0001); }
    }
    this.apTu();
  }
  apTu() { const D = RAD; for (let i = 0; i < this.B.length; i++) { const b = this.B[i], a = this.A[i], n = this.I[i], o = this.R0[i]; b.position.set(o[0] + n.p[0] + a.p[0], o[1] + n.p[1] + a.p[1], o[2] + n.p[2] + a.p[2]); b.rotation.set((n.r[0] + a.r[0]) * D, (n.r[1] + a.r[1]) * D, (n.r[2] + a.r[2]) * D); b.scale.set(n.s[0] * a.s[0] || 1e-4, n.s[1] * a.s[1] || 1e-4, n.s[2] * a.s[2] || 1e-4); } this.khopYaw(); }
  huy() { this.g.parent && this.g.parent.remove(this.g); this.mesh.skeleton.dispose(); this.mat.dispose(); }
}

// ===== Hình nhân rơm 3D dùng cho xem trước kỹ năng: đổ bóng thật, nhận loé/nhuộm/đòn y như thú =====
const ROM_XUONG = [['goc', -1, 0, 0, 0], ['than', 0, 0, .42, 0], ['dau', 1, 0, 1.15, 0], ['tayT', 1, .34, .92, 0], ['tayP', 1, -.34, .92, 0], ['mat', 2, 0, 1.18, .22], ['nham', 2, 0, 1.18, .22], ['ham', 2, 0, 1.07, .2]];
const ROM_DIEM = { cao: 1.66, tam: [0, .84, 0], mieng: [0, 1.08, .34], tay: [.58, .92, .05], beo: .56 };
const ROM_GEO = {};
function hinhRom(phe = 1) {
  if (ROM_GEO[phe]) return ROM_GEO[phe];
  const P = [], N = [], C = [], M = [], SI = [], SW = [], I = [], dai = phe === 2 ? [54, 134, 198] : [206, 62, 46];
  const them = (g, col, bone, gl = 18, ao = 235) => {
    const pos = g.attributes.position, nrm = g.attributes.normal, idx = g.index, o = P.length / 3;
    for (let i = 0; i < pos.count; i++) {
      P.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      N.push(Math.round(nrm.getX(i) * 127), Math.round(nrm.getY(i) * 127), Math.round(nrm.getZ(i) * 127), 0);
      C.push(col[0], col[1], col[2], 255); M.push(ao, gl, 0, 255); SI.push(bone, 0, 0, 0); SW.push(255, 0, 0, 0);
    }
    if (idx) for (let i = 0; i < idx.count; i++) I.push(o + idx.getX(i)); else for (let i = 0; i < pos.count; i++) I.push(o + i);
    g.dispose();
  };
  const dat = (g, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => { if (sx !== 1 || sy !== 1 || sz !== 1) g.scale(sx, sy, sz); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz); g.translate(x, y, z); return g; };
  // đế đất + cọc gỗ cắm sân
  them(dat(new THREE.CylinderGeometry(.34, .44, .12, 12), 0, .06, 0), [168, 128, 86], 0, 14, 210);
  them(dat(new THREE.CylinderGeometry(.065, .085, .54, 8), 0, .27, 0), [128, 84, 48], 0, 16, 220);
  // bó rơm thân + dây buộc + đai vải (đỏ: địch, xanh: đồng đội rơm)
  them(dat(new THREE.CylinderGeometry(.27, .33, .66, 12), 0, .74, 0), [230, 192, 108], 1, 16, 238);
  them(dat(new THREE.CylinderGeometry(.305, .325, .13, 12), 0, .64, 0), dai, 1, 22, 240);
  them(dat(new THREE.CylinderGeometry(.29, .29, .055, 12), 0, .92, 0), [184, 138, 60], 1, 18, 228);
  if (phe !== 2) {
    // bia vòng tròn dân gian trước ngực cho hình nhân địch
    them(dat(new THREE.CylinderGeometry(.2, .2, .04, 14), 0, .79, .29, Math.PI / 2), [248, 236, 200], 1, 22, 248);
    them(dat(new THREE.CylinderGeometry(.135, .135, .046, 14), 0, .79, .295, Math.PI / 2), [212, 66, 48], 1, 22, 248);
    them(dat(new THREE.CylinderGeometry(.065, .065, .052, 12), 0, .79, .3, Math.PI / 2), [248, 206, 86], 1, 26, 250);
  }
  // hai tay rơm ngang
  them(dat(new THREE.CylinderGeometry(.045, .055, .42, 8), .44, .92, 0, 0, 0, Math.PI / 2), [132, 88, 50], 3, 16, 225);
  them(dat(new THREE.CylinderGeometry(.09, .075, .18, 8), .58, .92, 0, 0, 0, Math.PI / 2), [234, 198, 114], 3, 16, 235);
  them(dat(new THREE.CylinderGeometry(.045, .055, .42, 8), -.44, .92, 0, 0, 0, Math.PI / 2), [132, 88, 50], 4, 16, 225);
  them(dat(new THREE.CylinderGeometry(.09, .075, .18, 8), -.58, .92, 0, 0, 0, Math.PI / 2), [234, 198, 114], 4, 16, 235);
  // đầu rơm + mắt khâu + nón lá
  them(dat(new THREE.SphereGeometry(.23, 12, 10), 0, 1.2, 0, 0, 0, 0, 1, .95, .95), [238, 208, 132], 2, 16, 244);
  them(dat(new THREE.SphereGeometry(.032, 8, 6), -.075, 1.21, .21), [52, 34, 38], 5, 45, 255);
  them(dat(new THREE.SphereGeometry(.032, 8, 6), .075, 1.21, .21), [52, 34, 38], 5, 45, 255);
  them(dat(new THREE.BoxGeometry(.07, .016, .02), -.075, 1.21, .215), [52, 34, 38], 6, 30, 255);
  them(dat(new THREE.BoxGeometry(.07, .016, .02), .075, 1.21, .215), [52, 34, 38], 6, 30, 255);
  them(dat(new THREE.ConeGeometry(.44, .34, 16), 0, 1.5, -.02, -.12), [238, 214, 146], 2, 20, 246);
  them(dat(new THREE.CylinderGeometry(.21, .24, .055, 14), 0, 1.36, -.01, -.12), dai, 2, 22, 245);
  const g = new THREE.BufferGeometry(), at = (k, a, s, nm) => g.setAttribute(k, new THREE.BufferAttribute(a, s, nm));
  at('position', new Float32Array(P), 3); at('normal', new Int8Array(N), 4, true); at('mauDat', new Uint8Array(C), 4, true); at('chat', new Uint8Array(M), 4, true); at('skinIndex', new Uint8Array(SI), 4); at('skinWeight', new Uint8Array(SW), 4, true);
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(I), 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .84, 0), 1.2);
  return ROM_GEO[phe] = g;
}
class ConRom extends Con {
  luoi() { return { xuong: ROM_XUONG, diem: ROM_DIEM }; }
  chatLieu() { return matDat({ luc: .4 }); }
  hinh() { return hinhRom(this.u.rom === 2 ? 2 : 1); }
  buoc(dt) {
    this.t += dt; const t = this.t * .001 + this.ph, q = this.nghiK, I = this.I, set = (ten, r, p, s) => { const i = this.k[ten]; if (i == null) return; const a = I[i]; if (r) a.r = r.slice(); if (p) a.p = p.slice(); if (s) a.s = s.slice(); };
    set('than', [Math.sin(t * 1.6) * 1.8 * q, 0, Math.sin(t * 1.2 + .8) * 2.4 * q]); set('dau', [Math.sin(t * 2.1) * 1.4 * q, Math.sin(t * .7) * 4 * q, 0]);
    if (this.nhamT > 0) this.nhamT -= dt; const m = this.nhamGiu || this.nhamT > 0; set('mat', null, null, m ? [1, .05, 1] : [1, 1, 1]); set('nham', null, null, m ? [1, 1, 1] : [.0001, .0001, .0001]); this.apTu();
  }
}

/* Camera. Góc mặc định GOC_MAY nhìn chéo từ trên xuống, đội mình ở góc dưới trái, địch ở góc trên phải. Người chơi kéo để xoay, chụm để phóng: phần chỉnh thêm nằm ở nc.
   goc0(): góc toàn sân đang dùng (mặc định cộng phần người chơi chỉnh), tự lùi vừa đủ cho cả sáu con nằm gọn giữa thanh trên và ô kỹ năng.
   canh({con hoặc nhin:[x,y,z], xa, goc: xoay quanh (độ, 0 là nhìn thẳng từ phía +z, âm là đứng lệch trái), cao: ngước (độ)}, ms, ease): quay tới góc máy tuyệt đối, dùng cho chiêu cuối.
   canh với con (hoặc nhin kèm bo: [các con được nằm trong khung]) tự lách sang góc gần nhất không bị con khác đứng chắn; tranh: 0 thì giữ đúng goc đã ghi.
   nhich({goc, cao, gan, ve: con hoặc [x,y,z], k}, ms): nhích nhẹ từ góc người chơi đang chọn (goc, cao là độ cộng thêm, gan > 1 là tới gần, ve + k: ngó về phía đó bao nhiêu phần), dùng cho kỹ năng thường.
   ve(ms): về lại góc người chơi đang chọn */
const GOC_MAY = { goc: -62, cao: 30 }, GOC_XEM = { goc: -8, cao: 19 }, HAN_MAY = { goc: [-100, 80], cao: [6, 62], gan: [.82, 2.8] }, NUA_MO = 15; // tay người chơi luôn thắng máy quay chiêu
const leGoc = d => ((d % 360) + 540) % 360 - 180;
// MẮT SÂN: một góc nhìn cố định của sân (đúng góc máy lúc vào trận), KHÔNG chạy theo tay xoay hay phóng của người chơi. Chiêu nào cần biết phía trước, phía sau, bên nào thoáng thì hỏi mắt sân này, không bao giờ hỏi máy quay thật: nhờ vậy vật đặt ở đâu nằm yên ở đó, xoay máy chỉ đổi góc nhìn
const MAT_CD = {};
function matCD() {
  const x = typeof SAN === 'object' && SAN.cam && SAN.cam.xem ? 1 : 0; if (MAT_CD[x]) return MAT_CD[x]; const G = x ? GOC_XEM : GOC_MAY, g = G.goc * RAD, e = G.cao * RAD, xa = x ? 9 : 13, c = MAT_CD[x] = new THREE.PerspectiveCamera(NUA_MO * 2, 2, .3, 160);
  c.position.set(Math.sin(g) * Math.cos(e) * xa, .6 + Math.sin(e) * xa, Math.cos(g) * Math.cos(e) * xa); c.lookAt(0, .6, 0); c.updateMatrixWorld(true); c.matrixWorldInverse.copy(c.matrixWorld).invert(); return c;
}
const gocCD = () => SAN.cam.xem ? GOC_XEM.goc : GOC_MAY.goc;
class May {
  constructor() { this.c = new THREE.PerspectiveCamera(NUA_MO * 2, 2, .3, 160); this.nc = { goc: 0, cao: 0, gan: 1, x: 0, z: 0 }; this.vua_ = {}; this.a = { x: 0, y: .6, z: 0, xa: 13, goc: GOC_MAY.goc, cao: GOC_MAY.cao }; this.n = 0; this.ncN = 0; this.rg = 0; this.lech = 0; this.ngang = 0; this.t = 0; this.lac = 0; this.toanCanh = true; this.xem = 0; this.khoaNC = 0; this.emVe = 0; }
  // tìm chỗ đặt máy sao cho mọi chỗ đứng (chân, đỉnh đầu, biển tên) lọt khung, từ một hướng nhìn cho trước
  vua(goc, cao) {
    const S = SAN, F = S.bien ? S.bien.f0 : 1, xem = this.xem, ky = [S.vung || '', xem ? 1 : 0, goc.toFixed(1), cao.toFixed(1), S.w, S.h, S.che_, xem ? (S.xemCao || 1.6).toFixed(2) : (S.khungN || 0), Math.round(this.ngang)].join(), m = this.vua_; if (m.ky === ky) return m.a; const g = goc * RAD, e = cao * RAD, H = S.h, cy = (S.che_[0] + H - S.che_[1]) / 2, B = (xem ? 18 : S.cons.some(c => c.u.boss) ? 62 : 46) * F + Math.abs(this.ngang) * 1.04, V = [B, S.che_[0] + 4, Math.max(B + 40, S.w - B), Math.max(S.che_[0] + 40, H - S.che_[1] - 6)], f = H / 2 / Math.tan(NUA_MO * RAD);
    const R = [Math.cos(g), 0, -Math.sin(g)], T = [-Math.sin(g) * Math.cos(e), -Math.sin(e), -Math.cos(g) * Math.cos(e)], U = [-Math.sin(g) * Math.sin(e), Math.cos(e), -Math.cos(g) * Math.sin(e)], P = [];
    if (xem) {
      // xem trước: neo cố định theo cặp thú chính + hình nhân rơm giữa sân, nên lúc đứng chờ và lúc diễn thêm đồng đội/địch phụ không giật góc máy
      const cao0 = Math.max(1.55, S.xemCao || 1.65), a0 = choDung(1, 0), a1 = choDung(1, 1);
      P.push([a0.x, 0, a0.z, .62, 0], [a0.x, cao0, a0.z, .62, 16 * F], [a1.x, 0, a1.z, .58, 0], [a1.x, 1.66, a1.z, .58, 12 * F]);
    } else for (const c of S.cons.length ? S.cons : CHO.flatMap((_, i) => [0, 1].map(s => ({ nha: choDung(i, s) })))) { const y = c.diem ? c.diem.cao * (c.to || 1) : 1.5, r = (c.to || 1) * .45; P.push([c.nha.x, 0, c.nha.z, r, 0], [c.nha.x, y, c.nha.z, r, 38 * F]); }
    let O = [0, .5, 0], xa = 13; for (let n = 0; n < 14; n++) { let l = 1e9, r = -1e9, t = 1e9, b = -1e9; for (const p of P) { const d = [p[0] - O[0], p[1] - O[1], p[2] - O[2]], q = Math.max(1, xa + d[0] * T[0] + d[1] * T[1] + d[2] * T[2]), k = f / q, x = S.w / 2 + (d[0] * R[0] + d[2] * R[2]) * k, y = cy - (d[0] * U[0] + d[1] * U[1] + d[2] * U[2]) * k, w = p[3] * k; l = Math.min(l, x - w); r = Math.max(r, x + w); t = Math.min(t, y - p[4]); b = Math.max(b, y + (p[4] ? 0 : w * .5)); }
      const k = f / xa, dx = ((l + r) / 2 - (V[0] + V[2]) / 2) / k, dy = ((t + b) / 2 - (V[1] + V[3]) / 2) / k; O = O.map((v, i) => v + R[i] * dx - U[i] * dy); xa = clamp(xa * (.15 + .85 * Math.max((r - l) / (V[2] - V[0]), (b - t) / (V[3] - V[1]))), xem ? 4.8 : 7, 26); }
    m.ky = ky; return m.a = { x: O[0], y: O[1], z: O[2], xa, goc, cao };
  }
  goc0() {
    const n = this.nc, g0 = this.xem ? leGoc(GOC_XEM.goc + n.goc) : clamp(GOC_MAY.goc + n.goc, ...HAN_MAY.goc), c0 = this.xem ? clamp(GOC_XEM.cao + n.cao, 4, 62) : clamp(GOC_MAY.cao + n.cao, ...HAN_MAY.cao);
    const a = Object.assign({}, this.vua(g0, c0)); a.xa /= n.gan; a.x += n.x; a.z += n.z; return a;
  }
  // ở chế độ xem trước: tay người chơi kéo/phóng giữa lúc diễn thì thắng máy quay của chiêu ngay và không bị giật góc
  layCam() {
    if (!this.xem) return;
    if (SAN.dangDien > 0) this.khoaNC = SAN.lanDien || -1;
    if (!this.toanCanh) {
      this.n++; this.dangVe = null;
      this.nc.goc = leGoc(this.a.goc - GOC_XEM.goc);
      this.nc.cao = clamp(this.a.cao - GOC_XEM.cao, 4 - GOC_XEM.cao, 62 - GOC_XEM.cao);
      this.toanCanh = true; this.emVe = 1;
    }
  }
  // ---- người chơi chỉnh ---- tay kéo luôn thắng máy quay chiêu (May2)
  xoay(dg, dc) {
    const n = this.nc; this.ncN++;
    if (this.xem) { this.layCam(); n.goc = leGoc(n.goc + dg); n.cao = clamp(n.cao + dc, 4 - GOC_XEM.cao, 62 - GOC_XEM.cao); this.kepNc(); return; }
    if (!this.toanCanh && !this.tay) { this.tay = 1; n.goc = this.a.goc - GOC_MAY.goc; n.cao = this.a.cao - GOC_MAY.cao; }
    n.goc = clamp(n.goc + dg, HAN_MAY.goc[0] - GOC_MAY.goc, HAN_MAY.goc[1] - GOC_MAY.goc); n.cao = clamp(n.cao + dc, HAN_MAY.cao[0] - GOC_MAY.cao, HAN_MAY.cao[1] - GOC_MAY.cao); this.kepNc();
  }
  // phóng k lần quanh điểm sân nằm dưới ngón tay (x, y px), rồi kéo điểm đó theo ngón tay sang (x1, y1)
  phong(k, x, y, x1 = x, y1 = y) {
    const n = this.nc; if (this.xem) this.layCam();
    const p = this.matSan(x, y), g0 = n.gan, han = this.xem ? [.62, 3.2] : HAN_MAY.gan; this.ncN++; n.gan = clamp(g0 * k, ...han); if (!p) return;
    if (this.toanCanh && !this.emVe) Object.assign(this.a, this.goc0()); this.dat(); const q = this.matSan(x1, y1); if (q) { n.x += p.x - q.x; n.z += p.z - q.z; } this.kepNc(); if (this.toanCanh && !this.emVe) Object.assign(this.a, this.goc0()); this.dat();
  }
  kepNc() { const n = this.nc, r = Math.max(0, 1 - 1 / n.gan) * 5.2, l = Math.hypot(n.x, n.z); if (l > r) { n.x *= r / l; n.z *= r / l; } this.giuCon(); }
  // phóng to rồi dời: luôn còn ít nhất một con trong khung, thiếu thì kéo khung về con gần nhất
  giuCon() {
    const n = this.nc, S = SAN, L = S.cons.filter(c => c.song); if (n.gan <= 1 || !L.length) return; const a = this.goc0(), g = a.goc * RAD, e = a.cao * RAD, f = S.h / 2 / Math.tan(NUA_MO * RAD), mx = S.w / 2 - 24, my = (S.h - S.che_[0] - S.che_[1]) / 2 - 16;
    const thay = (c, dx, dz) => { const x = c.nha.x - a.x - dx, y = c.diem.cao * (c.to || 1) / 2 - a.y, z = c.nha.z - a.z - dz, t = x * Math.sin(g) + z * Math.cos(g), q = a.xa - t * Math.cos(e) - y * Math.sin(e), k = f / q; return q > .5 && Math.abs((x * Math.cos(g) - z * Math.sin(g)) * k - this.ngang) < mx && Math.abs((y * Math.cos(e) - t * Math.sin(e)) * k) < my; };
    if (L.some(c => thay(c, 0, 0))) return; const xa = c => Math.hypot(c.nha.x - a.x, c.nha.z - a.z), b = L.reduce((p, c) => xa(c) < xa(p) ? c : p), dx = b.nha.x - a.x, dz = b.nha.z - a.z; let lo = 0, hi = 1; for (let i = 0; i < 8; i++) { const m = (lo + hi) / 2; if (thay(b, dx * m, dz * m)) hi = m; else lo = m; } n.x += dx * hi; n.z += dz * hi;
  } // chưa phóng to thì giữa khung là giữa trận, không trôi đi đâu được
  matSan(x, y) { const r = v3(x / SAN.w * 2 - 1, 1 - y / SAN.h * 2, .5).unproject(this.c).sub(this.c.position); if (r.y > -.02) return null; return r.multiplyScalar((.7 - this.c.position.y) / r.y).add(this.c.position); }
  get daChinh() { const n = this.nc; return Math.abs(leGoc(n.goc)) > 1.5 || Math.abs(n.cao) > 1.5 || Math.abs(n.gan - 1) > .04 || Math.hypot(n.x, n.z) > .1; }
  gocDau(ms = 420) { const n = this.nc, a = Object.assign({}, n), g0 = leGoc(a.goc), k0 = ++this.ncN; this.khoaNC = 0; this.emVe = 0; return tw(calm() ? 1 : ms, k => { if (this.ncN !== k0) return; n.goc = g0 * (1 - k); n.cao = a.cao * (1 - k); n.gan = a.gan + (1 - a.gan) * k; n.x = a.x * (1 - k); n.z = a.z * (1 - k); }, 'io'); }
  // ---- cảnh diễn ----
  chay(b, ms, ease) { if (this.xem && this.khoaNC && this.khoaNC === SAN.lanDien) return Promise.resolve(); this.dangVe = null; this.emVe = 0; const n = ++this.n, a = Object.assign({}, this.a), dg = b.goc == null ? 0 : leGoc(b.goc - a.goc); this.toanCanh = false; return tw(ms, k => { if (this.n !== n) return; for (const j in b) this.a[j] = j === 'goc' ? a.goc + dg * k : a[j] + (b[j] - a[j]) * k; }, ease); }
  // góc xoay gần goc nhất mà không con nào đứng chắn giữa máy và điểm p. bo: những con được phép nằm trong khung
  gocTrong(p, xa, goc, cao = 10, bo = []) {
    const L = SAN.cons.filter(c => !bo.includes(c) && c.lat.scale.x > .1), D = Math.cos(cao * RAD) * xa, K = SAN.canh && SAN.canh.vat || []; if (cao > 42) return goc; /* K: vật cản cố định của sân (gốc cây...) [x, z, bán kính, cao] */ let b = goc, bd = 1e9;
    for (let i = 0; i <= 20; i++) for (const s of i ? [1, -1] : [1]) { const g = goc + i * 6 * s; if (!this.xem && (g < -100 || g > 80)) continue; const ux = Math.sin(g * RAD), uz = Math.cos(g * RAD); let d = i * 6 * .02; for (const c of L) { const dx = c.g.position.x - p.x, dz = c.g.position.z - p.z, t = dx * ux + dz * uz; if (t < .35 || t > D + .8) continue; const l = Math.abs(dx * uz - dz * ux), r = c.diem.beo * (c.to || 1) + .5 * (1 - t / (D + .01)) + .12; if (.6 + t * Math.tan(cao * RAD) > c.diem.cao * (c.to || 1) + .1) continue; if (l < r) d += (1 - l / r) * 3 + .6; } for (const [x, z, r, h] of K) { const dx = x - p.x, dz = z - p.z, t = dx * ux + dz * uz, l = Math.abs(dx * uz - dz * ux); if (t > .3 && t < D + r + .6 && l < r + .3 && .6 + t * Math.tan(cao * RAD) < h) d += 6; } if (d < bd) { bd = d; b = g; } }
    return b;
  }
  canh(o, ms = 420, ease = 'io') { if (this.xem && this.khoaNC && this.khoaNC === SAN.lanDien) return Promise.resolve(); const a = this.a, q = o.con ? o.con.noi('tam') : o.nhin ? v3(...(o.nhin.isVector3 ? o.nhin.toArray() : o.nhin)) : null; const xa0 = (o.xa || a.xa) * clamp(1.5 / (this.c.aspect || 1.5), 1, 2); if (q && o.tranh !== 0 && (o.con || o.bo)) o = Object.assign({}, o, { goc: this.gocTrong(q, xa0, o.goc == null ? a.goc : o.goc, o.cao == null ? a.cao : o.cao, [o.con, ...(o.bo || [])]) }); return this.chay({ x: q ? q.x : a.x, y: (q ? q.y : a.y) + (o.y || 0), z: q ? q.z : a.z, xa: xa0, goc: o.goc == null ? a.goc : o.goc, cao: o.cao == null ? a.cao : o.cao }, ms, ease); }
  nhich(o = {}, ms = 380, ease = 'io') { if (this.xem && this.khoaNC && this.khoaNC === SAN.lanDien) return Promise.resolve(); const b = this.goc0(), q = !o.ve ? null : o.ve.noi ? o.ve.noi('tam') : v3(...(o.ve.isVector3 ? o.ve.toArray() : o.ve)), k = o.k == null ? .4 : o.k; if (q) { b.x += (q.x - b.x) * k; b.y += (q.y - b.y) * k; b.z += (q.z - b.z) * k; } b.xa /= o.gan || 1; b.goc += o.goc || 0; b.cao = Math.max(9, b.cao + (o.cao || 0)); return this.chay(b, ms, ease); }
  ve(ms = 520, ease = 'io') { if (this.xem && this.khoaNC && this.khoaNC === SAN.lanDien) return Promise.resolve(); const n = ++this.n, a = Object.assign({}, this.a), p = this.dangVe = tw(ms, k => { if (this.n !== n) return; const b = this.goc0(); for (const j in b) this.a[j] = j === 'goc' ? a.goc + leGoc(b.goc - a.goc) * k : a[j] + (b[j] - a[j]) * k; }, ease).then(() => { if (this.n === n) this.toanCanh = true; if (this.dangVe === p) this.dangVe = null; }); return p; }
  rung(k) { if (!calm()) this.rg = Math.max(this.rg, k); } // rung máy, k cỡ .05 nhẹ, .2 mạnh
  dat(rx = 0, ry = 0, dr = 0) {
    const a = this.a;
    let g0 = a.goc, c0 = a.cao;
    if (this.tay && !this.toanCanh && !this.xem) { g0 = clamp(GOC_MAY.goc + this.nc.goc, ...HAN_MAY.goc); c0 = clamp(GOC_MAY.cao + this.nc.cao, ...HAN_MAY.cao); }
    const g = (g0 + dr) * RAD, e = c0 * RAD, c = this.c, l = this.lui || 0, L1 = Math.min(l * .6, a.xa * .5) /* phần nhờ nâng tầm nhìn */, na = L1 * .36, xa = a.xa + Math.min(l - L1, Math.max(0, Math.min(a.xa * .4, 20 - a.xa))); c.position.set(a.x + Math.sin(g) * Math.cos(e) * xa + rx, Math.max(.35, a.y + na + Math.sin(e) * xa + ry), a.z + Math.cos(g) * Math.cos(e) * xa); c.lookAt(a.x + rx * .5, a.y + na + ry * .5, a.z); c.setViewOffset(SAN.w, SAN.h, this.ngang, this.lech, SAN.w, SAN.h); c.updateMatrixWorld();
  }
  // giữ đầu trong khung: con đang đánh hay vật to bay lên sát mép trên thì máy lùi ra vừa đủ, hết thì từ từ tiến lại. Mọi chiêu đã ghim trong sân nên máy lùi không làm vật lệch chỗ
  giuKhung(dt) {
    const S = SAN, A = this.a; let can = 0;
    if (!this.toanCanh && S.conDanh) {
      const g = A.goc * RAD, e = A.cao * RAD, f = S.h / 2 / Math.tan(NUA_MO * RAD), cy = S.h / 2 - this.lech - (S.che_[0] * .3 + 8), T = [Math.sin(g) * Math.cos(e), Math.sin(e), Math.cos(g) * Math.cos(e)], U = [-Math.sin(g) * Math.sin(e), Math.cos(e), -Math.cos(g) * Math.sin(e)], cu = this.cuKhung || (this.cuKhung = new WeakMap());
      const xet = (m, x, y, z) => { const o = cu.get(m), vy = o && dt > 0 ? clamp((y - o.y) / dt, -.02, .02) : 0; if (o) { o.y = y; o.v += (vy - o.v) * .5; } else cu.set(m, { y, v: 0 }); const y1 = y + Math.max(0, o ? o.v : 0) * 130 /* đoán trước 130 ms để máy lùi kịp */, dx = x - A.x, dy = y1 - A.y, dz = z - A.z; can = Math.max(can, (dx * U[0] + dy * U[1] + dz * U[2]) * f / Math.max(40, cy) + dx * T[0] + dy * T[1] + dz * T[2] - A.xa); };
      const a = S.conDanh; if (a.song && a.lat.scale.x > .1) { const d = a.noi('dinh'), g0 = a.g.position.y + a.lat.position.y, z = a.k && a.k.goc != null && a.B[a.k.goc] ? Math.max(1, a.B[a.k.goc].scale.y) : 1; xet(a, d.x, g0 + (d.y - g0) * z, d.z); }
      for (const m of S.vatTam || []) { if (!m.geometry || m.visible === false || !m.parent || m.isInstancedMesh || m.scale.y < .05 || KHONG_GIU.test(m.name)) continue; const G = m.geometry; if (!G.boundingSphere) G.computeBoundingSphere(); const q = G.boundingSphere.radius * m.scale.y; if (q < .32 || m.position.y > 7.5) continue; const v = this.vK || (this.vK = v3()); v.copy(G.boundingSphere.center).applyMatrix4(m.matrixWorld); xet(m, v.x, v.y + q * .6, v.z); }
      can = clamp(can, 0, 16);
    }
    const l = this.lui || 0; this.lui = l + (can - l) * Math.min(1, dt / (can > l ? 70 : 380)); if (this.lui < .004) this.lui = 0;
  }
  buoc(dt) {
    this.t += dt; this.giuKhung(dt);
    if (this.toanCanh) {
      this.tay = 0;
      const b = this.goc0();
      if (this.emVe) {
        const e = Math.min(1, dt / 85);
        this.a.x += (b.x - this.a.x) * e; this.a.y += (b.y - this.a.y) * e; this.a.z += (b.z - this.a.z) * e; this.a.xa += (b.xa - this.a.xa) * e;
        const dg = leGoc(b.goc - this.a.goc), dc = b.cao - this.a.cao;
        if (this.giu) { this.a.goc = b.goc; this.a.cao = b.cao; }
        else { this.a.goc += dg * e; this.a.cao += dc * e; }
        if (Math.hypot(b.x - this.a.x, b.y - this.a.y, b.z - this.a.z) + Math.abs(b.xa - this.a.xa) + Math.abs(dg) * .04 + Math.abs(dc) * .04 < .02) this.emVe = 0;
      } else Object.assign(this.a, b);
    }
    this.lac += ((this.toanCanh && !calm() && !this.giu && !this.troi && !this.xem ? 1 : 0) - this.lac) * Math.min(1, dt / 260); const dr = Math.sin(this.t * .00022) * .9 * this.lac; let rx = 0, ry = 0; if (this.rg > .002) { rx = (Math.random() - .5) * this.rg; ry = (Math.random() - .5) * this.rg; this.rg *= Math.pow(.87, dt / 16); } else this.rg = 0;
    if (this.troi && !this.giu) { this.xoay(this.troi * dt, 0); this.troi *= Math.pow(.9, dt / 16); if (Math.abs(this.troi) < .004) this.troi = 0; }
    const k = Math.min(1, dt / 160), d = (SAN.che_[1] - SAN.che_[0]) / 2, n = SAN.cheN_ || 0; this.lech += (d - this.lech) * k; if (Math.abs(d - this.lech) < .5) this.lech = d; this.ngang += (n - this.ngang) * k; if (Math.abs(n - this.ngang) < 1) this.ngang = n; this.dat(rx, ry, dr);
  }
}

const KHONG_GIU = /^dc_(may|trang|mattroi|saomai)|canh|voinuoc|SkinnedMesh/; // phông trời thì cứ để mép trên cắt
// nấc chất lượng: hai mức người chơi chọn, giữa chừng máy đuối thì tự tụt từng nấc
const NAC = [{ k: 'dep', dpr: 2.5, bong: 2048 }, { k: 'dep', dpr: 2, bong: 2048 }, { k: 'dep', dpr: 1.6, bong: 1024 }, { k: 'nhe', dpr: 1.35, bong: 1024 }];
// miếng đất bay theo hiệu ứng khi nó nhảy từ con này sang con kia
const FX_BAY = { bong: ['lua', null], uot: ['giot', '#5cb8f2'], te: 'set', cham: ['khoi', '#8a62b0'], nut: ['manh', '#93a3b3'], cay: ['vien', '#ea4a30'], nghen: ['giay', '#f6e3a6'], doc: ['giot', '#8a2fc4'], ngu: ['vien', '#8fb4ff'] };
const SAN = {
  w: 926, h: 418, che_: [36, 100], cons: [], nac: 0, chat: 'dep', rieng: 0, giuMat: {}, /* rieng 1: đang nằm trong game chính, anims chung với các màn khác nên chỉ được bỏ chuyển động của sân (dấu s3) */ t: 0, so: { fps: 0, dangDo: false }, dangDien: 0, mo_: false, tocK: 1,
  ngoai: null, // hàm(e) của lớp chữ: nhận sự kiện lượt, vòng, quà, bảo vật, sức vùng; trả về lời hứa thì sân chờ xong mới diễn tiếp
  vung: '', dem_: 0, xemThu: 0, xemOff: null, xemCao: 1.65, vatTam: new Set(),
  // đăng ký mọi đạo cụ tạm được tung ra sân để dù chiêu bị cắt giữa chừng cũng thu hồi sạch sẽ
  themVat(m) { if (!m) return m; if (this.s && m.parent !== this.s) this.s.add(m); if (!this.vatTam) this.vatTam = new Set(); this.vatTam.add(m); return m; },
  boVat(m) { if (!m) return; if (this.vatTam) this.vatTam.delete(m); if (m.parent) m.parent.remove(m); if (m.isInstancedMesh && m.dispose) m.dispose(); },
  donVat() { if (!this.vatTam || !this.vatTam.size) return; for (const m of this.vatTam) { if (m.parent) m.parent.remove(m); if (m.isInstancedMesh && m.dispose) m.dispose(); } this.vatTam.clear(); },
  // ---- đun nóng sẵn ---- hai thứ làm khựng giữa chiêu: bộ đổ màu dịch lần đầu (và bị bỏ đi khi món cuối cùng dùng nó biến mất, lần sau dịch lại), và lưới đạo cụ giải nén lúc món đồ vừa hiện. Cả hai làm trước: giữ mãi một mẫu tí hon cho mỗi kiểu chất liệu, lưới thì mỗi khung giải sẵn một món lúc sân rảnh
  amDo() {
    const g = this.am26 = new THREE.Group(), nho = m => { m.scale.setScalar(1e-4); m.position.set(0, -.5, 0); m.frustumCulled = false; g.add(m); return m; }, h = hinhLuoi('do_vien'), T = THREE, tam = (o, n) => { const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0, 1, 0], 3)); q.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(3 * n).fill(1), n)); q.setIndex([0, 1, 2]); q.computeVertexNormals(); return new T.Mesh(q, new T.MeshStandardMaterial(Object.assign({ vertexColors: true, side: T.DoubleSide, metalness: 0 }, o))); };
    this.amL = nho(vatDat('do_vien')); for (const bong of [true, false]) { const m = nho(new T.Mesh(h, new T.MeshStandardMaterial({ color: '#888888', roughness: .5, metalness: 0 }))); m.castShadow = true; m.receiveShadow = bong; } nho(tam({ roughness: .42 }, 3)); nho(tam({ transparent: true, roughness: .55 }, 4));
    if (typeof rongAm === 'function') for (const m of rongAm()) nho(m);
    if (typeof HX === 'object' && HX.giuAm) for (const m of HX.giuAm()) nho(m); if (typeof dungDemTrang === 'function') { const D = dungDemTrang(this.s, { dom: 1, suong: [[0, 0, 1, 1, 0], [0, 0, 1, 1, 0]] }); D.nhom.visible = true; nho(D.nhom); } /* trời đêm trăng cũng dịch sẵn */ this.s.add(g); this.amN = 0;
  },
  amBuoc() { // khung nào sân rảnh thì giải nén và nạp một lưới mà các con đang trên sân sẽ cần; tám khung đầu còn vẽ mẫu để dịch bộ đổ màu, xong thì cất
    const g = this.am26; if (!g) return; this.amN++; if (this.amN < 8 || this.dangDien || this.amN % 2) { g.visible = this.amN < 8; return; } let id = null;
    if (this.amK !== this.khungN || this.amX !== !!LUOI.dc_trang) { this.amK = this.khungN; this.amX = !!LUOI.dc_trang; this.amQ = Object.keys(LUOI).filter(k => k.startsWith('do_')); if (typeof DC_CUA === 'object') for (const c of this.cons) for (const k of DC_CUA[c.u.id] || []) this.amQ.push('dc_' + k); }
    while (this.amQ.length && !id) { const k = this.amQ.shift(); if (LUOI[k] && !LUOI[k].am) id = k; } if (id) { LUOI[id].am = 1; this.amL.geometry = hinhLuoi(id); this.canBong = 1; } g.visible = !!id; if (!id && typeof amSong === 'function' && this.cons.length) amSong(this);
  },
  // dựng sân. cv: canvas #san, vung và dem: xem doiSan. Trả về false nếu máy không có WebGL2
  mo(cv, vung = 'da', dem = 0) {
    let r; try { r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance', alpha: false, stencil: false }); } catch (e) { console.warn(e); return false; } this.r = r; this.cv = cv; this.giuMat = {}; this.vatTam = new Set();
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = true; this.canBong = 1; this._bongT = 0; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.06; const s = this.s = new THREE.Scene(); this.den = denSan(s, NAC[this.nac].bong); this.den0 = {}; this.cam = new May(); this.canh = null; this.vung = ''; this.doiSan(vung, dem); this.hieu = typeof Hieu2 === 'function' ? new Hieu2(s) : new Hieu(s); this.hieu.cam = this.cam.c; HX.mo(s, this.cam.c); this.amDo(); this.bien = new Bien(this);
    if (typeof TrangThai === 'function' && this.hieu.L) {
      this.tt = new (typeof TT26 === 'function' ? TT26 : TrangThai)(this);
      this.luatN = new LuatSan(this, this.hieu.L);
      this.hieu.ngoai.push((L, dt) => {
        if (this.tt) this.tt.buoc(L, dt);
        if (this.luatN) this.luatN.buoc(L, dt);
        // mũi tên nổi trên đầu con tới lượt và mục tiêu đang chọn (thay hoàn toàn vòng tròn sàn)
        const pul = Math.sin(this.t * 6);
        if (this.cl && this.cl.song) {
          const p = this.cl.noi('dinh');
          L.o(SK.mui, p.x, p.y + .42 + pul * .07, p.z, 0, Math.PI, 0, 0, .24, .24, 0, 0, sM('#ffd84e'), sM('#fffbe6'), .95, .35);
        }
        for (const c of (this.dsChon || [])) {
          if (!c.song) continue;
          const p = c.noi('dinh'), ban = this.chonKieu === 'ban';
          L.o(SK.mui, p.x, p.y + .46 + pul * .09, p.z, 0, Math.PI, 0, 0, .26, .26, 0, 0, sM(ban ? '#58d862' : '#ff682a'), sM('#ffffff'), .98, .4);
        }
        // nón đèn rọi chiêu cuối (không vẽ đĩa tròn trên sàn)
        const D = this.hieu.D, N = this.hieu.V && this.hieu.V.non, k = D ? D.kr : 0;
        if (N) {
          N.visible = k > .02;
          if (k > .02 && D.ai) {
            const p = D.ai.g.position, m = sM(D.mau);
            N.position.set(p.x, .03, p.z); N.scale.set(1.6, 8.5, 1.6);
            N.material.uniforms.ma.value.set(...m); N.material.uniforms.op.value = .32 * k * (.6 + .4 * L.sang);
            this.hieu.bu = (this.hieu.bu || 0) + dt;
            if (this.hieu.bu > .09) { this.hieu.bu = 0; const a = Math.random() * 6.28, r2 = .1 + Math.random() * 1.1; L.h('quang', [p.x + Math.cos(a) * r2, .4 + Math.random() * 2.6, p.z + Math.sin(a) * r2], [0, -.2 + Math.random() * .35, 0], { w: .028 + Math.random() * .025, l: 1.05, vao: .35, mau: m, mau2: '#ffffff', op: .9 }); }
          }
        }
      });
    }
    this.apChat(); this.mo_ = true; return true;
  },
  // đổi sân: 'da' gốc đa, 'suong', 'nom', 'sam'; dem 1 là ban đêm. Sân chưa có file hoặc dựng hỏng thì đứng ở gốc đa. Trả về tên sân đang dùng
  doiSan(vung = 'da', dem = 0) {
    dem = dem ? 1 : 0; if (vung !== 'da' && !SAN_VUNG[vung]) vung = 'da'; if (this.canh && this.vung === vung && this.dem_ === dem) return vung; const s = this.s; if (this.canh && this.canh.huy) this.canh.huy(); this.canh = null; const co = new Set(s.children); let c = null;
    if (vung !== 'da') try { c = SAN_VUNG[vung](s, { dem }); } catch (e) { console.error('sân', vung, e); for (const x of s.children.slice()) if (!co.has(x)) s.remove(x); vung = 'da'; }
    c = this.canh = c || dungCanh(s, { dem }); this.vung = vung; this.dem_ = dem; const d0 = apDen(this.den, c.den); this.r.toneMappingExposure = d0.phoi; this.den0 = { nang: this.den.nang.intensity, troi: this.den.troi.intensity, lung: this.den.lung.intensity }; c.datChat(this.chat); c.toi(0); this.toi_ = 0; this.cam.vua_ = {}; this.canBong = 1; return vung;
  },
  am(k) { if (typeof sfx === 'function') sfx(k); }, // tiếng của game, kêu đúng những lúc bản 2D kêu
  // ---- cất sân ---- rời trận thì trả hết bộ nhớ hình (lưới, bóng, ảnh, khung vẽ); số liệu lưới vẫn nằm trong máy nên lần sau vào lại nhanh
  cat() {
    if (!this.mo_) return; this.xemThu = 0; this.xemOff = null; if (this.cam) { this.cam.xem = 0; this.cam.khoaNC = 0; this.cam.emVe = 0; } this.nghi(); this.suong(null); if (typeof CAT !== 'undefined') CAT.bo(); for (const k in LUOI) if (LUOI[k].geo) LUOI[k].geo.dispose(); for (const k in ROM_GEO) if (ROM_GEO[k]) ROM_GEO[k].dispose(); this.canh.nhom.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    const L = this.den.nang.shadow; if (L.map) { L.map.dispose(); L.map = null; } this.r.renderLists.dispose(); this.r.setPixelRatio(1); this.r.setSize(2, 2, false); this.cv.style.display = 'none'; this.dong_ = true;
  },
  moLai() { if (!this.dong_) return; this.dong_ = false; this.cv.style.display = 'block'; this.canBong = 1; if (this.w && this.h) this.apCo(); },
  co(w, h) { this.w = w; this.h = h; this.cam.c.aspect = w / h; this.cam.c.updateProjectionMatrix(); this.apCo(); },
  apCo() { const n = NAC[this.nac], d = Math.min(this.dprMay || 1, n.dpr, Math.sqrt(3.4e6 / (this.w * this.h))); this.dpr = d; this.r.setPixelRatio(d); this.r.setSize(this.w, this.h, false); this.bien.co(this.w, this.h, d); },
  apChat() { const n = NAC[this.nac]; this.chat = n.k; CL.dep.value = n.k === 'dep' ? 1 : 0; const L = this.den.nang.shadow; if (L.mapSize.x !== n.bong) { L.mapSize.set(n.bong, n.bong); if (L.map) { L.map.dispose(); L.map = null; } } L.radius = n.k === 'dep' ? 4.5 : 2; this.hieu.datChat(n.k); if (this.hieu.L) this.hieu.L.nhe = this.hieu.nhe; this.canh.datChat(n.k); this.canBong = 1; this.apCo(); },
  datChat(k) { this.nac = k === 'dep' ? 0 : 3; this.apChat(); this.doLai(); },
  che(t, d) { this.che_ = [t, d]; },
  lechNgang(n) { this.cheN_ = n; }, // bảng chữ mở ở nửa màn nào thì đẩy cả sân sang nửa kia n px (dương là đẩy sang trái)
  // ---- đo khung hình ---- chỉ đo lúc sân đang diễn thật, lúc chờ thì sân tự vẽ thưa nên không tính
  F: { ds: {}, s: 0, n: 0, cu: [], buon: 0 },
  doLai() { this.F.s = this.F.n = 0; this.F.cu = []; this.F.buon = 0; },
  xoaDo() { this.F.ds = {}; this.doLai(); },
  ghiKhung(ms, dien) {
    const F = this.F; this.so.dangDo = dien; if (!dien || ms > 1000) { F.s = F.n = 0; return; } const d = F.ds[this.chat] = F.ds[this.chat] || { ms: 0, n: 0, thap: 999, giat: 0 }; d.ms += ms; d.n++; if (ms > 50) d.giat++; F.s += ms; F.n++;
    if (F.s >= 1000) { const f = F.n / F.s * 1000; this.so.fps = f; d.thap = Math.min(d.thap, f); F.s = F.n = 0; F.cu.push(f); if (F.cu.length > 6) F.cu.shift(); this.canhMay(); }
  },
  tongKet() { const o = {}; for (const k in this.F.ds) { const d = this.F.ds[k]; if (d.ms > 500) o[k] = { tb: d.n / d.ms * 1000, thap: d.thap > 900 ? d.n / d.ms * 1000 : d.thap, giay: d.ms / 1000, giat: d.giat }; } return o; },
  // sáu giây diễn liền mà vẫn ì thì tự hạ một nấc và nói ra
  canhMay() { const c = this.F.cu; if (c.length < 6 || this.nac >= 3) return; const tb = c.reduce((a, b) => a + b, 0) / 6; if (tb > 47) return; this.nac++; this.apChat(); this.doLai(); this.haMuc = (this.haMuc || 0) + 1; toast(this.chat === 'nhe' ? 'Máy tụt khung hình, t chuyển sang mức Nhẹ' : 'Máy tụt khung hình, t hạ độ nét một nấc'); if (typeof khungBan === 'function') khungBan(); },
  // ---- thú vào sân ----
  con(u) { return this.cons.find(c => c.u === u); },
  // Được che là chuyện chỗ đứng: con che bước lên chắn, con được che lùi ra sau lưng nó. Chỉ đổi c.nha trên hình, luật trận vẫn tính theo ô cũ
  nguoiChe(c) { if (!c || !c.song || !c.u || !c.u.fx || !(c.u.fx.che > 0) || !c.u.cheBoi) return null; const b = this.con(c.u.cheBoi); return b && b !== c && b.song && b.side === c.side && !(b.u.fx && b.u.fx.che > 0 && b.u.cheBoi === c.u) ? b : null; },
  async xepChe(ms = 420, bo) {
    if (this.xemThu) return; const D = new Map(), nha0 = c => choDung(c.u.i, c.side, this.tong), lop = new Map(); for (const c of this.cons) { D.set(c, nha0(c)); const b = c !== bo && this.nguoiChe(c); if (b) lop.set(b, (lop.get(b) || []).concat(c)); }
    for (const [b, l] of lop) { if (this.nguoiChe(b)) continue; const s = b.s, N = l.map(nha0), z = N.reduce((t, n) => t + n.z, 0) / l.length, x = Math.max(...N.map(n => s * n.x)), be = c => c.diem.beo * (c.to || 1), sau = .35; D.set(b, { x: s * (x - sau + Math.max(1.3, (be(b) + Math.max(...l.map(be))) * .8)), z, yaw: nha0(b).yaw });
      l.forEach((c, i) => { const n = N[i], le = l.length > 1 ? (n.z > z ? 1 : -1) * Math.max(.72, be(c) * .8) : (n.z > D.get(b).z - .01 && n.z < -.9 ? -1 : 1) * Math.max(s < 0 ? .7 : .42, be(b) * .5); D.set(c, { x: s * (x - sau), z: z + le, yaw: n.yaw }); }); }
    const Q = []; for (const [c, n] of D) { if (!c.nha || Math.hypot(c.nha.x - n.x, c.nha.z - n.z) < .03) continue; c.nha = n; if (!c.song || c.dangDanh) continue; Q.push(c.veNha(calm() ? 1 : ms, .28).then(() => { if (lop.has(c) && !c.dangDanh) { c.dong(tuThe(c, 'dang', .7), 130, 'back'); setTimeout(() => { if (!c.dangDanh && c.song) c.ve(320); }, 420); } })); } if (Q.length) await Promise.all(Q);
  },
  taoCon(u, tong = 3) { return u.rom ? new ConRom(u, this.s, tong) : daNan(u) ? new Con(u, this.s, tong) : new ConCat(u, this.s, tong); },
  // cắt gọn màn diễn đang chạy: thu sạch đạo cụ tạm, hạt, ánh sáng; giữ đúng góc máy người chơi đang xoay và trượt êm về
  catDien() {
    this.lanDien = (this.lanDien || 0) + 1; anims = anims.filter(a => a.chu || this.rieng && !a.s3);
    this.tocK = 1; this.tocT = 0; this.dangDien = 0; this.conDanh = null;
    this.donVat();
    for (const c of this.cons) { c.dangDanh = 0; c.banDien = 0; c.n++; c.tdN = (c.tdN || 0) + 1; c.loeN = (c.loeN || 0) + 1; c.nhN = (c.nhN || 0) + 1; }
    if (this.dem26) this.dem26.xoa(); if (this.hieu) this.hieu.xoa(); HX.xoa(); if (this.tt) this.tt.boHet(); if (this.canh) this.canh.toi(0); this.toi_ = 0; this.dimDen(0); this.canBong = 1;
    if (this.bien && this.bien.xoaBay) this.bien.xoaBay();
    if (this.cam) { this.cam.rg = 0; this.cam.khoaNC = 0; this.cam.n++; this.cam.dangVe = null; this.cam.toanCanh = true; this.cam.emVe = 1; }
  },
  async vao(units, opt = {}) {
    if (this.xemThu) {
      this.catDien();
      const lan = this.lanDien, cu = this.cons.slice(), moi = [], them = [], emVe = [];
      const khoaU = u => [u.side, u.i, u.rom ? 'rom' + u.rom : u.id + (+u.evo || '')].join('|');
      const mapCu = new Map(cu.map(c => [khoaU(c.u), c]));
      for (const u of units) {
        const k = khoaU(u), c = mapCu.get(k);
        if (c) {
          mapCu.delete(k); c.u = u; c.nha = choDung(u.i, u.side);
          c.datDang(u.dang || 1); c.dangK = c.dang === 2 ? 1 : 0;
          if (this.tt) this.tt.dongBo(c);
          if (opt.em && !calm()) {
            emVe.push(c.veEm(85));
          } else {
            c.veEm(1);
          }
          moi.push(c);
        } else {
          const nc = this.taoCon(u); moi.push(nc); them.push(nc);
        }
      }
      for (const c of mapCu.values()) c.huy();
      this.cons = moi;
      const chinh = moi.find(c => !c.u.side && !c.u.rom);
      this.xemCao = chinh ? chinh.diem.cao * (chinh.to || 1) : 1.65;
      this.bien.xoa(); if (this.tt) this.tt.boHet(); for (const c of moi) { this.bien.them(c); if (this.tt) this.tt.dongBo(c); }
      this.chon(null); this.luot(null); this.khungN = (this.khungN || 0) + 1;
      if (!opt.ngay && them.length && !calm()) {
        for (const c of them) c.lat.scale.setScalar(1e-3);
        const pop = Promise.all(them.map(c => { this.hieu.bui(c.noi('chan'), 4); return tw(opt.em ? 120 : 160, k => { if (this.lanDien === lan) c.lat.scale.setScalar(Math.max(1e-3, k * c.to)); }, 'back'); }));
        if (!opt.em) await pop;
      }
      if (emVe.length) await Promise.all(emVe);
      return;
    }
    this.nghi(); const demP = [0, 0]; for (const u of units) demP[u.side ? 1 : 0]++; this.cons = units.map(u => this.taoCon(u, demP[u.side ? 1 : 0])); for (const c of this.cons) { c.lat.scale.setScalar(1e-3); this.bien.them(c); if (this.tt) this.tt.dongBo(c); } this.khungN = (this.khungN || 0) + 1; await Promise.all(this.cons.map((c, n) => wait(60 + c.i * 110).then(() => { this.hieu.bui(c.noi('chan'), 5); return tw(420, k => c.lat.scale.setScalar(Math.max(1e-3, k * c.to)), 'back'); })));
  },
  // chuyển liền mạch từ Đợt 1 sang Đợt 2 ngay trên sân đang đứng: không múa thắng, không cắt cảnh, địch đợt mới chạy từ ngoài vào!
  async sangDot2(units, gains = new Map()) {
    this.luot(null); this.chon(null); this.uoc(null); this.donVat();
    const lan = this.lanDien;
    const alliesNew = units.filter(u => !u.side), foesNew = units.filter(u => u.side);
    const oldFoes = this.cons.filter(c => c.side === 1);
    const keptAllies = [];
    // 1) Đồng đội giữ nguyên vị trí trên sân, cập nhật chỉ số đợt 2 & hồi 20% máu nhẹ nhàng
    for (const u of alliesNew) {
      const old = this.cons.find(c => !c.side && c.u && c.u.id === u.id);
      if (old) {
        old.u = u;
        old.nha = choDung(u.i, 0, alliesNew.length);
        old.datDang(u.dang || 1);
        old.song = u.hp > 0;
        keptAllies.push(old);
      } else {
        keptAllies.push(this.taoCon(u, alliesNew.length));
      }
    }
    // 2) Quái đợt 1 đã gục tan khói biến mất gọn trong lúc đồng đội hồi sức
    const pTan = oldFoes.length ? Promise.all(oldFoes.map(c => {
      this.hieu.bui(c.noi('chan'), 6);
      if (this.hieu.khoi2) this.hieu.khoi2([c.nha.x, .35, c.nha.z], 5, { mau: '#d9d4cc', mau2: '#ffffff', r: .45, to: .9, op: .55 });
      return tw(calm() ? 1 : 220, k => { c.lat.scale.setScalar(Math.max(1e-3, (1 - k) * c.to)); }, 'in');
    })) : Promise.resolve();
    for (const c of keptAllies) {
      const g = gains.get(c.u.id) || 0;
      if (c.song && g > 0) {
        this.hieu.hoiMau(c.noi('chan'), { beo: c.diem.beo * c.to, mau: '#5ce098' });
        this.bien.so(c, '+' + g, { kieu: 'hoi' });
        c.nhun(1.08, 120).then(() => c.nhun(1, 180, 'back'));
      }
    }
    await pTan;
    if (this.lanDien !== lan) return;
    for (const c of oldFoes) c.huy();

    // 3) Dựng địch đợt mới ở ngoài mép sân rồi cho chạy vào
    const newFoes = foesNew.map(u => this.taoCon(u, foesNew.length));
    for (const c of newFoes) {
      c.lat.scale.setScalar(1e-3);
      c.di({ x: c.nha.x + 5.6, y: 0, z: c.nha.z }, 1);
    }
    this.cons = [...keptAllies, ...newFoes];
    this.bien.xoa();
    if (this.tt) this.tt.boHet();
    for (const c of this.cons) {
      this.bien.them(c);
      if (this.tt) this.tt.dongBo(c);
    }
    this.khungN = (this.khungN || 0) + 1;

    // Máy quay hơi nghiêng nhẹ đón quái đợt 2 rồi êm về ngay, không cắt cảnh
    if (!calm()) {
      const a0 = this.cam.goc0();
      this.cam.canh({ nhin: [a0.x + .9, a0.y + .2, a0.z], xa: a0.xa * .95, goc: a0.goc - 10, cao: a0.cao + 2, tranh: 0 }, 240);
    }
    // chạy từ ngoài mép sân vào chỗ, mỗi nhịp nhún một bước và tung bụi chân; trùm vào sau cùng, bước nặng hơn
    await Promise.all([...newFoes].sort((a, b) => (a.u.boss ? 1 : 0) - (b.u.boss ? 1 : 0)).map((c, idx) => wait(calm() ? 0 : idx * 130).then(async () => {
      if (this.lanDien !== lan) return;
      const boss = !!c.u.boss, n = boss ? 3 : 4, xa = boss ? 5 : 5.6, ms = boss ? 210 : 135;
      c.lat.scale.setScalar(c.to);
      if (calm()) c.di({ x: c.nha.x, z: c.nha.z, y: 0, yaw: c.nha.yaw }, 1);
      else {
        c.di({ x: c.nha.x + xa, z: c.nha.z, y: 0, yaw: c.nha.yaw }, 1); await wait(20);
        for (let b = 1; b <= n; b++) {
          if (this.lanDien !== lan) return;
          c.nhun(1.06, ms * .5); await c.di({ x: c.nha.x + xa * (1 - b / n), z: c.nha.z, y: 0, yaw: c.nha.yaw }, ms, { cao: boss ? .34 : .24, ease: 'lin' });
          if (this.lanDien !== lan) return;
          c.nhun(.9, 60); this.hieu.bui([c.g.position.x, 0, c.nha.z], boss ? 8 : 4); if (boss) { this.cam.rung(.06); this.am('hit'); }
        }
      }
      if (!boss) this.am('hit');
      await c.nhun(1.06, 110, 'back'); if (this.lanDien !== lan) return;
      c.nhun(1, 130);
    })));
    if (this.lanDien !== lan) return;
    if (!calm()) await this.cam.ve(280);
    for (const c of this.cons) { this.bien.dongBo(c); if (this.tt) this.tt.dongBo(c); }
  },
  nghi() { if (this.dem26) this.dem26.xoa(); this.boSuong(); this.donVat(); anims = anims.filter(a => a.chu || this.rieng && !a.s3); this.tocK = 1; this.tocT = 0; this.conDanh = null; for (const c of this.cons) c.huy(); this.cons = []; this.bien.xoa(); this.hieu.xoa(); HX.xoa(); if (this.tt) this.tt.boHet(); if (this.luatN) this.luatN.bat(0); this.chon(null); this.luot(null); this.canh.toi(0); this.toi_ = 0; this.dimDen(0); this.cam.rg = 0; this.cam.ve(1); this.dangDien = 0; this.lanDien = (this.lanDien || 0) + 1; },
  // ---- chỉ báo lượt & mục tiêu (1.1: sáng viền thân + mũi tên trên đầu, bỏ hoàn toàn vòng tròn trên sàn) ----
  luot(u) { this.cl = u ? this.con(u) : null; },
  chon(ds, kieu) { const l = (ds || []).map(u => this.con(u)).filter(Boolean); this.dsChon = l; this.chonKieu = kieu || 'dich'; for (const c of this.cons) c.moTo = l.length && !l.includes(c) && c !== this.cl ? 1 : 0; this.bien.chon(l); },
  uoc(ds) { this.bien.uoc((ds || []).map(o => Object.assign({ c: this.con(o.u) }, { t: o.t, s: o.s, m: o.c })).filter(o => o.c)); },
  dimDen(k) { const D = this.den, o = this.den0; if (!D || !o || !o.nang) return; D.nang.intensity = o.nang * (1 - .8 * k); D.troi.intensity = o.troi * (1 - .74 * k); D.lung.intensity = o.lung * (1 - .2 * k); const e = this.demK; if (e > 0) { D.nang.intensity += (o.nang * .3 - D.nang.intensity) * e; D.troi.intensity += (o.troi * .34 - D.troi.intensity) * e; D.lung.intensity += (3.6 - D.lung.intensity) * e; } },
  // ngón tay chạm vào con nào: so với hình bầu dục quanh thân trên màn hình
  cham(x, y) { let b = null, bd = 1.2; for (const c of this.cons) { const a = this.chieu(c.noi('tam')), h = this.chieu(c.noi('dinh')), f = this.chieu(c.noi('chan')), cy = (h.y + f.y) / 2, ry = Math.max(26, Math.abs(f.y - h.y) / 2 + 8), rx = Math.max(26, ry * .82), d = Math.hypot((x - a.x) / rx, (y - cy) / ry) + (c.song ? 0 : .35); if (d < bd) { bd = d; b = c; } } return b && b.u; },
  chieu(p) { const q = p.clone().project(this.cam.c); return { x: (q.x + 1) / 2 * this.w, y: (1 - q.y) / 2 * this.h, z: q.z }; }, // điểm trên sân sang px màn hình
  toi(k, ms = 300) { const a = this.toi_ || 0; if (this.hieu && this.hieu.D) this.hieu.D.roi(k > .05 ? this.conDanh : null, this.mauRoi || '#fff0cf'); return tw(ms, e => { this.toi_ = a + (k - a) * e; this.canh.toi(Math.min(1, this.toi_ * 1.35)); this.dimDen(Math.min(1, this.toi_ * 1.25)); }); }, // sân tối dần 0,3s + đèn rọi hình nón cho chiêu cuối
  chamLai(k, ms) { this.tocK = k; this.tocT = ms; }, // cả sân chậm lại k lần trong ms thật
  // ---- diễn sự kiện của luật trận ----
  async dien(evs) {
    const lan = this.lanDien, het = () => this.lanDien !== lan; this.dangDien++; try {
      for (let i = 0; i < evs.length;) { if (het()) return; const e = evs[i]; if (e.t !== 'card') { await this.mot(e, {}); i++; continue; } let j = i + 1; while (j < evs.length && !['card', 'turn', 'round', 'end', 'skip'].includes(evs[j].t)) j++; await this.dienKN(e, evs.slice(i + 1, j)); i = j; }
    } finally { this.dangDien = Math.max(0, this.dangDien - 1); if (!het()) for (const c of this.cons) { if (c.u && c.u.dang) c.datDang(c.u.dang); this.bien.dongBo(c); if (this.tt) this.tt.dongBo(c); } }
  },
  // một kỹ năng: hàm đánh của con đó lo động tác và gọi c.trung() đúng lúc chạm, kết quả thật do luật trận quyết
  async dienKN(e, sau) {
    const a = this.con(e.u), d = typeof knEff === 'function' ? knEff(e.c, e.dang || 1) : KN[e.c], lan = this.lanDien, ds = [...new Set(e.v)].map(u => this.con(u)).filter(Boolean); let cat = sau.findIndex(x => x.t === 'burn' || x.t === 'ht'); if (cat < 0) cat = sau.length; const giua = sau.slice(0, cat), duoi = sau.slice(cat);
    while (giua.length && (giua[0].t === 'no' && giua[0].d < 0 && giua[0].u === e.u)) this.mot(giua.shift(), { nhanh: 1 });
    // tách riêng phần tự nhận khiên/hồi/bổ trợ sau đòn đánh để không bật sớm ngay lúc đang đấm ở sân địch
    const coDanh = giua.some(x => (x.t === 'hit' || x.t === 'miss') && x.u === e.u);
    const laHau = x => x.t === 'no' ||
      ((x.t === 'shield' || x.t === 'heal' || x.t === 'fx' || x.t === 'clean' || x.t === 'keo') && x.v && x.v.side === e.u.side) ||
      ((x.t === 'dau' || x.t === 'rut' || x.t === 'dang' || (x.t === 'bay' && x.on)) && x.u === e.u) ||
      (x.t === 'net' && x.u && x.u.side === e.u.side);
    let hau = [];
    if (coDanh) {
      let p = giua.length;
      while (p > 0 && laHau(giua[p - 1])) p--;
      const tail = giua.slice(p);
      if (tail.some(x => x.t !== 'no')) { hau = tail; giua.length = p; }
    }
    const kh = []; for (const x of giua) { if (!kh.length || (x.t === 'hit' || x.t === 'miss') && x.u === e.u && kh[kh.length - 1].some(y => y.t === 'hit' || y.t === 'miss')) kh.push([]); kh[kh.length - 1].push(x); }
    let het = 0, hauXong = 0; const chay = async (l, o) => { for (const x of l) { if (this.lanDien !== lan) return; await this.mot(x, o); } };
    const c = { a, ds, q: ds[0], d, k: e.c, dang: e.dang || (a && a.u && a.u.dang) || 1, S: this, H: this.hieu, cam: this.cam, lon: !!d.ult, nhieu: d.to === 'E' || d.to === 'A', nhat: kh.map(l => { const x = l.find(y => y.t === 'hit' || y.t === 'miss'); return x ? this.con(x.v) : null; }), chet: ds.filter(x => giua.some(y => y.t === 'ko' && y.v === x.u)), va: true,
      // chạm: trung() diễn mọi nhát/hiệu ứng chính; trung(n) diễn tới hết nhát thứ n (0, 1, 2); hau() diễn phần khiên/bổ trợ sau khi ra đòn
      trung: async n => { const den = n == null ? kh.length : Math.min(n + 1, kh.length); while (het < den) await chay(kh[het++], { ctx: c, nhanh: c.nhieu || kh.length > 1 }); },
      // chia nhát sắp tới thành n nhịp cho chiêu giã, gõ, khoan nhiều cái: số và thanh máu xuống theo từng nhịp, tổng không đổi
      chia: n => { const l = kh[het], i = l ? l.findIndex(x => x.t === 'hit') : -1, h = l && l[i]; if (!h || n < 2) return n; const T = h.real || 0, R = []; if (h.sh || T < n * 2 || h.hp <= 0 && h.du) { for (let j = 1; j < n; j++) R.push([]); } else { let con = T; for (let j = 1; j < n; j++) { const x = Math.round(T / (n + 1)); con -= x; R.push([{ ...h, d: x, real: x, hp: h.hp + con, big: 0, crit: 0, mul: 1 }]); } l[i] = { ...h, d: con, real: con }; } kh.splice(het, 0, ...R); c.nhat.splice(het, 0, ...R.map(() => c.nhat[het])); return n; },
      hau: async () => { if (hauXong || !hau.length) return; hauXong = 1; await chay(hau, { ctx: c, nhanh: hau.length > 2 }); } };
    // đánh vào con đang được che thì đòn bổ vào con đứng chắn; con được che tới lượt mình thì bước ra khỏi lưng bạn rồi mới đánh
    if (a && ds.length === 1 && ds[0].side !== a.side) { const b = this.nguoiChe(ds[0]); if (b) { c.q = b; c.ds = [b]; } } if (this.nguoiChe(a) && ds.some(x => x.side !== a.side)) await this.xepChe(260, a);
    this.conDanh = a; this.mauRoi = MAU_ROI[(d && d.el) || a.u.el] || '#fff0cf';
    this.am('card'); this.bien.vaoChieu(a, !!d.ult); const go = typeof muonKN === 'function' ? muonKN(e.c) : e.c, tim = k => (typeof MUA === 'object' && MUA[a.id] && MUA[a.id][k] && (x => { x.khoa = k; return dienMua.call(this, x, MUA[a.id][k]); })) || (typeof DIEN2 === 'object' && DIEN2[a.id] && DIEN2[a.id][k]) || (DIEN[a.id] && DIEN[a.id][k]), f = tim(e.c) || tim(go) || dienChung;
    try { await f.call(this, c); } catch (er) { console.error('dien', a.id, e.c, er); a.ve(150); a.veNha(200, 0); }
    finally { if (this.dem26) this.dem26.tat(460); if (this.lanDien === lan) { this.donVat(); if (a) { a.dangDanh = 0; a.banDien = 0; } } }
    if (this.lanDien !== lan) return; await c.trung(); await c.hau(); await chay(duoi, {}); if (this.toi_ > .01) this.toi(0, 260); if (this.hieu && this.hieu.D) this.hieu.D.roi(null); if (!this.cam.toanCanh) await (this.cam.dangVe || this.cam.ve(280)); await this.xepChe();
  },
  // cách đánh tạm cho con chưa có động tác riêng
  async danhThuong({ a, q, ds, nhieu, H, trung }) { await a.nhun(.8, 130); a.nhun(1.1, 100); if (nhieu) await a.di({ x: a.nha.x + a.s * .8, z: a.nha.z }, 200, { cao: .5, ease: 'in' }); else await a.aoSat(q, 1.3, 260, .5); a.nhun(.85, 70); await trung(); a.nhun(1, 200, 'back'); await a.veNha(340, .35); },
  async giupThuong({ a, trung }) { await a.nhay(.35, 300); await trung(); },
  // phần lan: một cục đất (hoặc tia sét đất nhỏ) nhảy từ con vừa bị đánh sang con bên cạnh, để nhìn là biết từ đâu mà ra
  async nhay(a, v, o, nhanh) {
    if (!a || !v || a === v) return; const H = this.hieu, s = a.noi('tam'), e = v.noi('tam'), ms = nhanh ? 170 : 250;
    if (o === 'set') { const g = s.clone().lerp(e, .5); g.y += .55; HX.set([s.x, s.y, s.z], [g.x, g.y, g.z], { ms: ms + 90, mau: '#ffd21c', to: .42, nhanh: 0 }); await wait(ms * .4); HX.set([g.x, g.y, g.z], [e.x, e.y, e.z], { ms: ms + 90, mau: '#ffd21c', to: .42, nhanh: 0 }); await wait(ms * .6); return; }
    const M = [1, .7, .45].map(k => [H._m(o[0], o[1], 1.1), k]); await H._chay(ms + 90, (t, k) => { M.forEach(([m, z], i) => { const u = Math.max(0, Math.min(1, (t - i * 40) / ms)); m.x = s.x + (e.x - s.x) * u; m.y = s.y + (e.y - s.y) * u + 2.4 * u * (1 - u); m.z = s.z + (e.z - s.z) * u; H._goc(m, u * 7 + i, u * 5); m.a = m.b = m.c = u > 0 && u < 1 ? .3 * z : 0; }); }); H._bo(M.map(m => m[0]));
  },
  async mot(e, { ctx, nhanh } = {}) {
    const B = this.bien, H = this.hieu, C = u => this.con(u);
    if (e.t === 'hit') {
      const v = C(e.v), a = C(e.u), va = !ctx || ctx.va, lon = e.big ? 1.6 : 1, elH = e.el || (ctx && ctx.d && ctx.d.el) || (a && a.u && a.u.el); this.am(e.big ? 'big' : 'hit'); if (va) { const p = v.noi('tam'), sau = p.clone().sub(matCD().position).setY(0).normalize().multiplyScalar(v.diem.beo * v.to + .3).add(p); p.lerp(matCD().position, .06); wait(70).then(() => H.no(sau, VA[elH] || 'trang', { n: e.big ? 22 : 12, luc: lon, len: 1 })); if (KN[ctx ? ctx.k : ''] && KN[ctx.k].k === 'c') H.vet(p, a.s, MAU_CHINH[elH] || (e.crit ? '#ffd84a' : '#fff6e0')); }
      // lực của đòn: rung, chớp, khựng theo mức (lucDon, LUC ở ui.js của game); trang thử chưa có thì như cũ
      if (typeof lucDon === 'function') { const n = lucDon(e, ctx && ctx.k), L = LUC[n]; if (L.rung3) this.cam.rung(L.rung3); chop(L.chop, elH && typeof EL === 'object' && EL[elH] ? EL[elH].l : null); dungHinh(L.khung); v.trungDon([.75, 1, 1.5, 1.8][n], a); } else { if (e.big || e.mul > 1) this.cam.rung(e.big ? .16 : .08); if (e.big && !nhanh) this.chamLai(.25, 90); v.trungDon(e.big ? 1.5 : 1, a); } B.so(v, e.real || !e.sh ? '−' + (e.real || e.d) : CHU3.do_, { kieu: 'danh', to: clamp(e.d / v.u.max, 0, .6), chi: e.crit, khac: e.mul }); B.khien(v, e.shield); if (this.tt) { if (e.sh > 0 && this.tt.vaKhien) this.tt.vaKhien(v, a, e.shield); if (!(e.shield > 0)) this.tt.bat(v, 'khien', 0); } if (e.real) B.hp(v, e.hp); await wait(nhanh ? 90 : e.big ? 300 : 210);
    }
    // Rối Nước giật dây: ba sợi dây đất từ tay con rối móc vào con sắp đánh, kéo nó quay sang chỗ khác
    else if (e.t === 'giat') { const r = C(e.u), v = C(e.v), x = C(e.x); if (!r || !v) return; this.am('leaf'); r.dong({ tayT: { r: [-110, 0, 0] }, tayP: { r: [-110, 0, 0] } }, 140).then(() => r.dong({ tayT: { r: [20, 0, 0] }, tayP: { r: [20, 0, 0] } }, 160, 'back')).then(() => r.dong({ tayT: {}, tayP: {} }, 240)); const D = ['#fff3d2', '#e8c98a', '#e0563a'].map(m => H._m('vien', m, 1.1)); await H._chay(560, (t, k) => { const a = r.noi('tam'), b = v.noi('dinh'), e = Math.min(1, k * 2.6), g = k > .5 ? Math.sin((k - .5) * 6.283) : 0; D.forEach((m, i) => { const o = (i - 1) * .16; H._dai(m, [a.x, a.y + .25 + o * .4, a.z + o], [a.x + (b.x - a.x) * e, a.y + .25 + (b.y - a.y - .35 - i * .18) * e - g * .12, a.z + (b.z - a.z) * e + o], .05 * (1 - .7 * Math.max(0, k - .8) * 5), 0); }); if (k > .5 && !v.daGiat) { v.daGiat = 1; v.nhun(.9, 90).then(() => v.nhun(1, 200, 'back')); if (x) { const y0 = v.yaw, d = leGoc(Math.atan2(x.g.position.x - v.g.position.x, x.g.position.z - v.g.position.z) / RAD - y0); tw(200, q => { v.yaw = y0 + d * q; }, 'io'); } } }); v.daGiat = 0; H._bo(D); }
    else if (e.t === 'miss') { const v = C(e.v); this.am('leaf'); B.so(v, 'Né!', { kieu: 'ne' }); v.neDon(); await wait(nhanh ? 110 : 260); }
    else if (e.t === 'burn') { const v = C(e.v); if (this.tt && this.tt.nhip) this.tt.nhip(v, e.doc ? 'doc' : 'bong'); else H.no(v.noi('tam'), e.doc ? 'doc' : 'lua', { n: 9, len: 1.3, luc: .7 }); B.so(v, '−' + e.d, { kieu: e.doc ? 'xau' : 'bong', sub: CHU3.fx(e.doc ? 'doc' : 'bong') }); B.hp(v, e.hp); v.loe(.2); this.am('hit'); await wait(260); }
    else if (e.t === 'heal') { const v = C(e.v); if (e.h > 0) { const elH = (ctx && ctx.d && ctx.d.el) || (this.conDanh && this.conDanh.u && this.conDanh.u.el) || v.u.el; this.am('heal'); if (this.tt && this.tt.hoiMau) this.tt.hoiMau(v, MAU_CHINH[elH], !ctx && v.u.fx && v.u.fx.hoi ? 1 : 0); else H.hoiMau(v.noi('chan'), { beo: v.diem.beo * v.to, mau: MAU_CHINH[elH] }); B.so(v, '+' + e.h, { kieu: 'hoi' }); B.hp(v, e.hp); } await wait(nhanh ? 70 : 220); }
    else if (e.t === 'shield') { const v = C(e.v), elS = (ctx && ctx.d && ctx.d.el) || (this.conDanh && this.conDanh.u && this.conDanh.u.el) || v.u.el; this.am('shield'); if (!this.tt || !this.tt.vaKhien) H.khien(v.noi('chan'), KHIEN[elS] || KHIEN[v.u.el], { beo: v.diem.beo * .82 * v.to, cao: Math.min(1.7, v.diem.cao) * .74 * v.to }); B.so(v, CHU3.khien + e.s, { kieu: 'khien' }); B.khien(v, e.shield); if (this.tt) this.tt.bat(v, 'khien', e.shield > 0); await wait(nhanh ? 70 : 220); }
    else if (e.t === 'fx') { const v = C(e.v); if (e.tu && !e.off) await this.nhay(C(e.tu), v, (FX_BAY[e.id] || ['vien', '#ffffff']), nhanh); B.fx(v, e.id, e.off ? 0 : v.u.fx[e.id] || 1); if (this.tt) this.tt.bat(v, e.id, !e.off); if (!e.off) { B.so(v, CHU3.fx(e.id, 1), { kieu: FX[e.id].xau ? 'xau' : 'tot' }); if (!nhanh) await wait(100); } }
    else if (e.t === 'delay') { if (this.ngoai) await this.ngoai(e); B.so(C(e.v), CHU3.cuoi, { kieu: 'xau' }); await wait(260); }
    else if (e.t === 'keo') { if (this.ngoai) await this.ngoai(e); B.so(C(e.v), CHU3.dau, { kieu: 'tot' }); await wait(260); }
    else if (e.t === 'skip') { const v = C(e.u); this.luot(e.u); B.so(v, CHU3.mat(e.id), { kieu: 'xau' }); if (e.id === 'te') { if (this.tt && this.tt.nhip) this.tt.nhip(v, 'te'); else H.no(v.noi('dinh'), 'dien', { n: 10 }); v.dong({ than: { r: [0, 0, 9] } }, 60).then(() => v.dong({ than: { r: [0, 0, -9] } }, 80)).then(() => v.dong({ than: {} }, 80)); B.fx(v, 'te', 0); if (this.tt) this.tt.bat(v, 'te', 0); } else v.nhamT = 700; await wait(620); }
    else if (e.t === 'no') { const v = C(e.u); B.no(v, e.no, this.canNo ? this.canNo(e.u) : 100); }
    else if (e.t === 'net') { const v = C(e.u); B.so(v, CHU3.net + NET[e.u.nt].ten, { kieu: 'net' }); await wait(nhanh ? 50 : 130); }
    else if (e.t === 'dmg') { const v = C(e.v), p = v.noi('tam'), nho = e.tu ? 1 : 0; if (nho) await this.nhay(C(e.tu), v, e.el === 'dien' ? 'set' : ['vien', MAU_CHINH[e.el] || '#e8d2a8'], nhanh); this.am('hit'); H.no(p, VA[e.el] || 'trang', { n: nho ? 5 : 9, luc: nho ? .5 : .8 }); v.trungDon(nho ? .4 : .7); B.so(v, e.real || !e.sh ? '−' + (e.real || e.d) : CHU3.do_, { kieu: 'phu' }); B.khien(v, e.shield); if (this.tt) { if (e.sh > 0 && this.tt.vaKhien) this.tt.vaKhien(v, null, e.shield); if (!(e.shield > 0)) this.tt.bat(v, 'khien', 0); } if (e.real) B.hp(v, e.hp); await wait(nhanh ? 110 : 190); }
    else if (e.t === 'clean') { const v = C(e.v); for (const k in FX) if (FX[k].xau) { B.fx(v, k, 0); if (this.tt) this.tt.bat(v, k, 0, { sach: 1 }); } HX.vong(v.noi('tam'), { r: 1.6, mau: '#e8fbff', ms: 460, n: [0, 1, 0] }); HX.lapLanh(v.noi('tam'), { n: 16, r: .8 }); B.so(v, CHU3.sach, { kieu: 'tot' }); await wait(80); }
    else if (e.t === 'pha') { const v = C(e.v); this.am('ko'); H.no(v.noi('tam'), 'manh', { n: 14 }); B.so(v, CHU3.vo, { kieu: 'khien' }); B.khien(v, 0); if (this.tt) { if (this.tt.vaKhien) this.tt.vaKhien(v, null, 0); this.tt.bat(v, 'khien', 0); } this.cam.rung(.08); await wait(160); }
    else if (e.t === 'day') { const v = C(e.v); this.am('up'); await v.dungDay(); B.so(v, CHU3.day, { kieu: 'tot' }); B.hp(v, e.h); await wait(200); }
    else if (e.t === 'ko') { const v = C(e.v); await wait(110); this.am('ko'); if (!this.xemThu && typeof say === 'function') say(`${v.u.ten} gục`); H.no(v.noi('tam'), 'manh', { n: 18, luc: 1.1 }); B.guc(v); this.cam.rung(.1); await v.guc(); await this.xepChe(); }
    // cơ chế của bộ kỹ năng 2.5: tự trả máu, dấu tích, đổi dáng, bẫy, nạp suất, bớt chờ, nghỉ
    else if (['gia_mau', 'dau', 'dang', 'bay', 'suat', 'rut', 'nghi'].includes(e.t)) {
      const v = C(e.u), t = typeof LOI === 'object' ? LOI.kien(e) : null; if (!v) return; if (e.t === 'gia_mau') { B.hp(v, e.hp); v.loe(.18); }
      if (e.t === 'bay' && e.no) { this.am('big'); H.no(v.noi('tam'), 'manh', { n: 14, luc: 1 }); } else if (e.t === 'dang') { v.datDang(e.dang); if (this.tt) this.tt.bat(v, 'dang2', e.dang === 2); v.nhun(.78, 95).then(() => v.nhun(1, 220, 'back')); H.no(v.noi('tam'), e.dang === 2 ? (v.id === 'matna' ? 'dem' : v.id === 'ngheo' ? 'dat' : 'nuoc') : (VA[v.u.el] || 'trang'), { n: 14, len: 1.4, luc: .95 }); } else if (e.t === 'bay' && e.on) H.bui(v.noi('chan'), 5);
      if (t) { B.so(v, t.s, { kieu: e.t === 'gia_mau' ? 'xau' : 'tot' }); await wait(nhanh ? 60 : e.t === 'nghi' || e.no ? 280 : 130); }
    }
    else if (e.t === 'turn') { await this.xepChe(); this.luot(e.u); for (const c of this.cons) this.bien.dongBo(c); }
    if (e.t === 'luat') { if (this.luatN) this.luatN.kich(e); return; }
    if (this.ngoai && ['turn', 'round', 'ht', 'bau'].includes(e.t)) await this.ngoai(e);
  },
  async ket(thang) { this.luot(null); this.chon(null); const l = this.cons.filter(c => c.song && c.side === (thang ? 0 : 1)); if (l.length) { const m = l.reduce((p, c) => p.add(c.noi('tam')), v3()).multiplyScalar(1 / l.length); const cao = Math.max(...l.map(c => c.diem.cao * c.to)), cz = Math.max(1, cao / 1.85); /* có trùm cao thì lùi máy ra cho khỏi cụt đầu */ this.cam.canh({ nhin: [m.x, .8 * cz, m.z], xa: cz * Math.max(7.2, 2.5 / (2 * Math.tan(15 * RAD) * Math.max(.25, 1 - (this.che_[0] + this.che_[1]) / this.h))), goc: thang ? 48 : -78, cao: 13 }, 1000); for (const c of this.cons) if (!c.song) tw(500, k => c.lat.scale.setScalar(Math.max(1e-3, (1 - k) * c.to)), 'io'); } this.bien.an(true); if (thang) for (const c of l) this.hieu.no(c.noi('dinh'), 'la', { n: 10, len: 1.6 }); const lan = this.lanDien; for (let i = 0; i < 2 && this.lanDien === lan; i++) await Promise.all(l.map((c, k) => wait(k * 90).then(() => this.lanDien === lan && c.nhay(.5, 380)))); },
  // ---- mỗi khung hình ---- dt: ms thật
  buoc(dt) {
    KHUNG26++; this.amBuoc(); this._bongT = (this._bongT || 0) + dt;
    if (this.tocT > 0) { this.tocT -= dt; if (this.tocT <= 0) this.tocK = 1; } const dung = typeof dungMs === 'number' && dungMs > 0, d = dt * (typeof TS === 'number' ? TS : 1) * (dung ? .04 : this.tocK), s = d * .001; this.t += s; CL.gio.value = this.t;
    const dsChon = this.dsChon, p0 = .5 + .5 * Math.sin(this.t * 6), mauChon = this.chonKieu === 'ban' ? _VM_BAN : _VM_DICH;
    for (let i = 0; i < this.cons.length; i++) {
      const c = this.cons[i];
      c.buoc(c.ttCham && !this.dangDien ? d * .32 : d);
      const z = c.moTo ? .45 : 0; if (c.song) c.un.toi.value += (z - c.un.toi.value) * Math.min(1, dt / 90);
      if (c.un && c.un.vienK) {
        const chon = !!(dsChon && dsChon.includes(c)), luot = c === this.cl;
        if (c.song && (chon || luot)) {
          c.un.vienMau.value.copy(chon ? mauChon : _VM_LUOT);
          c.un.vienK.value = chon ? .75 + .35 * p0 : .55 + .22 * p0;
        } else c.un.vienK.value = 0;
      }
    }
    this.cam.buoc(dt); this.canh.capNhat(this.t, s); if (this.sg) this.veSuong(dt); this.hieu.capNhat(s); HX.CL.k = (this.hieu.nhe ? .45 : 1) * (calm() ? .3 : 1); if (this.dem26) this.dem26.buoc(d); HX.buoc(d, this.h * (this.r.getPixelRatio ? this.r.getPixelRatio() : 1)); this.bien.capNhat(dung ? dt : d, dt);
  },
  // ---- sương quấn chân ---- ds: những con quê Bãi Sương (hai vòng đầu được nhẹ đòn), null là tan
  suong(ds) {
    const l = (ds || []).map(u => this.con(u)).filter(Boolean); if (!l.length) { if (this.sg) this.sg.tan = 1; return; } const n = 9; if (this.sg) this.boSuong(); const m = new THREE.InstancedMesh(hinhLuoi('do_khoi'), this.matSg = this.matSg || new THREE.MeshStandardMaterial({ color: '#f1f8f4', roughness: 1, emissive: '#b9d3d0', emissiveIntensity: .22 }), l.length * n); m.frustumCulled = false; this.s.add(m); this.sg = { m, l, n, k: 0, tan: 0 };
  },
  boSuong() { const g = this.sg; if (!g) return; this.s.remove(g.m); g.m.dispose(); this.sg = null; },
  veSuong(dt) {
    const g = this.sg; g.k += ((g.tan ? 0 : 1) - g.k) * Math.min(1, dt / 300); if (g.tan && g.k < .02) return this.boSuong(); const M = this.sgM = this.sgM || new THREE.Object3D(), t = calm() ? 0 : this.t; let i = 0;
    for (const c of g.l) for (let j = 0; j < g.n; j++, i++) { const p = c.g.position, a = j / g.n * 6.283 + t * (.16 + j % 3 * .05) + c.ph, r = c.diem.beo * c.to * (.82 + .2 * Math.sin(j * 2.4 + t * .5)) + .12, z = (.2 + .07 * (j * 7 % 4)) * g.k * (c.song ? 1 : 0) * (1 + .1 * Math.sin(t * 1.1 + j)); M.position.set(p.x + Math.cos(a) * r, .1 + .05 * Math.sin(t * .9 + j * 1.9) + j % 3 * .07, p.z + Math.sin(a) * r); M.rotation.set(j, a, j * 2); M.scale.set(z * 1.6 || 1e-4, z * .8 || 1e-4, z * 1.25 || 1e-4); M.updateMatrix(); g.m.setMatrixAt(i, M.matrix); } g.m.instanceMatrix.needsUpdate = true;
  },
  // vẽ trước vài khung sau màn chờ để máy dịch sẵn các bộ đổ màu, vào trận khỏi khựng. ds: những con sắp ra trận, không đưa thì lấy sáu con của trang thử
  ham(ds) { HX.ham(); if (ds) { const l = ds.map(u => new (daNan(u) ? Con : ConCat)(u, this.s)); this.cons = l; for (let i = 0; i < 2; i++) { this.buoc(16); this.ve(); } this.cons = []; for (const c of l) { const k = c.constructor.name + c.mat.customProgramCacheKey(); if (!this.giuMat[k]) { this.giuMat[k] = c.mat; c.mat = { dispose() {} }; } c.huy(); } return; } /* giuMat: giữ lại một vật liệu mỗi loại để bộ đổ màu đã dịch còn đó, trận sau khỏi dịch lại */ const u = ['cualo', 'mang', 'nghe', 'coc', 'heo', 'nieu'].map((id, i) => ({ id, side: i > 2 ? 1 : 0, i: i % 3, el: 'co', fx: {}, hp: 1, max: 1, no: 0, shield: 0, kn: [], ten: '' })), l = u.filter(x => daNan(x)).map(x => new Con(x, this.s)); l.push(new ConCat({ ...u[0], i: 1 }, this.s)); for (let i = 0; i < 3; i++) { this.buoc(16); this.ve(); } for (const c of l) c.huy(); },
  // sân có đang diễn gì không (để chạy đủ khung hình) hay chỉ đứng thở (vẽ thưa cho mát máy)
  get ban() { return this.dangDien > 0 || anims.length > 0 || this.hieu.ban || this.bien.ban || !this.cam.toanCanh || this.cam.rg > 0 || this.cam.giu || this.cam.troi || this.cam.ngang !== (this.cheN_ || 0); },
  ve() {
    if (this.r.shadowMap && !this.r.shadowMap.autoUpdate) {
      let dong = !!this.canBong || (this.vatTam && this.vatTam.size > 0);
      if (!dong && this._bongT >= 28) {
        for (let i = 0; i < this.cons.length; i++) {
          const c = this.cons[i], p = c.g.position, s = c.lat.scale.x;
          if (c._bx == null || Math.abs(p.x - c._bx) + Math.abs(p.y - c._by) + Math.abs(p.z - c._bz) > .012 || Math.abs(c.yaw - c._bw) > 1.2 || Math.abs(s - c._bs) > .015) { dong = true; break; }
        }
      }
      if (this.canBong || (dong ? this._bongT >= 30 : this._bongT >= 65)) {
        this.r.shadowMap.needsUpdate = true; this.canBong = 0; this._bongT = 0;
        for (let i = 0; i < this.cons.length; i++) { const c = this.cons[i], p = c.g.position; c._bx = p.x; c._by = p.y; c._bz = p.z; c._bw = c.yaw; c._bs = c.lat.scale.x; }
      }
    }
    this.r.setRenderTarget(null); this.r.autoClear = true; this.r.render(this.s, this.cam.c); this.bien.ve(this.r);
  },
};
