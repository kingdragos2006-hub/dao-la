// Dịch bảng tiếng cảnh (bang.js) theo mốc thật của từng cảnh, chia gói mp3 rồi ghi:
//   ../../tieng/canh_*.js  các gói tiếng, tải lúc cần      ../../src/tiengcanh_bang.js  bảng đã dịch và mục lục gói
// Chạy: node dong_canh.cjs <thư mục mốc do do_moc.cjs ghi> <thư mục mp3 do nen.py ghi>
const fs=require('fs'),path=require('path'),crypto=require('crypto');const [,,MO,MP]=process.argv,D=__dirname,GOC=D+'/../../';
const B=new Function(fs.readFileSync(D+'/bang.js','utf8')+';return BANG_CANH')(),DO=JSON.parse(fs.readFileSync(MP+'/do.json')),V={};
for(const f of fs.readdirSync(MO).filter(f=>/\.json$/.test(f)))for(const v of JSON.parse(fs.readFileSync(MO+'/'+f)))V[v.k]=V[v.k]||v;
const MUC=fs.existsSync(D+'/muc.json')?JSON.parse(fs.readFileSync(D+'/muc.json')):{};const BAN={};for(const k in DO){const [t,i]=k.split('.');(BAN[t]=BAN[t]||[])[i-1]=DO[k]}
// tiếng vút, gió: đặt ở mốc thường thì kêu từ đầu; đứng sau dấu ^ thì lúc mạnh nhất rơi đúng mốc. Còn lại là tiếng chạm: cú chạm rơi đúng mốc
const DA=new Set('song_dang vut_nhe gio_giat tre_vut trong_don vu_to bay_vut gio_quat luoi_tung roi_vut vut canh_to vut_nang'.split(' '));
const KHONG=/^(@|rung$|nut$|may$|ve$|vung$|xoay$|LOI)/; // những mốc trò chơi không móc vào được hoặc đổi theo số địch
const loi=[],ra={},dung={};let nVut=0,nCho=0,nMoc=0;const r2=v=>String(Math.round(v*100)/100).replace(/^0\./,'.');
for(const con in B)for(const d of B[con].trim().split('\n')){const i=d.indexOf(':'),k=d.slice(0,i).trim(),v=V[k];if(!v){loi.push('không có cảnh '+k);continue}
 // mọi mốc theo thứ tự, kèm số lần
 const dem={},M=[{t:0,ten:'0',n:0}];for(let [t,c,a] of v.l){let id='';if(c==='am')c=a;else id=(a||'').split(' ')[0];if(t>v.T+50)continue;const n=dem[c]=(dem[c]||0)+1;M.push({t,ten:c,n});if(/^[a-z]\w*$/.test(id)&&c[0]!=='@'&&/^(hien|vat|nem|moc)$/.test(c)){const q=c+':'+id,m=dem[q]=(dem[q]||0)+1;M.push({t,ten:q,n:m,phu:1})}}
 const neo=t=>{let m=M[0];for(const x of M)if(!x.phu&&!KHONG.test(x.ten)&&x.t<=t&&x.t>=m.t)m=x.t===m.t&&m.ten!=='0'?m:x;return m};
 const R={};const them=(ten,tk)=>{(R[ten]=R[ten]||[]).push(tk)};
 for(const r of d.slice(i+1).trim().split(/\s+/)){const m=/^(\^?)(@?[a-zA-Z]+|0)(?::([a-z]+))?(\d+)?(?:-(\d+)|(\+))?=(.+)$/.exec(r);if(!m){loi.push('sai chữ '+k+' '+r);continue}
  let ten=m[2]+(m[3]?':'+m[3]:''),a=+m[4]||0,b=m[5]?+m[5]:m[6]?999:a;if(m[3]&&m[4]&&M.some(x=>x.ten===ten+m[4])){ten+=m[4];a=b=0}
  const hop=ten==='0'?[M[0]]:M.filter(x=>x.ten===ten&&(!a||x.n>=a&&x.n<=b));if(!hop.length){loi.push('mốc không xảy ra '+k+' '+r);continue}
  for(const t of m[7].split('+')){const q=/^([a-z_]+)(?:\*([\d.]+))?(?:!([\d.]+))?(?:@(\d+))?$/.exec(t);if(!q||!BAN[q[1]]){loi.push('tiếng lạ '+k+' '+t);continue}
   const [,s,nh,vo,tre]=q;(dung[s]=dung[s]||new Set).add(con);const nhN=+nh||1,ghi=(ten,dau,tr)=>them(ten,(dau?'~':'')+s+(nhN!==1?'*'+r2(nhN):'')+(vo?'!'+r2(+vo):'')+(Math.round(tr)?'@'+Math.round(tr):''));
   if(m[1]){const x=hop[0],mo=(BAN[s][0][1]||BAN[s][0][3]*800)/nhN,s0=x.t-mo,g=neo(Math.max(0,s0));ghi(g.ten+(g.n||''),1,s0-g.t);nVut++}
   else if(tre>250||ten==='0'&&tre){for(const x of hop){const t1=x.t+ +tre,g=neo(t1);ghi(g.ten+(g.n||''),DA.has(s),t1-g.t)}nCho++}
   else{ghi(ten+(a?(m[3]?'#':'')+(a===b?a:b===999?a+'+':a+'-'+b):''),DA.has(s),+tre||0);nMoc++}}}
 ra[k]=(MUC[k]&&MUC[k]!==1?'%'+r2(MUC[k])+' ':'')+Object.entries(R).map(([a,l])=>a+'='+l.join('+')).join(' ')}
