const { createApp, ref, reactive, computed } = Vue;

createApp({
  setup() {
    const pages = { home:'首頁', tour:'環境介紹', handbook:'員工手冊', injury:'傷勢處置教學', ambulance:'救護車・擔架教學', staff:'員工名冊' };
    const read = () => (Object.hasOwn(pages, location.hash.slice(1)) ? location.hash.slice(1) : 'home');
    const page = ref(read());
    addEventListener('hashchange', () => { page.value = read(); scrollTo(0, 0); });

    const openUrl = ref(''), docUrl = ref(''), password = ref(''), error = ref(''), busy = ref(false);
    const bytes = s => Uint8Array.from(atob(s), ch => ch.charCodeAt(0));
    const unlock = async () => {
      if (busy.value) return;
      busy.value = true; error.value = '';
      if (!window.crypto?.subtle) { error.value = '目前的網址無法解密，請用 https 網址開啟。'; busy.value = false; return; }
      try {
        const { salt, iv, data } = CONFIG.handbook;
        const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password.value), 'PBKDF2', false, ['deriveKey']);
        const key = await crypto.subtle.deriveKey({ name:'PBKDF2', salt:bytes(salt), iterations:310000, hash:'SHA-256' },
          base, { name:'AES-GCM', length:256 }, false, ['decrypt']);
        const url = new TextDecoder().decode(await crypto.subtle.decrypt({ name:'AES-GCM', iv:bytes(iv) }, key, bytes(data)));
        const id = url.match(/\/document\/d\/(?!e\/)([\w-]+)/);
        openUrl.value = url;
        docUrl.value = id ? `https://docs.google.com/document/d/${id[1]}/preview` : url;
        password.value = '';
      } catch (e) {
        error.value = '密碼錯誤。';
      }
      busy.value = false;
    };
    const lock = () => { docUrl.value = openUrl.value = ''; };

    const current = ref(INJURIES[0]);
    const total = computed(() => current.value.items.reduce((sum, k) => sum + ITEMS[k][1], 0));

    const embed = url => {
      const m = url.match(/(?:youtu\.be\/|[?&]v=|embed\/|live\/|shorts\/)([\w-]{11})/);
      return m ? `https://www.youtube.com/embed/${m[1]}` : url;
    };

    // 環境介紹：點時間軸就從該秒數重新載入播放器
    const start = ref(null), plays = ref(0), player = ref(null);
    const seconds = t => t.split(':').reduce((sum, n) => sum * 60 + Number(n), 0);
    const tourSrc = computed(() => `https://www.youtube.com/embed/${TOUR.video}` +
      (start.value === null ? '' : `?start=${start.value}&autoplay=1`));
    const seek = t => {
      start.value = seconds(t); plays.value++;
      player.value.scrollIntoView({ block:'nearest', behavior:'smooth' });
    };

    // 收費計算機
    const calcOpen = ref(false), fare = ref(PRICE.transport[0][1]), counts = reactive({});
    const bill = x => {
      const n = counts[x.name] || 0;
      return n * x.price + (x.full && n === x.max ? x.full : 0);
    };
    const sum = computed(() => fare.value + [...PRICE.injuries, PRICE.prescription, ...PRICE.wards].reduce((t, x) => t + bill(x), 0));
    // 超過上限自動改成上限，負數與小數不採計
    const setCount = (x, e) => {
      const n = Math.min(x.max, Math.max(0, Math.floor(Number(e.target.value) || 0)));
      counts[x.name] = n;
      if (e.target.value !== '') e.target.value = n;
    };
    const reset = () => { fare.value = PRICE.transport[0][1]; Object.keys(counts).forEach(k => delete counts[k]); };
    addEventListener('keydown', e => { if (e.key === 'Escape') calcOpen.value = false; });

    const q = ref('');
    const flipped = reactive({});
    const staff = STAFF.map((s, i) => ({ ...s, id: i }));
    const filtered = computed(() => staff.filter(s =>
      (s.name + s.title + s.streamer).toLowerCase().includes(q.value.toLowerCase())));

    return { price: PRICE, calcOpen, fare, counts, bill, sum, setCount, reset, tour: TOUR, start, plays, player, seconds, tourSrc, seek, ambulance: AMBULANCE, pages, page, docUrl, openUrl, password, error, busy, unlock, lock, items: ITEMS, injuries: INJURIES,
             current, total, embed, q, flipped, filtered };
  }
}).mount('#app');

// 點圖片放大（全站共用）
const zoom = document.createElement('dialog');
zoom.className = 'zoom';
zoom.innerHTML = '<img alt=""><button type="button" aria-label="關閉">✕ 關閉</button>';
document.body.append(zoom);
zoom.addEventListener('click', () => zoom.close());

document.addEventListener('click', e => {
  const img = e.target.closest('main img') || e.target.closest('main a')?.querySelector('img');
  // 首頁主管卡片之類的站內連結維持原本跳頁
  if (!img || img.closest('a[href^="#"]')) return;
  e.preventDefault();
  e.stopPropagation(); // 避免員工卡片跟著翻面
  const big = zoom.querySelector('img');
  big.src = img.currentSrc || img.src;
  big.alt = img.alt;
  big.style.width = `min(92vw, ${Math.max(img.naturalWidth * 2, 480)}px)`;
  zoom.showModal();
}, true);
