// ===== Nhạc nền =====
/* Giai điệu tự viết, ghi bằng bậc của thang năm âm: 1 tới 5, ' lên một quãng tám, , xuống một quãng tám, - là lặng, :n dài mấy phần (bỏ trống là 1).
   Dấu sau độ dài: ~ rung và nhấn, ^ nhấn mạnh, / luyến từ dưới lên. Vạch | chỉ để đếm ô nhịp, mỗi ô 8 phần (nhịp 6/8 thì 6 phần).
   goc: nốt bậc 1 (MIDI), dieu: thang âm, nhip: số phách một phút, o: số bước một ô (16 hoặc 12)
   giai: { tên: [giai điệu, bậc trầm của từng ô] }
   doan: từng đoạn, chạy lần lượt rồi quay lại. g giai điệu, hat [[nhạc cụ, dời nửa cung, to nhỏ]], dem [[kiểu đệm, nhạc cụ, dời, to nhỏ]], go bộ gõ, a: vuốt dây cuối đoạn, don: dồn trống cuối đoạn
   lop: { tên lớp: { dem, go } } chỉ kêu khi lớp đó đang bật (cang: trận căng) ; nen: [tiếng nơi chốn, to nhỏ] */
const THANG = { bac: [0, 2, 5, 7, 9], nam: [0, 3, 5, 7, 10], huynh: [0, 2, 4, 7, 9], oan: [0, 4, 5, 7, 9], thuong: [0, 2, 5, 7, 10] };
const BAI = {
  // nhà: màn đảo và mọi mục ngoài trận
  nha: { to: 0.9, nhip: 94, goc: 60, dieu: 'bac', o: 16, nen: ['song', .05], giai: {
    a: ["5:2 1' 5 4:2 3 4 | 5:3 4 3:2 2:2 | 3:2 4 5 1':2 2' 1' | 5:4~ -:2 4 5 | 1':2 5 4 5:2 3:2 | 4 3 2:2 1:2 2 3 | 4:2 5 4 3 2 1 2 | 1:6~ -:2", '1 3 3 2 3 4 1 1'],
    b: ["2':3 1' 5:2 1':2 | 2':2 3' 2' 1':4~ | 1' 5 4:2 5 4 3:2 | 4:4~ -:4 | 3 4 5:2 1':3 5 | 4:2 5 3 2:4~ | 1 2 3 5 4:2 2:2 | 1:6~ -:2", '3 3 1 4 3 2 4 1'] },
    doan: [{ g: 'a', hat: [['tranh', 0, 1]], dem: [['thua', 'tranh', -12, .45], ['mot', 'tram', -24, .8]], go: { lac: ['..o...o...o...o.', .35] }, a: 1 },
      { g: 'a', hat: [['sao', 12, 1]], dem: [['cuon', 'tranh', 0, .42], ['tram', 'tram', -24, .9], ['nen', 'nen', -12, .8]], go: { mo: ['x.......o...x...', .4], lac: ['..o...o...o...o.', .4], t_com: ['x.....o...o.....', .35] } },
      { g: 'b', hat: [['sao', 12, 1], ['nguyet', 0, .5]], dem: [['cuon', 'tranh', 0, .4], ['tram', 'tram', -24, .9], ['nen', 'nen', -12, .8]], go: { mo: ['x.......o...x...', .4], lac: ['..o...o...o...o.', .4], t_com: ['x.....o...x...o.', .4] }, a: 1 },
      { g: 'b', hat: [['trung', 0, .8]], dem: [['nhip', 'nguyet', 0, .4], ['tram', 'tram', -24, .85]], go: { phach: ['....o.......o...', .3], lac: ['..o...o...o...o.', .4] } },
      { g: 'a', hat: [['bau', 0, 1]], dem: [['cuon', 'tranh', 0, .38], ['mot', 'tram', -24, .85], ['nen', 'nen', -12, .9]], go: { lac: ['..o...o...o...o.', .3] }, a: 1 }] },
  // Bãi Sương ban ngày
  suong: { to: 0.78, nhip: 114, goc: 62, dieu: 'bac', o: 16, nen: ['song', .09], giai: {
    a: ["1' 1' 5 4 5:2 1':2 | 2':2 1' 5 4:4~ | 4 5 1' 5 4 3 2:2 | 3:2 4 3 1:4 | 1 2 3 4 5:2 4 5 | 1':2 2' 1' 5:2 4:2 | 3 4 5 4 3 2 1 2 | 1:4 -:2 4 5", '1 4 1 3 1 1 3 1'],
    b: ["3':2 2' 3' 2' 1' 5:2 | 1':2 2' 1' 5:4~ | 5 1' 5 4 3:2 4:2 | 5:3 4 5:4~ | 3':2 2' 1' 2':2 1':2 | 5 1' 4 5 3:4 | 2 3 4 5 4 3 2:2 | 1:6 -:2", '3 3 1 2 3 3 2 1'] },
    doan: [{ g: 'a', hat: [['sao', 12, 1]], dem: [['cuon', 'tranh', 0, .5], ['dap', 'tram', -24, .9]], go: { t_com: ['X..x..x.x..x..x.', .8], phach: ['..o...o...o...o.', .4], senh: ['....o.......o...', .3] }, don: 1 },
      { g: 'a', hat: [['tranh', 12, .9], ['sao', 12, .6]], dem: [['nhip', 'nguyet', 0, .5], ['dap', 'tram', -24, .95], ['nen', 'nen', -12, .7]], go: { t_com: ['X..x..x.x..x..x.', .85], t_de: ['....x.......x..o', .5], phach: ['..o...o...o...o.', .4], senh: ['....o.......o...', .35] }, don: 1 },
      { g: 'b', hat: [['sao', 12, 1], ['nguyet', 0, .55]], dem: [['cuon', 'tranh', 0, .45], ['dap', 'tram', -24, .95], ['nen', 'nen', -12, .8]], go: { t_com: ['X..x..x.X.x...x.', .85], t_de: ['....x.......x..o', .55], lac: ['x.x.x.x.x.x.x.x.', .35] }, a: 1 },
      { g: 'b', hat: [['trung', 12, .8]], dem: [['cuon', 'nguyet', 0, .45], ['tram', 'tram', -24, .95]], go: { t_com: ['X.....x.x.....x.', .7], mo: ['..x.x...x.x...x.', .4] }, don: 1 }],
    lop: { cang: { dem: [['chay', 'nguyet', -12, .4]], go: { t_cai: ['X...x...X...x...', .7], senh: ['x.x.x.x.x.x.x.x.', .3] } } } },
  // Bãi Sương ban đêm
  suong_d: { to: 0.98, nhip: 72, goc: 57, dieu: 'nam', o: 16, nen: ['de', .05], giai: {
    a: ["1:3~ 2 3:4~ | 4:3 3 2:4~ | 3:2 4:2 5:3~ 4 | 4:6~ -:2 | 5:3 4 3:2 4:2 | 3:2 2:2 1:4~ | 5,:2 1:2 2:3 1 | 1:6~ -:2", '3 2 5 1 5 1 2 1'],
    b: ["1':4~ 5:2 4:2 | 5:4~ -:2 3:2 | 4:3 3 2:2 3:2 | 1:6~ -:2 | 2:2 3:2 4:3~ 3 | 4:2 5:2 4:4~ | 3:2 2 1 5,:2 2:2 | 1:6~ -:2", '2 5 1 1 5 2 5 1'] },
    doan: [{ g: 'a', hat: [['bau', 0, 1]], dem: [['thua', 'tranh', 0, .4], ['mot', 'tram', -12, .8], ['nen', 'nen', -12, .9]], go: { t_cai: ['o..o............', .4], mo: ['........o.......', .3] } },
      { g: 'b', hat: [['sao', 12, .8]], dem: [['thua', 'tranh', 0, .45], ['mot', 'tram', -12, .85], ['nen', 'nen', -12, .9]], go: { t_cai: ['x..o............', .45], mo: ['........o.....o.', .35], senh: ['............o...', .2] }, a: 1 },
      { g: 'a', hat: [['bau', 0, 1], ['sao', 12, .35]], dem: [['cuon', 'tranh', 0, .36], ['mot', 'tram', -12, .85], ['nen', 'nen', -12, .9]], go: { t_cai: ['x..o....o.......', .5], phach: ['....o.......o...', .3] } }],
    lop: { cang: { dem: [['dap', 'tram', -12, .5]], go: { t_com: ['x..x..x.x..x..x.', .6] } } } },
  // Vịnh Nồm ban ngày: nhịp chèo thuyền
  nom: { to: 0.74, nhip: 138, goc: 58, dieu: 'huynh', o: 12, nen: ['song', .1], giai: {
    a: ["3:2 2 1:2 2 | 3:2 4 5:3~ | 4:2 5 4:2 3 | 2:6~ | 3:2 4 5:2 1' | 5:2 4 3:3 | 2:2 3 2:2 5, | 1:5 -", '5 1 1 4 1 1 4 1'],
    b: ["1':2 1' 5:2 4 | 5:2 1' 2':3~ | 1':2 5 4:2 3 | 4:6~ | 3 4 5 4:2 3 | 2:2 3 1:3 | 5,:2 1 2:2 3 | 1:5 -", '1 2 1 4 1 4 5 1'] },
    doan: [{ g: 'a', hat: [['trung', 12, 1]], dem: [['cuon', 'nguyet', 0, .45], ['tram', 'tram', -24, .95]], go: { t_com: ['X.....x...x.', .75], mo: ['..o.o...o.o.', .4] } },
      { g: 'a', hat: [['sao', 12, 1]], dem: [['cuon', 'tranh', 0, .5], ['tram', 'tram', -24, .95], ['nen', 'nen', -12, .7]], go: { t_com: ['X.....x...x.', .8], lac: ['..o.o...o.o.', .5], t_de: ['......x.....', .4] }, a: 1 },
      { g: 'b', hat: [['sao', 12, 1], ['trung', 12, .5]], dem: [['cuon', 'tranh', 0, .45], ['dap', 'tram', -24, .95], ['nen', 'nen', -12, .8]], go: { t_com: ['X...x.X...x.', .85], phach: ['..o.o...o.o.', .4], t_de: ['......x...o.', .5] }, don: 1 },
      { g: 'b', hat: [['nguyet', 0, 1]], dem: [['nhip', 'trung', 0, .4], ['tram', 'tram', -24, .95]], go: { t_com: ['X.....x...x.', .8], mo: ['x...x.x...x.', .4], senh: ['......o.....', .35] }, don: 1 }],
    lop: { cang: { dem: [['dap', 'nguyet', -12, .45]], go: { t_cai: ['X.....X.....', .75], senh: ['x.x.x.x.x.x.', .3] } } } },
  nom_d: { to: 1.1, nhip: 76, goc: 55, dieu: 'oan', o: 12, nen: ['ech', .035], giai: {
    a: ["3:3~ 2:3 | 1:3 5,:3 | 1:2 2 3:3~ | 2:6~ | 4:3~ 5:2 4 | 3:3 2:3 | 5,:2 1 2:2 3 | 1:6~", '1 3 1 1 1 5 5 1'],
    b: ["5:3~ 4:3 | 3:2 4 5:3 | 1':3~ 5:2 4 | 4:6~ | 3:2 2 1:3 | 2:3 3:3~ | 5,:2 1 2:2 1 | 1:6~", '1 3 1 1 5 1 5 1'] },
    doan: [{ g: 'a', hat: [['bau', 0, 1]], dem: [['thua', 'tranh', 0, .42], ['mot', 'tram', -12, .85], ['nen', 'nen', -12, .9]], go: { mo: ['......o.....', .3], t_cai: ['o...........', .4] } },
      { g: 'b', hat: [['tranh', 12, .8]], dem: [['cuon', 'nguyet', 0, .35], ['mot', 'tram', -12, .85], ['nen', 'nen', -12, .9]], go: { t_cai: ['x.........o.', .4], lac: ['......o.....', .3] }, a: 1 },
      { g: 'a', hat: [['sao', 12, .85]], dem: [['cuon', 'tranh', 0, .38], ['mot', 'tram', -12, .85], ['nen', 'nen', -12, .9]], go: { t_cai: ['x.....o.....', .45], mo: ['......o...o.', .35] } }],
    lop: { cang: { dem: [['tram', 'tram', -12, .5]], go: { t_com: ['x.....x...x.', .6] } } } },
  // Đỉnh Sấm Khan ban ngày: trống dồn
  sam: { to: 0.69, nhip: 132, goc: 57, dieu: 'nam', o: 16, nen: ['gio', .07], giai: {
    a: ["1 1 2 3 4:2 3 4 | 5:2 4 3 4:4^ | 4 5 1' 5 4 3 2 3 | 4:2 3 2 1:4 | 1':2 5 1' 5 4 3:2 | 4 3 4 5 4:4~ | 3 4 3 2 3 2 1 5, | 1:4 -:2 3 4", '1 2 2 1 3 2 5 1'],
    b: ["1':3 2' 1':2 5:2 | 4:2 5 1' 5:4~ | 4:3 5 4:2 3:2 | 2 3 4 3 2:4 | 1' 1' 5 4 5 4 3:2 | 4 4 3 2 3:4 | 1 2 3 4 5 4 5 1' | 1':6^ -:2", '2 2 5 2 3 5 2 1'] },
    doan: [{ g: 'a', hat: [['nguyet', 12, 1]], dem: [['dap', 'tram', -24, 1], ['chay', 'nguyet', 0, .35]], go: { t_cai: ['X.....x.X.......', .9], tang: ['x...x...x...x...', .35], t_de: ['..o.o.xo..o.o.xo', .5] }, don: 1 },
      { g: 'a', hat: [['sao', 12, 1], ['nguyet', 0, .6]], dem: [['chay', 'tranh', 0, .4], ['dap', 'tram', -24, 1]], go: { t_cai: ['X.....x.X...x...', .95], t_de: ['..x.x.xx..x.x.xx', .5], tang: ['x...x...x...x...', .3], senh: ['..o...o...o...o.', .3] }, don: 1 },
      { g: 'b', hat: [['tranh', 12, 1], ['nguyet', 0, .6]], dem: [['dap', 'tram', -24, 1], ['nen', 'nen', -12, .9]], go: { t_cai: ['X...x...X...x.x.', .95], t_de: ['..x...x...x...xx', .5], chum: ['x...............', .35] }, a: 1 },
      { g: 'b', hat: [['sao', 12, 1], ['tranh', 0, .6]], dem: [['chay', 'nguyet', 0, .45], ['dap', 'tram', -24, 1], ['nen', 'nen', -12, .9]], go: { t_cai: ['X..x..x.X..x..x.', .95], t_de: ['x.x.x.xxx.x.x.xx', .5], senh: ['..o...o...o...o.', .35] }, don: 1 }],
    lop: { cang: { dem: [['chay', 'tram', -24, .5]], go: { chum: ['o...o...o...o...', .25], t_com: ['x.xxx.xxx.xxx.xx', .5] } } } },
  sam_d: { to: 1.07, nhip: 92, goc: 52, dieu: 'nam', o: 16, nen: ['gio', .1], giai: {
    a: ["1:2 -:2 1 2 1:2 | 5,:4~ -:4 | 1:2 -:2 3 4 3:2 | 2:4~ -:4 | 4:2 - 4 5:2 4:2 | 3:2 4 3 2:4~ | 1 2 3:2 2:2 5,:2 | 1:4~ -:4", '1 5 3 2 2 5 2 1'],
    b: ["1':3~ 5 4:4 | 5:3~ 4 3:4 | 4:2 3 2 3:2 1:2 | 2:6~ -:2 | 1:2 2 3 4:2 5:2 | 4 3 2:2 3:4~ | 2:2 1:2 5,:2 2:2 | 1:6~ -:2", '1 5 1 2 2 5 2 1'] },
    doan: [{ g: 'a', hat: [['bau', 0, 1]], dem: [['mot', 'tram', -12, 1], ['nen', 'nen', 0, .9]], go: { t_cai: ['X..x....o..o....', .8], tang: ['........o...o...', .3] } },
      { g: 'b', hat: [['sao', 12, .85]], dem: [['thua', 'nguyet', 0, .5], ['dap', 'tram', -12, .7], ['nen', 'nen', 0, .9]], go: { t_cai: ['X..x....x..x....', .85], tang: ['....o.......o...', .3], cong: ['x...............', .2, 2] }, a: 1 },
      { g: 'a', hat: [['nguyet', 12, .8], ['bau', 0, .7]], dem: [['chay', 'tranh', 0, .3], ['dap', 'tram', -12, .8], ['nen', 'nen', 0, .9]], go: { t_cai: ['X..x..x.X..x....', .9], t_de: ['......o.......oo', .4] }, don: 1 }],
    lop: { cang: { dem: [['chay', 'tram', -12, .45]], go: { t_com: ['x..xx..xx..xx..x', .6], chum: ['........o.......', .25] } } } },
  // trùm
  trum: { to: 0.66, nhip: 142, goc: 50, dieu: 'nam', o: 16, giai: {
    a: ["1:3 2 1:2 5,:2 | 1:3 3 2:4~ | 1:2 2 3 4:3 3 | 2:2 1:2 5,:4 | 4:3 5 4:2 3:2 | 4:2 5 4 3:4~ | 2 3 2 1 5,:2 2:2 | 1:6^ -:2", '1 2 1 2 5 5 2 1'],
    b: ["1':2 5 1' 5:2 4:2 | 5:2 4 5 4:4~ | 4 4 3 4 5:2 4:2 | 3:2 2:2 1:4 | 1':2 5 1' 2':2 1':2 | 5 4 5 1' 5:4~ | 4 3 2 3 2 1 5, 2 | 1:6^ -:2", '2 2 5 1 2 5 2 1'] },
    doan: [{ g: 'a', hat: [['nguyet', 12, .9], ['bau', 12, .5]], dem: [['chay', 'tram', -12, .9], ['nen', 'nen', 0, .9]], go: { t_cai: ['X..x..X...x.X...', 1], t_de: ['x.oox.oox.oox.oo', .4], cong: ['x...............', .3, 4] }, don: 1 },
      { g: 'a', hat: [['ken', 12, 1], ['nguyet', 0, .6]], dem: [['chay', 'tram', -12, 1], ['chay', 'tranh', 12, .32], ['nen', 'nen', 0, .9]], go: { t_cai: ['X..x..X..x..X.x.', 1], t_de: ['x.xxx.xxx.xxx.xx', .45], chum: ['x...........o...', .3], cong: ['x...............', .28, 4] }, don: 1 },
      { g: 'b', hat: [['ken', 12, 1], ['tranh', 12, .7]], dem: [['dap', 'tram', -12, 1], ['chay', 'nguyet', 0, .4], ['nen', 'nen', 0, 1]], go: { t_cai: ['X.x.X.x.X.x.X.xx', 1], t_com: ['x..x..x.x..x..x.', .5], chum: ['x...o...x...o...', .28] }, a: 1 },
      { g: 'b', hat: [['tranh', 24, .9], ['sao', 12, .7]], dem: [['chay', 'tram', -12, .95], ['nen', 'nen', 0, 1]], go: { t_cai: ['X.....X.....X...', .95], tang: ['x.x.x.x.x.x.x.x.', .35], t_de: ['....x.......x.xx', .5] }, don: 1 }],
    lop: { cang: { dem: [['chay', 'nguyet', 12, .3]], go: { t_com: ['X.xxX.xxX.xxX.xx', .55], senh: ['x.x.x.x.x.x.x.x.', .3] } } } },
  // thú câu đố: lạ lùng, nghịch
  cau: { to: 0.91, nhip: 106, goc: 60, dieu: 'huynh', o: 16, lac: .14, giai: {
    a: ["1 - 3 - 5 4 3 - | 2 - 4 - 3:2/ -:2 | 1 - 3 - 5 4 5 1' | 4:3~ 3 2:2 -:2 | 3 3 - 3 5 - 4 - | 2 2 - 2 4 - 3 - | 1 2 3 5 4 2 3 2 | 1:2 -:2 1' -:3", '1 4 1 4 1 4 1 1'],
    b: ["5:3/ 4 3:2 -:2 | 4:3/ 3 2:2 -:2 | 1 2 3 4 5 - 1' - | 5:4~ -:4 | 5 - 5 4 3 - 3 2 | 1 - 2 - 4:2/ 3:2 | 5, - 1 - 2 3 2 - | 1:2 -:6", '5 4 1 2 5 1 5 1'] },
    doan: [{ g: 'a', hat: [['trung', 0, 1]], dem: [['nhip', 'nguyet', 0, .45], ['tram', 'tram', -24, .95]], go: { mo: ['x...x.x...x.x...', .5], tang: ['....x.......x...', .4] } },
      { g: 'b', hat: [['bau', 0, 1]], dem: [['nhip', 'trung', 12, .4], ['tram', 'tram', -24, .95]], go: { mo: ['x...x.x...x.x...', .5], phach: ['x.x...x.x.x...x.', .35], t_com: ['x.........x.....', .6] } },
      { g: 'a', hat: [['nguyet', 12, .9], ['trung', 12, .5]], dem: [['nhip', 'tranh', 0, .45], ['dap', 'tram', -24, .9]], go: { mo: ['x.x.x.x.x.x.x.xx', .4], tang: ['....x.......x...', .45], t_com: ['x..x......x..x..', .7] }, a: 1 },
      { g: 'b', hat: [['sao', 12, .9], ['bau', 0, .5]], dem: [['cuon', 'trung', 0, .4], ['tram', 'tram', -24, .95]], go: { t_com: ['X..x..x...x.x...', .7], phach: ['....x.......x...', .4], senh: ['..o...o...o...o.', .3] }, don: 1 }],
    lop: { cang: { dem: [['chay', 'nguyet', 0, .35]], go: { t_de: ['x.xxx.xxx.xxx.xx', .4], t_cai: ['X.......X.......', .7] } } } },
  // Cây Đa: vắng, cao, có cồng
  da: { to: 0.9, nhip: 86, goc: 55, dieu: 'thuong', o: 16, nen: ['gio', .06], giai: {
    a: ["1:4~ 4:4 | 3:3 4 3:4~ | 5:3 4 3:2 4:2 | 2:6~ -:2 | 1:2 2:2 3:2 5:2 | 4:6~ 3:2 | 2:3 3 2:2 5,:2 | 1:6~ -:2", '1 3 5 4 3 1 5 1'],
    b: ["1':4~ 5:2 4:2 | 5:3 4 3:4 | 4:2 5:2 1':2 2':2 | 1':6~ -:2 | 2':3 1' 5:2 4:2 | 3:2 4:2 2:4~ | 1:2 3:2 2:2 5,:2 | 1:6~ -:2", '4 5 4 3 4 5 3 1'] },
    doan: [{ g: 'a', hat: [['tranh', 12, .9]], dem: [['mot', 'tram', -12, .9], ['nen', 'nen', -12, 1]], go: { cong: ['x...............', .3, 2], t_cai: ['o..........o....', .45] } },
      { g: 'a', hat: [['sao', 12, .9]], dem: [['thua', 'tranh', 0, .45], ['tram', 'tram', -12, .8], ['nen', 'nen', -12, 1]], go: { cong: ['x...............', .3, 2], t_cai: ['x..o......x.....', .55], mo: ['....o.......o...', .3] }, a: 1 },
      { g: 'b', hat: [['bau', 0, 1], ['sao', 12, .5]], dem: [['cuon', 'tranh', 0, .4], ['tram', 'tram', -12, .85], ['nen', 'nen', -12, 1]], go: { cong: ['x...............', .28, 4], t_cai: ['x..x....x..x....', .6], phach: ['....o.......o...', .35] } },
      { g: 'b', hat: [['trung', 12, .8], ['tranh', 0, .5]], dem: [['nhip', 'nguyet', 0, .35], ['tram', 'tram', -12, .85], ['nen', 'nen', -12, .9]], go: { t_com: ['x.....x...x.....', .6], t_cai: ['x...............', .6], senh: ['............o...', .3] }, don: 1 }],
    lop: { cang: { dem: [['dap', 'tram', -12, .6]], go: { t_com: ['X..x..x.X..x..x.', .7], t_de: ['....x.......x.xx', .45] } } } },
  // Trốn Tìm: rón rén. Lúc đếm thì chỉ có mõ và trầm, lớp tim bật lúc đi tìm
  tron: { to: 0.97, nhip: 118, goc: 62, dieu: 'huynh', o: 16, lac: .1, giai: {
    a: ["1 3 4 3 5 4 3:2 | 1 3 4 3 2:2 -:2 | 2 4 5 4 1' 5 4:2 | 5 4 3 2 1:2 -:2 | 1' 1' 5 4 5:2 3:2 | 4 4 3 2 3:2 1:2 | 2 3 4 5 4 3 2 3 | 1:2 1':2 -:4", '1 4 4 1 5 1 4 1'],
    b: ["5 - 5 - 4 5 1':2 | 4 - 4 - 3 4 5:2 | 3 - 3 4 5 4 3 2 | 3:2 2:2 1:4 | 1 2 3:2 2 3 4:2 | 3 4 5:2 4 5 1':2 | 2' 1' 5 4 3 4 2 3 | 1:2 -:6", '1 1 5 4 4 1 4 1'] },
    doan: [{ g: 'a', gl: 'tim', hat: [['trung', 0, .9]], dem: [['tram', 'tram', -24, .9]], go: { mo: ['x...x...x...x.o.', .5], lac: ['..o...o...o...o.', .35] } },
      { g: 'b', gl: 'tim', hat: [['nguyet', 0, .9]], dem: [['tram', 'tram', -24, .9]], go: { mo: ['x...x...x...x.o.', .5], tang: ['......o.......o.', .3] } },
      { g: 'a', gl: 'tim', hat: [['tranh', 12, .7], ['trung', 0, .5]], dem: [['tram', 'tram', -24, .9]], go: { mo: ['x...x...x...x.o.', .5], phach: ['..o...o...o...o.', .3] } }],
    lop: { tim: { dem: [['nhip', 'tranh', 0, .4]], go: { t_com: ['x.....o...o.....', .45] } } } },
  // chạy đua về gốc
  dua: { to: 0.6, nhip: 164, goc: 62, dieu: 'huynh', o: 16, giai: {
    a: ["1' 1' 5 4 5 4 3 4 | 5 5 4 3 4 3 2:2 | 2 3 4 5 4 5 1' 5 | 1' 5 4 3 2:2 1:2", '1 2 4 1'] },
    doan: [{ g: 'a', hat: [['nguyet', 12, .9], ['trung', 12, .6]], dem: [['dap', 'tram', -24, 1], ['chay', 'tranh', 0, .35]], go: { t_com: ['X.xxX.xxX.xxX.xx', .8], phach: ['..x...x...x...x.', .45], senh: ['x.x.x.x.x.x.x.x.', .3] } }, { g: 'a', hat: [['sao', 12, 1], ['nguyet', 0, .6]], dem: [['dap', 'tram', -24, 1], ['chay', 'tranh', 0, .35]], go: { t_com: ['X.xxX.xxX.xxX.xx', .85], t_de: ['....x.......x...', .6], senh: ['x.x.x.x.x.x.x.x.', .3] } }] },
  // thắng, thua: một câu rồi thôi
  thang: { to: 0.92, nhip: 128, goc: 62, dieu: 'bac', o: 16, mot: 1, giai: { a: ["3 4 5 1':2 5 1' 2' | 1':6^ -:2", '3 1'] }, doan: [{ g: 'a', hat: [['tranh', 12, 1], ['sao', 12, .9], ['nguyet', 0, .7]], dem: [['cuon', 'tranh', 0, .5], ['dap', 'tram', -24, 1], ['nen', 'nen', -12, .9]], go: { t_cai: ['x.x.x.xxX...x...', .9, 1], t_de: ['xxxxxxxxx.......', .5], cong: ['........x.......', .35], chum: ['........x.......', .4], senh: ['x.x.x.x.x.x.x...', .4] } }] },
  thua: { to: 1.36, nhip: 76, goc: 57, dieu: 'nam', o: 16, mot: 1, giai: { a: ["4:2 3:2 2:2 1:2 | 5,:6~ -:2", '1 5'] }, doan: [{ g: 'a', hat: [['bau', 0, 1]], dem: [['thua', 'tranh', 0, .4], ['mot', 'tram', -12, .9], ['nen', 'nen', -12, .8]], go: { t_cai: ['o..o....o.......', .5], mo: ['............o...', .3] } }] },
};
// kiểu đệm: [bước, cách bậc gốc mấy bậc ('n' là quãng năm), dài mấy bước, to nhỏ]
const KIEU_DEM = {
  16: { cuon: [[0, 0, 2, 1], [2, 3, 2, .7], [4, 5, 2, .85], [6, 8, 2, .7], [8, 5, 2, .9], [10, 3, 2, .7], [12, 5, 2, .8], [14, 3, 2, .65]], thua: [[0, 0, 6, 1], [6, 3, 2, .7], [8, 5, 6, .85]], nhip: [[4, 3, 2, .9], [4, 5, 2, .8], [12, 3, 2, .9], [12, 5, 2, .8], [14, 5, 1, .5]], chay: [[0, 0, 1, 1], [2, 0, 1, .7], [3, 0, 1, .55], [4, 5, 1, .85], [6, 0, 1, .65], [8, 3, 1, .9], [10, 0, 1, .65], [11, 0, 1, .55], [12, 5, 1, .85], [14, 3, 1, .7]], tram: [[0, 0, 7, 1], [8, 'n', 5, .8], [14, 'n', 2, .6]], dap: [[0, 0, 3, 1], [4, 0, 2, .7], [6, 0, 2, .75], [8, 'n', 3, .9], [12, 0, 2, .7], [14, 'n', 2, .7]], mot: [[0, 0, 13, 1]], nen: [[0, 0, 16, 1], [0, 'n', 16, .8]] },
  12: { cuon: [[0, 0, 2, 1], [2, 3, 2, .7], [4, 5, 2, .8], [6, 8, 2, .9], [8, 5, 2, .7], [10, 3, 2, .65]], thua: [[0, 0, 4, 1], [4, 3, 2, .7], [6, 5, 5, .85]], nhip: [[4, 3, 2, .8], [4, 5, 2, .7], [10, 3, 2, .8], [10, 5, 2, .7]], chay: [[0, 0, 1, 1], [2, 0, 1, .6], [4, 5, 1, .8], [6, 3, 1, .9], [8, 0, 1, .6], [10, 5, 1, .8]], tram: [[0, 0, 5, 1], [6, 'n', 4, .8], [10, 0, 2, .6]], dap: [[0, 0, 3, 1], [4, 0, 2, .7], [6, 'n', 3, .9], [10, 0, 2, .7]], mot: [[0, 0, 10, 1]], nen: [[0, 0, 12, 1], [0, 'n', 12, .8]] },
};
// độ to và chỗ ngồi của từng nhạc cụ: [to, trái phải, gửi sang vang]
const CHO_NGOI = { tranh: [.72, -.28, .3], nguyet: [.68, .26, .18], tram: [.5, 0, .05], bau: [.3, .06, .4], sao: [.2, .18, .42], ken: [.24, -.12, .3], trung: [.42, -.2, .3], chuong: [.38, .22, .45], cong: [.42, .1, .5], nen: [.11, 0, .35], t_cai: [.46, 0, .18], t_de: [.34, .3, .2], t_com: [.42, -.16, .15], mo: [.34, .34, .25], phach: [.26, -.36, .2], tang: [.3, .22, .2], senh: [.17, -.4, .25], luclac: [.2, .38, .18], chum: [.2, .36, .25], lac: [.18, .4, .12], suot: [.2, 0, .4] };

