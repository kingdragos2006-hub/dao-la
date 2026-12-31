// ===== Khởi động, vòng khung hình, trộn bản lưu =====
function conflict() { const r = cloud.pend, d = s => 'qua ' + s.clear + '/' + STAGES.length + ' ải, ' + (s.tang ? 'cành ' + s.tang + ', ' : '') + s.wins + ' trận thắng'; ask('Có 2 bản lưu', 'Máy này: ' + d(S) + '.\nMáy khác: ' + d(r) + '.\nChơi tiếp bản nào? Bản kia sẽ bị thay.', 'Máy khác', () => { cloud.pend = null; S = r; writeLocal(); modals = []; scr = new MapScr(); trans = null; nudge(); }, { no: 'Máy này', lock: 1, onNo: () => { cloud.pend = null; commit(); } }); }
function frame(t) { raf(frame); if (document.hidden) { last = t; return; } if (scr.nhip3d) return scr.nhip3d(t); const nenMo = modals.length > 0 || !!(fab && fab.mo), menuDong = !!(fab && fab.k !== fab.mo) || (modals.length > 0 && modals[modals.length - 1].k < .99), low = !!(S && S.opt && S.opt.c3 === 'nhe'); const active = menuDong || trans || P || now < busyUntil || (!low && !nenMo && (anims.length || parts.length || floats.length)); const gap = t - lastDraw; if (!active && gap < (nenMo || low ? 33 : scr.song3 || !calm() ? 30 : 48)) return; const dt = clamp(t - last, 0, trans ? 150 : 50); last = t; lastDraw = t; try { step(dt); } catch (e) { fail(e); } }
// nút lùi của máy và phím Escape: đóng dải mục, rồi bảng đang mở, rồi tới nút lùi của màn. Trả về việc cần làm, hoặc null
function luiGi() { if (trans || DOC) return null; if (fab.mo) return () => moFab(0); const n = modals.length; if (n) return modals[n - 1].lock ? null : closeModal; const z = zones.find(k => k.id === 'bk' || k.id === 'bq'); return z && z.fn || null; }
// còn gì để lùi thì giữ sẵn đúng một mốc trong lịch sử trang, máy lùi là tiêu mốc đó. Khung nào không cho thì thôi, mọi thứ vẫn như trước
let mocLui = 0; try { mocLui = history.state && history.state.daola ? 1 : 0; } catch (e) {}
function giuLui() { if (mocLui || !luiGi()) return; mocLui = 1; try { history.pushState({ daola: 1 }, ''); } catch (e) {} }
function mayLui(e) { if (e.state && e.state.daola) { mocLui = 1; return; } if (!mocLui) return; mocLui = 0; const f = luiGi(); nudge(); if (f) try { f(); } catch (err) { vuong(err); } }
let failN = 0, cuuN = 0; function fail(e) { console.error(e); if (failN++ < 1) toast('Có lỗi nhỏ, tải lại trang nếu thấy lạ'); if (failN > 10 && S && cuuN < 3) { cuuN++; failN = 1; modals = []; trans = null; scr = new MapScr(); return; } if (failN > 30) raf = () => {}; }
async function boot(hot) {
  if (boot.on) return; boot.on = true; if (hot && hot.s) { const h = cleanSave(hot.s); if (h) S = h; } const l = readLocal(); if (l && (!S || l.t > S.t)) S = l;
  resize(); addEventListener('resize', resize); CV.addEventListener('pointerdown', onDown); CV.addEventListener('pointermove', onMove); CV.addEventListener('pointerup', onUp); CV.addEventListener('pointercancel', onUp); CV.addEventListener('lostpointercapture', onLost); CV.addEventListener('wheel', onWheel, { passive: false }); CV.addEventListener('contextmenu', e => e.preventDefault());
  // máy thu hồi bộ nhớ hình lúc chuyển ứng dụng: quay lại thì dựng lại từ đầu
  const lai = () => { buong(); SZ = ''; resize(); nudge(800); }; CV.addEventListener('contextrestored', lai); addEventListener('blur', buong); addEventListener('pageshow', e => { if (e.persisted) lai(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { buong(); if (cloud.dirty) cloudPush(); } else lai(); });
  addEventListener('unhandledrejection', e => vuong(e.reason || new Error('promise')));
  addEventListener('keydown', e => { if (e.key === 'Escape') { const f = luiGi(); nudge(); if (f) f(); } }); addEventListener('popstate', mayLui);
  addEventListener('orientationchange', () => setTimeout(resize, 150)); // lật ngang sang phía bên kia: khung không đổi cỡ nhưng tai thỏ đổi bên
  try { await Promise.race([Promise.all([document.fonts.load('20px Dela', 'Đảo Lá ạ'), document.fonts.load('600 20px "Be Vi"', 'Đảo ạ'), document.fonts.load('800 20px "Be Vi"', 'Đảo ạ')]), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
  cloudInit(); try { const h = window.claude && window.claude.hot; if (h && h.snapshot) h.snapshot(() => ({ s: S ? packSave(S) : null })); } catch (e) {}
  scr = new Title();
  try {
    const q = typeof location !== 'undefined' && location.search ? new URLSearchParams(location.search).get('pvp') : '';
    if (q && typeof PvpScr === 'function') {
      if (!S) { S = newSave(); S.tut.v2 = S.tut.v3 = S.tut.v4 = S.tut.v5 = S.tut.v6 = S.tut.v7 = S.tut.v8 = 1; ['cualo', 'mang', 'dieu'].forEach(id => { addThu(S, id, 1); S.team.push(id); }); }
      scr = new PvpScr({ joinCode: q });
    }
  } catch (e) {}
  raf = requestAnimationFrame.bind(window); last = performance.now(); const b = document.getElementById('boot'); if (b) b.remove(); raf(frame);
}
{ const h = window.claude && window.claude.hot; if (h && h.ready) { try { h.ready(d => boot(d || {})); } catch (e) { boot({}); } setTimeout(() => boot((h && h.data) || {}), 1800); } else boot((h && h.data) || {}); }
