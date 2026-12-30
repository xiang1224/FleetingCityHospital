// 平常只需要改這個檔案

const CONFIG = {
  handbook: { salt: 'zwuSTSbwGHQeDfKUnPs6Sg==', iv: 'ECtSTj941Ql2YCaq', data: 'o3e05TRaQITGYm6SLEbwAQD3JbG2TsoqXvrakrs9+j7b4MMr1tO+Vwa3ZfjGh9A5U47RocOZZ/qD7znJysuTI6OOvDTh7bkmpD6+/UVfpGtnzyAXKWq6bx+erA7VNS9pcP7pLzykQmTL14zF6Rk2eA==' }
};

// 代號: [名稱, 價格]（代號同 images/items/ 的檔名）
const ITEMS = {
  bandage:['繃帶',25], tourniquet:['止血帶',60], icepack:['冰敷袋',20], firstaid:['急救包',150],
  painkiller:['止痛藥',40], burn:['燒燙傷敷料',60], suture:['縫合包',90], saline:['生理食鹽水',35],
  iv:['靜脈注射包',120], io:['骨內注射組',220], txa:['傳明酸',90], pelvic:['骨盆固定帶',150],
  blood:['血袋',250], splint:['夾板',80], crutch:['拐杖',120], oxygen:['氧氣組',180],
  backpack:['醫療背包',500], bodybag:['屍袋',100], wheelchair:['輪椅',1200], stretcher:['擔架',1500],
  defib:['電擊器',2500]
};

// video 填 YouTube 連結
const INJURIES = [
  { name: '挫傷', items: ['icepack', 'painkiller'], note: '僅限院內處置。', video: 'https://youtu.be/2f5k3zaR0Ls' },
  {
    name: '疑似骨折', first: '第一步：上夾板', xray: true, items: ['splint'], note: '僅限院內處置。先上夾板，再照 X 光確認是骨折還是挫傷。', video: 'https://youtu.be/4RRFZ2f9HsI',
    results: [{ name: '確認為挫傷', items: ['painkiller', 'icepack'] },
    { name: '確認為骨折', items: ['splint', 'painkiller'], note: '夾板即第一步已上的夾板。' }]
  },
  {
    name: '燒燙傷', graphic: true, items: ['saline', 'burn'], note: '院外僅可降溫，其餘（含敷料）須在院內處置。',
    videos: [{ label: '現場處置', url: 'https://youtu.be/naGAcidpLrc' },
    { label: '手術處置', url: 'https://youtu.be/b5UxRO5kGRg' }]
  },
  { name: '撕裂傷', items: ['bandage', 'suture'], note: '院外僅可止血，縫合須在院內處置。', video: 'https://youtu.be/_885JHyteeM' },
  {
    name: '槍傷', items: ['bandage', 'tourniquet'], note: '院外僅可止血，手術須在院內進行。', video: 'https://youtu.be/lCs6khfpPus',
    first: '第一步：現場止血（院外可處置）',
    results: [{ name: '第二步：手術（僅限院內）', items: ['bandage', 'firstaid'] }]
  },
  { name: '內傷（腹部）', items: ['io', 'pelvic', 'saline'], note: '危重傷勢。僅限院內處置。', video: 'https://youtu.be/NRyPv9GzeEs' },
  { name: '溺水未遂', graphic: true, items: ['oxygen'], note: '僅限院內處置。', video: 'https://youtu.be/Bam9Tbbhl8E' }
];

// 照片放在 images/staff/，欄位填 'images/staff/檔名.jpg'
const STAFF = [
  { name: '林葯良', title: '院長', photo: 'images/staff/901-2.png', streamer: '梁良', streamerPhoto: 'images/staff/901-1.png', live:'https://www.twitch.tv/liangxliang' },
  { name: '黃曉翔', title: '副院長', photo:'images/staff/920-2.png', streamer:'小翔', streamerPhoto:'images/staff/920-1.png', live:'https://www.twitch.tv/capricornxiang' },
  { name:'白宇玥', title:'主治醫師', photo:'', streamer:'杯玥', streamerPhoto:'', live:'' },
  { name: '林欣妮', title: '主治醫師', photo: 'images/staff/907-2.png', streamer: '和澄欣倪', streamerPhoto: 'images/staff/907-1.jpg', live:'https://www.twitch.tv/kazumisinni' },
  { name:'雪花奈', title:'主治醫師', photo:'', streamer:'雪奈', streamerPhoto:'', live:'' },
  { name: '夏羽', title: '主治醫師', photo: 'images/staff/987-2.png', streamer: '丸餃', streamerPhoto: 'images/staff/987-1.png', live:'https://www.twitch.tv/beixin0123' },
  { name:'露羽咪', title:'住院醫師', photo:'', streamer:'猫羽鳴咪', streamerPhoto:'', live:'' },
  { name:'花丸丸', title:'住院醫師', photo:'', streamer:'花丸', streamerPhoto:'', live:'' },
  { name: '符小苗', title: '住院醫師', photo: 'images/staff/922-2.png', streamer: '福喵', streamerPhoto: 'images/staff/922-1.jpg', live:'https://www.twitch.tv/funv_mom' },
  { name: '奈心離', title:'住院醫師', photo:'', streamer:'奈離', streamerPhoto:'', live:'' },
  { name: '諾亞爾', title: '實習醫師', photo: 'images/staff/977-2.png', streamer: '蓮諾', streamerPhoto: 'images/staff/977-1.webp', live:'https://www.youtube.com/@rennoslashie' },
  { name: '辰星陳', title: '實習醫師', photo: 'images/staff/998-2.png', streamer: '咩喜', streamerPhoto: 'images/staff/998-1.png', live:'https://www.twitch.tv/maruboshi9118' },
  { name:'颯堤·楓斯諾嵐', title:'實習醫師', photo:'', streamer:'颯颯嵐', streamerPhoto:'', live:'' },
  { name: '捏噗/菲涅普', title: '實習醫師', photo: 'images/staff/999-2.jpg', streamer: '捏噗', streamerPhoto: 'images/staff/999-1.png', live:'https://www.twitch.tv/neputw' },
  { name:'彼彼幸', title:'實習醫師', photo:'', streamer:'彼岸幸', streamerPhoto:'', live:'' }
];

