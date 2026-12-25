// ===== Kho tiếng thu thật =====
// Tiếng chiêu thức và nút bấm cắt ghép từ tiếng thu ngoài đời, bản quyền CC0. Nguồn từng tệp: am-thu/NGUON.md, cách trộn: am-thu/mon.py.
// Mười gói nằm trong thư mục tieng/ cạnh trang, mỗi gói một tệp chữ, tải lúc cần: nut lúc rảnh, tran và các hệ khi sắp đánh, tron khi chơi Trốn Tìm hay tiến hoá.
// Gói chưa tới hoặc tải hỏng thì TG (tieng.js) dùng tiếng tổng hợp thay, không bao giờ im.
const TiengThu = window.TiengThu = {
  // gói: [số byte, mã, tên các tiếng]. Dòng này do am-thu/dong.py ghi, đừng sửa tay
  TEP: {"lua":[123648,"76bfb472","tu_lua trung_lua1 trung_lua2 trung_lua3 trung_lua_to1 trung_lua_to2 cuoi_lua"],"tran":[407367,"d2fe0a79","dot uot te dam1 trung_x1 dam2 trung_x2 dam3 trung_x3 trung_x_to1 trung_x_to2 vut1 vut2 vut_to ne chi khac do khien vokhien hoi hoi_to khien_to tot tot_to nhanh xau cham nutgiap cay nghen ngu sach dayno guc day net luot vong qua bau chieucuoi tu_ho"],"nuoc":[98696,"5eb9e265","tu_nuoc trung_nuoc1 trung_nuoc2 trung_nuoc3 trung_nuoc_to1 trung_nuoc_to2 cuoi_nuoc"],"dien":[112776,"6466bc9b","tu_dien trung_dien1 trung_dien2 trung_dien3 trung_dien_to1 trung_dien_to2 cuoi_dien"],"dat":[92916,"31baff12","tu_dat trung_dat1 trung_dat2 trung_dat3 trung_dat_to1 trung_dat_to2 cuoi_dat"],"gio":[91754,"b0ecf668","tu_gio trung_gio1 trung_gio2 trung_gio3 trung_gio_to1 trung_gio_to2 cuoi_gio"],"co":[87675,"ec221e85","tu_co trung_co1 trung_co2 trung_co3 trung_co_to1 trung_co_to2 cuoi_co"],"ky":[238605,"38c97684","ky_trong ky_chieng ky_chuong ky_tre ky_song ky_loc ky_da ky_lo ky_xu ky_giay ky_vai ky_soi ky_nhieu ky_nhai ky_rom ky_canh ky_bang ky_gia ky_sam"],"nut":[196493,"a67ef856","tap lui mo dong bung gap lat trang chon dongy khong xu thuong deo ren ghep doi an tim len duyen la stamp phahoai"],"tron":[147839,"af3dc641","dem lo vach khongco thay buoc0 buoc1 vap up thoat thoila nut xonghoa"]},
  goc: 'tieng/', CHO: 20000, cua: {}, tho: {}, cho: {}, loi: {}, loiG: {}, cu: {}, dangGiai: 0, hang: [], may: null, // cua: tiếng nằm ở gói nào; tho: mẫu còn nén; cho: gói đang tải; loi, loiG: tiếng, gói nào hỏng
  dung() { for (const g in this.TEP) for (const t of this.TEP[g][2].split(' ')) this.cua[t] = g; },
  co(ten) { return this.cua[ten] !== undefined; },
  // tệp gói gọi vào đây. Bản cũ còn trong bộ nhớ đệm thì không nhận
  them(g, ma, o) { const t = this.TEP[g]; if (!t || t[1] !== ma) { this.cu[g] = 1; return; } Object.assign(this.tho, o); this.cho[g] = Promise.resolve(); },
  // tải một gói. Hỏng ba lượt thì thôi hẳn, chơi bằng tiếng tổng hợp
  tai(g) {
    if (this.cho[g]) return this.cho[g]; if (!this.TEP[g] || (this.loiG[g] || 0) > 2 || typeof document === 'undefined' || !document.head) return Promise.reject(new Error('không có gói ' + g));
    const xong_ = () => this.tho[this.TEP[g][2].split(' ')[0]] !== undefined, thu = lan => new Promise((ok, hong) => { const s = document.createElement('script'); let h = 0; const x = () => { clearTimeout(h); s.onload = s.onerror = null; if (s.remove) s.remove(); if (xong_()) ok(); else hong(new Error('không tải được gói tiếng ' + g)); }; h = setTimeout(x, this.CHO); s.async = true; s.onload = s.onerror = x; s.src = this.goc + g + '.js' + (lan && this.cu[g] ? '?v=' + this.TEP[g][1] : ''); document.head.appendChild(s); });
    const p = this.cho[g] = thu(0).catch(() => thu(1)); p.catch(e => { this.cho[g] = null; this.loiG[g] = (this.loiG[g] || 0) + 1; Am.ghiLoi('gói', e); }); return p;
  },
  // tải rồi mở sẵn những tiếng này, mỗi lượt hai tiếng cho khỏi giật
  san(l) { for (const g of new Set(l.map(t => this.cua[t]).filter(Boolean))) this.tai(g).then(() => { for (const t of l) if (this.cua[t] === g) this.xin(t); }, () => {}); },
  xin(ten, gap) { const k = 'tt ' + ten; if (Am.kho.has(k) || this.loi[ten]) return; const i = this.hang.indexOf(ten); if (i >= 0) { if (!gap) return; this.hang.splice(i, 1); } if (gap) this.hang.unshift(ten); else this.hang.push(ten); this.giai(); },
  // có mẫu thì chạy f, chưa mở nén thì mở gấp rồi chạy. Trả về false khi gói chưa có mặt: người gọi tự lo tiếng thay
  khi(ten, f) { const k = 'tt ' + ten, b = Am.kho.get(k); if (b) { f(b); return true; } if (this.tho[ten] === undefined || this.loi[ten]) { this.tai(this.cua[ten]).catch(() => {}); return false; } const l = Am.doi.get(k); if (l) l.push(f); else Am.doi.set(k, [f]); this.xin(ten, 1); return true; },
  giai() {
    while (this.dangGiai < 2 && this.hang.length) { const ten = this.hang.shift(); if (Am.kho.has('tt ' + ten)) continue; this.dangGiai++; const x = () => { this.dangGiai--; this.giai(); }; this.mo(ten).then(b => { Am.cat('tt ' + ten, b); x(); }, e => { if (this.may) this.loi[ten] = 1; Am.doi.delete('tt ' + ten); Am.ghiLoi('mở ' + ten, e); x(); }); }
  },
  // mở nén một mẫu. Mỗi trình duyệt chừa đầu tệp mp3 một khác, nên dò lại chỗ tiếng bắt đầu rồi đối với chỗ đã đo lúc đóng gói: b.dau là giây cần bỏ qua, b.moc là từ đầu tiếng tới lúc chạm
  async mo(ten) {
    const [dau, moc, s] = this.tho[ten], K = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!this.may) this.may = K ? new K(1, 1, 48000) : Am.ac; if (!this.may) throw new Error('chưa có máy mở nén');
    const q = atob(s), u = new Uint8Array(q.length); for (let i = 0; i < u.length; i++) u[i] = q.charCodeAt(i); const m = this.may, b = await new Promise((ok, hong) => { const p = m.decodeAudioData(u.buffer, ok, hong); if (p && p.then) p.then(ok, hong); });
    const y = b.getChannelData(0); let d = 0, i = 0; for (const v of y) d = Math.max(d, v < 0 ? -v : v); d *= .06; while (i < y.length && (y[i] < 0 ? -y[i] : y[i]) < d) i++; b.dau = Math.max(0, i / b.sampleRate - dau / 1e3); b.moc = moc / 1e3; return b;
  },
};
