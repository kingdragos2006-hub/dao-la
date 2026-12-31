// ===== Đạo cụ 3D Hành Trang (v2.5.24): trọn bộ 8 Quà Quê + 5 Bảo Vật Làng + 3 đạo cụ chuyển từ GLB CC0 trong tai-nguyen/3d/ =====
// Chạy: node dao-la-3d/models/daocu_hanhtrang.mjs [tên...]
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
import zlib from 'zlib';
import { MeshoptSimplifier as MS } from 'meshoptimizer';
import { Mo, xuat, cau, que, hop, tru, vong, tien, day, xoan, la, khoet, guong } from '../tools/nan.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LUOI_DIR = path.resolve(HERE, '../luoi') + path.sep;
const TN3D = path.resolve(HERE, '../../tai-nguyen/3d');
const CHI = process.argv.slice(2), lam = id => !CHI.length || CHI.includes(id);
const { sin, cos, PI, min, max, hypot, round } = Math;

const mk = (id, mau, o = {}) => {
  const m = new Mo(id, { mau, o: o.o || .032, k: o.k ?? .032, non: o.non ?? .004, bong: o.bong ?? .46, sai: o.sai || .0105 });
  m.khop('goc', null, [0, 0, 0]);
  return m;
};

// ===== Bộ chuyển GLB (CC0 từ tai-nguyen/3d/) sang định dạng LUOI đất nặn (20 byte/đỉnh) =====
function docZipFile(zipPath, targetName) {
  const buf = fs.readFileSync(zipPath);
  // Tìm EOCD từ cuối tệp
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65558); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('Không đọc được EOCD của ' + zipPath);
  let off = buf.readUInt32LE(eocd + 16), cnt = buf.readUInt16LE(eocd + 10);
  for (let k = 0; k < cnt; k++) {
    const comp = buf.readUInt16LE(off + 10), csz = buf.readUInt32LE(off + 20);
    const nlen = buf.readUInt16LE(off + 28), elen = buf.readUInt16LE(off + 30), clen = buf.readUInt16LE(off + 32);
    const lhoff = buf.readUInt32LE(off + 42);
    const name = buf.toString('utf8', off + 46, off + 46 + nlen);
    off += 46 + nlen + elen + clen;
    if (name === targetName || name.endsWith('/' + targetName)) {
      const ln = buf.readUInt16LE(lhoff + 26), le = buf.readUInt16LE(lhoff + 28);
      const data = buf.subarray(lhoff + 30 + ln + le, lhoff + 30 + ln + le + csz);
      return comp === 0 ? Buffer.from(data) : zlib.inflateRawSync(data);
    }
  }
  throw new Error('Không thấy ' + targetName + ' trong ' + zipPath);
}

function mulMat4(a, b) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  }
  return o;
}
function trsMat(n) {
  if (n.matrix) return new Float32Array(n.matrix);
  const [tx, ty, tz] = n.translation || [0, 0, 0];
  const [qx, qy, qz, qw] = n.rotation || [0, 0, 0, 1];
  const [sx, sy, sz] = n.scale || [1, 1, 1];
  const x2 = qx + qx, y2 = qy + qy, z2 = qz + qz;
  const xx = qx * x2, xy = qx * y2, xz = qx * z2, yy = qy * y2, yz = qy * z2, zz = qz * z2;
  const wx = qw * x2, wy = qw * y2, wz = qw * z2;
  return new Float32Array([
    (1 - (yy + zz)) * sx, (xy + wz) * sx, (xz - wy) * sx, 0,
    (xy - wz) * sy, (1 - (xx + zz)) * sy, (yz + wx) * sy, 0,
    (xz + wy) * sz, (yz - wx) * sz, (1 - (xx + yy)) * sz, 0,
    tx, ty, tz, 1,
  ]);
}
function getAccessor(json, bin, idx) {
  const acc = json.accessors[idx], bv = json.bufferViews[acc.bufferView];
  const comps = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[acc.type];
  const off = (bv.byteOffset || 0) + (acc.byteOffset || 0);
  const CT = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }[acc.componentType];
  const bpe = CT.BYTES_PER_ELEMENT, stride = bv.byteStride || comps * bpe;
  const out = new Float32Array(acc.count * comps);
  const dv = new DataView(bin.buffer, bin.byteOffset, bin.byteLength);
  for (let i = 0; i < acc.count; i++) {
    const base = off + i * stride;
    for (let j = 0; j < comps; j++) {
      const p = base + j * bpe;
      let v = 0;
      if (acc.componentType === 5126) v = dv.getFloat32(p, true);
      else if (acc.componentType === 5123) v = dv.getUint16(p, true);
      else if (acc.componentType === 5125) v = dv.getUint32(p, true);
      else if (acc.componentType === 5121) v = dv.getUint8(p);
      else if (acc.componentType === 5122) v = dv.getInt16(p, true);
      else if (acc.componentType === 5120) v = dv.getInt8(p);
      if (acc.normalized) v /= acc.componentType === 5121 ? 255 : acc.componentType === 5123 ? 65535 : 127;
      out[i * comps + j] = v;
    }
  }
  return { data: out, count: acc.count, comps };
}

