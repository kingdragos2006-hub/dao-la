// ===== Lưu: bản trên máy ngay lập tức, bản theo tài khoản khi trang nối được kho =====
let S = null;
const LSK = 'daola.save.v1'; let lsOk = true, DEV = '';
try { DEV = localStorage.getItem('daola.dev') || ''; if (!DEV) { DEV = Math.random().toString(36).slice(2, 10); localStorage.setItem('daola.dev', DEV); } } catch (e) { lsOk = false; DEV = Math.random().toString(36).slice(2, 10); }
const readLocal = () => { try { return cleanSave(JSON.parse(localStorage.getItem(LSK))); } catch (e) { return null; } };
const writeLocal = () => { try { localStorage.setItem(LSK, JSON.stringify(packSave(S))); lsOk = true; } catch (e) { lsOk = false; } };
const cloud = { st: 'wait', ref: null, dirty: false, busy: false, timer: 0, t0: Date.now(), pend: null, err: '' };
function commit() { if (!S) return; S.t = Math.max(Date.now(), S.t + 1); S.dev = DEV; writeLocal(); cloudSoon(); }
function cloudSoon(ms = 700) { cloud.dirty = true; clearTimeout(cloud.timer); cloud.timer = setTimeout(cloudPush, ms); }
async function cloudPush() {
  if (cloud.st !== 'ok' || cloud.busy || !cloud.dirty || !S || cloud.pend) return;
  cloud.busy = true; cloud.dirty = false;
  try { await cloud.ref.set({ s: packSave(S), t: S.t, dev: DEV }); cloud.err = ''; }
  catch (e) { cloud.dirty = true; const c = e && e.code; if (c === 'unavailable' || c === 'resource_exhausted') cloud.timer = setTimeout(cloudPush, 2500 + Math.random() * 3000); else { cloud.st = 'err'; cloud.err = String(c || 'loi'); } }
  cloud.busy = false; if (cloud.dirty && cloud.st === 'ok') cloudSoon(400); nudge();
}
async function cloudInit() {
  try {
    const c = window.claude; if (!c || !c.use) { cloud.st = 'none'; return; }
    const [db, user] = await Promise.all([c.use('db'), c.use('user')]); if (!db || !user) { cloud.st = 'none'; nudge(); return; }
    const id = await user.id(); if (!id) { cloud.st = 'none'; nudge(); return; }
    cloud.ref = db.doc('data/users/' + id + '/save');
    cloud.ref.onSnapshot(snap => {
      if (snap.metadata.fromCache || snap.metadata.hasPendingWrites) return; // chờ câu trả lời chắc chắn của kho
      const d = snap.exists ? snap.data() : null, first = cloud.st !== 'ok'; cloud.st = 'ok'; remote(d ? cleanSave(d.s) : null, first); nudge();
    }, e => { cloud.st = 'err'; cloud.err = String(e && e.code || 'loi'); nudge(); });
  } catch (e) { cloud.st = 'none'; nudge(); }
}
function remote(r, first) {
  if (!r) { if (first && S) cloudSoon(100); return; }
  if (!S) { S = r; writeLocal(); return; }
  if (r.t === S.t || (r.dev === DEV && r.t < S.t)) { if (first && r.t !== S.t) cloudSoon(100); return; }
  if (r.t > S.t) { if (scr.name === 'title') { S = r; writeLocal(); } else if (r.dev !== DEV) cloud.pend = r; return; }
  if (r.wins > S.wins) { cloud.pend = r; return; } // bản trên máy mới hơn nhưng bản kia đi xa hơn: để người chơi chọn
  cloudSoon(100);
}
const saveNote = () => cloud.st === 'ok' ? 'Tự lưu theo tài khoản, đổi máy vẫn chơi tiếp được' : cloud.st === 'wait' ? 'Đang nối kho lưu, tạm lưu trên máy này' : lsOk ? 'Chỉ lưu trên trình duyệt này' : 'Không lưu được ở đây, đóng trang là mất';
