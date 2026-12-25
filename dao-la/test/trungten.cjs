// Tên khai báo ở mức ngoài cùng có trùng giữa các tệp không (trùng là trang không chạy). node test/trungten.cjs
const fs=require('fs'),vm=require('vm');const m=/F=\[(.*?)\]/.exec(fs.readFileSync(''+__dirname+'/../build.py','utf8'));const L=m[1].match(/'(\w+)'/g).map(s=>s.slice(1,-1));const T={};
for(const f of L){const s=fs.readFileSync(''+__dirname+'/../src/'+f+'.js','utf8');const seen=new Set();
 // thử từng tên ứng viên: thêm "let ten" trước tệp, nếu báo trùng thì tên đó khai báo ở mức ngoài cùng
 const c=new Set([...s.matchAll(/(?:^|[\s,;{(])([A-Za-z_$][\w$]*)\s*(?:=(?!=)|\()/g)].map(x=>x[1]).concat([...s.matchAll(/(?:function|class|let|const|var)\s+([A-Za-z_$][\w$]*)/g)].map(x=>x[1])));
 for(const k of c){try{new vm.Script('let '+k+';\n'+s)}catch(e){if(/already been declared/.test(e.message)&&e.message.includes("'"+k+"'"))(T[k]=T[k]||[]).push(f)}}}
const D=Object.entries(T).filter(([k,v])=>v.length>1);console.log('tên ngoài cùng',Object.keys(T).length,'trùng',JSON.stringify(D));