async function nhapGLB(id, glbBuf, opts = {}) {
  await MS.ready;
  const magic = glbBuf.readUInt32LE(0);
  if (magic !== 0x46546c67) throw new Error('Không phải GLB: ' + id);
  const jsonLen = glbBuf.readUInt32LE(12);
  const json = JSON.parse(glbBuf.toString('utf8', 20, 20 + jsonLen));
  const binOff = 20 + jsonLen + 8;
  const bin = glbBuf.subarray(binOff);

  // Duyệt cây scene lấy world matrix
  const nodes = json.nodes || [], parents = new Int32Array(nodes.length).fill(-1);
  nodes.forEach((n, i) => (n.children || []).forEach(c => { parents[c] = i; }));
  const worldMat = i => {
    let m = trsMat(nodes[i]), p = parents[i];
    while (p >= 0) { m = mulMat4(trsMat(nodes[p]), m); p = parents[p]; }
    return m;
  };

  const posAll = [], nrmAll = [], colAll = [], idxAll = [];
  const defCol = opts.mau || [242, 208, 120];
  const lin2srgb = v => Math.max(0, Math.min(255, Math.round(Math.pow(Math.max(0, Math.min(1, v)), 1 / 2.2) * 255)));

  nodes.forEach((n, ni) => {
    if (n.mesh == null) return;
    const M = worldMat(ni), mesh = json.meshes[n.mesh];
    for (const prim of mesh.primitives) {
      if (prim.mode != null && prim.mode !== 4) continue;
      const posA = getAccessor(json, bin, prim.attributes.POSITION);
      const nrmA = prim.attributes.NORMAL != null ? getAccessor(json, bin, prim.attributes.NORMAL) : null;
      const colA = prim.attributes.COLOR_0 != null ? getAccessor(json, bin, prim.attributes.COLOR_0) : null;
      const mat = prim.material != null && json.materials ? json.materials[prim.material] : null;
      const pbr = mat && mat.pbrMetallicRoughness;
      let rgb = defCol;
      if (opts.epMau) rgb = opts.epMau;
      else if (pbr && pbr.baseColorFactor) rgb = [lin2srgb(pbr.baseColorFactor[0]), lin2srgb(pbr.baseColorFactor[1]), lin2srgb(pbr.baseColorFactor[2])];
      const baseV = posAll.length / 3;
      for (let i = 0; i < posA.count; i++) {
        const x = posA.data[i * 3], y = posA.data[i * 3 + 1], z = posA.data[i * 3 + 2];
        posAll.push(M[0] * x + M[4] * y + M[8] * z + M[12], M[1] * x + M[5] * y + M[9] * z + M[13], M[2] * x + M[6] * y + M[10] * z + M[14]);
        let nx = 0, ny = 1, nz = 0;
        if (nrmA) {
          const a = nrmA.data[i * 3], b = nrmA.data[i * 3 + 1], c = nrmA.data[i * 3 + 2];
          nx = M[0] * a + M[4] * b + M[8] * c; ny = M[1] * a + M[5] * b + M[9] * c; nz = M[2] * a + M[6] * b + M[10] * c;
          const l = hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
        }
        nrmAll.push(nx, ny, nz);
        if (colA && !opts.epMau) {
          colAll.push(lin2srgb(colA.data[i * colA.comps]), lin2srgb(colA.data[i * colA.comps + 1]), lin2srgb(colA.data[i * colA.comps + 2]));
        } else colAll.push(rgb[0], rgb[1], rgb[2]);
      }
      if (prim.indices != null) {
        const idA = getAccessor(json, bin, prim.indices);
        for (let i = 0; i < idA.count; i++) idxAll.push(baseV + idA.data[i]);
      } else {
        for (let i = 0; i < posA.count; i++) idxAll.push(baseV + i);
      }
    }
  });

  // Chuẩn hóa kích thước về cao = opts.cao (đặt đáy chạm y = 0, tâm X/Z = 0)
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < posAll.length; i += 3) for (let j = 0; j < 3; j++) { lo[j] = min(lo[j], posAll[i + j]); hi[j] = max(hi[j], posAll[i + j]); }
  const cx = (lo[0] + hi[0]) / 2, cz = (lo[2] + hi[2]) / 2, sy = max(1e-4, hi[1] - lo[1]);
  const sc = (opts.cao || .8) / sy;
  const P = new Float32Array(posAll.length);
  for (let i = 0; i < posAll.length; i += 3) {
    P[i] = (posAll[i] - cx) * sc;
    P[i + 1] = (posAll[i + 1] - lo[1]) * sc;
    P[i + 2] = (posAll[i + 2] - cz) * sc;
  }
  const N = new Float32Array(nrmAll);
  let T = new Uint32Array(idxAll);
  const targetTri = opts.maxTri || 650;
  if (T.length / 3 > targetTri) {
    const [simp] = MS.simplify(T, P, 3, targetTri * 3, 0.08);
    if (simp && simp.length >= 12) T = simp;
  }
  // Nén thành đúng định dạng LUOI (20 byte/đỉnh)
  const map = new Map(), V = [], outT = [];
  const bong = opts.bong ?? .58, sang = opts.sang ?? 0;
  for (const i of T) {
    if (!map.has(i)) {
      map.set(i, V.length);
      V.push([P[i * 3], P[i * 3 + 1], P[i * 3 + 2], N[i * 3], N[i * 3 + 1], N[i * 3 + 2], colAll[i * 3], colAll[i * 3 + 1], colAll[i * 3 + 2], .9, bong, sang, 0, 0, 0, 1]);
    }
    outT.push(map.get(i));
  }
  const m = mk(id, {});
  m.diem = { cao: opts.cao || .8, tam: [0, (opts.cao || .8) * .5, 0], beo: max(hi[0] - lo[0], hi[2] - lo[2]) * sc * .5 };
  const g = m.goi(V, outT, []);
  delete g.dem;
  fs.writeFileSync(LUOI_DIR + id + '.js', `LUOI[${JSON.stringify(id)}] = ${JSON.stringify(g)};\n`);
  console.log(id, '(GLB CC0)', 'đỉnh', g.n, 'tam giác', g.t, 'KB', Math.round((g.v.length + g.i.length) / 1024));
}

