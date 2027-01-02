// Phép thử spam chiêu 3D thật (WebGL2): đảm bảo khi spam chiêu liên tục trong xem trước (Xem3D) và ngắt/thoát/chuyển lượt trong trận (Fight3),
// không bao giờ sót đạo cụ (dc_* / InstancedMesh), không sót sóng/cột lửa/sét keoDai, không kẹt trạng thái (dangDanh/banDien/ng/lat), máy quay êm mượt và không lỗi.
const fs = require('fs'), path = require('path'), { moGame } = require('../../dao-la-3d/test/ghep_gia.cjs');
let ok = 0, hong = 0;
const T = (ten, d, ct = '') => { if (d) ok++; else { hong++; console.log('HỎNG:', ten, ct); } };

(async () => {
  const sv = fs.readFileSync(__dirname + '/v4/save_het.json', 'utf8');
  const t = await moGame({ w: 926, h: 418, dpr: 1, ve: 'khong', luu: sv });
  try {
    await t.nhip(250);
    // ghep_gia chỉ gắn headless-gl cho canvas #san và #thu3d, tắt Dao3D ngoài bản đồ để tập trung kiểm tra Xem3D & Fight3
    t.lay(`if (typeof Dao3D !== 'undefined') Dao3D.hong = 9;`);

    // ===== Phần 1: Spam liên tục trong Xem3D (các loài dùng đạo cụ dc_*: nem, roi, chay 12 con InstancedMesh, cam, dung, dua, và DIEN2 thoiloi/coc) =====
    // Mở trang chi tiết con mocau (có chintrau 12 con bò+trâu InstancedMesh + các chiêu quạt mo/gàu...)
    const thuSpam = [
      ['mocau', 2],   // chintrau (12 InstancedMesh), keomo (dua), phephay (cam), quatnguoc (cam)
      ['heo', 0],     // DIEN.heo (uimom, boong, lanlongloc, dapheo)
      ['thoiloi', 0], // DIEN2.thoiloi (nhaytrieu, songbuom - keoDai V.song + songDat)
      ['coc', 0],     // DIEN2.coc (trongtroi - dangDanh + set2 keoDai)
      ['chuoi', 1],   // nemvo (nem), votron (dung), quatla (cam), rungbuong (roi)
      ['cualo', 0],   // DIEN.cualo (cotLua keoDai V.cot)
    ];

    for (const [id, f] of thuSpam) {
      t.lay(`go(new Detail('${id}', null, { f: ${f}, lv: 25 }))`);
      await t.doi(`typeof Xem3D !== 'undefined' && Xem3D.san() && Xem3D.S && Xem3D.S.san && Xem3D.S.id === '${id}'`, 12000);
      await t.nhip(120);
      const gocSoCon = t.lay('SAN_.s.children.length');
      const gocNgoai = t.lay('SAN_.hieu.ngoai.length');

      // Spam 16 lần liên tiếp với khoảng nghỉ ngắn 35..110ms (ngắt đúng lúc đạo cụ đang bay / đàn bò trâu đang chạy / sóng đang cuộn)
      const nhay = [45, 75, 110, 35, 90, 60, 140, 50, 85, 40, 120, 55, 95, 70, 130, 65];
      let giatCam = 0;
      for (let k = 0; k < nhay.length; k++) {
        const idx = k % 4;
        const camTruoc = t.lay('Object.assign({}, SAN_.cam.a)');
        t.lay(`scr.thuChieu(${idx})`);
        await t.nhip(17);
        const camSau = t.lay('Object.assign({}, SAN_.cam.a)');
        // Kiểm tra camera không nhảy cóc > 25 độ trong 1 khung hình lúc vừa spam cắt chiêu
        const dg = Math.abs(((camSau.goc - camTruoc.goc) % 360 + 540) % 360 - 180);
        if (dg > 25) giatCam++;
        await t.nhip(nhay[k]);
      }

      // Chờ chiêu cuối cùng trong loạt spam diễn xong hoàn toàn (tối đa 4.5s)
      // con còn dính trạng thái (Lộng gió, Ướt...) thì vẫn thả hạt đều: đó là cảnh của trạng thái, không phải đồ sót của chiêu
      await t.doi('SAN_.dangDien === 0 && (!SAN_.hieu.ban || SAN_.hieu.nong <= 0 && SAN_.hieu.so === 0 && SAN_.cons.some(c => Object.keys(c.u.fx).length))', 6000);
      await t.nhip(700); // chờ luôn timer thu hình nhân rơm về idle
      for (let i = 0; i < 160 && t.lay('SAN_.vatTam.size'); i++) await t.khung(16.7); // lúc rảnh máy vẽ trước hai mặt sóng ở ngoài màn rồi tự dọn sau 130 khung (amSong), đồ sót thật thì nằm lại mãi

      const kq = t.lay(`(() => {
        const N = SAN_, H = N.hieu;
        const chinh = N.cons.find(c => !c.u.side && !c.u.rom);
        const lechNha = chinh ? Math.hypot(chinh.g.position.x - chinh.nha.x, chinh.g.position.y, chinh.g.position.z - chinh.nha.z) : 99;
        const lechNg = chinh ? Math.hypot(chinh.ng[0], chinh.ng[1], chinh.ng[2]) : 99;
        const lechLat = chinh ? Math.hypot(chinh.lat.position.x, chinh.lat.position.y, chinh.lat.position.z) : 99;
        const khoCon = Object.values(H.kho).reduce((s, im) => s + im.count, 0);
        const voCon = H.V ? [H.V.non, ...H.V.cot, H.V.song].filter(m => m.visible).length : 0;
        const ngoaiTam = H.ngoai ? H.ngoai.filter(fn => fn._tam).length : 0;
        return {
          vatTam: N.vatTam ? N.vatTam.size : -1,
          soCon: N.s.children.length,
          ngoai: H.ngoai ? H.ngoai.length : 0,
          ngoaiTam,
          khoCon,
          voCon,
          toi: N.toi_ || 0,
          dangDanh: chinh ? (chinh.dangDanh || 0) : -1,
          banDien: chinh ? (chinh.banDien || 0) : -1,
          lechNha, lechNg, lechLat,
        };
      })()`);

      T(`Xem3D [${id}] spam 16 lần: vatTam rỗng (=0)`, kq.vatTam === 0, `vatTam=${kq.vatTam}`);
      T(`Xem3D [${id}] spam 16 lần: không sót mesh trên SAN.s`, kq.soCon === gocSoCon, `sau=${kq.soCon} goc=${gocSoCon}`);
      T(`Xem3D [${id}] spam 16 lần: không sót keoDai (_tam=0), không sót V.cot/V.song`, kq.ngoaiTam === 0 && kq.ngoai === gocNgoai && kq.voCon === 0, JSON.stringify(kq));
      T(`Xem3D [${id}] spam 16 lần: thú về đúng chỗ, hết nghiêng/lệch, hết cờ dangDanh/banDien`, kq.lechNha < .06 && kq.lechNg < 1 && kq.lechLat < .03 && kq.dangDanh === 0 && kq.banDien === 0 && kq.toi < .02, JSON.stringify(kq));
      T(`Xem3D [${id}] spam 16 lần: camera không giật cóc khi cắt chiêu`, giatCam === 0, `giatCam=${giatCam}`);
    }

    // Kiểm tra cắt ngang đột ngột giữa chừng đàn 12 con (chintrau) ngay khi InstancedMesh vừa lên sân -> rời trang ngay lập tức
    t.lay(`go(new Detail('mocau', null, { f: 2, lv: 25 }))`);
    await t.doi(`Xem3D.san() && Xem3D.S && Xem3D.S.san && Xem3D.S.id === 'mocau'`, 10000);
    await t.nhip(60);
    t.lay('scr.thuChieu(3)'); // chiêu cuối / đàn bò trâu
    await t.nhip(650); // giữa lúc đàn đang chạy
    t.lay('SAN_.catDien()');
    const sauCat = t.lay(`({ vatTam: SAN_.vatTam.size, Lvis: SAN_.hieu.L.mesh.visible, Lcnt: SAN_.hieu.L.g.instanceCount, kho: Object.values(SAN_.hieu.kho).reduce((s, m) => s + m.count, 0), tam: SAN_.hieu.ngoai.filter(x => x._tam).length })`);
    T('catDien() giữa chừng đàn đạo cụ dọn sạch ngay trong 1 khung (vatTam=0, L=0, kho=0, tam=0)',
      sauCat.vatTam === 0 && !sauCat.Lvis && sauCat.Lcnt === 0 && sauCat.kho === 0 && sauCat.tam === 0, JSON.stringify(sauCat));

    // ===== Phần 2: Trong trận thật (Fight3) tốc độ cao + thoát giữa chiêu -> không sót đạo cụ sang trận sau =====
    t.lay(`S.opt.spd = 1.9; S.opt.auto = 1; S.own.mocau = Object.assign({ lv: 25, xp: 0, evo: 2, g: [null,null,null] }, S.own.mocau || {}, { evo: 2, lv: 25 }); S.own.chuoi = Object.assign({ lv: 25, xp: 0, evo: 1, g: [null,null,null] }, S.own.chuoi || {}, { evo: 1, lv: 25 }); S.own.thoiloi = Object.assign({ lv: 25, xp: 0, evo: 0, g: [null,null,null] }, S.own.thoiloi || {}, { evo: 0, lv: 25 }); S.team = ['mocau', 'chuoi', 'thoiloi']; go(tranMoi(0))`);
    await t.doi(`scr.constructor.name === 'Fight3' && SAN_.mo_ && !SAN_.xemThu && SAN_.cons.length >= 4`, 25000);
    await t.nhip(2800); // để trận đánh vài nhịp thật
    // Cắt giữa chừng bằng quit() như người chơi thoát trận đột ngột lúc đạo cụ/hiệu ứng đang tung
    t.lay('scr.quit()');
    const sauQuit0 = t.lay(`({ vatTam: SAN_.vatTam.size, vo: SAN_.hieu.V ? [SAN_.hieu.V.non, ...SAN_.hieu.V.cot, SAN_.hieu.V.song].filter(m => m.visible).length : 0, tam: SAN_.hieu.ngoai.filter(x => x._tam).length, Lhat: SAN_.hieu.L.hat.length, kho: Object.values(SAN_.hieu.kho).reduce((s, m) => s + m.count, 0) })`);
    T('Fight3.quit() giữa chiêu dọn sạch ngay lập tức mọi đạo cụ, hạt, vỏ sáng và keoDai',
      sauQuit0.vatTam === 0 && sauQuit0.vo === 0 && sauQuit0.tam === 0 && sauQuit0.Lhat === 0 && sauQuit0.kho === 0, JSON.stringify(sauQuit0));
    await t.nhip(220);
    const sauQuit1 = t.lay(`({ vatTam: SAN_.vatTam.size, vo: SAN_.hieu.V ? [SAN_.hieu.V.non, ...SAN_.hieu.V.cot, SAN_.hieu.V.song].filter(m => m.visible).length : 0, tam: SAN_.hieu.ngoai.filter(x => x._tam).length })`);
    T('sau Fight3.quit() 220ms không có đạo cụ hay sóng/cột lửa nào trồi muộn trở lại',
      sauQuit1.vatTam === 0 && sauQuit1.vo === 0 && sauQuit1.tam === 0, JSON.stringify(sauQuit1));

    // Vào lại trận mới ngay sau đó -> SAN.s sạch sẽ, không lỗi JS
    t.lay(`go(tranMoi(1))`);
    await t.doi(`scr.constructor.name === 'Fight3' && SAN_.mo_ && !SAN_.xemThu && SAN_.cons.length >= 4`, 25000);
    await t.nhip(1800);
    T('vào lại Fight3 ngay sau khi thoát giữa chiêu chạy mượt, không lỗi', t.D.loi.length === 0 && t.D.vuong.length === 0, t.D.loi.concat(t.D.vuong).join(' | '));
  } finally {
    t.dong();
  }
  console.log(`spam3d: ${ok} đạt, ${hong} hỏng`);
  process.exit(hong ? 1 : 0);
})();
