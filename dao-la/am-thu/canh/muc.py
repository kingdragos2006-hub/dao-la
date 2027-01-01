# Cân từng chiêu theo độ to cảm nhận: python3 muc.py <đo.json...>  (đo bằng tron.py, đang dùng mức nào thì nhân tiếp vào mức đó) -> muc.json
import sys,json,os,statistics as st
D=os.path.dirname(os.path.abspath(__file__));F=D+'/muc.json';cu=json.load(open(F)) if os.path.exists(F) else {};L={}
for f in sys.argv[1:]:
    for r in json.load(open(f)):
        if r['canh']: L.setdefault(r['k'],[]).append(r)
ra={}
for k,l in L.items():
    M=st.mean(r['M'] for r in l);dich=-11.6 if l[0]['ult'] else -14. if l[0].get('suc') else -15.6;d=max(-4,min(9,(dich-M)*.8));pk=max(r['pk'] for r in l);g=cu.get(k,1)*min(10**(d/20),1.35/pk);  # đỉnh trước chốt chặn mềm giữ dưới 1,35 như bộ cũ cho khỏi vỡ
    ra[k]=round(max(.55,min(2.8,g)),2)
json.dump(ra,open(F,'w'),separators=(',',':'),sort_keys=True);v=sorted(ra.values());print(len(ra),'chiêu, mức',v[0],v[len(v)//2],v[-1])