// ===== 1-3: 3 ĐẠO CỤ CHUYỂN TRỰC TIẾP TỪ GLB CC0 TRONG tai-nguyen/3d/ =====
async function lamChenTra() {
  const buf = fs.readFileSync(path.join(TN3D, 'mau', 'kenney_cup-tea.glb'));
  await nhapGLB('dc_chentra', buf, { cao: .42, epMau: [242, 234, 212], bong: .76, maxTri: 320 });
}
async function lamChieng() {
  const buf = fs.readFileSync(path.join(TN3D, 'mau', 'asia3d_gong_lod2.glb'));
  await nhapGLB('dc_chieng', buf, { cao: 1.35, epMau: [228, 174, 54], bong: .86, sang: .14, maxTri: 680 });
}
async function lamSaoVang() {
  const buf = docZipFile(path.join(TN3D, 'goi', 'polypizza-3d-vfx-elements.zip'), 'star_CeJcPl217O.glb');
  await nhapGLB('dc_saovang', buf, { cao: .52, epMau: [255, 222, 82], bong: .9, sang: .75, maxTri: 240 });
}
async function lamVuongNuoc() {
  const buf = fs.readFileSync(path.join(TN3D, 'mau', 'asia3d_water_crown_lod2.glb'));
  await nhapGLB('dc_vuongnuoc', buf, { cao: 1.15, epMau: [104, 234, 220], bong: .92, sang: .36, maxTri: 620 });
}
async function lamTrongLe() {
  const buf = fs.readFileSync(path.join(TN3D, 'mau', 'asia3d_kendang_lod2.glb'));
  await nhapGLB('dc_trongle', buf, { cao: 1.05, epMau: [204, 62, 42], bong: .68, sang: .14, maxTri: 560 });
}
async function lamDauLua() {
  const buf = fs.readFileSync(path.join(TN3D, 'mau', 'kenney_campfire_stones.glb'));
  await nhapGLB('dc_daulua', buf, { cao: .55, epMau: [132, 114, 106], bong: .28, sang: .12, maxTri: 460 });
}
async function lamDenCot() {
  const buf = fs.readFileSync(path.join(TN3D, 'mau', 'polyfork_andon-floor-lantern-b1b7ea.glb'));
  await nhapGLB('dc_dencot', buf, { cao: 1.65, epMau: [252, 206, 112], bong: .62, sang: .54, maxTri: 520 });
}
async function lamBanChu() {
  const buf = fs.readFileSync(path.join(TN3D, 'mau', 'kenney_altar-stone.glb'));
  await nhapGLB('dc_banchu', buf, { cao: .82, epMau: [142, 188, 178], bong: .58, sang: .18, maxTri: 480 });
}

// ===== 4. KHOAI LÙI TRO (dc_khoai): củ khoai mật vỏ tím nâu nứt đôi lộ ruột vàng óng nóng hổi =====
async function lamKhoai() {
  const m = mk('dc_khoai', { vo: '#7c3846', tro: '#4c4648', ruot: '#f7b733', mat: '#ffe57a', do: '#ff6e26' }, { o: .03, sai: .0095 });
  // thân củ khoai thuôn hai đầu hơi cong mềm
  m.mieng('goc', 'vo', [
    cau([0, .30, 0], [.44, .27, .28], { xoay: [0, 0, 8] }),
    cau([-.32, .25, 0], [.22, .16, .18], { xoay: [0, 0, 18] }),
    cau([.34, .32, 0], [.22, .16, .18], { xoay: [0, 0, -14] }),
    khoet(hop([0, .48, 0], [.26, .12, .14], .04)),
  ], { non: .012, bong: .28 });
  // vệt tro bếp cháy xém bám dưới vỏ
  m.mieng('goc', 'tro', [
    cau([-.18, .12, .16], [.18, .08, .12]),
    cau([.20, .14, -.14], [.19, .08, .12]),
  ], { non: .01, bong: .12 });
  // ruột khoai mật vàng cam lộ ra từ vết bẻ đôi, tỏa sáng ấm áp
  m.mieng('goc', 'ruot', [
    cau([0, .43, 0], [.24, .11, .16]),
    cau([.04, .47, .02], [.16, .08, .11]),
  ], { bong: .65, sang: .36 });
  m.mieng('goc', 'mat', [cau([0, .50, 0], [.11, .05, .08])], { sang: .65, bong: .85 });
  m.mieng('goc', 'do', [cau([-.22, .10, .14], .045), cau([.18, .12, -.12], .04)], { sang: .9 });
  m.diem = { cao: .62, tam: [0, .32, 0], beo: .54 };
  await xuat(m, LUOI_DIR);
}

