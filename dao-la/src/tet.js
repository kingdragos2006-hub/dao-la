// ===== Phiên bản Happy New Year 2027: chuyển cảnh mượt, sảnh động, pháo hoa, đèn trời và Hội Xuân 2027 =====
const tetOn = () => !(S && S.opt && S.opt.tet === 0); // công tắc Không khí Tết trong Cài đặt

// 16 câu đối & lời chúc đầu năm gắn với linh thú Đảo Lá
const CAU_DOI_TET = [
  { id: 'cualo', v1: 'Bếp lửa Cua Nung hồng ấm Tết', v2: 'Nhà nhà no đủ rộn niềm vui', chuc: 'Năm mới 2027 ấm áp, chuyện gì cũng hanh thông rực rỡ!' },
  { id: 'mang', v1: 'Măng non đón nắng vươn chồi biếc', v2: 'Đảo Lá sang xuân rộn tiếng cười', chuc: 'Chúc bạn năm mới lớn nhanh như thổi, gặp đâu thắng đó!' },
  { id: 'dieu', v1: 'Cánh Diều sáo vi vu trời xuân mới', v2: 'Gió lành nâng bước mọi đường xa', chuc: 'Chúc một năm bay cao bay xa, vạn sự thuận buồm xuôi gió!' },
  { id: 'muc', v1: 'Bút mực đầu năm khai nét đỏ', v2: 'Trăm điều như ý vẹn công danh', chuc: 'Khai bút 2027 sắc sảo, học hành và công việc đều nở hoa!' },
  { id: 'trau', v1: 'Trâu Đầm thong thả cày xuân sớm', v2: 'Lúa trổ bông vàng chật khắp sân', chuc: 'Vững vàng bền sức cả năm, gặt hái thật nhiều thành quả!' },
  { id: 'den', v1: 'Đèn Kéo xoay tròn ngàn bóng đẹp', v2: 'Giao thừa pháo nổ sáng lung linh', chuc: 'Đêm xuân rực rỡ ánh đèn, mỗi ngày mới là một niềm vui!' },
  { id: 'coc', v1: 'Cóc Sấm kêu vang gọi mưa thuận', v2: 'Cỏ cây tươi tốt phúc đầy nhà', chuc: 'Năm mới mưa thuận gió hòa, lộc lành gõ cửa liên miên!' },
  { id: 'rua', v1: 'Rùa Nấm an nhiên bên suối biếc', v2: 'Bình an mạnh khỏe suốt bốn mùa', chuc: 'Chúc bạn và gia đình luôn khỏe mạnh, bình an, thong dong!' },
  { id: 'chung', v1: 'Bánh Chưng xanh thắm hương nếp mới', v2: 'Tết sum vầy trọn vẹn nghĩa tình', chuc: 'Tết đủ đầy hương vị quê nhà, sum họp thật ấm cúng!' },
  { id: 'chuoi', v1: 'Chuối Tiêu trĩu quả vàng sân nắng', v2: 'Tài lộc đầy tay chẳng thiếu chi', chuc: 'Năm 2027 rủng rỉnh xu vàng, may mắn gõ cửa từng ngày!' },
  { id: 'thung', v1: 'Thuyền Mắt rẽ sóng vươn biển rộng', v2: 'Đầu năm xuất hành gặp quý nhân', chuc: 'Mọi chuyến đi năm mới đều bình an, gặp nhiều bạn tốt!' },
  { id: 'nghe', v1: 'Nghê Đá uy nghi canh cửa phúc', v2: 'Đẩy lùi muộn phiền đón hanh thông', chuc: 'Vững chãi trước mọi thử thách, an yên suốt 365 ngày!' },
  { id: 'roinuoc', v1: 'Rối Nước múa xuân rộn mặt ao', v2: 'Cả đảo tưng bừng mở tiệc hoa', chuc: 'Khí thế tưng bừng từ mùng Một, việc lớn việc nhỏ đều xong!' },
  { id: 'heo', v1: 'Heo Đất tròn đầy lộc đầu năm', v2: 'Gom trọn niềm vui khắp bốn phương', chuc: 'Tiền bạc rủng rỉnh, tích tiểu thành đại suốt năm 2027!' },
  { id: 'rom', v1: 'Rơm Vàng ủ ấm mùi đồng nội', v2: 'Xuân về hoa mai nở rợp trời', chuc: 'Giữ mãi nét vui hồn hậu, mỗi ngày đều nhẹ nhàng an vui!' },
  { id: 'phich', v1: 'Phích Hoa giữ ấm trà xuân sớm', v2: 'Bước sang năm mới vạn điều hên', chuc: 'Ấm áp tình thân, bứt phá ngoạn mục trong năm 2027!' },
];

const PHAO_TEN = ['Ngẫu nhiên', 'Hoa Cúc', 'Liễu Vàng', 'Hoa Đào', 'Nhị Tầng', 'Sao Thổ', 'Cọ Nổ Chùm', 'Xoắn Ngân Hà', 'Trái Tim Xuân'];
const PHAO_BANG = [
  ['#ffef94', '#ffaa1d', '#fff9dc', '#ff4726'],
  ['#fff8d6', '#ffd84a', '#ff9f1c', '#ffffff'],
  ['#ff6ba8', '#ff2e55', '#ffd1e8', '#ffe45e'],
  ['#ff4d6d', '#ffd93d', '#38e58d', '#3cc8ff', '#c76dff'],
  ['#ffe45e', '#00f0ff', '#fff7d4', '#ff5470'],
  ['#ffbc2c', '#ff6420', '#fff7c4', '#ff3b5c'],
  ['#b76eff', '#42e8ff', '#ffffff', '#ff85d8'],
  ['#ff3864', '#ff94b8', '#ffe66d', '#4ef2d2'],
];

// Tiếng pháo hoa tổng hợp sạch qua Web Audio (đi qua kênh Am.tieng nên tự theo thanh âm lượng, không gọi tên sfx ngoài bảng)
function tiengPhao(kieu = 0, to = 1) {
  if (typeof Am === 'undefined' || !Am.ac || Am.ac.state !== 'running' || !Am.mucTieng()) return;
  try {
    const c = Am.ac, t = Am.gio(), vol = 0.24 * to;
    // Tiếng nổ trầm ấm
    const osc = c.createOscillator(), og = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115 + (kieu % 3) * 18, t);
    osc.frequency.exponentialRampToValueAtTime(36, t + 0.22);
    og.gain.setValueAtTime(0.001, t);
    og.gain.linearRampToValueAtTime(vol * 0.85, t + 0.012);
    og.gain.exponentialRampToValueAtTime(0.0008, t + 0.26);
    osc.connect(og); og.connect(Am.tieng);
    osc.start(t); osc.stop(t + 0.28);

    // Tạo nhiễu nổ & tiếng lách tách sao rơi
    const sr = c.sampleRate || 44100, len = Math.floor(sr * 0.42);
    if (!tiengPhao._buf || tiengPhao._buf.sampleRate !== sr) {
      const b = c.createBuffer(1, len, sr), d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sr * 0.14));
      tiengPhao._buf = b;
    }
    const ns = c.createBufferSource(), flt = c.createBiquadFilter(), ng = c.createGain();
    ns.buffer = tiengPhao._buf;
    flt.type = 'bandpass'; flt.frequency.setValueAtTime(950 + (kieu % 4) * 320, t); flt.Q.value = 0.8;
    ng.gain.setValueAtTime(0.001, t);
    ng.gain.linearRampToValueAtTime(vol * 0.72, t + 0.008);
    ng.gain.exponentialRampToValueAtTime(0.0008, t + 0.36);
    ns.connect(flt); flt.connect(ng); ng.connect(Am.tieng);
    ns.start(t); ns.stop(t + 0.4);

    // 4-6 tia lách tách nhẹ sau vụ nổ
    const nCr = kieu === 1 ? 6 : 4;
    for (let i = 0; i < nCr; i++) {
      const dt0 = 0.09 + i * 0.048 + Math.random() * 0.04;
      const cs = c.createBufferSource(), hp = c.createBiquadFilter(), cg = c.createGain();
      cs.buffer = tiengPhao._buf;
      hp.type = 'highpass'; hp.frequency.value = 2600 + Math.random() * 1800;
      cg.gain.setValueAtTime(0.0005, t + dt0);
      cg.gain.linearRampToValueAtTime(vol * 0.24, t + dt0 + 0.004);
      cg.gain.exponentialRampToValueAtTime(0.0005, t + dt0 + 0.045);
      cs.connect(hp); hp.connect(cg); cg.connect(Am.tieng);
      cs.start(t + dt0); cs.stop(t + dt0 + 0.055);
    }
  } catch (_) {}
}

