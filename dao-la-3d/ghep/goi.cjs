// Gói lưới cho bản ghép: đọc luoi/<tên>.js, xếp lại đỉnh theo thứ tự dùng, trừ dần rồi nén, nhỏ đi hơn ba lần. Không mất gì: mọi số vẫn đúng từng bit.
// node ghep/goi.cjs <thư mục ra> <tên>...   (moLuoi trong src/dat.js mở ra lúc chạy)
const fs = require('fs'), path = require('path'), zlib = require('zlib'), vm = require('vm'), R = path.join(__dirname, '..'), [ra, ...ds] = process.argv.slice(2); fs.mkdirSync(ra, { recursive: true });
for (const ten of ds) {
  const LUOI = {}; vm.runInNewContext(fs.readFileSync(`${R}/luoi/${ten}.js`, 'utf8'), { LUOI }); let s = '';
  for (const k in LUOI) {
    const g = LUOI[k], v = Buffer.from(g.v, 'base64'), ib = Buffer.from(g.i, 'base64'), n = g.n, m = g.t * 3, I = g.to ? new Uint32Array(m) : new Uint16Array(m); if (v.length !== n * 20) throw new Error(k + ': mỗi đỉnh không phải 20 byte'); Buffer.from(I.buffer).set(ib.subarray(0, I.byteLength));
    const moi = new Int32Array(n).fill(-1), cu = []; for (const i of I) if (moi[i] < 0) { moi[i] = cu.length; cu.push(i); } for (let i = 0; i < n; i++) if (moi[i] < 0) { moi[i] = cu.length; cu.push(i); }
    const b = Buffer.alloc(n * 20 + m * 2), zz = x => (x << 1) ^ (x >> 31); let o = 0;
    for (let c = 0; c < 3; c++) { let p = 0; for (let i = 0; i < n; i++) { const a = v.readUInt16LE(cu[i] * 20 + c * 2), d = zz(((a - p) << 16) >> 16) & 65535; p = a; b[o + i] = d & 255; b[o + n + i] = d >> 8; } o += 2 * n; }
    for (let c = 6; c < 20; c++) { let p = 0; for (let i = 0; i < n; i++) { const a = v[cu[i] * 20 + c]; b[o + i] = zz(((a - p) << 24) >> 24) & 255; p = a; } o += n; }
    let cao = 0; for (let i = 0; i < m; i++) { const d = cao - moi[I[i]]; if (!d) cao++; if (d < 0 || d > 65535) throw new Error(k + ': chỉ số xa quá'); b[o + i] = d & 255; b[o + m + i] = d >> 8; }
    const { v: _v, i: _i, ...con } = g; s += `LUOI[${JSON.stringify(k)}] = ${JSON.stringify(Object.assign(con, { z: zlib.deflateRawSync(b, { level: 9 }).toString('base64') }))};\n`;
  }
  fs.writeFileSync(`${ra}/${ten}.js`, s);
}