// ===== 5. CHÈ ĐẬU VÁN (dc_che): bát gốm men ngọc đầy chè vàng sánh và chiếc thìa sứ cắm đứng thẳng =====
async function lamChe() {
  const m = mk('dc_che', { gom: '#468a7c', vien: '#e8d7b0', che: '#f0b63a', dau: '#ffe680', thia: '#fff8ec' }, { o: .03, sai: .0095 });
  const bat = tien([0, .28, 0], [[0, -.26], [.24, -.26], [.26, -.20], [.46, .04], [.49, .24], [.42, .24], [.36, .02], [.18, -.16], [0, -.16]], .018);
  m.mieng('goc', 'gom', [bat], { bong: .72 });
  m.mieng('goc', 'vien', [vong([0, .51, 0], .46, .03)], { bong: .78 });
  // mặt chè đậu ván vàng sánh + các hạt đậu ván nổi tròn trên mặt
  m.mieng('goc', 'che', [tru([0, .43, 0], .41, .07, .02)], { bong: .88, sang: .18 });
  for (const [x, z] of [[-.18, .10], [.16, .14], [-.10, -.18], [.20, -.10], [.05, .22], [-.22, -.06]]) {
    m.mieng('goc', 'dau', [cau([x, .50, z], [.062, .032, .052])], { bong: .8, sang: .24 });
  }
  // chiếc thìa sứ trắng CẮM ĐỨNG THẲNG giữa bát ("sánh tới mức cắm thìa đứng được")
  m.mieng('goc', 'thia', [
    que([0, .44, 0], [.04, 1.06, -.03], .042, .055),
    cau([.05, 1.12, -.04], [.065, .09, .032]),
  ], { bong: .85 });
  m.diem = { cao: 1.22, tam: [0, .48, 0], beo: .52 };
  await xuat(m, LUOI_DIR);
}

// ===== 6. Ô MAI GỪNG (dc_omai): hũ gốm nắp đỏ đầy quả ô mai đỏ thẫm và lát gừng vàng cay nồng =====
async function lamOmai() {
  const m = mk('dc_omai', { hu: '#b8683a', nap: '#cf2e26', vang: '#f5c63a', omai: '#8a1e2e', gung: '#f2c14e', tia: '#ffe88a' }, { o: .03, sai: .0095 });
  const hu = tien([0, .36, 0], [[0, -.34], [.26, -.34], [.40, -.14], [.42, .12], [.30, .28], [.34, .34], [.24, .34], [.24, .22], [.32, .08], [.22, -.24], [0, -.24]], .018);
  m.mieng('goc', 'hu', [hu], { bong: .7 });
  m.mieng('goc', 'vang', [vong([0, .42, 0], .40, .035)], { bong: .82, sang: .2 });
  // nắp đỏ nghiêng bật mở sang một bên
  m.mieng('goc', 'nap', [
    tru([.34, .82, -.12], .28, .06, .02, { xoay: [14, 0, -34] }),
    cau([.42, .92, -.14], .085),
  ], { bong: .74 });
  // quả ô mai mận đỏ & miếng gừng vàng tươi trồi đầy miệng hũ
  for (const [x, y, z] of [[-.12, .70, .08], [.10, .72, .10], [0, .78, -.06], [-.14, .75, -.10]]) {
    m.mieng('goc', 'omai', [cau([x, y, z], .105)], { bong: .82, sang: .18 });
  }
  m.mieng('goc', 'gung', [
    cau([.14, .80, .02], [.12, .05, .09], { xoay: [20, 30, 15] }),
    cau([-.06, .86, .08], [.11, .045, .08], { xoay: [-18, -24, 12] }),
  ], { bong: .65, sang: .32 });
  m.mieng('goc', 'tia', [cau([0, .94, 0], .06)], { sang: .95 });
  m.diem = { cao: 1.04, tam: [0, .48, 0], beo: .52 };
  await xuat(m, LUOI_DIR);
}

// ===== 7. BÁNH ĐA ỚT (dc_banhda): chiếc bánh đa nướng giòn rắc vừng đen kèm 3 trái ớt đỏ rực =====
async function lamBanhDa() {
  const m = mk('dc_banhda', { banh: '#e8c47a', nuong: '#b87634', vung: '#2a2228', ot: '#e62620', cuong: '#3d9942' }, { o: .03, sai: .0095 });
  // đĩa bánh đa tròn hơi cong lượn giòn
  m.mieng('goc', 'banh', [
    tru([0, .48, 0], .56, .048, .022, { xoay: [90, 0, 0] }),
    cau([.16, .58, .03], [.16, .14, .055]),
    cau([-.20, .42, .03], [.15, .13, .055]),
  ], { non: .012, bong: .3 });
  m.mieng('goc', 'nuong', [vong([0, .48, 0], .53, .044, { xoay: [90, 0, 0] })], { non: .008, bong: .26 });
  // hạt vừng đen rải khắp mặt bánh
  for (let i = 0; i < 12; i++) {
    const a = i * 2.399, r = .12 + (i % 4) * .10;
    m.mieng('goc', 'vung', [cau([cos(a) * r, .48 + sin(a) * r, .052], [.032, .022, .016])], { bong: .4 });
  }
  // 3 trái ớt đỏ tươi uốn cong rực lửa áp giữa bánh
  for (const [dx, dy, rz] of [[-.18, .06, 26], [0, -.04, -8], [.20, .04, -30]]) {
    m.mieng('goc', 'ot', [day([[dx, .48 + dy + .16, .09], [dx + .04, .48 + dy, .12], [dx + .02, .48 + dy - .18, .10]], [.062, .052, .018], { xoay: [0, 0, rz] })], { bong: .84, sang: .32 });
    m.mieng('goc', 'cuong', [que([dx, .48 + dy + .17, .09], [dx - .03, .48 + dy + .26, .09], .024, .016)], { bong: .4 });
  }
  m.diem = { cao: 1.06, tam: [0, .48, 0], beo: .62 };
  await xuat(m, LUOI_DIR);
}

