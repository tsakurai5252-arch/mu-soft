// menu-zukan.js v1.0c MU-SOFTカスタマイズ版
// 図鑑関連の機能のみを抜き出したコード

// ▼ 図鑑ボタン・モーダルのCSSスタイルを適用 ▼
const zukanStyle = document.createElement('style');
zukanStyle.textContent = `
  .breadcrumb-zukan-btn {
    margin-left: auto;
    padding: clamp(2px, 0.6vw, 4px) clamp(8px, 1.8vw, 12px);
    border: 1px solid #d4a017;
    border-radius: 999px;
    background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
    color: #7c5800;
    font-size: clamp(10px, 2.4vw, 12px);
    font-weight: bold;
    cursor: pointer;
    white-space: nowrap;
    transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
  }

  .breadcrumb-zukan-btn:hover {
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
    transform: translateY(-1px);
    box-shadow: 0 3px 10px rgba(180, 138, 30, 0.25);
  }

  /* パンくずリストがないページ用の固定ボタン配置 */
  .breadcrumb-zukan-btn.is-floating {
    position: fixed;
    right: clamp(12px, 3vw, 20px);
    bottom: clamp(12px, 3vw, 20px);
    z-index: 1000;
    margin-left: 0;
    padding: clamp(6px, 1.8vw, 9px) clamp(11px, 3vw, 16px);
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.22);
  }

  html.dark-mode .breadcrumb-zukan-btn {
    background: linear-gradient(135deg, #3a3114 0%, #524214 100%);
    color: #fde68a;
    border-color: #b48a1e;
  }

  /* 図鑑表示中の背面スクロール・タッチ貫通防止 */
  html.sz-locked,
  body.sz-locked {
    overflow: hidden !important;
    overscroll-behavior: none !important;
  }

  /* ▼ 季節画像図鑑モーダル ▼ */
  .sz-backdrop {
    position: fixed;
    inset: 0;
    z-index: 100030;
    display: none;
    align-items: center;
    justify-content: center;
    padding: clamp(8px, 3vw, 20px);
    background: rgba(15, 23, 42, 0.68);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    touch-action: none;
    overscroll-behavior: contain;
  }
  .sz-backdrop.is-open {
    display: flex;
  }
  .sz-modal {
    position: relative;
    width: min(760px, 100%);
    max-height: 86dvh;
    overflow-y: auto;
    overflow-x: hidden;
    padding: clamp(12px, 3.2vw, 24px);
    border-radius: clamp(14px, 3vw, 22px);
    border: 1px solid rgba(255, 255, 255, 0.7);
    background:
      radial-gradient(circle at top right, rgba(251, 191, 36, 0.14), transparent 42%),
      radial-gradient(circle at bottom left, rgba(56, 189, 248, 0.12), transparent 45%),
      linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
    color: #1f2937;
    box-shadow: 0 24px 60px rgba(2, 6, 23, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.9);
    overscroll-behavior: contain;
    touch-action: pan-y;
    -webkit-overflow-scrolling: touch;
    animation: szModalIn 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  }
  @keyframes szModalIn {
    from {
      opacity: 0;
      transform: translateY(10px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  .sz-head {
    position: sticky;
    top: calc(clamp(12px, 3.2vw, 24px) * -1);
    z-index: 2;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: clamp(6px, 2vw, 12px);
    margin: calc(clamp(12px, 3.2vw, 24px) * -1) calc(clamp(12px, 3.2vw, 24px) * -1) 14px;
    padding: clamp(12px, 2.8vw, 18px) clamp(12px, 3.2vw, 24px);
    border-bottom: 1px solid rgba(148, 163, 184, 0.25);
    background: rgba(255, 255, 255, 0.88);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }
  .sz-title-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .sz-title {
    margin: 0;
    font-size: clamp(14px, 3.8vw, 20px);
    font-weight: 800;
    letter-spacing: 0.02em;
    background: linear-gradient(90deg, #0f172a 0%, #0369a1 65%, #b45309 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .sz-badge {
    padding: 2px 8px;
    border-radius: 999px;
    font-size: clamp(9px, 2.2vw, 11px);
    font-weight: 700;
    color: #92400e;
    background: #fef3c7;
    border: 1px solid #fcd34d;
  }
  .sz-actions {
    display: flex;
    align-items: center;
    gap: clamp(5px, 1.5vw, 8px);
    flex-shrink: 0;
  }
  .sz-complete-mark {
    display: none;
    align-items: center;
    gap: 4px;
    padding: clamp(3px, 1.1vw, 6px) clamp(7px, 2vw, 11px);
    border-radius: 999px;
    border: 1px solid #f59e0b;
    background: linear-gradient(135deg, #fef08a 0%, #f59e0b 100%);
    color: #451a03;
    font-size: clamp(9px, 2.3vw, 11.5px);
    font-weight: 800;
    line-height: 1;
    white-space: nowrap;
    box-shadow: 0 2px 8px rgba(245, 158, 11, 0.35);
  }
  .sz-complete-mark.is-visible {
    display: inline-flex;
  }
  .sz-btn {
    padding: clamp(4px, 1.3vw, 7px) clamp(8px, 2.4vw, 13px);
    border: 1px solid #cbd5e1;
    border-radius: 999px;
    background: #ffffff;
    color: #1f2937;
    font-size: clamp(10px, 2.5vw, 12px);
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.16s ease;
    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);
  }
  .sz-btn:hover {
    background: #f1f5f9;
    transform: translateY(-1px);
  }
  .sz-btn#szCloseBtn {
    background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
    border-color: #0369a1;
    color: #ffffff;
  }
  .sz-btn#szCloseBtn:hover {
    filter: brightness(1.06);
  }
  .sz-section-title {
    margin: 18px 0 10px;
    font-size: clamp(11px, 3vw, 14px);
    font-weight: 700;
    color: #1e293b;
    border-left: 4px solid #0284c7;
    padding: 2px 0 2px 10px;
    background: linear-gradient(90deg, rgba(2, 132, 199, 0.08), transparent);
    border-radius: 0 6px 6px 0;
  }
  .sz-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(clamp(125px, 36vw, 185px), 1fr));
    gap: clamp(8px, 2.2vw, 13px);
  }
  .sz-card {
    position: relative;
    padding: clamp(8px, 2.4vw, 13px);
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background: #ffffff;
    text-align: center;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
    transition: transform 0.18s ease, box-shadow 0.18s ease;
  }
  .sz-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 22px rgba(15, 23, 42, 0.1);
  }
  .sz-card.is-found {
    background: linear-gradient(160deg, #fffbeb 0%, #fef3c7 100%);
    border-color: #f59e0b;
    box-shadow: 0 6px 18px rgba(245, 158, 11, 0.18);
  }
  .sz-card.is-normal {
    background: linear-gradient(160deg, #f0f9ff 0%, #e0f2fe 100%);
    border-color: #7dd3fc;
  }
  .sz-card:not(.is-found):not(.is-normal) {
    border-style: dashed;
    border-color: #cbd5e1;
    background: #f8fafc;
  }
  .sz-thumb {
    width: clamp(48px, 14vw, 74px);
    height: clamp(48px, 14vw, 74px);
    object-fit: contain;
    margin: 0 auto 8px;
    display: block;
    filter: drop-shadow(0 4px 8px rgba(15, 23, 42, 0.12));
  }
  .sz-mystery {
    width: clamp(48px, 14vw, 74px);
    height: clamp(48px, 14vw, 74px);
    margin: 0 auto 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: rgba(148, 163, 184, 0.14);
    font-size: clamp(24px, 7vw, 40px);
    font-weight: 800;
    color: #94a3b8;
    line-height: 1;
  }
  .sz-name {
    font-size: clamp(10px, 2.8vw, 13.5px);
    font-weight: 700;
    margin-bottom: 4px;
    word-break: break-word;
  }
  .sz-meta {
    font-size: clamp(9px, 2.3vw, 11px);
    color: #475569;
    line-height: 1.45;
    word-break: break-word;
  }

  /* ダークモード対応 */
  html.dark-mode .sz-modal {
    border-color: rgba(148, 163, 184, 0.25);
    background:
      radial-gradient(circle at top right, rgba(245, 158, 11, 0.16), transparent 45%),
      linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
    color: #f1f5f9;
  }
  html.dark-mode .sz-head {
    background: rgba(15, 23, 42, 0.88);
    border-bottom-color: rgba(148, 163, 184, 0.2);
  }
  html.dark-mode .sz-title {
    background: linear-gradient(90deg, #f8fafc 0%, #7dd3fc 60%, #fde68a 100%);
    -webkit-background-clip: text;
    background-clip: text;
  }
  html.dark-mode .sz-badge {
    background: rgba(180, 138, 30, 0.25);
    color: #fde68a;
    border-color: rgba(251, 191, 36, 0.45);
  }
  html.dark-mode .sz-complete-mark {
    background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    border-color: #fde68a;
    color: #fffbeb;
  }
  html.dark-mode .sz-btn {
    background: #1e293b;
    color: #e2e8f0;
    border-color: #475569;
  }
  html.dark-mode .sz-section-title {
    color: #e2e8f0;
    border-left-color: #38bdf8;
    background: linear-gradient(90deg, rgba(56, 189, 248, 0.14), transparent);
  }
  html.dark-mode .sz-card {
    background: #1e293b;
    border-color: #334155;
  }
  html.dark-mode .sz-card.is-found {
    background: linear-gradient(160deg, #3a2e10 0%, #4d3b12 100%);
    border-color: #f59e0b;
  }
  html.dark-mode .sz-card.is-normal {
    background: linear-gradient(160deg, #0c2d48 0%, #103b5e 100%);
    border-color: #38bdf8;
  }
  html.dark-mode .sz-meta {
    color: #cbd5e1;
  }

  @media (max-width: 480px) {
    .sz-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media print {
    .sz-backdrop,
    .breadcrumb-zukan-btn {
      display: none !important;
    }
  }
`;
document.head.appendChild(zukanStyle);

