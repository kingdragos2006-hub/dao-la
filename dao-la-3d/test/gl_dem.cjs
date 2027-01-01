// WebGL2 rỗng có đếm
const g0=require('./gl_gia.cjs');const C=global.__C={draw:0,tri:0,prog:0,buf:0,tex:0,up:0,inst:0};
module.exports=(w,h)=>{const G=g0(w,h);const tri=(m,n)=>m===4?n/3:0;
const o={drawElements(m,n){C.draw++;C.tri+=n/3},drawArrays(m,a,n){C.draw++;C.tri+=n/3},drawElementsInstanced(m,n,t,o,k){C.draw++;C.tri+=n/3*k},drawArraysInstanced(m,a,n,k){C.draw++;C.tri+=n/3*k},createProgram(){C.prog++;return{}},createBuffer(){C.buf++;return{}},createTexture(){C.tex++;return{}},bufferData(a,d){C.up+=d&&d.byteLength||+d||0},bufferSubData(a,o,d,s,n){C.up+=n?n*d.BYTES_PER_ELEMENT:d.byteLength},texImage2D(...a){const d=a[a.length-1];C.up+=d&&d.byteLength||0},texSubImage2D(...a){const d=a[a.length-1];C.up+=d&&d.byteLength||0}};
for(const k in o)G[k]=o[k];return G};