// ===== 8. NƯỚC VỐI ĐÁ (dc_nuocvoi): ca nước vối to xanh mát đầy đá viên óng ánh và lá vối tươi =====
async function lamNuocVoi() {
  const m = mk('dc_nuocvoi', { ca: '#2f7f8c', vien: '#eef7f4', tra: '#68b864', da: '#a8f2ff', la: '#3c9e44' }, { o: .03, sai: .0095 });
  const ca = tien([0, .44, 0], [[0, -.42], [.34, -.42], [.38, -.32], [.36, .34], [.40, .40], [.31, .40], [.30, -.32], [0, -.32]], .018);
  m.mieng('goc', 'ca', [ca, day([[.36, .26, 0], [.56, .20, 0], [.58, -.08, 0], [.37, -.20, 0]], .048)], { bong: .72 });
  m.mieng('goc', 'vien', [vong([0, .82, 0], .36, .032)], { bong: .82 });
  // mặt nước vối mát lành + đá viên lấp lánh trồi lên + lá vối xanh
  m.mieng('goc', 'tra', [tru([0, .74, 0], .31, .08, .02)], { bong: .88, sang: .24 });
  for (const [x, y, z, rx, ry] of [[-.12, .86, .08, 18, 25], [.12, .88, -.06, -15, 40], [0, .92, .02, 24, -20]]) {
    m.mieng('goc', 'da', [hop([x, y, z], [.095, .095, .095], .024, { xoay: [rx, ry, 12] })], { bong: .95, sang: .45 });
  }
  m.mieng('goc', 'la', [
    la([-.06, .84, -.12], [-.28, 1.08, -.18], .12, .018, { cong: .04 }),
    la([.08, .84, .10], [.28, 1.04, .18], .11, .018, { cong: .03 }),
  ], { bong: .55 });
  m.diem = { cao: 1.14, tam: [0, .52, 0], beo: .62 };
  await xuat(m, LUOI_DIR);
}

// ===== 9. KẸO MẠCH NHA (dc_machnha): hũ mạch nha vàng óng kéo sợi dẻo quẹo với đôi đũa tre =====
async function lamMachNha() {
  const m = mk('dc_machnha', { lon: '#d48628', nhan: '#cf342a', keo: '#ffc436', keo2: '#ffea80', tre: '#c9a65e' }, { o: .03, sai: .0095 });
  m.mieng('goc', 'lon', [tru([0, .28, 0], .34, .26, .025)], { bong: .62 });
  m.mieng('goc', 'nhan', [tru([0, .28, 0], .355, .13, .015)], { bong: .45 });
  // khối kẹo mạch nha sóng sánh dẻo chảy tràn mép và xoắn theo đôi đũa tre
  m.mieng('goc', 'keo', [
    cau([0, .54, 0], [.32, .12, .32]),
    day([[.26, .54, .12], [.36, .34, .16], [.34, .18, .15]], [.068, .055, .042]),
    day([[-.24, .54, -.10], [-.35, .38, -.14]], [.06, .042]),
    xoan([0, .78, 0], .18, 2.2, .058, { xoay: [90, 0, 0], loi: .34 }),
  ], { bong: .94, sang: .28 });
  m.mieng('goc', 'keo2', [cau([0, .92, 0], [.14, .11, .14])], { bong: .96, sang: .5 });
  // đôi đũa tre quấn kẹo cắm chéo
  m.mieng('goc', 'tre', [
    que([-.08, .50, .02], [.28, 1.24, -.10], .032, .024),
    que([.08, .50, -.04], [-.26, 1.20, .12], .032, .024),
  ], { bong: .42 });
  m.diem = { cao: 1.28, tam: [0, .58, 0], beo: .48 };
  await xuat(m, LUOI_DIR);
}

// ===== 10. ỐNG BỎNG GẠO NỔ (dc_ongbong) & HẠT BỎNG (dc_hatbong) =====
async function lamOngBong() {
  const m = mk('dc_ongbong', { gang: '#3a4048', nong: '#f05a28', dong: '#e8b63a', go: '#8a5228', lua: '#ffe478' }, { o: .034, sai: .011 });
  // thân bầu ống nổ bỏng gạo bằng gang dày nằm ngang (hướng +Z là miệng nổ)
  m.mieng('goc', 'gang', [
    tien([0, .44, 0], [[0, -.52], [.20, -.52], [.34, -.26], [.36, .16], [.24, .44], [.28, .54], [0, .54]], .02, { xoay: [90, 0, 0] }),
    hop([0, .14, -.06], [.30, .12, .26], .04),
  ], { bong: .72 });
  // vòng đai gang nóng đỏ rực & vòng đồng chốt áp suất
  m.mieng('goc', 'nong', [vong([0, .44, -.04], .36, .048, { xoay: [0, 0, 90] }), vong([0, .44, .18], .33, .042, { xoay: [0, 0, 90] })], { sang: .85, bong: .8 });
  m.mieng('goc', 'dong', [
    vong([0, .44, .48], .27, .045, { xoay: [0, 0, 90] }),
    cau([0, .82, -.04], .11),
    que([0, .74, -.04], [0, .58, -.04], .045),
  ], { bong: .88, sang: .25 });
  // tay quay gỗ phía sau & tia sáng rực miệng ống
  m.mieng('goc', 'go', [que([0, .44, -.52], [0, .44, -.84], .055, .048)], { bong: .36 });
  m.mieng('goc', 'lua', [cau([0, .44, .56], .14)], { sang: .95 });
  m.diem = { cao: .96, tam: [0, .44, 0], beo: .72 };
  await xuat(m, LUOI_DIR);
}

