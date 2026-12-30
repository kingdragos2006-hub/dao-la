// ===== Mực Nghiên, Mực Ông Đồ, Mực Một Nắng: 5 kỹ năng × 3 hình thái (12 màn diễn 3D độc nhất) =====
// - chammuc (K1 - cận chiến chấm trán & hút nộ): Mực Nghiên thụt nghiên bật phóng chấm trán; Ông Đồ lướt êm song bút điểm ấn son; Một Nắng lướt xéo chớp kính vẩy cạnh quạt nan
// - xinchu  (K2 - viết đại tự giữa trời & phóng cuộn chữ hút 20 nộ): Mực Nghiên vẽ nét mực phóng chữ "MỰC"; Ông Đồ trải liễn điều múa song bút đề chữ "PHÚC"; Một Nắng quạt gió biển thổi chữ "NẮNG"
// - vaymuc  (K3 - AoE 3 địch gây Cay mắt): Mực Nghiên bật cao xoay tít vẩy 10 tua mực 3D; Ông Đồ quay song đại bút tung mưa nét mực; Một Nắng quạt lốc mực muối mặn
// - muabut  (Chiêu cuối Mực Nghiên & Ông Đồ - 3 hồi Vũ Điệu Thư Pháp & Đóng Ấn Triện kết liễu): Mực Nghiên xoáy nghiên lướt 3 nét chữ Z-X; Ông Đồ lập cặp câu đối vây địch múa song bút 4 nét rồi giáng đại bút đóng Ấn Triện
// - nuongmuc (Chiêu cuối Mực Một Nắng - Nướng Thơm Lừng AoE + giữ 20 nộ): phồng mặt trời nhỏ, dựng bếp than & vỉ nướng giữa sân, quạt sóng khói thơm xanh-vàng cuốn cả 3 địch rồi thu luồng nộ về mặt trời
(() => {
  const bep = k => ({ s: [1 / Math.sqrt(k), k, 1 / Math.sqrt(k)] });
  const tam = ds => ds.reduce((p, q) => p.add(v3(q.nha.x, 0, q.nha.z)), v3()).multiplyScalar(1 / Math.max(1, ds.length));
  const gan = (y, w) => y + (((w - y) % 360) + 540) % 360 - 180;
  // nhận diện hình thái: 0 = Mực Nghiên, 1 = Mực Ông Đồ (có but2), 2 = Mực Một Nắng (có gian)
  const dangMuc = a => a.co('but2') ? 1 : a.co('gian') ? 2 : 0;

  // ---- Bộ nhớ đệm lưới & vật liệu thủ công (tạo 1 lần duy nhất, không rò rỉ khi spam chiêu) ----
  let CACHE = null;
  const layCache = () => {
    if (CACHE) return CACHE;
    const M_DC = matDat({ vai: .75, luc: .48 });

    // 1. Tạo tranh thư pháp 256×256 nét ngoằn ngoèo nghệ thuật cho 3 hình thái (không viết chữ cụ thể)
    const veChuTex = kieu => {
      const cv = mkCanvas(256, 256), g = cv.getContext('2d');
      g.clearRect(0, 0, 256, 256);
      // nền giấy cuộn bo mềm + viền ánh Nước
      const bg0 = kieu === 1 ? '#b81d18' : kieu === 2 ? '#fff0c8' : '#e6f6ff';
      const bg1 = kieu === 1 ? '#7d1010' : kieu === 2 ? '#f7ca72' : '#9ad8fa';
      const gr = g.createLinearGradient(0, 14, 0, 242);
      gr.addColorStop(0, bg0); gr.addColorStop(1, bg1);
      g.fillStyle = gr;
      g.fillRect(24, 18, 208, 220);
      // viền đôi cổ điển
      g.strokeStyle = kieu === 1 ? '#ffd85c' : kieu === 2 ? '#1e78c8' : '#122844';
      g.lineWidth = 7; g.strokeRect(30, 24, 196, 208);
      g.strokeStyle = kieu === 1 ? '#fff4b8' : kieu === 2 ? '#ff8e26' : '#2498eb';
      g.lineWidth = 2.5; g.strokeRect(40, 34, 176, 188);
      // chấm mực nhỏ tự nhiên trên nền giấy
      g.fillStyle = kieu === 1 ? 'rgba(255,220,100,.24)' : kieu === 2 ? 'rgba(255,146,36,.24)' : 'rgba(36,138,224,.22)';
      for (let i = 0; i < 6; i++) {
        const a = i * 1.05, r = 68 + (i % 2) * 18;
        g.beginPath(); g.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 6 + (i % 3) * 3.5, 0, Math.PI * 2); g.fill();
      }
      // vẽ những dòng mực ngoằn ngoèo uốn lượn tự nhiên (thư pháp thảo nghịch ngợm đúng chất Mực!)
      const veNgoan = (pts, col, halo, lw) => {
        const chay = (c, w) => {
          g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
          g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length - 1; i++) {
            const mx = (pts[i][0] + pts[i + 1][0]) * .5, my = (pts[i][1] + pts[i + 1][1]) * .5;
            g.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
          }
          const last = pts[pts.length - 1]; g.lineTo(last[0], last[1]); g.stroke();
        };
        if (halo) chay(halo, lw + 7);
        chay(col, lw);
      };
      g.save();
      const colMain = kieu === 1 ? '#ffe474' : kieu === 2 ? '#124e8a' : '#0f1c30';
      const colHalo = kieu === 1 ? '#3d0808' : kieu === 2 ? '#ffffff' : '#32b6ff';
      const colSub  = kieu === 1 ? '#fff4b8' : kieu === 2 ? '#ff7b1c' : '#1b76d2';
      if (kieu === 0) {
        // Mực Nghiên: 3 dòng ngoằn ngoèo tinh nghịch + vòng xoắn bút + vệt vẩy mực
        veNgoan([[74, 58], [116, 68], [68, 92], [134, 102], [78, 128], [142, 138], [86, 166], [126, 186]], colMain, colHalo, 11);
        veNgoan([[156, 64], [186, 84], [148, 110], [188, 130], [150, 158], [176, 178]], colMain, colHalo, 9);
        veNgoan([[58, 196], [108, 184], [154, 202], [192, 188]], colSub, null, 7.5);
        g.fillStyle = colMain;
        for (const [bx, by, br] of [[66, 72, 5.5], [144, 78, 4.5], [182, 152, 6], [88, 188, 4.5]]) {
          g.beginPath(); g.arc(bx, by, br, 0, Math.PI * 2); g.fill();
        }
      } else if (kieu === 1) {
        // Mực Ông Đồ: 3 cột nét thảo ngoằn ngoèo uốn rồng bay phượng múa vàng rực trên giấy điều đỏ
        veNgoan([[168, 56], [192, 72], [156, 94], [190, 114], [160, 138], [186, 160], [162, 184]], colMain, colHalo, 10.5);
        veNgoan([[118, 54], [144, 76], [104, 98], [146, 122], [108, 148], [142, 172], [114, 198]], colMain, colHalo, 12);
        veNgoan([[74, 62], [96, 84], [62, 108], [94, 134], [64, 160], [88, 186]], colSub, colHalo, 9.5);
      } else {
        // Mực Một Nắng: những dòng ngoằn ngoèo lượn sóng biển & tia nắng uốn mềm
        veNgoan([[62, 76], [96, 56], [130, 86], [166, 60], [196, 82]], colMain, colHalo, 10.5);
        veNgoan([[58, 124], [94, 104], [128, 138], [164, 108], [198, 132]], colMain, colHalo, 11.5);
        veNgoan([[66, 172], [104, 152], [138, 184], [176, 158], [196, 174]], colSub, colHalo, 9.5);
      }
      // dấu ấn triện đỏ nhỏ góc dưới phải (nét hình học, không viết chữ)
      g.fillStyle = '#d9281e';
      g.fillRect(174, 188, 28, 28);
      g.strokeStyle = '#ffe9a8'; g.lineWidth = 2.2; g.strokeRect(178, 192, 20, 20);
      g.beginPath(); g.moveTo(182, 198); g.lineTo(194, 198); g.moveTo(188, 195); g.lineTo(188, 208); g.moveTo(183, 205); g.lineTo(193, 205); g.stroke();
      g.restore();
      const tex = new THREE.CanvasTexture(cv);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    // 2. Dấu chấm trán (Chấm Mực) cho 3 hình thái
    const veDotTex = kieu => {
      const cv = mkCanvas(128, 128), g = cv.getContext('2d');
      g.clearRect(0, 0, 128, 128);
      // vòng mực nước bắn xung quanh
      const colMain = kieu === 1 ? '#d9281e' : kieu === 2 ? '#ff9b24' : '#122238';
      const colRim = kieu === 1 ? '#ffe16e' : kieu === 2 ? '#34c4ff' : '#32b6ff';
      g.strokeStyle = colRim; g.lineWidth = 8;
      g.beginPath(); g.arc(64, 64, 44, 0, Math.PI * 2); g.stroke();
      // chấm tròn đậm giữa trán
      g.fillStyle = colMain;
      g.beginPath(); g.arc(64, 64, 28, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(54, 54, 7, 0, Math.PI * 2); g.fill();
      // vài giọt bắn tỏa ra mép
      g.fillStyle = colMain;
      for (let i = 0; i < 7; i++) {
        const a = i * .9 + .3, r = 48 + (i % 2) * 8;
        g.beginPath(); g.arc(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 4 + (i % 3) * 2.2, 0, Math.PI * 2); g.fill();
      }
      const tex = new THREE.CanvasTexture(cv);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    // 3. Ấn Triện đỏ-vàng khổng lồ cho kết đòn Múa Bút
    const veTrienTex = () => {
      const cv = mkCanvas(256, 256), g = cv.getContext('2d');
      g.clearRect(0, 0, 256, 256);
      // quầng mực nước loang ngoài ấn
      const gr = g.createRadialGradient(128, 128, 52, 128, 128, 124);
      gr.addColorStop(0, 'rgba(36,138,224,0.85)');
      gr.addColorStop(0.65, 'rgba(18,40,72,0.55)');
      gr.addColorStop(1, 'rgba(18,40,72,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
      // khung ấn vuông đỏ son
      g.fillStyle = 'rgba(210, 34, 24, 0.94)';
      g.fillRect(42, 42, 172, 172);
      g.strokeStyle = '#ffe178'; g.lineWidth = 10; g.strokeRect(50, 50, 156, 156);
      g.strokeStyle = '#fff6cf'; g.lineWidth = 3; g.strokeRect(64, 64, 128, 128);
      // hoa văn triện khắc gỗ cách điệu rực vàng (không dùng phông chữ)
      g.strokeStyle = '#fff1b0'; g.lineWidth = 11; g.lineCap = 'square'; g.lineJoin = 'miter';
      g.beginPath();
      g.moveTo(84, 88); g.lineTo(172, 88); g.lineTo(172, 122); g.lineTo(112, 122);
      g.lineTo(112, 144); g.lineTo(172, 144); g.lineTo(172, 170); g.lineTo(84, 170);
      g.lineTo(84, 114); g.lineTo(142, 114);
      g.moveTo(128, 88); g.lineTo(128, 170);
      g.stroke();
      const tex = new THREE.CanvasTexture(cv);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    // 4. Dải nét bút thư pháp 3D cong uốn (3 dáng nét: phẩy, mác, ngang)
    const mkNetGeo = pts => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 18, .085, 8, false);
    const geoNet = [
      mkNetGeo([[-1.15, .55, -.2], [-.4, .35, .15], [.35, -.1, .2], [1.15, -.62, -.1]]),   // nét phẩy xéo
      mkNetGeo([[-1.1, -.5, -.15], [-.3, .05, .2], [.45, .38, .12], [1.2, .58, -.15]]),   // nét hất lên
      mkNetGeo([[-1.25, .05, -.35], [-.45, .28, .25], [.45, -.18, .28], [1.25, .12, -.3]]) // nét ngang cuộn
    ];
    // 5. Tua mực 3D uốn lượn (dùng cho Vẩy Mực)
    const geoTua = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(.18, .16, .48),
      new THREE.Vector3(-.16, .24, 1.05),
      new THREE.Vector3(.12, .08, 1.65),
      new THREE.Vector3(0, -.12, 2.2),
    ]), 16, .065, 7, false);

    // 6. Các hình nền cơ bản (tái sử dụng nhiều lần)
    const geoPlaque = new THREE.PlaneGeometry(1.18, 1.32);
    const geoRod = new THREE.CylinderGeometry(.045, .045, 1.24, 8); geoRod.rotateZ(Math.PI / 2);
    const geoDot = new THREE.PlaneGeometry(.82, .82);
    const geoTrien = new THREE.PlaneGeometry(3.0, 3.0); geoTrien.rotateX(-Math.PI / 2);
    const geoTrienAir = new THREE.PlaneGeometry(1.95, 1.95);
    // Dải rồng mực xoắn ốc 3D uốn lượn dựng trời cho kết đòn Múa Bút (thay cho ống trụ thẳng)
    const mkXoan = ph => {
      const pts = [];
      for (let i = 0; i <= 14; i++) {
        const u = i / 14, ang = ph + u * Math.PI * 2.6, r = .38 + .52 * Math.sin(u * Math.PI) + u * .28;
        pts.push(new THREE.Vector3(Math.cos(ang) * r, u * 3.1, Math.sin(ang) * r));
      }
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 22, .11, 7, false);
    };
    const geoXoan = [mkXoan(0), mkXoan(2.094), mkXoan(4.188)];
    const geoVongNang = new THREE.TorusGeometry(1.05, .07, 8, 26); geoVongNang.rotateX(Math.PI / 2);
    const geoOrb = new THREE.SphereGeometry(.14, 10, 8);

    const matPlaque = [0, 1, 2].map(k => new THREE.MeshBasicMaterial({ map: veChuTex(k), transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
    const matDot = [0, 1, 2].map(k => new THREE.MeshBasicMaterial({ map: veDotTex(k), transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
    const matTrien = new THREE.MeshBasicMaterial({ map: veTrienTex(), transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
    const matRod = [
      new THREE.MeshStandardMaterial({ color: '#1b6dc4', roughness: .4, metalness: .2 }),
      new THREE.MeshStandardMaterial({ color: '#f2b830', roughness: .32, metalness: .45 }),
      new THREE.MeshStandardMaterial({ color: '#d6963c', roughness: .55, metalness: .15 }),
    ];
    const matNet = [
      new THREE.MeshBasicMaterial({ color: '#1d8ef0', transparent: true, opacity: .94, toneMapped: false }),
      new THREE.MeshBasicMaterial({ color: '#111d34', transparent: true, opacity: .96, toneMapped: false }),
      new THREE.MeshBasicMaterial({ color: '#ff492e', transparent: true, opacity: .92, toneMapped: false }),
      new THREE.MeshBasicMaterial({ color: '#ffd452', transparent: true, opacity: .92, toneMapped: false }),
    ];
    const matTua = [
      new THREE.MeshStandardMaterial({ color: '#12213d', emissive: '#1e78d4', emissiveIntensity: .65, roughness: .25 }),
      new THREE.MeshStandardMaterial({ color: '#1c5eb8', emissive: '#4cd2ff', emissiveIntensity: .7, roughness: .2 }),
      new THREE.MeshStandardMaterial({ color: '#1b62a8', emissive: '#ffb845', emissiveIntensity: .55, roughness: .25 }),
    ];
    const matCot = new THREE.MeshBasicMaterial({ color: '#1e8ef0', transparent: true, opacity: .86, toneMapped: false });
    const matCotCore = new THREE.MeshBasicMaterial({ color: '#0f1d36', transparent: true, opacity: .9, toneMapped: false });
    const matCotRed = new THREE.MeshBasicMaterial({ color: '#ff4b30', transparent: true, opacity: .88, toneMapped: false });
    const matVongNang = new THREE.MeshBasicMaterial({ color: '#ffb838', transparent: true, opacity: .82, depthWrite: false, toneMapped: false });
    const matVongNuoc = new THREE.MeshBasicMaterial({ color: '#42c4ff', transparent: true, opacity: .85, depthWrite: false, toneMapped: false });
    const matOrb = new THREE.MeshBasicMaterial({ color: '#ffe478', transparent: true, opacity: .95, toneMapped: false });
    const matOrbBlue = new THREE.MeshBasicMaterial({ color: '#48c8ff', transparent: true, opacity: .95, toneMapped: false });

    return CACHE = { M_DC, geoNet, geoTua, geoPlaque, geoRod, geoDot, geoTrien, geoTrienAir, geoXoan, geoVongNang, geoOrb, matPlaque, matDot, matTrien, matRod, matNet, matTua, matCot, matCotCore, matCotRed, matVongNang, matVongNuoc, matOrb, matOrbBlue };
  };

  // ---- Tiện ích tạo & thu hồi vật thể tạm an toàn (chống sót khi spam3d) ----
  const them = (S, m, ds) => { m.frustumCulled = false; S.themVat(m); ds.push(m); return m; };
  const taoDC = (S, id, ds) => {
    if (!LUOI[id]) return null;
    const m = new THREE.Mesh(hinhLuoi(id), layCache().M_DC);
    m.castShadow = m.receiveShadow = true; m.scale.setScalar(.001);
    return them(S, m, ds);
  };
  const taoCuonChu = (S, kieu, ds) => {
    const C = layCache(), g = new THREE.Group();
    const body = new THREE.Mesh(C.geoPlaque, C.matPlaque[kieu]);
    const rTop = new THREE.Mesh(C.geoRod, C.matRod[kieu]); rTop.position.y = .66;
    const rBot = new THREE.Mesh(C.geoRod, C.matRod[kieu]); rBot.position.y = -.66;
    g.add(body, rTop, rBot); g.scale.setScalar(.001);
    return them(S, g, ds);
  };
  const taoVat = (S, geo, mat, ds) => {
    const m = new THREE.Mesh(geo, mat); m.scale.setScalar(.001);
    return them(S, m, ds);
  };
  const don = (S, ds) => { for (const m of ds) S.boVat(m); ds.length = 0; };

  // ---- Tiện ích hiệu ứng tương thích cả Hieu2 lẫn Hieu thường ----
  const nuocVo = (H, p, k = 1.2, lon = 1) => { if (H.nuocVo) H.nuocVo(p, k, lon); else H.no(p, 'nuoc', { n: Math.round(14 * k), luc: 2.6 * k, len: 2.8 }); };
  const vungMuc = (H, p, r = 1.5, l = 1.6, mau = '#133058', mau2 = '#42c4ff') => {
    if (H.L) H.L.s('vung', [p[0], 0, p[2]], r, { l, mau, mau2, cong: .12, lon: [.45, 1.05], vao: .06, giu: .7, op: .9 });
    else H.vong([p[0], 0, p[2]], mau2, r, { ms: 380 });
  };
  const giotMuc = (H, p, v, w = .1, mau = '#18345c', mau2 = '#48c6ff', l = .48) => {
    if (H.L) H.L.h('giot', p, v, { w, h: w * 2, keo: 1, g: 10, l, mau, mau2, cong: .28 });
    else H._h('giot', p[0], p[1], p[2], v[0], v[1], v[2], w * 2.2, mau2, { keo: 1, l });
  };
  const khoiMuc = (H, p, n = 5, o = {}) => { if (H.khoi2) H.khoi2(p, n, o); else H.khoi(p, n); };
  const chopDen = (H, p, mau, luc = 16, ms = 300) => { if (H.D) H.D.chop(p, mau, luc, ms); };
  const loaSang = (H, p, mau, to = 1, ms = 240) => { if (H.loa) H.loa(p, mau, to, ms); };
  const tanHat = (H, p, mau, n = 10, o = {}) => { if (H.tan) H.tan(p, mau, n, o); };
  const tiaNo = (H, p, mau, n = 8, o = {}) => { if (H.tia) H.tia(p, mau, n, o); };

  // Luồng hút nộ bay xoắn từ mục tiêu về Mực (thể hiện rõ cơ chế cướp/giữ nộ!)
  const hutNo = (c, lan, tu, den, ms = 360, mau = ['#38c0ff', '#ffe268'], ds) => {
    const { H, S } = c, C = layCache();
    if (H.set2) H.set2(tu, den, { ms: ms * .9, day: .11, lech: .18, mau });
    const o1 = taoVat(S, C.geoOrb, C.matOrb, ds);
    const o2 = taoVat(S, C.geoOrb, C.matOrbBlue, ds);
    return H._chay(ms, (t, k) => {
      if (S.lanDien !== lan) return;
      const e = k * k * (3 - 2 * k), ang = k * 9.5, r = .42 * Math.sin(k * Math.PI);
      const bx = hiL(tu[0], den[0], e), by = hiL(tu[1], den[1], e) + .35 * Math.sin(k * Math.PI), bz = hiL(tu[2], den[2], e);
      o1.position.set(bx + Math.cos(ang) * r, by + Math.sin(ang) * r * .6, bz + Math.sin(ang) * r);
      o2.position.set(bx - Math.cos(ang) * r, by - Math.sin(ang) * r * .6, bz - Math.sin(ang) * r);
      const sc = Math.max(.001, (1.15 - .4 * k) * Math.sin(Math.min(1, k * 4) * Math.PI * .5));
      o1.scale.setScalar(sc); o2.scale.setScalar(sc * .85);
      if (Math.random() < .65) tanHat(H, [bx, by, bz], mau, 1, { r: .2, v: .4, len: .6 });
    }).then(() => {
      if (S.lanDien === lan) {
        o1.scale.setScalar(.001); o2.scale.setScalar(.001);
        loaSang(H, den, mau, .72, 200);
      }
    });
  };

  // Trả thú và sân về trạng thái sạch sẽ, khôi phục nghỉ
  const ve = async (c, lan) => {
    const { a, S, cam } = c;
    a.nghiK = 1;
    if (S.lanDien !== lan) return;
    if (S.toi_ > .01) S.toi(0, 320);
    a.ng[0] = a.ng[1] = 0; if (a.song) a.ng[2] = 0;
    cam.ve(380); a.ve(220, 'back'); await a.veNha(280, .18);
  };

  DIEN.muc = {
    // =========================================================================
    // 1. CHẤM MỰC (Đánh 1 mục tiêu + Cướp 8 nộ)
    // Độc nhất theo 3 hình thái:
    //  - Mực Nghiên (0): Thụt sâu xuống nghiên nhúng ngòi bút -> bật nhảy vọt sát mặt địch chấm dấu mực xanh-đen giữa trán -> nhảy giật lùi rút sợi nộ về nghiên!
    //  - Mực Ông Đồ (1): Vuốt râu bắt chéo song bút -> lướt mượt sát mặt sân, liễn đỏ bay phần phật -> vung liên hoàn song bút điểm dấu son-vàng giữa trán!
    //  - Mực Một Nắng (2): Hất kính râm loé nắng -> lướt xéo nghiêng mình -> vẩy cạnh quạt nan chấm mực muối loé tia vàng-xanh ngang trán!
    // =========================================================================
    async chammuc(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], kieu = dangMuc(a), C = layCache();
      c.va = false; a.nghiK = 0;
      try {
        const w = a.huongToi(q), wd = gan(a.yaw, w), b = a.truoc(q, 1.15);
        const pQ = q.noi('tam').toArray(), tran = [pQ[0] + (a.nha.x - q.nha.x) * .12, q.diem.cao * .78 * (q.to || 1), pQ[2] + (a.nha.z - q.nha.z) * .12];
        cam.nhich({ ve: q, k: .34, gan: 1.16 }, 300);

        // --- PHA 1: LẤY ĐÀ RIÊNG THEO TỪNG HÌNH THÁI ---
        if (kieu === 0) {
          // Mực Nghiên thụt sâu vào nghiên chấm đầy mực xanh đen!
          a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 130);
          a.dong({
            goc: bep(.84), than: { p: [0, -.22, 0], r: [8, 0, 0] }, dau: { r: [10, 0, 0] },
            vayT: { r: [0, 0, 32] }, vayP: { r: [0, 0, -32] },
            tayT: { r: [24, -18, 42] }, but: { r: [42, 0, -28] }, tayP: { r: [0, 0, -40] }
          }, 160, 'io');
          vungMuc(H, a.noi('chan').toArray(), 1.1, .9);
          for (let i = 0; i < 6; i++) giotMuc(H, a.noi('tam').toArray(), [h2R(-1.6, 1.6), h2R(1.6, 2.8), h2R(-1.6, 1.6)], .08);
          await wait(165); if (S.lanDien !== lan) return;
          // Bật vọt lên khỏi nghiên lao vòng cung tinh nghịch tới sát trán địch!
          a.dong({
            goc: bep(1.16), than: { p: [0, .14, 0], r: [-14, 0, 0] }, dau: { r: [-10, 0, 0] },
            vayT: { r: [0, 0, -26] }, vayP: { r: [0, 0, 26] },
            tayT: { r: [-58, -16, 56] }, but: { r: [-38, 0, 22], s: 1.28 }, tayP: { r: [18, 0, -38] }
          }, 140, 'back');
          await a.di({ x: b.x, z: b.z, yaw: wd }, 250, { cao: .72, ease: 'in' });
        } else if (kieu === 1) {
          // Mực Ông Đồ vuốt râu, bắt chéo song bút tụ ánh mực-son rồi lướt êm như mây!
          a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 120);
          a.dong({
            goc: bep(.92), than: { r: [-8, -18, 0] }, dau: { r: [-6, 14, 0] }, rau: { r: [18, 0, 14] },
            tayT: { r: [-36, -34, 48] }, but: { r: [-20, 0, -34], s: 1.22 },
            tayP: { r: [-36, 34, -48] }, but2: { r: [-20, 0, 34], s: 1.22 },
            lienT: { r: [22, -16, 14] }, lienP: { r: [22, 16, -14] }
          }, 160, 'io');
          tanHat(H, a.noi('tam').toArray(), ['#248ae0', '#ff5638'], 8, { r: .7, v: .5, len: 1.2 });
          await wait(165); if (S.lanDien !== lan) return;
          // Lướt sát mặt sân đầy phong thái tiên ông, cặp câu đối bay giật ra sau
          a.dong({
            goc: bep(1.06), than: { r: [16, 22, 0] }, dau: { r: [-12, -14, 0] }, rau: { r: [-24, 0, -10] },
            tayT: { r: [-18, -12, 34] }, tayP: { r: [-62, 22, -28] }, but2: { r: [-30, 0, 18], s: 1.32 },
            lienT: { r: [38, -10, 18] }, lienP: { r: [38, 10, -18] }
          }, 160);
          await a.di({ x: b.x, z: b.z, yaw: wd }, 230, { cao: .16, ease: 'out' });
        } else {
          // Mực Một Nắng hất đầu loé sáng kính râm, xoắn thân giữ quạt nan rồi lướt xéo!
          a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 120);
          a.dong({
            goc: bep(.88), than: { r: [-10, -34, -8] }, dau: { r: [-12, 26, 6] },
            tayT: { r: [-26, -38, 62] }, quat: { r: [-22, -32, 34], s: 1.25 },
            tayP: { r: [14, 24, -42] }, gian: { r: [-12, 0, -8] }, nang: { r: [0, 0, -180], s: 1.35 }
          }, 160, 'io');
          loaSang(H, a.noi('dinh').toArray(), ['#ffe268', '#ffffff'], .65, 180);
          await wait(165); if (S.lanDien !== lan) return;
          // Lướt xéo vòng cong cực ngầu tới sát mặt địch
          const mx = (a.nha.x + b.x) / 2 - Math.cos(wd * RAD) * .75, mz = (a.nha.z + b.z) / 2 + Math.sin(wd * RAD) * .75;
          a.dong({ goc: bep(1.08), than: { r: [12, 20, 14] }, tayT: { r: [-40, 18, 42] }, nang: { r: [0, 0, -360], s: 1.45 } }, 150);
          await H._chay(240, (t, k) => {
            if (S.lanDien !== lan) return;
            const u = 1 - k;
            a.g.position.set(u * u * a.nha.x + 2 * u * k * mx + k * k * b.x, Math.sin(k * Math.PI) * .32, u * u * a.nha.z + 2 * u * k * mz + k * k * b.z);
            a.yaw = wd + Math.sin(k * Math.PI) * 26;
            if (Math.random() < .55) giotMuc(H, a.noi('tam').toArray(), [h2R(-1, 1), h2R(.5, 1.4), h2R(-1, 1)], .07, '#248ae0', '#ffe478', .32);
          });
        }
        if (S.lanDien !== lan) return;

        // --- PHA 2: CÚ CHẤM TRÁN CHÍNH XÁC + DẤU ẤN MỰC 3D ---
        const dot = taoVat(S, C.geoDot, C.matDot[kieu], ms);
        if (kieu === 0) {
          a.dong({
            goc: { s: [1.1, .86, 1.1] }, than: { p: [0, .06, .18], r: [28, -16, 0] }, dau: { r: [8, 12, 8] },
            tayT: { r: [44, 34, 18] }, but: { r: [52, 0, -18], s: 1.38 }, tayP: { r: [-20, 0, -56] },
            chop: { r: [28, 0, 0] }
          }, 75, 'in');
        } else if (kieu === 1) {
          a.dong({
            goc: bep(.92), than: { r: [22, -28, 0] }, rau: { r: [22, 0, -18] },
            tayP: { r: [46, -34, -14] }, but2: { r: [48, 0, 22], s: 1.38 },
            tayT: { r: [-24, -22, 66] }, but: { r: [-18, 0, -24], s: 1.25 },
            lienT: { r: [-14, 24, -18] }, lienP: { r: [-14, -24, 18] }
          }, 75, 'in');
        } else {
          a.dong({
            goc: bep(.9), than: { r: [18, 42, -12] }, dau: { r: [6, -24, 0] },
            tayT: { r: [32, 48, -12] }, quat: { r: [28, 56, -24], s: 1.36 },
            tayP: { r: [-36, -18, -56] }, nang: { r: [0, 0, -540], s: 1.55 }
          }, 75, 'in');
        }
        await wait(70); if (S.lanDien !== lan) return;

        // Dấu mực nổ bùng ngay trán địch + vết quệt theo màu hình thái!
        dot.position.set(tran[0], tran[1], tran[2]);
        dot.lookAt(cam.c.position);
        nuocVo(H, tran, 1.2, 1);
        H.vet(tran, [a.s, kieu === 2 ? -.15 : -.45, 0], kieu === 1 ? '#ff4d36' : kieu === 2 ? '#ffd24c' : '#28a4f5', { to: 1.15 });
        H.vong(tran, kieu === 1 ? '#ff5538' : '#2498eb', 1.15, { dung: 1, ms: 260, gan: .22 });
        chopDen(H, tran, kieu === 1 ? '#ff7c52' : '#52ccff', 14, 240);
        cam.rung(.09);
        const tr = c.trung();

        // Dấu mực rung nhẹ trên trán rồi tan khi Mực bật lùi rút luồng nộ về mình!
        const dotAnim = H._chay(340, (t, k) => {
          if (S.lanDien !== lan) return;
          dot.lookAt(cam.c.position);
          const s = k < .3 ? hiBat(k / .3) * 1.15 : 1.15 * (1 - Math.pow((k - .3) / .7, 2));
          dot.scale.setScalar(Math.max(.001, s));
        });
        await wait(110); if (S.lanDien !== lan) return;

        // Mực bật nhảy về chỗ đồng thời kéo dải nộ sáng vàng-xanh từ trán địch về mình!
        const siphon = hutNo(c, lan, tran, [a.nha.x, a.diem.cao * .55, a.nha.z], 340,
          kieu === 1 ? ['#ff5538', '#ffe474'] : kieu === 2 ? ['#34c4ff', '#ffe268'] : ['#2498eb', '#ffe474'], ms);
        a.ve(220, 'back');
        await Promise.all([a.veNha(290, kieu === 1 ? .22 : .55), dotAnim, siphon, tr]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 2. XIN CHỮ (Tầm xa: Vẽ đại tự 3D trên không rồi phóng bay thẳng vào mặt địch, hút 20 nộ)
    // Khác hẳn Chấm Mực (cận chiến) & Múa Bút (chiêu cuối):
    //  - Mực Nghiên (0): Nhún nhẩy viết 2 nét mực 3D lơ lửng trước mặt -> kết thành cuộn chữ "MỰC" phóng xoay tít như phi tiêu!
    //  - Mực Ông Đồ (1): Mở cuộn giấy điều đỏ + 2 nét song bút vẽ chữ "PHÚC" vàng rực -> đẩy chưởng phóng thẳng như chiếu chỉ!
    //  - Mực Một Nắng (2): Quay mặt trời tụ nhiệt -> dựng chữ "NẮNG" trên giấy tre -> vung quạt nan 160° thổi bay cuộn chữ giữa xoáy nước biển!
    // =========================================================================
    async xinchu(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], kieu = dangMuc(a), C = layCache();
      c.va = false; a.nghiK = 0;
      try {
        const w = a.huongToi(q), wd = gan(a.yaw, w), f = w * RAD;
        const pA = a.noi('tam').toArray(), pQ = q.noi('tam').toArray();
        const front = [a.nha.x + Math.sin(f) * 1.15, a.diem.cao * .72, a.nha.z + Math.cos(f) * 1.15];
        cam.nhich({ ve: q, k: .28, gan: 1.12 }, 320);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 130);

        // Cuộn chữ thư pháp 3D + 2 nét bút lơ lửng khi đang viết chữ giữa không trung
        const cuon = taoCuonChu(S, kieu, ms);
        const net1 = taoVat(S, C.geoNet[0], C.matNet[kieu === 1 ? 2 : 0], ms);
        const net2 = taoVat(S, C.geoNet[1], C.matNet[kieu === 2 ? 3 : 1], ms);
        const giay = kieu === 1 ? taoDC(S, 'dc_giaydo', ms) : null;

        // --- PHA 1: VIẾT ĐẠI TỰ GIỮA TRỜI (340ms) ---
        await H._chay(340, (t, k) => {
          if (S.lanDien !== lan) return;
          const sw = Math.sin(k * Math.PI * 3), sw2 = Math.cos(k * Math.PI * 2);
          if (kieu === 0) {
            // Mực Nghiên nhún nhảy hào hứng quơ bút vẽ nét ngoằn ngoèo!
            a.dat({
              goc: bep(1 + .1 * Math.abs(sw)), than: { r: [-8, sw * 22, sw2 * 10] },
              tayT: { r: [-45 + sw * 32, sw2 * 30, 48] }, but: { r: [sw * 38, sw2 * 28, 16], s: 1.32 },
              tayP: { r: [-16, 0, -42 - sw * 18] }, vayT: { r: [0, 0, 18 * sw] }, vayP: { r: [0, 0, -18 * sw] }
            });
          } else if (kieu === 1) {
            // Ông Đồ phất cả 2 bút trái phải nhịp nhàng, cặp liễn đỏ tung bay!
            a.dat({
              goc: bep(.96 + .06 * Math.sin(k * Math.PI)), than: { r: [-6, sw * 24, 0] },
              dau: { r: [-4, -sw * 12, 0] }, rau: { r: [10, 0, -sw * 16] },
              tayT: { r: [-44 + sw * 26, -24 + sw2 * 20, 56] }, but: { r: [sw * 32, 0, -24], s: 1.28 },
              tayP: { r: [-44 - sw * 26, 24 - sw2 * 20, -56] }, but2: { r: [-sw * 32, 0, 24], s: 1.28 },
              lienT: { r: [18, -28, 22 + sw * 12] }, lienP: { r: [18, 28, -22 - sw * 12] }
            });
          } else {
            // Mực Một Nắng tăng tốc mặt trời nhỏ & giơ quạt nan vung gió vẽ chữ Nắng!
            a.dat({
              goc: bep(.92 + .1 * k), than: { r: [-12, -28 + k * 14, -8] }, dau: { r: [-8, 14, 0] },
              tayT: { r: [-36, -42 + sw * 22, 68] }, quat: { r: [-20, -28 + sw * 26, 28], s: 1.3 },
              tayP: { r: [-26, 20, -48] }, gian: { r: [0, 0, sw * 8] }, nang: { r: [0, 0, -k * 520], s: 1 + .65 * k }
            });
          }
          // Cuộn chữ nở dần trước mặt hướng 3/4 về máy quay để thấy rõ nét chữ thư pháp!
          const e = Math.min(1, hiBat(k * 1.4));
          cuon.position.set(front[0], front[1] + Math.sin(k * Math.PI) * .18, front[2]);
          cuon.lookAt(cam.c.position);
          cuon.scale.set(e * 1.12, e * 1.12, e * 1.12);
          if (giay) {
            giay.position.set(front[0] - Math.sin(f) * .22, front[1] - .42, front[2] - Math.cos(f) * .22);
            giay.rotation.set(0, f - .75, 0);
            giay.scale.setScalar(Math.max(.001, 1.05 * e));
          }
          const n1k = hiK(k / .55), n2k = hiK((k - .35) / .55);
          net1.position.set(front[0] + Math.sin(f) * .15, front[1] + .08, front[2] + Math.cos(f) * .15);
          net1.rotation.set(0, f - .75, (1 - n1k) * .6);
          net1.scale.setScalar(Math.max(.001, Math.sin(n1k * Math.PI) * .85));
          net2.position.set(front[0] + Math.sin(f) * .18, front[1] - .05, front[2] + Math.cos(f) * .18);
          net2.rotation.set(0, f - .75, -(1 - n2k) * .6);
          net2.scale.setScalar(Math.max(.001, Math.sin(n2k * Math.PI) * .85));
          if (Math.random() < .55) giotMuc(H, front, [h2R(-1.4, 1.4), h2R(.6, 2.0), h2R(-1.4, 1.4)], .075, kieu === 1 ? '#d9281e' : '#142a48', kieu === 2 ? '#ffe268' : '#42c4ff', .36);
        });
        if (S.lanDien !== lan) return;
        net1.scale.setScalar(.001); net2.scale.setScalar(.001);

        // --- PHA 2: PHÓNG CHỮ ĐẠI TỰ BAY SANG ĐẬP THẲNG VÀO MẶT ĐỊCH (300ms) ---
        if (kieu === 0) {
          a.dong({ goc: bep(1.14), than: { r: [24, 0, 0] }, tayT: { r: [38, 34, 12] }, tayP: { r: [38, -34, -12] }, but: { r: [40, 0, 0] } }, 100, 'back');
        } else if (kieu === 1) {
          a.dong({ goc: bep(1.12), than: { r: [18, 0, 0] }, tayT: { r: [34, 42, 18] }, tayP: { r: [34, -42, -18] }, lienT: { r: [-20, 26, -24] }, lienP: { r: [-20, -26, 24] } }, 100, 'back');
        } else {
          // Một Nắng vung quạt nan 160° thổi bay chữ Nắng theo luồng gió xoáy!
          a.dong({ goc: bep(1.12), than: { r: [16, 48, 10] }, tayT: { r: [24, 58, -16] }, quat: { r: [24, 68, -28], s: 1.4 }, nang: { r: [0, 0, -760], s: 1.7 } }, 100, 'back');
          H.vong(front, '#42c4ff', 1.25, { dung: 1, ms: 240, gan: .2 });
        }

        await H._chay(300, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = k * k * .45 + k * .55;
          const arc = kieu === 0 ? .55 : kieu === 2 ? .32 : .18;
          const px = hiL(front[0], pQ[0], e), py = hiL(front[1], pQ[1] + .18, e) + 4 * arc * k * (1 - k), pz = hiL(front[2], pQ[2], e);
          cuon.position.set(px, py, pz);
          if (kieu === 0) {
            // Mực Nghiên ném chữ xoay ngang như đĩa thư pháp
            cuon.rotation.set(.35 * Math.sin(k * 9), f + k * 6.28 * 1.5, Math.sin(k * 12) * .25);
          } else if (kieu === 1) {
            // Ông Đồ phóng chiếu chỉ "PHÚC" bay thẳng hướng mặt chữ rõ nét về phía máy quay!
            cuon.lookAt(cam.c.position);
            cuon.rotateZ(-.16 * Math.sin(k * Math.PI));
            if (giay) { giay.position.set(px - Math.sin(f) * .28, py - .42, pz - Math.cos(f) * .28); giay.rotation.set(k * .35, f - .9, 0); }
          } else {
            // Một Nắng quạt chữ bay lượn hình xoắn ốc giữa vòng gió biển-nắng!
            const spiral = .34 * Math.sin(k * Math.PI);
            cuon.position.set(px + Math.cos(k * 12) * spiral, py + Math.sin(k * 12) * spiral * .6, pz + Math.sin(k * 12) * spiral);
            cuon.rotation.set(0, f + k * 9.4, .22);
          }
          cuon.scale.setScalar(1.08 + .32 * k);
          if (Math.random() < .75) {
            giotMuc(H, [px, py, pz], [h2R(-1.4, 1.4), h2R(.4, 1.8), h2R(-1.4, 1.4)], .09, kieu === 1 ? '#d9281e' : '#1d8ef0', kieu === 2 ? '#ffe268' : '#d8f6ff', .38);
            if (kieu === 2) tanHat(H, [px, py, pz], ['#ffd452', '#42c4ff'], 2, { r: .35, v: .8, len: 1.0 });
          }
        });
        if (S.lanDien !== lan) return;

        // --- PHA 3: DÁN CHỮ LÊN MẶT ĐỊCH -> NỔ BÙNG MỰC NƯỚC & HÚT MẠNH 20 NỘ! ---
        cuon.lookAt(cam.c.position);
        nuocVo(H, pQ, 1.45, 1);
        H.vong(pQ, kieu === 1 ? '#ff4d36' : kieu === 2 ? '#ffd24c' : '#248ae0', 1.65, { dung: 1, ms: 320, gan: .25 });
        H.vet(pQ, [a.s, -.3, 0], kieu === 1 ? '#ffe474' : '#42c4ff', { to: 1.35 });
        loaSang(H, pQ, kieu === 1 ? ['#ff5538', '#ffe474'] : ['#2498eb', '#ffffff'], 1.05, 260);
        chopDen(H, pQ, kieu === 1 ? '#ff7048' : '#58d0ff', 18, 300);
        cam.rung(.12);
        const tr = c.trung();

        // Chữ dán nảy lên rồi vỡ tan đồng thời hút 2 luồng nộ dày (20 nộ!) về cho Mực
        const fade = H._chay(280, (t, k) => {
          if (S.lanDien !== lan) return;
          const s = k < .28 ? 1.42 + .22 * Math.sin(k / .28 * Math.PI) : 1.42 * (1 - (k - .28) / .72);
          cuon.scale.setScalar(Math.max(.001, s));
          if (giay) giay.scale.setScalar(Math.max(.001, 1.2 * (1 - k)));
        });
        const siphon = hutNo(c, lan, pQ, pA, 380,
          kieu === 1 ? ['#ff5538', '#ffe474'] : kieu === 2 ? ['#ffd24c', '#42c4ff'] : ['#2498eb', '#ffe474'], ms);
        await Promise.all([fade, siphon, tr]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 3. VẨY MỰC (AoE cả 3 địch + gây Cay mắt)
    // Độc nhất theo 3 hình thái:
    //  - Mực Nghiên (0): Thụt nén nghiên rồi bật vọt giữa sân xoay tít 1080° bung 8 tua mực 3D quét cánh quạt phun mưa mực đen-xanh mù mắt cả 3 địch!
    //  - Mực Ông Đồ (1): Gọi 2 cây đại bút (dc_but × 2) quay tít trên đỉnh đầu rồi hạ song bút chém chéo X tung sóng mực-nước quét qua 3 địch!
    //  - Mực Một Nắng (2): Xoay ngang như đĩa bay + quạt nan thổi lốc xoáy mực pha muối biển mặn chát phủ kín cả đội địch!
    // =========================================================================
    async vaymuc(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = [], kieu = dangMuc(a), C = layCache();
      c.va = false; a.nghiK = 0;
      try {
        const g = tam(ds), w = a.huongToi(g), wd = gan(a.yaw, w), f = w * RAD;
        const mid = { x: hiL(a.nha.x, g.x, kieu === 1 ? .25 : .46), z: hiL(a.nha.z, g.z, kieu === 1 ? .25 : .46), yaw: wd };
        cam.nhich({ ve: g, k: .34, gan: 1.1 }, 340);

        // --- PHA 1: LẤY ĐÀ + VÀO TÂM QUÉT ---
        if (kieu === 0) {
          // Mực Nghiên nén sâu xuống nghiên căng mực rồi bật vọt lên giữa không trung!
          a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 110);
          a.dong({ goc: bep(.72), than: { p: [0, -.24, 0] }, vayT: { r: [0, 0, 38] }, vayP: { r: [0, 0, -38] }, tayT: { r: [0, 0, 52] }, tayP: { r: [0, 0, -52] } }, 150, 'io');
          vungMuc(H, a.noi('chan').toArray(), 1.4, 1.0);
          await wait(155); if (S.lanDien !== lan) return;
          a.dong({ goc: bep(1.18), than: { p: [0, .18, 0] }, tayT: { r: [-12, 0, 78] }, tayP: { r: [-12, 0, -78] }, but: { r: [0, 0, 40], s: 1.3 } }, 140, 'back');
          await a.di({ x: mid.x, z: mid.z, y: .72, yaw: wd }, 240, { cao: .42, ease: 'out' });
        } else if (kieu === 1) {
          // Mực Ông Đồ tiến nhẹ một bước, giơ 2 tay gọi song đại bút quay tròn trên không!
          a.dong({
            goc: bep(.86), than: { r: [-12, 0, 0] }, dau: { r: [-10, 0, 0] }, rau: { r: [-16, 0, 0] },
            tayT: { r: [-76, 0, 54] }, but: { r: [-20, 0, -24], s: 1.3 },
            tayP: { r: [-76, 0, -54] }, but2: { r: [-20, 0, 24], s: 1.3 },
            lienT: { r: [24, -26, 26] }, lienP: { r: [24, 26, -26] }
          }, 180, 'io');
          await a.di({ x: mid.x, z: mid.z, y: .32, yaw: wd }, 240, { cao: .35, ease: 'io' });
        } else {
          // Mực Một Nắng nghiêng mình bật mặt trời nhỏ, quạt lốc xanh-vàng rồi nhảy vút ra giữa sân!
          a.dong({
            goc: bep(.8), than: { r: [14, -40, 0] },
            tayT: { r: [-26, -34, 72] }, quat: { r: [0, -30, 42], s: 1.35 },
            tayP: { r: [-26, 34, -72] }, gian: { r: [-14, 0, 0] }, nang: { r: [0, 0, -320], s: 1.55 }
          }, 170, 'io');
          await a.di({ x: mid.x, z: mid.z, y: .55, yaw: wd }, 240, { cao: .52, ease: 'out' });
        }
        if (S.lanDien !== lan) return;

        // --- PHA 2: XOAY TÍT BUNG 8 TUA MỰC 3D / SONG ĐẠI BÚT / LỐC MỰC MUỐI (440ms) ---
        const tuas = [];
        const soTua = kieu === 0 ? 8 : 6;
        for (let i = 0; i < soTua; i++) tuas.push(taoVat(S, C.geoTua, C.matTua[kieu === 2 ? 2 : i % 2], ms));
        const butL = kieu === 1 ? [taoDC(S, 'dc_but', ms), taoDC(S, 'dc_but', ms)] : [];
        const vongGio = kieu === 2 ? taoVat(S, C.geoVongNang, C.matVongNuoc, ms) : null;

        const tr = [], da = new Set();
        // sắp thứ tự mục tiêu từ trái sang phải theo hướng nhìn để quét mực cực mượt
        const sx = Math.cos(f), sz = -Math.sin(f);
        const tt = [...ds].sort((u, v) => ((u.nha.x - g.x) * sx + (u.nha.z - g.z) * sz) - ((v.nha.x - g.x) * sx + (v.nha.z - g.z) * sz));

        await H._chay(440, (t, k) => {
          if (S.lanDien !== lan) return;
          const p = a.noi('tam').toArray();
          if (kieu === 0) {
            // Mực Nghiên quay 3 vòng liên tục trên không, 8 tua mực văng bung cánh quạt!
            a.ng[1] = k * 1080;
            a.g.position.y = .72 * (1 - k * .32) + Math.sin(k * Math.PI * 2) * .12;
          } else if (kieu === 1) {
            // Ông Đồ giáng song bút chém chéo chữ X mở bung 2 đại bút khổng lồ!
            const sw = Math.sin(k * Math.PI * 3);
            a.dat({
              than: { r: [16 * k, sw * 34, 0] },
              tayT: { r: [38 * sw, 36, 42 - 36 * k] }, tayP: { r: [-38 * sw, -36, -42 + 36 * k] },
              lienT: { r: [16, -24 + sw * 28, 30] }, lienP: { r: [16, 24 - sw * 28, -30] }
            });
            butL.forEach((bM, i) => {
              if (!bM) return;
              const ang = k * 11 + i * Math.PI, r = 1.15 + .35 * Math.sin(k * Math.PI);
              bM.position.set(p[0] + Math.cos(ang) * r, p[1] + .22 + Math.sin(ang * 2) * .16, p[2] + Math.sin(ang) * r);
              bM.rotation.set(.45, ang + Math.PI / 2, .85);
              bM.scale.setScalar(Math.max(.001, 1.48 * Math.sin(Math.min(1, k * 1.15) * Math.PI)));
            });
          } else {
            // Một Nắng quay 2 vòng quạt gió lốc mực muối mặn
            a.ng[1] = k * 720;
            a.g.position.y = .55 * (1 - k * .3);
            if (vongGio) {
              vongGio.position.set(p[0], p[1] + .1, p[2]);
              vongGio.rotation.set(.25 * Math.sin(k * 9), k * 10, .2 * Math.cos(k * 9));
              vongGio.scale.setScalar(Math.max(.001, (1.1 + 1.45 * k) * (1 - k * .5)));
            }
          }
          // 6–8 tua mực 3D bung tỏa quét vòng tròn bắn giọt mực xanh-đen!
          const env = Math.sin(Math.min(1, k * 1.08) * Math.PI);
          tuas.forEach((m, i) => {
            const ang = f - 1.15 + (i / Math.max(1, soTua - 1)) * 2.3 + (kieu === 0 ? k * 7.5 : (k - .5) * 1.8);
            m.position.set(p[0], p[1] + (kieu === 2 ? .05 : .15) * Math.sin(i + k * 9), p[2]);
            m.rotation.set(Math.sin(k * 12 + i) * .22, ang, Math.cos(k * 10 + i) * .18);
            m.scale.set(Math.max(.001, .95 * env), Math.max(.001, .95 * env), Math.max(.001, (1.15 + .55 * k) * env));
          });
          // Phun mưa mực xanh-đen (hoặc muối biển trắng-xanh cho Một Nắng) hướng sang từng địch
          if (Math.random() < .85) {
            const tgt = ds[(Math.random() * ds.length) | 0], pT = tgt.noi('tam').toArray();
            giotMuc(H, p, [(pT[0] - p[0]) * 2.1 + h2R(-.9, .9), h2R(1.2, 2.8), (pT[2] - p[2]) * 2.1 + h2R(-.9, .9)],
              .1, kieu === 2 ? '#1f7fd4' : '#0f1c32', kieu === 2 ? '#fff4d6' : '#42c4ff', .42);
          }

          // Kích trúng tuần tự từng mục tiêu khi làn mực quét qua!
          tt.forEach((q, idx) => {
            if (da.has(q) || k < .32 + idx * .18) return;
            da.add(q);
            const pQ = q.noi('tam').toArray();
            nuocVo(H, pQ, 1.32, 1);
            vungMuc(H, pQ, 1.35, 1.7, '#0f1e36', '#2aa4f0');
            // Đám mây mực đậm cay mắt quanh mặt địch!
            khoiMuc(H, [pQ[0], pQ[1] + .28, pQ[2]], 5, {
              mau: '#101a2e', mau2: kieu === 2 ? '#d8f6ff' : '#3298e8', r: .68, to: .92, op: .76, len: .65, l: .95
            });
            if (kieu === 2 && H.L) {
              // Hạt tinh thể muối biển lấp lánh làm cay mắt!
              for (let j = 0; j < 5; j++) H.L.h('tinh', pQ, [h2R(-2.2, 2.2), h2R(1.2, 2.6), h2R(-2.2, 2.2)], { w: .09, h: .14, g: 8, l: .5, mau: '#d8f6ff', mau2: '#ffffff', xoay: h2R(-10, 10) });
            }
            H.vet(pQ, [a.s, (idx - 1) * .35, 0], kieu === 1 ? '#ff5538' : '#2ea8f8', { to: 1.05 });
            cam.rung(.1);
            const vt = c.nhat && c.nhat.length ? c.nhat.indexOf(q) : ds.indexOf(q);
            tr.push(c.trung(vt < 0 ? undefined : Math.max(vt, idx)));
          });
        });
        a.ng[1] = 0;
        if (S.lanDien !== lan) return;
        for (let i = 0; i < ds.length; i++) if (!da.has(ds[i])) tr.push(c.trung(i));
        for (const m of tuas) m.scale.setScalar(.001);
        for (const bM of butL) if (bM) bM.scale.setScalar(.001);
        if (vongGio) vongGio.scale.setScalar(.001);

        a.ve(220, 'back');
        await Promise.all([a.veNha(300, .42), ...tr]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 4. MÚA BÚT (CHIÊU CUỐI của Mực Nghiên & Mực Ông Đồ — 1 mục tiêu + Kết liễu <50% HP)
    // Kịch bản 3 hồi hoành tráng, khác biệt hoàn toàn giữa Mực Nghiên (0) và Mực Ông Đồ (1):
    //  - Hồi 1 (Cận cảnh tụ mực):
    //      * Mực Nghiên: xoáy nước mực quanh nghiên, gọi cây Đại Bút (dc_but) trồi lên từ nghiên!
    //      * Mực Ông Đồ: cặp liễn đỏ tung bay, triệu hồi 2 Cuộn Câu Đối Khổng Lồ (dc_giaydo × 2) dựng hai bên, song bút vẽ vòng mực-vàng!
    //  - Hồi 2 (Vũ điệu thư pháp 3 nét xuyên mục tiêu):
    //      * Mực Nghiên: phóng zích-zắc 3 góc (trái -> phải -> trên cao) khắc 3 dải nét mực 3D rực sáng cắt chéo qua người địch!
    //      * Mực Ông Đồ: dựng cặp Câu Đối kẹp 2 bên hông địch rồi lướt múa song bút khắc 3 đại nét xanh-son rực lửa quanh địch!
    //  - Hồi 3 (Đại Bút Giáng Lâm & Đóng Ấn Triện):
    //      * Lao vọt từ trên cao với cây Đại Bút khổng lồ giáng sập thẳng xuống đầu địch!
    //      * Đóng Ấn Triện Đỏ-Vàng khổng lồ (geoTrien) xuống sàn + phun cột sóng mực xanh ngọc bùng trời! (Mục tiêu <50% máu: thêm chớp kết liễu đỏ-vàng rực rỡ!)
    // =========================================================================
    async muabut(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = [], kieu = dangMuc(a), C = layCache();
      c.va = false; a.nghiK = 0;
      const ketLieu = q && q.u && q.u.max > 0 && (q.u.hp / q.u.max) < .52;
      try {
        const w = a.huongToi(q), wd = gan(a.yaw, w), f = w * RAD;
        const pQ = q.noi('tam').toArray(), qNha = [q.nha.x, 0, q.nha.z];

        // --- HỒI 1: CẬN CẢNH KHAI BÚT TỤ MỰC (520ms) ---
        S.toi(.82, 300);
        cam.canh({ con: a, xa: 5.8, goc: a.side ? -68 : 26, cao: 11, y: .22 }, 360);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 160);
        vungMuc(H, a.noi('chan').toArray(), 2.1, 2.2, '#0e1e38', '#42c4ff');

        const daiBut = taoDC(S, 'dc_but', ms);
        const doi1 = kieu === 1 ? taoDC(S, 'dc_giaydo', ms) : null;
        const doi2 = kieu === 1 ? taoDC(S, 'dc_giaydo', ms) : null;
        const vongTu = taoVat(S, C.geoVongNang, C.matVongNuoc, ms);

        if (kieu === 0) {
          // Mực Nghiên nhún sâu rồi vọt bật, kéo cây Đại Bút đất nặn sáng rực từ lòng nghiên lên trời!
          a.dong({ goc: bep(.76), than: { p: [0, -.24, 0] }, tayT: { r: [-70, 0, 62] }, tayP: { r: [-70, 0, -62] } }, 200);
        } else {
          // Mực Ông Đồ múa song bút dựng cặp câu đối hai bên đầy uy nghi!
          a.dong({
            goc: bep(.86), than: { r: [-14, 0, 0] }, dau: { r: [-10, 0, 0] }, rau: { r: [-16, 0, 0] },
            tayT: { r: [-68, -24, 58] }, but: { r: [-26, 0, -24], s: 1.4 },
            tayP: { r: [-68, 24, -58] }, but2: { r: [-26, 0, 24], s: 1.4 },
            lienT: { r: [24, -30, 32], s: 1.25 }, lienP: { r: [24, 30, -32], s: 1.25 }
          }, 240, 'back');
        }

        await H._chay(480, (t, k) => {
          if (S.lanDien !== lan) return;
          const p = a.noi('dinh').toArray(), e = hiBat(k);
          if (daiBut) {
            daiBut.position.set(p[0], hiL(.1, p[1] + .55, e), p[2]);
            daiBut.rotation.set(.2, f + k * 6.28, .35 * Math.sin(k * 9));
            daiBut.scale.setScalar(Math.max(.001, 1.55 * e));
          }
          if (vongTu) {
            vongTu.position.set(a.nha.x, .18 + k * .65, a.nha.z);
            vongTu.rotation.set(0, k * 8, 0);
            vongTu.scale.setScalar(Math.max(.001, 1.35 * (1 - k * .35)));
          }
          if (doi1 && doi2) {
            const sx = Math.cos(f) * 1.18, sz = -Math.sin(f) * 1.18;
            doi1.position.set(a.nha.x + sx, hiL(-1.1, .05, e), a.nha.z + sz);
            doi1.rotation.set(0, f, .08); doi1.scale.setScalar(Math.max(.001, 1.42 * e));
            doi2.position.set(a.nha.x - sx, hiL(-1.1, .05, e), a.nha.z - sz);
            doi2.rotation.set(0, f, -.08); doi2.scale.setScalar(Math.max(.001, 1.42 * e));
          }
          if (Math.random() < .7) {
            tanHat(H, [a.nha.x, .55, a.nha.z], kieu === 1 ? ['#2498eb', '#ff5538'] : ['#2498eb', '#d8f6ff'], 2, { r: 1.1, v: .4, len: 2.2, cuon: 6 });
          }
        });
        if (S.lanDien !== lan) return;
        vongTu.scale.setScalar(.001);
        chopDen(H, a.noi('dinh').toArray(), '#48c6ff', 20, 320);

        // --- HỒI 2: VŨ ĐIỆU 3 NÉT THƯ PHÁP CHÉM QUANH MỤC TIÊU (740ms) ---
        cam.canh({ nhin: [q.nha.x, 1.1, q.nha.z], bo: [a, q], xa: 8.2, goc: a.side ? -34 : -24, cao: 16 }, 380);
        // Nếu là Mực Ông Đồ: dịch chuyển cặp Câu Đối Khổng Lồ sang đứng sừng sững hai bên kẹp chặt địch!
        const sx = Math.cos(f), sz = -Math.sin(f);
        if (doi1 && doi2) {
          doi1.position.set(q.nha.x + sx * 1.25, .05, q.nha.z + sz * 1.25); doi1.rotation.set(0, f, .06);
          doi2.position.set(q.nha.x - sx * 1.25, .05, q.nha.z - sz * 1.25); doi2.rotation.set(0, f, -.06);
        }

        // 3 điểm múa bút quanh địch (trái -> phải -> bật vọt đỉnh trời) + 3 dải nét bút 3D lưu lại trong không trung!
        const d1 = { x: q.nha.x - Math.sin(f) * 1.1 + sx * 1.15, z: q.nha.z - Math.cos(f) * 1.1 + sz * 1.15 };
        const d2 = { x: q.nha.x - Math.sin(f) * 1.1 - sx * 1.15, z: q.nha.z - Math.cos(f) * 1.1 - sz * 1.15 };
        const d3 = { x: q.nha.x - Math.sin(f) * .85, z: q.nha.z - Math.cos(f) * .85 };
        const netMeshes = [
          taoVat(S, C.geoNet[0], C.matNet[0], ms),
          taoVat(S, C.geoNet[1], C.matNet[kieu === 1 ? 2 : 1], ms),
          taoVat(S, C.geoNet[2], C.matNet[kieu === 1 ? 3 : 0], ms),
        ];

        // Nét 1: Lướt cánh trái chém nét Phẩy xanh lam!
        a.dong({ goc: bep(1.14), than: { r: [18, -32, -12] }, tayT: { r: [-30, 38, 62] }, tayP: { r: [24, -22, -48] } }, 120);
        await a.di({ x: d1.x, z: d1.z, y: .45, yaw: a.huongToi(q) }, 210, { cao: .45, ease: 'out' });
        if (S.lanDien !== lan) return;
        netMeshes[0].position.set(pQ[0], pQ[1] + .25, pQ[2]);
        netMeshes[0].rotation.set(.15, f + .25, .28);
        netMeshes[0].scale.setScalar(1.35);
        H.vet(pQ, [a.s, -.55, 0], '#2ea8f8', { to: 1.35 });
        giotMuc(H, pQ, [sx * 2.5, 2.2, sz * 2.5], .11);
        q.loe(.28, 130); cam.rung(.08);

        // Nét 2: Xẹt ngang sang cánh phải chém nét Mác mực đen / son đỏ!
        a.dong({ goc: bep(1.16), than: { r: [20, 36, 14] }, tayT: { r: [36, -34, 18] }, tayP: { r: [-34, 34, -64] } }, 120);
        await H._chay(230, (t, k) => {
          if (S.lanDien !== lan) return;
          a.g.position.set(hiL(d1.x, d2.x, k), .45 + Math.sin(k * Math.PI) * .55, hiL(d1.z, d2.z, k));
          a.yaw = a.huongToi(q);
          if (daiBut) {
            const p = a.noi('tam');
            daiBut.position.set(p.x, p.y + .45, p.z);
            daiBut.rotation.set(.4, f + k * 7, 1.1);
            daiBut.scale.setScalar(1.65);
          }
          if (Math.random() < .8) giotMuc(H, a.noi('tam').toArray(), [h2R(-1.8, 1.8), h2R(.8, 2.2), h2R(-1.8, 1.8)], .09, kieu === 1 ? '#d9281e' : '#122238', '#42c4ff', .35);
        });
        if (S.lanDien !== lan) return;
        netMeshes[1].position.set(pQ[0], pQ[1] + .15, pQ[2]);
        netMeshes[1].rotation.set(-.18, f - .2, -.32);
        netMeshes[1].scale.setScalar(1.4);
        H.vet(pQ, [-a.s, -.55, 0], kieu === 1 ? '#ff4d36' : '#0f1e38', { to: 1.4, lat: 1 });
        q.loe(.35, 130); cam.rung(.1);

        // Nét 3: Bật vọt lên không trung trên đầu địch vạch nét Ngang rực sáng + giơ Đại Bút khổng lồ!
        a.dong({
          goc: bep(1.2), than: { r: [-22, 0, 0] }, dau: { r: [-12, 0, 0] },
          tayT: { r: [-84, 0, 44] }, tayP: { r: [-84, 0, -44] }
        }, 160, 'back');
        await H._chay(270, (t, k) => {
          if (S.lanDien !== lan) return;
          a.g.position.set(hiL(d2.x, d3.x, k), hiL(.45, 2.25, hiMem(k)), hiL(d2.z, d3.z, k));
          a.yaw = a.huongToi(q);
          a.ng[0] = -26 * Math.sin(k * Math.PI);
          if (daiBut) {
            daiBut.position.set(a.g.position.x, a.g.position.y + .95, a.g.position.z);
            daiBut.rotation.set(0, f + k * 6.28, Math.PI); // chổng ngòi bút khổng lồ cắm thẳng xuống đầu địch!
            daiBut.scale.setScalar(1.65 + .6 * k);
          }
        });
        a.ng[0] = 0;
        if (S.lanDien !== lan) return;
        netMeshes[2].position.set(pQ[0], pQ[1] + .48, pQ[2]);
        netMeshes[2].rotation.set(.1, f, 0);
        netMeshes[2].scale.setScalar(1.45);
        loaSang(H, [a.g.position.x, a.g.position.y + .8, a.g.position.z], ['#48c6ff', '#ffffff'], 1.15, 220);

        // --- HỒI 3: ĐẠI BÚT GIÁNG SẬP & ĐÓNG ẤN TRIỆN KẾT LIỄU! (200ms giáng + 480ms nổ & rút) ---
        a.dong({ goc: bep(.82), than: { r: [38, 0, 0] }, tayT: { r: [52, 0, 12] }, tayP: { r: [52, 0, -12] } }, 140, 'in');
        await H._chay(170, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = k * k;
          a.g.position.set(d3.x, hiL(2.25, .15, e), d3.z);
          if (daiBut) {
            daiBut.position.set(q.nha.x, hiL(3.35, .12, e), q.nha.z);
            daiBut.rotation.set(0, f, Math.PI);
            daiBut.scale.setScalar(2.25);
          }
        });
        if (S.lanDien !== lan) return;

        // KHOẢNH KHẮC ĐÓNG ẤN: Khựng hình (hit-stop) + Ấn Triện Đỏ-Vàng (mặt sân + nổi giữa không!) + 3 Dải Rồng Mực Xoắn Ốc bùng trời!
        S.chamLai(.18, 130);
        cam.rung(ketLieu ? .24 : .2);
        if (S.canh && S.canh.gach) S.canh.gach(q.nha.x, q.nha.z, 1.35);

        const trien = taoVat(S, C.geoTrien, C.matTrien, ms);
        const trienAir = taoVat(S, C.geoTrienAir, C.matTrien, ms);
        const xoans = [
          taoVat(S, C.geoXoan[0], C.matCot, ms),
          taoVat(S, C.geoXoan[1], C.matCotCore, ms),
          taoVat(S, C.geoXoan[2], kieu === 1 || ketLieu ? C.matCotRed : C.matCot, ms),
        ];
        trien.position.set(q.nha.x, .065, q.nha.z); trien.rotation.y = f;
        trienAir.position.set(pQ[0], pQ[1] + .58, pQ[2]); trienAir.lookAt(cam.c.position);
        for (const xm of xoans) xm.position.set(q.nha.x, 0, q.nha.z);

        nuocVo(H, pQ, ketLieu ? 2.05 : 1.75, 1);
        vungMuc(H, qNha, 2.35, 2.5, '#0c1830', '#3cbdff');
        H.vong(pQ, '#2498eb', 2.4, { dung: 1, ms: 420, gan: .22 });
        H.vong([q.nha.x, pQ[1] + .3, q.nha.z], ketLieu ? '#ff3a24' : '#ffe268', 1.85, { dung: 1, ms: 340, gan: .28 });
        loaSang(H, pQ, ketLieu ? ['#ff3a24', '#ffe474'] : ['#38c0ff', '#ffffff'], ketLieu ? 1.7 : 1.35, 340);
        chopDen(H, pQ, ketLieu ? '#ff5538' : '#4ecaff', ketLieu ? 28 : 22, 420);
        tiaNo(H, pQ, ketLieu ? ['#ff4526', '#ffe474'] : ['#2498eb', '#ffffff'], ketLieu ? 16 : 11, { v: 7.5, g: 3, to: 1.25 });
        khoiMuc(H, [q.nha.x, .45, q.nha.z], 7, { mau: '#101d34', mau2: '#42c4ff', r: 1.25, to: 1.25, op: .68, len: 1.1 });

        const tr = c.trung();

        // 3 dải rồng mực xoắn ốc cuộn vút lên + Ấn Triện Đỏ-Vàng đóng rực rỡ + 3 nét bút vỡ bung!
        await H._chay(520, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = hiBat(Math.min(1, k * 2.8));
          const fade = k > .62 ? Math.max(0, 1 - (k - .62) / .38) : 1;
          trien.scale.setScalar(Math.max(.001, (ketLieu ? 1.35 : 1.18) * e * fade));
          trienAir.lookAt(cam.c.position);
          trienAir.scale.setScalar(Math.max(.001, (ketLieu ? 1.25 : 1.05) * e * (k > .55 ? Math.max(0, 1 - (k - .55) / .45) : 1)));
          const cH = Math.max(.001, (.45 + 1.15 * Math.sin(Math.min(1, k * 1.35) * Math.PI)) * fade);
          xoans.forEach((xm, idx) => {
            const radS = Math.max(.001, (1.0 + .42 * k) * fade);
            xm.scale.set(radS, cH * (1 + idx * .08), radS);
            xm.rotation.y = (idx % 2 ? -1 : 1) * k * 9.5 + idx * 2.1;
          });
          netMeshes.forEach((m, i) => {
            const sc = Math.max(.001, 1.4 * (1 + .4 * k) * (1 - k));
            m.scale.setScalar(sc);
            m.position.y = pQ[1] + .25 + k * (.6 + i * .35);
          });
          if (daiBut) daiBut.scale.setScalar(Math.max(.001, 2.25 * (1 - k)));
          if (doi1) doi1.scale.setScalar(Math.max(.001, 1.42 * fade));
          if (doi2) doi2.scale.setScalar(Math.max(.001, 1.42 * fade));
        });
        if (S.lanDien !== lan) return;

        S.toi(0, 380);
        const vc = cam.ve(480);
        a.ve(240, 'back');
        await Promise.all([a.veNha(380, .65), tr, vc]);
      } finally { don(S, ms); await ve(c, lan); }
    },

    // =========================================================================
    // 5. NƯỚNG THƠM LỪNG (CHIÊU CUỐI ĐỘC NHẤT của Mực Một Nắng — AoE cả 3 địch + giữ 20 nộ)
    // Độc bản 100% đậm chất Mực Một Nắng phơi nắng biển & nướng than thơm lừng:
    //  - Hồi 1 (Cận cảnh "Bật Nắng Một Nắng"): kính râm loé sáng, mặt trời sau giàn phơi phồng to xoay điên cuồng + gọi thêm mặt trời đất nặn khổng lồ treo đỉnh đầu!
    //  - Hồi 2 (Dựng Bếp Than & Vỉ Nướng Giữa Sân): bếp than hồng (dc_bepthan) & vỉ nướng lớn (dc_vinuong) trồi rực rỡ trước mặt đội địch, Mực nhảy lên vung quạt nan điên cuồng quạt 6 nhịp tạo bão sóng nhiệt-nước biển!
    //  - Hồi 3 (Khói Thơm Cuộn Biển & Thu 20 Nộ): làn khói nướng vàng-kem pha ánh xanh nước biển quật tuần tự cả 3 địch, tia than-muối nổ rôm rả rồi kéo luồng nộ vàng-xanh về nạp thẳng vào mặt trời nhỏ sau lưng Mực!
    // =========================================================================
    async nuongmuc(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = [], C = layCache();
      c.va = false; a.nghiK = 0;
      try {
        const g = tam(ds), w = a.huongToi(g), wd = gan(a.yaw, w), f = w * RAD;
        const sx = Math.cos(f), sz = -Math.sin(f);
        // Vị trí bếp than & vỉ nướng: ngay trước hàng đội địch để quạt gió thổi khói thẳng sang cả 3 con!
        const grill = [hiL(a.nha.x, g.x, .58), 0, hiL(a.nha.z, g.z, .58)];
        const fanPos = { x: hiL(a.nha.x, g.x, .24), z: hiL(a.nha.z, g.z, .24), yaw: wd };

        // --- HỒI 1: CẬN CẢNH "BẬT NẮNG MỘT NẮNG" (520ms) ---
        S.toi(.76, 300);
        cam.canh({ con: a, xa: 6.0, goc: a.side ? -68 : 26, cao: 11, y: .25 }, 360);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 160);
        a.dong({
          goc: bep(.86), than: { r: [-14, -18, 0] }, dau: { r: [-16, 16, 0] },
          tayT: { r: [-38, -28, 66] }, quat: { r: [-18, -24, 34], s: 1.38 },
          tayP: { r: [-28, 18, -62] }, gian: { r: [-12, 0, 0], s: 1.15 }
        }, 220, 'back');

        const matTroi = taoDC(S, 'dc_mattroi', ms);
        const vongNang = taoVat(S, C.geoVongNang, C.matVongNang, ms);
        const vongNuoc = taoVat(S, C.geoVongNang, C.matVongNuoc, ms);

        await H._chay(460, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = hiBat(k), p = a.noi('dinh').toArray();
          a.dat({ nang: { r: [0, 0, -k * 900], s: 1 + 1.05 * e } });
          if (matTroi) {
            matTroi.position.set(p[0], hiL(p[1], p[1] + 1.05, e), p[2]);
            matTroi.rotation.set(0, f, -k * 8.5);
            matTroi.scale.setScalar(Math.max(.001, 2.55 * e));
          }
          if (vongNang) {
            vongNang.position.set(a.nha.x, .35 + k * .9, a.nha.z);
            vongNang.rotation.set(0, k * 6, 0);
            vongNang.scale.setScalar(Math.max(.001, 1.15 + .55 * k));
          }
          if (vongNuoc) {
            vongNuoc.position.set(a.nha.x, .16 + k * .45, a.nha.z);
            vongNuoc.rotation.set(0, -k * 7, 0);
            vongNuoc.scale.setScalar(Math.max(.001, 1.45 * e));
          }
          if (Math.random() < .65) tanHat(H, [a.nha.x, .9, a.nha.z], ['#2498eb', '#ffd24c'], 2, { r: 1.0, v: .5, len: 2.0, cuon: 5 });
        });
        if (S.lanDien !== lan) return;
        loaSang(H, [a.nha.x, a.diem.cao + 1.0, a.nha.z], ['#ffd24c', '#ffffff'], 1.25, 280);
        chopDen(H, [a.nha.x, 2.2, a.nha.z], '#ffbe48', 22, 360);

        // --- HỒI 2: DỰNG BẾP THAN & VỈ NƯỚNG GIỮA SÂN + QUẠT BÃO KHÓI THƠM! ---
        cam.canh({ nhin: [(a.nha.x + g.x) / 2, 1.05, (a.nha.z + g.z) / 2], bo: [a, ...ds], xa: 10.6, goc: a.side ? -38 : -30, cao: 18 }, 420);
        const bepThan = taoDC(S, 'dc_bepthan', ms);
        const viNuong = taoDC(S, 'dc_vinuong', ms);
        a.di({ x: fanPos.x, z: fanPos.z, y: 0, yaw: wd }, 240, { cao: .45, ease: 'out' });

        await H._chay(300, (t, k) => {
          if (S.lanDien !== lan) return;
          const e = hiBat(k);
          if (bepThan) { bepThan.position.set(grill[0], hiL(-.7, .02, e), grill[2]); bepThan.rotation.y = f; bepThan.scale.setScalar(Math.max(.001, 1.48 * e)); }
          if (viNuong) { viNuong.position.set(grill[0] + Math.sin(f) * .12, hiL(-.9, .02, e), grill[2] + Math.cos(f) * .12); viNuong.rotation.set(0, f, 0); viNuong.scale.setScalar(Math.max(.001, 1.18 * e)); }
          if (matTroi) { matTroi.position.set(hiL(a.nha.x, grill[0], k), hiL(2.7, 3.0, k), hiL(a.nha.z, grill[2], k)); matTroi.rotation.z -= .18; }
          vongNang.scale.setScalar(Math.max(.001, 1.7 * (1 - k)));
          vongNuoc.scale.setScalar(Math.max(.001, 1.45 * (1 - k)));
        });
        if (S.lanDien !== lan) return;
        if (H.luaLen) H.luaLen([grill[0], .52, grill[2]], 8, { r: .55, to: .85, len: 1.4, mau: '#ff7e22', mau2: '#ffe678' });
        vungMuc(H, grill, 1.9, 2.2, '#1a68b8', '#ffd86a');

        // --- HỒI 3: QUẠT NAN PHẤN KHÍCH 6 NHỊP THỔI SÓNG KHÓI THƠM BIỂN-VÀNG QUÉT CẢ 3 ĐỊCH (680ms) ---
        const tt = [...ds].sort((u, v) => ((u.nha.x - g.x) * sx + (u.nha.z - g.z) * sz) - ((v.nha.x - g.x) * sx + (v.nha.z - g.z) * sz));
        const tr = [], da = new Set();

        await H._chay(680, (t, k) => {
          if (S.lanDien !== lan) return;
          const sw = Math.sin(k * Math.PI * 6);
          // Mực Một Nắng nhún người quạt phành phạch cực vui mắt, mặt trời nhỏ quay tít!
          a.dat({
            goc: bep(.92 + .12 * Math.abs(sw)), than: { r: [10 + 10 * Math.abs(sw), sw * 34, sw * 10] },
            dau: { r: [-6, -sw * 18, 0] },
            tayT: { r: [10 + sw * 34, 14 + sw * 46, 36 - sw * 28] },
            quat: { r: [sw * 42, sw * 52, 18 - sw * 34], s: 1.55 },
            tayP: { r: [-20, -sw * 24, -52] }, gian: { r: [0, 0, -sw * 10] },
            nang: { r: [0, 0, -900 - k * 1400], s: 2.0 }
          });
          if (matTroi) { matTroi.rotation.set(0, f, -k * 14); matTroi.scale.setScalar(2.55 + .22 * Math.sin(k * 18)); }
          if (viNuong) { viNuong.position.y = .02 + Math.abs(Math.sin(k * 24)) * .05; viNuong.rotation.z = Math.sin(k * 24) * .04; }

          // Sóng gió nhiệt + khói nướng thơm lừng (kem-vàng pha xanh nước biển!) cuộn từ vỉ nướng tràn sang 3 địch!
          const curX = hiL(grill[0], g.x, k), curZ = hiL(grill[2], g.z, k);
          if (vongNuoc) {
            vongNuoc.position.set(curX, .85 + Math.sin(k * 12) * .15, curZ);
            vongNuoc.rotation.set(.32, f, k * 8);
            vongNuoc.scale.setScalar(Math.max(.001, (1.1 + 1.8 * k) * (1 - k * .35)));
          }
          if (vongNang) {
            vongNang.position.set(curX, 1.15, curZ);
            vongNang.rotation.set(-.28, f, -k * 9);
            vongNang.scale.setScalar(Math.max(.001, (.85 + 1.65 * k) * (1 - k * .35)));
          }
          if (Math.random() < .88) {
            const tgt = ds[(Math.random() * ds.length) | 0], pT = tgt.noi('tam').toArray();
            if (H.L) {
              // Luồng khói thơm lừng mềm mại bay sang đội địch
              H.L.h('khoi', [grill[0] + h2R(-.5, .5), .85 + h2R(0, .4), grill[2] + h2R(-.5, .5)],
                [(pT[0] - grill[0]) * 1.9 + h2R(-.7, .7), h2R(.7, 1.8), (pT[2] - grill[2]) * 1.9 + h2R(-.7, .7)],
                { w: h2R(.45, .75), lon: [.55, 1.5], l: .65, mau: Math.random() < .45 ? '#38b2f0' : '#ffcf70', mau2: '#fff8e2', cong: .22, op: .68 });
              // Giọt dầu-nước biển & tia than vàng rực bắn xèo xèo!
              H.L.h('giot', [grill[0], .95, grill[2]],
                [(pT[0] - grill[0]) * 2.2 + h2R(-1, 1), h2R(1.2, 2.8), (pT[2] - grill[2]) * 2.2 + h2R(-1, 1)],
                { w: .1, h: .22, keo: 1, g: 8, l: .45, mau: Math.random() < .6 ? '#2498eb' : '#ff9826', mau2: '#fff8d6', cong: .35 });
            }
          }

          // Kích nổ trúng tuần tự cả 3 mục tiêu khi sóng khói thơm trùm qua!
          tt.forEach((q, idx) => {
            if (da.has(q) || k < .34 + idx * .19) return;
            da.add(q);
            const pQ = q.noi('tam').toArray();
            nuocVo(H, pQ, 1.48, 1);
            khoiMuc(H, [pQ[0], pQ[1] + .2, pQ[2]], 6, { mau: '#e8a846', mau2: '#fff6da', r: .85, to: 1.1, op: .72, len: 1.2, l: 1.0 });
            tiaNo(H, pQ, ['#ffd24c', '#42c4ff'], 9, { v: 6.2, g: 3, to: 1.1 });
            H.vong(pQ, '#42c4ff', 1.65, { dung: 1, ms: 320, gan: .22 });
            chopDen(H, pQ, '#ffd068', 18, 280);
            cam.rung(.13);
            const vt = c.nhat && c.nhat.length ? c.nhat.indexOf(q) : ds.indexOf(q);
            tr.push(c.trung(vt < 0 ? undefined : Math.max(vt, idx)));
          });
        });
        if (S.lanDien !== lan) return;
        for (let i = 0; i < ds.length; i++) if (!da.has(ds[i])) tr.push(c.trung(i));

        S.chamLai(.28, 95);
        // Kéo luồng ánh vàng-xanh từ bếp nướng về mặt trời nhỏ sau lưng Mực (thể hiện giữ lại +20 nộ!)
        const giuNo = hutNo(c, lan, [grill[0], 1.1, grill[2]], [a.nha.x, a.diem.cao * .85, a.nha.z], 360, ['#ffd24c', '#48c6ff'], ms);

        // Thu bếp than, vỉ nướng, mặt trời lớn gọn gàng
        const donDaoCu = H._chay(240, (t, k) => {
          if (S.lanDien !== lan) return;
          const sc = Math.max(.001, 1 - k);
          if (bepThan) bepThan.scale.setScalar(1.48 * sc);
          if (viNuong) viNuong.scale.setScalar(1.28 * sc);
          if (matTroi) matTroi.scale.setScalar(2.55 * sc);
          if (vongNang) vongNang.scale.setScalar(.001);
          if (vongNuoc) vongNuoc.scale.setScalar(.001);
        });

        S.toi(0, 380);
        const vc = cam.ve(480);
        a.ve(240, 'back');
        await Promise.all([a.veNha(340, .48), ...tr, giuNo, donDaoCu, vc]);
      } finally { don(S, ms); await ve(c, lan); }
    },
  };
})();
