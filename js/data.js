// 平常只需要改這個檔案

const CONFIG = {
  // 加密後的員工手冊連結，請用「設定密碼工具.html」產生
  handbook: { salt:'I5A19abORjBhtCjcQ/sqLQ==', iv:'6jViaOG5bezomMEW', data:'G2ocNqDdiGng4nr10AyJSwHYsEbUBw0EKU6ypjtYamt0hqSB37P3hPWTf7XurbXQi1wp3xaQUrBakgS4wnGRC95RTHoIS5MnIrpcTLduclhoAWIK69fj8n22uj5P0Llj+a00rH3rNWILBbARCPRoOA==' }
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
  { name:'挫傷', items:['icepack','painkiller'], note:'僅限院內處置。', video:'' },
  { name:'疑似骨折', first:'第一步：上夾板', xray:true, items:['splint'], note:'僅限院內處置。先上夾板，再照 X 光確認是骨折還是挫傷。', video:'',
    results:[ { name:'確認為挫傷', items:['painkiller','icepack'] },
              { name:'確認為骨折', items:['splint','painkiller'], note:'夾板即第一步已上的夾板。' } ] },
  { name:'燒燙傷', items:['saline','burn'], note:'院外僅可降溫，其餘（含敷料）須在院內處置。', video:'' },
  { name:'撕裂傷', items:['bandage','suture'], note:'院外僅可止血，縫合須在院內處置。', video:'' },
  { name:'槍傷', items:['bandage','tourniquet'], note:'院外僅可止血，手術須在院內進行。', video:'',
    first:'第一步：現場止血（院外可處置）',
    results:[ { name:'第二步：手術（僅限院內）', items:['bandage','firstaid'] } ] },
  { name:'內傷（胸部）', items:['io','saline'], note:'危重傷勢。僅限院內處置。', video:'' },
  { name:'內傷（腹部）', items:['io','pelvic','saline'], note:'危重傷勢。僅限院內處置。', video:'' },
  { name:'溺水未遂', items:['oxygen'], note:'僅限院內處置。', video:'' }
];

// 照片放在 images/staff/，欄位填 'images/staff/檔名.jpg'
const STAFF = [
  { name:'角色名稱 A', title:'院長', photo:'', streamer:'主播名稱 A', streamerPhoto:'', live:'' },
  { name:'角色名稱 B', title:'副院長', photo:'', streamer:'主播名稱 B', streamerPhoto:'', live:'' },
  { name:'角色名稱 C', title:'醫師', photo:'', streamer:'主播名稱 C', streamerPhoto:'', live:'' },
  { name:'角色名稱 D', title:'護理師', photo:'', streamer:'主播名稱 D', streamerPhoto:'', live:'' }
];
