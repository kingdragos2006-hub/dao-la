// bản vá đề nghị, chỉ để thử, không đụng src: VA=test/trang_va.cjs node test/trang.cjs ngat
module.exports = [
  // bỏ trận giữa chừng: xoá hẳn chuyển động của sân cũ, giữ chuyển động của lớp chữ
  ['src/khung.js', "KV.hd++; return tw(calm() ? 1 : d, f, e, real).then(", "KV.hd++; const p = tw(calm() ? 1 : d, f, e, real); anims[anims.length - 1].chu = 1; return p.then("],
  ['src/san3.js', "  nghi() { for", "  nghi() { anims = anims.filter(a => a.chu); this.tocK = 1; this.tocT = 0; for"],
  // Cóc Gõ Trống Trời: mây không về cỡ cũ
  ['src/dien_coc.js', "await wait(ds.length * 150 + 150); a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, 260); await Promise.all([a.ve(300), ...X]);", "await wait(ds.length * 150 + 150); a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, 260); await Promise.all([a.ve(300), ...X]); await a.dong({ may: {} }, 160, 'io');"],
  // Luỹ Tre che ba con cùng lúc cần 54 cánh sen
  ['src/hieu.js', "['sen', 30, 1]", "['sen', 60, 1]"],
];
