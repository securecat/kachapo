const RADIO_KEYS     = ['lang', 'color', 'all-trig'];
const DEFAULT_LANG   = (() => {
  const ui = chrome.i18n.getUILanguage();
  if (ui.startsWith('ja')) return 'ja';
  if (ui.startsWith('ko')) return 'ko';
  return 'en';
})();
const RADIO_DEFAULTS = { lang: DEFAULT_LANG, color: 'light', 'all-trig': 'on' };

const TRIG_KEYS     = ['click', 'drag', 'wheel', 'typing'];
const TRIG_DEFAULTS = { click: true, drag: true, wheel: true, typing: true };

const current = { lang: DEFAULT_LANG, color: 'light', 'all-trig': 'on' };

// ─ UI 言語 ───────────────────────────────────
const UI_LANG_KEY    = 'kp-ui-lang';
const DEFAULT_UI_LANG = (() => {
  const ui = chrome.i18n.getUILanguage();
  if (ui.startsWith('ja')) return 'ja';
  if (ui.startsWith('ko')) return 'ko';
  return 'en';
})();

const I18N = {
  en: {
    logo:           'ka<span>cha</span>po',
    options_link:   'Options',
    lang_legend:    'Language',
    lang_en:        'English',
    lang_ja:        'Japanese',
    lang_ko:        'Korean',
    color_legend:   'Text stroke',
    color_light:    'Black',
    color_dark:     'White',
    trig_legend:    'Triggers',
    trig_on:        'Enabled',
    trig_off:       'Disabled',
    trig_click:     'Click',
    trig_drag:      'Drag',
    trig_wheel:     'Wheel',
    trig_typing:    'Typing',
  },
  ja: {
    logo:           'カ<span>チャ</span>ポ',
    options_link:   'オプション',
    lang_legend:    '擬音語',
    lang_en:        '英語',
    lang_ja:        '日本語',
    lang_ko:        '韓国語',
    color_legend:   '縁取り',
    color_light:    '黒',
    color_dark:     '白',
    trig_legend:    'トリガー',
    trig_on:        '有効',
    trig_off:       '無効',
    trig_click:     'クリック',
    trig_drag:      'ドラッグ',
    trig_wheel:     'ホイール',
    trig_typing:    'タイプ',
  },
  ko: {
    logo:           '카<span>차</span>포',
    options_link:   '옵션',
    lang_legend:    '의성어',
    lang_en:        '영어',
    lang_ja:        '일본어',
    lang_ko:        '한국어',
    color_legend:   '테두리',
    color_light:    '검은색',
    color_dark:     '흰색',
    trig_legend:    '트리거',
    trig_on:        '사용',
    trig_off:       '사용 안 함',
    trig_click:     '클릭',
    trig_drag:      '드래그',
    trig_wheel:     '휠',
    trig_typing:    '타이핑',
  },
};

function applyUiLang(lang) {
  const t = I18N[lang] || I18N.en;
  document.documentElement.lang                            = I18N[lang] ? lang : 'en';
  document.getElementById('logo').innerHTML                = t.logo;
  document.getElementById('options-link').textContent      = t.options_link;
  document.getElementById('legend-lang').textContent       = t.lang_legend;
  document.getElementById('label-lang-en').textContent     = t.lang_en;
  document.getElementById('label-lang-ja').textContent     = t.lang_ja;
  document.getElementById('label-lang-ko').textContent     = t.lang_ko;
  document.getElementById('legend-color').textContent      = t.color_legend;
  document.getElementById('label-color-light').textContent = t.color_light;
  document.getElementById('label-color-dark').textContent  = t.color_dark;
  document.getElementById('legend-trig').textContent       = t.trig_legend;
  document.getElementById('label-trig-on').textContent     = t.trig_on;
  document.getElementById('label-trig-off').textContent    = t.trig_off;
  document.getElementById('label-trig-click').textContent  = t.trig_click;
  document.getElementById('label-trig-drag').textContent   = t.trig_drag;
  document.getElementById('label-trig-wheel').textContent  = t.trig_wheel;
  document.getElementById('label-trig-typing').textContent = t.trig_typing;
}

