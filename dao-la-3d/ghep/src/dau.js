// ===== Đầu gói 3d/ma.js: chuyển động của sân 3D đánh dấu riêng (s3), để lúc rời trận chỉ bỏ đúng chúng, không đụng chuyển động của màn khác =====
const tw = (d, f, e, real) => { const n = anims.length, p = GOC_TW(d, f, e, real); if (anims[n]) anims[n].s3 = 1; return p; }, wait = d => tw(d, null, 'lin');
