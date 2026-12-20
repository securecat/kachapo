// ─────────────────────────────────────────────
//  kachapo — content.js
// ─────────────────────────────────────────────

(() => {
  // ── 起動の重複を防ぐ ──────────────────────────
  // インストール・更新の直後は、manifest の content_scripts と background.js の
  // 入れ直しで、同じタブに2回読み込まれることがある。同じバージョンがすでに
  // 動いていれば何もしない。更新前のものが残っていれば止めてから動き出す。
  const VERSION    = chrome.runtime.getManifest().version;
  const controller = new AbortController();
  const { signal } = controller;
  // 止めるときに、自分が登録した相手から確実に外せるよう控えておく
  const storageOnChanged = chrome.storage.onChanged;

  const prev = globalThis.__kachapo;
  if (prev && prev.version === VERSION && prev.isAlive()) return;
  prev?.stop();

  const instance = {
    version: VERSION,
    isAlive: () => !signal.aborted && isConnected(),
    stop,
  };
  globalThis.__kachapo = instance;

  // 拡張との接続が切れていないか（更新・削除されると切れる）
  function isConnected() {
    try {
      return Boolean(chrome.runtime?.id);
    } catch {
      return false;
    }
  }

  // 監視をすべてやめて、擬音語を出さないようにする
  function stop() {
    if (signal.aborted) return;
    controller.abort();
    try {
      storageOnChanged.removeListener(onStorageChanged);
    } catch {
      // 接続が切れていると外せないことがあるが、もう呼ばれないので構わない
    }
    if (globalThis.__kachapo === instance) delete globalThis.__kachapo;
  }

  // document へのイベント監視。拡張との接続が切れていたら、自分で止まる
  function listen(type, handler, options = {}) {
    document.addEventListener(type, (e) => {
      if (!isConnected()) {
        stop();
        return;
      }
      handler(e);
    }, { ...options, capture: true, signal });
  }

  // ── 擬音リスト ────────────────────────────────
  const ONOMA = {
    en: {
      click: [
        { text: "Click!",   color: "#7C3AED" },
        { text: "Snap!",    color: "#D97706" },
        { text: "Tap!",     color: "#059669" },
        { text: "Pop!",     color: "#DC2626" },
        { text: "Tick!",    color: "#2563EB" },
        { text: "Clack!",   color: "#DB2777" },
      ],
      drag: [
        { text: "Swoosh~",  color: "#7C3AED" },
        { text: "Slide~",   color: "#2563EB" },
        { text: "Glide…",   color: "#059669" },
        { text: "Whoosh~",  color: "#DC2626" },
        { text: "Swipe~",   color: "#D97706" },
        { text: "Scrape~",  color: "#0891B2" },
        { text: "Zip!",     color: "#DB2777" },
        { text: "Sweep~",   color: "#7C3AED" },
      ],
      wheel: {
        down: [
          { text: "Scroll~",  color: "#7C3AED" },
          { text: "Whirr~",   color: "#2563EB" },
          { text: "Spin~",    color: "#D97706" },
          { text: "Roll~",    color: "#059669" },
          { text: "Zoom~",    color: "#DC2626" },
          { text: "Slither~", color: "#0891B2" },
        ],
        up: [
          { text: "Whoosh~",  color: "#DB2777" },
          { text: "Glide~",   color: "#0891B2" },
          { text: "Swoosh~",  color: "#7C3AED" },
          { text: "Rise~",    color: "#2563EB" },
          { text: "Slither~", color: "#059669" },
        ],
      },
      type: [
        { text: "Clackety!", color: "#7C3AED" },
        { text: "Clickety!", color: "#2563EB" },
        { text: "Tap tap!",  color: "#D97706" },
        { text: "Rattle!",   color: "#059669" },
        { text: "Clatter!",  color: "#DC2626" },
        { text: "Pitter!",   color: "#DB2777" },
        { text: "Patter!",   color: "#7C3AED" },
        { text: "Brrrap!",   color: "#0891B2" },
      ],
    },
    ja: {
      click: [
        { text: "カチッ",   color: "#7C3AED" },
        { text: "ポチッ",   color: "#D97706" },
        { text: "ピッ",     color: "#059669" },
        { text: "タッ",     color: "#DC2626" },
        { text: "クリッ",   color: "#2563EB" },
        { text: "ペチッ",   color: "#DB2777" },
      ],
      drag: [
        { text: "ぞりぞり", color: "#7C3AED" },
        { text: "しゅー",   color: "#2563EB" },
        { text: "すぅ…",    color: "#059669" },
        { text: "ずずず",   color: "#DC2626" },
        { text: "にゅる",   color: "#D97706" },
        { text: "さーっ",   color: "#0891B2" },
        { text: "ぐいっ",   color: "#DB2777" },
        { text: "ひゅっ",   color: "#7C3AED" },
      ],
      wheel: {
        down: [
          { text: "くるくる", color: "#7C3AED" },
          { text: "ごろごろ", color: "#2563EB" },
          { text: "すべすべ", color: "#D97706" },
          { text: "するする", color: "#059669" },
          { text: "くるっ",   color: "#DC2626" },
          { text: "ぬるぬる", color: "#0891B2" },
        ],
        up: [
          { text: "するする", color: "#DB2777" },
          { text: "すーっ",   color: "#0891B2" },
          { text: "ひゅっ",   color: "#059669" },
          { text: "すっ",     color: "#2563EB" },
          { text: "ぬるぬる", color: "#7C3AED" },
        ],
      },
      type: [
        { text: "チャカポコ",   color: "#7C3AED" },
        { text: "カチャカチャ", color: "#2563EB" },
        { text: "タカタカ",     color: "#D97706" },
        { text: "カタカタ",     color: "#059669" },
        { text: "ぱたぱた",     color: "#DC2626" },
        { text: "テケテケ",     color: "#DB2777" },
        { text: "ダダダダ",     color: "#7C3AED" },
        { text: "ポチポチ",     color: "#0891B2" },
      ],
    },
    ko: {
      click: [
        { text: "딸깍!",   color: "#7C3AED" },
        { text: "톡!",     color: "#D97706" },
        { text: "딸까닥!", color: "#059669" },
        { text: "콕콕!",   color: "#DC2626" },
        { text: "찰칵!",   color: "#2563EB" },
        { text: "달카닥!", color: "#DB2777" },
      ],
      drag: [
        { text: "스르륵",  color: "#7C3AED" },
        { text: "스으윽~", color: "#2563EB" },
        { text: "쭈욱",    color: "#059669" },
        { text: "주르륵",  color: "#DC2626" },
        { text: "휘익",    color: "#D97706" },
        { text: "사악",    color: "#0891B2" },
        { text: "쓱~",     color: "#DB2777" },
        { text: "슈우욱",  color: "#7C3AED" },
      ],
      wheel: {
        down: [
          { text: "데굴데굴", color: "#7C3AED" },
          { text: "빙글빙글", color: "#2563EB" },
          { text: "또르르",   color: "#D97706" },
          { text: "휘리릭",   color: "#059669" },
          { text: "빙글~",    color: "#DC2626" },
          { text: "주르륵",   color: "#0891B2" },
        ],
        up: [
          { text: "슈웅~",   color: "#DB2777" },
          { text: "스르륵",  color: "#0891B2" },
          { text: "휘익~",   color: "#059669" },
          { text: "슝!",     color: "#2563EB" },
          { text: "휘리릭",  color: "#7C3AED" },
        ],
      },
      type: [
        { text: "타닥타닥", color: "#7C3AED" },
        { text: "탁탁",     color: "#2563EB" },
        { text: "톡톡",     color: "#D97706" },
        { text: "다다닥",   color: "#059669" },
        { text: "타다닥",   color: "#DC2626" },
        { text: "딸깍딸깍", color: "#DB2777" },
        { text: "또각또각", color: "#7C3AED" },
        { text: "토독토독", color: "#0891B2" },
      ],
    },
  };

  // 擬音語の書体（言語ごとに、その文字が入っている書体を指定する）
  const ONOMA_FONT = {
    en: "'Hiragino Kaku Gothic Pro', 'Meiryo', 'Noto Sans JP', sans-serif",
    ja: "'Hiragino Kaku Gothic Pro', 'Meiryo', 'Noto Sans JP', sans-serif",
    ko: "'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif",
  };

  // Chrome の表示言語から、擬音語の既定の言語を決める
  function defaultOnomaLang() {
    const ui = chrome.i18n.getUILanguage();
    if (ui.startsWith('ja')) return 'ja';
    if (ui.startsWith('ko')) return 'ko';
    return 'en';
  }

  const DEFAULT_EXCLUDED_URLS = [
    { value: 'https://payment.dmm.com/receipt/issue/', isRegex: false },
    { value: 'https://peatix\\.com/user/\\d+/payout_details/', isRegex: true },
    { value: 'https://clientweb.e-tax.nta.go.jp/', isRegex: false },
    { value: 'https://invoice.borndigital.jp/genpdf/', isRegex: false },
  ];

  // ── 設定 ─────────────────────────────────────
  const settings = {
    lang:       defaultOnomaLang(),
    color:      'light',
    allTrigs:   true,
    trigClick:  true,
    trigDrag:   true,
    trigWheel:  true,
    trigTyping: true,
  };

  // ── ユーティリティ ────────────────────────────
  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function strokeColor() {
    return settings.color === 'dark' ? '#fff' : '#000';
  }

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function pickAbove(rectTop, rectBottom) {
    const canGoAbove = rectTop > 40;
    const canGoBelow = rectBottom < window.innerHeight - 40;
    if (canGoAbove && canGoBelow) return Math.random() < 0.5;
    return canGoAbove;
  }

  // ── 擬音を画面に出す ──────────────────────────
  function spawnOnoma(x, y, p, kind, sizeOverride) {
    const rot  = (Math.random() * 20 - 10) + 'deg';
    const size = sizeOverride || (kind === 'click' ? '26px' : kind === 'drag' ? '18px' : kind === 'wheel' ? '24px' : '22px');
    const anim = prefersReducedMotion()
      ? (kind === 'click' ? 'kachapo-fade 1.1s' : kind === 'drag' ? 'kachapo-fade 0.9s' : 'kachapo-fade 1.0s')
      : (kind === 'click' ? 'kachapo-click 1.1s' : kind === 'drag' ? 'kachapo-drag 0.9s' : kind === 'wheel' ? 'kachapo-wheel 1.0s' : 'kachapo-type 1.0s');
    const dur  = kind === 'click' ? 1150 : kind === 'drag' ? 950 : 1050;

    const el = document.createElement('div');
    // スクリーンリーダーでの利用は想定しないが、読み上げの邪魔はしない
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y - 10}px;
      color: ${p.color};
      font-family: ${ONOMA_FONT[settings.lang] || ONOMA_FONT.en};
      font-weight: 700;
      font-size: ${size};
      -webkit-text-stroke: 1px ${strokeColor()};
      paint-order: stroke fill;
      pointer-events: none;
      z-index: 2147483647;
      white-space: nowrap;
      letter-spacing: 0.03em;
      transform: rotate(${rot});
      --rot: ${rot};
      animation: ${anim} ease-out forwards;
    `;
    el.lang = settings.lang;
    el.textContent = p.text;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), dur);
  }

  // ── キャレット座標を取得（input / textarea） ───
  function getCaretCoords(el) {
    const rect   = el.getBoundingClientRect();
    const cs     = window.getComputedStyle(el);
    const mirror = document.createElement('div');

    ['font', 'fontSize', 'fontFamily', 'fontWeight', 'letterSpacing',
     'lineHeight', 'textTransform', 'wordSpacing',
     'paddingTop', 'paddingLeft', 'paddingRight', 'paddingBottom',
     'borderLeftWidth', 'borderRightWidth', 'borderTopWidth', 'borderBottomWidth',
     'boxSizing',
    ].forEach(p => { mirror.style[p] = cs[p]; });

    mirror.style.cssText += `
      position: fixed;
      visibility: hidden;
      white-space: pre-wrap;
      word-wrap: break-word;
      width: ${rect.width}px;
      left: ${rect.left}px;
      top: ${rect.top}px;
      overflow: hidden;
    `;

    const pos = el.selectionEnd ?? el.selectionStart ?? 0;
    mirror.textContent = (el.value ?? '').slice(0, pos);

    const caret = document.createElement('span');
    caret.textContent = '​';
    mirror.appendChild(caret);
    document.body.appendChild(mirror);

    const cr = caret.getBoundingClientRect();
    document.body.removeChild(mirror);

    return {
      x: Math.min(cr.left + 2, rect.right - 4),
      y: Math.max(cr.top,      rect.top   + 4),
    };
  }

  // ── 入力可能要素かどうか ──────────────────────
  function isTypable(el) {
    if (!el) return false;
    if (el.tagName === 'TEXTAREA') return true;
    if (el.tagName === 'INPUT') {
      const t = (el.type || 'text').toLowerCase();
      return ['text', 'search', 'email', 'url', 'password', 'number', 'tel'].includes(t);
    }
    return false;
  }

  // ── キーボードで押せる要素かどうか（Enter / Space）──
  function isKeyPressable(el, key) {
    if (!el) return false;
    const tag  = el.tagName;
    const role = (el.getAttribute('role') || '').toLowerCase();
    const isButton = role === 'button' || tag === 'BUTTON' || tag === 'SUMMARY' ||
      (tag === 'INPUT' && ['button', 'submit', 'reset', 'image'].includes((el.type || '').toLowerCase()));
    const isLink = !isButton && ((tag === 'A' && el.hasAttribute('href')) || role === 'link');
    if (isButton) return key === 'Enter' || key === ' ';
    if (isLink)   return key === 'Enter';
    return false;
  }

  // ── @keyframes 注入 ───────────────────────────
  // 1.7.0 以前のアニメーション名。更新前の content.js がタブに残って擬音語を
  // 出し続けても見えないよう、最初から最後まで透明なアニメーションで上書きする
  const LEGACY_ANIMATIONS = ['kp-click', 'kp-drag', 'kp-wheel', 'kp-type', 'kp-fade'];

  function injectStyles() {
    const id = 'kachapo-keyframes';
    // すでにあれば中身を差し替える（更新で内容が変わっていても新しいものにする）
    const s  = document.getElementById(id) || document.createElement('style');
    s.id = id;
    s.textContent = LEGACY_ANIMATIONS.map(name => `
      @keyframes ${name} {
        from, to { opacity:0; }
      }`).join('') + `
      @keyframes kachapo-click {
        0%   { opacity:0; transform:scale(0.4) rotate(var(--rot)); }
        15%  { opacity:1; transform:scale(1.3)  rotate(var(--rot)); }
        55%  { opacity:1; transform:scale(1.0)  rotate(var(--rot)); }
        100% { opacity:0; transform:scale(0.85) translateY(-22px) rotate(var(--rot)); }
      }
      @keyframes kachapo-drag {
        0%   { opacity:0; transform:scale(0.5) rotate(var(--rot)); }
        20%  { opacity:0.9; transform:scale(1.08) rotate(var(--rot)); }
        65%  { opacity:0.75; transform:scale(1.0) rotate(var(--rot)); }
        100% { opacity:0; transform:scale(0.8) translateY(-12px) rotate(var(--rot)); }
      }
      @keyframes kachapo-wheel {
        0%   { opacity:0; transform:scale(0.5) rotate(var(--rot)); }
        18%  { opacity:1; transform:scale(1.2) rotate(var(--rot)); }
        60%  { opacity:0.85; transform:scale(1.0) rotate(var(--rot)); }
        100% { opacity:0; transform:scale(0.8) translateY(-16px) rotate(var(--rot)); }
      }
      @keyframes kachapo-type {
        0%   { opacity:0; transform:scale(0.5) rotate(var(--rot)); }
        18%  { opacity:1; transform:scale(1.15) rotate(var(--rot)); }
        55%  { opacity:0.85; transform:scale(1.0) rotate(var(--rot)); }
        100% { opacity:0; transform:scale(0.8) translateY(-14px) rotate(var(--rot)); }
      }
      /* 動きを減らす設定のとき：拡大・移動をせず、その場で現れて消える */
      @keyframes kachapo-fade {
        0%   { opacity:0; transform:rotate(var(--rot)); }
        15%  { opacity:1; transform:rotate(var(--rot)); }
        70%  { opacity:1; transform:rotate(var(--rot)); }
        100% { opacity:0; transform:rotate(var(--rot)); }
      }
    `;
    // 古い @keyframes より後ろに置き、同じ名前なら新しい定義が勝つようにする
    (document.head || document.documentElement).appendChild(s);
  }

  // ── 状態管理 ──────────────────────────────────
  let mouseIsDown      = false;
  let hasDragged       = false;
  let dragThrottle     = 0;
  let selThrottle      = 0;
  let typeThrottle     = 0;
  let wheelThrottle    = 0;
  let lastMoveX        = 0;
  let lastMoveY        = 0;
  let lastMouseDownTime = 0;

  const DRAG_INTERVAL  = 280;
  const DRAG_MIN_DIST  = 12;
  const SEL_INTERVAL   = 320;
  const TYPE_INTERVAL  = 220;
  const WHEEL_INTERVAL = 200;

  // ── 設定の変更を反映 ──────────────────────────
  function onStorageChanged(changes) {
    if (changes['kp-lang'])     settings.lang     = changes['kp-lang'].newValue;
    if (changes['kp-color'])    settings.color    = changes['kp-color'].newValue;
    if (changes['kp-all-trig']) settings.allTrigs = changes['kp-all-trig'].newValue === 'on';
    if (changes['kp-trig-click'])  settings.trigClick  = changes['kp-trig-click'].newValue;
    if (changes['kp-trig-drag'])   settings.trigDrag   = changes['kp-trig-drag'].newValue;
    if (changes['kp-trig-wheel'])  settings.trigWheel  = changes['kp-trig-wheel'].newValue;
    if (changes['kp-trig-typing']) settings.trigTyping = changes['kp-trig-typing'].newValue;
  }

  // ── 除外URL確認 + 初期化 ──────────────────────
  // 更新前の擬音語を隠すため、除外URLのページでも @keyframes は入れておく
  injectStyles();

  chrome.storage.local.get(
    ['kp-excluded-urls', 'kp-lang', 'kp-color', 'kp-all-trig', 'kp-trig-click', 'kp-trig-drag', 'kp-trig-wheel', 'kp-trig-typing'],
    (result) => {
      if (signal.aborted) return;
      const excluded = result['kp-excluded-urls'] ?? DEFAULT_EXCLUDED_URLS;
      const href = window.location.href;
      if (excluded.some(e => {
        if (typeof e === 'string') return href.startsWith(e);
        try {
          return e.isRegex ? new RegExp(e.value).test(href) : href.startsWith(e.value);
        } catch { return false; }
      })) return;

      if (result['kp-lang'])     settings.lang     = result['kp-lang'];
      if (result['kp-color'])    settings.color    = result['kp-color'];
      if (result['kp-all-trig']) settings.allTrigs = result['kp-all-trig'] === 'on';
      if (result['kp-trig-click']  !== undefined) settings.trigClick  = result['kp-trig-click'];
      if (result['kp-trig-drag']   !== undefined) settings.trigDrag   = result['kp-trig-drag'];
      if (result['kp-trig-wheel']  !== undefined) settings.trigWheel  = result['kp-trig-wheel'];
      if (result['kp-trig-typing'] !== undefined) settings.trigTyping = result['kp-trig-typing'];

      storageOnChanged.addListener(onStorageChanged);

      // ── mousedown ─────────────────────────────
      listen('mousedown', (e) => {
        const now   = Date.now();
        const isDbl = now - lastMouseDownTime < 500;
        lastMouseDownTime = now;
        mouseIsDown = true;
        hasDragged  = false;
        lastMoveX   = e.clientX;
        lastMoveY   = e.clientY;
        if (settings.allTrigs && settings.trigClick) {
          spawnOnoma(e.clientX, e.clientY, pick(ONOMA[settings.lang].click), 'click', isDbl ? '38px' : null);
        }
      });

      // ── mousemove ─────────────────────────────
      listen('mousemove', (e) => {
        if (!mouseIsDown || e.buttons === 0) return;
        const dx   = e.clientX - lastMoveX;
        const dy   = e.clientY - lastMoveY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const now  = Date.now();
        if (dist < DRAG_MIN_DIST || now - dragThrottle < DRAG_INTERVAL) return;
        hasDragged   = true;
        dragThrottle = now;
        lastMoveX    = e.clientX;
        lastMoveY    = e.clientY;
        if (settings.allTrigs && settings.trigDrag) {
          spawnOnoma(e.clientX, e.clientY, pick(ONOMA[settings.lang].drag), 'drag');
        }
      });

      // ── selectionchange ───────────────────────
      listen('selectionchange', () => {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed) return;
        if (mouseIsDown && !hasDragged) return;
        const now = Date.now();
        if (now - selThrottle < SEL_INTERVAL) return;
        selThrottle = now;
        const range = sel.getRangeAt(0);
        const r     = range.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return;
        if (settings.allTrigs && settings.trigDrag) {
          const above = pickAbove(r.top, r.bottom);
          const sy    = above
            ? r.top    - 8 - Math.random() * 16
            : r.bottom + 8 + Math.random() * 16;
          const sx    = r.right + (Math.random() * 20 - 10);
          spawnOnoma(sx, sy, pick(ONOMA[settings.lang].drag), 'drag');
        }
        if (mouseIsDown) hasDragged = true;
      });

      // ── mouseup ───────────────────────────────
      listen('mouseup', (e) => {
        if (hasDragged && settings.allTrigs && settings.trigClick) {
          spawnOnoma(e.clientX, e.clientY, pick(ONOMA[settings.lang].click), 'click');
        }
        mouseIsDown = false;
        hasDragged  = false;
      });

      // ── wheel ─────────────────────────────────
      listen('wheel', (e) => {
        if (!settings.allTrigs || !settings.trigWheel) return;
        const now = Date.now();
        if (now - wheelThrottle < WHEEL_INTERVAL) return;
        wheelThrottle = now;
        const dir  = e.deltaY > 0 ? 'down' : 'up';
        const list = ONOMA[settings.lang].wheel[dir];
        const x    = e.clientX + (Math.random() * 60 - 30);
        const y    = e.clientY + (Math.random() * 60 - 30);
        spawnOnoma(x, y, pick(list), 'wheel');
      }, { passive: true });

      // ── keydown ───────────────────────────────
      listen('keydown', (e) => {
        if (!settings.allTrigs) return;
        if (e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt' || e.key === 'Meta') return;
        if (e.ctrlKey || e.altKey || e.metaKey) return;

        const active = document.activeElement;

        // チェックボックス・ラジオボタンのキーボード操作
        if (active) {
          const t = (active.type || '').toLowerCase();
          const isCheckbox = t === 'checkbox';
          const isRadio    = t === 'radio';
          const isArrow    = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key);
          if ((isCheckbox && e.key === ' ') || (isRadio && (e.key === ' ' || isArrow))) {
            if (!settings.trigClick) return;
            const rect = active.getBoundingClientRect();
            spawnOnoma(
              rect.left + rect.width  / 2 + (Math.random() * 20 - 10),
              rect.top  + rect.height / 2,
              pick(ONOMA[settings.lang].click),
              'click'
            );
            return;
          }

          // ボタン・リンクのキーボード操作
          if (isKeyPressable(active, e.key)) {
            if (!settings.trigClick || e.repeat) return;
            const rect = active.getBoundingClientRect();
            spawnOnoma(
              rect.left + rect.width  / 2 + (Math.random() * 20 - 10),
              rect.top  + rect.height / 2,
              pick(ONOMA[settings.lang].click),
              'click'
            );
            return;
          }
        }

        // テキスト入力欄のキーボード操作
        if (!isTypable(active)) return;
        const navKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
                         'Home', 'End', 'PageUp', 'PageDown', 'Tab'];
        if (navKeys.includes(e.key)) return;
        if (!settings.trigTyping) return;
        const now = Date.now();
        if (now - typeThrottle < TYPE_INTERVAL) return;
        typeThrottle = now;
        const coords = getCaretCoords(active);
        const rect   = active.getBoundingClientRect();
        const above  = pickAbove(rect.top, rect.bottom);
        const ty     = above
          ? rect.top    - 8 - Math.random() * 16
          : rect.bottom + 8 + Math.random() * 16;
        const tx     = coords.x + (Math.random() * 40 - 20);
        spawnOnoma(tx, ty, pick(ONOMA[settings.lang].type), 'type');
      });
    }
  );
})();
