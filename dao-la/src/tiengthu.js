// ===== Kho tiếng thu thật =====
// Tiếng chiêu thức và nút bấm cắt ghép từ tiếng thu ngoài đời, bản quyền CC0. Nguồn từng tệp: am-thu/NGUON.md, cách trộn: am-thu/mon.py.
// Mười gói nằm trong thư mục tieng/ cạnh trang, mỗi gói một tệp chữ, tải lúc cần: nut lúc rảnh, tran và các hệ khi sắp đánh, tron khi chơi Trốn Tìm hay tiến hoá.
// Gói chưa tới hoặc tải hỏng thì TG (tieng.js) dùng tiếng tổng hợp thay, không bao giờ im.
const TiengThu = window.TiengThu = {
  // gói: [số byte, mã, tên các tiếng]. Dòng này do am-thu/dong.py ghi, đừng sửa tay
  TEP: {"lua":[123648,"76bfb472","tu_lua trung_lua1 trung_lua2 trung_lua3 trung_lua_to1 trung_lua_to2 cuoi_lua"],"tran":[407367,"d2fe0a79","dot uot te dam1 trung_x1 dam2 trung_x2 dam3 trung_x3 trung_x_to1 trung_x_to2 vut1 vut2 vut_to ne chi khac do khien vokhien hoi hoi_to khien_to tot tot_to nhanh xau cham nutgiap cay nghen ngu sach dayno guc day net luot vong qua bau chieucuoi tu_ho"],"nuoc":[98696,"5eb9e265","tu_nuoc trung_nuoc1 trung_nuoc2 trung_nuoc3 trung_nuoc_to1 trung_nuoc_to2 cuoi_nuoc"],"dien":[112776,"6466bc9b","tu_dien trung_dien1 trung_dien2 trung_dien3 trung_dien_to1 trung_dien_to2 cuoi_dien"],"dat":[92916,"31baff12","tu_dat trung_dat1 trung_dat2 trung_dat3 trung_dat_to1 trung_dat_to2 cuoi_dat"],"gio":[91754,"b0ecf668","tu_gio trung_gio1 trung_gio2 trung_gio3 trung_gio_to1 trung_gio_to2 cuoi_gio"],"co":[87675,"ec221e85","tu_co trung_co1 trung_co2 trung_co3 trung_co_to1 trung_co_to2 cuoi_co"],"ky":[238605,"38c97684","ky_trong ky_chieng ky_chuong ky_tre ky_song ky_loc ky_da ky_lo ky_xu ky_giay ky_vai ky_soi ky_nhieu ky_nhai ky_rom ky_canh ky_bang ky_gia ky_sam"],"ky2":[175318,"212e6187","ky_kep ky_bun ky_nhay ky_re ky_mam ky_ve ky_vung ky_ran ky_gam ky_sao ky_butve ky_khoi ky_huc ky_nap ky_mo ky_cat ky_duc ky_xoi ky_ngua ky_diem ky_cheo ky_tet ky_truot ky_loa ky_rao ky_luoi ky_heo ky_but"],"nut":[196493,"a67ef856","tap lui mo dong bung gap lat trang chon dongy khong xu thuong deo ren ghep doi an tim len duyen la stamp phahoai"],"tron":[147839,"af3dc641","dem lo vach khongco thay buoc0 buoc1 vap up thoat thoila nut xonghoa"]},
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
    while (this.dangGiai < 2 && this.hang.length) { const ten = this.hang.shift(); if (Am.kho.has('tt ' + ten)) continue; this.dangGiai++; const x = () => { this.dangGiai--; if (this.hang.length) setTimeout(() => this.giai(), 20); /* chừa vài khung hình giữa hai tiếng cho game khỏi khựng */ }; this.mo(ten).then(b => { Am.cat('tt ' + ten, b); x(); }, e => { if (this.may) this.loi[ten] = 1; Am.doi.delete('tt ' + ten); Am.ghiLoi('mở ' + ten, e); x(); }); }
  },
  // mở nén một mẫu. Mỗi trình duyệt chừa đầu tệp mp3 một khác, nên dò lại chỗ tiếng bắt đầu rồi đối với chỗ đã đo lúc đóng gói: b.dau là giây cần bỏ qua, b.moc là từ đầu tiếng tới lúc chạm
  async mo(ten) {
    const [dau, moc, s] = this.tho[ten], K = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!this.may) this.may = K ? new K(1, 1, 48000) : Am.ac; if (!this.may) throw new Error('chưa có máy mở nén');
    const q = atob(s), u = new Uint8Array(q.length); for (let i = 0; i < u.length; i++) u[i] = q.charCodeAt(i); const m = this.may, b = await new Promise((ok, hong) => { const p = m.decodeAudioData(u.buffer, ok, hong); if (p && p.then) p.then(ok, hong); });
    const y = b.getChannelData(0); let d = 0, i = 0; for (const v of y) d = Math.max(d, v < 0 ? -v : v); d *= .06; while (i < y.length && (y[i] < 0 ? -y[i] : y[i]) < d) i++; b.dau = Math.max(0, i / b.sampleRate - dau / 1e3); b.moc = moc / 1e3; return this.dep(ten, b, m);
  },
  // làm trong, sắc nét kiểu thẻ bài/anime và phủ thêm lớp stereo (leng keng, ríu rít, chém sắc, rầm rừ) ngay sau khi giải nén, giữ nguyên b.dau và b.moc
  dep(ten, b, m) {
    if (!b || !b.getChannelData || !m || !m.createBuffer) return b;
    try {
      const sr = b.sampleRate, src = b.getChannelData(0), n0 = src.length; if (n0 < 64) return b;
      const TAU = Math.PI * 2, { sin, cos, exp, pow, abs, min, max, sqrt, tanh } = Math;
      let seed = 2166136261; for (let i = 0; i < ten.length; i++) seed = Math.imul(seed ^ ten.charCodeAt(i), 16777619) >>> 0;
      const rnd = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >>> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; };
      const i0 = min(n0, Math.round(b.dau * sr)), hit = min(n0, Math.round((b.dau + b.moc) * sr));
      const isUlt = /^cuoi_|^chieucuoi$|^xonghoa$/.test(ten), isTo = /_to\d*$/.test(ten), isHit = /^(trung_|dam|cuoi_)/.test(ten);
      const isUiNhe = /^(tap|lui|lat|mo|dong|bung|gap|trang|la|buoc\d|dem)$/.test(ten);
      // 1) làm sạch trầm đục, nâng độ sáng và bén đầu cú chạm trên mẫu gốc
      const dry = new Float32Array(n0);
      const aHp = exp(-TAU * (isHit || isUlt || /^(guc|vokhien|ky_trong|ky_sam|ky_da|ky_lo|ky_gam|ky_huc|ky_heo|ky_cheo|ky_but|ky_vung)$/.test(ten) ? 46 : 88) / sr);
      const aLp = exp(-TAU * 1900 / sr), aF = exp(-1 / (.0022 * sr)), aS = exp(-1 / (.036 * sr));
      let lHp = 0, lLp = 0, ef = 0, es = 0;
      for (let i = i0; i < n0; i++) {
        let x = src[i]; lHp = lHp * aHp + x * (1 - aHp); x -= lHp;
        lLp = lLp * aLp + x * (1 - aLp); x += (x - lLp) * .45;
        const ax = abs(x); ef = ef * aF + ax * (1 - aF); es = es * aS + ax * (1 - aS);
        const snap = ef > es ? 1 + min(.95, (ef - es) / (es + .018) * .72) : 1;
        dry[i] = x * snap;
      }
      // chuẩn hoá độ to gốc theo nhóm (60 ms đỉnh) để tiếng nhỏ không bị chìm mà vẫn giữ khoảng sạch không méo
      const win = max(1, Math.round(.06 * sr)); let e = 0, maxE = 1e-10, pk = 1e-9;
      for (let i = i0; i < n0; i++) { const v = dry[i]; e += v * v; if (i - i0 >= win) { const u = dry[i - win]; e -= u * u; } if (e > maxE) maxE = e; const av = abs(v); if (av > pk) pk = av; }
      const tgt = isUlt ? .24 : isTo || /^(chi|khac|vokhien|guc|bau)$/.test(ten) ? .21 : ten.startsWith('ky_') ? .205 : isHit ? .185 : isUiNhe ? .125 : .165;
      const gain = min(tgt / sqrt(maxE / win), .68 / pk);
      for (let i = i0; i < n0; i++) dry[i] *= gain;

      // 2) kéo đuôi vừa đủ để lớp chuông leng keng / rầm rừ ngân trọn không bị cụt
      const extra = isUlt || /^(hoi_to|khien_to|thuong|duyen|ghep|len|tim|bau|day|vong)$/.test(ten) ? .68 : isTo || /^(chi|khac|vokhien|hoi|khien|tot_to|dayno|xu|ren|thay|up|ky_chieng|ky_chuong|ky_sam|ky_sao|ky_gam|ky_vung|ky_loa|ky_rao|ky_xoi|ky_mam|ky_diem)$/.test(ten) ? .48 : isHit || ten.startsWith('ky_') || /^(do|ne|tot|nhanh|sach|qua|guc|dongy|luot|net)$/.test(ten) ? .3 : .08;
      const N = max(n0, hit + Math.round(extra * sr));
      const L = new Float32Array(N), R = new Float32Array(N);
      for (let i = i0; i < n0; i++) L[i] = R[i] = dry[i];

      const panG = p => [cos((p + 1) * .7854), sin((p + 1) * .7854)];
      // chuông/lưỡi kim loại leng keng trong trẻo, mượt tai (lọc quá tần số Nyquist)
      const keng = (t, f, a, T, pan = 0, sang = 1) => {
        const s0 = max(i0, Math.round(t * sr)), len = min(N - s0, Math.round(T * 5.2 * sr)); if (len <= 0) return;
        const [gL, gR] = panG(pan), atk = max(1, Math.round(.0014 * sr));
        const H = [[1, 1, T], [2.002, .38, T * .62], [3.01, .16 * sang, T * .36], [4.72, .08 * sang, T * .2]].filter(([k]) => f * k < sr * .43);
        const st = H.map(([k, w, td]) => ({ w, cq: cos(TAU * f * k / sr), sq: sin(TAU * f * k / sr), r: exp(-1 / (td * sr)), s: 0, c: 1 }));
        for (let i = 0; i < len; i++) {
          let v = 0; for (let j = 0; j < st.length; j++) { const h = st[j], s1 = h.s * h.cq + h.c * h.sq; h.c = h.c * h.cq - h.s * h.sq; h.s = s1; v += h.w * s1; h.w *= h.r; }
          const env = i < atk ? i / atk : 1; v *= a * env;
          L[s0 + i] += v * gL; R[s0 + i] += v * gR;
        }
      };
      // chuỗi chuông leng keng ríu rít luân phiên hai tai
      const chuoi = (t, fs, dt, a, T, spread = .65) => fs.forEach((f, idx) => keng(t + idx * dt, f, a * (1 - idx * .05), T, (idx % 2 ? 1 : -1) * spread, 1.1));
      // nhát chém sắc / gió cắt kiểu anime quét qua hai tai
      const chem = (t, f0, f1, a, d, p0 = -.58, p1 = .58) => {
        const s0 = max(i0, Math.round(t * sr)), len = min(N - s0, Math.round(d * sr)); if (len <= 0) return;
        let b1 = 0, b2 = 0, ph = 0, f = f0, g = 0, h = 1, env = 0, gL = 0, gR = 0; const k = .45; // hệ số tính lại mỗi 8 mẫu, tai không phân biệt được mà nhẹ máy
        for (let i = 0; i < len; i++) {
          if (!(i & 7)) { const u = i / len; f = min(sr * .42, f0 * pow(f1 / f0, u)); g = Math.tan(Math.PI * f / sr); h = 1 / (1 + g * (g + k)); env = sin(Math.PI * pow(u, .65)) * exp(-u * 1.4); [gL, gR] = panG(p0 + (p1 - p0) * u); }
          const x = rnd() * 2 - 1, v3 = x - b2, v1 = h * (b1 + g * v3), v2 = b2 + g * v1; b1 = 2 * v1 - b1; b2 = 2 * v2 - b2;
          ph += TAU * f / sr;
          const sig = (v1 * k * 1.4 + sin(ph) * .18) * a * env;
          L[s0 + i] += sig * gL; R[s0 + i] += sig * gR;
        }
      };
      // lực rầm rừ đầm sâu (có hoà âm bậc 2 nghe rõ trên loa điện thoại, kèm rền hai tai cho đòn nặng/chiêu cuối)
      const ram = (t, f0, f1, a, d, roll = 0) => {
        const s0 = max(i0, Math.round(t * sr)), len = min(N - s0, Math.round(d * sr)); if (len <= 0) return;
        const atk = max(1, Math.round(.002 * sr)), aR = exp(-TAU * 210 / sr), aH = exp(-TAU * 62 / sr);
        let ph = 0, lL = 0, lR = 0, hL = 0, hR = 0, e65 = 1, e31 = 1, e22 = 1; const r65 = exp(-6.5 / len), r31 = exp(-3.1 / len), r22 = exp(-2.2 / len);
        for (let i = 0; i < len; i++) {
          const u = i / len; ph += TAU * (f1 + (f0 - f1) * e65) / sr; const s1 = sin(ph), c1 = cos(ph), s2 = 2 * s1 * c1, s3 = s1 * (3 - 4 * s1 * s1);
          const env = (i < atk ? i / atk : 1) * e31, body = (s1 * .85 + s2 * .42 + s3 * .14) * a * env;
          let rL = 0, rR = 0;
          if (roll > 0) {
            const trem = (.65 + .35 * sin(TAU * 13 * i / sr)) * roll * a * e22 * (u < .25 ? sin(Math.PI * u * 4) : 0);
            lL = lL * aR + (rnd() * 2 - 1) * (1 - aR); hL = hL * aH + lL * (1 - aH); rL = (lL - hL) * 2.8 * trem;
            lR = lR * aR + (rnd() * 2 - 1) * (1 - aR); hR = hR * aH + lR * (1 - aH); rR = (lR - hR) * 2.8 * trem;
          }
          L[s0 + i] += body + rL; R[s0 + i] += body + rR; e65 *= r65; e31 *= r31; e22 *= r22;
        }
      };
      // tia điện xẹt sắc giòn hai tai
      const xet = (t, count, a, d) => {
        for (let k = 0; k < count; k++) {
          const s0 = max(i0, Math.round((t + d * k / count + rnd() * .018) * sr)), len = min(N - s0, Math.round((.014 + rnd() * .014) * sr)); if (len <= 0) continue;
          const f = 2200 + rnd() * 4800, [gL, gR] = panG((k % 2 ? 1 : -1) * (.4 + rnd() * .45)); let ph = 0;
          for (let i = 0; i < len; i++) {
            const u = i / len; ph += TAU * (f * (1 + .35 * sin(u * 28))) / sr;
            const v = ((ph % TAU) < Math.PI ? 1 : -1) * .5 + (rnd() - .5) * .9, env = (1 - u) * min(1, u * 14);
            const sig = v * a * env * .55; L[s0 + i] += sig * gL; R[s0 + i] += sig * gR;
          }
        }
      };
      // giọt nước / ánh sáng ríu rít nhảy lách tách hai tai
      const giot = (t, count, a, d) => {
        for (let k = 0; k < count; k++) {
          const s0 = max(i0, Math.round((t + d * (k + rnd() * .5) / count) * sr)), len = min(N - s0, Math.round((.036 + rnd() * .022) * sr)); if (len <= 0) continue;
          const f0 = 950 + rnd() * 1150, [gL, gR] = panG((k % 2 ? 1 : -1) * (.35 + rnd() * .45)); let ph = 0;
          for (let i = 0; i < len; i++) {
            const u = i / len, f = min(sr * .42, f0 * pow(2.35, u)); ph += TAU * f / sr;
            const sig = sin(ph) * sin(Math.PI * u) * a * (1 - k * .04);
            L[s0 + i] += sig * gL; R[s0 + i] += sig * gR;
          }
        }
      };
      // mảnh vỡ pha lê / tia lửa lách tách sắc hai tai
      const vo = (t, count, a, d, fMin = 2600, fSpan = 5600) => {
        for (let k = 0; k < count; k++) keng(t + d * (k + rnd() * .7) / count, fMin + rnd() * fSpan, a * (.55 + rnd() * .55), .045 + rnd() * .09, (k % 2 ? 1 : -1) * (.35 + rnd() * .5), 1.2);
      };

      const t0 = b.dau + b.moc;
      // 3) phủ dấu ấn riêng cho từng nhóm tiếng để phân biệt rạch ròi ngay cả giữa trận ồn mà không chói gắt
      if (ten === 'chi') { chem(t0, 5200, 1450, .34, .11, -.65, .65); keng(t0 + .004, 2093, .19, .26, -.45, 1.15); keng(t0 + .018, 2794, .18, .3, .45, 1.15); keng(t0 + .034, 4186, .1, .2, 0, 1); }
      else if (ten === 'khac') { keng(t0, 1397, .19, .22, -.48, 1.15); keng(t0 + .052, 2093, .21, .28, .48, 1.2); keng(t0 + .095, 2794, .11, .2, 0, 1); }
      else if (ten === 'vokhien') { ram(t0, 185, 62, .28, .24, .48); vo(t0 + .005, 14, .14, .32, 2400, 5200); }
      else if (ten === 'do') { keng(t0, 1047, .19, .18, -.25, 1.1); keng(t0 + .008, 1568, .15, .15, .25, 1.1); }
      else if (ten === 'ne') { chem(t0, 1600, 5400, .32, .16, -.65, .65); }
      else if (/^vut/.test(ten)) { chem(max(b.dau, t0 - .09), 1300, 4400, ten === 'vut_to' ? .32 : .24, ten === 'vut_to' ? .2 : .14, -.6, .6); }
      else if (/^(trung_lua|cuoi_lua)/.test(ten)) { ram(t0, isUlt ? 185 : 165, 54, isUlt ? .36 : isTo ? .29 : .2, isUlt ? .75 : isTo ? .42 : .22, isUlt ? .88 : isTo ? .6 : .25); vo(t0 + .01, isUlt ? 14 : isTo ? 9 : 6, .11, isUlt ? .55 : .28, 3200, 4600); if (isUlt) chem(t0, 1200, 3600, .25, .24, -.7, .7); }
      else if (/^(trung_nuoc|cuoi_nuoc)/.test(ten)) { giot(t0 + .008, isUlt ? 13 : isTo ? 9 : 6, isUlt ? .22 : .18, isUlt ? .52 : .28); chem(t0, 1700, 4000, isUlt ? .24 : .17, isUlt ? .28 : .14, -.55, .55); if (isUlt || isTo) ram(t0, 155, 62, isUlt ? .3 : .2, isUlt ? .55 : .28, isUlt ? .5 : .28); }
      else if (/^(trung_dien|cuoi_dien)/.test(ten)) { xet(t0, isUlt ? 15 : isTo ? 10 : 7, isUlt ? .27 : .22, isUlt ? .48 : .22); keng(t0, 3136, isUlt ? .15 : .11, .13, .35, 1.1); ram(t0 + .01, 160, 48, isUlt ? .36 : isTo ? .27 : .16, isUlt ? .95 : isTo ? .48 : .18, isUlt ? .92 : isTo ? .65 : .2); }
      else if (/^(trung_dat|cuoi_dat)/.test(ten)) { ram(t0, 150, 44, isUlt ? .4 : isTo ? .32 : .24, isUlt ? .85 : isTo ? .48 : .24, isUlt ? .95 : isTo ? .68 : .32); vo(t0 + .006, isUlt ? 9 : 6, .1, .24, 1800, 3200); }
      else if (/^(trung_gio|cuoi_gio)/.test(ten)) { chem(t0, 1500, 5200, isUlt ? .35 : .28, isUlt ? .26 : .16, -.72, .72); if (isUlt || isTo) chem(t0 + .075, 4600, 1650, .3, .22, .72, -.72); keng(t0 + .02, 2349, .09, .18, .4, 1); }
      else if (/^(trung_co|cuoi_co)/.test(ten)) { chem(t0, 2200, 4400, .23, .12, -.55, .55); keng(t0, 1568, .12, .11, -.3, .95); chuoi(t0 + .02, isUlt ? [1319, 1760, 2093, 2637] : isTo ? [1568, 2093, 2637] : [1760, 2349], .044, isUlt ? .12 : .09, .22, .55); if (isUlt) ram(t0, 155, 58, .28, .42, .45); }
      else if (/^(trung_x|dam)/.test(ten)) { chem(t0, 2900, 1000, isTo ? .24 : .17, .08, -.4, .4); ram(t0, 195, 70, isTo ? .28 : .18, isTo ? .26 : .14, isTo ? .36 : 0); }
      else if (ten === 'chieucuoi') { ram(t0, 165, 52, .34, .58, .68); chuoi(t0 + .012, [880, 1319, 1760, 2637], .042, .12, .38, .68); }
      else if (ten === 'hoi' || ten === 'hoi_to') { chuoi(t0, ten === 'hoi_to' ? [880, 1175, 1319, 1760, 2093, 2637] : [880, 1175, 1568, 1976], .068, .14, .4, .68); giot(t0 + .04, ten === 'hoi_to' ? 8 : 4, .12, .42); }
      else if (ten === 'khien' || ten === 'khien_to') { chuoi(t0, ten === 'khien_to' ? [784, 1175, 1568, 2093, 2637] : [784, 1175, 1568], .045, .14, .38, .65); }
      else if (/^(tot|tot_to|nhanh|dayno|day)$/.test(ten)) { chuoi(t0, ten === 'day' || ten === 'tot_to' ? [880, 1175, 1568, 2093, 2637] : [1047, 1319, 1760, 2349], .055, .13, .34, .65); }
      else if (ten === 'sach') { giot(t0, 6, .15, .25); keng(t0 + .06, 1760, .13, .28, .35, 1.1); }
      else if (ten === 'qua' || ten === 'bau') { chuoi(t0, ten === 'bau' ? [784, 1047, 1319, 1760, 2093, 2637] : [1175, 1568, 2093], .065, .14, .42, .68); if (ten === 'bau') ram(t0, 140, 56, .24, .48, .42); }
      else if (ten === 'guc') { ram(t0, 155, 44, .34, .45, .6); keng(t0 + .01, 523, .13, .32, 0, .85); }
      else if (ten === 'vong') { ram(t0, 145, 58, .24, .42, .38); keng(t0, 659, .14, .5, -.3, 1); keng(t0 + .015, 988, .12, .44, .3, 1); }
      else if (ten === 'luot') { chuoi(t0, [1319, 1760], .06, .12, .2, .4); }
      else if (ten === 'net') { chuoi(t0, [2093, 2794], .04, .11, .16, .45); }
      else if (ten === 'dot') { vo(t0, 7, .1, .28, 3200, 4400); }
      else if (ten === 'te') { xet(t0, 8, .2, .24); }
      else if (ten === 'uot') { giot(t0, 6, .16, .24); }
      else if (ten === 'nutgiap') { vo(t0, 8, .12, .2, 2200, 4400); }
      else if (ten === 'xu') { chuoi(t0, [2093, 2637, 3322, 4186], .042, .13, .24, .65); }
      else if (ten === 'ren') { keng(t0, 1760, .18, .34, -.3, 1.2); keng(t0 + .01, 2637, .14, .28, .3, 1.15); vo(t0 + .04, 6, .08, .22, 3400, 4000); }
      else if (/^(thuong|duyen|ghep|len|tim|thay|up)$/.test(ten)) { chuoi(t0, /^(thuong|duyen|ghep|len)$/.test(ten) ? [880, 1175, 1319, 1760, 2093, 2637] : [1047, 1319, 1760, 2349], .062, .14, .4, .68); }
      else if (ten === 'xonghoa') { ram(t0, 155, 50, .35, .68, .68); chuoi(t0 + .02, [784, 1047, 1319, 1568, 2093, 2637, 3136], .072, .15, .5, .72); vo(t0 + .12, 10, .09, .48, 3000, 4600); }
      else if (ten === 'dongy') { chuoi(t0, [1175, 1760], .055, .13, .22, .38); }
      else if (ten === 'chon' || ten === 'deo' || ten === 'doi') { keng(t0, ten === 'chon' ? 1568 : 1760, .1, .12, .2, 1); }
      else if (isUiNhe) { keng(t0, ten === 'lui' || ten === 'dong' || ten === 'gap' ? 1319 : 1976, .065, .05, 0, .85); }
      else if (/^tu_/.test(ten)) { chem(b.dau, 900, 3600, .16, max(.18, b.moc), -.45, .45); }
      else if (ten === 'ky_chieng' || ten === 'ky_chuong') { keng(t0, ten === 'ky_chieng' ? 587 : 1175, .17, .52, -.35, 1.1); keng(t0 + .02, ten === 'ky_chieng' ? 880 : 1760, .14, .46, .35, 1.1); }
      else if (ten === 'ky_sam' || ten === 'ky_trong' || ten === 'ky_da' || ten === 'ky_lo' || ten === 'ky_gam') { ram(t0, ten === 'ky_gam' ? 140 : 155, 44, .32, .56, .66); }
      else if (ten === 'ky_huc' || ten === 'ky_heo') { ram(t0, 175, 56, .28, .3, .34); }
      else if (ten === 'ky_vung' || ten === 'ky_duc') { keng(t0, ten === 'ky_duc' ? 2349 : 988, .15, .32, -.32, 1.15); keng(t0 + .014, ten === 'ky_duc' ? 3520 : 1480, .11, .24, .32, 1.1); ram(t0, 165, 62, .18, .2, .16); }
      else if (ten === 'ky_ran' || ten === 'ky_bang' || ten === 'ky_xu') { vo(t0, 10, .13, .32, 2400, 5000); if (ten === 'ky_ran') ram(t0, 170, 58, .2, .22, .24); }
      else if (ten === 'ky_kep' || ten === 'ky_cat' || ten === 'ky_mo') { chem(t0, 3800, 1400, .24, .1, -.52, .52); keng(t0 + .004, ten === 'ky_cat' ? 2794 : 1976, .11, .14, .35, 1.15); ram(t0, 190, 72, .18, .14, 0); }
      else if (ten === 'ky_song' || ten === 'ky_soi' || ten === 'ky_bun' || ten === 'ky_nhay' || ten === 'ky_cheo' || ten === 'ky_tet') { giot(t0, ten === 'ky_bun' || ten === 'ky_tet' ? 7 : 9, .17, .36); if (ten === 'ky_cheo' || ten === 'ky_nhay' || ten === 'ky_bun') ram(t0, 165, 58, .2, .22, .22); }
      else if (ten === 'ky_but') { ram(t0, 220, 68, .26, .22, .18); giot(t0 + .02, 5, .14, .22); }
      else if (ten === 'ky_loc' || ten === 'ky_canh' || ten === 'ky_vai' || ten === 'ky_butve' || ten === 'ky_khoi' || ten === 'ky_re') { chem(t0, 1500, 4400, .24, .22, -.62, .62); }
      else if (ten === 'ky_luoi' || ten === 'ky_truot') { chem(max(b.dau, t0 - .08), 1400, 4600, .25, .16, -.6, .6); ram(t0, 190, 68, .22, .18, .16); }
      else if (ten === 'ky_nap' || ten === 'ky_ve') { xet(t0, ten === 'ky_nap' ? 10 : 6, ten === 'ky_nap' ? .22 : .12, .36); }
      else if (ten === 'ky_sao' || ten === 'ky_mam' || ten === 'ky_xoi' || ten === 'ky_diem') { chuoi(t0 + .03, ten === 'ky_sao' ? [1175, 1760, 2349] : [1047, 1568, 2093], .06, .1, .34, .6); }
      else if (ten === 'ky_loa' || ten === 'ky_rao') { keng(t0 + .02, 1319, .1, .28, -.3, 1.05); keng(t0 + .12, 1760, .09, .3, .3, 1.05); }
      else if (ten === 'ky_ngua') { ram(t0, 180, 74, .18, .18, .12); }

      // 4) chặn đỉnh mềm và khép đuôi mượt để không bao giờ vỡ hay nổ tách
      const fade = min(N - i0, Math.round(.012 * sr));
      for (let c = 0; c < 2; c++) {
        const y = c ? R : L;
        for (let i = i0; i < N; i++) { const x = y[i], ax = abs(x); if (ax > .78) y[i] = (x < 0 ? -1 : 1) * (.78 + .14 * tanh((ax - .78) / .14)); }
        for (let i = 0; i < fade; i++) y[N - 1 - i] *= i / fade;
      }
      const out = m.createBuffer(2, N, sr); out.getChannelData(0).set(L); out.getChannelData(1).set(R); out.dau = b.dau; out.moc = b.moc; return out;
    } catch (_) { return b; }
  },
};