async function lamHatBong() {
  const m = mk('dc_hatbong', { bong: '#fff8e2', vang: '#f5d27a' }, { o: .028, sai: .01 });
  // khúc bỏng gạo phồng giòn xốp
  m.mieng('goc', 'bong', [
    cau([0, .18, 0], [.14, .16, .24]),
    cau([.09, .24, .08], .10),
    cau([-.08, .22, -.09], .10),
  ], { non: .012, bong: .25 });
  m.mieng('goc', 'vang', [cau([0, .14, -.12], [.10, .09, .10])], { bong: .3, sang: .18 });
  m.diem = { cao: .36, tam: [0, .18, 0], beo: .26 };
  await xuat(m, LUOI_DIR);
}

// ===== 11. CHÁO HÀNH (dc_chaohanh): bát sứ hoa lam đầy cháo trắng ấm áp rắc hành lá xanh tươi =====
async function lamChaoHanh() {
  const m = mk('dc_chaohanh', { su: '#f7f4ec', lam: '#2e68a6', chao: '#fff9e6', hanh: '#46b848', tia: '#ffe998' }, { o: .03, sai: .0095 });
  const bat = tien([0, .30, 0], [[0, -.28], [.26, -.28], [.28, -.21], [.50, .06], [.54, .26], [.46, .26], [.38, .02], [.18, -.16], [0, -.16]], .018);
  m.mieng('goc', 'su', [bat], { bong: .82 });
  // họa tiết lam quanh thân bát
  m.mieng('goc', 'lam', [vong([0, .38, 0], .49, .03), vong([0, .18, 0], .38, .024)], { bong: .82 });
  // mặt cháo trắng mịn ấm áp tỏa sáng nhẹ
  m.mieng('goc', 'chao', [cau([0, .48, 0], [.44, .10, .44])], { bong: .75, sang: .24 });
  // những khoanh hành lá xanh mướt nổi bật trên mặt cháo
  for (const [x, z] of [[-.18, .08], [.16, .12], [0, -.16], [-.06, .20], [.20, -.10], [-.20, -.12], [.04, .02]]) {
    m.mieng('goc', 'hanh', [vong([x, .57, z], .055, .022)], { bong: .6, sang: .2 });
  }
  m.mieng('goc', 'tia', [cau([0, .62, 0], [.09, .04, .09])], { sang: .75 });
  m.diem = { cao: .70, tam: [0, .34, 0], beo: .56 };
  await xuat(m, LUOI_DIR);
}

// ===== 12. MÕ CÁ GỖ (dc_moca) & DÙI GÕ (dc_duigo): mõ cá sơn son thếp vàng đầu đình =====
async function lamMoCa() {
  const m = mk('dc_moca', { do: '#c82b24', vang: '#f5c63c', go: '#5a2818', sang: '#fff2a6' }, { o: .034, sai: .01 });
  // thân mõ tròn bụng rỗng chạm hình cá gỗ cong
  m.mieng('goc', 'do', [
    cau([0, .54, 0], [.56, .46, .46]),
    cau([.52, .54, 0], [.22, .30, .18], { xoay: [0, 0, -14] }),
    khoet(hop([-.26, .48, 0], [.36, .08, .50], .03)),
  ], { bong: .74 });
  // viền rãnh gõ tối + tai treo & hoa văn vảy cá thếp vàng
  m.mieng('goc', 'go', [hop([-.20, .48, 0], [.28, .055, .36], .02)], { bong: .3 });
  m.mieng('goc', 'vang', [
    vong([0, 1.02, 0], .14, .042, { xoay: [90, 0, 0] }),
    day([[-.36, .76, .34], [0, .86, .40], [.36, .74, .32]], .045),
    day([[-.36, .76, -.34], [0, .86, -.40], [.36, .74, -.32]], .045),
    cau([-.22, .68, .40], .075), cau([-.22, .68, -.40], .075),
    cau([.58, .72, 0], [.10, .14, .08]), cau([.58, .36, 0], [.10, .14, .08]),
  ], { bong: .9, sang: .32 });
  m.mieng('goc', 'sang', [cau([-.24, .69, .45], .038), cau([-.24, .69, -.45], .038)], { sang: .85 });
  m.diem = { cao: 1.18, tam: [0, .56, 0], beo: .72 };
  await xuat(m, LUOI_DIR);
}

async function lamDuiGo() {
  const m = mk('dc_duigo', { go: '#8a4c24', do: '#cf2e26', vang: '#f5c63c' }, { o: .03, sai: .0095 });
  m.mieng('goc', 'go', [que([0, .10, 0], [0, .86, 0], .042, .05)], { bong: .55 });
  m.mieng('goc', 'do', [cau([0, .92, 0], .15)], { bong: .72, sang: .2 });
  m.mieng('goc', 'vang', [vong([0, .78, 0], .068, .026), cau([0, .08, 0], .065)], { bong: .88, sang: .3 });
  m.diem = { cao: 1.08, tam: [0, .52, 0], beo: .18 };
  await xuat(m, LUOI_DIR);
}

