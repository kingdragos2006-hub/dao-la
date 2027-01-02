// ===== Bảng tiếng của từng cảnh chiêu =====
/* Mỗi dòng một chiêu: 'mốc=tiếng+tiếng mốc=tiếng'. Mốc là thứ cảnh 3D thật sự làm ra lúc đó, nên cảnh đổi nhịp thì tiếng tự đi theo.
   Mốc: 0 lúc vào chiêu; hit ko card leaf: nhịp chạm cảnh tự báo; no: đòn nổ trúng; lao vo len bonhao luon chem nem roi moc hien vat vanh set tia loc suoi voi ban songNuoc songAm re ao lo gio hangLua tich...: việc cảnh đang làm.
   Số đi sau mốc là lần thứ mấy: hit2, hit2-4, hit3+. Sau dấu hai chấm là tên đạo cụ: nem:xu. Mốc có ^ đằng trước: tiếng lấy đà, đỉnh của nó rơi đúng lúc mốc đó tới (giờ do do_moc.cjs đo).
   Tiếng: ten*nhanhchậm!tonhỏ@trễ(ms). Tên tiếng nằm trong mon_canh.py */
const BANG_CANH = {
cualo: `
kepthan: 0=than_roi!.6 lao=vut!.8 ^no1=vut_nang!.7 no1=kep_cua+than_no!.7 hit2=nghien!.8 hit3=nghien*.9 hat=lua_phut!.6
kepthan_1: 0=than_roi!.6 lao=vut!.8 ^no1=vut_nang!.7 no1=kep_cua+than_no!.7 hit2=nghien!.8 hit3=nghien*.9 hat=lua_phut!.6
cangdo: card1-4=lua_phut*1.2!.35 vo=vut_nang ^no1=vut!.9 no1=kep_cua*.92+xeo!.7 ^no2=vut*1.1 no2=gom_cham*.8+lua_no!.6 hat=da_vun!.5
monaplo: card1=lua_chay!.8 suoi=lua_phun no=lua_no!.55+than_roi!.6 hit2=than_lan!.5
cualo_cuoi: 0=lua_chay!.9 ko1=lua_phut*.7+dat_phich!.8 hit1=con_lan+than_lan hit4=than_lan*.9 hit6=than_lan*.8!.8 no1=no_lon+lua_no!.8 no1=mua_da!.5@260
cangdo_1: 0=lua_chay!.7 lao=vut hit1=kep_cua*.9+xeo!.6 hangLua=lua_phun*.8!.7 hit3=than_lan!.5 no2=lua_no+hoi_phut!.8
cualo_donthan: card1=than_lan!.8 card3=than_lan*1.1!.7 card5=than_lan*1.2!.7 ^no1=vu_to!.9 lao=vut_nang!.8 ko=lua_no+gom_nang!.9 nem:honthan1=than_lan*1.1!.7@140
nungchay: 0=lua_chay hit1=da_keo!.7 suoi1=lua_phun*.6 suoi4=xeo*.7!.8 no1=xeo*.8+nuoc_am*.6!.4 no3=xeo*.7 no5=xeo*.75!.9 ko=no_lon*.9+lua_no!.7 ko=gom_ran*.7!.8@420 ko=da_vun*.8!.8@900
kepthan_2: hien:honthan=than_roi lao=vut suoi=diem+lua_phun!.6 no1=kep_cua*1.1+than_no!.6 hangLua=lua_chay!.7 nem=vut_nhe
cualo_chiabanh: hien:banhmi=giay_gap!.7 hit1=gion*.95+hoi_xi!.5 nem=vut_nhe*.9!.8 no1=am_ap!.7
monaplo_2: 0=tho_phu suoi=lua_phun*1.15!.8 card3+=lua_phut*1.1!.5 no1=lua_no*1.1!.7 no2=lua_no!.8+than_roi!.5
ralo: 0=lua_chay card3=gom_ran!.5 ko1=no_vua+lua_phut@40 hien:banhmi1=vu_to!.5 nem=vut_nhe!.6 card6+=gion*1.15!.35 no2+=gion*.9!.5 no2=tranh_len!.6`,
thoiloi: `
quaybun: ^ko1=vut_nang!.8 ko1=bun_bep*.85+bun_vung!.8 no1=bun_bep+dat_vo!.6
phongvay: 0=bun_nhao!.5 re=nuoc_luot lao=vut_nang no1=nuoc_toe+dat_vo*.9 no1=nuoc_nhe!.6@180
phongvay_1: 0=bun_nhao!.5 re=nuoc_luot lao=vut_nang no1=nuoc_toe+dat_vo*.9 no1=nuoc_nhe!.6@180
nhaytrieu: 0=song_dang songNuoc=nuoc_luot!.8 ko1=nuoc_toe*.9 lon=vut_nang!.7 bonhao=roi_vut!.7 no1=nuoc_am!.9+dat_vo*.8
thoiloi_cuoi: 0=bun_nhao ko1=loi_bun+nuoc_luot*.8 ^no1=vut_nang no1=bun_bep*.85+nuoc_toe!.8 no1=nuoc_luot*.85!.8@300 ^no2=vu_to no2=bun_bep*.7+nuoc_am+bun_vung
quaybun_1: lao=loi_bun songNuoc1=xoay_tit!.8 card2+=bun_vung!.6 no1=bun_vung*.85+dat_vo no1=nuoc_toe!.5@90
thoiloi_luotsong: 0=vai_phat re=nuoc_luot songNuoc=nuoc_luot*1.1!.8 no1=nuoc_toe+vai_phat!.6 no2=nuoc_am!.8 no2=nuoc_nhe!.6@260
songbuom: 0=song_dang*.8 ko1=vai_phat*.8+song_dang!.8@200 songNuoc=song_dang*.7!.8@500 no1=song_ap+nuoc_am no1=nuoc_luot*.8!.7@700
quaybun_2: hien=bun_nhao card2+=bun_vung*.9!.5 ^no1=vut_nang*.9 no1=bun_bep*.75+dat_phich
thoiloi_giangvo: 0=tre_oan!.8 hit1=nuoc_toe!.8+tre_lach!.5 card3+=bot!.5 ko1=luoi_tung!.7+tre_oan*1.1 no1=nuoc_toe*.9+day_siet
nhaytrieu_2: 0=day_cang card2=day_cang*.9 card3=day_cang*.8 ko1=lo_xo*.7!.8+bay_vut ^no1=roi_vut no1=nuoc_am!.8+bun_bep!.8
quangluoi: card1=xoay_tit!.8 card3=xoay_tit*1.15!.8 ko1=luoi_tung+vu_to!.6 hit1=vai_trum!.8+nuoc_toe*.8 hit2=chi_roi hit3=chi_roi*.9 hit4=chi_roi*1.1 ko2=day_siet+nuoc_am!.9 ko2=bot!.7@350`,
mang: `
bemang: hien=rom_keo+la_gap!.7 lao=vut ^no1=tre_vut no1=tre_go*.85+la_quat!.8 no2=la_gap
requan: 0=tre_nang!.6+dat_phich!.6 moc1=re_bo moc3=re_bo*1.1 moc5=re_bo*.95 moc7=re_bo*1.05 no1=re_siet+dat_vo!.7
nhumam: card1=mo_tre!.5 card2=mo_tre*1.1!.5 card3=mo_tre*1.2!.5 moc1=la_xao*1.2!.7 moc3=la_xao*1.3!.6 moc5=la_xao*1.1!.6 moc8=nuoc_giot!.7 moc8=tranh_len!.5@80
mang_cuoi: 0=dat_cay@60 0=dat_rung@350 0=dat_rung*1.1!.8@1150 hien:ngonmang=dat_troi*.8 no1=da_vo!.8+tre_nang*.8 no1=re_siet*.8!.7@200 moc2=tre_moc moc4=tre_moc*.9
bemang_1: lao=tre_oan ^no1=vut_nang no1=tre_nang+tre_go*.8@45 card2=tre_go*1.2!.5 card3=tre_go*1.3!.4 card4=tre_go*1.4!.4
requan_1: 0=tre_nang*1.1!.6+dat_phich!.6 moc1=tre_oan*1.1!.8 moc3=re_bo*.9 moc5=re_bo moc7=tre_lach!.6 no1=re_siet*1.15+tre_go!.7
nhumam_1: moc1=tre_moc*1.1 moc2=tre_moc*1.2 moc4=tre_moc*1.15 moc6=tre_moc*1.3 moc8=tre_moc*1.2!.8 no1=la_xao+tre_oan*1.2!.6 no1=am_ap!.6@120
luytre: 0=dat_rung moc1=tre_moc*.9+dat_troi!.7 moc3=tre_moc moc5=tre_moc*.85 moc7=tre_moc*1.05 moc9=tre_moc*.9 moc11=tre_moc moc13=tre_moc*.95 moc14=gio_giat!.7+tre_oan*.8@200 moc14=la_xao*.8!.8@500 no1=tre_lach*.9+am_ap!.6@80
mang_vutneu: hien1=giay_bay!.6 card2=tre_oan*.8 ^no1=vu_to ko1=day_phut!.7+tre_vut!.8 no1=tre_nang*1.15 no1=gio_giat!.5@60
requan_2: card1=re_bo card2=re_bo*1.05 card3=re_bo*.9 card4=re_bo*.85 no1=re_siet no2=re_siet*.85+go_gay!.5
mang_treobua: card1=chuong_khanh!.9 card3=chuong_khanh*1.06!.8 card5=chuong_khanh*.95!.7 vanh=giay_bay no1=lua_phut*1.1!.7+giay_bay*1.1!.6
dungneu: len=bay_vut*.9 ^no2=roi_vut*.8 no2=tre_nang*.7+dat_phich*.8!.9+da_nang!.5 no2=chieng_nho!.7@90 vanh=giay_bay@120 hit2=tre_oan*.8!.8 card3=chuong_khanh!.5`,
vere: `
rere: len=luon*1.3!.5 songAm=ve_re no1=ve_re*1.1 no3=ve_re*1.25+dien_xet!.3 hit1=vut_nhe!.6
nhieusong: 0=ve_re!.6 tia1=dien_xet no1=dien_xet*1.1 no3=dien_ri no4=dien_xet*.9!.9+nhieu!.5
ranhe: moc=dat_troi!.7+la_xao hit1=go_nhe card2=ve_keu card4=ve_keu*1.06 no1=ve_keu*.95+gio_quat!.5 no3=ve_keu*1.1!.8 no5=ve_re*.9!.9
vere_cuoi: moc=dat_troi+la_xao!.8 hit1=go_nhe card2=cay_rung!.8 card3=ve_keu!.8 hit2=cay_rung card6=ve_keu*.95 hit3=cay_rung*1.1 card7=gio_giat!.8 card7=ve_keu*1.05@500 ^no1=loc ko=nuoc_am*.9!.3+gio_giat*1.2+la_quat!.8+no_vua!.6 ko=la_xao@250
rere_1: card2=lo_xo*1.3!.3+ve_re*.9!.4 card3=ve_re!.5 card4=ve_re*1.1!.6 tia=phun_nuoc*1.5!.25+ve_re*1.3 no1=dien_xet no2=dien_xet*1.1!.7
nhieusong_1: hien=sat_nhe*1.2 card2=mo_tre*1.5!.3 card4=mo_tre*1.7!.3 tich=dien_ri*1.3!.6 tia=dien_xet*1.25 no1=dien_no*1.15!.8+sat_nhe!.8
vere_setngon: moc=dat_troi!.6 hit1=go_nhe card2-5=re_bo*1.3!.5 vat1=dien_ri hit2=dien_xet!.8 set1=set_danh!.85+dien_xet!.6 vat2=dien_ri*1.1 hit3=dien_xet*1.1!.8 set2=set_danh*1.08+dien_no!.6
samdau: 0=luon*1.2!.5 hien1=gio_quat*.7!.7+sam_ri hien5=dien_ri!.7@700 set1=set_danh+sam_ren!.6@60 set2=set_danh*1.12!.7 set3=dien_no*.9!.9
rere_2: moc1=go_do!.6 songAm1=ve_re+loa_bup!.5 songAm2=ve_re*.94!.8 songAm3=ve_re*.88!.7 no1=ve_re*1.1+loa_bup!.5 no2=dien_xet!.4
vere_keodinh: hien=loa_bup!.6 ko1=loa_hu no1=roi_quat+loa_bup*.8!.7
ranhe_2: nem1=nhac_the_duc!.7 nem3=nhac_the_duc*1.12!.7 nem5=nhac_the_duc*1.25!.6 no1=trong_cheo!.8 no3=trong_cheo*1.1 no5=trong_con no7=ve_keu!.6+trong_con*.9
hatkhuya: hien=chuong_khanh!.6 ko1=trong_con+loa_bup!.5 hit1=trong_con*.95 hit2=trong_cheo hit3=trong_con*.95 hit4=trong_cheo*1.05 hit5=trong_con*.9 hit6=trong_cheo hit7=trong_cheo*1.1 card1=tranh_len!.4@300 ^no3=vu_to!.7 ko2=loa_gam!.8+trong_cai+chieng_nho!.5@60`,
nghe: `
cangom: 0=nghe_gam*1.35!.45 vo=vut_nang no1=can*.8+gom_cham!.9 hit2=nghien!.8 hit3=nghien*.9!.8 hit4=nghien*.85 no2=gom_vo!.8+can!.6
trungmat: 0=dat_phich!.5 ko1=da_keo*.8+nghe_gam!.9 ko1=da_vun!.5@300
giamsan: 0=nghe_gam*1.2!.4 ^hit1=vut_nang!.8 hit1=da_nang+gach_lat!.8 hit2=gach_lat hit3=gach_lat*1.05 hit4=gach_lat*.95 hit5=gach_lat*1.1 hit6=gach_lat no1=da_vua+gom_ran!.6 no2=da_vun!.7
nghe_cuoi: ko1=nghe_hu songAm=dat_rung!.7 no1=gio_giat!.7+da_vua lao=vu_to no2=da_nang+no_vua!.7+can*.7!.7 no3=da_vo!.7@80 no3=da_vun!.7@420
cangom_1: 0=nghe_gam*1.2!.5 vo=vut_nang*.95 no1=can*.75+da_vua!.8 hit2=nghien*.8 hit3=nghien*.75 hit4=nghien*.7 no2=da_vo!.6+can!.6
trungmat_1: ko1=da_keo*.9 moc1=dat_troi moc2=da_nang!.6@180 bong1=coi_xay*.9!.7 hit1=da_vua chum=tia_sang*.7 chum1=nghe_gam*.9!.6
nghe_gaccong: vo=vut_nang hien:khungcong=go_ket*.8+dat_troi!.6 vat:canhcong1=cua_mo*.8 hien:tangda=da_nhe ^ko1=vu_to!.7 ko1=go_sap+go_nang*.8 hit1=moc_sat hit2=go_cua!.7
giucua: 0=dat_rung hien=da_keo*.8+dat_troi no1=da_nang!.9 ko1=go_sap*.95 ko2=go_sap ko3=go_sap*.88 ko3=chieng_nho*.9!.6@120
cangom_2: lao=vut_nang hien1=gom_go*1.3!.8 ^no1=vut no1=men_vo!.8+can*.85 no1=gom_ran!.6@110
nghe_ranmen: ko1=xoay_tit*.9+gom_go!.5 re=vut_nang no1=men_vo*1.1!.7+vut!.6 no2=gom_go*1.2!.7 no3=gom_go*1.35!.7 no4=gom_go*1.5!.7
giamsan_2: 0=gom_go*.7!.6 ^no1=vut_nang no1=gom_nang+da_nang!.6 no1=gom_ran@140 no1=gom_ran*1.1!.9@340 no2=men_vo!.8 no3=da_vun*1.1!.5@150
menran: vanh=gom_go!.7 lon=xoay_tit*.8 lon=coi_xay*1.3!.7@200 lao2=con_lan*1.2!.9 no1=men_vo+gom_nang!.9+no_vua!.5 no1=men_vo*1.2!.5@170 no1=ngoi_roi!.5@520`,
dieu: `
quetduoi: 0=canh_to*1.2!.7 ^@hit1=vut_nang @hit1=giay_dap+vut*1.1!.8 @hit1=giay_bay!.6@150
quetduoi_1: 0=canh_to*1.2!.7 ^@hit1=vut_nang @hit1=giay_dap+vut*1.1!.8 @hit1=giay_bay!.6@150
thoidat: 0=canh_to ^@hit1=gio_giat!.8 @hit1=gio_giat*1.1+vai_phat!.7 @hit1=giay_bay!.6@250
tiengsao: 0=luon!.7 0=sao_dieu@350 0=sao_dieu*1.122!.8@1500 @fx1=gio_quat!.7
dieu_cuoi: loc=loc!.8 tich=gio_giat!.7 len=bay_vut bonhao=roi_vut*1.1 no1=no_vua+gio_giat*1.2+giay_dap!.9 no1=giay_bay!.7@220
thoidat_1: lao=luon songAm=canh_to+gio_giat no1=gio_quat*1.2+la_xao*.9 ban2=la_xao*1.1!.6@120
dieu_gioxoay: lao=luon*1.1 loc=loc loc=loc*1.15!.8@500 no1=gio_giat*1.2+vai_quat!.7 no2=la_xao!.7@120
baove: 0=gio_giat!.8 0=loc@400 0=loc*.85@1500 0=sam_ri!.7@1900 ^@hit1=vu_to @hit1=gio_giat+no_vua!.8+giay_dap!.7 @hit2=gio_giat*1.15+vai_quat!.7 @hit2=la_xao!.8@200
quetduoi_2: len=giay_bay*1.1 vat1=giay_bay!.5 ko1=vut_nang!.6 ^no1=vut no1=giay_dap*1.1+vut!.6 lon=luon*1.2!.6
dieu_noinhip: hien=mai_muc*.9 0=but_quet@250 0=but_quet*1.1@620 no1=giay_dap+lua_phut*1.1!.8 chem2=giay_xe!.6
tiengsao_2: hien=da_keo!.4 ko1=trong_cai*1.08 ko2=trong_cai*1.08!.95 ko3=trong_cai*1.05 vanh1=giay_bay!.7 vanh4=giay_bay*1.1!.7 vanh7=giay_bay*.95!.8 @fx1=tranh_len!.6
phonggiay: vanh=giay_bay card2=giay_gap card3=giay_gap*.9 card4=giay_gap*.8 hien:maybaygiay=giay_lat+vut_nang!.7 lao=bay_vut*1.2 no1=giay_dap*.8+gio_giat*1.1+no_vua!.6 no1=giay_xe!.5@90 lon=luon!.6`,
culi: `
nemtan: 0=than_roi!.5 nem1=vut_nhe+than_roi!.6 nem4=vut_nhe*1.1+than_roi!.6 nem7=vut*1.1+than_roi!.6 no1=than_roi*1.1+xeo*1.3!.35 no2=than_roi+xeo*1.3!.35 no3=than_no!.7 
vongkhoi: 0=hoi_xi*.7!.6@150 0=khoi_phu@1050 vat=khoi_phu*.8 no1=day_siet!.5+khoi_phu*.7
omthan: hien=than_lan 0=xeo*.7!.5@350 no1=lua_phut*.8+lua_chay!.7
culi_cuoi: hien=da_keo*1.1!.7 0=loi_bun*.9!.4@450 0=than_lan!.6@800 0=than_lan*1.1!.6@1150 ^no1=vu_to!.7 no1=lua_no+sat_nang!.6+than_lan no1=lua_phun!.8@150 no1=lua_chay!.8@700
nemtan_1: hien=tho_phu 0=tho_phu*1.1@330 0=tho_phu*1.2@660 0=lua_phut!.6@700 ^no1=vut_nang no1=lua_no*1.1!.85+than_roi!.7
culi_phunthan: ban=than_roi!.5 suoi=lua_phun*.9 suoi=than_lan!.5@150 no1=lua_no*1.2!.6 no2=lua_no!.6+than_roi!.5
omthan_1: nem=nhai*.8 luon=lua_phun*1.1!.6 luon=mong_nhe!.5@120 luon=mong_nhe!.5@420 luon=mong_nhe!.5@720 luon=lua_chay@900 no1=lua_phut!.9+lua_chay!.6
demruc: 0=sam_ri*.8!.7 hit1=dat_phich+gach_lat*.8!.5 hit2=da_vua hit3=da_nang hit3=dat_rung!.9@90 no1=no_lon no2=lua_no no1=lua_phun!.8@120 no2=mua_da!.6@380
nemtan_2: hien=xeo*.8!.6 hit1=da_nhe hit2=da_nhe*.95 hit3=da_nhe*1.05 no1=nut_bop*.7!.6+hoi_phut*.8 no1=khoi_phu*.8@200
vongkhoi_2: 0=hoi_xi*.7!.5@100 0=khoi_phu*1.1@420 no1=khoi_phu*.9 no2=khoi_phu!.9+day_siet!.3 no3=khoi_phu*1.1!.8 no4=day_siet!.5+khoi_phu*.8
culi_lankhoi: 0=khoi_phu hien:than1=than_roi!.6 no1=xeo*1.1!.7 0=khoi_phu*1.2!.8@800 hien:than2=than_roi!.6 no2=xeo!.7 no3=than_no!.9 no4=khoi_phu!.7@150
khoimu: 0=nghe_gam*.7!.4 0=khoi_phu*.7@300 0=hoi_phut*.6!.8@900 0=khoi_phu*.6@1500 ko1=lua_phut*.7+quat_to*.7!.5 no1=khoi_phu*.8+xeo!.4 no3=xeo*.9!.6 no5=no_vua*.8+lua_no!.6 no5=khoi_phu*.6@200`,
ngheo: `
hucnhe: 0=trau_tho!.7 lao=mong_lon+mong_lon@150 ^no1=vut_nang!.6 no1=dat_phich*.9+da_vua!.5+dat_vo!.7 no1=trau_tho!.6@260
dambun: hien=bun_vung*.7+bun_nhao no1=trau_rong*1.05!.8+bun_vung!.7 no1=hoi_xi*.8!.5@300
nuocmat: lao=mong_lon lao=loi_bun@160 lao=loi_bun*.9@330 no1=nuoc_toe+bun_vung!.6 no2=nuoc_toe*.9+dat_phich!.7
ngheo_cuoi: 0=trau_rong!.8 lao1=mong_lon hien1=bun_vung*.8 hien3=loi_bun hien5=loi_bun*.9 no1=dat_phich*.8+nuoc_am!.8 lao2=dan_trau*1.3!.5 no2=da_nang!.9+bun_bep*.8+no_vua!.5 no2=bun_vung!.6@200
hucnhe_1: 0=trau_tho 0=bun_nhao*.8!.6@300 0=da_keo*1.2!.6@380 no1=bun_bep*.75+dat_phich*.85
dambun_1: hien=bun_vung*.6+bun_nhao*.85 no1=trau_rong*.92!.8+bun_bep*.7!.7 @shield1=dat_nan*.8!.7
ngheo_chanbo: hit1=mong_lon hit2=mong_lon hit3=mong_lon hit4=mong_lon ko1=dat_troi*.75+dat_rung!.5 vat=da_keo!.6 no1=dat_phich*.8+da_vua hit5=da_vun!.6
trauve: 0=trau_rong!.9@200 lao=dan_trau hit1=mong_lon*.9 hit2=mong_lon no1=da_nang+no_vua+trau_rong*1.1!.6 no2=dat_phich*.7+da_nang*.9!.9 no2=da_vun@120
hucnhe_2: lao=mong_lon+mong_lon@130 0=trau_tho*.9 ^no1=vut_nang!.7 no1=go_gay*.8+dat_phich*.9 no1=go_do!.6@160
ngheo_phabo: 0=dat_rung!.6 hien1=dat_troi*.8!.8 ko1=mong_lon+trau_tho*.8 ko2=da_vo!.9+dat_cay!.9 nem=bun_vung!.5@300 lao=mong_lon@60 no1=da_nang!.9+dat_phich
nuocmat_2: re=dat_cay*.9+nuoc_luot!.7 0=loi_bun@520 no1=dat_cay*.8+nuoc_toe!.8 no2=dat_cay*.72+nuoc_toe*.9!.8
cayruong: 0=dat_rung+trau_rong*.95!.6@150 no1=trau_tho hien:cay=sat_nang!.5 hit1=dat_cay*.8 hit2=dat_cay*.85 hit3=dat_cay*.75 hit4=dat_cay*.8 no2=da_nang+dat_cay*.65 no2=dat_rung*1.1!.7@60 hit5=dat_cay*.85!.9 hit6=dat_cay*.8!.8 hit7=dat_cay*.9!.7`,
de: `
huccuon: card2=lo_xo*.8!.3 card4=lo_xo*.9!.4 ko1=vut_nang+lo_xo*1.1!.5 no1=da_vua*1.1+dat_vo!.8
huccuon_1: card2=lo_xo*.8!.3 card4=lo_xo*.9!.4 ko1=vut_nang+lo_xo*1.1!.5 no1=da_vua*1.1+dat_vo!.8
vachda: ko1=da_keo*1.1+dat_troi hit1=mong_nhe+da_nhe!.7 hit2=mong_nhe*1.05+da_nhe!.7 hit3=mong_nhe*1.1+da_nhe!.7 tich=dien_ri*1.1!.6 bonhao=roi_vut set=set_danh*1.15!.7 no1=da_nang!.9+dien_xet!.7
napsung: moc=da_keo!.6 hit1=da_duc*.9 hit2=da_duc hit3=da_duc*.95 hit4=da_duc*1.05 hit5=da_duc hit6=da_duc*1.1 hit7=da_duc*1.05 hit3=dien_xet!.35 hit6=dien_xet!.45 ko1=dien_no!.7+da_vun!.5
de_cuoi: moc=dat_troi*.8+da_keo!.8 0=mong_nhe@500 0=mong_nhe@700 ^no2=bay_vut no1=dat_phich+da_vun!.7 no2=da_vo+da_nang!.9+dien_no!.5 no2=mua_da@180 no2=mua_da*.9!.8@900
vachda_1: 0=sam_ri!.7 card2=vut_nhe+mong_nhe!.4 card3=vut_nhe*1.08+mong_nhe!.4 card4=vut_nhe*1.16+mong_nhe!.4 card5=vut_nhe*1.24+mong_nhe!.4 hit1=dien_xet!.5 hit3=dien_ri!.7 bonhao=roi_vut*1.1 set=set_danh+dien_no!.5 no1=da_nang!.7
napsung_1: moc=dat_troi!.8 len=vut!.8 hien1=sam_ri!.7 no1=set_danh*1.05!.85 no1=dien_ri!.7@250 len2=mong_nhe+da_nhe!.6
setsung: 0=dien_ri!.7 vat:rongset=sam_ri+bay_vut!.7 card4=dien_ri*1.1!.7 tich=dien_ri*1.25!.8 ko1=dien_no*.9 vat1=dien_ri*.9!.8 card9=dien_xet!.6 card13=dien_xet*1.1!.6 card17=dien_xet*.9!.6 no1=set_danh+dien_no!.5 no2=set_danh*1.1+sam_ren!.5@40
huccuon_2: lao1=mong_nhe lao1=vut@200 lao1=vut*1.1@560 ^no1=vut_nang no1=go_nang!.8+dat_vo set=dien_xet!.6
de_laomu: lao1=mong_nhe+vut!.7 lao2=mong_nhe+vut!.7 no1=da_vua+dien_xet!.5 lon1=lo_xo*.9!.6 lao3=mong_nhe+vut!.7 lao4=mong_nhe!.8 no2=da_vua*1.1+dien_xet!.5 lon2=lo_xo!.6 lao5=vut*1.1!.7 no3=da_nang!.9+dien_no!.5 lon3=lo_xo*1.1!.5
de_chayloan: luon=mong_nhe luon=mong_nhe@200 luon=mong_nhe@380 luon=mong_nhe@540 luon=mong_nhe@690 luon=mong_nhe@820 luon=vai_phat!.6@250 luon=vai_phat*1.1!.6@700 loc=xoay_tit loc=dien_ri!.6@100
batduoc: 0=hoc_cuoi*1.1!.7 ^hit1=vut hit1=dat_vo+vai_phat!.6 ^hit2=vut*1.1 hit2=dat_vo*1.05+vai_phat!.6 ^hit3=vut*1.15 hit3=dat_vo*.95+vai_phat!.6 ^ko1=vut_nang ko1=dat_phich+hoc_cuoi*1.15!.8+da_nang!.6 ko1=hoc_cuoi*1.05!.8@700`,
co: `
mo: 0=nuoc_nhe!.6@150 0=nuoc_nhe*1.1!.6@420 lao2=vut!.7 no1=mo_tre*1.1+nuoc_nhe!.8 no2=mo_tre*1.15+nuoc_nhe!.8 no3=mo_tre*1.05+nuoc_nhe!.8 no4=mo_tre*1.2+nuoc_nhe!.8 no5=mo_tre*.85+nuoc_toe!.8+dat_vo!.6
saicanh: 0=canh_vo re=nuoc_luot ao=luon!.7 no1=nuoc_toe+canh_to*1.2!.7 songNuoc=nuoc_am!.6@60 len=canh_vo!.8
nghiengnon: 0=la_gap!.6 loc=gio_quat*.8!.8 loc=loc*.9!.5@150
co_cuoi: len1=canh_to len1=canh_vo!.7@280 bonhao=roi_vut!.9 no2=nuoc_toe+dat_vo+can!.5 len2=canh_to*1.1 len3=canh_vo!.8 loc=roi_vut*1.1!.7 no3=dat_phich*.8+nuoc_am+no_vua!.6 no3=nuoc_nhe!.7@380
mo_1: 0=trong_cheo*1.1!.6@200 0=trong_cheo!.6@500 0=xoay_tit!.5@700 0=trong_cheo*1.1!.6@1000 lao1=vut no1=mo_tre+dat_vo+trong_con!.6 lao2=vut*1.1 lao2=xoay_tit!.5@60 no2=mo_tre*.85+dat_vo+trong_con*.9!.8
saicanh_1: luon=canh_vo luon=vai_phat*.9@250 luon=vai_phat@600 chem1=vai_quat!.8 chem2=vai_quat*1.1!.8 chem3=vai_quat*1.15!.8 no1=vai_quat*.85+day_siet!.6
nghiengnon_1: 0=la_gap!.6 loc=vai_phat*.8!.8 loc=xoay_tit*.8!.6@200 @fx1=phach!.5
muathao: hien=vai_phat!.6+phach!.5 card2=vu_to!.7+xoay_tit ^no1=vut_nang no1=tre_go+vut*1.2!.8+la_quat!.6 no1=xoay_tit*1.1!.6@80 no2=tre_go*1.08+vut*1.25!.8+la_quat!.6 no2=xoay_tit*1.15!.6@80 no3=tre_nang+la_quat+trong_cai!.7 no3=phach!.5@420
co_mothoc: lao=canh_vo moc=la_xao no1=mo_tre*.9+dat_vo!.8+la_xao suoi=rom_keo*1.3!.7 hien:thung=khay!.6 ban=da_vun*1.4!.5@250
co_ganhdo: hien=tre_oan!.6 card2=da_vun*1.3!.5 card3=da_vun*1.4!.5 card5=da_vun*1.35!.5 ko1=la_quat!.8+gio_quat suoi1=da_vun*1.3!.7 no1=rom_keo*1.2!.7 ko2=la_quat!.9+gio_quat suoi2=da_vun*1.25!.8 no3=rom_dap!.7
nghiengnon_2: 0=la_gap!.7 loc=rom_keo*.9!.7 loc=gio_quat!.7@200 @fx1=da_vun*1.4!.4
ganhgao: 0=luon!.6 card2=la_xao!.7 vat1=canh_vo vat4=canh_vo*.9@160 vat7=canh_vo*1.1@330 vat10=canh_vo@520 vat13=canh_to*1.3!.7@700 ^@hit1=vu_to @hit1=canh_to+nuoc_toe!.7+no_vua!.5 @hit2=canh_to*1.1!.9+mo_tre`,
chung: `
lanvuong: hit1=dat_phich*1.1!.7+la_gap!.5 hit2=dat_phich!.75+la_gap!.5 hit3=dat_phich*.95!.8+la_gap!.5 hit4=dat_phich*.9!.9 no1=dat_phich*.85+la_quat!.8
buoclat: card1=xoay_tit*1.2!.6 card2=tre_vut vat=vut_nhe*1.1 card3=day_cang hit1=day_siet+la_gap no1=dat_vo!.8
goila: vat:ladong1=la_xao!.8 card2=la_gap card4=la_gap*1.1 card6=la_gap*.95 card8=la_gap*1.05 vat:vonglat1=xoay_tit*1.2!.5 hit1=day_siet!.9+la_quat!.5 no1=am_ap!.7
chung_cuoi: hien=go_vua!.7 ko1=go_nang+dat_phich!.7 hit1=dat_nan+go_ket!.6 hit2=dat_nan*.95+go_ket!.6 hit3=dat_nan*.9+go_nang!.6 ko2=go_sap!.8 no1=am_ap+tranh_len!.5@80 no1=dat_phich!.6
lanvuong_1: hit1=dat_phich*.95!.75+la_xao!.6 hit2=dat_phich*.9!.8+la_xao!.6 hit3=dat_phich*.85!.85+la_xao!.6 hit4=dat_phich*.8!.9 no1=dat_phich*.75+la_quat
chung_dapla: hit1=dat_vo+la_quat!.5 hit2=dat_vo*1.05+la_quat!.5 card2=bay_vut!.7 ^no1=roi_vut no1=dat_phich*.7+la_quat+da_nang!.6 hit3=dat_phich!.6 hit4=dat_vo!.6
goila_1: vat:ladong1=la_xao card2=la_gap!.8 card4=la_gap*1.08!.8 card6=la_gap*.95!.8 card8=la_gap*1.1!.8 card10=la_gap!.8 card12=la_gap*.9!.8 vat:vonglat=day_cang hit1=day_siet no1=am_ap!.8+la_quat!.4
mobanh: roi=roi_vut!.8 ko1=dat_phich*.7+la_quat!.8 hit1=day_phut!.7 vat:ladong1=la_xao@40 hien:banhmo=hoi_am nem=vut_nhe!.7 no2=dat_vo!.5+tranh_len!.6 no3=dat_vo*1.05!.5 no4=dat_vo*1.1!.5
lanvuong_2: 0=dat_phich!.5@300 0=con_lan*1.3!.6@320 ko1=dat_phich*.8+dat_nan no1=con_lan*1.2!.5@150
buoclat_2: vat=tre_vut card2=la_xao!.7 hit1=day_cang+day_siet!.6 ^ko1=vut!.6 ko1=day_phut!.7+dat_phich
chung_cuontron: card2=la_xao card3=la_xao*1.1 card4=xoay_tit!.8 card6=xoay_tit*1.2!.8 hit1=gio_quat*1.2+la_xao*.9
catkhoanh: card2=day_cang hit1=day_siet+dat_nan!.7 hit2=day_cang hit3=day_siet*1.05!.8 hit4=dat_phich+la_quat!.7 hit5=day_cang*1.1!.8 hit7=day_siet*1.1!.8 hit8=dat_phich*.95+la_quat!.7 ko1=da_nang!.8+dat_phich*.75+dat_nan`,
rua: `
dapmai: 0=da_keo*1.4!.6 0=xoay_tit*.8!.8@300 no1=da_vua*1.05 hit2=da_vua hit3=da_nang!.8
khacten: 0=da_keo!.4 hit1=da_duc hit2=da_duc*1.05 hit3=da_duc*.95 hit4=da_duc*1.02 hit5=da_duc*1.08 hit6=da_duc*.92 hit3=da_vun!.5@70 hit6=da_vun!.5@70 ko1=chieng_nho*1.1!.7+da_nhe
biado: lao=da_keo!.6 card2=da_keo*.9!.8 ^ko1=vu_to!.7 ko1=da_nang*.9+da_vua*.8 ko1=da_vun!.7@150
rua_cuoi: 0=dat_rung!.7 hit1=da_vua!.8 hit2=da_vua*.92!.9 hit3=da_vua*.85 hit4=da_vua*.78 ko1=da_nang*.8+no_vua!.7+da_vo!.6 hit5=da_nang*.95!.7 hit6=da_nang*.9!.7 hit7=da_nang*.85!.6 ko1=dat_rung!.6@100
rua_ghidanh: lao=da_nhe!.7+da_nhe!.7@260 ^ko1=vut_nang ko1=dong_dau+da_vua!.7 card4=but_quet!.8 card6=but_quet*1.1!.7
khacten_1: card1=chu_bay!.5 card7=chu_bay card8=chu_bay*1.1 hit1=dong_dau*1.15!.6+chuong_khanh!.4 hit2=dong_dau*1.2!.6+chuong_khanh*1.06!.4 hit3=dong_dau*1.25!.6+chuong_khanh*1.12!.4
biado_1: lao=da_keo*1.1!.5 0=go_ket!.8@700 ^ko1=vu_to!.7 ko1=go_sap+da_vua!.7 ko1=chu_bay!.6@120 ko1=chu_bay*1.1!.6@240
bangvang: vat=vu_to!.5 moc=tre_moc*.7 ko1=go_nang+day_cang!.7 card3=but_quet card4=but_quet*1.05 card5=but_quet*.95 card6=but_quet*1.1 card7=but_quet card8=but_quet*.9 nem=chu_bay hit1=trong_cai*1.1!.7 hit2=trong_cai*1.1!.75 hit3=trong_cai*1.05!.85+chieng_nho!.7
dapmai_2: lao=da_nhe+da_nhe!.8@250 ^no1=vut_nang!.7 no1=da_nang!.8 ^ko1=vu_to!.7 ko1=da_nang*.88+da_vo!.5 ko1=ngoi_roi!.6@130
rua_congban: lao=da_nhe lao=da_nhe*.95@300 hit1=da_vua!.7 no1=da_keo*.9!.8+trau_tho*.8!.4 no1=am_ap!.5@100
biado_2: lao=da_keo!.6 card2=go_ket*.8 card3=go_ket*.7+da_keo!.5 nem1=ngoi_roi nem3=ngoi_roi*1.05 nem5=ngoi_roi*.95 nem7=ngoi_roi*1.1 nem9=ngoi_roi ko1=da_nang+da_vo!.7 card8=da_vun!.6 card10=da_keo*1.1!.6
congthap: vat:tangthap1=da_keo hit1=da_vua vat:tangthap2=da_keo*1.1!.9 hit2=da_vua*1.06 vat:tangthap3=da_keo*1.2!.8 hit3=da_vua*1.12 ko1=da_nang!.9+chieng_nho!.5 nem=vut_nhe!.6+lua_phut*1.3!.3 no2=am_ap!.8+chuong_khanh!.4`,
nieu: `
govung: hit1=gom_go+nap_lach!.5 hit2=gom_go*1.06!1.1+nap_lach!.6 hit3=gom_go*1.12!1.2+nap_lach!.6 ko1=gom_nang+gom_go*.8 no1=gom_go*.9!.4@160
phahoi: card1=nap_lach card3=nap_lach*1.1 card5=nap_lach*1.2 ko1=hoi_phut+nap_lach!.7 no1=hoi_xi no2=hoi_xi*.9 no3=hoi_phut*1.1!.8 hit4=nap_lach!.6
xoicom: hien=khay card2=go_nhe!.7 hit1=dat_nan*1.2!.7+khay!.4 card3=go_nhe!.7 hit2=dat_nan*1.25!.7+khay!.4 card4=go_nhe!.7 hit3=dat_nan*1.15!.7+khay!.5 card5=nhai card6=nhai*1.05 card7=nhai*.95 card8=nhai*1.1
nieu_cuoi: 0=nuoc_soi card2=nap_lach card4=nap_lach*1.1 ko1=hoi_phut*.9+gom_go*.7 vat=vu_to!.6 ^ko2=roi_vut!.8 ko2=gom_nang*.8+dat_phich+sat_nang!.4 ko2=hoi_am@120 hit1=nap_lach*.7!.6 hit3=am_ap!.8
govung_1: hit1=gom_go*.9+go_nhe!.6 hit2=gom_go*.96!1.1+go_nhe!.6 hit3=gom_go*1.02!1.2+go_nhe!.6 ko1=gom_nang*.95+go_vua no1=gom_go*.8!.4@170
nieu_comnong: vat=gom_go!.6+nap_lach!.5 suoi1=hoi_am card4=gio_quat!.7 card5=gio_quat*1.05!.7 @fx1=am_ap
xoicom_1: hien=khay hit1=dat_nan*1.1!.7+go_nhe!.4 hit2=dat_nan*1.15!.7+go_nhe!.4 hit3=dat_nan*1.05!.7+go_nhe!.4 hit4=dat_nan!.8+go_nhe!.4 lao=da_nhe!.4 hit5=khay vat:batkhong=vut_nhe!.6 ko1=gom_cham+dat_phich!.5 ko1=am_ap!.6@80
daynieu: 0=nuoc_soi hit1=nap_lach hit2=nap_lach*1.08 hit3=nap_lach*1.16 ko1=hoi_phut+gom_go*.7 suoi1=nuoc_soi*.8 gio=hoi_am hien:batcom=khay!.7 card5+=dat_nan*1.3!.3 hit4=dat_phich!.5 @fx1=tranh_len!.6+nhai!.7
govung_2: vat:vungdo=sat_vua*.8!.7 vo=vut_nang no1=xeo+sat_vua*.8 ko1=sat_nang*1.1!.9+go_nang!.7 ko1=xeo*1.1!.7@60
phahoi_2: card2=nap_lach card4=nap_lach*1.15 ko1=no_vua!.7+hoi_phut*.8 suoi1=khoi_phu no1=lua_phut!.7+khoi_phu hit2=sat_nhe*.7!.6 hit3=sat_nhe*.65!.5 no3=lua_phun*1.1!.6
nieu_khetday: 0=bay_vut!.6@100 ^no1=roi_vut no1=gom_nang+xeo no1=hoi_phut*1.1!.7@150
gionrum: vat:comchay=gion*.7!.7 hit1=gion*1.1!.6+go_nhe hit2=gion*1.05!.7+go_nhe hit3=gion!.8+go_nhe hit4=gion*.95!.9+go_nhe ko1=gion*.8+go_vua ^hit5=vut hit5=go_nang!.8+xoay_tit!.7 ko2=gion*.75!1.2+gion*1.1!.9@60+gom_vo!.6 ko2=gion*1.3!.6@200`,
den: `
xepgiay: gio=bay_vut!.7+dan_phong*1.1 no1=giay_dap hit2=giay_dap*1.05!.8 ko1=giay_dap*.85+dan_phong!.7
xepgiay_2: gio=bay_vut!.7+dan_phong*1.1 no1=giay_dap hit2=giay_dap*1.05!.8 ko1=giay_dap*.85+dan_phong!.7
bongngua: card1=xoay_tit!.5 vat1=mong_nhe+lua_phut!.5 vat2=mong_nhe*1.05 0=mong_nhe@720 0=mong_nhe@860 0=mong_nhe@1000 0=mong_nhe@1130 no1=mong_lon+lua_no*1.2!.6 no2=mong_lon*1.1+lua_no*1.25!.6 no2=giay_xe!.4@80
bongngua_1: card1=xoay_tit!.5 vat1=mong_nhe+lua_phut!.5 vat2=mong_nhe*1.05 0=mong_nhe@720 0=mong_nhe@860 0=mong_nhe@1000 0=mong_nhe@1130 no1=mong_lon+lua_no*1.2!.6 no2=mong_lon*1.1+lua_no*1.25!.6 no2=giay_xe!.4@80
thapnen: 0=giay_gap!.6 vat1=diem!.7 hit1=diem card3=lua_phut*1.3!.3 card4=lua_phut*1.35!.3 card5=lua_phut*1.4!.3 card6=lua_phut*1.45!.3 card7=lua_phut*1.4!.3 card8=lua_phut*1.5!.3 hit2=am_ap+chuong_khanh!.4
den_cuoi: vat=lua_phut card2=xoay_tit card4=xoay_tit*1.15 ko1=vu_to!.7+lua_phun!.6 card6=vut!.7 no1=lua_no+day_siet!.5 no2=lua_no*1.08+no_vua!.6
xepgiay_1: card1=nhai*.8!.7 gio=xoay_tit!.7 no1=dan_phong+lua_phut!.6 card3=dan_phong*1.1!.8 card4=dan_phong!.8 card5=dan_phong*.9!.8 ko1=lua_no!.9+giay_xe!.7
den_xoaybong: vat1=xoay_tit!.6 vat1=mong_nhe!.7@150 vat1=mong_nhe!.7@340 vat:laolua=vut+lua_phut*1.3!.5 no1=lua_no*1.15!.6+tre_go!.7 no2=lua_no*1.2!.6+tre_go*1.05!.7 no3=lua_no!.75+tre_go*.9!.8 vat8=mong_nhe!.6@180
demram: hien=chuong_khanh!.5 vat1=giay_lat+trong_cheo!.4@200 0=trong_con!.5@700 0=trong_cheo!.5@900 0=trong_con!.5@1100 no1=lua_no*1.1!.7+trong_con!.7 no2=lua_no*1.15!.7+trong_con*1.05!.7 no3=lua_no*1.05!.75+trong_con!.7 no4=lua_no+trong_cai+no_vua!.5
den_treoden: vat:cantre1=tre_moc hit1=day_cang+tre_go!.7 card2=diem!.6 card3=diem*1.1!.6 card4=diem*1.2!.6 ko1=day_cang*.8 ^no1=vut_nang no1=vai_quat!.9+go_vua+lua_phut!.7
thapnen_2: vat:cantre=tre_moc hit1=day_cang!.8+giay_lat!.6 card2=tre_oan!.6 ban=diem hit2=lua_phut*1.1!.6+am_ap
lenden: vat:cantre1=tre_moc*.9 vat:cantre3=tre_moc hit1=tre_go!.7 hit2=day_cang ban=diem card2=lua_phut*1.3!.35 card3=lua_phut*1.35!.35 card4=lua_phut*1.4!.35 card5=lua_phut*1.45!.35 card6=lua_phut*1.5!.35 ko1=lua_phut!.8+tranh_len!.8+chieng_nho!.5`,
thung: `
maicheo: vat=go_nhe card2=cheo!.9 ^no1=vut_nang no1=go_nang!.9+nuoc_toe!.6+tre_go!.5 
upthung: lon=vut_nang!.8 vat1=tre_vut!.8 vat2=tre_vut*1.1!.8 hit1=tre_go*.8+dat_vo!.5 hit2=tre_go*.85+dat_vo!.5 @shield1=tre_oan!.6
upthung_1: lon=vut_nang!.8 vat1=tre_vut!.8 vat2=tre_vut*1.1!.8 hit1=tre_go*.8+dat_vo!.5 hit2=tre_go*.85+dat_vo!.5 @shield1=tre_oan!.6
lacthung: hit1=tre_oan+nuoc_nhe suoi1=nuoc_toe!.8 hit2=tre_oan*1.05!.9 suoi2=nuoc_toe*1.05!.8 hit3=tre_oan*.95!.9 suoi3=nuoc_toe*.95!.9 hit4=nuoc_am!.9+go_vua!.5
thung_cuoi: 0=song_dang songNuoc=song_dang*.85 ko1=nuoc_luot 0=xoay_tit!.6@900 no1=tre_nang+song_ap!.8 no2=tre_nang*1.06+nuoc_am no2=nuoc_luot!.7@350
maicheo_1: ban1=cheo card3=tre_oan!.7 ban3=cheo*.94 lao=nuoc_luot no1=go_nang+nuoc_toe!.7+tre_go*.7!.7
thung_matthuyen: hit1=nuoc_am!.7+go_vua*.8 suoi1=nuoc_luot!.7 suoi5=nuoc_luot*.9!.7 hit2=nuoc_am*.9!.8+go_nang!.6 @shield1=tre_oan*.9
matthuyen: ko1=sam_ri!.5+go_ket*.7 hit1=song_ap!.6 lao=nuoc_luot+song_dang!.8 no1=go_sap!.9+song_ap+da_nang!.5
thung_raohang: lao=cheo!.9 vat=tre_vut!.7 hit1=moc_sat hat=vut!.7+vai_phat!.6 card3=go_nhe+tre_oan!.5
upthung_2: lon=vut_nang!.7 ban1=mua_rao vat:muighe=tre_oan ko1=tre_nang!.9+go_vua!.6 hit1=than_roi card3=mua_mai card5=mua_mai*1.1 ban40=mua_rao!.8 @shield1=am_ap!.7
lacthung_2: hit1=go_vua*.8+tre_oan!.6 card3+=dat_vo*1.05!.6 hit2=go_vua*.75+tre_oan!.6 hit3=go_vua*.85+tre_oan!.6 ban3=go_do!.5 
chonoi: 0=song_dang!.7 card1=nuoc_luot!.7 card3=cheo!.8 card4=cheo*1.06!.7 card5=go_nhe*.8 card6=go_vua*.85!.7 vat10+=vut_nhe!.5 hit1+=dat_vo*1.1!.5 hit3=go_nhe!.5 ko1=tranh_len+trong_cai!.6`,
muc: `
chammuc: card1=nuoc_nhe*.8 lao=vut hit1=but_cham+muc_toe!.5 no1=dat_vo!.5
xinchu: card1=but_quet card2=but_quet*1.1 card3=but_quet*.95 card4=but_quet*1.05 card5=but_quet card6=but_quet*1.15 card7=but_quet*.9 ^hit1=vut!.7 hit1=muc_toe+dat_vo*.85+giay_dap!.6
vaymuc: 0=da_keo*1.3!.5 hit1=nuoc_toe*.8+vut_nang!.7 hit2=muc_toe!.9 hit3=muc_toe*1.06!.9 hit4=muc_toe*.9 hit4=nuoc_nhe!.6@180
muc_cuoi: ko1=da_keo!.6 vo=vut_nang!.6 hit1=da_vua!.7 card2=mai_muc card3=mai_muc*.92 card4=mai_muc*.85 hit2=muc_toe!.8+da_vua!.8 vat:butdai=vut_nang!.7 ^ko2=vu_to ko2=dong_dau*.9+muc_toe*.8+da_nang!.8 ko2=nuoc_nhe*.8!.7@250
chammuc_1: hien=khay!.6 card2=nuoc_nhe*.8!.8 vo=vut_nang no1=but_cham+dat_vo!.6 hit2=but_quet*.8!1.2+muc_toe!.7
xinchu_1: hien=giay_tuon card2=but_quet!.9 card3=but_quet*1.08!.9 card4=but_quet*.95!.9 card5=but_quet*1.1!.9 card6=but_quet!.9 card7=but_quet*.9!.9 ko1=nghe_gam*1.25!.6+giay_bay ko1=luon!.7@400 no1=can*.8+giay_dap+muc_toe!.5
muc_habut: card2=but_quet vat1=giay_lat hit1=giay_dap+go_nhe!.6 card4=but_quet*1.08 hit2=giay_dap*1.05+go_nhe!.6 card5=but_quet*.94 hit3=giay_dap*.95+go_nhe!.6 card6=but_quet*1.12 hit4=giay_dap+go_nhe!.6 ko1=giay_dap*.8!1.1+giay_vo ko2=muc_toe*.8+no_vua!.7+giay_xe!.6
muabut: vo=vut_nang hit1=but_cham*.8 card2=but_quet*.7!1.2 card2=xoay_tit!.6 card3=but_quet*.75!1.2 card4=but_quet*.65!1.2 ko1=muc_toe*.8+vu_to!.6 vat:rongmuc=nghe_gam!.7 vat:rongmuc=luon@700 ^ko2=roi_vut*.8 ko2=muc_toe*.7+nuoc_am!.8+da_nang!.6
quatnan: hien=than_roi!.6 card2=gio_quat!.8 card3=gio_quat*1.06!.8 card4=gio_quat*1.1!.9 card3=lua_chay!.7 hit1=gio_quat*.85+than_roi!.6 suoi=lua_phun*1.1!.5 no1=lua_phut+than_roi!.7
loakinh: card1=kinh_sap!.6 hit1=kinh_sap tia1=tia_sang ko1=tia_sang*1.15+xeo*1.3!.5 no2=xeo*1.35!.4 no4=dat_vo!.7+xeo!.4
gioman: hit1=tre_lach!.9 card3=tre_lach*1.1!.8 hit2=tre_lach*.95 card4=tre_lach*1.1!.8 hit3=tre_lach ko1=gio_giat+la_xao no1=gio_quat*1.2+da_vun*1.3!.7 no2=da_vun*1.4!.7+la_quat!.6
nuongmuc: hien=than_lan!.7 hit1=xeo hit3=xeo*.9!.9 hit5=dat_vo*.9+xeo*1.05 hit7=xeo*.95!.8 hit9=lach_tach!.7 ko1=gio_quat*.9+khoi_phu suoi1=gio_giat!.7 no1=gio_quat+xeo!.5 no3=khoi_phu*.8+lua_phut!.6 no5=gio_giat*1.1!.9+lua_no!.6`,
chuoi: `
nemvo: card2=nhai card3=nhai*1.1 card4=nhai*.95 nem1=vut_nhe hien:vochuoi2=dat_nan!.5 no1=bun_nhao*1.3!.8+vut!.6 no1=dat_phich@340 hit2=dat_phich!.6
votron: card2=la_gap hit1=la_gap*.8+keo_giat!.4 lao=bun_nhao*1.15+nuoc_luot*1.2!.5 no1=dat_vo*.9+vut!.6 hit3=dat_phich
quatla: hien=la_xao card2=la_gap*.8!.7 lao=vut ^no1=vut_nang no1=la_quat*.85+dat_vo!.6 no2=la_quat*.92+dat_vo!.6 no2=la_xao!.6@100
chuoi_cuoi: card1=rom_keo card2=rom_keo*.9 card3=vai_xe!.7 card4=rom_keo*1.1 ^no1=vut no1=roi_quat ^no2=vut*1.1 no2=roi_quat*1.06 card5=day_siet hit3=day_cang hit4=day_cang*1.06 hit5=day_cang*.95 hit6=day_cang*1.1 hit7=day_cang*.9 ko1=day_phut!.8+vai_quat+dat_phich!.8 no3=nuoc_nhe!.5@90
nemvo_1: hien=go_gay*1.3!.5 card2=la_gap!.6 ^no1=vut no1=muoi_bom+dat_vo!.7 card3=bun_nhao*1.3!.6 nem=vut_nhe!.7
chuoi_raichuoi: hien=go_gay*1.1!.5 card2=vut_nang!.7 card2=xoay_tit!.5@150 no1=go_vua*1.1+dat_vo no2=go_vua*1.15+dat_vo*1.05 no2=xoay_tit*1.1!.4@80 hit3=dat_nan*1.1!.7
quatla_1: hit1=go_gay*.8 hit2=dat_troi!.7+cay_rung!.7 lao=vut_nang!.7 no1=go_vua!.8 no2=go_vua*1.08!.8+la_xao!.8 ^no3=vu_to no3=la_quat*.75+go_nang!.8+dat_phich!.5 no4=la_quat*.82+go_vua no4=cay_rung!.7@60
rungbuong: hit1=cay_rung!.8 hit3=cay_rung*1.05!.9 hit5=cay_rung*.95!.9+tre_oan!.5 hit6=go_ket card2=vut!.7 no1=muoi_bom+dat_phich!.5 card3=vut!.6 no2=muoi_bom*1.06+dat_phich*1.1!.5 card4=vut!.6 no3=muoi_bom*.95+dat_phich!.6 ^ko1=vut_nang ko1=muoi_bom*.75!1.1+dat_phich*.8+no_vua!.5 ko1=muoi_bom*1.1!.5@150 ko1=muoi_bom*1.2!.4@270
nemvo_2: vat=bang_ket!.5 card2=vut card2=bay_vut*1.3!.5 no1=bang_gai*1.1!.8+go_nhe+dat_vo!.6 no2=bang_ket!.8
votron_2: hien:vochuoi1=la_gap!.7 nem1=vut_nhe hit1=dat_nan*.9!.6+bang_ket hit1=lanh_xi!.7@60 no1=bang_vo*1.2!.5+dat_phich*.9 hit3=dat_phich hit4=dat_phich*.95!.8
chuoi_epda: hien1=dat_troi!.8+bang_ket hit1=bang_vo*.8!.5 lao=vut_nang ^ko1=da_keo*1.3 no1=da_lanh_trung+bang_vo*.9!.7+dat_phich hit2=nghien*1.1 hit3=nghien*1.2 hit4=nghien*1.15 ko2=bang_vo no1=da_bao!.6@680
tebuot: ^ko1=roi_vut!.7 ko1=dat_phich*.7+sat_nang!.6 ko2=sat_vua*.7!.9+kep_go!.6 ko2=lanh_xi!.9@60 0=gio_giat*1.1@1000 no1=da_bao+bang_ket!.7 no3=da_bao*1.06!.7+gion!.4 no5=da_bao*.95!.7 no7=da_bao*1.1!.7+gion*1.1!.4 ko3=bang_gai*.9 no9=bang_vo*.85!1.1+da_lanh_trung no9=bang_vo*1.15!.5@200`,
trau: `
quetvoi: hien=khay vat=gom_go*1.1!.7 card2=dat_nan*1.2!.6 lao=vut hit1=dat_vo*1.1+dat_nan!.8 no1=but_quet*.75!1.1+xeo*1.3!.3 
quetvoi_1: hien=khay vat=gom_go*1.1!.7 card2=dat_nan*1.2!.6 lao=vut hit1=dat_vo*1.1+dat_nan!.8 no1=but_quet*.75!1.1+xeo*1.3!.3 
caymoi: hien=la_gap!.7 card2=nhai card3=nhai*1.06 card4=nhai*.95 card5=nhai*1.1 ban1=tho_phu*1.3!.7 hit1=tho_phu*.8 suoi=khoi_phu*1.2 no1=xeo*1.3!.5+hoi_xi!.6 no2=khoi_phu*1.1!.7+dat_vo!.5
caymoi_2: hien=la_gap!.7 card2=nhai card3=nhai*1.06 card4=nhai*.95 card5=nhai*1.1 ban1=tho_phu*1.3!.7 hit1=tho_phu*.8 suoi=khoi_phu*1.2 no1=xeo*1.3!.5+hoi_xi!.6 no2=khoi_phu*1.1!.7+dat_vo!.5
moitrau: hien:khaytrau=khay lao=vut_nhe!.6 card2=khay*1.1 hit1=nhai hit1=nhai*1.06@240 hit1=nhai*.95@480 hit1=am_ap!.6@560
trau_cuoi: hit1=la_gap!.7 hit2=la_gap*1.1!.7 vat:latrau=la_xao+luon!.8 gio=luon*.9!.7 gio=chuong_khanh!.3@400 hit3=la_gap*.8+dat_nan!.4 hit4=la_gap*.85+dat_nan!.4 hit5=la_gap*.9+dat_nan!.4 hien:miengtrau=la_xao*.9 ko1=dat_phich!.5+la_quat!.5 ko2=can*.9 hit6=nhai*.85 hit7=nhai*.9 ko2=nhai*.8@420 ko2=tranh_len!.6@700
trau_temcanh: hien:phuongnho=canh_vo+phuong_keu!.6 card2=can!.4 0=canh_vo*.9@1200 ^no1=roi_vut no1=bun_bep+dat_phich!.7
moitrau_1: hien:miengtrau=la_gap card1=chim_keu!.6 hien:phuongnho=canh_vo+phuong_keu*1.15!.5 card3=canh_vo*1.1 0=canh_vo*.95@1100 hit1=nhai hit1=nhai*1.1@260 hit1=am_ap!.6@300
canhphuong: gio1=canh_to!.7 vat=phuong_keu ko1=canh_to*.9+lua_phut!.7 gio2=canh_to gio3=canh_to*.92 hit1=canh_to*.85!.8+tranh_ve!.7
quetvoi_2: hien=dat_nan*1.1!.7 lao=vut hit1=dat_nan+dat_vo hit2=but_quet*.8 hit3=but_quet*.88 hit4=but_quet*.8 hit5=but_quet*.9 no2=dat_vo!.8+xeo*1.3!.35
trau_nhaicot: card1=go_nhe*.8 card2=go_nhe*.85 card3=go_nhe*.8 card4=go_nhe*.85 hien=la_gap!.7 hit1=nhai card6=nhai*1.06 hit2=nhai*.94 card7=nhai*1.1 hit3=tho_phu*1.1!.7 hit4=nho_toet no1=bun_bep*.95+dat_vo!.7 no1=hoc_cuoi*.8!.8@900
quettrau: hien=sat_nang*1.1!.6+chay_dong*1.3!.4 hit1=sat_vua!.5 vo=vut!.7 ^no1=vut_nang!.7 no1=chay_dong+bun_bep!.6 ^no2=vut_nang!.8 no2=chay_dong*.95+bun_bep*.95!.6 ^ko1=vu_to ko1=chay_dong*.85!1.1+sat_nang!.7+bun_bep*.85!.7 ko1=bun_vung!.6@90 suoi=nuoc_do!.6`,
loa: `
aloalo: card2=go_nhe*1.2 card2=sat_nhe*.9!.7 card3=go_nhe*1.25 card3=sat_nhe*.95!.7 hien:chualo=tho_phu*1.1!.4 hit1=a_lo no1=loa_bup+dat_vo*1.1!.5 no1=a_lo*1.08!.35@180
tiendien: hien:hoadon=giay_lat card2=giay_tuon card3=giay_bay!.6 hit1=giay_dap+dat_vo!.5 hit2=a_lo*.95!.8 hien:xu1=xu_mot hien:xu3=xu_mot*1.05 hien:xu5=xu_mot*1.1 hien:xu7=xu_mot*1.15 card6+=xu_mot*1.1!.6 card11=xu_rao!.6
namgio: hien=tranh_len!.4 nem1=nhac_the_duc+trong_cheo!.6 nem2=nhac_the_duc*1.12+trong_con!.6 nem3=nhac_the_duc+trong_cheo!.6 nem4=nhac_the_duc*1.26+trong_con!.6 ko1=trong_cai!.7+nhac_the_duc*1.5 ko1=phach!.6@200
loa_cuoi: ^ko1=roi_vut!.6 ko1=tre_nang*.9+dat_phich lao=mong_nhe!.6 hit1=sat_nhe!.8+loa_bup!.5 hit2=dien_xet!.6+loa_bup no1=loa_bup hit3=a_lo*.95 no3=loa_bup!.8 ko2=loa_hu!.6 no5=loa_gam+no_vua!.8 no6=loa_gam*1.06!.7+sat_nang!.5
aloalo_1: card1=nhieu!.7 card3=dien_xet!.6 card5=dien_xet*1.1!.6 hit1=a_lo*.85 hit1=nhieu!.6@40 card7=dien_ri!.6 no1=dien_xet+loa_bup+dat_vo!.5
loa_thongbao: 0=coi_bao!.8 hit1=coi_bao+loa_bup!.6 no1=loa_bup+dat_vo!.5 hit4=coi_bao*1.06+loa_bup!.6 no3=loa_bup*.95+dat_vo!.6 ko1=coi_bao*1.12+loa_gam!.6 no5=loa_gam*1.1!.8+dat_phich no6=sat_vua!.6
namgio_1: 0=hoc_cuoi*.7!.3 card1=dong_ho card8=dong_ho*1.05!.8 ko1=loa_gam*1.1!.8 hien:chanbong=vai_phat hien:chieucoi=rom_keo+vai_phat*.9!.7 nem=dat_vo!.4 card10=nhac_the_duc*1.2 
caphuong: moc1=dat_troi+sat_nhe!.6 moc2=dat_troi*1.05+sat_nhe!.6 moc3=dat_troi*.95+sat_nhe!.6 moc4=dat_troi*1.1+sat_nhe!.6 hit5=loa_bup no1=loa_bup!.9+coi_bao!.5 hit6=loa_bup no3=loa_bup*1.05!.9 hit7=loa_bup no5=loa_bup*1.1!.9 hit8=loa_bup no7=loa_bup*1.15!.9 ko1=loa_hu!.7 no9=loa_gam!1.1+no_vua+sat_nang!.5 no10=loa_gam*.94!.8
aloalo_2: hien:xedap=chuong_tay!.4 card2=xe_dap card3=xe_dap*1.05 card4=a_lo*.78!.45 hit1=loa_bup!.7+dat_vo!.5
tiendien_2: hien:canhcua=go_ket!.6 lao=mong_nhe!.5 hit2=go_cua hit3=go_cua*1.05 hit4=go_cua*.97 card2=cua_mo hien:hoadon=giay_lat no1=giay_dap+dat_vo!.4 nem1=xu_mot nem3=xu_mot*1.06 nem5=xu_mot*1.12 nem7=xu_mot*1.18 hien:noicom=sat_vua*.8!.7+khay hit7=go_sap!.5
loa_raovang: hit1=cat_xet card2=cat_xet*1.2!.6 hien:vachngo1=da_keo!.6 hit3=a_lo card7=loa_bup!.5 hit4=a_lo*1.06!.8 card9=loa_bup!.6 hit5=a_lo*1.12!.9 no1=dat_vo!.6 no2=dat_vo!.7 ko1=loa_gam*1.1+da_vua!.5
banhkhuc: card1=vai_trum!.7 card1=hoi_am hien:xedap=chuong_tay!.5 0=xe_dap@900 hien:motkhuc1=giay_gap!.7 hit1=nhai hit1=nhai*1.06@240 0=xe_dap*1.05@2050 hien:motkhuc2=giay_gap!.7 hit2=nhai*.95 hit2=nhai@240 0=xe_dap*.97@2950 hien:motkhuc3=giay_gap!.7 hit3=nhai*1.1 hit3=nhai@240 ko1=a_lo*.9!.7+tranh_len!.6`,
coc: `
luoidai: card2=luoi_phong no1=luoi_dinh+dat_vo!.7 no1=luoi_phong*.7!.6@220
luoidai_1: card2=luoi_phong no1=luoi_dinh+dat_vo!.7 no1=luoi_phong*.7!.6@220
nghienrang: card1=coc_nghien hit1=coc_nghien*1.06 card3=coc_nghien*.95!.9 hit2=coc_nghien*1.1!.9 card4=coc_nghien!.8 ko1=sam_ri+coc_op*.8 
trongtroi: 0=sam_ri!.6 moc=dat_troi!.6+dong_boong!.4 ^hit1=vut!.6 hit1=trong_dong no1=dien_xet!.6 hit2=trong_dong*1.04 no3=dien_no!.6 hit3=trong_dong*.95!1.1 no5=set_danh!.9
coc_cuoi: 0=coc_nghien*.9 hien1=sam_ri card2=coc_nghien hit1=coc_nghien*1.06 card3=coc_nghien*.95 hit2=coc_nghien*1.1 gio=bay_vut ko1=sam_ri*1.1+coc_op*.7 ^ko2=roi_vut*.85 ko2=dat_phich*.7+da_nang no1=set_danh no2=sam_ren!.8+set_danh*1.1!.6
nghienrang_1: hien1=sam_ri!.6 card2=vai_phat!.5 hit1=trong_cai*1.1!.7 hit2=trong_cai*1.1!.75 hit3=trong_cai*1.05!.8 hit1=coc_nghien!.6@80 hit3=coc_nghien*1.1!.6@80 hit4=set_danh*1.15!.6 hien11=dien_xet!.6 ko1=dien_no!.6+coc_op*.75!.8
coc_donkien: vat=giay_tuon vo=vut_nang ^no1=vu_to!.8 no1=giay_dap*.75!1.1+go_nang+dat_phich!.7 no1=giay_bay@90 no1=giay_vo!.6@200
kientroi: 0=sam_ri!.7 card2=vut_nhe+coc_op*1.1!.4 card3=vut_nhe*1.1 card4=vut_nhe*1.2 card5=vut_nhe*1.3 hien:trongtruong=da_keo!.4 hit1=trong_cai hit2=trong_cai*1.03 hit3=trong_cai*.97 hit4=trong_cai hien:bualoi=sam_ri*1.1 ko1=vu_to+sam_ri!.6 ko2=bua_lon+set_danh ko2=sam_ren!.7@90
luoidai_2: 0=mua_rao!.6 hien:chotluoi=luoi_phong*.8!.7 card3=nuoc_giot card4=nuoc_giot*1.1 ^no1=luoi_phong no1=luoi_dinh*.9+nuoc_toe!.8
coc_goimay: hit1=coc_op hit2=coc_op*.92 hien1=gio_quat*.8!.6 hien2=sam_ri!.7 no1=mua_rao no2=dien_xet!.6 no3=set_danh*1.1!.55 no4=dien_xet!.5 no5=set_danh!.6 no6=nuoc_toe!.5
trongtroi_2: moc=dat_troi!.6 vat=la_xao hit1=trong_dong*1.05!.9+la_quat!.5 hien1=sam_ri!.7 hit2=trong_dong!.9+la_quat!.5 hit3=trong_dong*1.08+la_quat!.5 hit3=mua_rao!.8@120 hit4=trong_dong*.96+la_quat!.5 no1=set_danh!.75 hit5=trong_dong*.92!1.1+la_quat!.5 no3=set_danh*1.08!.85
muatrut: moc=dat_troi!.6 vat=go_nhe hit1=trong_dong*1.02!.9 hit2=trong_dong*.98 hit3=trong_dong*1.05 hit3=sam_ri!.8@80 ko1=trong_dong*.9!1.1+mua_rao hit4=mua_rao*1.05!.8 no1=nuoc_toe!.8 hit5=nuoc_luot*.8 no3=nuoc_am!.9 hit7=nuoc_luot*.75 no5=nuoc_am*1.1!.8 ko2=song_ap+nuoc_luot*.7!.8@350`,
heo: `
uimom: 0=heo_ket!.8 lao=dat_cay*1.1!.8 card3=dat_cay!.7 card4=heo_ket*1.1!.5 card5=dat_cay*.95!.7 ko1=gom_cham+dat_phich no1=da_vun!.6@90
uimom_1: 0=heo_ket!.8 lao=dat_cay*1.1!.8 card3=dat_cay!.7 card4=heo_ket*1.1!.5 card5=dat_cay*.95!.7 ko1=gom_cham+dat_phich no1=da_vun!.6@90
boong: hien1=mong_nhe!.5 hit1=xu_mot card2=gom_go*1.1!.5+xu_khe hit2=xu_mot*1.06 card3=xu_khe*1.05 hit3=xu_mot*1.12 card4=xu_khe*1.1 no1=xu_lac!.7+heo_ket!.5
lanlongloc: 0=xoay_tit!.6@150 0=con_lan*1.3!.7@350 ko1=gom_cham*.9+dat_phich+xu_lac!.7 ko2=gom_cham*.85+dat_phich*.95+xu_lac*1.08!.7 no2=con_lan*1.35!.5@100 no2=xu_mot!.5@160
heo_cuoi: hit1=xu_lac hit2=xu_lac*1.05 hit3=xu_lac*.96 hit4=xu_lac*1.08 hit5=xu_lac hit6=xu_lac*1.1 len=bay_vut card3=heo_ket*.8!.7 ^ko1=roi_vut*.8 ko1=gom_nang*.8+no_vua+da_nang!.8 ko1=xu_rao@60 no2=dat_phich*.8+xu_lac hit7=xu_ban!.7 hit8=dat_phich*.85+xu_rao!.8 hit9=dat_phich*.85+xu_ban!.7
boong_1: hit1=thoi_vang!.6 vat1=vut!.8 ko1=thoi_vang+gom_nang!.5 hit2=thoi_vang*1.06!.6 vat2=vut*1.1!.8 ko2=thoi_vang*.95+gom_nang!.6 suoi1=bun_nhao*.8!.5+chuong_khanh!.4 no1=am_ap+xu_lac!.5
heo_dosach: 0=heo_ket!.6 len=bay_vut!.8 suoi1=xu_rao hit1=xu_rao*.95+gom_go!.5 card3=xu_rao*1.05!.8 card5=xu_rao!.8 no1=xu_ban!.6+dat_vo!.5 no3=xu_ban*1.06!.6+dat_vo!.5 card8+=xu_mot!.5
dapheo: vat=go_ket*.7+sat_nang!.3 ^ko1=vu_to ko1=bua_lon+gom_vo ko1=xu_rao@50 nem3=xu_mot nem6=xu_mot*1.06 nem9=xu_mot*1.1 no1=xu_ban+dat_vo!.5 no2=xu_ban*1.06!.9 no3=xu_ban!.7 no4=ngoi_roi!.6 no5=xu_rao*.95!.8+dat_phich!.5 loc=xoay_tit!.6 ban=ngoi_roi*1.1!.6 ban4=gom_go!.6 no7=gom_cham!.8
uimom_2: 0=heo_ket*.95!.7 lao=mong_nhe!.6 ^no1=vut no1=gom_cham*1.05+dat_vo!.6 card2=keo_giat!.8 ^no2=vut no2=gom_cham*.94+dat_vo!.6 card3=keo_giat*1.08!.8
heo_dankeo: hien=dat_phich!.4 card2=keo_quan card3=keo_quan*1.05 card4=keo_quan*.95 card5=keo_quan*1.1 card6=keo_quan card7=keo_quan*1.06 card8=keo_quan*1.12 card9=keo_quan hit1=keo_giat*1.1+dat_vo!.6 hit1=heo_ket*1.15!.5@300
lanlongloc_2: 0=con_lan*1.25!.7@250 0=keo_quan!.6@600 ko1=gom_cham*.95+dat_phich+keo_giat!.5 ban1=xu_rao!.6 ko2=gom_cham*.9+dat_phich*.95+keo_giat*1.06!.5 ban4=xu_rao*1.06!.6
xuban: card1=xu_lac!.6 card3=xu_lac*1.06!.7 card5=xu_lac*1.1!.8 ko1=keo_giat+vai_xe!.6 hit1=xu_ban+no_vua*1.2!.5 no1=xu_mot+dat_vo!.6 hit2=xu_ban*1.04+no_vua*1.2!.5 no2=xu_mot*1.05+dat_vo!.6 hit3=xu_ban*.97+no_vua*1.25!.5 no3=xu_mot+dat_vo!.6 hit4=xu_ban*1.07+no_vua*1.2!.5 no4=xu_mot*1.08+dat_vo!.6 hit5=xu_ban*.9!1.1+no_vua!.8 no5=gom_cham+dat_phich no5=xu_rao!.8@60`,
coi: `
nghienhat: lao=da_keo*1.3!.5 no1=coi_xay*1.15 no2=da_vun!.7 no3=nghien*.8+da_vua!.8
nghienhat_1: lao=da_keo*1.3!.5 no1=coi_xay*1.15 no2=da_vun!.7 no3=nghien*.8+da_vua!.8
xayhai: vat1=da_keo!.7 ^ko1=vut!.6 ko1=da_nang*1.05!.8 ko1=coi_xay@90 no1=nghien*.85 no2=coi_xay*.92+nghien*.75!.8
dethot: nem=vut_nang!.7 0=da_keo*1.1!.4@300 ^ko1=roi_vut ko1=da_nang+dat_phich!.8 ko1=da_vun!.7@150
coi_cuoi: vat=da_keo*.9 ko1=dat_rung!.7 hit1=con_lan hit3=con_lan*.95 hit5=con_lan*.9!.9 ko2=da_nang*.9+nghien*.7+da_vo!.5 hit7=con_lan*.97 hit9=con_lan*.92!.9 ko3=da_nang*.85+nghien*.68+da_vo!.6 hit12=con_lan!.8 hit14=con_lan*.95!.6
xayhai_1: lao=da_nhe!.7 hit1=go_vua+kep_go!.6 ko1=go_ket*.8+coi_xay*1.1!.7 ko1=coi_xay*1.05!.7@420 ^no1=vut_nang no1=dat_phich+da_vua!.7 ko2=go_ket*.9+coi_xay!.7 ko2=coi_xay*.95!.7@400 ^no2=vu_to!.8 no2=dat_phich*.85+da_nang!.8
dethot_1: len=bay_vut!.7 ^ko1=roi_vut*.9 ko1=da_nang*.95+go_gay*.7!.5+dat_phich hit1=da_vua!.8 hit2=da_vua*.95!.8 hit3=da_vua*.9!.8+nghien!.6
xaytoiben: ko1=da_keo*1.1+vut_nang!.6 loc=loc!.8 no1=da_nang*.95+nghien!.7 no1=coi_xay@80 no2=coi_xay*1.08+nghien*.85!.7 no3=coi_xay*1.15+nghien*.9!.7 no4=coi_xay*1.22+nghien*.95!.7 ko2=da_vo+vut_nang+no_vua!.5
nghienhat_2: 0=go_nhe!.6 ^ko1=vut_nang ko1=chay_da+dat_vo!.5
coi_giadeu: hit1=da_vua!.6 card2=da_keo*1.2!.5 hit2=da_vun+dat_vo!.6 card3=da_keo*1.1!.5 hit3=da_vua*.9!.7 hit4=chay_da hit5=chay_da*1.06 hit6=chay_da*.97 hit7=chay_da*1.04 ^ko1=vut_nang ko1=chay_da*.88!1.1+da_nang!.5 hit8=da_vun!.8
coi_dapchay: lao=da_nhe!.5 hit1=chay_chay hit2=chay_chay*1.08 hit3=chay_thanh hit4=chay_chay hit5=chay_thanh*1.06 hit6=chay_thanh*.95 ^ko1=vut_nang ko1=chay_da*.95!.9+chay_thanh*.85!1.1+tre_nang!.5 moc3=dat_troi*1.1!.7 moc7=dat_troi!.8 moc11=dat_troi*.9!.9 no1=dat_phich*.85+da_vua!.8 no2=da_vun!.6
giatoi: hien:giacoi=go_ket*.8+da_keo!.6 ko1=go_ket*1.05!.8 ^no1=vut_nang!.5 no1=chay_da*.85+go_nang!.6 no1=da_vun!.5@70 ko2=go_ket*1.1!.8 no2=chay_da*.88+go_nang!.6 ko3=go_ket!.8 no3=chay_da*.84+go_nang!.6 ko4=go_ket*1.08!.8 no4=chay_da*.87+go_nang!.6 0=vut!.6@3900 ^no5=vu_to no5=chay_da*.75!1.2+go_sap!.7+da_nang!.8 no5=rom_keo*.9!.6@120`,
mocau: `
phephay: vat=la_gap suoi1=gio_quat!.7 suoi4=gio_quat*.95!.7 suoi7=gio_quat*1.05!.7 suoi10=gio_quat*.92!.7 no1=la_quat*1.2!.6
quatnguoc: vat=la_xao*.9!.7 ^no1=vu_to no1=la_quat*.8!.9+gio_giat*1.1 no1=vai_phat!.7@90
keomo: hien=la_xao vo=vut!.6 leaf1=da_keo*1.4!.5+la_xao*.8 0=rom_keo*.8@1150 0=rom_keo*.75@1700 0=rom_keo*.8@2250 @keo1=am_ap!.5
mocau_cuoi: moc1=tre_moc moc3=tre_moc*1.08 moc5=tre_moc*.95 vat=la_gap*.8 suoi1=gio_giat!.9 leaf1=la_xao!.8 suoi5=gio_giat*1.06+tre_oan*.8 leaf2=tre_oan*.75 ^no1=vu_to!.7 no1=tre_nang*.9!1.1+la_quat*.8+no_vua!.5 no1=tre_lach!.6@130
phephay_1: vat1=la_xao suoi1=gio_quat!.8 suoi3=gio_quat*1.06!.8 suoi5=gio_quat*.95!.8 suoi7=gio_quat*1.1!.8+la_xao!.6 hit1=vut_nang!.8 hit1=loc*1.2!.6@60 big1=gio_giat*1.15+dat_phich!.5+la_xao!.7
mocau_quatbat: 0=vut!.5@250 ^no1=vut_nang no1=la_quat*.85+gio_quat!.8 ^no2=vu_to!.8 no2=la_quat*.78+gio_giat*1.1+dat_vo!.5
keomo_1: moc=dat_troi hien=la_xao vo=mong_nhe!.5 hit1=la_quat!.7+dat_vo!.5 hit1=rom_keo*.8@90 hit1=da_keo*1.3!.6@160 hit1=rom_keo*.75@700 @keo1=am_ap!.5
chintrau: leaf1=gio_quat!.7 leaf2=gio_quat*1.06!.7 leaf3=trau_rong*1.1!.7 vat1=dan_trau vat7=dan_trau*.95 vat1=dat_rung!.7@300 no1=da_nang!.8+dat_phich no2=da_nang*.94!.9+no_vua!.5 vat6=trau_rong*.95!.5 vat11=dan_trau*.9!.7
mocau_khoactoi: hien=la_xao*.8 vo1=vai_trum!.7 card2=vai_trum+la_xao!.8 vo2=mong_nhe!.5 @shield1=am_ap!.5
quatnguoc_2: lao=vut 0=xoay_tit!.6@900 no1=la_quat*.95 no2=la_quat*1.03 big1=la_quat*.85+gio_quat no3=dat_vo!.6 @shield1=vai_trum!.7
keomo_2: 0=mua_rao hien=vai_phat*.8+la_xao!.7 0=loi_bun!.7@950 0=mua_mai@1250 0=loi_bun*1.05!.7@1400 0=mua_mai*1.1@1650 0=loi_bun!.7@1850 0=mua_mai@2100 @keo1=am_ap!.5
chemua: vat=la_xao!.8 big1=vai_phat*.7+tre_oan!.7 suoi1=mua_rao 0=mua_mai!.9@1000 suoi10=gio_giat!.8 0=mua_mai*1.1!.8@1600 suoi13=gio_giat*1.05!.8+tre_oan!.6 suoi16=gio_giat*.95!.8 @shield1=am_ap!.7`,
lac: `
modong: gio=canh_to ^ko1=roi_vut*1.1 ko1=dong_boong+dat_vo!.5 card2=canh_vo card3=canh_vo*1.06 card4=canh_vo*.95 hit1=sat_nhe!.7+vut!.5
modong_1: gio=canh_to ^ko1=roi_vut*1.1 ko1=dong_boong+dat_vo!.5 card2=canh_vo card3=canh_vo*1.06 card4=canh_vo*.95 hit1=sat_nhe!.7+vut!.5
luonvong: gio=canh_to 0=luon@600 0=canh_to*.95!.8@1300 0=luon*1.1!.7@1500 ^ko1=vut_nang ko1=vai_quat!.7+dong_boong*1.15!.6+canh_to*1.1
trongdong: moc=dat_troi!.5 hit1=trong_dong*1.06!.9 hit2=trong_dong vat1=canh_vo hit3=trong_dong*1.03 hit4=trong_dong*.98 hit4=canh_vo*.9!.8@250 hit5=trong_dong*1.05 ko1=trong_dong*.92!1.1+chieng_nho!.6 card3=canh_vo!.6 card4=canh_vo*1.06!.6 card5=canh_vo*.95!.6
lac_cuoi: hien=chieng_nho*.9!.6 0=mong_nhe!.6@350 0=mong_nhe!.6@520 ko1=canh_to+bay_vut gio=canh_to*1.1 vat1=canh_vo!.8@200 ^no1=roi_vut no1=canh_to*1.1+dong_boong*1.1+no_vua!.6 no2=dong_boong*.95+canh_to+dat_phich no2=chieng_lon!.5@60
lac_theodan: vat1=canh_vo 0=luon*1.1!.6@350 ^no1=vut_nang no1=vai_quat!.8+dong_boong*1.3!.4 ^no2=vut_nang*1.1 no2=vai_quat*.92!.9+dong_boong*1.15!.5 no2=canh_vo!.7@120
trongdong_1: moc=dat_troi!.5 hit1=trong_dong*1.15!.8 vat1=mong_nhe!.6@180 hit2=trong_dong*1.1!.8 vat2=mong_nhe!.6@180 hit3=trong_dong*1.15!.85 vat3=chuong_lua!.7@180 hit4=trong_dong*1.1!.9 hit5=trong_dong*1.15!.9 vat5=chuong_lua!.7@180 hit6=trong_dong*1.08!.95 hit7=trong_dong+chieng_nho!.7
danchim: moc=dat_troi!.5 hit1=trong_dong*1.1!.7 hit2=trong_dong*1.06!.75 hit3=trong_dong*1.1!.8 ko1=trong_dong*.92!1.1 vat1=canh_vo vat4=canh_vo*1.06 vat7=canh_vo*.95 vat10=canh_vo*1.1 hit8=canh_to*1.1!.8 no1=vut!.9+dong_boong*1.35!.5+dat_vo no2=vut!.9+dong_boong*1.42!.5+dat_vo no3=vut!.9+dong_boong*1.35!.5+dat_vo no4=vut!.9+dong_boong*1.5!.5+dat_vo ^no5=vut_nang no5=dong_boong*.95+canh_to+dat_phich
modong_2: vat1=giay_gap!.5 hit1=gion*1.25+nut_bop*1.2!.6 no1=da_nhe*1.2+dat_vo!.6 hit2=gion*1.3+nut_bop*1.25!.6 no2=da_nhe*1.25+dat_vo!.6 hit3=gion*1.1+nut_bop!.8 ko1=da_vua*1.15+dat_vo+lach_tach!.6
luonvong_2: moc=sat_vua*.7!.6+lua_phut!.6 card2=xeng_cao!.6 card5=xeng_cao*1.08!.6 card8=xeng_cao*1.15!.6 card11=xeng_cao*1.22!.6 card14=xeng_cao*1.3!.6 card2=lua_chay!.5 hit1=chao_go+vut_nang ko1=dat_vo+da_vua+xeo!.5
lac_rangnong: moc=sat_vua*.7!.6+lua_phut!.6 hit1=chao_go hit2=xeng_cao hit3=xeng_cao*1.08+lach_tach!.6 hit4=xeng_cao*.95 hit5=xeng_cao*1.1+lach_tach*1.1!.7 no1=lach_tach nem1=no_lac*1.1!.7 nem6=no_lac*1.2!.6 no2=lach_tach*.9+dat_vo!.7 no3=lach_tach*.95+dat_vo!.7
rangno: moc=sat_nang*1.1!.5+lua_phun*1.2!.6 hit1=chao_go*.9 vo=vut!.5 card2=xeng_cao card3=xeng_cao*1.06+lach_tach!.5 card4=xeng_cao*.95+lach_tach*1.05!.6 card5=xeng_cao*1.1+lach_tach!.8 ko1=no_lac!1.1+chao_go*.8+no_vua!.7 nem4=no_lac*1.1!.8 nem10=no_lac*1.18!.8 nem16=no_lac*1.06!.8 no1=da_vua*1.2+dat_vo!.6 no2=da_vua*1.25+dat_vo!.6 no3+=da_vua*1.2+lach_tach!.7`,
gieng: `
thagau: vo=go_nhe!.6 0=gau_tom@300 card2=day_cang!.8 card3=day_cang*1.06!.8 card4=day_cang*.95!.8 card5=go_ket!.7 card6=vu_to!.7 ko1=nuoc_am+go_nhe no1=nuoc_toe+dat_vo!.5
gautrong: 0=gau_tom*1.06@280 card2=day_cang!.7 card3=day_cang*1.06!.7 card4=go_ket*1.1!.6 suoi1=rot suoi3=nuoc_do card6=nuoc_giot card8=nuoc_giot*1.1 card8=am_ap!.5
tiengvong: 0=tho_phu!.5 ko1=sao_dieu*.5!.5+nuoc_nhe!.6 ko1=gau_tom*.7!.5@260 hit1=bot+chuong_khanh*.8!.5 hit2=bot*1.08+chuong_khanh*.9!.5 hit3=bot*1.15+chuong_khanh!.5 @fx1=am_ap+tranh_len!.5
vottrang: vat=chuong_khanh*.7!.4 card2=gau_tom*.9!.7 hit1=day_cang hit2=day_cang*.95+go_ket!.5 hit3=day_cang*1.05 hit4=day_cang*.9+nuoc_nhe ko1=nuoc_toe*.8+bay_vut ban=chuong_khanh!.7 hit5=tranh_ve!.8 @shield1=am_ap!.6`,
phich: `
batnut: card1=nut_lach card2=nut_lach*1.1 card3=nut_lach*.95 card4=nut_lach*1.15 card5=nut_lach card6=nut_lach*1.2 ko1=nut_bop+hoi_phut*1.1!.8 no1=go_nhe+dat_vo!.9 hit1=xeo!.8+nuoc_toe!.6
rotnuoc: moc=go_vua!.6 vo=mong_nhe!.6 nem=nut_bop*1.2!.6 nem=go_nhe!.5@260 suoi1=rot suoi3=nuoc_do no1=xeo!.8 no2=xeo*1.08!.7+nuoc_toe!.6 no3=xeo*.95!.7 no4=xeo!.6+hoi_phut!.6 card2=nut_lach
giunhiet: 0=nut_lach!.6 vo=mong_nhe!.5 vo=vai_trum@250 @shield1=vai_trum*1.1!.6+hoi_am @fx1=am_ap
soiuc: 0=nuoc_soi hit1=nut_lach+khay!.5 hit2=nut_lach*1.1+khay!.5 hit3=nut_lach+khay!.6 hit4=nut_lach*1.2+khay!.7 ko1=nut_bop!1.1+hoi_phut suoi1=phun_nuoc*.9 suoi2=phun_nuoc no1=nuoc_toe+xeo!.6 no3=nuoc_am!.8+xeo*1.05!.7 no5=nuoc_toe*.9+xeo*.95!.6 no7=nuoc_am*.95!.7+hoi_phut!.7 ao=bot!.8`,
rom: `
rutrom: vat=rom_keo card2=rom_keo*1.1 lao=vut ^no1=tre_vut no1=rom_dap*1.2!.8+rom_keo*1.15 no1=dat_vo!.5
ramrom: vat=rom_keo*.9+go_nhe card2=rom_keo*1.05 ^no1=tre_vut no1=rom_dap*1.1+rom_keo!.7 ^ko1=vut_nang ko1=rom_dap*.85+go_nang!.7+dat_phich!.6
trumrom: vat=rom_keo*.9 card2=rom_keo card3=rom_keo*1.08 card4=rom_keo*.95 card5=rom_keo*1.12 hit1=rom_dap+la_xao!.6 card6=rom_keo*1.1!.8
ngarom: vo=rom_keo*.9 vat:cayrom=rom_keo*.8+cay_rung!.7 ko1=dat_phich+rom_dap!.7 hit1=go_ket*.7 hit2=go_ket*.65+rom_keo!.6 hit3=go_ket*.6+rom_keo*.9!.7 ^ko2=vu_to ko2=rom_do+go_sap*.8!.8+dat_phich*.7 ko2=dat_rung!.6@80 hit4=cay_rung*.9+rom_keo`,
voi: `
gonap: lao=da_nhe!.5 ^hit1=vut_nhe hit1=gom_go+tre_go!.5 hit2=gom_go*1.06+tre_go!.5 ^ko1=vut ko1=gom_cham*.95+tre_go+dat_vo!.5 ko1=khoi_phu*1.2!.5@60
voianda: card2=tre_go*.9!.5 hit1=bun_nhao*1.2!.7 hit2=gom_go!.6 hit3=bun_nhao*1.3!.6 vat=vut_nang!.7 no1=bun_bep*.95+xeo!.8 card4=xeo*1.1!.5 card6=xeo*1.2!.4
mimmieng: card2=bun_nhao*1.2!.6 card3=but_quet*.8 hit1=dat_nan card5=but_quet*.85 hit2=dat_nan*.95 card6=but_quet*.8 ko1=gom_cham+da_vua!.8 ko1=gom_ran!.5@130 hit3=gom_go!.5
dovoi: hit1=gom_cham!.7 ko1=bay_vut ko2=bun_nhao*.7+gom_go*.7 suoi=nuoc_do*.8 no1=song_ap!.7+bun_bep*.8 no2=bun_bep*.75+nuoc_am!.7 no1=xeo*.9@120 hit4=gom_ran card2=gom_ran*1.1!.7 card4=gom_ran*1.2!.7 ko3=gom_vo+da_vo!.9+da_nang!.6`,
tivi: `
votivi: vat:mannhieu=nhieu!.8 ^hit1=vut!.6 hit1=tivi_go hit2=tivi_go*.94 vat:hinhloi=vut+nhieu*1.15!.6 no1=giay_dap*1.1+dat_vo!.8+dien_xet!.4 card3=tivi_bat!.6
nhieuhat: vat:mannhieu=nhieu vat2=hat_nhieu vat9=hat_nhieu*1.1 vat16=hat_nhieu*.92 vat23=hat_nhieu*1.05 no1=hat_nhieu*1.15+dien_xet!.5 no1=hat_nhieu*1.2@110 no1=hat_nhieu*1.1@220 no1=hat_nhieu@330
anten: vat:mannhieu=nhieu card2=go_ket*1.5!.4+nhieu*1.1!.7 card3=go_ket*1.6!.4+nhieu*.9!.6 hit1=tivi_bat+loa_bup!.3 vat:hinhloi=tia_sang!.7 @shield1=am_ap!.6
dutsong: 0=nhieu vat1=tivi_bat hit1=dien_xet!.7+dat_vo!.5 hit2=dien_xet*1.06!.7+dat_vo!.5 hit3=dien_xet!.6+dat_vo!.5 hit4=dien_xet*1.1!.6+dat_vo!.5 hit5=dien_xet*.95!.6+dat_vo!.5 hit6=dien_xet*1.12!.6+dat_vo!.5 hit7=dien_xet*1.05!.6+dat_vo!.5 hit8=dien_xet!.6+dat_vo!.5 hit8=tit@80 card2=tivi_tat ko1=dien_no+no_vua+nhieu!.5`,
phoi: `
kepphoi: vat1=day_cang!.8 card2=day_cang*1.06!.8 card4=day_phut!.6 card4=vut!.8@40 ^hit1=vut!.6 hit1=kep_go!.7 hit2=kep_go*1.05+dat_vo!.6 card6=kep_go*1.3!.35 card7=kep_go*1.35!.3 no2=lo_xo+kep_go!.7
tayao: lao=vai_phat!.8 vat1=gio_quat vat2=vai_phat!.7 ^no1=vut_nang no1=vai_quat+dat_vo!.7 ^no2=vut_nang*1.05 no2=vai_quat*.9!1.1+dat_phich!.7
giatkep: hit1=day_phut!.5+gio_giat vat1=vai_phat 0=vai_phat@650 0=vai_phat*1.1@900 0=gio_giat*1.1!.8@850 0=vai_phat*.92@1150 hit2=vai_trum card2=vai_trum*1.1!.6
bayday: vat1=vai_phat!.6 card1=day_cang card2=day_cang*1.06 card3=day_cang*1.12 card4=day_cang*1.2 ko1=day_phut!1.1+go_gay!.5 vo=vut_nang ^no1=vu_to!.8 no1=vai_quat+dat_vo!.6 ^no2=vut_nang no2=vai_quat*1.05+dat_vo!.6 ^no3=vut_nang*1.05 no3=vai_quat*.96+dat_vo!.6 ^no4=vu_to no4=vai_quat*.8!1.15+go_nang!.7+no_vua!.5`,
taudien: `
taudien_chuong: 0=banh_xe!.5 hit1=chuong_tau card2=ray_dat hit2=chuong_tau*1.03 card3=sat_lan ^no1=vut_nang!.6 no1=sat_nang*1.05+dat_vo!.7+go_vua!.6
taudien_xetdien: moc1=sat_vua*.7!.7+dat_troi!.5 moc2=sat_vua*.72!.6 vat3=ray_dat card2=lo_xo*1.2!.6+go_ket*1.3!.5 hit1=sat_nhe+dien_xet hit2=dien_xet*1.1!.8 0=sat_lan@1100 0=dien_ri@1200 0=sat_lan*1.06@1650 no1=dien_no no2=dien_xet!.8 no4=dien_no*1.08!.9 no6=dien_xet*1.1!.8
taudien_lenben: vat2=ray_dat!.7 vat4=ray_dat*1.06!.7 hit1=sat_vua*.8!.6 card2=sat_lan*.9!.8 hit2=banh_xe*.9 hit3=phanh_ket!.6 vat:chuongtau=chuong_tau hit4=cua_mo!.8 hit5=mong_nhe!.7 hit6=go_cua!.5 0=sat_lan*1.05@3000 no1=chuong_tau*1.04!.8+am_ap!.5
taudien_cuoi: ko1=coi_tau!.9 hit1=chuong_tau!.7 hit2=chuong_tau*1.03!.7 vat3=ray_dat vat8=ray_dat*1.06 vat14=ray_dat*.95 hit3=sat_lan*.9 vat20=ray_dat*1.1 vat26=ray_dat vat20=sat_lan@80 vat38=sat_lan*1.1 0=coi_tau*1.06!.6@1650 ko2=sat_nang+no_vua+go_sap!.5 ko3=sat_nang*.94+da_nang!.8 ko3=phanh_ket!.9@380 hit4=hoi_phut+toa_moc!.7
taudien_chuong_1: 0=sat_lan*.9!.6 hit1=chuong_tau*.97 card2=ray_dat hit2=chuong_tau hit3=chuong_tau*1.03 card4=sat_lan*.92 0=sat_lan*.95!.9@1550 no1=sat_nang*.95!.9+dat_vo!.6
taudien_noichuyen: vat3=ray_dat!.8 vat8=ray_dat*1.06!.8 vat13=ray_dat*.95!.8 hit1=toa_moc hit2=toa_moc*1.06 0=sat_lan*1.06@900 no1=sat_nang+dat_vo!.6 no2=toa_moc*.95+sat_vua*.8 no3=toa_moc*.9+sat_nang*.9!.9
taudien_lenben_1: vat2=ray_dat!.7 vat4=ray_dat*1.06!.7 hit1=sat_vua*.75!.6 card2=sat_lan*.85!.8 hit2=banh_xe*.85 hit3=phanh_ket*.95!.5 vat:chuongtau=chuong_tau*.95 hit4=cua_mo*.9!.8 hit5=vai_trum hit6=vai_trum*1.1!.8 0=sat_lan!.8@3100 no1=chuong_tau!.8+am_ap!.6
taudien_chayngang: hit1=chuong_tau hit2=chuong_tau*1.03 hit3=chuong_tau vat3=ray_dat vat9=ray_dat*1.06 hit4=toa_moc*.95!.8 ko1=coi_tau!.7 vat15=sat_lan vat17=sat_lan*1.06 vat19=sat_lan*1.1 vat21=vut!.5 vat22=sat_lan*1.12 vat24=vut!.5 vat25=sat_lan*1.06 no1=am_ap!.6 hit6=phanh_ket!.6+chuong_tau!.7
taudien_chuong_2: hit1=chuong_tau*.88 card2=ray_dat hit2=chuong_tau*.9 card3=phanh_ket*1.1!.6 card3=dien_ri*1.1!.5@100 0=sat_lan*1.05@900 ^no1=vut_nang!.7 no1=sat_nang*.92+dat_vo!.7+dien_xet!.5
taudien_xetdien_2: moc1=sat_vua*.65!.7+dat_troi!.5 moc2=sat_vua*.68!.6 vat3=ray_dat*.9 card2=lo_xo*1.1!.6+go_ket*1.2!.5 hit1=sat_nhe*.9+dien_xet*.9 hit2=dien_xet!.8 0=sat_lan*.92@1100 0=dien_ri*.9@1200 0=sat_lan@1650 no1=dien_no*.92 no2=dien_xet*.9!.8 no4=dien_no!.9 no6=dien_xet!.8
taudien_batpha: card2=sat_nhe*1.2!.6 card3=sat_nhe*1.25!.6 card4=sat_nhe*1.3!.6 card2=dien_ri!.6 ko1=tivi_bat*.7+dien_xet!.5 chum=tia_sang*.8 chum=dien_ri*1.2!.6@150 no1=xeo*1.2!.6+dat_vo!.6 no2=xeo*1.28!.6+dat_vo!.6
taudien_luongdien: hit1=chuong_tau*.92!.8 hit2=chuong_tau*.95!.8 moc1=sat_vua*.65!.6+dat_troi!.5 moc3=sat_vua*.68!.6+dat_troi!.5 vat:canvet=lo_xo!.5+dien_xet!.6 hit3=dien_no*1.2!.7 hit5=dien_xet hit7=dien_no*1.12!.8 hit9=dien_xet*1.1 hit11=dien_no*1.05!.8 hit13=dien_xet*.95 ko1=dien_no!1.1+day_phut!.8 ko2=sat_nang*.9+no_vua+dien_xet!.6 0=go_ket*.6+sat_lan*.7!.6@1750 ^ko3=vu_to ko3=sat_nang*.8!1.1+da_nang+go_sap!.6 no4=dien_xet hit16=dien_ri`,
phongdat: `
phongdat_vovai: lao=dat_phich!.5 ^hit1=vut!.5 hit1=dat_vo*.9 hit2=dat_vo*.95 no1=dat_phich*.9+dat_vo!.8 
phongdat_vovai_1: lao=dat_phich!.5 ^hit1=vut!.5 hit1=dat_vo*.9 hit2=dat_vo*.95 no1=dat_phich*.9+dat_vo!.8 
phongdat_dungtan: ^hit1=vut!.5 hit1=dat_phich*.8+da_vua!.5 vat1=dat_troi vat2=dat_troi*1.06 vat3=dat_troi*.94 @shield1=da_vua*.9!.6
phongdat_daptay: vat1=dat_nan*.9 lao=mong_nhe!.5 hit1=dat_nan+dat_vo!.6 vat2=dat_nan*.95!.7 hit2=dat_nan*1.06+dat_vo!.6 vat3=dat_nan*.9!.7 hit3=dat_nan*.95+dat_vo!.6 @fx1=gom_ran!.6
phongdat_cuoi: 0=vai_trum!.4@300 hit1=dat_phich*.75+dat_troi!.8 ko1=dat_rung!.8 moc1=dat_troi*1.2!.5 moc4=dat_troi*1.25!.5 moc7=dat_troi*1.15!.5 moc10=dat_troi*1.3!.5 moc13=dat_phich!.6 hangLua=lua_phun hangLua=lua_chay!.8@500 @shield1=gom_nang+gom_ran!.6+am_ap!.5
phongdat_dungtan_1: moc=da_keo!.4 hit1=trong_cheo+trong_con!.5 hit2=trong_cheo*1.05!.8 hit3=trong_con+dat_phich!.5 hit4=trong_cheo*1.05!.8 hit5=trong_con*.97+dat_phich!.5 hit6=trong_cheo!.8 hit7=trong_con*.94!1.1+dat_phich!.7+da_vua!.5
phongdat_daptay_1: lao1=mong_nhe!.5 hit1=dat_nan*1.1+dat_vo!.5 card2=but_quet hit2=dat_nan*1.16+dat_vo!.5 card3=but_quet*1.08 hit3=dat_nan*1.05+dat_vo!.5 card4=but_quet*.94 @fx1=gom_ran*1.1!.5
phongdat_tuongdat: hit1=dat_phich*.8+dat_rung!.5 hit2=dat_phich*1.1!.7 hit3=da_vua*1.1!.6 hit4=dat_phich*1.16!.7 hit5=da_vua*1.15!.6 hit6=dat_phich*1.2!.7 hit7=da_vua*1.2!.6 hit8=dat_phich*1.25!.7 hit10=da_vua*1.2!.6 hit12=dat_phich*1.3!.7 no1=da_nang+dat_phich!.8 card2=hoc_cuoi*1.2!.5 card3=hoc_cuoi*1.3!.4 @shield1=am_ap!.6
phongdat_vovai_2: vat=tho_phu!.6 ^ko1=vut_nang ko1=gom_nang+dat_vo!.8 ko1=gom_ran!.7@70 ko1=ngoi_roi!.5@200
phongdat_nungsanh: hangLua=lua_phun!.9 hit1=dat_phich!.7 hit2=lua_chay!.8 hit3=lua_phut*.9!.6 hit4=lua_phut*.95!.6 hit5=gom_ran+hoi_phut!.7 @shield1=gom_nang!.8
phongdat_thequyen: lao=dat_phich!.5 ^ko1=vut_nang ko1=gom_nang*1.05+dat_phich!.7 ko1=xoay_tit!.7@120 ^ko2=roi_vut ko2=gom_nang*.88+da_nang+dat_phich*.8
phongdat_quyenphap: vat=dat_troi hit1=dat_nan*.9+dat_phich!.5 hit2=dat_nan*.84+dat_phich*.94!.6 hit3=dat_nan*.78+da_vua!.7 0=bay_vut*.9@1250 ^ko1=roi_vut*.75 ko1=bua_lon!.9+gom_nang*.8+da_vo!.8 hangLua=lua_no!.7 ko1=da_vun@420`,
roinuoc: `
roinuoc_quatnuoc: re=nuoc_luot lo1=cheo+nuoc_toe!.5 no1=nuoc_toe+dat_vo!.5 lo2=cheo*.95+nuoc_toe!.6 no2=nuoc_toe*.92+dat_vo!.5 lo3=cheo*.88+nuoc_am!.4 no3=nuoc_am+dat_vo!.6
roinuoc_quatnuoc_1: re=nuoc_luot lo1=cheo+nuoc_toe!.5 no1=nuoc_toe+dat_vo!.5 lo2=cheo*.95+nuoc_toe!.6 no2=nuoc_toe*.92+dat_vo!.5 lo3=cheo*.88+nuoc_am!.4 no3=nuoc_am+dat_vo!.6
roinuoc_giatday: moc1=tre_moc+nuoc_nhe moc2=tre_moc*1.06+nuoc_nhe!.8 ao2=lan_xuong ao5=bot!.8 ao9=bot*1.1!.8 hit1=nuoc_toe!.8+hoc_cuoi*1.1!.6 @shield1=day_cang!.8
roinuoc_teucuoi: ao1=lan_xuong ao6=bot!.7 ao8=nuoc_toe+mo_tre!.6 card2=mo_tre card3=mo_tre*1.12 card4=mo_tre*1.06!.8 card5=mo_tre*1.2!.8 hit1=luoi_dinh!.9 no1=hoc_cuoi*1.1 ao10=lan_xuong!.8 ao17=nuoc_nhe
roinuoc_cuoi: 0=trong_don!.6 re=nuoc_luot!.8 moc1=tre_moc*.9 vat:saotre=tre_oan hit1=go_vua+nuoc_nhe ^no1=vut_nang no1=tre_go*.8+nuoc_toe ko1=tre_oan*.8+xoay_tit ^ko2=roi_vut ko2=song_ap+trong_cai+dat_phich!.7
roinuoc_giatday_1: moc1=tre_moc+nuoc_nhe!.8 moc2=tre_moc*1.08+nuoc_nhe!.8 card2=mo_tre*1.1+nuoc_nhe!.6 card3=day_cang!.8 card4=mo_tre*1.2+nuoc_nhe!.6 card5=day_cang*1.06!.8 card6=mo_tre*1.1!.8 hit1=day_siet+trong_cheo!.6
roinuoc_teucuoi_1: 0=phach!.5@200 0=phach!.5@420 luon=nuoc_luot 0=trong_cheo*1.1!.5@700 0=trong_cheo!.5@900 0=trong_cheo*1.1!.5@1100 card2=vai_phat!.5 vat1=xu_lac!.8 no1=xu_rao!.7+dat_vo!.4 card3=xu_mot card4=hoc_cuoi*1.12
roinuoc_haoman: moc:thuydinh5=song_dang+go_ket!.6 hit1=trong_cai*1.1!.8 vat3=tre_lach vat5=tre_lach*1.08!.8 hit2=trong_con hit3=trong_cheo!.8 hit4=trong_con hit5=trong_cheo*1.06!.8 hit6=trong_con no1=tre_go+rom_keo!.5 hit7=trong_con*.97 no2=tre_go*1.05+rom_keo!.5 hit8=trong_con no3=tre_go*.96+rom_keo!.5 hit9=trong_con*.95 no4=tre_go+rom_keo!.5 hit10=trong_don!.5 ko1=trong_cai!1.1+chieng_nho!.6+tre_nang+nuoc_am!.5
roinuoc_quatnuoc_2: 0=bot!.8 0=tho_phu*.8!.6 tia=phun_nuoc no1=nuoc_toe!.8 no2=nuoc_toe*1.06!.7+dat_vo!.5 no4=nuoc_toe*.92+nuoc_nhe!.6
roinuoc_giatday_2: moc1=tre_moc*1.05 ao2=lan_xuong+nuoc_toe!.5 ao3=day_cang+bot!.6 ao4=day_cang*1.06 ao5=day_cang*.95+bot!.6 ao6=day_cang*1.1 ao7=nuoc_toe+bay_vut!.5
roinuoc_vayduoi: re=nuoc_luot!.8 hit1=vut_nang!.8 lo1=nuoc_toe+la_xao!.6 lo2=song_dang!.8 no1=nuoc_am+vai_quat!.5 no2=nuoc_toe*.9+la_quat!.5
roinuoc_rongphun: 0=trong_don!.7 ko1=song_dang*.9+go_ket*.7 card3=mo_tre*.9 card5=mo_tre*.95+nuoc_nhe!.6 card7=mo_tre*.9 card9=mo_tre+nuoc_nhe!.6 card11=mo_tre*.92 card10=nghe_gam*1.1!.5 suoi=phun_nuoc*.85!1.1 gio=song_dang*1.1!.7 no1=song_ap!.9 no2=nuoc_am+dat_phich!.6 no2=phun_nuoc!.6@150 no2=nuoc_luot*.8!.6@700`,
sieuthuoc: `
sieuthuoc_rotnuoc: lao=da_nhe!.5 vat=khay suoi=rot hit1=gom_go!.6+nho_toet!.5 hit1=bot!.7@130 hat=dat_vo!.6
sieuthuoc_rotnuoc_1: lao=da_nhe!.5 vat=khay suoi=rot hit1=gom_go!.6+nho_toet!.5 hit1=bot!.7@130 hat=dat_vo!.6
sieuthuoc_hamthuoc: moc=than_roi vat:quatnan5=vut_nhe!.6 card2=gio_quat!.7+lua_chay!.6 card3=gio_quat*1.06!.7 card4=gio_quat*.95!.7+lua_phut!.5 card5=nuoc_soi vat:batsanh5=khay suoi=rot card6=nhai*.7!.5 card7=nhai*.75!.5 @fx1=am_ap
sieuthuoc_xonghoi: card1=nap_lach card2=gom_go suoi1=hoi_am+hoi_xi*.8!.6 suoi2=hoi_am*.9!.8 ban1=la_xao!.5 @fx1=am_ap hit1=gom_go*.95
sieuthuoc_cuoi: 0=nuoc_soi lao=vut!.7 0=gom_go@900 ^ko1=vut_nang ko1=nuoc_am+xeo!.7+gom_cham!.5 ko1=nuoc_toe!.7@240 vat:giotvang5=nuoc_giot*1.1 hit1=nuoc_giot*.9+am_ap!.6
sieuthuoc_hamthuoc_1: moc=giay_lat vat1=rom_keo*1.2!.4 vat2=nuoc_giot!.7 vat4=nuoc_giot*.9!.7 vat6=nuoc_giot*1.1!.7 vat8=nuoc_giot!.7 hit1=gom_go+nap_lach!.5 hit1=nuoc_soi!.9@80 vat:batsanh5=khay suoi=rot card7=nhai*.72!.5 @shield1=am_ap
sieuthuoc_xonghoi_1: card1=vai_phat card2=vai_trum suoi1=hoi_am+gom_go!.5 suoi2=hoi_xi*.8!.6 0=tho_phu!.6@1000 0=tho_phu*.95!.6@1400 0=tho_phu*1.05!.6@1750 hit1=am_ap hit2=vai_phat*.9
sieuthuoc_sacba: vat1=khay suoi1=rot*1.1 card2=khay*1.1!.6 suoi2=rot*1.02 card3=khay*.95!.6 suoi3=rot*.96 card4=gom_go hit1=nuoc_soi 0=nuoc_soi*1.15@3300 vat:giotvang5=nuoc_giot*.9 hit2=vut!.7 ko1=nuoc_toe*1.2+chuong_khanh!.6 ban1=mua_mai!.9 ban3=mua_mai*1.1!.8 @fx1=am_ap+tranh_len!.6
sieuthuoc_rotnuoc_2: 0=da_nhe!.5@200 card2=gom_go!.6 suoi1=bun_nhao+rot*.8!.5 hit1=bun_bep!.7 hit2=bun_bep*.95!.75 hit3=bun_bep*.9!.8 hit4=bun_vung suoi2=bun_nhao*.85!.8
sieuthuoc_tanba: vat1=sat_vua*.8!.6 hit1=sat_nhe*.8 hit2=sat_lan*1.2 card2=nghien*.9 card3=sat_lan*1.25!.8 card4=nghien*.95 card5=sat_lan*1.2!.8 card6=nghien card7=nghien*1.05 gio=tho_phu suoi1=khoi_phu*1.2 ban1=hat_nhieu*.7!.4 @hit1=khoi_phu+da_vun*1.3!.4 @hit2=da_vun*1.1!.35
sieuthuoc_epno: card1=nap_lach card3=nap_lach*1.1+hoi_xi!.4 card5=nap_lach*1.2+hoi_xi*1.1!.5 card7=nap_lach*1.3+hoi_xi*1.2!.6 card9=nap_lach*1.4 ko1=no_lon!.9+gom_vo+nuoc_am!.5 card10=gom_go!.7
sieuthuoc_doba: 0=tho_phu*.7 0=tho_phu*.6@400 hit1=gom_cham*.8!.6 hit2=da_vua!.5 hit3=gom_cham*.7!.6 ko1=gom_nang+vu_to!.6 suoi=bun_nhao*.7+nuoc_do*.8!.6 lo1=song_dang!.8 no1=song_ap+bun_bep*.8 no2=bun_bep*.72+nuoc_am!.8 no2=bun_nhao*.75!.7@260`,
kemdao: `
kemdao_bopken: lao=banh_xe!.7 vat1=sat_nhe!.5 songAm1=ken_te songAm2=ken_te*1.04 
kemdao_bopken_1: lao=banh_xe!.7 vat1=sat_nhe!.5 songAm1=ken_te songAm2=ken_te*1.04 
kemdao_phahoi: card1=go_ket*1.3!.5 card2=sat_vua*.9!.7+go_vua!.4 suoi1=lanh_xi hit1=bang_gai hit1=bang_ket!.7@80 card3=go_vua!.5
kemdao_giolanh: 0=banh_xe!.7 suoi1=banh_xe*1.15+gio_giat*1.1 ban1=lanh_xi!.7 hit1=gio_quat*1.15+vai_quat!.4+bang_ket!.6 hit2=gio_quat*1.2+bang_ket*1.08!.6
kemdao_cuoi: card1=go_ket*1.3!.4 card2=sat_vua*.9!.6 vat:xeng5=sat_nhe!.6 card3=xeng_xuc card4=vut!.8 hit1=da_lanh_trung+da_bao!.5 card6=xeng_xuc*1.05 card7=vut!.8 hit2=da_lanh_trung*1.05+da_bao!.5 card9=xeng_xuc*.95 card10=vut!.8 hit3=da_lanh_trung*.96+bang_gai!.7 card12=xeng_xuc*1.02 hit5=da_lanh_trung*.85!1.1+bang_gai+bang_vo!.7+no_vua!.4
kemdao_phahoi_1: card1=go_ket*1.3!.4 card2=sat_vua*.9!.6 suoi1=hoi_phut*1.1+lanh_xi!.7 suoi1=banh_xe*1.2@60 ko1=sat_nang!.8+go_nang!.6+dat_vo!.6 ko1=banh_xe*.9!.8@120 moc=bang_ket hit1=bang_gai!.5
kemdao_rungchuong: vat=sat_nhe!.4 songAm1=chuong_tay songAm2=chuong_tay*1.03 songAm3=chuong_tay*.98 songAm4=chuong_tay*1.05 moc1=dat_troi!.5 hit1=bang_gai moc2=dat_troi*1.1!.4 hit2=bang_gai*1.08 hit3=bang_ket
kemdao_dongthung: 0=banh_xe card3=sat_vua*.8!.5 card5=go_ket!.6 ^ko1=vu_to!.7 ko1=da_bao+sat_nang!.6 lo1=da_bao*.9 lo2=da_bao*.95!.9 hit1=da_lanh_trung*.85+bang_vo!.8+no_vua!.5 hit2=da_lanh_trung*.8+da_bao!.8 suoi2=nuoc_do!.5 hit3=bang_ket hit4=bang_ket*1.1!.7
kemdao_bopken_2: vat1=sat_nhe!.5 hit1=ken_dai vat:vongbang=bang_ket vat:vongbang=lanh_xi!.7@200 hit2=bang_gai!.9+bang_vo*1.15!.5+dat_vo!.6
kemdao_uopmuoi: lao=banh_xe!.7 vat:xeng5=sat_nhe!.5 card2=xeng_xuc hit1=da_bao*1.1!.7 card3=xeng_xuc*1.06 hit2=da_bao*1.05!.7 card4=xeng_xuc*.95 ban3=da_bao!.7 hit3=sat_vua*.8!.6+da_lanh_trung!.7 hit4=sat_vua*.82!.6+da_lanh_trung*.96!.7 hit5=sat_vua*.78!.7+da_lanh_trung*.9!.8 hit6=bang_ket
kemdao_giolanh_2: vat:quatnan5=vut_nhe!.5 gio1=gio_quat ban1=da_bao*1.2!.5 hit1=hat_nhieu*.8!.5+bang_ket!.6 gio2=gio_quat*1.06 ban3=da_bao*1.25!.5 hit3=hat_nhieu*.85!.5+bang_ket*1.06!.6 gio3=gio_quat*.92!1.1 ban5=da_bao*1.15!.6 hit5=da_lanh_trung!.8+gio_giat!.7
kemdao_kemong: vat:cotkem5=bun_nhao*.8 hit1=dat_nan*.9!.8 hit2=dat_nan*.85!.8 hit3=dat_nan*.8!.8 hit4=dat_nan*.75!.8 card2=vut!.5+tho_phu!.6 ^ko1=vu_to ko1=da_lanh_trung*.75!1.1+bang_vo+dat_phich*.7+no_vua!.5 ko1=da_bao!.8@90 moc=bang_gai`,
matna: `
matna_cuoimim: card2=hoc_cuoi*1.15!.8 card4=hoc_cuoi*1.22!.8 hit1=dat_vo*1.2+go_nhe!.5 hit2=hoc_cuoi*1.1!.7
matna_cuoimim_2: card2=hoc_cuoi*1.15!.8 card4=hoc_cuoi*1.22!.8 hit1=dat_vo*1.2+go_nhe!.5 hit2=hoc_cuoi*1.1!.7
matna_latmat: vat=go_nhe hit1=mo_tre+dat_vo!.4 0=xoay_tit*1.1!.6@850 ko1=trong_cheo+chieng_nho!.5+vai_phat!.6
matna_latmat_1: vat=go_nhe hit1=mo_tre+dat_vo!.4 0=xoay_tit*1.1!.6@850 ko1=trong_cheo+chieng_nho!.5+vai_phat!.6
matna_muadem: hit1=trong_cheo hit2=trong_cheo*1.06!.8 hit3=trong_con hit4=trong_cheo*1.06!.8 suoi1=luon!.5 0=trong_cheo!.7@800 0=trong_con!.8@980 0=trong_cheo*1.06!.7@1160 0=trong_con!.8@1340 hit5=trong_con+phach!.6 hit6=trong_cai*1.1!.8+chuong_lua
matna_cuoi: 0=phach hit1=trong_cheo hit2=trong_con moc:khungman5=go_ket*.8 vat:canhman5=vai_phat*.8 hit3=trong_cheo hit4=trong_con*1.05 hit5=trong_cheo*1.06 hit6=trong_con hit7=trong_cheo hit8=trong_con*1.05 hit9=trong_con 0=trong_don@1000 ko1=go_nang+dat_phich+trong_cai ko2=go_nang*.94+dat_phich*.9+trong_cai*.96 ko2=chieng_lon!.6@40 hit10=hoc_cuoi!.6
matna_cuoimim_1: 0=hoc_cuoi*.75 vat:quatnan5=vut_nhe!.5 card2=gio_quat!.8 card3=gio_quat*1.06!.8 card4=gio_quat*.95!.8 hit1=la_quat*1.1!.7+hoc_cuoi*.8!.6 vat:xu1=xu_mot vat:xu3=xu_mot*1.08 vat:lixi5=giay_lat!.7 vat:xu5=xu_mot*1.14
matna_muadem_1: hit1=trong_con hit2=trong_cheo vat1=chuong_lua 0=trong_con@600 0=trong_cheo@760 0=trong_con*1.05@920 0=trong_cheo@1080 ko1=trong_cai+go_vua!.6+chuong_lua ko2=trong_cai*.96+go_vua!.6+chuong_lua*1.1 ko2=phao_giay!.6@80
matna_hoadia: hit1=dat_vo*.8+hoc_cuoi*.75!.7 hit2=dat_vo*.85 hit3=dat_vo*.78+hoc_cuoi*.72!.7 moc=tre_moc vat:denlong1=giay_lat vat:daulan=chuong_lua hit4=trong_cai hit5=trong_con hit6=trong_cai*1.03 hit6=phao_giay@60 card2=trong_cheo card3=trong_con!.9 card4=trong_cheo*1.06 card5=trong_con!.9 card6=trong_cheo+chuong_lua!.7 hit4=tranh_len!.5
matna_doivai: gio=vai_phat*.8+luon*1.2!.7 vat=mo_tre ^ko1=vut_nang ko1=go_nang*1.05+dat_vo!.8+trong_con!.7 0=xoay_tit!.6@450
matna_haman: lao=vut!.7 gio=vai_phat*.75 hit1=vai_trum hit2=trong_cheo!.6 ko1=vai_xe+can*.85!.7+trong_cai!.7
matna_tuongco: 0=mo_tre!.7 hit1=dat_phich*.8+trong_cai*.96!.7 hit2=dat_phich*.75+trong_cai*.93!.8 ko1=da_nang!.8+trong_cai*.88 card2=vut!.7 ko2=quat_to+chieng_lon!.7 ko2=dat_rung!.6@100+da_vo!.5`,
};
