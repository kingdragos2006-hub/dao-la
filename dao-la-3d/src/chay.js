// ===== Khởi động, vòng khung hình duy nhất của trang, mất ngữ cảnh 3D =====
const GAME_2D = '../../dao-la/dist/index.html'; // game chính đã ghép trong kho này
// đường về game 2D: hiện một liên kết thật để bấm, vì khung xem không cho trang tự mở trang khác
function veGame2D() { const a = document.getElementById('ve2d'); if (!a) return; a.href = GAME_2D; a.hidden = false; }
const BOOT = s => { const b = document.querySelector('#boot span'); if (b) b.textContent = s; };
let mat3D = false; // máy vừa thu lại bộ nhớ hình
function datCo3D() { const c = khungCo(), cv = document.getElementById('san'); cv.style.width = c.w + 'px'; cv.style.height = c.h + 'px'; cv.style.transformOrigin = '0 0'; cv.style.transform = c.css; if (SAN.mo_) { SAN.dprMay = window.devicePixelRatio || 1; SAN.co(c.w, c.h); } }
function thuLai3D() { location.reload(); }

const NHIP = { cu: 0, ds: [], lam: 16.7, le: 0, tich: 0 }; // lam: máy làm tươi màn hình bao lâu một lần
function vong(t) {
  requestAnimationFrame(vong); if (document.hidden) { NHIP.cu = t; NHIP.tich = 0; return; } const d = t - NHIP.cu; NHIP.cu = t; if (!(d > 0)) return;
  if (d < 40) { NHIP.ds.push(d); if (NHIP.ds.length > 60) { NHIP.ds.sort((a, b) => a - b); NHIP.lam = NHIP.ds[30]; NHIP.ds = []; } }
  // màn 120 Hz thì vẽ cách một nhịp cho đỡ nóng: 60 hình một giây là đủ. Lúc đứng chờ thì vẽ thưa còn 30
  NHIP.tich += d; NHIP.le++; const dien = SAN.mo_ && !mat3D && !DOC && scr.name !== 'loi' && SAN.ban, bo = Math.max(1, Math.round((dien || khungCan() ? 16.6 : 33) / NHIP.lam)); if (NHIP.le < bo) return; const dt = NHIP.tich; NHIP.tich = 0; NHIP.le = 0; const b = Math.min(dt, 50);
  try { khungVe(t, b); } catch (e) { console.error(e); }
  if (!SAN.mo_ || mat3D || DOC || scr.name === 'loi') return; SAN.ghiKhung(dt, dien && scr.name === 'battle'); try { SAN.buoc(b); SAN.ve(); } catch (e) { vong.n = (vong.n || 0) + 1; if (vong.n < 4) vuong(e); }
}
async function chay() {
  if (chay.on) return; chay.on = true; const cv = document.getElementById('san'), nghi = () => new Promise(r => setTimeout(r, 0)); resize(); khungKhiDoi = datCo3D;
  BOOT('Đang nhào đất'); await nghi(); for (const k of Object.keys(LUOI)) { hinhLuoi(k); } BOOT('Đang dựng sân gốc đa'); await nghi();
  SAN.dprMay = window.devicePixelRatio || 1; let ok = false; try { ok = SAN.mo(cv); } catch (e) { console.error(e); }
  if (ok) { cv.addEventListener('webglcontextlost', e => { e.preventDefault(); mat3D = true; khungLoi('mat'); }); datCo3D(); BOOT('Đang mời thú ra sân'); await nghi(); try { SAN.ham(); } catch (e) { console.error(e); } }
  requestAnimationFrame(t => { NHIP.cu = t; requestAnimationFrame(vong); }); if (ok) await khungBoot(); else { const b = document.getElementById('boot'); if (b) b.remove(); khungLoi('webgl2'); Promise.all(['20px Dela', '600 20px "Be Vi"', '800 20px "Be Vi"'].map(f => document.fonts.load(f, 'Đảo ạ'))).then(khungBan, () => {}); }
}
chay();