const ONOMA = {
  en: {
    click: [
      { text: 'Click!',  color: '#7C3AED' },
      { text: 'Snap!',   color: '#D97706' },
      { text: 'Tap!',    color: '#059669' },
      { text: 'Pop!',    color: '#DC2626' },
      { text: 'Tick!',   color: '#2563EB' },
      { text: 'Clack!',  color: '#DB2777' },
    ],
    wheel: [
      { text: 'Scroll~',  color: '#7C3AED' },
      { text: 'Whirr~',   color: '#2563EB' },
      { text: 'Spin~',    color: '#D97706' },
      { text: 'Roll~',    color: '#059669' },
      { text: 'Whoosh~',  color: '#DB2777' },
      { text: 'Swoosh~',  color: '#7C3AED' },
    ],
  },
  ja: {
    click: [
      { text: 'カチッ', color: '#7C3AED' },
      { text: 'ポチッ', color: '#D97706' },
      { text: 'ピッ',   color: '#059669' },
      { text: 'タッ',   color: '#DC2626' },
      { text: 'クリッ', color: '#2563EB' },
      { text: 'ペチッ', color: '#DB2777' },
    ],
    wheel: [
      { text: 'くるくる', color: '#7C3AED' },
      { text: 'ごろごろ', color: '#2563EB' },
      { text: 'するする', color: '#059669' },
      { text: 'すーっ',   color: '#0891B2' },
      { text: 'くるっ',   color: '#DC2626' },
      { text: 'ぬるぬる', color: '#DB2777' },
    ],
  },
  ko: {
    click: [
      { text: '딸깍!', color: '#7C3AED' },
      { text: '톡!',     color: '#D97706' },
      { text: '딸까닥!', color: '#059669' },
      { text: '콕콕!',   color: '#DC2626' },
      { text: '찰칵!',   color: '#2563EB' },
      { text: '달카닥!', color: '#DB2777' },
    ],
    wheel: [
      { text: '데굴데굴', color: '#7C3AED' },
      { text: '빙글빙글', color: '#2563EB' },
      { text: '또르르',   color: '#059669' },
      { text: '슈웅~',    color: '#0891B2' },
      { text: '휘리릭',   color: '#DC2626' },
      { text: '스르륵',   color: '#DB2777' },
    ],
  },
};

// 擬音語の書体（言語ごとに、その文字が入っている書体を指定する）
const ONOMA_FONT = {
  en: "'Hiragino Kaku Gothic Pro', 'Meiryo', 'Noto Sans JP', sans-serif",
  ja: "'Hiragino Kaku Gothic Pro', 'Meiryo', 'Noto Sans JP', sans-serif",
  ko: "'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif",
};

// ─ ストレージから読み込み ─────────────────────
const allKeys = [
  UI_LANG_KEY,
  ...RADIO_KEYS.map(k => 'kp-' + k),
  ...TRIG_KEYS.map(k => 'kp-trig-' + k),
];

chrome.storage.local.get(allKeys, (result) => {
  applyUiLang(result[UI_LANG_KEY] ?? DEFAULT_UI_LANG);

  const toSave = {};

  // ラジオボタン
  RADIO_KEYS.forEach(key => {
    const storageKey = 'kp-' + key;
    const stored = result[storageKey];
    const el = stored && document.querySelector(`input[name=${key}][value="${stored}"]`);
    if (el) {
      el.checked = true;
      current[key] = stored;
    } else {
      current[key] = RADIO_DEFAULTS[key];
      const defaultEl = document.querySelector(`input[name=${key}][value="${RADIO_DEFAULTS[key]}"]`);
      if (defaultEl) defaultEl.checked = true;
      toSave[storageKey] = RADIO_DEFAULTS[key];
    }
  });

  // チェックボックス
  TRIG_KEYS.forEach(key => {
    const storageKey = 'kp-trig-' + key;
    const stored = result[storageKey];
    const val = (stored !== undefined) ? stored : TRIG_DEFAULTS[key];
    const el  = document.querySelector(`input[type=checkbox][value="${key}"]`);
    if (el) el.checked = val;
    if (stored === undefined) toSave[storageKey] = TRIG_DEFAULTS[key];
  });

  if (Object.keys(toSave).length) chrome.storage.local.set(toSave);
});

