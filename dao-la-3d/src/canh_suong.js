// ===== Bãi Sương: bãi cỏ ven làng lúc sáng sớm, đêm thì trăng tròn và đom đóm. Lưới nướng sẵn: luoi/san_suong_*.js =====
// Năm lượt vẽ: mặt đất, đồ gần, đồ lặt vặt, phần xa (ghép luôn vòm trời), sương (ghép luôn đom đóm).
SAN_VUNG.suong = (scene, o = {}) => {
  const dem = o.dem ? 1 : 0, U = { loC: CL.lo, gioC: { value: 0 }, toiC: { value: 0 }, roiC: { value: 1 }, demC: { value: dem }, song: { value: [0, 1].map(() => new THREE.Vector4(0, 0, 9, 0)) }, khoiMau: { value: new THREE.Color(dem ? '#7198c4' : '#e3ebd2') }, coDep: CL.dep }, nhom = new THREE.Group(); nhom.name = 'canh';
  scene.background = new THREE.Color(dem ? '#24345c' : '#cfe3c8'); scene.fog = null;
  const bo = []; // lưới và vật liệu tự dựng, bỏ đi khi rời sân

  // --- sóng đất khi giậm mạnh: cả bãi là một tấm đất mềm, gợn tròn lan ra ---
  const SONG = `
uniform vec4 song[2];
float nhunS(vec2 p) { float h = 0.; for (int i = 0; i < 2; i++) { vec4 s = song[i]; float d = length(p - s.xy), t = s.z - d * .085; if (s.w <= 0. || t < 0. || t > .36) continue; float a = t < .2 ? sin(t / .2 * 3.1416) : -.32 * sin((t - .2) / .16 * 3.1416); h += a * s.w * smoothstep(.3, 1.4, d) * exp(-d * .3); } return h * .13; }`;
  const LAY = `
attribute vec4 skinIndex; attribute vec4 skinWeight; varying float vNang; varying float vDen; uniform float gioC, roiC;${SONG}
float ngauC(float n) { return fract(sin(n * 91.7 + 3.1) * 4375.85); }
vec3 layC(vec3 p, out vec3 np, vec3 n) { float g = skinIndex.x; np = n; vDen = 0.;
  if (g < .5) return p; if (g > 6.5) { vDen = 1.; return p; }
  if (g > 2.5 && g < 3.5) { float k = max(p.y - .8, 0.); p.x += (sin(gioC * .8 + p.x * .5) * .03 + sin(gioC * 2.1 + p.y * 2. + p.x * 3.) * .008) * k; p.z += sin(gioC * .7 + p.x) * .012 * k; }
  else if (g > 3.5 && g < 4.5) { float k = max(p.y + .02, 0.), l = sin(gioC * .9 - p.x * .55 + p.z * .3) * .5 + .5; p.x += (sin(gioC * 1.7 + p.x * 1.3 + p.z) * .2 + l * l * .3) * k * k; p.y += nhunS(p.xz) * 1.3; }
  else if (g > 4.5 && g < 5.5) { float s = skinIndex.y, a = ngauC(s), b = ngauC(s + 17.), T = 10. + 7. * b, t = fract(gioC / T + a), q = gioC * (1.1 + a) + s; // lá tre bay
    float cx = cos(q), sx = sin(q), cy = cos(q * .7 + a * 6.), sy = sin(q * .7 + a * 6.); mat3 m = mat3(cy, 0., -sy, 0., 1., 0., sy, 0., cy) * mat3(1., 0., 0., 0., cx, sx, 0., -sx, cx); np = m * n; float to = smoothstep(0., .04, t) * smoothstep(1., .97, t) * roiC;
    p = m * p * to + vec3(-10. + 11. * b + t * 4.6 + sin(q * .9) * .5, 3.6 - t * 3.6, -6.4 + 3.4 * ngauC(s + 5.) + cos(q * .7) * .3); }
  return p; }`;
  // nen: mặt đất. Đất trống (khớp 1) nhận khoảng cách tới bờ cỏ để tối nhẹ dưới mép
  const vatLieu = (q) => { const m = matDat(q), goc = m.onBeforeCompile; m.onBeforeCompile = s => {
      goc(s); Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + (q.nen ? `
attribute vec4 skinIndex; attribute vec4 skinWeight; varying float vNang, vSong; varying vec2 vDat;${SONG}` : LAY + GIO_L)).replace('#include <beginnormal_vertex>', q.nen ? `#include <beginnormal_vertex>
{ float h0 = nhunS(position.xz); objectNormal = normalize(objectNormal + vec3(h0 - nhunS(position.xz + vec2(.2, 0.)), 0., h0 - nhunS(position.xz + vec2(0., .2))) * 9.); }` : '#include <beginnormal_vertex>').replace('#include <begin_vertex>', `#include <begin_vertex>
${q.nen ? 'vNang = skinWeight.y; vDat = vec2(skinIndex.x, skinIndex.y / 255. * 2. - 1.5); vSong = nhunS(position.xz); transformed.y += vSong; vSong = nhunS(position.xz * .97) - nhunS(position.xz * 1.03) * .6 - max(-vSong, 0.) * 2.;' : 'vNang = skinWeight.y; vec3 npC; transformed = layC(transformed, npC, normal); float gk = skinIndex.x > 2.5 && skinIndex.x < 3.5 ? pow(max(position.y - .6, 0.), 1.7) * .1 : skinIndex.x > 3.5 && skinIndex.x < 4.5 ? min(pow(max(position.y + .02, 0.), 2.) * 1.5, .7) : 0.; transformed = gioL(transformed, gk);'}`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vNang; uniform float toiC, gioC, demC; uniform vec3 khoiMau; ${q.nen ? 'varying vec2 vDat; varying float vSong;' : 'varying float vDen;'}
const vec3 DEN1 = vec3(.92, 1.25, -5.2), DEN2 = vec3(3.68, 1.25, -5.2);`)
        .replace('reflectedLight.indirectDiffuse *= mix(.35, 1., ao);', `reflectedLight.indirectDiffuse *= mix(.42, 1., ao); reflectedLight.directDiffuse *= mix(vec3(.24, .27, .3), vec3(1.2, 1.1, .94), vNang); reflectedLight.indirectDiffuse *= vec3(.9, .96, .95);
${q.nen ? `reflectedLight.directDiffuse *= 1. + clamp(vSong * 3.4, -.4, .3); if (vDat.x > .5) { float g = smoothstep(-.5, .02, vDat.y); reflectedLight.directDiffuse *= mix(vec3(1.), vec3(.84, .96, 1.16), demC) * (1. - g * .42); reflectedLight.indirectDiffuse *= 1. - g * .3; }` : ''}
if (demC > .5) { float d1 = distance(vP0, DEN1), d2 = distance(vP0, DEN2); reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.5, .72, .24) * (exp(-d1 * d1 * .55) + exp(-d2 * d2 * .55)) * .9; }`);
      if (q.nen) s.fragmentShader = s.fragmentShader.replace('sm = mix(sm, nhuom, nhuomK);', `if (dep > .5) { float a1 = texture2D(anhVan, vP0.xz * .085).b, a2 = texture2D(anhVan, vP0.zx * .21 + .4).b; if (vDat.x > .5) { sm = mix(sm, vec3(.8, .72, .54), smoothstep(.7, .86, a1) * .45); sm = mix(sm, vec3(.5, .56, .26), smoothstep(-.9, -.1, vDat.y) * smoothstep(.62, .8, a2) * .6); } else { float a3 = texture2D(anhVan, vP0.xz * .034 + .2).b; sm = mix(sm, sm * vec3(.74, .84, .82), smoothstep(.72, .5, a3) * .8); sm = mix(sm, sm * vec3(1.3, 1.18, .86), smoothstep(.62, .84, a2) * .8); } }
sm = mix(sm, nhuom, nhuomK);`);
      s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float rC = length(vP0.xz), xaC = smoothstep(7., 24., rC); outgoingLight = mix(outgoingLight, khoiMau * mix(.72, .34, demC), xaC * (.14 + .46 * exp(-max(vP0.y, 0.) * .9))); ${q.nen ? '' : 'outgoingLight = mix(outgoingLight, mix(outgoingLight * 1.15, vec3(1.3, .6, .17) * (.62 + .5 * normal.z), demC), vDen);'}
outgoingLight *= mix(vec3(1.), ${q.nen ? 'mix(vec3(.6, .64, .8), vec3(.22, .27, .42), smoothstep(3., 10., rC))' : 'vec3(.2, .24, .38)'}, toiC);
#include <opaque_fragment>`);
    }; m.customProgramCacheKey = () => 'canhSuong' + (q.nen ? 1 : 0); bo.push(m); return m; };

  // --- trời, dùng chung cho vòm trời và mặt nước ---
  const TROI = `
uniform float toiC, demC, coDep, gioC; uniform sampler2D anhVan; uniform vec3 khoiMau; const vec3 TRANG = vec3(.738, .122, -.664), TRANG2 = vec3(.80, .39, -.455);
vec3 troiS(vec3 d) { float h = d.y; if (coDep > .5) h += (texture2D(anhVan, vec2(atan(d.x, -d.z) * .8, h * 3.2)).b - .75) * .03;
  if (demC > .5) { vec3 c = mix(vec3(.13, .2, .36), vec3(.06, .11, .26), smoothstep(.0, .22, h)); return mix(c, vec3(.022, .042, .13), smoothstep(.16, .7, h)); }
  vec3 c = mix(vec3(.98, .88, .62), vec3(.8, .84, .62), smoothstep(.02, .16, h)); c = mix(c, vec3(.42, .68, .58), smoothstep(.12, .42, h)); return mix(c, vec3(.2, .48, .46), smoothstep(.36, .9, h)); }
vec3 trangS(vec3 d, vec3 t, float r, vec3 c) { float g = distance(d, t); if (g > .7) return c; vec2 q = vec2(dot(d - t, normalize(vec3(-t.z, 0., t.x))), d.y - t.y) / r; c += vec3(.5, .52, .5) * exp(-g * 9.) * .35;
  float k = smoothstep(1., .93, length(q)); vec3 m = vec3(1., .9, .62) * (.98 - .2 * smoothstep(.34, .26, length(q - vec2(-.35, .28))) - .2 * smoothstep(.42, .34, length(q - vec2(.36, -.22))) - .16 * smoothstep(.2, .14, length(q - vec2(-.12, -.5)))); return mix(c, m * 1.05, k); }`;

  // --- phần xa: nước (chat.g > .5), lùm cây, đồi, mây (khớp 6), vòm trời (khớp 9) ---
  const mXa = new THREE.ShaderMaterial({ uniforms: { ...U, anhVan: CL.anh }, vertexShader: `
attribute vec4 mauDat, chat, skinIndex; varying vec3 vC, vP; varying vec4 vX; uniform float gioC, demC;
void main() { vec3 p = position, n = normalize(normal); float g = skinIndex.x; vP = p; vX = vec4(abs(n.y) > .75 ? 1. : 0., 0., chat.g, 0.);
  if (g > 8.5) { vX.w = 2.; vC = vec3(0.); p += vec3(cameraPosition.x, 0., cameraPosition.z); }
  else { if (g > 5.5) { p.x += sin(gioC * .05 + floor(p.x * .05)) * 1.4; vX.w = 1.; }
    vec3 c = pow(mauDat.rgb, vec3(2.2)); float l = max((dot(n, normalize(vec3(-4.5, 8., 6.))) + .35) / 1.35, 0.);
    vec3 as = demC > .5 ? mix(vec3(.05, .08, .14), vec3(.1, .16, .27), n.y * .5 + .5) + vec3(.16, .24, .4) * l : mix(vec3(.42, .5, .46), vec3(.6, .74, .74), n.y * .5 + .5) * .85 + vec3(.86, .76, .54) * l * .74;
    vC = c * as; if (g > 5.5) vC = demC > .5 ? c * vec3(.13, .18, .3) : mix(vC, c, .6); float r = length(p.xz); vX.y = smoothstep(13., 90., r); }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); gl_Position.z = min(gl_Position.z, gl_Position.w * .99999); }`, fragmentShader: `
varying vec3 vC, vP; varying vec4 vX; ${TROI}${GIO_N}
float saoS(vec3 d) { vec2 q = vec2(atan(d.x, -d.z) * 26., d.y * 30.), i = floor(q), f = fract(q) - .5; float h = fract(sin(dot(i, vec2(12.99, 78.23))) * 43758.5), k = fract(h * 57.3); vec2 o = vec2(k - .5, fract(h * 91.7) - .5) * .6; return step(.72, h) * smoothstep(.09 + .07 * k, .02, length(f - o)) * (.7 + .3 * sin(gioC * (1. + k * 2.) + h * 40.)); }
void main() { vec3 c = vC; float dem = demC;
  if (vX.w > 1.5) { vec3 d = normalize(vP); c = troiS(d); if (dem > .5) { c += vec3(.8, .86, 1.) * saoS(d) * smoothstep(.04, .2, d.y); c = trangS(d, TRANG, .07, c); } else c = mix(c, vec3(1., .95, .76), .5 * exp(-pow(distance(d, TRANG) * 1.7, 2.) * 2.)); }
  else if (vX.z > .5) { // nước: đất bóng xanh ngọc, soi trời, gợn nhẹ
    vec3 v = normalize(vP - cameraPosition); vec2 s = vec2(0.); float ca = .5; if (coDep > .5) { vec3 a = texture2D(anhVan, vP.xz * .13 + vec2(gioC * .006, gioC * .004)).rgb, b = texture2D(anhVan, vP.zx * .19 + vec2(-gioC * .005, gioC * .007)).rgb; s = a.xy + b.yx - 1.; ca = a.b; }
    vec3 n = normalize(vec3(s.x * .045, 1., s.y * .045)), r = reflect(v, n); r.y = abs(r.y); float f = .22 + .78 * pow(1. - max(dot(-v, n), 0.), 3.); vec3 t = troiS(r); c *= mix(.86, 1.12, ca); 
    if (dem > .5) { c = mix(c, t * 1.5, f * .8); c = trangS(normalize(r + vec3(0., s.x * .05, 0.)), TRANG2, .07, c); } else c = mix(c, t, f * .62);
    float w = sin(vP.z * 2.6 + sin(vP.x * 1.4 + gioC * .3) * 1.3 + gioC * .35) * .5 + .5; c = mix(c, dem > .5 ? vec3(.24, .36, .58) : vec3(.93, .97, .82), smoothstep(.9, 1., w) * (dem > .5 ? .35 : .5)); if (coDep > .5) c = gioN(c, vP.xz, 1.); }
  else { if (coDep > .5) { vec3 t = texture2D(anhVan, vX.x > .5 ? vP.xz * .13 : vP.xy * .06 + vP.z * .017).rgb; c *= mix(1., .84 + .32 * t.b + (t.r - t.g) * .26, vX.w > .5 ? .45 : 1. - vX.y * .5); }
    if (vX.w < .5) { float chan = exp(-max(vP.y, 0.) * mix(.55, .13, vX.y)); c = mix(c, khoiMau * mix(.78, .42, dem), clamp(vX.y * .42 + chan * .42, 0., .85)); } }
  c *= mix(vec3(1.), vec3(.2, .24, .38), toiC); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }); bo.push(mXa);
  // ghép vòm trời vào cuối lưới phần xa để vẽ chung một lượt, sau cùng cho đỡ tô chồng
  const xaTroi = () => { const g = hinhLuoi('san_suong_xa'), s = new THREE.SphereGeometry(120, 20, 12, 0, Math.PI * 2, 0, Math.PI * .56), n = g.attributes.position.count, k = s.attributes.position.count, q = new THREE.BufferGeometry(), noi = (A, L, b) => { const a = new A(L * (n + k)); a.set(b, 0); return a; }; const P = noi(Float32Array, 3, g.attributes.position.array); P.set(s.attributes.position.array, n * 3); const N = noi(Int8Array, 4, g.attributes.normal.array); for (let i = 0; i < k; i++) N[(n + i) * 4 + 1] = 127; const C = noi(Uint8Array, 4, g.attributes.mauDat.array), M = noi(Uint8Array, 4, g.attributes.chat.array), I = noi(Uint8Array, 4, g.attributes.skinIndex.array); for (let i = 0; i < k; i++) I[(n + i) * 4] = 9;
    const si = s.index.array, gi = g.index.array, ix = new Uint16Array(gi.length + si.length); ix.set(gi); for (let i = 0; i < si.length; i += 3) { ix[gi.length + i] = n + si[i]; ix[gi.length + i + 1] = n + si[i + 2]; ix[gi.length + i + 2] = n + si[i + 1]; } const at = (t, a, z, nm) => q.setAttribute(t, new THREE.BufferAttribute(a, z, nm)); at('position', P, 3); at('normal', N, 4, true); at('mauDat', C, 4, true); at('chat', M, 4, true); at('skinIndex', I, 4); q.setIndex(new THREE.BufferAttribute(ix, 1)); s.dispose(); bo.push(q); return q; };

  // --- sương: dải cong quanh chân đồi (loại 0), mảng nằm là là (1), đom đóm hoặc hạt cỏ bay (2) ---
  let nSuong = 0; const suong = () => { let h = 4177; const R = () => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; }, rr = (a, b) => a + (b - a) * R(), P = [], D = [], E = [], I = [];
    const dinh = (p, d, e) => { P.push(...p); D.push(...d); E.push(...e); return P.length / 3 - 1; }, tu = (a, b, c, d) => I.push(a, b, c, a, c, d);
    for (const [r, cao, day, mo] of [[62, 5.6, -.6, .9], [38, 3.9, -.6, .85], [23, 2.6, -.5, .72], [15.5, 1.6, -.2, .42]]) { const n = 26, g0 = -124, g1 = r > 20 ? 144 : 60, sd = R() * 9; let c = null; for (let i = 0; i <= n; i++) { const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180, x = Math.sin(a) * r, z = -Math.cos(a) * r, m = Math.min(1, i / 3, (n - i) / 3), v = [0, .4, 1].map(t => dinh([x, day + cao * t, z], [a * r * .02 + sd, t, 0, 0], [0, mo * m, r, 0])); if (c) { tu(c[0], v[0], v[1], c[1]); tu(c[1], v[1], v[2], c[2]); } c = v; } }
    for (const [x, z, a, b, y, mo] of [[9.4, -1, 1.7, 6.2, .3, .4], [9.4, -5, 3.4, 3, .42, .45], [3.5, -9.2, 5.5, 2.2, .5, .5], [-4, -9.4, 6, 2, .5, .5], [-9.5, -3, 3, 4.4, .36, .42], [-10.5, 4, 3.6, 4, .3, .36], [13.4, 2, 3, 6, .5, .5], [14, -8, 5, 4, .7, .5], [2, -14, 8, 3, .8, .55], [-11, -12, 6, 3.4, .8, .5]]) { const s = R() * 9, k = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => dinh([x + u * a, y, z + v * b], [u, v, s, 0], [1, mo, 0, 0])); tu(k[0], k[3], k[2], k[1]); }
    nSuong = I.length;
    for (let i = 0; i < (dem ? 46 : 22); i++) { let x, z; do { x = rr(-12, 12.5); z = rr(-11, 5.5); } while (Math.abs(x) < 5.6 && z > -4.6); const y = rr(.25, 1.7), s = R(), co = rr(.1, .16), ph = R() * 6.28, k = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => dinh([x, y, z], [u, v, s, co], [2, 1, ph, 0])); tu(...k); }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); q.setAttribute('oS', new THREE.BufferAttribute(new Float32Array(D), 4)); q.setAttribute('kS', new THREE.BufferAttribute(new Float32Array(E), 4)); q.setIndex(new THREE.BufferAttribute(new Uint16Array(I), 1)); bo.push(q); return q; };
  const mSuong = new THREE.ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U, anhVan: CL.anh }, vertexShader: `
attribute vec4 oS, kS; varying vec4 vO, vK; uniform float gioC, demC;
void main() { vec3 p = position; vO = oS; vK = kS; vec4 q;
  if (kS.x > 1.5) { float t = gioC * (demC > .5 ? .35 : .22), s = kS.z; p += vec3(sin(t * 1.3 + s) * .9 + sin(t * .53 + s * 3.) * .7, sin(t * 1.7 + s * 2.) * .35, cos(t * 1.1 + s * 1.7) * .8); float n = .5 + .5 * sin(gioC * (1.1 + oS.z) + s * 5.); vK.y = demC > .5 ? smoothstep(.15, .8, n) : .5; q = viewMatrix * vec4(p, 1.); q.xy += oS.xy * oS.w * (demC > .5 ? 1.35 : .42); }
  else { if (kS.x > .5) { p.x += sin(gioC * .06 + oS.z) * 1.1; p.z += cos(gioC * .05 + oS.z * 2.) * .5; } q = viewMatrix * vec4(p, 1.); }
  gl_Position = projectionMatrix * q; }`, fragmentShader: `
varying vec4 vO, vK; uniform float gioC, demC, toiC; uniform vec3 khoiMau; uniform sampler2D anhVan;
void main() { vec4 c;
  if (vK.x > 1.5) { float r = length(vO.xy); if (r > 1.) discard; if (demC > .5) { float a = smoothstep(.2, .1, r) + exp(-r * r * 5.) * .42 * (1. - r); c = vec4(mix(vec3(.55, .95, .3), vec3(1., 1., .7), smoothstep(.24, .1, r)) * a * vK.y, a * .15 * vK.y); } else { float a = smoothstep(1., .3, r) * .6; c = vec4(vec3(1., .97, .84) * a, a); } }
  else { float a; if (vK.x < .5) { float n = texture2D(anhVan, vec2(vO.x + gioC * .0016, vO.y * .22 + .1)).b, n2 = texture2D(anhVan, vec2(vO.x * 2.3 - gioC * .0024, vO.y * .3 + .6)).b; float y = vO.y + (n - .62) * .9 + (n2 - .62) * .4; a = smoothstep(1., .25, y) * smoothstep(0., .16, vO.y) * smoothstep(1., .7, vO.y); }
    else { float r = length(vO.xy), n = texture2D(anhVan, vO.xy * .16 + vO.z + vec2(gioC * .004, 0.)).b, n2 = texture2D(anhVan, vO.yx * .33 + vO.z - vec2(gioC * .003, 0.)).b; a = smoothstep(1., .1, r + (n - .62) * .7 + (n2 - .62) * .3) * smoothstep(1., .5, r); }
    a *= vK.y * (vK.x < .5 ? .95 : .62); c = vec4(khoiMau * mix(.7, .62, demC) * a, a); }
  c.rgb *= mix(vec3(1.), vec3(.25, .3, .46), toiC); gl_FragColor = c;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }); bo.push(mSuong);

  const mGan = vatLieu({ vai: .6, luc: .6 }), mNen = vatLieu({ vai: .5, luc: .55, nen: 1 });
  const dat = (geo, mat, thu, nhan) => { const m = new THREE.Mesh(geo, mat); m.castShadow = false; m.receiveShadow = !!nhan; m.frustumCulled = false; m.renderOrder = thu; m.matrixAutoUpdate = false; nhom.add(m); return m; };
  dat(hinhLuoi('san_suong_nen'), mNen, 1, 1); dat(hinhLuoi('san_suong_gan'), mGan, 2); const phu = dat(hinhLuoi('san_suong_phu'), mGan, 3); dat(xaTroi(), mXa, 4); const may = dat(suong(), mSuong, 5);
  scene.add(nhom); let bao = 0;
  return { nhom, vat: [[2.3, -5.95, 1.5, 3.2], [-9.4, -8.3, 1.4, 5], [6.7, -9.3, 1.9, 3.4], [-1.8, -9.8, 1.6, 3.2]],
    thoiTiet: { gio: [.82, .24], sucGio: .45, nang: dem ? '#b4caff' : '#fff1d2', mua: .12, dem, nguonNuoc: [6.8, -5.2], kieuNuoc: 'ao' },
    den: dem ? { troi: ['#8fb0ea', '#3f5a66', 1.25], nang: ['#b4caff', 1.6], lung: ['#8fb8ff', 1.1], phoi: 1.06 } : { troi: ['#e2f3ec', '#c2bd8c', 1.7], nang: ['#fff1d2', 2.45], lung: ['#bfe3dc', .85], phoi: 1.05 },
    capNhat(t, dt) { U.gioC.value = t; for (const s of U.song.value) if (s.w > 0) { s.z += dt; if (s.z > 1.4) s.w = 0; } },
    datChat(k) { const d = k !== 'nhe'; phu.visible = d; U.roiC.value = d ? 1 : 0; may.geometry.setDrawRange(0, d ? Infinity : 26 * 4 * 3 * 3); },
    toi(k) { U.toiC.value = k < 0 ? 0 : k > 1 ? 1 : k; },
    gach(x, z, luc = 1) { const s = U.song.value[bao = 1 - bao]; s.set(x, z, 0, luc); },
    huy() { scene.remove(nhom); for (const id of ['nen', 'gan', 'phu', 'xa']) { const g = LUOI['san_suong_' + id]; if (g && g.geo) g.geo.dispose(); } for (const b of bo) b.dispose(); nhom.clear(); } };
};