// Bộ nhạc thu thật CC0 1.0 (14 bản đã nghe tuyển chọn, nguồn chi tiết tại am-thu/NGUON.md), tải lười từng bài từ nhac/*.mp3; khi đang tải hoặc ngoại tuyến thì tự dùng nhạc tổng hợp thay, không bao giờ im
const NHAC_THU = {
  nha: { f: 'nha.mp3', v: .34, amb: 'ngay' },
  lehoi: { f: 'lehoi.mp3', v: .33, amb: '' },
  suong: { f: 'suong.mp3', v: .32, amb: 'ngay' },
  suong_d: { f: 'suong_d.mp3', v: .34, amb: 'dem' },
  nom: { f: 'nom.mp3', v: .30, amb: '' },
  nom_d: { f: 'nom_d.mp3', v: .34, amb: 'vinh_d' },
  sam: { f: 'sam.mp3', v: .30, amb: '' },
  sam_d: { f: 'sam_d.mp3', v: .35, amb: 'dem' },
  trum: { f: 'trum.mp3', v: .29, amb: '' },
  cau: { f: 'cau.mp3', v: .33, amb: '' },
  da: { f: 'da.mp3', v: .34, amb: '' },
  tron: { f: 'tron.mp3', v: .32, amb: 'ngay' },
  dua: { f: 'dua.mp3', v: .31, amb: '' },
  thang: { f: 'thang.mp3', v: .34, mot: 1, dai: 14, amb: '' },
  thua: { f: 'thua.mp3', v: .35, mot: 1, dai: 10, amb: '' },
};
const AMB_THU = { chim: 'amb_chim.mp3', de: 'amb_de.mp3', ech1: 'amb_ech1.mp3', ech2: 'amb_ech2.mp3' };
const NhacThu = window.NhacThu = {
  goc: 'nhac/', kho: new Map(), dangTai: new Set(), taiLuc: new Map(), loi: new Set(), dang: null, cu: [], MAX_KHO: 10,
  tai(k) {
    const cfg = NHAC_THU[k];
    if (!cfg || this.kho.has(k) || this.dangTai.has(k) || this.loi.has(k)) return;
    if (typeof fetch !== 'function' || !Am.ac || !Am.ac.decodeAudioData) return;
    this.dangTai.add(k); this.taiLuc.set(k, Date.now());
    fetch(this.goc + cfg.f).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(ab => new Promise((ok, hong) => {
      const ac = Am.ac; if (!ac || ac.state === 'closed') return hong(new Error('closed'));
      const p = ac.decodeAudioData(ab, ok, hong); if (p && p.then) p.then(ok, hong);
    })).then(buf => {
      this.dangTai.delete(k); this.taiLuc.delete(k);
      if (!Am.ac || Am.ac.state === 'closed') return;
      this.kho.set(k, buf);
      if (this.kho.size > this.MAX_KHO) {
        for (const q of this.kho.keys()) {
          if (this.kho.size <= this.MAX_KHO) break;
          if (q !== k && (!this.dang || this.dang.ten !== q)) this.kho.delete(q);
        }
      }
      if (Nhac.may) try { Nhac.buoc(); } catch (_) {}
    }).catch(() => { this.dangTai.delete(k); this.taiLuc.delete(k); this.loi.add(k); if (Nhac.may) try { Nhac.buoc(); } catch (_) {} });
  },
  mo(k) {
    const c = Am.ac, cfg = NHAC_THU[k], buf = this.kho.get(k); if (!c || !cfg || !buf) return null;
    if (this.dang) this.bo(this.dang, cfg.mot ? .2 : .35);
    const t = Am.gio(), s = c.createBufferSource(), g = c.createGain(), vao = cfg.mot ? .06 : .35;
    s.buffer = buf; s.loop = !cfg.mot;
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(cfg.v, t + vao);
    s.connect(g); g.connect(Am.nhac); s.start(t);
    const D = this.dang = { ten: k, cfg, s, g, t0: t, cang: 0, het: 0 };
    if (cfg.mot) {
      const dai = Math.min(cfg.dai || 14, buf.duration);
      D.tHet = t + dai;
      if (buf.duration > dai + .3) {
        g.gain.setValueAtTime(cfg.v, t + Math.max(.2, dai - .75));
        g.gain.linearRampToValueAtTime(.0001, t + dai);
        try { s.stop(t + dai + .08); } catch (_) {}
      }
      s.onended = () => { D.het = 1; };
    }
    return D;
  },
  bo(D, ms = .8) {
    if (!D || !Am.ac) return;
    const t = Am.gio(), v = Math.max(.0001, D.g.gain.value);
    try { D.g.gain.cancelScheduledValues(t); D.g.gain.setValueAtTime(v, t); D.g.gain.linearRampToValueAtTime(.0001, t + ms); } catch (_) {}
    this.cu.push({ D, t: t + ms + .12 });
    if (this.dang === D) this.dang = null;
  },
  don() {
    if (!Am.ac) return;
    const t = Am.gio();
    this.cu = this.cu.filter(o => {
      if (t < o.t) return true;
      try { o.D.s.stop(); } catch (_) {}
      try { o.D.g.disconnect(); } catch (_) {}
      return false;
    });
  },
  xoa() {
    for (const o of [...this.cu, this.dang ? { D: this.dang } : null]) if (o) { try { o.D.s.stop(); } catch (_) {} try { o.D.g.disconnect(); } catch (_) {} }
    this.dang = null; this.cu = []; this.kho.clear(); this.dangTai.clear(); this.taiLuc.clear(); this.loi.clear();
  },
};
const AmbThu = window.AmbThu = {
  kho: new Map(), dangTai: new Set(), loi: new Set(), kieu: '', deNode: null, nextShot: 0,
  tai(k) {
    const f = AMB_THU[k];
    if (!f || this.kho.has(k) || this.dangTai.has(k) || this.loi.has(k)) return;
    if (typeof fetch !== 'function' || !Am.ac || !Am.ac.decodeAudioData) return;
    this.dangTai.add(k);
    fetch(NhacThu.goc + f).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(ab => new Promise((ok, hong) => {
      const ac = Am.ac; if (!ac || ac.state === 'closed') return hong(new Error('closed'));
      const p = ac.decodeAudioData(ab, ok, hong); if (p && p.then) p.then(ok, hong);
    })).then(buf => { this.dangTai.delete(k); if (Am.ac && Am.ac.state !== 'closed') this.kho.set(k, buf); }).catch(() => { this.dangTai.delete(k); this.loi.add(k); });
  },
  tatDe() {
    if (!this.deNode || !Am.ac) return;
    const d = this.deNode, t = Am.gio(); this.deNode = null;
    try { d.g.gain.cancelScheduledValues(t); d.g.gain.setValueAtTime(Math.max(.0001, d.g.gain.value), t); d.g.gain.linearRampToValueAtTime(.0001, t + .7); d.s.stop(t + .78); } catch (_) {}
  },
  capNhat(baseKey, bat) {
    const cfg = baseKey && NHAC_THU[baseKey], kieu = bat && cfg ? (cfg.amb || '') : '';
    if (!kieu) { this.kieu = ''; this.tatDe(); return; }
    if (kieu !== this.kieu) { this.kieu = kieu; this.nextShot = Am.gio() + 2.5 + Math.random() * 4; if (kieu === 'ngay') this.tatDe(); }
    const c = Am.ac, t = Am.gio(); if (!c || c.state !== 'running') return;
    if (kieu === 'ngay') {
      this.tai('chim');
      const b = this.kho.get('chim');
      if (b && t >= this.nextShot) {
        this.nextShot = t + 9 + Math.random() * 9;
        this.ban(b, .13, .94 + Math.random() * .12, (Math.random() - .5) * 1.2);
      }
    } else {
      this.tai('de');
      const bd = this.kho.get('de');
      if (bd && !this.deNode) {
        const s = c.createBufferSource(), g = c.createGain();
        s.buffer = bd; s.loop = true;
        g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.095, t + 1.2);
        let r = g;
        if (c.createBiquadFilter) { const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5400; g.connect(lp); r = lp; }
        s.connect(g); r.connect(Am.nhac); s.start(t);
        this.deNode = { s, g };
      }
      if (kieu === 'vinh_d' || baseKey === 'suong_d') {
        this.tai('ech1'); this.tai('ech2');
        if (t >= this.nextShot) {
          this.nextShot = t + 8 + Math.random() * 10;
          const b = this.kho.get(Math.random() < .55 ? 'ech1' : 'ech2');
          if (b) this.ban(b, .11, .92 + Math.random() * .16, (Math.random() - .5) * 1.3);
        }
      }
    }
  },
  ban(buf, v, rate, pan) {
    const c = Am.ac, t = Am.gio(); if (!c) return;
    const s = c.createBufferSource(), g = c.createGain();
    s.buffer = buf; s.playbackRate.value = rate; g.gain.value = v;
    s.connect(g); let r = g;
    if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); g.connect(p); r = p; }
    r.connect(Am.nhac); s.start(t);
    s.onended = () => { try { r.disconnect(); } catch (_) {} };
  },
  xoa() { this.tatDe(); this.kieu = ''; this.kho.clear(); this.dangTai.clear(); this.loi.clear(); },
};