// gói: tiếng từ CHUNG con trở lên dùng thì nằm gói theo chất, còn lại nằm gói riêng của con
const CHUNG=4,NHOM=[['nuoc',/^(nuoc|song|bot|cheo|rot|phun|xeo|mua_|bun|loi_bun|nhai|can$|gion)/],['dat',/^(da_|dat_|gom|ngoi|nghien|con_lan|xoay|than)/],['go',/^(go_|tre_|la_|rom_|cay|mo_tre|day_|keo|giay|vai|but)/],['lua',/^(lua|no_|dien|hoi_|khoi|tho|gio|tia|sam|set|loc|lo_xo)/],['nhip',/./]];
const G={};for(const s in dung){if(dung[s].size>=CHUNG||s==='dat_phich'){const n='canh__'+(/^(vut|vut_nhe|vut_nang|vu_to|roi_vut|bay_vut|dat_vo|dat_phich|no_vua|da_nang|am_ap|mong_nhe)$/.test(s)?'chung':NHOM.find(x=>x[1].test(s))[0]);(G[n]=G[n]||[]).push(s)}else for(const c of dung[s]){const n='canh_'+c;(G[n]=G[n]||[]).push(s)}}
for(const f of fs.readdirSync(GOC+'tieng'))if(/^canh_/.test(f)&&!G[f.slice(0,-3)])fs.unlinkSync(GOC+'tieng/'+f);
const TEP={};let tong=0;for(const g of Object.keys(G).sort()){const o=[];for(const s of G[g].sort())BAN[s].forEach((x,i)=>o.push(`c_${s}${i+1}:[${x[0]},${x[1]},'${fs.readFileSync(`${MP}/${s}.${i+1}.mp3`).toString('base64')}']`));const th='{'+o.join(',')+'}',ma=crypto.createHash('sha256').update(th).digest('hex').slice(0,8),s=`TiengThu.them('${g}','${ma}',${th});\n`;{const f=GOC+'tieng/'+g+'.js';if(!fs.existsSync(f)||fs.readFileSync(f,'utf8')!==s)fs.writeFileSync(f,s)}TEP[g]=[s.length,ma,o.map(x=>x.split(':')[0]).join(' ')];tong+=s.length}
fs.writeFileSync(GOC+'src/tiengcanh_bang.js',`// Bảng tiếng từng cảnh chiêu, do am-thu/canh/dong_canh.cjs dịch từ am-thu/canh/bang.js. Đừng sửa tay.
// Mỗi chiêu: mốc=tiếng+tiếng. Mốc là tên mốc trong cảnh 3D kèm lần thứ mấy; tiếng: tên*cao độ!to nhỏ@trễ phần nghìn giây, có ~ thì kêu từ đầu, không thì cú chạm rơi đúng mốc. Số sau % là mức to nhỏ chung của chiêu
const TIENG_CANH = {
  TEP: ${JSON.stringify(TEP)},
  DO: ${JSON.stringify(Object.fromEntries(Object.entries(BAN).filter(([s])=>dung[s]).map(([s,l])=>[s,l.length])))},
  BANG: {
${Object.entries(ra).map(([k,s])=>`    ${k}: '${s}',`).join('\n')}
  },
};
`);
console.log(Object.keys(ra).length,'chiêu,',Object.keys(dung).length,'tiếng; gắn thẳng mốc',nMoc,'lấy đà',nVut,'hẹn giờ',nCho);console.log('gói',Object.keys(TEP).length,Math.round(tong/1024),'KB;',Object.entries(TEP).filter(x=>/__/.test(x[0])).map(x=>x[0]+' '+Math.round(x[1][0]/1024)).join(', '));console.log('bảng',Math.round(fs.statSync(GOC+'src/tiengcanh_bang.js').size/1024),'KB');if(loi.length)console.log('LỖI '+loi.length+'\n'+loi.join('\n'));