// ▼ 季節画像図鑑の記録管理 ▼
const ZUKAN_STORAGE_KEY = 'osaiSeasonZukanV1';
const ZUKAN_RARE_ITEMS = [
  { id: 'winter05', title: 'クリスマス特別画像', file: '../winter05.png', hint: '12月25日に出現', message: 'メリークリスマス！特別なひとときを。' },
  { id: 'winter02', title: '大晦日の冬画像', file: '../winter02.png', hint: '12月31日に出現', message: '大晦日に現れる、特別な冬の画像です。' },
  { id: 'winter04', title: 'おせち画像', file: '../winter04.png', hint: '1月1日に出現', message: 'おせちです。お正月にぴったりですね。' },
  { id: 'summer02', title: '柏餅画像', file: '../summer02.png', hint: '5月5日に出現', message: '端午の節句ということで、柏餅です。' },
  { id: 'tsukimi', title: 'お月見画像', file: '../tsukimi.png', hint: '9月25日に出現', message: 'お月見の季節ですね。' },
  { id: 'winter03', title: '春分の末土画像', file: '../winter03.png', hint: '3月の最終土曜日に出現', message: '3月の最終土曜日だけに現れる、特別な画像です。' }
];
const ZUKAN_NORMAL_ITEMS = [
  { id: 'spring', title: '春', file: '../spring.png', hint: '3月～4月の通常画像', message: '春の季節に表示される基本の季節画像です。' },
  { id: 'leaf', title: '夏', file: '../summer.png', hint: '5月～8月の通常画像', message: '夏の季節に表示される基本の季節画像です。' },
  { id: 'momiji', title: '秋', file: '../higanbana.png', hint: '9月～10月の通常画像', message: '秋の季節に表示される基本の季節画像です。' },
  { id: 'winter', title: '冬', file: '../winter.png', hint: '12月～2月の通常画像', message: '冬の季節に表示される基本の季節画像です。' }
];

