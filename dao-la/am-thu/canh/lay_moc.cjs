// lấy mốc từ tệp chay.cjs ghi -> dạng dong_canh.cjs đọc
const fs=require('fs');const [,,ra,...f]=process.argv;const V=[];for(const x of f)for(const r of JSON.parse(fs.readFileSync(x)))V.push({id:r.id,evo:r.evo,k:r.k,T:r.T,l:r.c.filter(c=>c[1]!=='0').map(([t,a])=>{const [c,id]=a.split(':');return [t,c,id||'']})});fs.writeFileSync(ra,JSON.stringify(V));console.log(V.length);