// ===== 13. ẤM CHÈ ĐẦU ĐÌNH (dc_amche): ấm đất nung Bát Tràng bầu tròn, vòi cong, quai mây và nắp sen vàng =====
async function lamAmChe() {
  const m = mk('dc_amche', { dat: '#9e4e2e', vien: '#f2c442', quai: '#c99648', la: '#4aa84c' }, { o: .032, sai: .01 });
  // thân ấm bầu tròn + vòi rót thanh thoát hướng +X
  m.mieng('goc', 'dat', [
    tien([0, .38, 0], [[0, -.36], [.32, -.36], [.48, -.12], [.46, .16], [.28, .32], [0, .32]], .02),
    day([[.38, .30, 0], [.58, .44, 0], [.76, .66, 0]], [.105, .078, .052]),
    cau([0, .74, 0], [.26, .08, .26]),
  ], { bong: .68 });
  // quai mây uốn vòng cao phía trên + viền vàng & núm nắp búp sen
  m.mieng('goc', 'quai', [day([[-.32, .56, 0], [-.38, .92, 0], [0, 1.12, 0], [.36, .92, 0], [.30, .58, 0]], .045)], { bong: .48 });
  m.mieng('goc', 'vien', [
    vong([0, .70, 0], .28, .03),
    vong([0, .38, 0], .47, .028),
    cau([0, .86, 0], .085),
  ], { bong: .88, sang: .28 });
  m.mieng('goc', 'la', [la([0, .42, .46], [.18, .56, .48], .09, .016), la([0, .42, -.46], [.18, .56, -.48], .09, .016)], { bong: .5 });
  m.diem = { cao: 1.18, tam: [0, .52, 0], beo: .76 };
  await xuat(m, LUOI_DIR);
}

// ===== 14. BÓ ĐUỐC RƯỚC ĐÊM (dc_boduoc): bó đuốc tre buộc lụa đỏ và ngọn lửa rước hội rực rỡ =====
async function lamBoDuoc() {
  const m = mk('dc_boduoc', { tre: '#9c6e34', lua: '#ff521a', vang: '#ffe262', do: '#cf2822', sang: '#fff8c8' }, { o: .034, sai: .01 });
  // chùm 5 ống tre bó chặt thành cán đuốc xòe phần đầu
  for (let i = 0; i < 5; i++) {
    const a = i * PI * 2 / 5;
    m.mieng('goc', 'tre', [que([cos(a) * .06, .06, sin(a) * .06], [cos(a) * .16, 1.04, sin(a) * .16], .062, .072)], { bong: .4 });
  }
  // dải lụa đỏ quấn bó đuốc + hai đuôi lụa bay phấp phới
  m.mieng('goc', 'do', [
    vong([0, .48, 0], .14, .048),
    vong([0, .88, 0], .20, .055),
    day([[.18, .86, 0], [.38, .66, .10], [.44, .44, .16]], [.046, .036, .022]),
    day([[-.18, .86, 0], [-.34, .68, -.08]], [.042, .024]),
  ], { bong: .52 });
  // ngọn lửa lớn nhiều tầng rực rỡ đỉnh đuốc
  m.mieng('goc', 'lua', [
    cau([0, 1.24, 0], [.28, .32, .28]),
    cau([.14, 1.36, .08], [.16, .24, .16], { xoay: [0, 0, -16] }),
    cau([-.14, 1.34, -.08], [.15, .22, .15], { xoay: [0, 0, 18] }),
  ], { sang: .92, bong: .6 });
  m.mieng('goc', 'vang', [cau([0, 1.36, 0], [.18, .32, .18])], { sang: .98 });
  m.mieng('goc', 'sang', [cau([0, 1.26, 0], [.11, .16, .11])], { sang: 1 });
  m.diem = { cao: 1.72, tam: [0, .84, 0], beo: .46 };
  await xuat(m, LUOI_DIR);
}

// ===== 15. KHÁNH ĐÁ (dc_khanhda): giá gỗ chạm son thếp vàng treo phiến khánh đá ngọc bích & tua lụa đỏ =====
async function lamKhanhDa() {
  const m = mk('dc_khanhda', { go: '#78221e', vang: '#f5c63c', ngoc: '#3eb8a8', ngoc2: '#a8fff0', do: '#e03028' }, { o: .038, sai: .0115 });
  // giá treo khánh gồm 2 chân đế, 2 cột trụ và xà ngang uốn đầu rồng
  m.mieng('goc', 'go', [
    hop([-.74, .08, 0], [.14, .08, .28], .03), hop([.74, .08, 0], [.14, .08, .28], .03),
    que([-.74, .12, 0], [-.70, 1.34, 0], .062, .054), que([.74, .12, 0], [.70, 1.34, 0], .062, .054),
    day([[-.94, 1.44, 0], [-.66, 1.32, 0], [0, 1.38, 0], [.66, 1.32, 0], [.94, 1.44, 0]], [.06, .068, .072, .068, .06]),
  ], { bong: .65 });
  m.mieng('goc', 'vang', [
    cau([-.96, 1.48, 0], .095), cau([.96, 1.48, 0], .095),
    que([0, 1.34, 0], [0, 1.06, 0], .028),
    vong([0, 1.04, 0], .075, .024, { xoay: [90, 0, 0] }),
  ], { bong: .9, sang: .3 });
  // phiến khánh đá hình chữ L cong mềm chạm khắc ngọc bích phát sáng thanh tao
  m.mieng('goc', 'ngoc', [
    day([[-.56, .66, 0], [-.30, .92, 0], [0, 1.00, 0], [.30, .92, 0], [.56, .66, 0]], [.13, .16, .18, .16, .13]),
    hop([0, .78, 0], [.34, .16, .06], .04),
  ], { bong: .88, sang: .36 });
  m.mieng('goc', 'ngoc2', [
    vong([0, .82, .06], .14, .028, { xoay: [90, 0, 0] }),
    vong([0, .82, -.06], .14, .028, { xoay: [90, 0, 0] }),
  ], { sang: .85, bong: .95 });
  // 2 tua rua đỏ rủ xuống hai bên giá khánh
  m.mieng('goc', 'do', [
    que([-.58, 1.28, 0], [-.58, .92, 0], .032, .052),
    que([.58, 1.28, 0], [.58, .92, 0], .032, .052),
  ], { bong: .48 });
  m.diem = { cao: 1.58, tam: [0, .78, 0], beo: 1.02 };
  await xuat(m, LUOI_DIR);
}