// Hệ thống Pháo Hoa & Đèn Trời dùng lại được cho Sảnh, Bản đồ đêm và Chiến thắng
class PhaoSan {
  constructor(maxH = 420) {
    this.ten = []; // pháo đang bay lên
    this.hat = []; // tia pháo đang nở
    this.vong = []; // quầng sáng / vòng nổ
    this.den = []; // đèn trời bay lên
    this.maxH = maxH;
    this.daBan = 0;
  }
  reset() { this.ten = []; this.hat = []; this.vong = []; this.den = []; }
  ban(tx, ty, opts = {}) {
    const nK = PHAO_BANG.length;
    const kieu = opts.kieu != null && opts.kieu >= 0 ? opts.kieu % nK : (Math.random() * nK | 0);
    const cols = PHAO_BANG[kieu];
    const startY = opts.startY != null ? opts.startY : H + 12;
    const startX = opts.startX != null ? opts.startX : tx + (Math.random() - 0.5) * 70;
    const sc = (opts.sc || 1) * 1.24;
    this.daBan++;
    if (opts.ngay || calm()) {
      this.no(tx, ty, kieu, sc, opts.im);
      return;
    }
    const dist = Math.hypot(tx - startX, ty - startY);
    const dur = clamp(dist * 1.15, 240, 520);
    this.ten.push({ x0: startX, y0: startY, tx, ty, x: startX, y: startY, t: 0, d: dur, kieu, c: cols[0], sc, im: !!opts.im, tr: [] });
    nudge(1400);
  }
  no(x, y, kieu, sc = 1.2, im = false) {
    const kk = kieu % PHAO_BANG.length;
    const cols = PHAO_BANG[kk];
    if (!im) tiengPhao(kk, clamp(sc * 0.85, 0.45, 1));
    this.vong.push({ x, y, t: 0, d: 420, r: 82 * sc, c: cols[0], k: 'glow' });
    this.vong.push({ x, y, t: 0, d: 560, r: 92 * sc, c: cols[1] || '#ffe78a', k: 'ring', lw: 3.6 * sc });
    const mul = calm() ? 0.35 : 1;
    const push = h => { if (this.hat.length < this.maxH) this.hat.push(h); };
    if (kk === 0) {
      // Hoa Cúc Đại Đóa: hai lớp tia dài rực rỡ
      const n = Math.max(14, Math.round(38 * mul));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
        const sp = (118 + Math.random() * 72) * sc;
        push({ x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 82 * sc, drag: 0.966, t: 0, d: 920 + Math.random() * 380, s: (3.2 + Math.random() * 1.5) * sc, c: cols[i % cols.length], tail: 1.55, star: i % 4 === 0, tw: 1 });
      }
    } else if (kk === 1) {
      // Liễu Vàng Rủ: chùm tơ vàng óng rũ dài mềm mại lấp lánh
      const n = Math.max(14, Math.round(34 * mul));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.1;
        const sp = (88 + Math.random() * 70) * sc;
        push({ x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 24 * sc, g: 138 * sc, drag: 0.958, t: 0, d: 1380 + Math.random() * 440, s: (2.8 + Math.random() * 1.4) * sc, c: cols[i % cols.length], tail: 2.35, tw: 1 });
      }
    } else if (kk === 2) {
      // Hoa Đào / Hoa Mai 5 Cánh + nhụy vàng rực
      const n = Math.max(16, Math.round(40 * mul));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const petal = 0.58 + 0.50 * Math.cos(a * 5 - Math.PI / 2);
        const sp = 142 * petal * sc;
        push({ x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 60 * sc, drag: 0.964, t: 0, d: 980 + Math.random() * 260, s: 3.6 * sc, c: cols[i % 3], tail: 1.4, star: i % 5 === 0, tw: 1 });
      }
      for (let i = 0; i < Math.max(6, Math.round(12 * mul)); i++) {
        const a = (i / 12) * Math.PI * 2;
        push({ x, y, px: x, py: y, vx: Math.cos(a) * 48 * sc, vy: Math.sin(a) * 48 * sc, g: 38 * sc, drag: 0.95, t: 0, d: 760, s: 3.0 * sc, c: '#ffe866', star: 1, tw: 1 });
      }
    } else if (kk === 3) {
      // Nhị Tầng Ngũ Sắc: 2 vòng đồng tâm sắc màu rực rỡ
      const n1 = Math.max(12, Math.round(28 * mul)), n2 = Math.max(8, Math.round(16 * mul));
      for (let i = 0; i < n1; i++) {
        const a = (i / n1) * Math.PI * 2;
        const sp = (138 + Math.random() * 28) * sc;
        push({ x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 72 * sc, drag: 0.966, t: 0, d: 1020 + Math.random() * 280, s: 3.6 * sc, c: cols[i % cols.length], star: 1, tail: 1.5, tw: 1 });
      }
      for (let i = 0; i < n2; i++) {
        const a = (i / n2) * Math.PI * 2 + 0.2;
        const sp = 68 * sc;
        push({ x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 50 * sc, drag: 0.96, t: 0, d: 820, s: 3.0 * sc, c: '#fff8d4', star: 1, tw: 1 });
      }
    } else if (kk === 4) {
      // Vòng Sao Thổ: vành đai nghiêng sắc nét + nhân cầu sáng rực
      const nR = Math.max(12, Math.round(28 * mul)), nC = Math.max(8, Math.round(14 * mul));
      const tilt = (Math.random() - 0.5) * 0.7;
      for (let i = 0; i < nR; i++) {
        const a = (i / nR) * Math.PI * 2;
        const rx0 = Math.cos(a) * 145 * sc, ry0 = Math.sin(a) * 44 * sc;
        const vx = rx0 * Math.cos(tilt) - ry0 * Math.sin(tilt), vy = rx0 * Math.sin(tilt) + ry0 * Math.cos(tilt);
        push({ x, y, px: x, py: y, vx, vy, g: 44 * sc, drag: 0.968, t: 0, d: 1050, s: 3.4 * sc, c: cols[1], star: i % 3 === 0, tail: 1.5, tw: 1 });
      }
      for (let i = 0; i < nC; i++) {
        const a = (i / nC) * Math.PI * 2;
        push({ x, y, px: x, py: y, vx: Math.cos(a) * 62 * sc, vy: Math.sin(a) * 62 * sc, g: 48 * sc, drag: 0.96, t: 0, d: 860, s: 3.3 * sc, c: cols[0], star: 1, tw: 1 });
      }
    } else if (kk === 5) {
      // Cọ Vàng Nổ Chùm: 10 nhánh dày vươn mạnh + tia lách tách nở phụ
      const nF = Math.max(6, Math.round(10 * mul));
      for (let i = 0; i < nF; i++) {
        const a = (i / nF) * Math.PI * 2 + (Math.random() - 0.5) * 0.16;
        for (let m = 0; m < 3; m++) {
          const sp = (85 + m * 36) * sc;
          push({ x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 12 * sc, g: 112 * sc, drag: 0.962, t: 0, d: 980 + m * 140, s: (4.2 - m * 0.6) * sc, c: cols[m % cols.length], tail: 2.1, star: m === 2, tw: 1 });
        }
      }
    } else if (kk === 6) {
      // Xoắn Ốc Ngân Hà: hai cánh xoắn ánh tím - xanh lam sáng lấp lánh
      const n = Math.max(14, Math.round(36 * mul));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 4;
        const sp = (42 + (i / n) * 112) * sc;
        push({ x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 54 * sc, drag: 0.968, t: 0, d: 1020 + Math.random() * 240, s: 3.4 * sc, c: cols[i % cols.length], star: i % 2 === 0, tail: 1.6, tw: 1 });
      }
    } else {
      // Trái Tim Xuân: dáng trái tim đỏ hồng rực rỡ + sao ngũ sắc
      const n = Math.max(14, Math.round(34 * mul));
      for (let i = 0; i < n; i++) {
        const t0 = (i / n) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t0), 3);
        const hy = -(13 * Math.cos(t0) - 5 * Math.cos(2 * t0) - 2 * Math.cos(3 * t0) - Math.cos(4 * t0));
        push({ x, y, px: x, py: y, vx: hx * 7.8 * sc, vy: hy * 7.8 * sc, g: 48 * sc, drag: 0.966, t: 0, d: 1060 + Math.random() * 220, s: 3.6 * sc, c: cols[i % 2], star: i % 3 === 0, tail: 1.45, tw: 1 });
      }
    }
    nudge(1400);
  }
  themDen(x, y, s = 1, vy = 16) {
    if (this.den.length >= 16) return;
    this.den.push({ x, y, s, vy: vy * (0.8 + Math.random() * 0.45), ph: Math.random() * 6.28, sw: 8 + Math.random() * 12, a: 0.65 + Math.random() * 0.35 });
  }
  stepDraw(dt, g, box = null) {
    const s = Math.min(dt, 50) / 1000, tt = now * 0.001;
    // 1. Đèn trời bay nhẹ
    this.den = this.den.filter(d => {
      d.y -= d.vy * s;
      const x = d.x + Math.sin(tt * 0.9 + d.ph) * d.sw;
      const minY = box ? box.y - 26 : -26;
      if (d.y < minY) return false;
      veDenTroi(g, x, d.y, d.s, d.a, tt + d.ph);
      return true;
    });
    // 2. Tên pháo đang bay lên
    this.ten = this.ten.filter(r => {
      r.t += dt;
      const k = clamp(r.t / r.d, 0, 1), e = EASE.out(k);
      const nx = r.x0 + (r.tx - r.x0) * e + Math.sin(k * Math.PI) * (r.tx > r.x0 ? -12 : 12);
      const ny = r.y0 + (r.ty - r.y0) * e;
      r.tr.push([r.x, r.y]); if (r.tr.length > 7) r.tr.shift();
      r.x = nx; r.y = ny;
      g.save();
      for (let i = 0; i < r.tr.length; i++) {
        const a = (i + 1) / (r.tr.length + 1);
        g.globalAlpha = a * 0.72;
        g.fillStyle = i === r.tr.length - 1 ? '#fff7d4' : '#ffb84d';
        g.beginPath(); g.arc(r.tr[i][0], r.tr[i][1], (1.2 + a * 2.2) * r.sc, 0, 7); g.fill();
      }
      g.globalAlpha = 1;
      g.fillStyle = '#fffef0'; g.beginPath(); g.arc(r.x, r.y, 3 * r.sc, 0, 7); g.fill();
      g.restore();
      if (k >= 1) { this.no(r.tx, r.ty, r.kieu, r.sc, r.im); return false; }
      return true;
    });
    // 3. Quầng sáng nổ
    this.vong = this.vong.filter(v => {
      v.t += dt; const k = v.t / v.d; if (k >= 1) return false;
      g.save();
      if (v.k === 'glow') {
        const r = v.r * (0.35 + 0.65 * EASE.out(k));
        const rg = g.createRadialGradient(v.x, v.y, 1, v.x, v.y, r);
        rg.addColorStop(0, 'rgba(255,250,224,' + (0.62 * (1 - k)).toFixed(3) + ')');
        rg.addColorStop(0.45, 'rgba(255,196,86,' + (0.28 * (1 - k)).toFixed(3) + ')');
        rg.addColorStop(1, 'rgba(255,160,60,0)');
        g.fillStyle = rg; g.beginPath(); g.arc(v.x, v.y, r, 0, 7); g.fill();
      } else {
        g.globalAlpha = (1 - k) * 0.85;
        g.strokeStyle = v.c; g.lineWidth = Math.max(1, (v.lw || 3) * (1 - k * 0.65));
        g.beginPath(); g.arc(v.x, v.y, v.r * EASE.out(k), 0, 7); g.stroke();
      }
      g.restore();
      return true;
    });
    // 4. Hạt pháo hoa có đuôi ánh sáng + lấp lánh
    const dragPow = Math.pow(0.96, dt / 16.6);
    this.hat = this.hat.filter(h => {
      h.t += dt; const k = h.t / h.d; if (k >= 1) return false;
      h.px = h.x; h.py = h.y;
      const dr = h.drag ? Math.pow(h.drag, dt / 16.6) : dragPow;
      h.vx *= dr; h.vy = h.vy * dr + h.g * s;
      h.x += h.vx * s; h.y += h.vy * s;
      let al = k > 0.58 ? (1 - k) / 0.42 : 1;
      if (h.tw && k > 0.45) al *= 0.55 + 0.45 * Math.sin(h.t * 0.04 + h.x);
      g.save();
      g.globalAlpha = clamp(al, 0, 1);
      const tl = h.tail || 1.25;
      g.strokeStyle = h.c; g.lineWidth = Math.max(1.1, h.s * (1 - k * 0.45)); g.lineCap = 'round';
      g.beginPath(); g.moveTo(h.x, h.y); g.lineTo(h.x - (h.x - h.px) * tl * 2.2, h.y - (h.y - h.py) * tl * 2.2); g.stroke();
      if (h.star && al > 0.35) {
        const sr = h.s * 1.45 * (1 - k * 0.3);
        g.fillStyle = '#fffef2';
        g.beginPath();
        g.moveTo(h.x, h.y - sr); g.lineTo(h.x + sr * 0.3, h.y - sr * 0.3); g.lineTo(h.x + sr, h.y);
        g.lineTo(h.x + sr * 0.3, h.y + sr * 0.3); g.lineTo(h.x, h.y + sr);
        g.lineTo(h.x - sr * 0.3, h.y + sr * 0.3); g.lineTo(h.x - sr, h.y); g.lineTo(h.x - sr * 0.3, h.y - sr * 0.3);
        g.closePath(); g.fill();
      } else {
        g.fillStyle = '#fffef2';
        g.beginPath(); g.arc(h.x, h.y, Math.max(0.8, h.s * 0.42 * (1 - k * 0.4)), 0, 7); g.fill();
      }
      g.restore();
      return true;
    });
  }
}

