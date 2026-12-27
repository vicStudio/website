const DEFAULT_LANG = 'zh-CN';
const LANG_STORAGE_KEY = 'sj-bus-lang';

const LANG_NAMES = {
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文',
  en: 'English',
};

const TRANSLATIONS = {
  'zh-CN': {
    pageDescription: '傻鸡巴士（SJ Bus）是由 10 岁的 Ian 制作的巴士主题小站，提供线路图、站点信息、巴士路线与关于我们等内容，支持简体中文、繁體中文与 English。',
    cardAria: 'SJ Bus 傻鸡巴士',
    bootAria: '傻鸡巴士启动画面',
    skipIntro: '跳过',
    cardIntro: '傻鸡巴士（SJ Bus）是涵盖线路图、站点信息、巴士路线与关于我们的巴士主题小站，支持简体中文、繁體中文与 English。',
    cardAuthor: 'Created by 10-year-old Ian',
    enterAria: '进入 SJ Bus',
    navLabel: 'SJ Bus 导航',
    routeMap: '线路图',
    stationInfo: '站点信息',
    aboutUs: '关于我们',
    aboutLead: '大家好！我叫 Ian，今年 10 岁，是个四年级的小学生，也是个爱研究交通线路的男孩子。',
    aboutText: '这是我第一次做网站，是我和我的搭档 DeepSeek 一起完成的。里面放了线路图、站点信息和巴士路线。可能有些地方还做得不够好，请大家多多指教！',
    busRoutes: '巴士路线',
    back: '返回',
    switchLang: '切换语言',
    comingSoon: '功能开发中，敬请期待',
    mapAria: '傻鸡巴士线路图',
    mapHint: '点击站点或图例查看线路详情',
    shelf: '架子',
    shelfSub: 'Shelf',
    bedroomDoor: '房间B门口',
    bedroomDoorSub: 'Bedroom B Door',
    bedroomTerminal: '房间B总站',
    bedroomTerminalSub: 'Bedroom B Terminal',
    school: '幼儿园',
    schoolSub: 'School',
    schoolPending: '（暂缓开通）',
    schoolAria: '幼儿园（暂缓开通）',
    legendAria: '线路图图例',
    legendTitle: '图例',
    legendLine: '线',
    legendLineSub: 'Line',
    legendUnopened: '未开通',
    legendUnopenedSub: 'Have not opened',
    legendNight: '夜',
    legendNightSub: 'Night',
    legendBus: '路',
    legendBusSub: 'Bus',
    legendStation: '车站',
    legendStationSub: 'Station',
    legendPending: '暂缓开通',
    legendPendingSub: 'Have not opened',
    legendChange: '换乘',
    legendChangeSub: 'Change',
    tagLineA: 'A 线',
    tagNight: '夜 1 路',
    tagChange: '换乘',
    tagPending: '暂缓开通',
    shelfDesc: 'A 线起点站，从这里出发前往房间 B。',
    bedroomDoorDesc: 'A 线与夜 1 路在此换乘，可继续前往房间 B 总站。',
    bedroomTerminalDesc: 'A 线与夜 1 路终点站，站外连接暂缓开通路段。',
    schoolDesc: '该站暂缓开通，敬请期待。',
    firstBus: '首班车',
    lastBus: '末班车',
    close: '关闭',
  },
  'zh-TW': {
    pageDescription: '傻雞巴士（SJ Bus）是由 10 歲的 Ian 製作的巴士主題小站，提供路線圖、站點資訊、巴士路線與關於我們等內容，支援簡體中文、繁體中文與 English。',
    cardAria: 'SJ Bus 傻雞巴士',
    bootAria: '傻雞巴士啟動畫面',
    skipIntro: '跳過',
    cardIntro: '傻雞巴士（SJ Bus）是涵蓋路線圖、站點資訊、巴士路線與關於我們的巴士主題小站，支援簡體中文、繁體中文與 English。',
    cardAuthor: 'Created by 10-year-old Ian',
    enterAria: '進入 SJ Bus',
    navLabel: 'SJ Bus 導航',
    routeMap: '路線圖',
    stationInfo: '站點資訊',
    aboutUs: '關於我們',
    aboutLead: '大家好！我叫 Ian，今年 10 歲，是個四年級的小學生，也是個愛研究交通線路的男孩子。',
    aboutText: '這是我第一次做網站，是我和我的搭檔 DeepSeek 一起完成的。裡面放了路線圖、站點資訊和巴士路線。可能有些地方還做得不夠好，請大家多多指教！',
    busRoutes: '巴士路線',
    back: '返回',
    switchLang: '切換語言',
    comingSoon: '功能開發中，敬請期待',
    mapAria: '傻雞巴士路線圖',
    mapHint: '點擊站點或圖例查看線路詳情',
    shelf: '架子',
    shelfSub: 'Shelf',
    bedroomDoor: '房間B門口',
    bedroomDoorSub: 'Bedroom B Door',
    bedroomTerminal: '房間B總站',
    bedroomTerminalSub: 'Bedroom B Terminal',
    school: '幼兒園',
    schoolSub: 'School',
    schoolPending: '（暫緩開通）',
    schoolAria: '幼兒園（暫緩開通）',
    legendAria: '路線圖圖例',
    legendTitle: '圖例',
    legendLine: '線',
    legendLineSub: 'Line',
    legendUnopened: '未開通',
    legendUnopenedSub: 'Have not opened',
    legendNight: '夜',
    legendNightSub: 'Night',
    legendBus: '路',
    legendBusSub: 'Bus',
    legendStation: '車站',
    legendStationSub: 'Station',
    legendPending: '暫緩開通',
    legendPendingSub: 'Have not opened',
    legendChange: '換乘',
    legendChangeSub: 'Change',
    tagLineA: 'A 線',
    tagNight: '夜 1 路',
    tagChange: '換乘',
    tagPending: '暫緩開通',
    shelfDesc: 'A 線起點站，從這裡出發前往房間 B。',
    bedroomDoorDesc: 'A 線與夜 1 路在此換乘，可繼續前往房間 B 總站。',
    bedroomTerminalDesc: 'A 線與夜 1 路終點站，站外連接暫緩開通路段。',
    schoolDesc: '該站暫緩開通，敬請期待。',
    firstBus: '首班車',
    lastBus: '末班車',
    close: '關閉',
  },
  en: {
    pageDescription: 'SJ Bus is a bus-themed mini site made by 10-year-old Ian, featuring a route map, station info, bus routes and an about page. Available in Simplified Chinese, Traditional Chinese and English.',
    cardAria: 'SJ Bus',
    bootAria: 'SJ Bus intro',
    skipIntro: 'Skip',
    cardIntro: 'SJ Bus is a bus-themed mini site covering the route map, station info, bus routes and about us, available in Simplified Chinese, Traditional Chinese and English.',
    cardAuthor: 'Created by 10-year-old Ian',
    enterAria: 'Enter SJ Bus',
    navLabel: 'SJ Bus Navigation',
    routeMap: 'Route Map',
    stationInfo: 'Station Info',
    aboutUs: 'About Us',
    aboutLead: "Hi everyone! I'm Ian, a 10-year-old boy in Grade 4 who loves exploring all kinds of routes.",
    aboutText: "This is the first website I've ever made, and I built it together with my partner DeepSeek. It has a route map, station info and bus routes. If anything isn't quite right, please let me know. Thank you for your advice!",
    busRoutes: 'Bus Routes',
    back: 'Back',
    switchLang: 'Switch Language',
    comingSoon: 'Coming soon, stay tuned',
    mapAria: 'SJ Bus route map',
    mapHint: 'Tap a station or legend for route details',
    shelf: 'Shelf',
    shelfSub: '架子',
    bedroomDoor: 'Bedroom B Door',
    bedroomDoorSub: '房间B门口',
    bedroomTerminal: 'Bedroom B Terminal',
    bedroomTerminalSub: '房间B总站',
    school: 'School',
    schoolSub: '幼儿园',
    schoolPending: '(Not open yet)',
    schoolAria: 'School (not open yet)',
    legendAria: 'Route map legend',
    legendTitle: '图例',
    legendLine: 'Line',
    legendLineSub: '线',
    legendUnopened: 'Not open',
    legendUnopenedSub: 'Have not opened',
    legendNight: 'Night',
    legendNightSub: '',
    legendBus: 'Bus',
    legendBusSub: '',
    legendStation: 'Station',
    legendStationSub: '车站',
    legendPending: 'Not open',
    legendPendingSub: 'Have not opened',
    legendChange: 'Change',
    legendChangeSub: '换乘',
    tagLineA: 'Line A',
    tagNight: 'Night Bus 1',
    tagChange: 'Transfer',
    tagPending: 'Not open',
    shelfDesc: 'The starting station of Line A, heading to Bedroom B.',
    bedroomDoorDesc: 'Transfer between Line A and Night Bus 1 to reach Bedroom B Terminal.',
    bedroomTerminalDesc: 'Line A and Night Bus 1 terminate here, connecting to the section not open yet.',
    schoolDesc: 'This station is not open yet. Stay tuned.',
    firstBus: 'First Bus',
    lastBus: 'Last Bus',
    close: 'Close',
  },
};