const loadZukanRecords = () => {
  try {
    const raw = localStorage.getItem(ZUKAN_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    return parsed;
  } catch (err) {
    return {};
  }
};

const saveZukanRecords = (rec) => {
  try {
    localStorage.setItem(ZUKAN_STORAGE_KEY, JSON.stringify(rec));
  } catch (err) {}
};

let zukanRecords = loadZukanRecords();

const normalizeZukanFileName = (fileName) => String(fileName || '').replace(/^(\.\.\/)+/, '');

const recordZukanByFile = (fileName) => {
  const target = normalizeZukanFileName(fileName);
  const item = ZUKAN_RARE_ITEMS.find((it) => normalizeZukanFileName(it.file) === target);
  if (!item) return;
  const prev = zukanRecords[item.id];
  zukanRecords[item.id] = {
    firstFoundAt: prev && prev.firstFoundAt ? prev.firstFoundAt : new Date().toISOString(),
    count: (prev && prev.count ? prev.count : 0) + 1
  };
  saveZukanRecords(zukanRecords);
};

const formatZukanDate = (isoStr) => {
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return '記録あり';
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
};

// ▼ 当日がレア季節画像の日かどうかを判定（記録用） ▼
const getHiddenSeasonFile = (date) => {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if (m === 12 && d === 25) return 'winter05.png';
  if (m === 12 && d === 31) return 'winter02.png';
  if (m === 1 && d === 1) return 'winter04.png';
  if (m === 5 && d === 5) return 'summer02.png';
  if (m === 9 && d === 25) return 'tsukimi.png';
  if (m === 3) {
    const lastDay = new Date(y, 2, 31);
    const lastSaturday = 31 - ((lastDay.getDay() + 1) % 7);
    if (d === lastSaturday) return 'winter03.png';
  }
  return null;
};

const isSeasonZukanTopPage = () => document.getElementById('top-page') !== null;

const setZukanModalOpen = (open) => {
  const backdrop = document.getElementById('seasonZukanBackdrop');
  if (!backdrop) return;
  backdrop.classList.toggle('is-open', open);
  document.documentElement.classList.toggle('sz-locked', open);
  document.body.classList.toggle('sz-locked', open);
};

const renderZukanModal = (isTopPage) => {
  const backdrop = document.getElementById('seasonZukanBackdrop');
  if (!backdrop) return;
  const base = '';
  const rareGrid = backdrop.querySelector('#szRareGrid');
  const normalGrid = backdrop.querySelector('#szNormalGrid');
  const countEl = backdrop.querySelector('#szFoundCount');
  const completeMarkEl = backdrop.querySelector('#szCompleteMark');

  const foundTotal = ZUKAN_RARE_ITEMS.filter((item) => {
    const rec = zukanRecords && typeof zukanRecords === 'object' ? zukanRecords[item.id] : null;
    return rec && typeof rec.count === 'number' && rec.count > 0;
  }).length;
  const isCompleted = foundTotal >= ZUKAN_RARE_ITEMS.length;

  if (countEl) {
    countEl.textContent = `発見 ${foundTotal} / ${ZUKAN_RARE_ITEMS.length}`;
  }
  if (completeMarkEl) {
    completeMarkEl.classList.toggle('is-visible', isCompleted);
  }

  if (rareGrid) {
    rareGrid.innerHTML = ZUKAN_RARE_ITEMS.map((item, idx) => {
      const rec = zukanRecords && typeof zukanRecords === 'object' ? zukanRecords[item.id] : null;
      const count = rec && typeof rec.count === 'number' ? rec.count : 0;
      const found = count > 0;
      const no = String(idx + 1).padStart(2, '0');
      const dateText = rec && rec.firstFoundAt ? formatZukanDate(rec.firstFoundAt) : '記録あり';
      const fileName = normalizeZukanFileName(item.file);
      return `
        <div class="sz-card ${found ? 'is-found' : ''}">
          ${found
            ? `<img class="sz-thumb" src="${base}${fileName}" alt="${item.title}">`
            : `<div class="sz-mystery" aria-label="未発見">?</div>`}
          <div class="sz-name">No.${no} ${found ? item.title : '?????'}</div>
          <div class="sz-meta">
            ${found
              ? `${item.message}<br>初発見: ${dateText} / ${count}回`
              : `?????<br>条件: ${item.hint}`}
          </div>
        </div>
      `;
    }).join('');
  }

  if (normalGrid) {
    normalGrid.innerHTML = ZUKAN_NORMAL_ITEMS.map((item, idx) => {
      const no = String(idx + 1).padStart(2, '0');
      const fileName = normalizeZukanFileName(item.file);
      return `
        <div class="sz-card is-normal">
          <img class="sz-thumb" src="${base}${fileName}" alt="${item.title}">
          <div class="sz-name">通常${no} ${item.title}</div>
          <div class="sz-meta">${item.message}<br>${item.hint}</div>
        </div>
      `;
    }).join('');
  }
};

const ensureZukanModal = (isTopPage) => {
  if (document.getElementById('seasonZukanBackdrop')) return;
  const backdrop = document.createElement('div');
  backdrop.className = 'sz-backdrop';
  backdrop.id = 'seasonZukanBackdrop';
  backdrop.innerHTML = `
    <div class="sz-modal" role="dialog" aria-modal="true" aria-labelledby="szModalTitle">
      <div class="sz-head">
        <div class="sz-title-wrap">
          <h2 class="sz-title" id="szModalTitle">季節画像 図鑑</h2>
          <p>v1.0c</p>
          <span class="sz-badge" id="szFoundCount">発見 0 / 6</span>
        </div>
        <div class="sz-actions">
          <span class="sz-complete-mark" id="szCompleteMark" title="全レア季節画像をコンプリート">★ COMPLETE</span>
          <button type="button" class="sz-btn" id="szResetBtn">記録リセット</button>
          <button type="button" class="sz-btn" id="szCloseBtn">閉じる</button>
        </div>
      </div>
      <h3 class="sz-section-title">レア季節画像（発見コレクション）</h3>
      <div class="sz-grid" id="szRareGrid"></div>
      <h3 class="sz-section-title">通常季節画像（いつでも閲覧可能）</h3>
      <div class="sz-grid" id="szNormalGrid"></div>
      <center><p>最終更新: 2026.12.27</p></center>
    </div>
  `;
  document.body.appendChild(backdrop);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) setZukanModalOpen(false);
  });
  backdrop.querySelector('#szCloseBtn').addEventListener('click', () => {
    setZukanModalOpen(false);
  });
  backdrop.querySelector('#szResetBtn').addEventListener('click', () => {
    if (!window.confirm('図鑑の発見記録をすべて削除しますか？')) return;
    zukanRecords = {};
    saveZukanRecords(zukanRecords);
    renderZukanModal(isSeasonZukanTopPage());
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      setZukanModalOpen(false);
    }
  });
};

// 外部（menu.jsの三点リーダー内ボタンなど）から図鑑を開くための関数
window.openSeasonZukan = () => {
  const isTopPage = isSeasonZukanTopPage();
  ensureZukanModal(isTopPage);
  renderZukanModal(isTopPage);
  const backdrop = document.getElementById('seasonZukanBackdrop');
  if (backdrop) {
    setZukanModalOpen(true);
  }
};

// ▼ 初期化：モーダル作成・記録処理・図鑑ボタンの配置 ▼
const initSeasonZukan = () => {
  const isTopPage = isSeasonZukanTopPage();

  // 当日がレア季節画像の日なら発見記録を保存
  const hiddenFile = getHiddenSeasonFile(new Date());
  if (hiddenFile) {
    recordZukanByFile(hiddenFile);
  }

  ensureZukanModal(isTopPage);
  renderZukanModal(isTopPage);

  if (typeof zukanBtn !== 'undefined' && zukanBtn) {
    zukanBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      window.openSeasonZukan();
    });
  }
};

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initSeasonZukan, { once: true });
} else {
  initSeasonZukan();
}