function veDenTroi(g, x, y, s = 1, a = 0.9, ph = 0) {
  const r = 10 * s, fl = calm() ? 1 : 0.88 + 0.12 * Math.sin(ph * 5.2);
  g.save(); g.translate(x, y); g.globalAlpha *= a;
  const rg = g.createRadialGradient(0, 0, r * 0.12, 0, 0, r * 2.3);
  rg.addColorStop(0, 'rgba(255,226,136,' + (0.48 * fl).toFixed(3) + ')');
  rg.addColorStop(0.5, 'rgba(255,156,64,' + (0.18 * fl).toFixed(3) + ')');
  rg.addColorStop(1, 'rgba(255,120,40,0)');
  g.fillStyle = rg; g.beginPath(); g.arc(0, 0, r * 2.3, 0, 7); g.fill();
  // Thân đèn giấy hình thang bo tròn
  g.beginPath();
  g.moveTo(-r * 0.55, -r * 0.78);
  g.quadraticCurveTo(0, -r * 1.04, r * 0.55, -r * 0.78);
  g.quadraticCurveTo(r * 0.78, -r * 0.1, r * 0.44, r * 0.65);
  g.lineTo(-r * 0.44, r * 0.65);
  g.quadraticCurveTo(-r * 0.78, -r * 0.1, -r * 0.55, -r * 0.78);
  g.closePath();
  const lg = g.createLinearGradient(0, -r, 0, r * 0.7);
  lg.addColorStop(0, '#d94826'); lg.addColorStop(0.55, '#ff9f38'); lg.addColorStop(1, '#fff3b8');
  g.fillStyle = lg; g.fill();
  g.lineWidth = Math.max(0.8, 1.1 * s); g.strokeStyle = 'rgba(72,24,16,.55)'; g.stroke();
  // Ngọn lửa nhỏ đáy đèn
  g.fillStyle = '#fffef0'; g.beginPath(); g.arc(0, r * 0.42, r * 0.22 * fl, 0, 7); g.fill();
  g.restore();
}

