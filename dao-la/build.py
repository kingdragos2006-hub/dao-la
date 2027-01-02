# Ghép src/ thành một trang index.html duy nhất, giữ nguyên mã cho dễ sửa. Chạy: python3 build.py
import base64,os,shutil
R=os.path.dirname(os.path.abspath(__file__));b=lambda n:base64.b64encode(open(os.path.join(R,'fonts',n),'rb').read()).decode()
t=open(R+'/src/index.tpl.html',encoding='utf8').read()
for k,n in {'DELA':'DelaGothicOne-Regular.woff2','BE6':'BeVietnamPro-SemiBold.woff2','BE8':'BeVietnamPro-ExtraBold.woff2'}.items(): t=t.replace('%%'+k+'%%',b(n))
F=['data','data2','data3','skills','van','van_lua','van_nuoc','van_co','van_dien','van_dat','van_gio','kit','kit26','engine','bot','progress','art','art2','art3','icons','icons2','icons3','icons4','icons5','icons6','icons7','icons8','art4','scenes','ui','tet','tet2','bt','save','cards','nk','noi','battle','nap','mo3d','am','tiengthu','tieng','tiengcanh_bang','tiengcanh','nhac','nhac_dg','bat','fab','menu','map','thu','trang','do','kq','duyen','hanh','cho','pvp','tet3','capnhat','game']
s='\n'.join('<script>\n'+open(f'{R}/src/{f}.js',encoding='utf8').read().rstrip()+'\n</script>' for f in F)
assert '</script' not in ''.join(open(f'{R}/src/{f}.js',encoding='utf8').read() for f in F)
os.makedirs(R+'/dist',exist_ok=True);open(R+'/dist/index.html','w',encoding='utf8',newline='\n').write(t.replace('%%SCRIPTS%%',s));print(os.path.getsize(R+'/dist/index.html'))
# trận 3D: nap.js nằm trong trang, các file trong 3d/ đăng cạnh trang, giữ nguyên đường dẫn. Lấy bản mới: chép ghep/ra/nap.js vào src/, ghep/ra/3d vào 3d/
shutil.rmtree(R+'/dist/3d',ignore_errors=True);shutil.copytree(R+'/3d',R+'/dist/3d')
# tiếng thu thật: mười gói trong tieng/, trang tự tải lúc cần (src/tiengthu.js)
shutil.rmtree(R+'/dist/tieng',ignore_errors=True);shutil.copytree(R+'/tieng',R+'/dist/tieng')
# nhạc nền thu thật & tiếng thiên nhiên CC0 1.0: tải lười từng bài từ nhac/ (src/nhac.js)
if os.path.isdir(R+'/nhac'):
 shutil.rmtree(R+'/dist/nhac',ignore_errors=True);shutil.copytree(R+'/nhac',R+'/dist/nhac')
