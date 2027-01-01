// Tiếng theo cảnh trong trận 3D: chiêu nào cũng kêu theo cảnh, đòn trừ máu phải có tiếng chạm sát bên. node tiengcanh.cjs <phần> <số phần>
const cp=require('child_process'),fs=require('fs'),os=require('os'),path=require('path'),G=path.resolve(__dirname,'../../dao-la');const [,,ph='0',sp='8']=process.argv,f=path.join(os.tmpdir(),`tiengcanh_${process.pid}.json`);
const r=cp.spawnSync(process.execPath,[G+'/am-thu/canh/chay.cjs',ph,sp,f],{encoding:'utf8',env:process.env});if(r.status){console.log('HỎNG',r.stdout,r.stderr);process.exit(1)}
const MOC={};for(const g of fs.readdirSync(G+'/tieng').filter(g=>/^canh_/.test(g)))new Function('TiengThu',fs.readFileSync(G+'/tieng/'+g,'utf8'))({them(a,b,o){for(const k in o)MOC[k]=o[k][1]/1e3}});
const R=JSON.parse(fs.readFileSync(f)),loi=[];fs.unlinkSync(f);let n=0,sat=0,nhieu=0;
for(const r of R){const c=r.l.filter(a=>a[1].startsWith('c_'));if(!r.canh||!c.length){loi.push(r.k+' không kêu theo cảnh');continue}
 const cham=c.map(a=>a[0]+(MOC[a[1]]-a[4])/a[3]*1e3);if(r.d.suc)for(const h of new Set(r.c.filter(x=>x[1]==='@hit').map(x=>x[0]))){n++;const d=Math.min(...cham.map(t=>Math.abs(t-h)));if(d<=25)sat++;if(d>90)loi.push(r.k+' trúng lúc '+h+' mà tiếng gần nhất lệch '+Math.round(d)+' ms')}
 const t=r.l.filter(a=>a[1][0]!=='~').map(a=>a[0]).sort((a,b)=>a-b);for(let i=0;i<t.length;i++){let k=i;while(k<t.length&&t[k]<t[i]+120)k++;nhieu=Math.max(nhieu,k-i);if(k-i>12)loi.push(r.k+' dồn '+(k-i)+' tiếng trong 120 ms')}}
console.log(R.length,'chiêu,',n,'đòn trúng,',sat,'đòn tiếng chạm lệch không quá 25 ms; dồn nhiều nhất',nhieu,'tiếng trong 120 ms');if(loi.length||/Am\.loi \S/.test(r.stdout)){console.log('HỎNG',r.stdout.slice(-200),loi.slice(0,20).join('\n'));process.exit(1)}console.log('đạt hết');