// ===== 1. Hoa văn triện vàng cho hộp thoại & ánh kim lướt nút & tia chạm =====
function veGocTrien(x, y, w, h, r = 14) {
  const L = Math.min(18, w * 0.12, h * 0.12), pad = 7;
  if (L < 9) return;
  G.save();
  G.strokeStyle = 'rgba(208,146,34,.58)'; G.lineWidth = 2; G.lineCap = 'round'; G.lineJoin = 'round';
  const corners = [
    [x + pad, y + pad, 1, 1],
    [x + w - pad, y + pad, -1, 1],
    [x + pad, y + h - pad, 1, -1],
    [x + w - pad, y + h - pad, -1, -1],
  ];
  for (const [cx, cy, sx, sy] of corners) {
    G.beginPath();
    G.moveTo(cx, cy + sy * L); G.lineTo(cx, cy); G.lineTo(cx + sx * L, cy);
    G.moveTo(cx + sx * 4.5, cy + sy * (L * 0.56)); G.lineTo(cx + sx * 4.5, cy + sy * 4.5); G.lineTo(cx + sx * (L * 0.56), cy + sy * 4.5);
    G.stroke();
  }
  G.restore();
}

function veAnhKimNut(x, y, w, h, r = 13, seed = 0) {
  if (calm() || !tetOn() || w < 64 || h < 28) return;
  const chuKy = 3.6, pha = ((now * 0.001 + seed * 0.37) % chuKy) / chuKy;
  if (pha > 0.28) return;
  const k = EASE.io(pha / 0.28), sx = x - w * 0.35 + (w * 1.7) * k;
  G.save();
  G.beginPath(); G.roundRect(x + 2, y + 2, w - 4, h - 4, Math.max(2, r - 2)); G.clip();
  const gr = G.createLinearGradient(sx - 24, y, sx + 24, y + h);
  gr.addColorStop(0, 'rgba(255,248,210,0)');
  gr.addColorStop(0.5, 'rgba(255,246,196,.34)');
  gr.addColorStop(1, 'rgba(255,248,210,0)');
  G.fillStyle = gr;
  G.beginPath();
  G.moveTo(sx - 12, y - 4); G.lineTo(sx + 20, y - 4); G.lineTo(sx + 2, y + h + 4); G.lineTo(sx - 30, y + h + 4);
  G.closePath(); G.fill();
  G.restore();
}

function tiaCham(x, y) {
  if (calm() || !tetOn()) return;
  const cs = ['#ffe78a', '#ffd04d', '#ff9ab5', '#fff8dc'];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + Math.random() * 0.6, v = 55 + Math.random() * 55;
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 18, g: 140, t: 0, life: 340 + Math.random() * 140, s: 3.2 + Math.random() * 1.6, c: cs[i % cs.length], k: 'dot', r: 0, vr: 0 });
  }
  nudge(420);
}

// Nút lễ hội Lồng Đèn Pháo Hoa 2027 (chấm sáng nếu chưa mở Bao Lì Xì 2027)
function veNutHoiXuan(id, x, y, s, fn) {
  const dn = isP(id) ? 2 : 0, tt = now * 0.001, coQua = typeof S !== 'undefined' && S && (!S.tut || !S.tut.ny27);
  // Quầng sáng vàng nhẹ quanh nút
  if (!calm() && tetOn()) {
    const pulse = 0.55 + 0.45 * Math.sin(tt * 3.4);
    G.save(); G.globalAlpha = 0.32 * pulse;
    rr(x - 3, y - 3 + dn, s + 6, s + 6, s * 0.36, null, GOLD, 2.5);
    G.restore();
  }
  rr(x, y + 3, s, s, s * 0.3, '#6d1614', INK, 2.5);
  rr(x, y + dn, s, s, s * 0.3, '#b8251e', GOLD, 2.4);
  veAnhKimNut(x, y + dn, s, s, s * 0.3, 1.3);
  // Vẽ lồng đèn đỏ nhỏ + tia pháo vàng ở tâm nút
  const cx = x + s / 2, cy = y + dn + s / 2, r = s * 0.27;
  G.save();
  G.strokeStyle = '#ffe57a'; G.lineWidth = 1.6; G.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3 + (calm() ? 0 : tt * 0.4);
    G.beginPath();
    G.moveTo(cx + Math.cos(a) * (r * 1.1), cy + Math.sin(a) * (r * 1.1));
    G.lineTo(cx + Math.cos(a) * (r * 1.48), cy + Math.sin(a) * (r * 1.48));
    G.stroke();
  }
  G.fillStyle = '#e63928'; G.strokeStyle = '#ffe57a'; G.lineWidth = 1.8;
  G.beginPath(); G.ellipse(cx, cy, r * 0.88, r * 0.96, 0, 0, 7); gFillStroke(G);
  G.fillStyle = '#ffe57a';
  G.fillRect(cx - r * 0.45, cy - r * 1.08, r * 0.9, r * 0.26);
  G.fillRect(cx - r * 0.42, cy + r * 0.82, r * 0.84, r * 0.24);
  G.strokeStyle = '#ffe57a'; G.lineWidth = 1.4;
  G.beginPath(); G.moveTo(cx, cy + r * 1.06); G.lineTo(cx, cy + r * 1.42); G.stroke();
  G.restore();
  if (coQua) {
    G.save();
    G.beginPath(); G.arc(x + s - 3, y + 3 + dn, 5.2, 0, 7);
    G.fillStyle = '#ffe752'; G.fill(); G.lineWidth = 1.8; G.strokeStyle = INK; G.stroke();
    G.restore();
  }
  zone(id, x - 5, y - 5, s + 10, s + 10, fn, { ten: 'Hội Xuân 2027', cau: coQua ? 'Bắn pháo hoa, hái câu đối và nhận Bao Lì Xì Khai Xuân 2027!' : 'Sân khấu pháo hoa 2027 và câu đối chúc xuân Đảo Lá', ic: 'sao' });
}
function gFillStroke(g) { g.fill(); g.stroke(); }