// ─ UI 言語変更の監視（オプションページから切り替えた場合）──
chrome.storage.onChanged.addListener((changes) => {
  if (changes[UI_LANG_KEY]) {
    applyUiLang(changes[UI_LANG_KEY].newValue);
  }
});

// ─ ユーティリティ ────────────────────────────
function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function spawnOnoma(lang, targetEl, list, coords) {
  const rect    = targetEl.getBoundingClientRect();
  const x       = coords ? coords.x + (Math.random() * 20 - 10) : rect.left + rect.width / 2 + (Math.random() * 20 - 10);
  const y       = coords ? coords.y : rect.top + rect.height / 2;
  const words   = list || (ONOMA[lang] || ONOMA.en).click;
  const p       = pick(words);
  const rot     = (Math.random() * 16 - 8) + 'deg';
  const stroke  = current.color === 'dark' ? '#fff' : '#000';
  const anim    = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'kp-popup-fade' : 'kp-popup';
  const el      = document.createElement('div');
  el.setAttribute('aria-hidden', 'true');
  el.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y - 10}px;
    color: ${p.color};
    font-family: ${ONOMA_FONT[lang] || ONOMA_FONT.en};
    font-size: 26px;
    font-weight: 700;
    -webkit-text-stroke: 1px ${stroke};
    paint-order: stroke fill;
    pointer-events: none;
    white-space: nowrap;
    letter-spacing: 0.03em;
    --rot: ${rot};
    transform: rotate(${rot});
    animation: ${anim} 1.1s ease-out forwards;
    z-index: 100;
  `;
  el.lang = ONOMA[lang] ? lang : 'en';
  el.textContent = p.text;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1150);
}

// ─ ラジオボタン変更 ──────────────────────────
document.querySelectorAll('input[type=radio]').forEach(radio => {
  radio.addEventListener('change', e => {
    chrome.storage.local.set({ ['kp-' + e.target.name]: e.target.value });
    current[e.target.name] = e.target.value;
    if (current['all-trig'] !== 'on') return;
    const lang = e.target.name === 'lang' ? e.target.value : current.lang;
    spawnOnoma(lang, e.target.closest('label') || e.target, (ONOMA[lang] || ONOMA.en).click);
  });
});

// ─ チェックボックス変更 ──────────────────────
document.querySelectorAll('input[type=checkbox][name=trig]').forEach(cb => {
  cb.addEventListener('change', e => {
    chrome.storage.local.set({ ['kp-trig-' + e.target.value]: e.target.checked });
    if (current['all-trig'] !== 'on') return;
    spawnOnoma(current.lang, e.target.closest('label') || e.target, (ONOMA[current.lang] || ONOMA.en).click);
  });
});

// ─ ホイールプレビュー ────────────────────────
let wheelThrottle = 0;
document.addEventListener('wheel', (e) => {
  if (current['all-trig'] !== 'on') return;
  const wheelCb = document.querySelector('input[type=checkbox][value="wheel"]');
  if (!wheelCb?.checked) return;
  const now = Date.now();
  if (now - wheelThrottle < 200) return;
  wheelThrottle = now;
  spawnOnoma(current.lang, document.body, (ONOMA[current.lang] || ONOMA.en).wheel, { x: e.clientX, y: e.clientY });
}, { passive: true });

// ─ Options リンク ────────────────────────────
document.getElementById('options-link').addEventListener('click', (e) => {
  e.preventDefault();
  chrome.runtime.openOptionsPage();
});
