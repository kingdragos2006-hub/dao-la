# nén wav -> mp3 chọn số bản theo mức dùng; đo mốc đầu như dong.py
import json,glob,subprocess,wave,numpy as np,concurrent.futures as cf,base64,sys
import os,re
TAM=os.environ.get('TAM','/tmp/canh'); os.makedirs(TAM+'/mp3',exist_ok=True); D={}; LAN={}
for con,khoi in re.findall(r'^(\w+): `(.*?)`',open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'bang.js')).read(),re.M|re.S):  # tiếng nào dùng mấy lần, ở những con nào
    for t in re.findall(r'(?<=[=+])([a-z_]+)(?=[*!@+\s]|$)',re.sub(r'(?m)^\w+: ','',khoi)): l=LAN.setdefault(t,[0]); l[0]+=1; con in l or l.append(con)
for f in sorted(glob.glob(TAM+'/ra/do_[0-9]*.json')): D.update(json.load(open(f)))
def so(t):
    n=LAN[t][0]; co=sum(1 for i in range(1,9) if f'{t}.{i}' in D); return min(co, (3 if D[t+'.1']['d']<.75 else 2) if n>=16 else 2 if n>=5 and D[t+'.1']['d']<1.3 or n>=10 else 1)
def lam(a):
    t,i=a; w=wave.open(f'{TAM}/ra/{t}.{i}.wav'); sr=w.getframerate(); y=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768; b=np.abs(y); 
    # cắt đuôi dưới -52 dB
    het=len(y)-int(np.argmax(b[::-1]>b.max()*.005)); y=y[:min(len(y),het+int(.02*sr))].copy(); k=min(len(y),int(.012*sr)); y[-k:]*=np.linspace(1,0,k)
    Y=np.abs(np.fft.rfft(y))**2; f=np.fft.rfftfreq(len(y),1/sr); cao=Y[f>11000].sum()/Y.sum(); 
    p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-']+(['-ar','32000'] if cao<.004 else [])+['-c:a','libmp3lame','-q:a','7','-map_metadata','-1','-id3v2_version','0','-write_xing','0','-f','mp3','-'],input=y.astype(np.float32).tobytes(),capture_output=True); assert p.returncode==0,p.stderr
    open(f'{TAM}/mp3/{t}.{i}.mp3','wb').write(p.stdout); return f'{t}.{i}',[round(float(np.argmax(np.abs(y)>=np.abs(y).max()*.06))/sr*1000,1),round(D[f'{t}.{i}']['moc']*1000),len(p.stdout),round(len(y)/sr,2)]
if __name__=='__main__':
    L=[(t,i) for t in LAN for i in range(1,so(t)+1)]
    with cf.ThreadPoolExecutor(4) as ex: R=dict(ex.map(lam,L))
    json.dump(R,open(TAM+'/mp3/do.json','w')); print(len(R),'mẫu',sum(v[2] for v in R.values())//1024,'KB mp3',round(sum(v[3] for v in R.values())),'giây')