// ===== 2. 4 Hiệu ứng chuyển cảnh mượt mà (giữ nguyên T = 230ms để tương thích tuyệt đối với các phép thử) =====
function chonKieuChuyen(next) {
  if (!tetOn()) return 'xuan';
  const n = next && next.name;
  if (n === 'battle') return 'chien';
  if (n === 'da' || n === 'tron' || (n === 'map' && next.dem)) return 'den';
  if (n === 'result' || n === 'evo') return 'phao';
  return 'xuan';
}

function veChuyenCanh(tr, dt) {
  tr.t += dt;
  const T = 230;
  if (!tr.kieu) tr.kieu = chonKieuChuyen(tr.next);
  if (tr.t >= T && !tr.done) {
    tr.done = true;
    const x = tr.next, cu = scr;
    scr = x;
    if (cu.huy) try { cu.huy(); } catch (e) { console.error(e); }
    parts = []; floats = []; shk = dungMs = 0; chopS = null;
    if (typeof Nhac !== 'undefined' && Nhac.may) try { Nhac.buoc(); } catch (_) {}
    if (x.tran) x.run();
  }
  if (tr.t > T * 2.05) { trans = null; return; }
  const back = tr.done, raw = clamp(back ? (tr.t - T) / T : tr.t / T, 0, 1);
  const k = EASE.io(raw);
  zones = [];

  // Giảm chuyển động: phai màu mượt mà dịu mắt
  if (calm()) {
    const a = back ? 1 - k : k;
    G.save(); G.globalAlpha = a;
    G.fillStyle = tr.kieu === 'chien' ? '#2c1016' : DEEP2;
    G.fillRect(0, 0, W, H);
    G.restore();
    nudge(100);
    return;
  }

  const kieu = tr.kieu;
  if (kieu === 'chien') {
    // Song Kiếm Giao Thừa: 2 cánh chéo đỏ son & lục lam khép từ 2 góc gặp nhau ở tâm với vết chém ánh kim
    const p = back ? 1 - k : k;
    const diag = Math.hypot(W, H) * 0.62, off = (1 - p) * diag;
    G.save();
    G.translate(W / 2, H / 2); G.rotate(-0.34);
    // Cánh trên trái
    const g1 = G.createLinearGradient(0, -diag, 0, 0);
    g1.addColorStop(0, '#4f1018'); g1.addColorStop(1, '#9e211b');
    G.fillStyle = g1; G.fillRect(-diag, -diag - off, diag * 2, diag + 2);
    // Cánh dưới phải
    const g2 = G.createLinearGradient(0, 0, 0, diag);
    g2.addColorStop(0, '#123b47'); g2.addColorStop(1, '#081d25');
    G.fillStyle = g2; G.fillRect(-diag, off - 2, diag * 2, diag + 2);
    // Viền ánh kim tại đường giao kiếm
    G.fillStyle = GOLD;
    G.fillRect(-diag, -off - 4, diag * 2, 4);
    G.fillRect(-diag, off, diag * 2, 4);
    // Vệt chớp vàng kim khi hai cánh sát nhau
    if (p > 0.72) {
      const f = (p - 0.72) / 0.28;
      G.globalAlpha = f * 0.85;
      G.fillStyle = '#fff6cc';
      G.fillRect(-diag, -2.5 * f, diag * 2, 5 * f);
      G.rotate(0.34);
      const sz = 44 * (0.7 + 0.3 * f);
      rr(-sz * 0.62, -sz * 0.62, sz * 1.24, sz * 1.24, sz * 0.32, '#8e2320', GOLD, 3);
      ico(G, hinhBT('danh'), -sz * 0.44, -sz * 0.44, sz * 0.88);
    }
    G.restore();
  } else if (kieu === 'den') {
    // Hoa Đăng Mở Lối: vòng tròn ánh đèn mở/khép mượt với viền vàng ấm
    const p = back ? 1 - k : k;
    const maxR = Math.hypot(W / 2, H / 2) + 28;
    const hole = maxR * (1 - p);
    G.save();
    G.beginPath();
    G.rect(0, 0, W, H);
    if (hole > 1) G.arc(W / 2, H / 2, hole, 0, Math.PI * 2, true);
    G.fillStyle = '#0c1f2b'; G.fill('evenodd');
    if (hole > 2) {
      G.strokeStyle = GOLD; G.lineWidth = 4.5;
      G.beginPath(); G.arc(W / 2, H / 2, hole, 0, Math.PI * 2); G.stroke();
      G.globalAlpha = 0.32; G.strokeStyle = '#ff8c42'; G.lineWidth = 14;
      G.beginPath(); G.arc(W / 2, H / 2, hole + 5, 0, Math.PI * 2); G.stroke();
    }
    if (p > 0.72) {
      const f = (p - 0.72) / 0.28;
      G.globalAlpha = f;
      veDenLong(W / 2, H / 2 - 4, 24 * (0.75 + 0.25 * f), now * 0.002);
    }
    G.restore();
  } else if (kieu === 'phao') {
    // Ánh Sao Khải Hoàn: phủ nhung đêm ấm + tia sáng vàng xoay nhẹ + sao & hoa nở
    const p = back ? 1 - k : k;
    G.save();
    G.globalAlpha = p;
    const rg = G.createRadialGradient(W / 2, H / 2, 12, W / 2, H / 2, Math.max(W, H) * 0.72);
    rg.addColorStop(0, '#5c1820'); rg.addColorStop(0.55, '#1e2738'); rg.addColorStop(1, '#0b1620');
    G.fillStyle = rg; G.fillRect(0, 0, W, H);
    // Tia sáng mặt trời vàng nhẹ
    G.translate(W / 2, H / 2); G.rotate((back ? 0.3 : -0.3) * k);
    G.fillStyle = 'rgba(255,222,118,.14)';
    for (let i = 0; i < 12; i++) {
      G.rotate(Math.PI / 6);
      G.beginPath(); G.moveTo(0, 0); G.lineTo(-22, -Math.max(W, H)); G.lineTo(22, -Math.max(W, H)); G.closePath(); G.fill();
    }
    if (p > 0.5) {
      const f = (p - 0.5) / 0.5, z = 44 * (0.7 + 0.3 * f);
      G.rotate(-((back ? 0.3 : -0.3) * k));
      ico(G, 'sao', -z / 2, -z / 2, z);
    }
    G.restore();
  } else {
    // Màn Lụa Khai Xuân (mặc định): dải lụa cong mượt son đỏ - lục lam với mép vàng kim & cánh hoa bay
    const sweep = W + 160;
    const x1 = back ? -140 + sweep * k : -140;
    const x2 = back ? W + 140 : -140 + sweep * k;
    const curve = Math.sin(k * Math.PI) * 72;
    G.save();
    G.beginPath();
    if (!back) {
      G.moveTo(-20, -10);
      G.lineTo(x2, -10);
      G.bezierCurveTo(x2 + curve, H * 0.32, x2 - curve, H * 0.68, x2, H + 10);
      G.lineTo(-20, H + 10);
    } else {
      G.moveTo(W + 20, -10);
      G.lineTo(x1, -10);
      G.bezierCurveTo(x1 + curve, H * 0.32, x1 - curve, H * 0.68, x1, H + 10);
      G.lineTo(W + 20, H + 10);
    }
    G.closePath();
    const lg = G.createLinearGradient(0, 0, W, H);
    lg.addColorStop(0, tetOn() ? '#7d1b1e' : DEEP);
    lg.addColorStop(0.52, '#143c48');
    lg.addColorStop(1, '#0b252e');
    G.fillStyle = lg; G.fill();

    // Đường viền lụa vàng ánh kim mượt theo mép cong
    const edgeX = back ? x1 : x2;
    G.strokeStyle = GOLD; G.lineWidth = 5;
    G.beginPath();
    G.moveTo(edgeX, -10);
    G.bezierCurveTo(edgeX + curve, H * 0.32, edgeX - curve, H * 0.68, edgeX, H + 10);
    G.stroke();
    G.globalAlpha = 0.35; G.strokeStyle = '#fff2b2'; G.lineWidth = 12; G.stroke();

    // Ấn lá & hoa xuân giữa màn lúc đỉnh chuyển cảnh
    const peak = back ? 1 - k : k;
    if (peak > 0.56) {
      const f = clamp((peak - 0.56) / 0.44, 0, 1);
      G.globalAlpha = f;
      const r = 34 * (0.78 + 0.22 * f);
      G.fillStyle = 'rgba(240,180,46,.16)'; G.beginPath(); G.arc(W / 2, H / 2, r * 1.45, 0, 7); G.fill();
      G.fillStyle = '#8e2320'; G.strokeStyle = GOLD; G.lineWidth = 3;
      G.beginPath(); G.arc(W / 2, H / 2, r, 0, 7); G.fill(); G.stroke();
      ico(G, 'la', W / 2 - r * 0.65, H / 2 - r * 0.65, r * 1.3);
      if (tetOn()) {
        veHoaTet(W / 2 - r * 1.15, H / 2 - r * 0.5, 6.2 * f, 0);
        veHoaTet(W / 2 + r * 1.15, H / 2 + r * 0.5, 6.2 * f, 1);
      }
    }
    G.restore();
  }
  nudge(100);
}

