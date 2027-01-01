# Ghi sổ nguồn NGUON.md cho tiếng cảnh: python3 nguon.py <thư mục đo của dung.py> <do.json của nen.py>
import sys,json,re,collections,os
RA,MP=sys.argv[1:3];D={}
for i in '0123': D.update(json.load(open(f'{RA}/do_{i}.json')))
M=json.load(open(MP));FL='https://github.com/Robj1925/free-sfx-library'
OGA='https://opengameart.org/content/';SO='sổ ghi công OpenGameArt tự lập ghi CC0 (bộ sưu tập 166374)';KN='tệp License.txt của Kenney trong gói ghi CC0';BB='ghi chú phát hành của Ben Burnes: public domain CC0';LV='giấy phép chung CC0 của bộ sưu tập, gói không có giấy riêng';GU='kho gương chỉ chép bộ CC0; trang gốc không cho máy đọc'
# tên gói -> (người làm, trang, bằng chứng, chắc)
B={'kenney_impactsounds':('Kenney','https://kenney.nl/assets/impact-sounds',KN,1),'kenney_rpgaudio':('Kenney','https://kenney.nl/assets/rpg-audio',KN+', trang kenney.nl cũng ghi',1),'kenney_casinoaudio':('Kenney','https://kenney.nl/assets/casino-audio',KN,1),
'75-cc0-breaking-falling-hit-sfx':('rubberduck',OGA+'75-cc0-breaking-falling-hit-sfx',SO,1),'40-cc0-water-splash-slime-sfx':('rubberduck',OGA+'40-cc0-water-splash-slime-sfx',SO,1),'100-CC0-wood-metal-SFX':('rubberduck',OGA+'100-cc0-metal-and-wood-sfx',SO,1),'100-cc0-sfx-2':('rubberduck',OGA+'100-cc0-sfx-2',SO,1),'100-CC0-SFX':('rubberduck',OGA+'100-cc0-sfx',SO,1),'25-CC0-bang-sfx':('rubberduck',OGA+'25-cc0-bang-firework-sfx',SO,1),'30-cc0-sfx-loops':('rubberduck',OGA+'30-cc0-sfx-loops',SO,1),
'80-CC0-RPG-SFX':('rubberduck',OGA+'80-cc0-rpg-sfx','trang gốc ghi CC0 (soát 25/12/2026)',1),'25-CC0-mud-sfx':('rubberduck',FL,LV,1),'80-CC0-creature-SFX':('rubberduck',FL,LV,1),'80-CC0-creature-sfx-2':('rubberduck',FL,LV,1),'50-CC0-retro-synth-SFX':('rubberduck',FL,LV,1),'warfork-cc0':('dự án Warfork',FL,LV,0),'MissLavs Sounds':('MissLav',FL,LV,0),'beast_or_animal':('không ghi tên',FL,LV,0)}
OG={'horse-trotting':'','boar-0':'','bear-growls':'','large-wings-flap':'AntumDeluge|trang gốc ghi CC0 (soát 25/12/2026)','dragon-flap-0':'','ice-breakingshattering':'IgnasD|trang gốc ghi CC0 (soát 25/12/2026)','water-waves':'qubodup|trang gốc ghi CC0 (soát 25/12/2026)','beach-ocean-waves':'jasinski (freesound 18363), qubodup đăng lại|tên tệp gốc ghi cc0; '+GU,'catching-fire':'themightyglider','stone-door':'bonebrah','various-paper-sound-effects':'Luckius','wind':'IgnasD'}
def goi(g):
    if g[0]!='/': return ('tự tổng hợp','','trò chơi tự tạo','không dùng tệp nào',1)
    if '/vcsl/' in g: return ('Versilian Community Sample Library',g.split('/vcsl/')[1],'Versilian Studios','https://github.com/sgossner/VCSL|tệp LICENSE của kho ghi CC0 1.0',1)
    if 'lavender-cc0-sounds/' in g:
        p,f=g.split('lavender-cc0-sounds/')[1].split('/',1)
        if p in B: a,u,c,ok=B[p]
        else: a,u,c,ok=('Ben Burnes (và bạn)',FL,BB,1)
        return (p,f,a,u+'|'+c,ok)
    if 'free-sfx-library/sounds/' in g:
        p,f=g.split('free-sfx-library/sounds/')[1].split('/',1); return (p,f,{'sfx-kit':'Wyzowl','redeclipse-ambience':'Red Eclipse (garsipal)','sound-cc0':'sound-cc0','soundkit':'SoundKit'}.get(p,p),FL+'|giấy phép trong licenses/ ghi CC0',1)
    q=g.split('/am/goc/')[1].split('/')
    if q[0].startswith('redeclipse'): return ('redeclipse-ambience',q[-1],'Red Eclipse (garsipal)',FL+'|giấy phép trong licenses/ ghi CC0',1)
    x=OG.get(q[1],'').split('|'); return ('OpenGameArt: '+q[1],'/'.join(q[2:]),x[0] or 'xem trang gốc',OGA+q[1]+'|'+(x[1] if len(x)>1 else GU),1 if len(x)>1 and 'trang gốc ghi' in x[1] else 0)
G={};T=collections.defaultdict(dict)
for k in M:
    t=k.rsplit('.',1)[0]
    for g in D[k]['goc']: p=goi(g);G.setdefault(p[0],[p[2],p[3],p[4],set()])[3].add(p[1]);T[t][(p[0],p[1])]=1
ok=sum(v[2] for v in G.values());tep=sum(len(v[3]) for v in G.values() if v[1]!='không dùng tệp nào');tepok=sum(len(v[3]) for v in G.values() if v[2] and v[1]!='không dùng tệp nào')
L=['# Nguồn tiếng cảnh chiêu','',f'{len(T)} tiếng trong `tieng/canh_*.js` ghép lớp từ {tep} tệp thu của {len(G)-1} bộ, tất cả CC0 1.0 (dùng, sửa, đăng lại tự do, không bắt ghi công), cộng vài lớp tự tổng hợp. Không lấy tiếng từ game, phim hay nhạc có bản quyền.','',f'Soát ngày 2/1/2027: {tepok} trên {tep} tệp đọc được bằng chứng CC0 tận nơi (giấy phép đi kèm gói, hoặc sổ ghi công của trang gốc). Những bộ ghi **chưa** thì hoặc gói không kèm giấy riêng, hoặc trang gốc chặn máy đọc, đang tin theo bộ sưu tập hay kho gương [zuujis-cc0](https://github.com/zuujis-cc0) chỉ chép đồ CC0; muốn phát hành rộng thì mở tay nhìn lại.','','| Bộ | Người làm | Trang | Bằng chứng CC0 | Tận nơi | Số tệp |','| --- | --- | --- | --- | --- | ---: |']
for p,(a,u,c,f) in sorted(G.items(),key=lambda x:(-x[1][2],-len(x[1][3]))):
    if u=='không dùng tệp nào': continue
    uu,cc=u.split('|'); L.append(f'| {p} | {a} | [mở]({uu}) | {cc} | {"có" if c else "**chưa**"} | {len(f)} |')
L+=['','## Từng tiếng ghép từ tệp nào','','| Tiếng | Tệp gốc |','| --- | --- |']
for t in sorted(T): L.append(f'| `{t}` | '+'; '.join((f'{p}: `{f}`' if f else 'tự tổng hợp') for p,f in sorted(T[t]))+' |')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'NGUON.md'),'w').write('\n'.join(L)+'\n');print(len(T),'tiếng',tep,'tệp',len(G)-1,'bộ; tận nơi',tepok,'tệp; chưa:',[p for p,v in G.items() if not v[2]])