const Nhac = {
  dang: null, cu: [], ten: '', muon: '', lop: new Set(), may: 0, TRUOC: .55, tom: new Map(),
  // ---- dịch bản nhạc ra nốt ---- mỗi đoạn: { dai: số bước, ds: [{ t, k, m, d, v, x, tren, lop }] } theo bước 1/16
  dich(ten) {
    if (this.tom.has(ten)) return this.tom.get(ten); const B = BAI[ten], T = THANG[B.dieu], O = B.o, cao = b => { const i = b - 1, q = Math.floor(i / 5); return B.goc + 12 * q + T[i - q * 5]; }, nam = b => { for (const d of [3, 2, 4]) if (cao(b + d) - cao(b) === 7) return b + d; return b + 5; };
    const doc = s => { let t = 0; const l = []; for (const k of s.split(/\s+/)) { if (k === '|') continue; const m = /^([1-5-])([',]*)(?::(\d+))?([~^/]*)$/.exec(k); if (!m) throw new Error('nốt lạ ' + k + ' ở ' + ten); const d = +(m[3] || 1) * 2; if (m[1] !== '-') l.push({ t, b: +m[1] + 5 * ((m[2].match(/'/g) || []).length - (m[2].match(/,/g) || []).length), d, x: m[4] }); t += d; } return { l, dai: t }; };
    const doan = B.doan.map(D => {
      const [s, r] = B.giai[D.g], { l, dai } = doc(s), goc = r.split(' ').map(Number), n = goc.length, ds = []; if (dai !== n * O) throw new Error('giai điệu ' + ten + '.' + D.g + ' dài ' + dai + ' mà cần ' + n * O);
      for (const [k, doi, v] of D.hat) for (const q of l) ds.push({ t: q.t, k, m: cao(q.b) + doi, tren: cao(q.b + 1) + doi, d: q.d, v: v * (q.x.includes('^') ? 1.15 : q.t % O === 0 ? 1 : q.t % 4 === 0 ? .92 : .82), x: q.x, lop: D.gl, chinh: 1 });
      const them = (D, lop) => {
        for (const [kieu, k, doi, v] of D.dem || []) for (let o = 0; o < n; o++) for (const [t, b, d, w] of KIEU_DEM[O][kieu]) { let m = cao(b === 'n' ? nam(goc[o]) : goc[o] + b) + doi; if (kieu === 'tram' || kieu === 'dap' || kieu === 'mot' || k === 'tram') { while (m > 52) m -= 12; while (m < 33) m += 12; } ds.push({ t: o * O + t, k, m, d, v: v * w, x: '', lop }); }
        for (const k in D.go || {}) { const [s, v, cach] = D.go[k]; for (let o = 0; o < n; o++) { if (cach > 1 && o % cach) continue; if (D.don && o === n - 1 && (k === 't_de' || k === 't_com')) continue; for (let i = 0; i < O; i++) { const c = s[i % s.length]; if (c !== '.') ds.push({ t: o * O + i, k, m: NHAC_CU[k].lam ? B.goc - 12 : 0, d: NHAC_CU[k].lam ? O * 2 : 1, v: v * (c === 'X' ? 1 : c === 'x' ? .78 : .5), x: '', lop }); } } }
      }; them(D); for (const p in B.lop || {}) them(B.lop[p], p);
      if (D.don) { const o = (n - 1) * O; for (let i = 0; i < O; i++) if (i < O / 2 ? i % 2 === 0 : 1) ds.push({ t: o + i, k: i % 4 === 0 && i < O / 2 ? 't_com' : 't_de', m: 0, d: 1, v: .3 + .45 * i / O, x: '' }); }
      if (D.a) { const o = n * O - 5, N = 10; for (let i = 0; i < N; i++) ds.push({ t: o + i * .5, k: 'tranh', m: cao(16 - i) , d: 3, v: .22 + .02 * i, x: 'a' }); } // tiếng á: vuốt dây từ cao xuống
      ds.sort((a, b) => a.t - b.t); return { dai: n * O, ds };
    });
    const mau = new Set(B.nen ? ['nc ' + B.nen[0]] : []); for (const e of doan[0].ds) if (!e.lop) mau.add(Am.mau(e.k, e.m)[0]); const dau = [...mau]; for (const D of doan) for (const e of D.ds) mau.add(Am.mau(e.k, e.m)[0]); const v = { doan, dau, mau: [...mau], // dau: đủ những mẫu này là bắt đầu chơi được, phần sau làm tiếp trong lúc chơi
      buoc: 60 / B.nhip / 4 }; this.tom.set(ten, v); return v;
  },
  // ---- chọn bài theo màn ----
  canCho(s = scr, capLop = true) {
    if (!s) return '';
    if (typeof S === 'undefined' || !S) return s.name === 'start' || s.name === 'title' ? 'nha' : '';
    const n = s.name; if (capLop) this.lop.clear();
    if (n === 'battle') { if (s.ket) return s.ket === 1 ? 'thang' : 'thua'; const a = s.at, st = a == null ? null : a.canh || a.do ? null : STAGES[a.dem != null ? a.dem : a]; if (capLop && s.b && s.b.units && s.dauM !== 0) { const p = [0, 1].map(side => { const l = s.b.units.filter(u => u.side === side); return l.reduce((q, u) => q + Math.max(0, u.hp), 0) / l.reduce((q, u) => q + u.max, 0); }); if (Math.min(p[0], p[1]) < .34 || s.b.luotSo >= HOT) this.lop.add('cang'); } if (a && a.canh) return a.canh % 5 ? 'da' : 'trum'; if (a && a.do) return 'cau'; if (st && st.boss) return 'trum'; return st ? AREAS[st.a].sc + (a.dem != null ? '_d' : '') : 'nha'; }
    if (n === 'tron') { if (s.pha === 'xong') return s.nhacX ? 'nha' : s.up.length ? 'thang' : 'thua'; if (capLop && (s.pha === 'tim' || s.pha === 'oa')) this.lop.add('tim'); return s.pha === 'dua' ? 'dua' : 'tron'; }
    if (n === 'result') return s.nhacX ? 'nha' : s.o.win ? 'thang' : 'thua'; if (n === 'evo') return s.done ? 'nha' : ''; if (n === 'da') return 'da'; if (n === 'map' && s.dem) return 'suong_d'; return n === 'boot' ? '' : 'nha';
  },
  canGoc() { return this.canCho(scr, true); },
  boNhac() { const b = typeof S !== 'undefined' && S && S.opt && S.opt.bn; return b === 'goc' ? 'goc' : b === 'dg' ? 'dg' : 'thu'; },
  can(t = this.canGoc()) { return t && this.boNhac() !== 'goc' && BAI[t + '_dg'] ? t + '_dg' : t; },
  thuKey(base, s = scr, mods = typeof modals !== 'undefined' ? modals : []) {
    if (!base) return '';
    const nyOn = typeof tetOn === 'function' && tetOn();
    return base === 'nha' && nyOn && ((s && s.name === 'title') || (mods && mods.some(m => m && m.nyModal))) && NHAC_THU.lehoi ? 'lehoi' : base;
  },
  // Tải trước bài của màn kế tiếp ngay lúc bắt đầu chuyển cảnh để sang màn là phát đúng bộ nhạc luôn
  sanSang(next) {
    if (!next || !Am.ac || !Am.mucNhac()) return;
    const base = this.canCho(next, false); if (!base) return;
    if (this.boNhac() === 'thu') {
      const k = this.thuKey(base, next, []);
      if (k && NHAC_THU[k]) NhacThu.tai(k);
    } else {
      const c = this.can(base);
      if (c && BAI[c]) { const thieu = this.dich(c).mau.filter(k => !Am.co(k)); if (thieu.length) Am.xep(thieu, 1); }
    }
  },
  // Đổi bộ nhạc (Hòa Tấu / Đông Ấm / Gió Đảo) hoặc bật/tắt Lễ hội: ngắt gọn bài cũ và chuyển ngay
  doiBo() {
    if (this.dang) { this.bo(this.dang, .18); this.ten = ''; }
    if (NhacThu.dang) NhacThu.bo(NhacThu.dang, .18);
    if (this.may) this.buoc();
  },
  // những mẫu bài đang phát và bài sắp phát cần tới
  giu() { const s = new Set(); for (const b of [this.dang && this.dang.ten, this.muon]) if (b) for (const k of this.dich(b).mau) s.add(k); return s; },
  // ---- bắt đầu, kết thúc một bài ----
  moBai(ten) {
    const c = Am.ac, B = BAI[ten], b = this.dich(ten), t = Am.gio(), ra = c.createGain(), raV = c.createGain(), vao = B.mot ? .02 : this.dang ? .9 : .5; for (const n of [ra, raV]) { n.gain.setValueAtTime(.0001, t); n.gain.linearRampToValueAtTime(B.to || 1, t + vao); } ra.connect(Am.nhac); raV.connect(Am.nhacV);
    const D = this.dang = { ten, B, b, ra, raV, ghe: {}, i: 0, n: 0, t0: t + (B.mot ? .06 : .16), het: 0 }; if (B.nen) { const [k, v] = B.nen, s = c.createBufferSource(), g = c.createGain(); s.buffer = Am.lay('nc ' + k); s.loop = true; g.gain.value = v; s.connect(g); g.connect(ra); s.start(t); D.nen = s; } return D;
  },
  bo(D, ms = .9) { const t = Am.gio(); for (const n of [D.ra, D.raV]) { const v = n.gain.value; n.gain.cancelScheduledValues(t); n.gain.setValueAtTime(Math.max(.0001, v), t); n.gain.linearRampToValueAtTime(.0001, t + ms); } this.cu.push({ D, t: t + ms + .1 }); if (this.dang === D) this.dang = null; },
  don() { const t = Am.gio(); this.cu = this.cu.filter(o => { if (t < o.t) return true; try { if (o.D.nen) o.D.nen.stop(); o.D.ra.disconnect(); o.D.raV.disconnect(); } catch (e) {} return false; }); },
  ghe(D, k) { let g = D.ghe[k]; if (g) return g; const c = Am.ac, [v, pan, vang] = CHO_NGOI[k]; g = D.ghe[k] = c.createGain(); g.gain.value = v; let r = g; if (c.createStereoPanner) { r = c.createStereoPanner(); r.pan.value = pan; g.connect(r); } r.connect(D.ra); const w = c.createGain(); w.gain.value = vang; r.connect(w); w.connect(D.raV); return g; },
  // ---- một nốt ----
  not(D, e, t) {
    const c = Am.ac, K = NHAC_CU[e.k], [k, r] = Am.mau(e.k, e.m), b = Am.kho.get(k); if (!b) return; const bs = D.b.buoc, R = Math.random, s = c.createBufferSource(), g = c.createGain(), v = e.v * (.92 + R() * .16), d = e.d * bs, het = t + d; s.buffer = b; if (K.lap) s.loop = true; let q = s.playbackRate, r1 = r * (K.lam ? 1 + (R() - .5) * .003 : 1 + (R() - .5) * .03); q.setValueAtTime(r1, t); s.start(t);
    if (K.lam && !K.lap) { if (e.x.includes('/')) { q.setValueAtTime(r1 * .891, t); q.exponentialRampToValueAtTime(r1, t + .11); } if (e.x.includes('~') && !K.hoi && e.k !== 'trung' && d > .5) { const n = 24, a = new Float32Array(n + 1), dl = Math.min(d, 1.6) - .16; for (let i = 0; i <= n; i++) { const u = i / n; a[i] = r1 * (1 + .011 * Math.min(1, u * 2) * Math.sin(u * dl * 5.2 * 6.283)); } if (dl > .2) q.setValueCurveAtTime(a, t + .15, dl); } }
    if (K.vao) { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + Math.min(K.vao, d * .4)); } else g.gain.setValueAtTime(v, t); if (K.lam) { const T = K.hoi ? K.ngan : K.ngan * .35, h = K.hoi ? Math.max(t + .05, het - .03) : het + (K.ngan > .4 ? .12 : 0); g.gain.setValueAtTime(v, h); g.gain.setTargetAtTime(0, h, T * .6); s.stop(h + T * 4 + .05); } s.connect(g); g.connect(this.ghe(D, e.k)); s.onended = () => { try { g.disconnect(); } catch (_) {} };
  },
  // nốt chính thỉnh thoảng thêm một nốt láy trước phách, lượt nào cũng khác một chút
  xuong(D, e, t) { if (e.lop && !this.lop.has(e.lop)) return; const B = D.B, le = B.lac && e.t % 4 === 2 ? B.lac * D.b.buoc * 2 : 0, h = t + le + (e.k === 'nen' ? 0 : Math.random() * .009); if (e.chinh && e.d >= 4 && e.k !== 'trung' && Math.random() < .24) this.not(D, Object.assign({}, e, { m: e.tren, d: .5, v: e.v * .5, x: '' }), Math.max(Am.gio(), h - .07)); this.not(D, e, h); },
  buoc() {
    const c = Am.ac; if (!c || c.state !== 'running') return; const t = Am.gio(); this.don(); NhacThu.don(); const im = !Am.mucNhac(), base = im ? '' : this.canGoc(), can = im ? '' : this.can(base); this.muon = can;
    const thuKey = this.thuKey(base);
    AmbThu.capNhat(thuKey, !im && this.boNhac() === 'thu');
    if (!im && this.boNhac() === 'thu' && thuKey && NHAC_THU[thuKey]) {
      NhacThu.tai(thuKey);
      if (NhacThu.kho.has(thuKey)) {
        if (this.dang) { this.bo(this.dang, .25); this.ten = ''; }
        if (!NhacThu.dang || NhacThu.dang.ten !== thuKey) { this.ten = ''; NhacThu.mo(thuKey); }
        const D = NhacThu.dang;
        if (D) {
          if (D.cfg.mot && (D.het || t >= D.tHet)) { scr.nhacX = 1; return; }
          const wantCang = this.lop.has('cang') ? 1 : 0;
          if (!D.cfg.mot && wantCang !== D.cang) { D.cang = wantCang; try { D.s.playbackRate.setTargetAtTime(wantCang ? 1.045 : 1, t, .5); } catch (_) {} }
        }
        return;
      }
      // Đang tải bài thu thật của bộ Hòa Tấu: không rơi xuống phát nhầm nhạc tổng hợp Đông Ấm rồi mới đổi; chỉ dự phòng khi tải lỗi hoặc quá 2,5 giây
      if (NhacThu.dangTai.has(thuKey) && Date.now() - (NhacThu.taiLuc.get(thuKey) || 0) < 2500) {
        if (this.dang) { this.bo(this.dang, .25); this.ten = ''; }
        if (NhacThu.dang && NhacThu.dang.ten !== thuKey) NhacThu.bo(NhacThu.dang, .25);
        return;
      }
      if (NhacThu.dang && NhacThu.dang.ten !== thuKey) NhacThu.bo(NhacThu.dang, .3);
    } else if (NhacThu.dang) NhacThu.bo(NhacThu.dang, .22);
    if (can !== this.ten || can && !this.dang) {
      if (!can) { if (this.dang) this.bo(this.dang, .35); this.ten = ''; }
      else {
        // Nếu đang phát bài khác / bộ nhạc khác thì ngắt ngay, không để dính bài cũ lúc chờ dựng mẫu nhạc cụ
        if (this.dang && this.dang.ten !== can) { this.bo(this.dang, .22); this.ten = ''; }
        const b = this.dich(can), thieu = b.mau.filter(k => !Am.co(k));
        if (thieu.length) Am.xep(thieu, 1);
        if (!b.dau.some(k => !Am.co(k))) { if (this.dang) this.bo(this.dang, BAI[can].mot || can === 'dua' ? .22 : .45); this.ten = can; this.moBai(can); }
        else if (this.dang && BAI[this.dang.ten].mot) this.dang = null;
      }
    }
    const D = this.dang; if (!D) return; if (D.het) { if (t > D.t0 + .6) scr.nhacX = 1; return; } const T = D.b.doan;
    for (let dem = 0; dem < 400; dem++) { const d = T[D.i % T.length], e = d.ds[D.n]; if (!e || D.het) { if (D.het) break; D.t0 += d.dai * D.b.buoc; D.n = 0; D.i++; if (D.B.mot && D.i >= T.length) { D.het = 1; } if (D.t0 > t + this.TRUOC + 2) break; continue; } const u = D.t0 + e.t * D.b.buoc; if (u > t + this.TRUOC) break; if (u < t - .12) D.t0 += t - u + .05; this.xuong(D, e, Math.max(t, D.t0 + e.t * D.b.buoc)); D.n++; }
  },
  chay() { if (this.may) return; this.may = setInterval(() => { try { this.buoc(); } catch (e) { Am.ghiLoi('nhạc', e); } }, 130); try { this.buoc(); } catch (e) { Am.ghiLoi('nhạc', e); } },
};