// ===== 3. Sảnh động Happy New Year 2027 cho Title =====
const SANH_PHAO = new PhaoSan(220);
let sanhNextFw = 0, sanhNextDen = 0;

function veSanhNamMoiNen(dt, scrObj) {
  if (!tetOn()) return;
  const tt = now * 0.001;
  // Lớp hoàng hôn lễ hội ấm áp phủ nhẹ phần trời trên để pháo hoa và đèn trời nổi bật
  G.save();
  const sg = G.createLinearGradient(0, 0, 0, H * 0.72);
  sg.addColorStop(0, 'rgba(26,18,52,.44)');
  sg.addColorStop(0.55, 'rgba(92,28,36,.18)');
  sg.addColorStop(1, 'rgba(255,190,90,0)');
  G.fillStyle = sg; G.fillRect(0, 0, W, H * 0.72);
  // Các ngôi sao xuân lấp lánh nhẹ trên nền trời
  for (let i = 0; i < 16; i++) {
    const sx = ((i * 197 + 43) % 987) / 987 * W;
    const sy = ((i * 89 + 19) % 311) / 311 * (H * 0.34) + 12;
    const al = calm() ? 0.5 : 0.25 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(tt * 2.3 + i * 1.7), 2);
    G.globalAlpha = al; G.fillStyle = i % 3 ? '#fff7d4' : '#ffd26a';
    G.beginPath(); G.arc(sx, sy, i % 4 === 0 ? 2.1 : 1.4, 0, 7); G.fill();
  }
  G.restore();

  // Tự thả đèn trời và pháo hoa dịu mắt định kỳ
  if (!calm()) {
    if (now >= sanhNextDen) {
      sanhNextDen = now + 1500 + Math.random() * 1400;
      SANH_PHAO.themDen(W * (0.08 + Math.random() * 0.84), H * (0.72 + Math.random() * 0.24), 0.72 + Math.random() * 0.48, 14 + Math.random() * 8);
    }
    if (now >= sanhNextFw) {
      sanhNextFw = now + 2200 + Math.random() * 1600;
      const side = Math.random() < 0.5 ? 0.14 + Math.random() * 0.2 : 0.66 + Math.random() * 0.2;
      SANH_PHAO.ban(W * side, H * (0.14 + Math.random() * 0.2), { sc: 0.78, im: true });
    }
  }
  SANH_PHAO.stepDraw(dt, G);

  // Vùng chạm nền trời (đăng ký TRƯỚC các nút UI để bấm nút không bị đè): chạm bầu trời là bắn pháo hoa ngay!
  zone('skyfw', 0, 0, W, H, (x, y) => {
    SANH_PHAO.ban(x, clamp(y, 26, H * 0.68), { sc: 0.95 });
    nudge(1400);
  }, { snd: 0 });
}

function veSanhHaoQuangThu(x, y, r) {
  if (!tetOn()) return;
  const tt = now * 0.001, p = calm() ? 1 : 0.85 + 0.15 * Math.sin(tt * 2.6 + x * 0.02);
  G.save();
  const rg = G.createRadialGradient(x, y, r * 0.1, x, y, r * 1.15);
  rg.addColorStop(0, 'rgba(255,224,116,' + (0.38 * p).toFixed(3) + ')');
  rg.addColorStop(0.65, 'rgba(240,140,46,' + (0.14 * p).toFixed(3) + ')');
  rg.addColorStop(1, 'rgba(240,140,46,0)');
  G.fillStyle = rg; G.beginPath(); G.ellipse(x, y, r * 1.15, r * 0.34, 0, 0, 7); G.fill();
  G.restore();
}

// ===== 4. Không khí lễ hội trên Bản đồ 3D & Pháo hoa Chiến thắng =====
const MAP_PHAO = new PhaoSan(110);
let mapNextDen = 0, mapNextFw = 0, mapNextHoa = 0;
function veKhongKhiMap(dt, D, box) {
  if (!tetOn() || calm()) return;
  const vx = box ? box.x : 0, vy = box ? box.y : 40, vw = box ? box.w : W, vh = box ? box.h : H - 40;
  G.save();
  G.beginPath(); G.rect(vx, vy, vw, vh); G.clip();
  if (D) {
    // Đảo ban đêm: đèn trời bay lên và pháo hoa xa chân trời
    if (now >= mapNextDen) {
      mapNextDen = now + 2200 + Math.random() * 1800;
      MAP_PHAO.themDen(vx + vw * (0.1 + Math.random() * 0.8), vy + vh * 0.92, 0.58 + Math.random() * 0.34, 13 + Math.random() * 7);
    }
    if (now >= mapNextFw) {
      mapNextFw = now + 3600 + Math.random() * 2400;
      MAP_PHAO.ban(vx + vw * (0.16 + Math.random() * 0.68), vy + vh * (0.14 + Math.random() * 0.2), { sc: 0.6, startY: vy + vh * 0.72, im: true });
    }
    MAP_PHAO.stepDraw(dt, G, { x: vx, y: vy, w: vw, h: vh });
  } else {
    // Đảo ban ngày: cánh hoa mai / hoa đào lất phất nhẹ nhàng
    if (now >= mapNextHoa) {
      mapNextHoa = now + 680 + Math.random() * 620;
      parts.push({ x: vx + Math.random() * vw, y: vy - 6, vx: 14 - Math.random() * 28, vy: 22 + Math.random() * 14, g: 3, t: 0, life: 6500, s: 6.5 + Math.random() * 3.5, c: Math.random() < 0.52 ? '#ffd94a' : '#f79ab2', k: 'card', r: Math.random() * 6, vr: 1.8 });
    }
  }
  G.restore();
}

const THANG_PHAO = new PhaoSan(160);
function vePhaoThang(dt, res) {
  if (!tetOn() || calm() || !res || !res.o || !res.o.win) return;
  if (!res._nyFw) {
    res._nyFw = 1; res._nyNext = now + 180;
    THANG_PHAO.reset();
    THANG_PHAO.ban(W * 0.22, H * 0.2, { sc: 0.85, ngay: 1, im: true });
    THANG_PHAO.ban(W * 0.78, H * 0.2, { sc: 0.85, ngay: 1, im: true });
  }
  if (now >= res._nyNext && res.t < 9000) {
    res._nyNext = now + 1500 + Math.random() * 1100;
    THANG_PHAO.ban(W * (0.12 + Math.random() * 0.76), H * (0.12 + Math.random() * 0.24), { sc: 0.76, im: true });
  }
  THANG_PHAO.stepDraw(dt, G);
}

