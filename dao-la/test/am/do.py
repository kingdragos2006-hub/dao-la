# đo từng wav: độ to (LUFS), đỉnh, sáng tối, dải chói 2.5-6 kHz, vỡ
import sys,subprocess,re,glob,numpy as np,struct
def doc(f):
    b=open(f,'rb').read(); a=np.frombuffer(b[44:],dtype='<f4').reshape(-1,2); return a
for f in (sys.argv[1:] or sorted(glob.glob('/tmp/wav/n_*.wav'))):
    e=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    I=re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1]; LRA=re.findall(r'LRA:\s+(-?[\d.]+) LU',e)[-1]; TP=re.findall(r'Peak:\s+(-?[\d.a-z]+) dBFS',e)[-1]
    a=doc(f); m=a.mean(1); n=8192; w=np.hanning(n); P=np.zeros(n//2+1)
    for i in range(0,len(m)-n,n//2): P+=np.abs(np.fft.rfft(m[i:i+n]*w))**2
    fr=np.fft.rfftfreq(n,1/44100); tot=P[(fr>40)].sum()+1e-20; b=lambda x,y:100*P[(fr>=x)&(fr<y)].sum()/tot
    print(f.split('/')[-1][:-4].ljust(16),'LUFS',I,'LRA',LRA,'đỉnh',TP,'| trầm<150 %.0f%% | 150-500 %.0f%% | 500-2k %.0f%% | 2k-6k %.1f%% | >6k %.2f%% | trái phải %.1f dB'%(b(40,150),b(150,500),b(500,2000),b(2000,6000),b(6000,22050),20*np.log10((np.sqrt((a[:,0]**2).mean())+1e-9)/(np.sqrt((a[:,1]**2).mean())+1e-9))))
