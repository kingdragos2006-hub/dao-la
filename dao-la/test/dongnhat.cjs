// Mỗi dạng một trục chỉ số: mọi đòn đánh, hồi máu, khiên của bốn chiêu (kể cả dáng hai, bẫy, hẹn nổ, phần thưởng) phải ăn đúng một công thức, và hai dạng khác trục không dùng chung mã chiêu có tỉ lệ.
const fs=require('fs'),vm=require('vm'),path=require('path');const S=path.join(__dirname,'../src/'),c={console,Math};vm.createContext(c);
const R=JSON.parse(vm.runInContext('(function(){'+['data','data2','data3','skills','van','van_lua','van_nuoc','van_co','van_dien','van_dat','van_gio','kit','kit26','engine'].map(f=>fs.readFileSync(S+f+'.js','utf8')).join('\n')+`
const loi=[];let dang=0,khoi=0;const coTiLe=d=>khoiCua(d).some(x=>x.suc||x.hoiT||x.khienT);
for(const id of SP_IDS)for(const e of SPECIES[id].mot?[0]:[0,1,2]){dang++;const s=SPECIES[id],q=KIT26[id],ten=s.ten[e],truc=q.truc[e];if(!truc){loi.push(ten+': chưa có trục');continue}
 for(const k of knOf(id,e)){const d=KN[k],o=q.b.includes(k)?0:(q.n1||[]).includes(k)?1:2;if(coTiLe(d)&&q.truc[o]!==truc)loi.push(ten+': '+k+' mang trục '+q.truc[o]+' của dạng khác, dạng này là '+truc);
  const st=o===2&&s.st2||s.st,hs=theoTu(truc,st),cs=Object.keys(hs).sort().join();
  const soi=(x,me)=>{if(!x)return;khoi++;const k2=x.k||me&&me.k,th=x.theo||me&&me.theo||{[k2==='c'?'cong':'phep']:1};if(x.suc&&Object.keys(th).sort().join()!==cs)loi.push(ten+' '+k+': đòn ăn '+Object.keys(th)+' thay vì '+cs);
   for(const a of ['hoiT','khienT'])if(x[a]){if(Object.keys(x[a]).sort().join()!==cs)loi.push(ten+' '+k+': '+a+' ăn '+Object.keys(x[a])+' thay vì '+cs);const s0=Object.keys(hs).map(c=>x[a][c]/hs[c]),l=Math.min(...s0),h=Math.max(...s0);if(h-l>Math.max(...Object.keys(hs).map(c=>1/hs[c]))+.01)loi.push(ten+' '+k+': '+a+' lệch tỉ lệ')}
   if(x.hoi||x.khien||x.hoiM||x.hoiY)loi.push(ten+' '+k+': còn phần hồi hay khiên theo % máu riêng');for(const a of ['sau','khi','hen'])if(x[a])soi(x[a][1],x);if(x.bay)soi(x.bay.lam,null);if(x.dang2)soi(x.dang2,null)};
  soi(d,null);const mo=vanKN(k,{dang:1});if(/undefined|NaN|\\?|\\{|0% máu/.test(mo.replace(/[1-9]0%/g,'')))loi.push(ten+' '+k+': mô tả hỏng: '+mo.slice(0,90))}}
return JSON.stringify({loi,dang,khoi})}).call(this)`,c));
for(const l of R.loi)console.log('SAI',l);console.log(R.dang+' dạng, '+R.khoi+' khối tác dụng, lỗi '+R.loi.length);process.exit(R.loi.length?1:0);