// ===== 5. Tính năng đặc biệt: Sổ Hội Xuân 2027 =====
function moHoiXuan(tab0 = 0) {
  const st = {
    tab: tab0 ? 1 : 0,
    kieu: 0, // 0: ngẫu nhiên, 1..5: 5 kiểu pháo
    cdIdx: Math.random() * CAU_DOI_TET.length | 0,
    san: new PhaoSan(320),
    salvo: 0,
    salvoNext: 0,
    nextDen: 0,
  };
  // Khai pháo chào đón khi mở Hội Xuân 2027
  const m = sheet(760, 474, 'Hội Xuân 2027', (x, y, w, h, dt) => {
    const tt = now * 0.001;
    // Hai nút chọn tab
    const tabs = [
      { id: 'hx0', k: 'sao', ten: 'Pháo Hoa 2027', tat: 'Pháo Hoa', on: st.tab === 0, fn: () => { st.tab = 0; } },
      { id: 'hx1', k: 'qua', ten: 'Lì Xì & Câu Đối', tat: 'Lì Xì', on: st.tab === 1, fn: () => { st.tab = 1; } },
    ];
    hangTab(x + 16, y + 46, tabs, { h: 34, max: w - 32 });
    const top = y + 88, bodyH = h - 98;

    if (st.tab === 0) {
      // ---- TAB 1: SÂN KHẤU PHÁO HOA 2027 ----
      const boxX = x + 16, boxY = top, boxW = w - 32, boxH = Math.max(170, bodyH - 92);
      // Bầu trời đêm giao thừa
      G.save();
      G.beginPath(); G.roundRect(boxX, boxY, boxW, boxH, 14); G.clip();
      const sky = G.createLinearGradient(0, boxY, 0, boxY + boxH);
      sky.addColorStop(0, '#091326'); sky.addColorStop(0.58, '#1a2342'); sky.addColorStop(1, '#3b1c2d');
      G.fillStyle = sky; G.fillRect(boxX, boxY, boxW, boxH);
      // Sao lấp lánh
      for (let i = 0; i < 28; i++) {
        const sx = boxX + ((i * 173 + 29) % 997) / 997 * boxW;
        const sy = boxY + ((i * 97 + 13) % 419) / 419 * (boxH * 0.72) + 8;
        const al = calm() ? 0.6 : 0.25 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(tt * 2.8 + i), 2);
        G.globalAlpha = al; G.fillStyle = i % 3 ? '#fff9dc' : '#ffd86b';
        G.beginPath(); G.arc(sx, sy, i % 5 === 0 ? 2 : 1.3, 0, 7); G.fill();
      }
      G.globalAlpha = 1;
      // Trăng non và bóng đồi Đảo Lá phía chân trời (đặt cách nhãn bộ đếm bên phải)
      G.fillStyle = '#fff5c4'; G.beginPath(); G.arc(boxX + boxW - 148, boxY + 32, 14, 0, 7); G.fill();
      G.fillStyle = '#111b34'; G.beginPath(); G.arc(boxX + boxW - 141.5, boxY + 28, 12.5, 0, 7); G.fill();
      G.fillStyle = '#0d1a26';
      G.beginPath(); G.moveTo(boxX, boxY + boxH);
      G.quadraticCurveTo(boxX + boxW * 0.22, boxY + boxH - 36, boxX + boxW * 0.48, boxY + boxH - 18);
      G.quadraticCurveTo(boxX + boxW * 0.76, boxY + boxH - 42, boxX + boxW, boxY + boxH - 14);
      G.lineTo(boxX + boxW, boxY + boxH); G.closePath(); G.fill();

      // Loạt pháo hoa 12 quả nếu đang chạy
      if (st.salvo > 0 && now >= st.salvoNext) {
        st.salvo--;
        st.salvoNext = now + 170 + Math.random() * 110;
        const fx = boxX + 44 + Math.random() * (boxW - 88);
        const fy = boxY + 30 + Math.random() * (boxH * 0.56);
        st.san.ban(fx, fy, { kieu: st.kieu ? st.kieu - 1 : -1, startY: boxY + boxH - 6, sc: 0.92 + Math.random() * 0.24 });
      }
      if (!calm() && now >= st.nextDen) {
        st.nextDen = now + 1800;
        st.san.themDen(boxX + 36 + Math.random() * (boxW - 72), boxY + boxH - 8, 0.7, 14);
      }
      st.san.stepDraw(dt, G, { x: boxX, y: boxY, w: boxW, h: boxH });

      // Lời hướng dẫn góc trên trái & bộ đếm góc trên phải
      rr(boxX + 10, boxY + 10, Math.min(boxW - 140, 260), 26, 13, 'rgba(12,24,36,.72)', 'rgba(240,180,46,.55)', 1.5);
      tx('Chạm bầu trời để bắn pháo hoa!', boxX + 22, boxY + 23, 12.5, '#ffe9a3', { max: Math.min(boxW - 160, 236) });
      const demT = 'Đã bắn: ' + st.san.daBan;
      const demW = tw_(demT, 12.5) + 20;
      rr(boxX + boxW - demW - 10, boxY + 10, demW, 26, 13, 'rgba(142,35,32,.82)', GOLD, 1.5);
      tx(demT, boxX + boxW - demW / 2 - 10, boxY + 23, 12.5, '#fff6dd', { al: 'center' });
      G.restore();
      rr(boxX, boxY, boxW, boxH, 14, null, GOLD, 2.8);

      zone('hxsky', boxX, boxY, boxW, boxH, (px, py) => {
        st.san.ban(clamp(px, boxX + 24, boxX + boxW - 24), clamp(py, boxY + 22, boxY + boxH - 36), {
          kieu: st.kieu ? st.kieu - 1 : -1,
          startY: boxY + boxH - 4,
          sc: 1.0,
        });
      }, { snd: 0, ten: 'Bầu trời Giao Thừa', cau: 'Chạm điểm bất kỳ để bắn pháo hoa 2027' });

      // Hàng chọn kiểu pháo (6 nút pill)
      const py = boxY + boxH + 8, pw = (boxW - 25) / 6;
      PHAO_TEN.forEach((ten, i) => {
        const px0 = boxX + i * (pw + 5), on = st.kieu === i;
        rr(px0, py, pw, 28, 9, on ? '#b8251e' : '#ecdcb8', on ? GOLD : INK, on ? 2.4 : 1.8);
        tx(ten, px0 + pw / 2, py + 14, chuMin(12), on ? '#ffe9a3' : INK, { al: 'center', max: pw - 8 });
        zone('hxk' + i, px0 - 1, py - 2, pw + 2, 32, () => { st.kieu = i; }, { snd: 'lat', ten: 'Kiểu pháo: ' + ten });
      });

      // Hàng nút hành động dưới cùng
      const ay = py + 36, bw1 = Math.min(270, (boxW - 12) * 0.54);
      btn('hxsalvo', boxX, ay, bw1, 44, 'Khai Hỏa Loạt 12 Quả', () => {
        st.salvo = Math.min(24, st.salvo + 12);
        st.salvoNext = now;
        sfx('thuong');
        toast('Chúc Mừng Năm Mới 2027!');
      }, { k: 'sao', c: '#b8251e', tet: 1, size: 15 });
      btn('hxden', boxX + bw1 + 12, ay, boxW - bw1 - 12, 44, 'Thả 5 Đèn Trời', () => {
        for (let i = 0; i < 5; i++) st.san.themDen(boxX + 45 + (boxW - 90) * ((i + 0.5) / 5), boxY + boxH - 10 - (i % 2) * 16, 0.72 + (i % 3) * 0.12, 15 + i * 2);
        sfx('mo');
      }, { k: 'thu', c: '#c98412', tet: 1, size: 15 });
      nudge(60);
    } else {
      // ---- TAB 2: BAO LÌ XÌ KHAI XUÂN 2027 & CÂU ĐỐI ĐẢO LÁ ----
      const pad = 16, gap = 12, cw1 = Math.round((w - pad * 2 - gap) * 0.43), cw2 = w - pad * 2 - gap - cw1;
      const lx = x + pad, rx = lx + cw1 + gap, ch = bodyH;

      // Cột trái: Bao Lì Xì Khai Xuân 2027 (nhận 1 lần duy nhất cho mỗi bản lưu)
      const daNhan = typeof S !== 'undefined' && S && S.tut && S.tut.ny27;
      rr(lx, top, cw1, ch, 14, '#7d1719', GOLD, 3);
      // Hoa văn khung vàng bên trong bao lì xì
      rr(lx + 7, top + 7, cw1 - 14, ch - 14, 10, null, 'rgba(240,180,46,.45)', 1.5);
      // Nắp cong bao lì xì
      G.save();
      G.beginPath(); G.roundRect(lx + 2, top + 2, cw1 - 4, ch - 4, 12); G.clip();
      G.fillStyle = '#a8221e';
      G.beginPath(); G.moveTo(lx, top); G.lineTo(lx + cw1, top); G.lineTo(lx + cw1, top + 64);
      G.quadraticCurveTo(lx + cw1 / 2, top + 104, lx, top + 64); G.closePath(); G.fill();
      G.strokeStyle = GOLD; G.lineWidth = 2.5; G.stroke();
      G.restore();

      // Triện tròn vàng "2027"
      const sx0 = lx + cw1 / 2, sy0 = top + 72;
      G.save();
      G.fillStyle = '#f6c844'; G.strokeStyle = INK; G.lineWidth = 2.6;
      G.beginPath(); G.arc(sx0, sy0, 31, 0, 7); G.fill(); G.stroke();
      G.strokeStyle = '#9e211b'; G.lineWidth = 1.6;
      G.beginPath(); G.arc(sx0, sy0, 25, 0, 7); G.stroke();
      tx('2027', sx0, sy0, 17, '#8e2320', { f: 'd', al: 'center' });
      G.restore();
      veHoaTet(lx + 24, top + 24, 6.5, 1); veHoaTet(lx + cw1 - 24, top + 24, 6.5, 0);

      tx('Bao Lì Xì Khai Xuân', sx0, top + 122, 16.5, '#ffe9a3', { f: 'd', al: 'center', max: cw1 - 24 });
      tx('Quà mừng năm mới một lần', sx0, top + 143, 12.5, '#f6d6c0', { f: 'b', al: 'center', max: cw1 - 24 });

      // Hiển thị 3 món quà trong bao
      const qy = top + 162, qh = 44;
      rr(lx + 14, qy, cw1 - 28, qh, 10, 'rgba(30,10,12,.45)', 'rgba(240,180,46,.5)', 1.5);
      bh('{xu}+2027   {ho}+20   {la}+5', sx0, qy + qh / 2, 14.5, '#fff6dd', { al: 'center', max: cw1 - 38, cau: '2027 xu, 20 hổ phách và 5 lá trắng mừng năm mới' });

      if (daNhan) {
        rr(lx + 18, top + ch - 62, cw1 - 36, 44, 12, '#3d7a47', GOLD, 2.2);
        bh('{tich} Đã nhận Lì Xì 2027', sx0, top + ch - 40, 14.5, '#fff', { al: 'center', max: cw1 - 48, goi: 0 });
      } else {
        btn('hxlixi', lx + 18, top + ch - 62, cw1 - 36, 46, 'Mở Lì Xì 2027', () => {
          if (typeof S === 'undefined' || !S) {
            toast('Vào đảo tạo đội rồi quay lại mở Bao Lì Xì 2027 nhé!');
            return;
          }
          S.xu += 2027; S.ho += 20; S.la += 5;
          S.tut.ny27 = 1;
          commit();
          sfx('thuong'); sfx('xu', { tre: 0.14 });
          burst(sx0, top + ch - 60, 26, { c: ['#ffe78a', '#ff5e57', '#ffd04d', '#ffffff'], v: 220, up: 90, life: 950 });
          float(sx0, top + 120, '{xu}+2027  {ho}+20  {la}+5', GOLD, 20, { life: 1400 });
          toast('Chúc Mừng Năm Mới 2027! Đã nhận Bao Lì Xì Khai Xuân');
        }, { k: 'qua', c: '#d99018', tet: 1, size: 15.5 });
      }

      // Cột phải: Câu Đối Đầu Năm Đảo Lá & Linh thú xông đất
      const cd = CAU_DOI_TET[st.cdIdx % CAU_DOI_TET.length];
      rr(rx, top, cw2, ch, 14, '#fff6dd', INK, 2.5);
      veGocTrien(rx, top, cw2, ch, 14);
      tx('Câu Đối Chúc Xuân Đảo Lá', rx + cw2 / 2, top + 24, 17, RED, { f: 'd', al: 'center', max: cw2 - 30 });

      // Hai câu đối trên nền đỏ son viền vàng
      const veDoi = (s0, yy) => {
        rr(rx + 16, yy, cw2 - 32, 34, 9, '#9e211b', GOLD, 2);
        veHoaTet(rx + 28, yy + 17, 4.6, 1); veHoaTet(rx + cw2 - 28, yy + 17, 4.6, 1);
        tx(s0, rx + cw2 / 2, yy + 17, 14.5, '#ffe9a3', { f: 'x', al: 'center', max: cw2 - 74 });
      };
      veDoi(cd.v1, top + 46);
      veDoi(cd.v2, top + 88);

      // Linh thú xông đất + lời chúc xuân
      const ly2 = top + 134, lh2 = ch - 196;
      rr(rx + 16, ly2, cw2 - 32, Math.max(76, lh2), 12, '#ecdcb8', '#c9b07c', 2);
      const artZ = Math.min(82, Math.max(62, lh2 - 12));
      const spOk = typeof SPECIES !== 'undefined' && SPECIES[cd.id];
      if (spOk) {
        drawArt(G, cd.id, 0, rx + 24, ly2 + (Math.max(76, lh2) - artZ) / 2, artZ, { anim: 1, seed: st.cdIdx });
        tx('Linh thú xông đất: ' + tenThu(cd.id, 0), rx + 34 + artZ, ly2 + 22, 14, RED, { max: cw2 - 60 - artZ });
      }
      para(cd.chuc, rx + 34 + artZ, ly2 + 38, cw2 - 60 - artZ, 13.5, '#4b3a3c', { lh: 18.5 });

      btn('hxdoi', rx + 16, top + ch - 58, cw2 - 32, 44, 'Hái Câu Đối Mới', () => {
        st.cdIdx = (st.cdIdx + 1 + (Math.random() * 3 | 0)) % CAU_DOI_TET.length;
        sfx('lat');
        burst(rx + cw2 / 2, top + 84, 10, { c: ['#ffe78a', '#f79ab2', '#d9483b'], v: 130, up: 40, life: 560 });
      }, { k: 'so', c: '#2b6a78', tet: 1, size: 15 });
    }
  });
  m.nyModal = 1;
  openModal(m);
  setTimeout(() => {
    if (modals.includes(m)) {
      st.san.ban(W * 0.42, H * 0.34, { kieu: 0, sc: 0.9, im: true });
      st.san.ban(W * 0.58, H * 0.32, { kieu: 2, sc: 0.9, im: true });
    }
  }, 160);
}