const langBtn = document.getElementById('lang-btn');
const langMenu = document.getElementById('lang-menu');
const langOptions = langMenu.querySelectorAll('.lang-option');

function isSupportedLang(lang) {
  return Object.prototype.hasOwnProperty.call(TRANSLATIONS, lang);
}

function readStoredLang() {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    return null;
  }
}

function storeLang(lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // 隐私模式等场景下无法写入，忽略即可
  }
}

function setLangMenuOpen(open) {
  langMenu.hidden = !open;
  langBtn.setAttribute('aria-expanded', String(open));
}

function applyLanguage(lang) {
  const activeLang = isSupportedLang(lang) ? lang : DEFAULT_LANG;
  const dict = TRANSLATIONS[activeLang];

  document.documentElement.lang = activeLang;
  // 仅首页的元描述随语言切换，其余页面保留各自独立的静态描述
  if (document.body.dataset.page === 'home') {
    document.querySelector('meta[name="description"]')?.setAttribute('content', dict.pageDescription);
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key in dict) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    const key = el.dataset.i18nAriaLabel;
    if (key in dict) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  langBtn.textContent = LANG_NAMES[activeLang];
  langBtn.setAttribute('aria-label', `${dict.switchLang}: ${LANG_NAMES[activeLang]}`);
  langOptions.forEach((option) => {
    if (option.dataset.lang === activeLang) {
      option.setAttribute('aria-current', 'true');
    } else {
      option.removeAttribute('aria-current');
    }
  });
}

function selectLanguage(lang) {
  if (!isSupportedLang(lang)) {
    return;
  }
  applyLanguage(lang);
  storeLang(lang);
  setLangMenuOpen(false);
  langBtn.focus();
}

langBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  setLangMenuOpen(langMenu.hidden);
});

langOptions.forEach((option) => {
  option.addEventListener('click', () => {
    selectLanguage(option.dataset.lang);
  });
});

document.addEventListener('click', (event) => {
  if (!langMenu.hidden && !event.target.closest('.lang-switcher')) {
    setLangMenuOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !langMenu.hidden) {
    setLangMenuOpen(false);
    langBtn.focus();
  }
});

applyLanguage(readStoredLang() ?? DEFAULT_LANG);
