const DEFAULT_LANG = 'zh-CN';
const LANG_STORAGE_KEY = 'sj-bus-lang';

const LANG_NAMES = {
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文',
  en: 'English',
};

const TRANSLATIONS = {
  'zh-CN': {
    pageDescription: '傻鸡巴士',
    cardAria: 'SJ Bus 傻鸡巴士',
    cardAuthor: 'Created by 10-year-old Ian',
    enterAria: '进入 SJ Bus',
    navLabel: 'SJ Bus 导航',
    routeMap: '线路图',
    stationInfo: '站点信息',
    aboutUs: '关于我们',
    busRoutes: '巴士路线',
    back: '返回',
    switchLang: '切换语言',
    comingSoon: '功能开发中，敬请期待',
    modalConfirm: '确定',
  },
  'zh-TW': {
    pageDescription: '傻雞巴士',
    cardAria: 'SJ Bus 傻雞巴士',
    cardAuthor: 'Created by 10-year-old Ian',
    enterAria: '進入 SJ Bus',
    navLabel: 'SJ Bus 導航',
    routeMap: '路線圖',
    stationInfo: '站點資訊',
    aboutUs: '關於我們',
    busRoutes: '巴士路線',
    back: '返回',
    switchLang: '切換語言',
    comingSoon: '功能開發中，敬請期待',
    modalConfirm: '確定',
  },
  en: {
    pageDescription: 'SJ Bus',
    cardAria: 'SJ Bus',
    cardAuthor: 'Created by 10-year-old Ian',
    enterAria: 'Enter SJ Bus',
    navLabel: 'SJ Bus Navigation',
    routeMap: 'Route Map',
    stationInfo: 'Station Info',
    aboutUs: 'About Us',
    busRoutes: 'Bus Routes',
    back: 'Back',
    switchLang: 'Switch Language',
    comingSoon: 'Coming soon, stay tuned',
    modalConfirm: 'OK',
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
  document.querySelector('meta[name="description"]')?.setAttribute('content', dict.pageDescription);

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
  langOptions.forEach((option) => {
    option.setAttribute('aria-selected', String(option.dataset.lang === activeLang));
  });
}

function selectLanguage(lang) {
  if (!isSupportedLang(lang)) {
    return;
  }
  applyLanguage(lang);
  storeLang(lang);
  setLangMenuOpen(false);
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

applyLanguage(readStoredLang() ?? DEFAULT_LANG);
