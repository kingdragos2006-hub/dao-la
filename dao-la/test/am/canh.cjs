// Tiếng theo cảnh: đủ chiêu, đủ gói, chiêu cùng con không trùng tiếng, sổ nguồn đủ. Không cần sân 3D: node test/am/canh.cjs
const fs=require('fs'),crypto=require('crypto'),G=__dirname+'/../../';const env=require('../env.cjs');
(async()=>{const e=env({w:800,h:360,dpr:.25,nhe:1,seed:3}),ev=e.X._ev,loi=[];const kt=(d,m)=>{if(!d)loi.push(m)};
const TC=ev('TC'),T=ev('TiengThu'),C=ev('TIENG_CANH'),ids=ev('SP_IDS'),ngu=fs.readFileSync(G+'am-thu/canh/NGUON.md','utf8');let n=0,tong=0,giong=[];
for(const g in C.TEP){const s=fs.readFileSync(G+'tieng/'+g+'.js','utf8'),m=/^TiengThu\.them\('(\w+)','(\w+)',(.*)\);\n$/s.exec(s);tong+=s.length;kt(m&&m[1]===g&&m[2]===C.TEP[g][1]&&s.length===C.TEP[g][0]&&crypto.createHash('sha256').update(m[3]).digest('hex').slice(0,8)===m[2],'gói hỏng '+g);kt(s.length<400e3,'gói quá nặng '+g)}
for(const f of fs.readdirSync(G+'tieng'))kt(!/^canh_/.test(f)||C.TEP[f.slice(0,-3)],'gói thừa '+f);
const nhom=new Map();for(const g in C.TEP)for(const t of C.TEP[g][2].split(' '))nhom.set(t,(nhom.get(t)||[]).concat(g));
for(const t in C.DO){for(let i=1;i<=C.DO[t];i++)kt(nhom.has('c_'+t+i),'thiếu mẫu '+t+i);kt(ngu.includes('| `'+t+'` |'),'sổ nguồn thiếu '+t)}
const da=new Set();for(const id of ids)for(const evo of [0,1,2]){const l=ev('knOf')(id,evo),bo=[];for(const k of l){const D=TC.doc(k);kt(D&&D.ten.length,'chiêu chưa có tiếng '+id+evo+' '+k);if(!D)continue;if(!da.has(k)){da.add(k);n++}for(const t of D.ten)kt(C.DO[t],k+' gọi tiếng lạ '+t);
 for(const t of TC.mau(k)){const c=nhom.get(t)||[];kt(c.some(g=>/^canh__/.test(g)||g==='canh_'+id),k+': '+t+' không nằm trong gói con này tải')}bo.push([k,new Set(D.ten)])}
 for(let i=0;i<bo.length;i++)for(let j=0;j<i;j++){const a=bo[i][1],b=bo[j][1],ch=[...a].filter(x=>b.has(x)).length,t=ch/(a.size+b.size-ch);if(t>=.7)giong.push(bo[i][0]+'~'+bo[j][0]+' '+t.toFixed(2))}}
kt(!giong.length,'chiêu cùng con nghe giống nhau: '+giong.join(', '));kt(tong<5e6,'tổng gói quá 5 MB');
kt(n===Object.keys(C.BANG).length,'bảng thừa chiêu '+Object.keys(C.BANG).filter(k=>!da.has(k)).join(' '));
// mẫu tiếng cảnh không bị phủ lớp chuông, mẫu cũ vẫn phủ
const b={};kt(T.dep('c_vut1',b,null)===b,'dep đụng vào tiếng cảnh');kt(e.errs.length===0,'lỗi trang '+e.errs[0]);
console.log(n,'chiêu,',Object.keys(C.DO).length,'tiếng,',nhom.size,'mẫu,',Object.keys(C.TEP).length,'gói',Math.round(tong/1024)+' KB');if(loi.length){console.log('HỎNG',loi.length+'\n'+loi.slice(0,30).join('\n'));process.exit(1)}console.log('đạt hết');process.exit(0)})().catch(x=>{console.log('HỎNG',x.stack);process.exit(1)});