// 救護車與擔架教學
const AMBULANCE = {
  spots:[ ['取車點','pickup'], ['還車點','return'] ],
  keys:[ ['E','切換警鈴模式','第一下：開燈響鈴／第二下：開燈不響鈴／第三下：關燈關鈴'],
         ['B','載具安全帶','繫上／解開安全帶'], ['U','載具車鎖','上鎖／解鎖車門'], ['G','引擎熄火','啟動／關閉引擎'] ],
  steps:[ 'ALT 看車廂可拉動擔架並取出', 'ALT 看擔架可將擔架展開', 'ALT 看擔架可推行擔架', '按 E 可停止推行',
          'ALT 看擔架可折疊擔架', 'ALT 看患者可以將患者放上擔架', 'ALT 看折疊擔架，選擇收納擔架，可將患者連同擔架一起送上車', 'ALT 看車廂可取出帶著患者的擔架' ],
  // url 填 YouTube 連結
  videos: [{ label: '救護車操作', url: 'https://youtu.be/HNN-mvvRFjA' }, { label: '擔架操作', url:'https://youtu.be/6ARyfS2tJu8' } ]
};

// 環境介紹影片與時間軸：['地點', '分:秒']
const TOUR = {
  video:'5w7wAiXM3eI',
  areas:[
    { name:'A 棟', spots:[ ['目前位於 A 棟','00:00'], ['買醫材的地方','00:15'], ['公務櫃（拿醫材的地方）','00:34'], ['更衣室（用服裝袋換衣服）','00:45'],
      ['1 號診療室','01:09'], ['2 號診療室','01:25'], ['往 B 棟的連通道','01:49'], ['大眾病房','02:00'], ['院長室','02:30'], ['員工休息區','02:38'],
      ['3 間單人病房','03:00'], ['頂樓只能爬樓梯','03:22'], ['直升機領取處','04:00'], ['直升機歸還處','04:11'] ] },
    { name:'B 棟', spots:[ ['目前位於 B 棟','04:44'], ['實驗室（合成台）','05:02'], ['X 光機','05:17'], ['血庫','05:33'], ['內傷手術台','05:42'],
      ['槍傷＋燒燙傷手術台','05:55'], ['加護病房／恢復室','06:09'], ['解剖室','06:20'], ['火化室','06:30'], ['領取救護車','06:51'],
      ['歸還救護車','06:54'], ['備用槍傷＋燒燙傷手術台','07:12'] ] }
  ]
};

// 收費表（計算機用）
const PRICE = {
  transport:[ ['自行就醫',5000], ['市區救護車',8000], ['中部救護車',10000], ['北部救護車',12000] ],
  // max 可選部位數；full 為 max 個部位全傷時的加收金額
  injuries:[ { name:'挫傷', price:1000, max:8, full:1000 }, { name:'疑似骨折', price:2000, max:8, full:1000 },
             { name:'撕裂傷', price:1500, max:8, full:1000 }, { name:'槍傷', price:3000, max:8, full:1000 },
             { name:'內傷', price:5000, max:2, full:1000 }, { name:'燒燙傷', price:5000, max:8, full:1000 },
             { name:'溺水', price:50000, max:1, full:0 } ],
  // 藥單處方簽：固定金額
  prescription:{ name:'處方簽', note:'止痛藥 3 顆', price:3000, max:1 },
  // 住院：每天金額
  wards:[ { name:'大眾病房', price:10000, max:99 }, { name:'加護病房', price:20000, max:99 }, { name:'單人病房', price:30000, max:99 } ]
};