// ===== 16. KIỆU RƯỚC LÀNG (dc_kieuruoc): kiệu bát cống son thếp vàng mái cong 2 tầng và đôi đòn khiêng =====
async function lamKieuRuoc() {
  const m = mk('dc_kieuruoc', { do: '#cf2420', vang: '#f7c83c', go: '#6e1c1a', lua: '#ffe896', ngoc: '#36a892' }, { o: .046, sai: .0135 });
  // đôi đòn khiêng dài chạy dọc trục Z + sàn kiệu
  m.mieng('goc', 'go', [
    que([-.46, .24, -1.28], [-.46, .24, 1.28], .058),
    que([.46, .24, -1.28], [.46, .24, 1.28], .058),
    hop([0, .32, 0], [.54, .09, .54], .03),
  ], { bong: .62 });
  // 4 cột son + rèm trướng đỏ rực viền kiệu
  for (const sx of [-.42, .42]) for (const sz of [-.42, .42]) {
    m.mieng('goc', 'do', [que([sx, .38, sz], [sx, 1.08, sz], .052)], { bong: .72 });
  }
  m.mieng('goc', 'do', [
    // mái kiệu cong 2 tầng hoành tráng
    hop([0, 1.12, 0], [.66, .08, .66], .04),
    hop([0, 1.28, 0], [.48, .09, .48], .04),
    hop([0, 1.44, 0], [.28, .08, .28], .04),
    // yếm trướng đỏ rủ quanh kiệu
    hop([0, .96, .44], [.44, .12, .04], .02),
    hop([0, .96, -.44], [.44, .12, .04], .02),
  ], { bong: .76 });
  // chi tiết thếp vàng: đầu đao 4 góc mái, hồ lô đỉnh mái, ngai giữa & đầu rồng đòn khiêng
  m.mieng('goc', 'vang', [
    cau([0, 1.62, 0], .12),
    cau([0, .62, 0], [.22, .22, .20]),
    cau([-.46, .26, 1.32], .09), cau([.46, .26, 1.32], .09),
    cau([-.46, .26, -1.32], .09), cau([.46, .26, -1.32], .09),
    ...([-1, 1].flatMap(sx => [-1, 1].map(sz => cau([sx * .68, 1.20, sz * .68], .085)))),
    vong([0, 1.10, 0], .60, .032),
  ], { bong: .92, sang: .36 });
  // ánh hào quang ngọc & đèn lồng nhỏ giữa lòng kiệu
  m.mieng('goc', 'lua', [cau([0, .74, 0], .13)], { sang: .95 });
  m.mieng('goc', 'ngoc', [hop([0, .42, .46], [.34, .05, .04], .015), hop([0, .42, -.46], [.34, .05, .04], .015)], { bong: .82, sang: .25 });
  m.diem = { cao: 1.76, tam: [0, .82, 0], beo: 1.36 };
  await xuat(m, LUOI_DIR);
}

const ALL = [
  ['dc_chentra', lamChenTra],
  ['dc_chieng', lamChieng],
  ['dc_saovang', lamSaoVang],
  ['dc_vuongnuoc', lamVuongNuoc],
  ['dc_trongle', lamTrongLe],
  ['dc_daulua', lamDauLua],
  ['dc_dencot', lamDenCot],
  ['dc_banchu', lamBanChu],
  ['dc_khoai', lamKhoai],
  ['dc_che', lamChe],
  ['dc_omai', lamOmai],
  ['dc_banhda', lamBanhDa],
  ['dc_nuocvoi', lamNuocVoi],
  ['dc_machnha', lamMachNha],
  ['dc_ongbong', lamOngBong],
  ['dc_hatbong', lamHatBong],
  ['dc_chaohanh', lamChaoHanh],
  ['dc_moca', lamMoCa],
  ['dc_duigo', lamDuiGo],
  ['dc_amche', lamAmChe],
  ['dc_boduoc', lamBoDuoc],
  ['dc_khanhda', lamKhanhDa],
  ['dc_kieuruoc', lamKieuRuoc],
];

for (const [id, fn] of ALL) if (lam(id)) await fn();
console.log('Xong', ALL.filter(([id]) => lam(id)).length, 'đạo cụ 3D Hành Trang!');
