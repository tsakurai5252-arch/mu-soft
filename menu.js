// menu.js バージョン261222-releasePM7
// 共通メニューのCSSスタイルを適用
const menuStyle = document.createElement('style');
menuStyle.textContent = `
        @font-face {
            font-family: 'HG正楷書体PRO', 'HGSeikaishotaiPRO';
            src: url('https://tsakurai5252-arch.github.io/my-page/HGRSKP.TTF') format('truetype');
            font-weight: bold;
        }

        @font-face {
            font-family: 'HGSeikaishotaiPRO';
            src: url('https://tsakurai5252-arch.github.io/my-page/HGRSKP.TTF') format('truetype');
            font-weight: bold;
        }

        @font-face {
            font-family: 'French';
            src: url('https://tsakurai5252-arch.github.io/my-page/FRSCRIPT.TTF') format('truetype');
            font-weight: bold;
        }

        @font-face {
            font-family: 'HGP行書体';
            src: url('https://tsakurai5252-arch.github.io/my-page/HGRGY.TTC') format('truetype');
            font-weight: bold;
        }

        @font-face {
            font-family: 'MS P明朝';
            src: url('https://tsakurai5252-arch.github.io/my-page/msmincho.ttc') format('truetype');
            font-weight: bold;
        }

        @font-face {
            font-family: 'MS PMincho';
            src: url('https://tsakurai5252-arch.github.io/my-page/msmincho.ttc') format('truetype');
            font-weight: bold;
        }


        @font-face {
            font-family: 'POP';
            src: url('https://tsakurai5252-arch.github.io/my-page/HGRPP1.TTC') format('truetype');
            font-weight: bold;
        }

/* ▼ 追加: カスタムプロパティ（デザイン可変用の設定） ▼ */
  :root {
    /* フォント設定 */
    --common-font-family: inherit;
    --toc-font-family: 'HG正楷書体PRO', 'HGSeikaishotaiPRO', 'MS PMincho', 'MS P明朝', 'Hiragino Mincho ProN', serif;
    
    /* カラー設定 */
    --menu-bg-color: #FFFFFF;
    --menu-text-color: #000000;
    --dropdown-bg-color: #ffffff;
    --dropdown-hover-bg: #f5f7fa;
    --accent-color: #0056b3;
    --border-color: #eaeaea;

    /* ▼ ダークモード切り替え用の配色（ここはライトモード時の値） ▼ */
    --panel-bg: #f8f9fa;
    --panel-hover-bg: #e2e6ea;
    --text-color: #333333;
    --text-muted: #6c757d;
    --text-disabled: #999999;
    --btn-bg: #f0f0f0;
    --btn-border: #cccccc;
    --btn-hover-bg: #f0f0f0;
    --switch-off-bg: #cccccc;
  }

  /* ▼ ダークモード（メニュー部分だけに適用） ▼
     三点リーダー内のスイッチでONにすると <html> に dark-mode クラスが付く。
     配色の切り替えは「メニューバー（ドロップダウン・展開パネルを含む）」と「右上のメニューボタン」の中だけ。
     ページ本体・パンくずリストの配色には影響しない。 */
  html.dark-mode .common-header-bar,
  html.dark-mode .float-menu-btn {
    --menu-bg-color: #1f2023;
    --menu-text-color: #e8e8e8;
    --dropdown-bg-color: #2a2c31;
    --dropdown-hover-bg: #363940;
    --accent-color: #7db3ff;
    --border-color: #3b3e45;
    --panel-bg: #2a2c31;
    --panel-hover-bg: #3d4048;
    --text-color: #e6e6e6;
    --text-muted: #a0a4ab;
    --text-disabled: #777b83;
    --btn-bg: #34373d;
    --btn-border: #4a4e56;
    --btn-hover-bg: #3d4048;
    --switch-off-bg: #5a5e66;
  }
/* ▼ ダークモード時：ページ本体 ▼ */
.dark-mode body {
    color: #ffffff;
    background-color: #000000;
}

html.dark-mode .common-header-bar {
    color: var(--text-color);
}

/* ▼ その他のすべての枠や要素に適用（.dark-modeから始める書き方） ▼ */
.dark-mode div,
.dark-mode section,
.dark-mode article,
.dark-mode header,
.dark-mode footer,
.dark-mode .card,
.dark-mode .box {
    background-color: #1a1a1a;
    color: #ffffff;
    border-color: #333333;
}

/* メニュー内だけゴシック体に統一 */
.common-header-bar,
.common-header-bar *,
.float-menu-btn,
.float-menu-btn * {
    font-family:  'HG正楷書体PRO', 'HGSeikaishotaiPRO', 'MS PMincho', 'MS P明朝', 'Hiragino Mincho ProN',
                 "Yu Gothic", "YuGothic",
                 "Meiryo", "メイリオ",
                 sans-serif !important;
}

/* メニュー内の日付だけ明朝体 */
.common-header-bar time,
.common-header-bar .date,
.common-header-bar .datetime,
.common-header-bar .post-date,
.common-header-bar .entry-date,
.common-header-bar .published,
.common-header-bar .updated,
.float-menu-btn time,
.float-menu-btn .date,
.float-menu-btn .datetime,
.float-menu-btn .post-date,
.float-menu-btn .entry-date,
.float-menu-btn .published,
.float-menu-btn .updated {
    font-family: "Yu Mincho", "YuMincho",
                 "MS PMincho", "ＭＳ Ｐ明朝",
                 serif !important;
}

  /* ▼ 画面幅に合わせた自動縮小用の変数 ▼
     --fit        : ロゴ・目次・日付・三点リーダー等の縮小率（JSが 0.5～1 で自動設定）
     --fit-links  : ページリンク群だけの縮小率（縮小表示で2行目に出るとき用。JSが自動設定）
     *-base       : 縮小率1のときの基準サイズ（画面幅ごとに下のメディアクエリで切り替え） */
  .common-header-bar {
    --fit: 1;
    --fit-links: 1;
    --fl: calc(var(--fit) * var(--fit-links));
    --logo-base: 35px;
    --fs-toc-base: 14px;
    --pad-toc-y-base: 6px;
    --pad-toc-x-base: 10px;
    --fs-date-base: 13px;
    --icon-base: 40px;
    --fs-ell-base: 20px;
    --pad-ell-x-base: 12px;
    --gap-main-base: 24px;
    --gap-info-base: 12px;
    --gap-nav-base: 12px;
    --fs-link-base: 13px;
  }

/* 枠線や背景の枠指定だけを打ち消す場合 */
  .common-header-bar img,
  .back-to-top img {
    border: none !important;
    outline: none !important;
    background: transparent !important;
    padding: 0 !important;
  }

  /* ▼ 追加: スムーズなスクロールと、固定メニューの下に隠れないための余白設定 ▼ */
  html {
    scroll-behavior: smooth;
    scroll-padding-top: 70px; 
    font-family: var(--common-font-family);
  }

  /* メニューバー：追従させず、ページと一緒にスクロールする（パンくずリストを引き込まない）
     z-index により、ドロップダウンなどは常にパンくずリストより前面に表示される */
  .common-header-bar {
    background-color: var(--menu-bg-color);
    padding: 12px 20px;
    margin: 0;
    box-shadow: none !important;
    border-bottom: 1px solid var(--border-color);
    position: relative;
    z-index: 100;
    width: 100%;
    box-sizing: border-box;

/* リンクの文字サイズには、さらに明確な下限を設定 */
.page-link-item,
.page-link-current,
.links-open-btn,
.links-current-chip {
  font-size: max(11px, calc(var(--fs-link-base) * var(--fl)));
  }
}


  /* 追従OFF時は通常のstatic配置にする */
  .common-header-bar.static-position {
    position: static !important;
  }

  .common-nav-list {
    max-width: 100%;
    width: 100%;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(var(--gap-nav-base) * var(--fit));
    list-style: none;
    padding: 0;
    box-sizing: border-box;
    position: relative;
  }

  .header-main-group {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
    gap: calc(var(--gap-main-base) * var(--fit));
  }

/* ロゴを含むヘッダー内のメイン領域 */
.common-header-main {
  display: flex;
  align-items: center;
}

/* ロゴ画像 */
.header-logo {
  display: block;
  width: auto;
  height: auto;
  max-height: 35px;
  object-fit: contain;
  object-position: center;
  flex-shrink: 0;
  align-self: center;
}
  
  .header-logo:hover {
    transform: scale(1.05);
  }

  .common-nav-link {
    text-decoration: none;
    font-size: 14px;
    font-weight: bold;
    padding: 6px 10px;
    border-radius: 6px;
    white-space: nowrap;
    position: relative;
    transition: color 0.3s ease, opacity 0.3s ease;
  }

  /* リンクのホバー時に下線が伸びるアニメーション */
  .common-nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 10%;
    width: 80%;
    height: 2px;
    background-color: currentColor;
    transform: scaleX(0);
    transform-origin: center;
    transition: transform 0.3s ease;
  }

  .common-nav-link:hover::after {
    transform: scaleX(1);
  }
  
  .common-nav-link:hover {
    opacity: 0.7;
  }

  .header-copyright {
    font-size: 12px;
    white-space: nowrap;
    margin: 0;
  }

  /* 日付・画像・三点リーダーのグループ（ロゴ・目次と同じ行の右端） */
  .header-info-group {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: nowrap;   /* 日付・画像・三点リーダーは必ず同じ行に並べる */
    gap: calc(var(--gap-info-base) * var(--fit));
  }

  /* 日付と季節の画像（サイズは縮小率に連動） */
  .seasonal-date {
    font-size: calc(var(--fs-date-base) * var(--fit));
    margin-left: calc(6px * var(--fit));
    white-space: nowrap;
    vertical-align: middle;
  }
  .seasonal-img {
    height: calc(var(--icon-base) * var(--fit));
    width: auto;
    vertical-align: middle;
  }
  .seasonal-note {
    white-space: nowrap;
  }
  /* 下限まで縮小しても収まらない超極端な幅：日付の文字だけ隠す（画像は残す） */
  .common-header-bar.header-compact .seasonal-date {
    display: none;
  }

  /* 600px以下：日付の注記（大会当日など）を日付の下に積み、横幅を節約する */
  @media (max-width: 600px) {
    .seasonal-date {
      text-align: right;
      line-height: 1.25;
    }
    .seasonal-note {
      display: block;
    }
  }

  /* ▼ 年末年始の挨拶（1/1～1/7：謹賀新年／12/31：年末の挨拶）▼
     ・通常表示（901px以上）：ページリンク群の左に「挨拶＋詳細...ボタン」を表示（.header-greeting-group）
       ※ 幅が足りないときはJSが header に greeting-in-menu クラスを付け、三点リーダー内へ移す
     ・スマホ（900px以下）：三点リーダーのメニュー先頭に格納（.ellipsis-greeting） */
  .common-header-bar {
    --greeting-newyear-color: #c62828;
    --greeting-yearend-color: var(--accent-color);
  }
  html.dark-mode .common-header-bar {
    --greeting-newyear-color: #ff8a80;
  }

  /* ヘッダー内（ページリンク群の左）の挨拶＋詳細ボタン */
  .header-greeting-group {
    display: none;
    align-items: center;
    flex-shrink: 0;
    gap: calc(8px * var(--fit));
    margin-left: auto;
    white-space: nowrap;
  }
  /* 挨拶があるときは、右へ寄せる余白を挨拶側に持たせ、リンク群のすぐ左に並べる */
  .header-greeting-group + .links-collapsed-bar .page-links-container {
    margin-left: calc(12px * var(--fit));
  }
  .common-header-bar.links-collapsed .header-greeting-group + .links-collapsed-bar {
    margin-left: calc(12px * var(--fit));
  }
  .seasonal-greeting {
    font-size: calc(var(--fs-date-base) * var(--fit));
    white-space: nowrap;
  }
  .seasonal-greeting .greeting-title {
    font-weight: bold;
    margin-right: 0.6em;
  }
  .seasonal-greeting.is-newyear { color: var(--greeting-newyear-color); }
  .seasonal-greeting.is-yearend { color: var(--greeting-yearend-color); font-weight: bold; }

  /* 「詳細...」ボタン（色はメニューと同一：背景・文字・枠・ホバー） */
  .greeting-detail-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    background: transparent;   /* 背景は透明＝ヘッダー（メニュー）の色そのまま */
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: calc(2px * var(--fit)) calc(10px * var(--fit));
    font-size: calc(var(--fs-link-base) * var(--fit));
    font-weight: bold;
    line-height: 1.4;
    color: var(--menu-text-color);
    cursor: pointer;
    white-space: nowrap;
    transition: background-color 0.2s ease, color 0.2s ease;
  }
  .greeting-detail-btn:hover {
    background: var(--dropdown-hover-bg);
    color: var(--accent-color);
  }

  /* 三点リーダーメニュー内の挨拶 */
  .ellipsis-greeting {
    display: none;
    box-sizing: border-box;
    padding: 8px 16px 10px;
    margin: 0 0 6px;
    border-bottom: 1px solid var(--border-color);
    text-align: center;
    font-size: 12px;
    line-height: 1.5;
    color: var(--text-color);
    word-break: auto-phrase;   /* 文節で折り返す（非対応ブラウザは通常の折り返し） */
    text-wrap: balance;
  }
  .ellipsis-greeting .greeting-title {
    display: block;
    margin-bottom: 2px;
    font-size: 15px;
    font-weight: bold;
    letter-spacing: 0.15em;
  }
  .ellipsis-greeting.is-newyear .greeting-title { color: var(--greeting-newyear-color); }
  .ellipsis-greeting.is-yearend { color: var(--greeting-yearend-color); font-weight: bold; }
  /* 三点リーダーメニュー内では、メニュー項目（.ellipsis-item）と同じ色にする */
  .ellipsis-greeting .greeting-detail-btn {
    display: flex;
    margin: 6px auto 0;
    font-size: 12px;
    padding: 2px 12px;
    background: transparent;   /* 背景は透明＝メニューの色そのまま */
    color: var(--text-color);
  }
  .ellipsis-greeting .greeting-detail-btn:hover {
    background: var(--dropdown-hover-bg);
    color: var(--accent-color);
  }

  @media (min-width: 901px) {
    .common-header-bar:not(.greeting-in-menu) .header-greeting-group { display: inline-flex; }
  }
  @media (max-width: 900px) {
    .ellipsis-greeting { display: block; }
  }
  .common-header-bar.greeting-in-menu .ellipsis-greeting { display: block; }
  @media (max-width: 350px) {
    .ellipsis-greeting { font-size: 11px; padding: 6px 12px 8px; }
    .ellipsis-greeting .greeting-title { font-size: 13px; }
    .ellipsis-greeting .greeting-detail-btn { font-size: 11px; }
  }

  /* 「詳細...」を押したときに表示される吹き出し（背景は暗くしない。メニューと同じ配色） */
  .greeting-bubble {
    --gb-bg: var(--dropdown-bg-color);
    --gb-text: var(--text-color);
    --gb-border: var(--border-color);
    display: none;
    position: fixed;
    z-index: 10000;
    box-sizing: border-box;
    padding: 10px 14px;
    background: var(--gb-bg);
    color: var(--gb-text);
    border: 1px solid var(--gb-border);
    border-radius: 10px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
    font-size: 13px;
    line-height: 1.6;
    text-align: left;
    word-break: auto-phrase;
    cursor: pointer;
  }
  .greeting-bubble.show { display: block; }
  /* 吹き出しの「しっぽ」（ボタンの方を向く三角形。位置はJSが --arrow-left で指定） */
  .greeting-bubble::before {
    content: '';
    position: absolute;
    top: -7px;
    left: var(--arrow-left, 20px);
    width: 12px;
    height: 12px;
    margin-left: -6px;
    background: var(--gb-bg);
    border-top: 1px solid var(--gb-border);
    border-left: 1px solid var(--gb-border);
    transform: rotate(45deg);
  }
  html.dark-mode .greeting-bubble {
    --gb-bg: #2a2c31;
    --gb-text: #e6e6e6;
    --gb-border: #3b3e45;
  }

  /* ▼ 狭い画面（スマホ・ガラケー）で、ロゴ・目次と日付・季節画像が収まらないとき ▼
     JSが header に date-in-menu クラスを付けると、
       ・日付（注記を含む）はヘッダーから消えて、三点リーダーメニューの先頭に「日付＋季節画像」として表示される
         （季節画像はヘッダーにも残したまま）
       ・ロゴ・目次は中央揃えになる（左・中央・右の3列：左は空き、右は季節画像と三点リーダー）
     それでも収まらない極端な幅では、JSが season-in-menu クラスを付け、季節画像もヘッダーから消して三点リーダー内だけにする */
  .ellipsis-datebox {
    display: none;
    align-items: center;
    justify-content: center;
    gap: 8px;
    box-sizing: border-box;
    padding: 8px 16px;
    margin: 0 0 6px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-color);
    font-size: 13px;
    line-height: 1.4;
    text-align: center;
    white-space: nowrap;
  }
  /* 目次ボタンが右寄りで、右側に余白が足りないとき：メニューの右端を目次ボタンの右端に合わせて左向きに開く */
  .toc-menu.open-left { left: auto; right: 0; }
  .ellipsis-datebox .ellipsis-season-img {
    height: 32px;
    width: auto;
    flex-shrink: 0;
  }
  @media (max-width: 900px) {
    .common-header-bar.date-in-menu .seasonal-date { display: none; }
    .common-header-bar.date-in-menu.season-in-menu #seasonal-icon { display: none !important; }
    .common-header-bar.date-in-menu .ellipsis-datebox { display: flex; }
    /* ロゴ・目次は行全体の中央、三点リーダーは右端（同じ行・同じ位置に重ねて置く）。
       中央では三点リーダーと重なってしまう極端な幅では、JSが logo-left クラスを付けて元の左寄せに戻す */
    .common-header-bar.date-in-menu:not(.logo-left) .header-main-group {
      grid-column: 1 / -1;
      justify-self: center;
      justify-content: center;
    }
    .common-header-bar.date-in-menu:not(.logo-left) .header-info-group {
      grid-column: 1 / -1;
      justify-self: end;
    }
  }
  @media (max-width: 350px) {
    .ellipsis-datebox { font-size: 12px; padding: 6px 12px; }
    .ellipsis-datebox .ellipsis-season-img { height: 26px; }
  }

  /* ▼三点リーダーの左側にある角丸の枠▼ */
  .page-links-container {
    display: flex;
    align-items: center;
    gap: calc(8px * var(--fl));
    margin-left: auto;
    box-sizing: border-box;   /* max-width:100% に余白・枠線を含め、親からはみ出さないようにする */
    background-color: var(--panel-bg);
    border: 1px solid var(--border-color);
    padding: calc(4px * var(--fl)) calc(8px * var(--fl));
    border-radius: 20px;
  }

  .page-link-item {
    text-decoration: none;
    font-size: calc(var(--fs-link-base) * var(--fl));
    font-weight: bold;
    color: var(--text-color);
    padding: calc(4px * var(--fl)) calc(10px * var(--fl));
    border-radius: 12px;
    transition: background-color 0.2s ease, color 0.2s ease;
    white-space: nowrap;
  }

  .page-link-item:hover {
    background-color: var(--panel-hover-bg);
    color: var(--accent-color);
  }

  /* 現在地を示すテキスト用のスタイル */
  .page-link-current {
    font-size: calc(var(--fs-link-base) * var(--fl));
    font-weight: bold;
    color: var(--accent-color);
    background-color: var(--panel-hover-bg);
    padding: calc(4px * var(--fl)) calc(10px * var(--fl));
    border-radius: 12px;
    white-space: nowrap;
  }

  .page-link-item.coming-soon {
    color: var(--text-disabled);
    cursor: not-allowed;
    background-color: transparent;
  }

  /* ▼ 目次・三点リーダードロップダウン共通 ▼ */
  .toc-dropdown, .ellipsis-dropdown {
    position: relative;
  }

  .toc-btn, .ellipsis-btn {
    background: none;
    border: none;
    font-size: calc(var(--fs-toc-base) * var(--fit));
    font-weight: bold;
    cursor: pointer;
    padding: calc(var(--pad-toc-y-base) * var(--fit)) calc(var(--pad-toc-x-base) * var(--fit));
    border-radius: 6px;
    transition: background-color 0.2s ease, color 0.2s ease;
    display: flex;
    align-items: center;
    gap: 4px;
    font-family: var(--toc-font-family);
    white-space: nowrap;   /* 「目／次」のように途中で折り返さない */
    flex-shrink: 0;
  }

  .ellipsis-btn {
    font-size: calc(var(--fs-ell-base) * var(--fit));
    padding: 0 calc(var(--pad-ell-x-base) * var(--fit));
  }

  .toc-btn:hover, .ellipsis-btn:hover {
    background-color: var(--btn-hover-bg);
  }

  /* アニメーション付きドロップダウンメニュー */
  .toc-menu, .ellipsis-menu {
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    position: absolute;
    right: 0;
    top: calc(100% + 10px);
    background: var(--dropdown-bg-color);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.12);
    padding: 8px 0;
    z-index: 200;
    width: max-content;
    min-width: 100%;
    box-sizing: border-box;
    transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s ease;
  }

  /* jsで .show クラスが付与されたら表示する */
  .toc-menu.show, .ellipsis-menu.show {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .toc-item, .ellipsis-item {
    display: block;
    padding: 10px 20px;
    text-decoration: none;
    color: var(--text-color);
    font-size: 14px;
    font-family: var(--toc-font-family);
    transition: background-color 0.2s ease, padding-left 0.2s ease;
  }

  .toc-item:hover, .ellipsis-item:hover {
    background-color: var(--dropdown-hover-bg);
    padding-left: 24px;
    color: var(--accent-color);
  }

  /* ▼ スライドスイッチ用のCSSスタイル ▼ */
  .device-switch-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 20px;
    font-size: 14px;
    color: var(--text-color);
    cursor: default;
    user-select: none;
  }

  .device-switch-container:hover {
    background-color: transparent;
    padding-left: 20px;
    color: var(--text-color);
  }

  /* スイッチ群（ダークモード／PC版表示）の区切り線 */
  .switch-section {
    border-top: 1px solid var(--border-color);
    margin-top: 6px;
    padding-top: 2px;
  }

  .switch {
    position: relative;
    display: inline-block;
    width: 44px;
    height: 24px;
    margin-left: 12px;
  }

  .switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .slider {
    position: absolute;
    cursor: pointer;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: var(--switch-off-bg);
    transition: .3s;
    border-radius: 24px;
  }

  .slider:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    transition: .3s;
    border-radius: 50%;
  }

  input:checked + .slider {
    background-color: var(--accent-color);
  }

  input:checked + .slider:before {
    transform: translateX(20px);
  }

  /* TOPに戻るボタンのコンテナ（右下に固定） */
  .back-to-top {
    position: fixed;
    bottom: 30px;
    right: 30px;
    z-index: 1000;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.4s ease, visibility 0.4s ease, transform 0.4s ease;
    animation: floatSlow 2s ease-in-out infinite;
  }

  .back-to-top.show-btn {
    opacity: 1;
    visibility: visible;
  }

  .back-to-top img {
    display: block;
    filter: drop-shadow(0px 8px 12px rgba(0, 0, 0, 0.3));
    transition: filter 0.3s ease;
  }

  .back-to-top:hover {
    animation: floatFast 2.0s ease-in-out infinite;
    transform: scale(1.7);
  }

  .back-to-top:hover img {
    filter: drop-shadow(0px 12px 20px rgba(0, 0, 0, 0.4));
  }

  @keyframes floatSlow {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }

  @keyframes floatFast {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-16px); }
  }

  /* スマホ向け対応 */
  @media (max-width: 900px) {
    .common-header-bar {
      padding: 10px 15px;
      /* 縮小表示の基準サイズ */
      --logo-base: 28px;
      --fs-toc-base: 12px;
      --pad-toc-y-base: 4px;
      --pad-toc-x-base: 8px;
      --gap-main-base: 12px;
      --gap-info-base: 8px;
      --fl: var(--fit-links);
    }
    /* 1行目：ロゴ・目次（左）＋ 日付・画像・三点リーダー（右） ／ 2行目：ページリンク（中央揃え） */
    .common-nav-list { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: 8px; row-gap: 8px; padding: 0; }
    .header-main-group { grid-column: 1; grid-row: 1; min-width: 0; justify-content: flex-start; }
    .header-info-group { grid-column: 2; grid-row: 1; justify-self: end; }
    .page-links-container { grid-column: 1 / -1; grid-row: 2; justify-self: center; }
    /* 目次は左端、三点リーダーは右端を基準に開く（画面外にはみ出さない） */
    .toc-menu, .ellipsis-menu { max-width: calc(100vw - 30px); }
    .toc-menu { left: 0; right: auto; }
    .ellipsis-menu { right: 0; left: auto; }

    .page-links-container {
      width: 100%;
      justify-content: space-around;
      padding: 4px 8px;
      gap: 8px;
      overflow-x: auto;
    }
    
    .back-to-top img {
      width: 60%;
      height: auto;
      margin-left: auto;
    }
    .back-to-top {
      right: 15px;
      bottom: 15px;
      text-align: right;
    }

    #wrapper, #banner, .contentmain {
      width: 100% !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
      padding-left: 10px !important;
      padding-right: 10px !important;
      border-left: none !important;
      border-right: none !important;
    }

    .leftcontent, .rightcontent, 
    .leftcolumn, .rightcolumn {
      width: 100% !important;
      float: none !important;
      border-left: none !important;
      padding-left: 0 !important;
      padding-right: 0 !important;
      text-align: left !important;
      box-sizing: border-box;
    }

    #wrapper img, .contentmain img, .leftcontent img, .rightcontent img, .leftcolumn img, .rightcolumn img {
      max-width: 100% !important;
      height: auto !important;
    }

    /* 追従機能がONの時のみ、縮小時に折りたたむ */
    .common-header-bar.sticky-enabled .header-right-group,
    .common-header-bar.sticky-enabled .breadcrumb-container {
      max-height: 0;
      opacity: 0;
      overflow: hidden;
      visibility: hidden;
      transition: max-height 0.4s ease, opacity 0.3s ease, margin 0.3s ease, visibility 0.3s ease;
      flex-direction: column;
      width: 100%;
      margin: 0;
      padding: 0;
      border: none;
    }

    /* 追従ONで展開されている時のアニメーション */
    .common-header-bar.sticky-enabled.is-expanded .header-right-group,
    .common-header-bar.sticky-enabled.is-expanded .breadcrumb-container {
      max-height: 500px;
      opacity: 1;
      visibility: visible;
      overflow: visible;
      margin-top: 10px;
      padding: 4px 8px;
      border: 1px solid #eaeaea;
      background-color: #f8f9fa;
      border-radius: 20px;
    }

    .common-header-bar.static-position .header-right-group,
    .common-header-bar.static-position .breadcrumb-container {
      display: flex !important;
      max-height: none !important;
      opacity: 1 !important;
      visibility: visible !important;
      overflow: visible !important;
    }

    .common-header-bar.static-position .mobile-menu-toggle {
      display: none !important;
    }

    .page-links-container {
      display: flex !important;
      flex-direction: row !important;
      flex-wrap: nowrap !important;
      overflow-x: auto !important;
      width: auto !important;
      max-width: 100% !important;
      margin-left: auto !important;
      margin-right: auto !important;   /* ページリンク群は中央揃え */
      justify-content: flex-start !important;
      padding: calc(4px * var(--fl)) calc(8px * var(--fl)) !important;
      gap: calc(8px * var(--fl)) !important;
      -webkit-overflow-scrolling: touch;
    }

    /* 文字サイズ・余白は縮小率（--fit / --fit-links）に連動。折り返す前にJSが自動で縮小する */
    .page-link-item, .page-link-current {
      font-size: calc(var(--fs-link-base) * var(--fl)) !important;
      padding: calc(4px * var(--fl)) calc(10px * var(--fl)) !important;
      white-space: nowrap !important;
      flex-shrink: 0;
    }

    #seasonal-icon {
      display: flex !important;
      justify-content: flex-end;
      margin: 0;
    }

    .common-header-bar.sticky-enabled .mobile-menu-toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #f0f0f0;
      border: 1px solid #ccc;
      border-radius: 4px;
      padding: 6px 10px;
      font-size: 14px;
      font-weight: bold;
      cursor: pointer;
      margin-left: 8px;
    }
  }

  /* ▼ ページリンク群の折りたたみ ▼
     文字を縮小の下限まで小さくしても枠に収まらないとき、JSが header に links-collapsed クラスを付ける。
     すると「現在のページ名」と「開く」ボタンだけを表示し、押すと背景が暗くなってリンク一覧が展開される。 */
  .links-collapsed-bar {
    display: contents;   /* 通常時は枠を作らず、中のリンク群がそのまま並ぶ */
  }
  .links-current-chip,
  .links-open-btn {
    display: none;
  }

  .common-header-bar.links-collapsed .links-collapsed-bar {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
    gap: calc(8px * var(--fl));
    margin-left: auto;
    position: relative;   /* 展開パネルの基準位置 */
    box-sizing: border-box;
    background-color: var(--panel-bg);
    border: 1px solid var(--border-color);
    border-radius: 20px;
    padding: calc(4px * var(--fl)) calc(8px * var(--fl));
  }

  /* 現在開いているページ（折りたたみ中も表示。現在地がリンク群にないページでは空なので非表示） */
  .common-header-bar.links-collapsed .links-current-chip {
    display: inline-block;
    font-size: calc(var(--fs-link-base) * var(--fl));
    font-weight: bold;
    color: var(--accent-color);
    background-color: var(--panel-hover-bg);
    padding: calc(4px * var(--fl)) calc(10px * var(--fl));
    border-radius: 12px;
    white-space: nowrap;
  }
  .common-header-bar.links-collapsed .links-current-chip:empty {
    display: none;
  }

  /* 展開ボタン */
  .common-header-bar.links-collapsed .links-open-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 3.4em;
    background: var(--btn-bg);
    border: 1px solid var(--btn-border);
    border-radius: 12px;
    padding: calc(4px * var(--fl)) calc(10px * var(--fl));
    font-family: inherit;
    font-size: calc(var(--fs-link-base) * var(--fl));
    font-weight: bold;
    cursor: pointer;
    white-space: nowrap;
    color: var(--text-color);
  }

  /* 折りたたみ中：リンク群は通常は隠す（!important で900px以下の表示指定より優先） */
  .common-header-bar.links-collapsed .page-links-container {
    display: none !important;
  }

  /* 「開く」を押したとき：展開ボタンの下にリンク一覧をパネルとして表示（背景は暗くなる） */
  .common-header-bar.links-collapsed.links-menu-open .page-links-container {
    display: flex !important;
    flex-direction: column !important;
    flex-wrap: nowrap !important;
    grid-column: auto;
    grid-row: auto;
    position: absolute;
    top: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%);
    width: max-content !important;
    max-width: calc(100vw - 30px) !important;
    margin: 0 !important;
    max-height: 70vh;
    overflow-x: hidden !important;
    overflow-y: auto !important;
    background-color: var(--dropdown-bg-color);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.3);
    padding: 8px !important;
    gap: 4px !important;
    z-index: 300;
  }
  .common-header-bar.links-collapsed.links-menu-open .page-link-item,
  .common-header-bar.links-collapsed.links-menu-open .page-link-current {
    display: block;
    text-align: center;
    font-size: 14px !important;
    padding: 10px 12px !important;
    white-space: normal !important;
  }

  /* 縮小表示（2行）では、折りたたみバーも2行目の中央に置く */
  @media (max-width: 900px) {
    .common-header-bar.links-collapsed .links-collapsed-bar {
      grid-column: 1 / -1;
      grid-row: 2;
      justify-self: center;
      margin: 0;
    }
  }

  @media (max-width: 350px) {
    /* 1行目（ロゴ・目次＋日付・画像・三点リーダー）用の基準サイズ。足りなければJSがさらに自動縮小 */
    .common-header-bar {
      --logo-base: 24px;
      --fs-date-base: 11px;
      --icon-base: 28px;
      --gap-main-base: 8px;
      --gap-info-base: 4px;
      --pad-ell-x-base: 6px;
    }
  }

  @media (min-width: 901px) {
    .mobile-menu-toggle {
      display: none !important;
    }
  }

  .menu-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.4);
    z-index: 99;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s ease, visibility 0.3s ease;
  }
  .menu-overlay.show {
    opacity: 1;
    visibility: visible;
  }

  /* メニュー・パンくずリストが画面外になったとき、右上にフェード表示するメニュー展開用ボタン */
  .float-menu-btn {
    position: fixed;
    top: 12px;
    right: 12px;
    z-index: 98;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    background-color: var(--dropdown-bg-color);
    color: var(--text-color);
    border: 1px solid var(--btn-border);
    border-radius: 24px;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
    font-family: inherit;
    font-size: 13px;
    font-weight: bold;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-8px);
    transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease, background-color 0.2s ease, color 0.2s ease;
  }
  .float-menu-btn.show {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
  .float-menu-btn:hover {
    background-color: var(--dropdown-hover-bg);
    color: var(--accent-color);
  }
  .float-menu-icon {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .float-menu-icon span {
    display: block;
    width: 16px;
    height: 2px;
    background-color: currentColor;
    border-radius: 1px;
  }

  /* 右上ボタンから展開したとき：メニューバーを画面上部に固定表示（背景は暗くなる） */
  .common-header-bar.float-open {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3) !important;
    animation: menuDrop 0.3s ease;
  }
  @keyframes menuDrop {
    from { transform: translateY(-100%); opacity: 0; }
    to   { transform: translateY(0);     opacity: 1; }
  }

.breadcrumb-container {
    background-color: var(--panel-bg);
    border-bottom: 1px solid var(--border-color);
    padding: 4px 20px;
    font-size: 10px;
    line-height: 1.2;
    position: relative;
    z-index: 0; /* 最背面：ヘッダー・メニュー・オーバーレイなど他の要素が被ったら常にそちらが上に来る */
    overflow: hidden; /* はみ出し防止 */
    --breadcrumb-overlap-right: 0px;
  }

  .breadcrumb-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    flex-wrap: nowrap; /* 改行しない */
    gap: 6px;
    white-space: nowrap; /* 項目内の改行も防ぐ */
    min-width: 0;
    max-width: calc(100% - var(--breadcrumb-overlap-right));
  }

  .breadcrumb-item {
    flex-shrink: 1; /* 必要に応じて縮める */
    min-width: 0; /* flex内の縮小を許可 */
  }

  .breadcrumb-item + .breadcrumb-item::before {
    content: ">";
    color: var(--text-muted);
    margin-right: 6px;
  }

  .breadcrumb-item a {
    color: var(--accent-color);
    text-decoration: none;
    display: inline-block;
    max-width: 100%;
    vertical-align: bottom;
  }

  .breadcrumb-item a:hover {
    text-decoration: underline;
  }

  .breadcrumb-item.active {
    color: var(--text-color);
    font-weight: bold;
  }

  /* 文字サイズを下げても収まらない・上に要素が重なる場合の省略状態 */
  .breadcrumb-container.is-truncated .breadcrumb-item {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .breadcrumb-container.is-truncated .breadcrumb-item a,
  .breadcrumb-container.is-truncated .breadcrumb-item.active {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* 幅が狭くなったときの段階的な文字サイズ縮小 */
  @media (max-width: 768px) {
    .breadcrumb-container {
      padding: 4px 12px;
      font-size: 9.5px;
    }

    .breadcrumb-list {
      gap: 5px;
    }

    .breadcrumb-item + .breadcrumb-item::before {
      margin-right: 5px;
    }
  }

  @media (max-width: 480px) {
    .breadcrumb-container {
      font-size: 9px;
    }
  }

/* ▼ パンくずリスト：ダークモード ▼ */
html.dark-mode .breadcrumb-container {
    background-color: #1f2023;
    color: #e6e6e6;
    border-color: #3b3e45;
}

html.dark-mode .breadcrumb-container .breadcrumb-list,
html.dark-mode .breadcrumb-container .breadcrumb-item,
html.dark-mode .breadcrumb-container .breadcrumb-item.active {
    color: #e6e6e6;
}

html.dark-mode .breadcrumb-container .breadcrumb-item a {
    color: #7db3ff;
}

html.dark-mode .breadcrumb-container .breadcrumb-item a:hover {
    color: #a8ccff;
}

/* トップページ専用の無効状態 */
.dark-mode-setting .is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

#darkModeNotice {
  font-size: 12px;
  color: #888;
}

#darkModeNotice[hidden] {
  display: none;
}

.dark-mode-disabled-text {
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
  cursor: default;
}

/* ▼ 右端ツール：拡大鏡・ページ内検索（右端に張り付くタブ型ボタン） ▼
   縦位置はJSが「TOPに戻るボタン」の実寸から計算し、その真上に拡大鏡、さらにその上に検索を積む。
   ページ本体に zoom をかけても大きさ・位置が変わらないよう <html> 直下に置いている。
   背景の濃さ(--ui-bg)は、背後のコンテンツ量に応じてJSが 1.0～0.3 の間で大きく変える。 */
.float-tool-btn {
  position: fixed;
  right: 0;
  bottom: 100px;
  z-index: 100001;
  width: 46px;
  height: 54px;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  border: 1px solid #c8ccd2;
  border-right: 0;
  border-radius: 14px 0 0 14px;
  background: var(--ui-bg, #ffffff);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  color: #333333;
  font-family: inherit;
  cursor: pointer;
  box-shadow: -3px 4px 14px rgba(0, 0, 0, 0.22);
  -webkit-tap-highlight-color: transparent;

  opacity: 0;
  visibility: hidden;
  transform: translateX(100%);
  transition: opacity 0.3s ease, visibility 0.3s ease,
              transform 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.1),
              background-color 0.3s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.float-tool-btn.show {
  opacity: 1;
  visibility: visible;
  transform: none;
}

.float-tool-btn.show:hover {
  box-shadow: -4px 6px 18px rgba(0, 0, 0, 0.3);
}

.float-tool-btn.show:active {
  transform: translateX(2px);
}

.float-tool-btn:focus-visible,
.float-zoom-opt:focus-visible,
.float-search-step:focus-visible,
.float-search-clear:focus-visible,
.float-search-input:focus-visible {
  outline: 3px solid #7db3ff;
  outline-offset: 2px;
}

.float-tool-btn svg {
  width: 22px;
  height: 22px;
  display: block;
  pointer-events: none;
  filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.95));
  transition: transform 0.35s ease;
}

.float-tool-label {
  font-size: 10px;
  font-weight: bold;
  line-height: 1;
  letter-spacing: 0.04em;
  pointer-events: none;
  text-shadow: 0 0 3px #fff, 0 0 3px #fff;
}

.float-tool-btn:hover svg {
  transform: scale(1.12);
}

/* 開いている間は色を反転して、状態が変わったことを伝える */
.float-tool-btn[aria-expanded="true"] {
  background: #0056b3;
  border-color: #0056b3;
  color: #ffffff;
}

.float-tool-btn[aria-expanded="true"] svg {
  transform: rotate(-12deg) scale(1.08);
  filter: none;
}

.float-tool-btn[aria-expanded="true"] .float-tool-label {
  text-shadow: none;
}

/* 100%以外のときだけ、現在の倍率をボタンの隅に表示 */
.float-zoom-badge {
  position: absolute;
  left: -10px;
  top: -8px;
  min-width: 20px;
  padding: 1px 5px;
  box-sizing: border-box;
  border-radius: 10px;
  background: #d9480f;
  color: #ffffff;
  font-size: 10px;
  font-weight: bold;
  line-height: 16px;
  text-align: center;
  pointer-events: none;
}

.float-zoom-badge:empty {
  display: none;
}

.float-tool-panel {
  position: fixed;
  right: 54px;
  bottom: 100px;
  z-index: 100002;
  max-width: calc(100vw - 62px);
  box-sizing: border-box;
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 1px solid #c8ccd2;
  border-radius: 14px;
  background: var(--ui-bg, #ffffff);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  color: #222222;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  transform-origin: bottom right;

  opacity: 0;
  visibility: hidden;
  transform: translateX(14px) scale(0.94);
  transition: opacity 0.22s ease, visibility 0.22s ease,
              transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1.1),
              background-color 0.3s ease;
}

.float-tool-panel.is-open {
  opacity: 1;
  visibility: visible;
  transform: none;
}

.float-zoom-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  font-size: 13px;
  font-weight: bold;
  white-space: nowrap;
  text-shadow: 0 0 4px #fff;
}

.float-zoom-current {
  font-weight: normal;
  font-size: 12px;
  color: #555b63;
}

.float-zoom-options {
  display: flex;
  gap: 6px;
}

.float-zoom-opt {
  min-width: 52px;
  margin: 0;
  padding: 9px 0;
  border: 1px solid #c8ccd2;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  color: inherit;
  font-family: inherit;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease,
              border-color 0.18s ease, transform 0.12s ease;
}

.float-zoom-opt:hover {
  background: rgba(0, 86, 179, 0.14);
}

.float-zoom-opt:active {
  transform: scale(0.94);
}

.float-zoom-opt[aria-pressed="true"] {
  background: #0056b3;
  border-color: #0056b3;
  color: #ffffff;
  font-weight: bold;
}

/* ページ内検索パネル */
.float-search-panel {
  width: 320px;
}

.float-search-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
}

.float-search-input {
  flex: 1;
  min-width: 0;
  box-sizing: border-box;
  height: 40px;
  margin: 0;
  padding: 0 34px 0 14px;
  border: 1px solid #c8ccd2;
  border-radius: 999px;
  background: #ffffff;
  color: #222222;
  font-family: inherit;
  font-size: 16px; /* 16px未満だとiPhoneで入力時に勝手に拡大されてしまう */
  -webkit-appearance: none;
  appearance: none;
}

.float-search-input::-webkit-search-cancel-button {
  display: none;
}

.float-search-clear {
  position: absolute;
  right: 6px;
  top: 50%;
  width: 28px;
  height: 28px;
  margin: 0;
  padding: 0;
  transform: translateY(-50%);
  border: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.12);
  color: #333333;
  font-size: 16px;
  line-height: 28px;
  text-align: center;
  cursor: pointer;
}

.float-search-clear[hidden] {
  display: none;
}

.float-search-count {
  flex: 1;
  font-size: 13px;
  font-weight: bold;
  white-space: nowrap;
  text-shadow: 0 0 4px #fff;
}

.float-search-step {
  width: 38px;
  height: 34px;
  margin: 0;
  padding: 0;
  border: 1px solid #c8ccd2;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  color: inherit;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.18s ease, transform 0.12s ease;
}

.float-search-step:hover {
  background: rgba(0, 86, 179, 0.14);
}

.float-search-step:active {
  transform: scale(0.92);
}

.float-search-step:disabled {
  opacity: 0.4;
  cursor: default;
}

/* 検索ヒットの強調表示 */
mark.pgsearch-hit {
  margin: 0;
  padding: 0;
  border-radius: 2px;
  background: #ffe45c;
  color: #111111;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.18);
}

mark.pgsearch-hit.is-current {
  background: #ff9632;
  outline: 2px solid #d9480f;
}

/* 三点リーダーメニュー内の「ページ内検索」ボタン */
.page-search-open-btn {
  margin: 0;
  padding: 4px 14px;
  border: 1px solid var(--btn-border);
  border-radius: 6px;
  background: var(--btn-bg);
  color: var(--text-color);
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
}

.page-search-open-btn:hover {
  background: var(--btn-hover-bg);
}

/* 目次から移動したとき、移動先のセクションを囲って点滅させる枠（0.5秒×4回＝2秒） */
.toc-flash-box {
  position: fixed;
  z-index: 99990;
  display: block;
  box-sizing: border-box;
  border: 3px solid #ff6b00 !important;
  border-radius: 8px;
  background: transparent !important;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.9), 0 0 14px 2px rgba(255, 107, 0, 0.65);
  pointer-events: none;
  animation: tocFlashBlink 0.5s ease-in-out 4;
}

@keyframes tocFlashBlink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.08; }
}

/* ダークモード */
html.dark-mode .float-tool-btn {
  background: var(--ui-bg, #2a2c31);
  color: #e8e8e8;
  border-color: #4a4e56;
  box-shadow: -3px 4px 14px rgba(0, 0, 0, 0.6);
}

html.dark-mode .float-tool-btn svg {
  filter: drop-shadow(0 0 2px rgba(0, 0, 0, 0.95));
}

html.dark-mode .float-tool-label,
html.dark-mode .float-zoom-head,
html.dark-mode .float-search-count {
  text-shadow: 0 0 4px #000;
}

html.dark-mode .float-tool-btn[aria-expanded="true"] {
  background: #7db3ff;
  border-color: #7db3ff;
  color: #111111;
}

html.dark-mode .float-tool-btn[aria-expanded="true"] svg {
  filter: none;
}

html.dark-mode .float-tool-btn[aria-expanded="true"] .float-tool-label {
  text-shadow: none;
}

html.dark-mode .float-tool-panel {
  background: var(--ui-bg, #1e2024);
  color: #e8e8e8;
  border-color: #4a4e56;
}

html.dark-mode .float-zoom-current {
  color: #a0a4ab;
}

html.dark-mode .float-zoom-opt,
html.dark-mode .float-search-step {
  background: rgba(40, 42, 48, 0.85);
  border-color: #4a4e56;
}

html.dark-mode .float-zoom-opt:hover,
html.dark-mode .float-search-step:hover {
  background: rgba(125, 179, 255, 0.2);
}

html.dark-mode .float-zoom-opt[aria-pressed="true"] {
  background: #7db3ff;
  border-color: #7db3ff;
  color: #111111;
}

html.dark-mode .float-search-input {
  background: #1f2023;
  color: #e8e8e8;
  border-color: #4a4e56;
}

html.dark-mode .float-search-clear {
  background: rgba(255, 255, 255, 0.18);
  color: #e8e8e8;
}

@media (max-width: 600px) {
  .float-tool-btn {
    width: 42px;
    height: 50px;
  }

  .float-search-panel {
    width: calc(100vw - 62px);
    max-width: 320px;
  }

  .float-zoom-opt {
    min-width: 46px;
  }
}

/* ▼ 部分拡大レンズ（拡大鏡パネルの「部分拡大」をオンにすると表示される丸いレンズ）▼
   ページの一部分だけを、レンズの中で 2～4 倍に拡大して見る。ドラッグ／矢印キーで動かせる。 */
.float-loupe-sep {
  height: 1px;
  margin: 2px 0;
  background: rgba(0, 0, 0, 0.14);
}

.float-loupe-head {
  align-items: center;
}

.float-loupe-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 4px 12px 4px 4px;
  border: 1px solid #c8ccd2;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  color: inherit;
  font-family: inherit;
  font-size: 12px;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.float-loupe-switch-knob {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #9aa0a8;
  transition: background-color 0.18s ease;
}

.float-loupe-switch[aria-checked='true'] {
  background: #0056b3;
  border-color: #0056b3;
  color: #ffffff;
  font-weight: bold;
}

.float-loupe-switch[aria-checked='true'] .float-loupe-switch-knob {
  background: #ffffff;
}

.float-loupe-switch:focus-visible {
  outline: 3px solid #7db3ff;
  outline-offset: 2px;
}

.float-loupe-opts {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.float-loupe-opts[hidden] {
  display: none;
}

.float-loupe-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.float-loupe-label {
  flex: 0 0 3.4em;
  font-size: 12px;
  font-weight: bold;
  white-space: nowrap;
}

/* 説明文はパネルの幅を広げないようにする（width:0 + min-width:100%） */
.float-loupe-hint {
  width: 0;
  min-width: 100%;
  font-size: 11px;
  line-height: 1.5;
  color: #555b63;
}

.float-loupe-badge {
  position: absolute;
  left: -10px;
  bottom: -8px;
  min-width: 20px;
  padding: 1px 5px;
  box-sizing: border-box;
  border-radius: 10px;
  background: #0056b3;
  color: #ffffff;
  font-size: 10px;
  font-weight: bold;
  line-height: 16px;
  text-align: center;
  pointer-events: none;
}

.float-loupe-badge:empty {
  display: none;
}

/* レンズ本体。font・color などの継承プロパティは、中の複製ページに影響するので指定しない */
.float-loupe {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 100000;
  box-sizing: border-box;
  border: 4px solid #0056b3;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.4), inset 0 0 0 2px rgba(255, 255, 255, 0.7);
  cursor: grab;
  touch-action: none;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;

  opacity: 0;
  visibility: hidden;
  transform: scale(0.85);
  transition: opacity 0.2s ease, visibility 0.2s ease,
              transform 0.22s cubic-bezier(0.2, 0.9, 0.3, 1.1),
              box-shadow 0.15s ease;
}

.float-loupe.show {
  opacity: 1;
  visibility: visible;
  transform: none;
}

.float-loupe.is-dragging {
  cursor: grabbing;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), inset 0 0 0 2px rgba(255, 255, 255, 0.7);
}

.float-loupe:focus-visible {
  outline: 3px solid #7db3ff;
  outline-offset: 3px;
}

.float-loupe-view {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  pointer-events: none;
}

/* ページの複製（拡大して表示する。操作はできず、アニメーションも止める） */
.float-loupe-stage {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
  pointer-events: none;
}

.float-loupe-stage * {
  pointer-events: none !important;
  animation: none !important;
  transition: none !important;
}

.float-loupe-ph {
  display: inline-block;
  background: rgba(128, 128, 128, 0.25);
}

.float-loupe-mag {
  position: absolute;
  left: 50%;
  bottom: -14px;
  transform: translateX(-50%);
  padding: 2px 10px;
  border-radius: 999px;
  background: #0056b3;
  color: #ffffff;
  font-size: 12px;
  font-weight: bold;
  line-height: 18px;
  white-space: nowrap;
  pointer-events: none;
}

.float-loupe-close {
  position: absolute;
  right: -10px;
  top: -10px;
  width: 34px;
  height: 34px;
  margin: 0;
  padding: 0;
  border: 2px solid #ffffff;
  border-radius: 50%;
  background: #d9480f;
  color: #ffffff;
  font-family: inherit;
  font-size: 18px;
  line-height: 30px;
  text-align: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  touch-action: manipulation;
}

html.dark-mode .float-loupe {
  border-color: #7db3ff;
  background: #1e2024;
}

html.dark-mode .float-loupe-mag,
html.dark-mode .float-loupe-badge {
  background: #7db3ff;
  color: #111111;
}

html.dark-mode .float-loupe-sep {
  background: rgba(255, 255, 255, 0.18);
}

html.dark-mode .float-loupe-hint {
  color: #a0a4ab;
}

html.dark-mode .float-loupe-switch {
  background: rgba(40, 42, 48, 0.85);
  border-color: #4a4e56;
}

html.dark-mode .float-loupe-switch[aria-checked='true'] {
  background: #7db3ff;
  border-color: #7db3ff;
  color: #111111;
}

html.dark-mode .float-loupe-switch[aria-checked='true'] .float-loupe-switch-knob {
  background: #111111;
}

/* ▼ 隠し季節画像（大晦日・1月1日の winter02.png ／ 3月の最終土曜日の winter03.png）▼
   表示中の画像をクリックすると「隠し季節画像発見！」の演出が出る */
.seasonal-img.is-hidden-season,
.ellipsis-season-img.is-hidden-season {
  cursor: pointer;
  transition: transform 0.2s ease, filter 0.2s ease;
}

.seasonal-img.is-hidden-season:hover,
.ellipsis-season-img.is-hidden-season:hover {
  transform: scale(1.12) rotate(-4deg);
  filter: drop-shadow(0 0 6px rgba(255, 196, 60, 0.95));
}

.seasonal-img.is-hidden-season:focus-visible,
.ellipsis-season-img.is-hidden-season:focus-visible {
  outline: 3px solid #7db3ff;
  outline-offset: 2px;
  border-radius: 4px;
}

.hidden-found {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 100010;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: rgba(10, 14, 30, 0.55);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  animation: hfFadeIn 0.3s ease both;
}

.hidden-found.is-leaving {
  animation: hfFadeOut 0.4s ease both;
}

/* 背後に回る光の筋 */
.hf-rays {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 150vmax;
  height: 150vmax;
  margin: -75vmax 0 0 -75vmax;
  border-radius: 50%;
  background: repeating-conic-gradient(from 0deg, rgba(255, 236, 150, 0.3) 0deg 8deg, rgba(255, 236, 150, 0) 8deg 20deg);
  -webkit-mask-image: radial-gradient(circle, #000 0%, rgba(0, 0, 0, 0) 55%);
  mask-image: radial-gradient(circle, #000 0%, rgba(0, 0, 0, 0) 55%);
  pointer-events: none;
  animation: hfSpin 16s linear infinite;
}

.hidden-found.is-winter03 .hf-rays {
  background: repeating-conic-gradient(from 0deg, rgba(255, 190, 215, 0.35) 0deg 8deg, rgba(255, 190, 215, 0) 8deg 20deg);
}

.hidden-found-card {
  position: relative;
  box-sizing: border-box;
  width: 86vw;
  max-width: 360px;
  padding: 22px 20px 16px;
  text-align: center;
  color: #3b2a00;
  border: 3px solid #ffffff;
  border-radius: 20px;
  background: linear-gradient(160deg, #fffbe6 0%, #ffe9a8 55%, #ffd36b 100%);
  box-shadow: 0 0 0 3px #f2b705, 0 0 40px 8px rgba(255, 210, 90, 0.75), 0 18px 40px rgba(0, 0, 0, 0.4);
  animation: hfPop 0.7s cubic-bezier(0.2, 1.2, 0.3, 1) both;
}

.hidden-found.is-winter03 .hidden-found-card {
  color: #5a1030;
  background: linear-gradient(160deg, #fff5f8 0%, #ffd6e4 55%, #ffb3cd 100%);
  box-shadow: 0 0 0 3px #ef7aa1, 0 0 40px 8px rgba(255, 150, 190, 0.75), 0 18px 40px rgba(0, 0, 0, 0.4);
}

.hidden-found-img {
  display: block;
  width: auto;
  height: auto;
  min-height: 96px;
  max-width: 80%;
  max-height: 140px;
  margin: 0 auto 12px;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.25));
  animation: hfFloat 2.4s ease-in-out infinite;
}

.hidden-found-title {
  font-size: 24px;
  font-weight: bold;
  line-height: 1.3;
  letter-spacing: 0.04em;
  text-shadow: 0 2px 0 rgba(255, 255, 255, 0.9);
  animation: hfTitle 1.2s ease-in-out 0.6s 2;
}

.hidden-found-sub {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.6;
}

.hidden-found-close {
  margin-top: 12px;
  font-size: 11px;
  opacity: 0.65;
}

.hf-fx {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  pointer-events: none;
}

.hf-p {
  position: absolute;
  left: var(--x);
  top: var(--y);
  width: var(--sz);
  height: var(--sz);
  margin: calc(var(--sz) / -2) 0 0 calc(var(--sz) / -2);
  opacity: 0;
}

.hf-burst {
  animation: hfBurst var(--dur) cubic-bezier(0.15, 0.7, 0.3, 1) var(--delay) forwards;
}

.hf-fall {
  animation: hfFall var(--dur) linear var(--delay) forwards;
}

/* 粒の形：雪（白い玉）・星（金色）・花びら（桜色） */
.hf-snow {
  border-radius: 50%;
  background: radial-gradient(circle, #ffffff 0%, #ffffff 45%, rgba(255, 255, 255, 0) 72%);
}

.hf-star {
  background: #ffd54a;
  clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
}

.hf-petal {
  border-radius: 150% 0 150% 0;
  background: linear-gradient(135deg, #ffd9e6, #ff9fc0);
}

@keyframes hfFadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes hfFadeOut {
  from { opacity: 1; }
  to   { opacity: 0; }
}

@keyframes hfPop {
  0%   { opacity: 0; transform: translate(var(--fx, 0px), var(--fy, 0px)) scale(0.15) rotate(-12deg); }
  60%  { opacity: 1; transform: scale(1.08) rotate(2deg); }
  100% { opacity: 1; transform: none; }
}

@keyframes hfFloat {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-6px); }
}

@keyframes hfTitle {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.08); }
}

@keyframes hfSpin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

@keyframes hfBurst {
  0%   { opacity: 1; transform: translate(0, 0) rotate(0deg) scale(0.4); }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(var(--rot)) scale(1); }
}

@keyframes hfFall {
  0%   { opacity: 0; transform: translate(0, 0) rotate(0deg); }
  10%  { opacity: 1; }
  85%  { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(var(--rot)); }
}

@media print {
  .float-loupe,
  .hidden-found {
    display: none !important;
  }
}

/* 動きを減らす設定のときは、アニメーションを切って枠を2秒間そのまま表示する */
@media (prefers-reduced-motion: reduce) {
  .float-tool-btn,
  .float-tool-btn svg,
  .float-tool-panel,
  .float-zoom-opt,
  .float-search-step {
    transition: none;
  }

  .toc-flash-box {
    animation: none;
  }

  .float-loupe,
  .float-loupe-switch,
  .float-loupe-switch-knob,
  .seasonal-img.is-hidden-season,
  .ellipsis-season-img.is-hidden-season {
    transition: none;
  }

  .hidden-found,
  .hidden-found-card,
  .hidden-found-img,
  .hidden-found-title,
  .hf-rays {
    animation: none;
  }
}

`;

document.head.appendChild(menuStyle);

// ▼ ダークモードの保存状態を反映（既定はOFF。ONにした選択は他のページにも引き継ぐ） ▼
try {
  if (localStorage.getItem('menuDarkMode') === '1') {
    document.documentElement.classList.add('dark-mode');
  }
} catch (err) { /* localStorageが使えない環境では既定（OFF）のまま */ }

// 共通メニューおよびTOPに戻るボタンのHTML構造を生成して挿入
window.addEventListener('DOMContentLoaded', () => {
  // ▼ ファビコンの自動設定：favicon.png（トップページ）／ ../favicon.png（それ以外）
  //    画像が存在しない場合はエラーを出さず、何もせずにスルーする ▼
  try {
    const faviconSrc = document.getElementById('top-page') !== null ? 'favicon.ico' : '../favicon.ico';
    const faviconProbe = new Image();
    faviconProbe.onload = () => {
      try {
        const oldIcons = document.querySelectorAll('link[rel~="icon"]');
        for (let i = 0; i < oldIcons.length; i++) {
          oldIcons[i].parentNode.removeChild(oldIcons[i]);
        }
        const faviconLink = document.createElement('link');
        faviconLink.rel = 'icon';
        faviconLink.type = 'image/png';
        faviconLink.href = faviconSrc;
        document.head.appendChild(faviconLink);
      } catch (err) { /* 設定に失敗してもページの動作には影響させない */ }
    };
    faviconProbe.onerror = () => { /* 画像がなければ何もしない */ };
    faviconProbe.src = faviconSrc;
  } catch (err) { /* 何もしない */ }

  const menuArea = document.getElementById('common-menu-area');
  if (menuArea) {
    // <menu-text>タグの内容を読み取る（なければ黒 #000000）
    let textColor = '#000000';
    const menuTextTag = document.querySelector('menu-text');

    if (menuTextTag) {
      // 空白や#を除去して大文字化
      const rawVal = menuTextTag.textContent.trim().replace('#', '').toUpperCase();
      if (rawVal === 'FFFFFF') {
        textColor = '#FFFFFF';
      } else if (rawVal === '000000') {
        textColor = '#000000';
      } else if (rawVal.length === 6) {
        textColor = '#' + rawVal;
      }
    }

    // ▼ HTML要素（div）の有無によって状態やリンクを判定する
    const isTopPage = document.getElementById('top-page') !== null;
    const isDownload = document.getElementById('download') !== null;
    const isUpdate = document.getElementById('update') !== null;
    const isReq = document.getElementById('req') !== null;
    const isBlog = document.getElementById('blog') !== null;
    const isTerms = document.getElementById('terms') !== null;
    const isPotal = document.getElementById('web-potal') !== null;
    const isPhoto = document.getElementById('photo-service') !== null;

    // ▼ ロゴ画像およびTOPに戻る画像のパスをトップページかそれ以外かで切り替え
    const logoSrc = isTopPage ? 'logo.png' : '../logo.png';
    const topImgSrc = isTopPage ? 'top.png' : '../top.png';

    let tocItemsHTML = '';
    let ellipsisItemsHTML = '';

// 判定条件（例: トップページかどうか）

    // scriptタグを作ってsrcを切り替え
    const script = document.createElement('script');
    script.src = isTopPage ? 'menu-zukan.js' : '../menu-zukan.js';

    // 必要なら読み込み順を保つ（defer相当にしたい場合）
    script.defer = true;

    // ページに埋め込む
    document.head.appendChild(script);

// スライドスイッチ用のHTMLパーツ（三点リーダーの最後尾に追加）
    const deviceSwitchHTML = `
<div class="device-switch-container">
  <span>ページ内検索</span>
  <button type="button" class="page-search-open-btn" id="pageSearchOpenBtn">開く</button>
</div>

<div class="device-switch-container zoom-control">
  <label for="pageZoomSelect">拡大鏡</label>
  <select id="pageZoomSelect" class="page-zoom-select">
    <option value="1">100%</option>
    <option value="1.25">125%</option>
    <option value="1.5">150%</option>
    <option value="1.75">175%</option>
  </select>
</div>

<div class="device-switch-container">
  <span>部分拡大</span>
  <button type="button" class="page-search-open-btn" id="loupeOpenBtn">開く</button>
</div>

<script>
const openZukanModal = () => {
    ensureZukanModal(isTopPage);
    renderZukanModal(isTopPage);
    const backdrop = document.getElementById('seasonZukanBackdrop');
    if (backdrop) backdrop.classList.add('is-open');
  };
  window.openSeasonZukan = openZukanModal;

  zukanBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openZukanModal();
  });
</script>

<div class="device-switch-container">
  <span>季節画像図鑑</span>
  <button type="button" class="page-search-open-btn" id="menuZukanOpenBtn">開く</button>
</div>

      <div class="switch-section">
        <div class="device-switch-container">
          <span>ダークモード(β版)</span>
${isTopPage
  ? `<span class="dark-mode-disabled-text">&nbsp;利用できません</span>`
  : ''
}
${isDownload
  ? `<span class="dark-mode-disabled-text">&nbsp;利用できません</span>`
  : ''
}
${isUpdate
  ? `<span class="dark-mode-disabled-text">&nbsp;利用できません</span>`
  : ''
}
${isReq
  ? `<span class="dark-mode-disabled-text">&nbsp;利用できません</span>`
  : ''
}
${isBlog
  ? `<span class="dark-mode-disabled-text">&nbsp;利用できません</span>`
  : ''
}
${isTerms
  ? `<span class="dark-mode-disabled-text">&nbsp;利用できません</span>`
  : ''
}
${isPotal
  ? `<span class="dark-mode-disabled-text">&nbsp;利用できません</span>`
  : ''
}
${isPhoto
  ? `<span class="dark-mode-disabled-text">&nbsp;利用できません</span>`
  : ''
}

    <label class="switch">
      <input type="checkbox" id="darkModeCheckbox">
      <span class="slider"></span>
    </label>
</div>
        <div class="device-switch-container">
          <span>PC版表示</span>
          <label class="switch">
            <input type="checkbox" id="deviceSwitchCheckbox">
            <span class="slider"></span>
          </label>
        </div>
      </div>
    `;

    if (isTopPage) {
      tocItemsHTML = `
        <a href="#01" class="toc-item">冒頭</a>
        <a href="#02" class="toc-item">お知らせ・告知</a>
        <a href="#03" class="toc-item">コンテンツ一覧</a>
        <a href="#04" class="toc-item">制作実績</a>
        <a href="#05" class="toc-item">暇人の独り言</a>
        <a href="#06" class="toc-item">推奨環境</a>
      `;
ellipsisItemsHTML = `
        ${deviceSwitchHTML}
      `;

    } else if (isDownload) {

// 現在の日時を取得
      const now = new Date();

      // 公開開始日と公開終了日を設定（必要に応じて日時を変更してください）
      const startDate = new Date('2026-09-21T00:00:00'); // 公開開始日時
      const endDate   = new Date('9999-12-31T23:59:59'); // 公開終了日時

      // 現在日時が公開期間内（開始日時以降かつ終了日時以前）かどうかを判定
      const isVisible = now >= startDate && now <= endDate;

       if (now < startDate) {
            tocItemsHTML = `<span style="font-family: 'HG正楷書体PRO', 'HGSeikaishotaiPRO', 'MS PMincho', 'MS P明朝', 'Hiragino Mincho ProN', serif;">公開まで、しばらく<br>お待ちください。</span>`;
        } else if (now > endDate) {
            tocItemsHTML = `<span style="font-family: 'HG正楷書体PRO', 'HGSeikaishotaiPRO', 'MS PMincho', 'MS P明朝', 'Hiragino Mincho ProN', serif;">公開期間は<br>終了しました。</span>`;
        } else {
            tocItemsHTML = `
        <a href="#01" class="toc-item">冒頭</a>
        <a href="#02" class="toc-item">配信・更新情報</a>
        <a href="#03" class="toc-item">ソフトウェアダウンロード</a>
        <a href="#04" class="toc-item">ご利用上の注意</a>
        <a href="#05" class="toc-item">推奨環境</a>
`;
        }

ellipsisItemsHTML = `
        <!-- <a href="../index.html#14" class="ellipsis-item">問合せ先</a>-->
        ${deviceSwitchHTML}
      `;

    } else if (isUpdate) {
      tocItemsHTML = `
        <a href="#new" class="toc-item">最新の案内</a>
        <a href="#info" class="toc-item">常設案内</a>
        <a href="#thank" class="toc-item">お礼</a>
        <a href="#old" class="toc-item">過去の案内</a>
      `;
      ellipsisItemsHTML = `
        ${deviceSwitchHTML}
      `;
    } else if (isReq) {
      tocItemsHTML = `
        <a href="#os" class="toc-item">OS/ブラウザ環境について</a>
        <a href="#javascript" class="toc-item">ご利用にあたっての設定</a>
      `;
      ellipsisItemsHTML = `
        ${deviceSwitchHTML}
      `;

    } else if (isTerms) {
      tocItemsHTML = `
        <a href="#01" class="toc-item">冒頭</a>
        <a href="#02" class="toc-item">利用規約 本文</a>
      `;
      ellipsisItemsHTML = `
        <p>ソフトウェアのダウンロードにあたって、<br>必ず利用規約をお読みください。</p>
        ${deviceSwitchHTML}
      `;

    } else if (isPotal) {

// 現在の日時を取得
      const now = new Date();

      // 公開開始日と公開終了日を設定（必要に応じて日時を変更してください）
      const startDate = new Date('2026-09-21T00:00:00'); // 公開開始日時
      const endDate   = new Date('9999-12-31T23:59:59'); // 公開終了日時

      // 現在日時が公開期間内（開始日時以降かつ終了日時以前）かどうかを判定
      const isVisible = now >= startDate && now <= endDate;

       if (now < startDate) {
            tocItemsHTML = `<span style="font-family: 'HG正楷書体PRO', 'HGSeikaishotaiPRO', 'MS PMincho', 'MS P明朝', 'Hiragino Mincho ProN', serif;">公開まで、しばらく<br>お待ちください。</span>`;
        } else if (now > endDate) {
            tocItemsHTML = `<span style="font-family: 'HG正楷書体PRO', 'HGSeikaishotaiPRO', 'MS PMincho', 'MS P明朝', 'Hiragino Mincho ProN', serif;">公開期間は<br>終了しました。</span>`;
        } else {
            tocItemsHTML = `
        <a href="#01" class="toc-item">冒頭</a>
        <a href="#02" class="toc-item">Webアプリ・ゲーム</a>
`;
        }

ellipsisItemsHTML = `
        ${deviceSwitchHTML}
      `;

    } else if (isPhoto) {
      tocItemsHTML = `
        <a href="#01" class="toc-item">トップ</a>
        <a href="#02" class="toc-item">お知らせ</a>
        <a href="#03" class="toc-item">写真をアップロード</a>
      `;
      ellipsisItemsHTML = `
        ${deviceSwitchHTML}
      `;

} else {
      // どれにも該当しない場合、id付きの section から目次名を取得して組み立てる
      const sections = document.querySelectorAll("section[id]");
      const items = [];

      sections.forEach((section) => {
        const id = section.id;
        const heading = section.querySelector("h2, h3");
        const tocTitle = (
          section.dataset.toc ||
          (heading ? heading.textContent : "")
        ).trim();

        // 目次名が取得できたものだけ追加する
        if (id && tocTitle) {
          items.push(`<a href="#${id}" class="toc-item">${tocTitle}</a>`);
        }
      });

      if (items.length > 0) {
        tocItemsHTML = items.join("\n        ");
        ellipsisItemsHTML = `
        ${deviceSwitchHTML}
      `;
      } else {
        tocItemsHTML = `
        <p>形式を識別できませんでした。</p>
      `;
        ellipsisItemsHTML = `
        <p>形式を識別できませんでした。</p>
        ${deviceSwitchHTML}
      `;
      }
    }

    // ▼ 角丸枠内の表示切り替え（いまいるページならテキスト、それ以外ならリンク）
    const now = new Date();

    // 1. トップページ用
    let topPageHTML = '';
    if (isTopPage) {
      topPageHTML = `<span class="page-link-current">トップページ</span>`;
    } else {
      topPageHTML = `<a href="../index.html" class="page-link-item">トップページ</a>`;
    }

    // 2. ダウンロードページ
    const downloadStart = new Date('2026-09-21T00:00:00');
    const downloadEnd = new Date('9999-12-31T23:59:59');
    let downloadHTML = '';
    const downloadHref = isTopPage ? './download/index.html' : '../download/index.html';

    if (now > downloadEnd) {
      downloadHTML = '';
    } else if (now < downloadStart) {
      downloadHTML = `<span class="page-link-item coming-soon">Coming Soon...</span>`;
    } else if (isDownload) {
      downloadHTML = `<span class="page-link-current">ダウンロード</span>`;
    } else {
      downloadHTML = `<a href="${downloadHref}" class="page-link-item">ダウンロード</a>`;
    }

    // 3. 改定案内
    const updateStart = new Date('2013-01-01T00:00:00');
    const updateEnd = new Date('9999-12-31T23:59:59');
    let updateHTML = '';
    const updateHref = isTopPage ? 'html/update.html' : '../html/update.html';

    if (now > updateEnd) {
      updateHTML = '';
    } else if (now < updateStart) {
      updateHTML = `<span class="page-link-item coming-soon">Coming Soon...</span>`;
    } else if (isUpdate) {
      updateHTML = `<span class="page-link-current">サイト内の表示について</span>`;
    } else {
      updateHTML = `<a href="${updateHref}" class="page-link-item">サイト内の表示について</a>`;
    }

    // 4. 動作推奨環境
    const reqStart = new Date('2013-01-01T00:00:00');
    const reqEnd = new Date('9999-12-31T23:59:59');
    let reqHTML = '';
    const reqHref = isTopPage ? 'html/req.html' : '../html/req.html';

    if (now > reqEnd) {
      reqHTML = '';
    } else if (now < reqStart) {
      reqHTML = `<span class="page-link-item coming-soon">Coming Soon...</span>`;
    } else if (isReq) {
      reqHTML = `<span class="page-link-current">動作推奨環境</span>`;
    } else {
      reqHTML = `<a href="${reqHref}" class="page-link-item">動作推奨環境</a>`;
    }

    // 5. 利用規約
    const termsStart = new Date('2013-01-01T00:00:00');
    const termsEnd = new Date('9999-12-31T23:59:59');
    let termsHTML = '';
    const termsHref = isTopPage ? './about/terms.html' : '../about/terms.html';

    if (now > termsEnd) {
      termsHTML = '';
    } else if (now < termsStart) {
      termsHTML = `<span class="page-link-item coming-soon">Coming Soon...</span>`;
    } else if (isTerms) {
      termsHTML = `<span class="page-link-current">利用規約</span>`;
    } else {
      termsHTML = `<a href="${termsHref}" class="page-link-item">利用規約</a>`;
    }

    // 6. Webアプリポータル MU-WebPlay
    const potalStart = new Date('2013-01-01T00:00:00');
    const potalEnd = new Date('9999-12-31T23:59:59');
    let potalHTML = '';
    const potalHref = isTopPage ? './html/web-potal.html' : '../html/web-potal.html';

    if (now > potalEnd) {
      potalHTML = '';
    } else if (now < potalStart) {
      potalHTML = `<span class="page-link-item coming-soon">Coming Soon...</span>`;
    } else if (isPotal) {
      potalHTML = `<span class="page-link-current">Webアプリポータル</span>`;
    } else {
      potalHTML = `<a href="${potalHref}" class="page-link-item">Webアプリポータル</a>`;
    }

    // 7. 共有フォト
    const photoStart = new Date('2013-01-01T00:00:00');
    const photoEnd = new Date('9999-12-31T23:59:59');
    let photoHTML = '';
    const photoHref = isTopPage ? './photo-service/photo.html' : '../photo-service/photo.html';

    if (now > photoEnd) {
      photoHTML = '';
    } else if (now < photoStart) {
      photoHTML = `<span class="page-link-item coming-soon">Coming Soon...</span>`;
    } else if (isPhoto) {
      photoHTML = `<span class="page-link-current">共有フォト</span>`;
    } else {
      photoHTML = `<a href="${photoHref}" class="page-link-item">共有フォト</a>`;
    }


    // メニューのHTML描画
    menuArea.innerHTML = `
      <div class="menu-overlay" id="menuOverlay"></div>
      <header class="common-header-bar" id="commonHeader">
        <nav>
          <div class="common-nav-list">
            <div class="header-main-group">
              <a href="https://tsakurai5252-arch.github.io/mu-soft/">
                <img src="${logoSrc}" alt="ロゴ" class="header-logo">
              </a>

              <!-- ▼ 目次タブ ▼ -->
              <div class="toc-dropdown">
                <button type="button" class="toc-btn" id="tocBtn" style="font-family: MS P明朝, serif;">目次 ▼</button>
                <div class="toc-menu" id="tocMenu">
                  ${tocItemsHTML}
                </div>
              </div>
            </div><!-- /.header-main-group（左寄せ：ロゴ・目次） -->

            <!-- ページリンク：広い画面では右寄せで同じ行、狭い画面では2行目に中央揃えで表示。
                 収まらないときは「現在のページ名＋開くボタン」に折りたたむ -->
            <div class="links-collapsed-bar" id="linksBar">
              <span class="links-current-chip" id="linksCurrentChip"></span>
              <button type="button" class="links-open-btn" id="linksOpenBtn" aria-expanded="false" aria-controls="pageLinksContainer">開く</button>
              <div class="page-links-container" id="pageLinksContainer">
              ${topPageHTML}
              ${downloadHTML}
              ${potalHTML}
              ${termsHTML}
              ${updateHTML}
              ${reqHTML}
              </div>
            </div>

            <!-- 日付・画像・三点リーダー：ロゴ・目次と同じ行の右端に配置 -->
            <div class="header-info-group">
              <span id="seasonal-icon" style="display: inline-flex; align-items: center; margin-right: 4px;"></span>
              <div class="ellipsis-dropdown">
                <button type="button" class="ellipsis-btn" id="ellipsisBtn">…</button>
                <div class="ellipsis-menu" id="ellipsisMenu">
                  ${ellipsisItemsHTML}
                </div>
              </div>
            </div>

          </div>
        </nav>
      </header>
    `;

    // 生成したヘッダー要素を取得（パンくずリスト挿入・文字色適用の両方で使用）
    const header = document.getElementById('commonHeader');

    // ▼ メニュー直下にパンくずリストを動的生成して挿入する処理 ▼
    if (header) {
      const breadcrumbNav = document.createElement('nav');
      breadcrumbNav.className = 'breadcrumb-container';
      breadcrumbNav.setAttribute('aria-label', 'パンくずリスト');

      const currentPath = window.location.pathname;
      let categoryName = '';
      let categoryHref = '';

      if (currentPath.includes('about/')) {
        categoryName = 'その他';
        categoryHref = '#';
      } else if (currentPath.includes('manual/')) {
        categoryName = 'マニュアル';
        categoryHref = '#';
      } else if (currentPath.includes('download/')) {
        categoryName = 'ダウンロード';
        categoryHref = '#';
      } else if (currentPath.includes('app/')) {
        categoryName = 'Webアプリ・ゲーム';
        categoryHref = '#';
      } else if (currentPath.includes('html/')) {
        categoryName = 'html';
        categoryHref = '#';
      } else if (currentPath.includes('photo-service/')) {
        categoryName = '共有フォト関連';
        categoryHref = '#';
      } else {
        categoryName = 'ホーム';
        categoryHref = '#';
      }

      const pageTitle = document.title || 'ページ';

      breadcrumbNav.innerHTML = `
        <ol class="breadcrumb-list">
          <li class="breadcrumb-item"><a href="#">MU Soft</a></li>
          <li class="breadcrumb-item"><a href="${categoryHref}">${categoryName}</a></li>
          <li class="breadcrumb-item active" aria-current="page">${pageTitle}</li>
        </ol>
      `;

      header.insertAdjacentElement('afterend', breadcrumbNav);
    }

// ▼ 季節に応じた画像と日付（特定日判定付き）を挿入する処理 ▼
    // 年末年始の挨拶を返す（該当しない日は null）
    //   1月1日～7日 : 「謹賀新年」「今年もよろしくお願いいたします。」
    //   12月31日    : 「今年(実際の年)もありがとうございました。」
    const getSeasonalGreeting = (date) => {
      const y = date.getFullYear();
      const m = date.getMonth() + 1;
      const d = date.getDate();
      if (m === 1 && d >= 1 && d <= 7) {
        return { kind: 'newyear', title: '【謹賀新年】', text: '今年もよろしくお願いいたします。',
                 detail: 'この文章は、1月1日～1月7日に表示されます。' };
      }
      if (m === 12 && d >= 25 && d <= 31) {
        return { kind: 'yearend', title: '', text: `${y}年もありがとうございました。`,
                 detail: 'この文章は、12月25日～12月31日に表示されます。' };
      }
      return null;
    };

    // 「詳細...」の吹き出し（ボタンの下に表示。ボタンをもう一度押す／外側クリック／Esc／吹き出しをタップで閉じる）
    let greetingBubble = null;
    let greetingBubbleTrigger = null;
    let greetingBubbleWidth = 0;

    const closeGreetingBubble = () => {
      if (greetingBubble) greetingBubble.classList.remove('show');
      if (greetingBubbleTrigger) greetingBubbleTrigger.setAttribute('aria-expanded', 'false');
      greetingBubbleTrigger = null;
    };

    // ボタンの真下に置き、画面からはみ出さないよう左右を調整。しっぽはボタンの中央を指す
    const placeGreetingBubble = () => {
      if (!greetingBubble || !greetingBubbleTrigger) return;
      const r = greetingBubbleTrigger.getBoundingClientRect();
      if (!r.width || !r.height) { closeGreetingBubble(); return; }   // ボタンが非表示になった
      const margin = 8;
      const vw = document.documentElement.clientWidth;
      greetingBubble.style.maxWidth = Math.min(340, vw - margin * 2) + 'px';
      const bw = greetingBubble.offsetWidth;
      const center = r.left + r.width / 2;
      const left = Math.min(Math.max(center - bw / 2, margin), Math.max(margin, vw - bw - margin));
      const arrow = Math.min(Math.max(center - left, 16), Math.max(16, bw - 16));
      greetingBubble.style.left = left + 'px';
      greetingBubble.style.top = (r.bottom + 10) + 'px';
      greetingBubble.style.setProperty('--arrow-left', arrow + 'px');
    };

    const toggleGreetingBubble = (text, trigger) => {
      if (!greetingBubble) {
        greetingBubble = document.createElement('span');
        greetingBubble.id = 'greetingBubble';
        greetingBubble.className = 'greeting-bubble';
        greetingBubble.setAttribute('role', 'tooltip');
        document.body.appendChild(greetingBubble);
        greetingBubbleWidth = window.innerWidth;
        // 吹き出し自体をタップしたら閉じる（メニューは閉じない）
        greetingBubble.addEventListener('click', (e) => {
          e.stopPropagation();
          closeGreetingBubble();
        });
        // 吹き出しとボタン以外をクリックしたら閉じる
        document.addEventListener('click', (e) => {
          if (greetingBubbleTrigger && !greetingBubbleTrigger.contains(e.target)) closeGreetingBubble();
        });
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' || e.key === 'Esc') closeGreetingBubble();
        });
        window.addEventListener('scroll', placeGreetingBubble, { passive: true });
        window.addEventListener('resize', () => {
          // 横幅が変わった（レイアウトが変わる）ときは閉じる。アドレスバーによる高さだけの変化は位置を直すだけ
          if (window.innerWidth !== greetingBubbleWidth) {
            greetingBubbleWidth = window.innerWidth;
            closeGreetingBubble();
          } else {
            placeGreetingBubble();
          }
        });
      }
      // 同じボタンをもう一度押したら閉じる
      if (greetingBubbleTrigger === trigger && greetingBubble.classList.contains('show')) {
        closeGreetingBubble();
        return;
      }
      if (greetingBubbleTrigger) greetingBubbleTrigger.setAttribute('aria-expanded', 'false');
      greetingBubbleTrigger = trigger;
      trigger.setAttribute('aria-expanded', 'true');
      greetingBubble.textContent = text;
      greetingBubble.classList.add('show');
      placeGreetingBubble();
    };

    // 隠し季節画像（該当しない日は null）
    //   12月31日・1月1日        : winter02.png を必ず表示
    //   3月の最終土曜日          : winter03.png を必ず表示
    const getHiddenSeason = (date) => {
      const y = date.getFullYear();
      const m = date.getMonth() + 1;
      const d = date.getDate();
      if (m === 12 && d === 25) {
        return { key: 'winter02', file: 'winter05.png', fx: ['snow', 'star'],
                 message: 'メリークリスマス！特別なひとときを。' };
      }
      if (m === 12 && d === 31) {
        return { key: 'winter02', file: 'winter02.png', fx: ['snow', 'star'],
                 message: '大晦日に現れる、特別な冬の画像です。' };
      }
      if (m === 1 && d === 1) {
        return { key: 'winter02', file: 'winter04.png', fx: ['snow', 'star'],
                 message: 'おせちです。お正月にぴったりですね。' };
      }
      if (m === 5 && d === 5) {
        return { key: 'winter02', file: 'summer02.png', fx: ['snow', 'star'],
                 message: '端午の節句ということで、柏餅です。' };
      }
      if (m === 9 && d === 25) {
        return { key: 'winter02', file: 'tsukimi.png', fx: ['snow', 'star'],
                 message: 'お月見の季節ですね。' };
      }
      if (m === 3) {
        const lastDay = new Date(y, 2, 31);                    // 3月31日の曜日から、最終土曜日の日付を求める
        const lastSaturday = 31 - ((lastDay.getDay() + 1) % 7);
        if (d === lastSaturday) {
          return { key: 'winter03', file: 'winter03.png', fx: ['petal'],
                   message: '3月の最終土曜日だけに現れる、特別な画像です。' };
        }
      }
      return null;
    };

    // 隠し季節画像をクリックしたときの「隠し季節画像発見！」の演出
    //   画像の位置から画面中央へカードが飛び出し、光の筋と、雪・星／花びらの粒が舞う。クリック・Esc・約5秒で閉じる
    const showHiddenSeasonFound = (info, srcImg) => {
      if (document.getElementById('hiddenSeasonFound')) return;   // 演出中は重ねない
      const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;

      // カードの出発点：クリックされた画像の中心
      let fromX = 0;
      let fromY = 0;
      try {
        const r = srcImg.getBoundingClientRect();
        fromX = r.left + r.width / 2 - vw / 2;
        fromY = r.top + r.height / 2 - vh / 2;
      } catch (err) { /* 位置が取れなければ中央から */ }

      const ov = document.createElement('div');
      ov.id = 'hiddenSeasonFound';
      ov.className = 'hidden-found is-' + info.key;
      ov.setAttribute('role', 'status');
      ov.setAttribute('aria-live', 'assertive');
      ov.innerHTML =
        '<span class="hf-rays"></span>' +
        '<span class="hf-fx"></span>' +
        '<div class="hidden-found-card" style="--fx:' + Math.round(fromX) + 'px;--fy:' + Math.round(fromY) + 'px">' +
          '<img class="hidden-found-img" src="' + srcImg.getAttribute('src') + '" alt="">' +
          '<div class="hidden-found-title">隠し季節画像発見！</div>' +
          '<div class="hidden-found-sub">' + info.message + '</div>' +
          '<div class="hidden-found-close">タップで閉じる</div>' +
        '</div>';

      if (!reduce) {
        const rnd = (a, b) => a + Math.random() * (b - a);
        const fxLayer = ov.querySelector('.hf-fx');
        const frag = document.createDocumentFragment();
        const add = (kind, mode, vars) => {
          const p = document.createElement('span');
          p.className = 'hf-p hf-' + mode + ' hf-' + kind;
          p.style.cssText = vars;
          frag.appendChild(p);
        };
        // 画面中央から四方へ弾ける粒
        for (let i = 0; i < 26; i++) {
          const ang = rnd(0, Math.PI * 2);
          const dist = rnd(90, Math.min(vw, vh) * 0.6 + 70);
          add(info.fx[i % info.fx.length], 'burst',
            '--x:50%;--y:50%;--sz:' + rnd(8, 18).toFixed(0) + 'px;' +
            '--dx:' + (Math.cos(ang) * dist).toFixed(0) + 'px;--dy:' + (Math.sin(ang) * dist).toFixed(0) + 'px;' +
            '--rot:' + rnd(-540, 540).toFixed(0) + 'deg;--dur:' + rnd(0.9, 1.6).toFixed(2) + 's;--delay:' + rnd(0.25, 0.45).toFixed(2) + 's');
        }
        // 上から舞い降りる粒
        for (let i = 0; i < 34; i++) {
          add(info.fx[i % info.fx.length], 'fall',
            '--x:' + rnd(0, 100).toFixed(1) + '%;--y:-20px;--sz:' + rnd(7, 16).toFixed(0) + 'px;' +
            '--dx:' + rnd(-70, 70).toFixed(0) + 'px;--dy:' + (vh + 60) + 'px;' +
            '--rot:' + rnd(-360, 360).toFixed(0) + 'deg;--dur:' + rnd(3, 5).toFixed(2) + 's;--delay:' + rnd(0, 1.8).toFixed(2) + 's');
        }
        fxLayer.appendChild(frag);
      }

      let closed = false;
      let autoTimer = null;
      const onKey = (e) => {
        if (e.key === 'Escape' || e.key === 'Esc') close();
      };
      const close = () => {
        if (closed) return;
        closed = true;
        clearTimeout(autoTimer);
        document.removeEventListener('keydown', onKey);
        ov.classList.add('is-leaving');
        setTimeout(() => { if (ov.parentNode) ov.parentNode.removeChild(ov); }, 420);
      };
      ov.addEventListener('click', (e) => {
        e.stopPropagation();
        close();
      });
      document.addEventListener('keydown', onKey);
      autoTimer = setTimeout(close, 5200);
      document.documentElement.appendChild(ov);
    };

    // 動作確認用：'2026-12-31' のように日付を入れると、その日として季節画像・挨拶・隠し画像を表示する（通常は null）
    const SEASON_DEBUG_DATE = null;

    const setSeasonalIcon = () => {
      const seasonalIconEl = menuArea.querySelector('#seasonal-icon');
      if (!seasonalIconEl) return;

      const currentDate = SEASON_DEBUG_DATE ? new Date(SEASON_DEBUG_DATE + 'T12:00:00') : new Date();
      const currentYear = currentDate.getFullYear();
      const currentMonth = currentDate.getMonth() + 1; // 1～12月
      const currentDay = currentDate.getDate();       // 1～31日

      // 1. 季節に応じた画像判定
      let imageName = 'leaf.png'; // デフォルト（秋）
      if (currentMonth >= 3 && currentMonth <= 4) {
        imageName = 'spring.png'; // 春（3月～4月）
      } else if (currentMonth >= 5 && currentMonth <= 8) {
        imageName = 'leaf.png';   // 夏（5月～8月）
      } else if (currentMonth >= 9 && currentMonth <= 10) {
        imageName = 'momiji.png'; // 秋（9月～10月）
      } else {
        imageName = 'winter.png'; // 冬（12月～2月）
      }

      // 1.5 隠し季節画像（該当する日は、季節画像の代わりに必ずこちらを表示する）
      const hiddenSeason = getHiddenSeason(currentDate);
      if (hiddenSeason) imageName = hiddenSeason.file;
      const hiddenCls = hiddenSeason ? ' is-hidden-season' : '';

      const imagePath = isTopPage ? imageName : '../' + imageName;

      // 2. 特別な日付（大会前日・当日など）のテキスト判定
      const currentDateKeyWithYear = `${currentYear}/${currentMonth}/${currentDay}`;
      let specialNote = '';

      // 2.5 年末年始の挨拶
      //   通常表示：ページリンク群の左に「挨拶＋詳細...ボタン」／スマホ：三点リーダーメニューの先頭
      const greeting = getSeasonalGreeting(currentDate);
      const oldGroup = menuArea.querySelector('.header-greeting-group');
      if (oldGroup) oldGroup.remove();
      const oldGreeting = menuArea.querySelector('.ellipsis-greeting');
      if (oldGreeting) oldGreeting.remove();
      if (greeting) {
        const titleHTML = greeting.title ? `<span class="greeting-title">${greeting.title}</span>` : '';
        const btnHTML = '<button type="button" class="greeting-detail-btn" aria-haspopup="dialog">詳細...</button>';

        const linksBarEl = menuArea.querySelector('#linksBar');
        if (linksBarEl) {
          linksBarEl.insertAdjacentHTML('beforebegin',
            `<span class="header-greeting-group" id="headerGreetingGroup">` +
              `<span class="seasonal-greeting is-${greeting.kind}">${titleHTML}${greeting.text}</span>${btnHTML}` +
            `</span>`);
        }
        const ellipsisMenuEl = menuArea.querySelector('#ellipsisMenu');
        if (ellipsisMenuEl) {
          ellipsisMenuEl.insertAdjacentHTML('afterbegin',
            `<span class="ellipsis-greeting is-${greeting.kind}">${titleHTML}${greeting.text}${btnHTML}</span>`);
        }

        // 「詳細...」ボタン：クリックで吹き出しを表示／非表示
        menuArea.querySelectorAll('.greeting-detail-btn').forEach((btn) => {
          btn.setAttribute('aria-expanded', 'false');
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleGreetingBubble(greeting.detail, btn);
          });
        });
      }

      // 3. アイコン＋日付＋注記テキストをセット
      seasonalIconEl.innerHTML = `
        <span class="seasonal-date">
          ${currentYear}年${currentMonth}月${currentDay}日${specialNote}
        </span>&nbsp;
        <img src="${imagePath}" alt="四季" class="seasonal-img${hiddenCls}">
      `;

      // 4. 狭い画面でヘッダーに収まらないとき用：同じ日付・季節画像を三点リーダーメニューの先頭にも用意
      //    （普段は非表示。JSが header に date-in-menu クラスを付けたときだけ表示される）
      const oldDateBox = menuArea.querySelector('.ellipsis-datebox');
      if (oldDateBox) oldDateBox.remove();
      const ellipsisMenuForDate = menuArea.querySelector('#ellipsisMenu');
      if (ellipsisMenuForDate) {
        ellipsisMenuForDate.insertAdjacentHTML('afterbegin',
          `<span class="ellipsis-datebox">` +
            `<span class="ellipsis-date-text">${currentYear}年${currentMonth}月${currentDay}日${specialNote}</span>` +
            `<img src="${imagePath}" alt="四季" class="ellipsis-season-img${hiddenCls}">` +
          `</span>`);
      }

      // 5. 隠し季節画像：クリック（Enter / Space）で「隠し季節画像発見！」の演出
      if (hiddenSeason) {
        menuArea.querySelectorAll('.seasonal-img.is-hidden-season, .ellipsis-season-img.is-hidden-season').forEach((img) => {
          img.setAttribute('role', 'button');
          img.setAttribute('tabindex', '0');
          img.addEventListener('click', () => showHiddenSeasonFound(hiddenSeason, img));
          img.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              showHiddenSeasonFound(hiddenSeason, img);
            }
          });
        });
      }
    };

    setSeasonalIcon();

    // 指定された文字色（textColor）をリンクやボタンに適用（ダークモード中は明るい文字色に切り替え）
    const isDarkMode = () => document.documentElement.classList.contains('dark-mode');
    const applyMenuTextColor = () => {
      if (!header) return;
      const color = isDarkMode() ? '#e8e8e8' : textColor;
      header.querySelectorAll('.common-nav-link, .toc-btn, .ellipsis-btn, .header-greeting-group .greeting-detail-btn').forEach(link => {
        link.style.color = color;
      });
      const copyright = header.querySelector('.header-copyright');
      if (copyright) {
        copyright.style.color = color;
      }
    };
    applyMenuTextColor();

    // ▼ イベントリスナーの設定
    const tocBtn = menuArea.querySelector('#tocBtn');
    const tocMenu = menuArea.querySelector('#tocMenu');
    const ellipsisBtn = menuArea.querySelector('#ellipsisBtn');
    const ellipsisMenu = menuArea.querySelector('#ellipsisMenu');

    // 目次ボタンのクリック処理（クラスの付け外しでアニメーション）
    if (tocBtn && tocMenu) {
      tocBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        tocMenu.classList.toggle('show');
        if (ellipsisMenu) ellipsisMenu.classList.remove('show');
        setLinksMenu(false);
      });
    }

    // 三点リーダーボタンのクリック処理
    if (ellipsisBtn && ellipsisMenu) {
      ellipsisBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        ellipsisMenu.classList.toggle('show');
        if (tocMenu) tocMenu.classList.remove('show');
        setLinksMenu(false);
      });
    }

// ▼ スライドスイッチの動作設定
    const deviceSwitchCheckbox = menuArea.querySelector('#deviceSwitchCheckbox');
    if (deviceSwitchCheckbox) {
      // 現在のビューポートの状態に応じてスイッチの初期状態を反映（例: 1200px以上ならON）
      const viewportMeta = document.querySelector('meta[name="viewport"]');
      if (viewportMeta && viewportMeta.content.includes('width=1200')) {
        deviceSwitchCheckbox.checked = true;
      }

      deviceSwitchCheckbox.addEventListener('change', (e) => {
        let vMeta = document.querySelector('meta[name="viewport"]');
        if (!vMeta) {
          vMeta = document.createElement('meta');
          vMeta.name = 'viewport';
          document.head.appendChild(vMeta);
        }

        if (e.target.checked) {
          // スイッチON：PC版表示（ビューポート固定）
          vMeta.content = 'width=1200';
        } else {
          // スイッチOFF：スマホ版表示（レスポンシブ）
          vMeta.content = 'width=device-width, initial-scale=1.0';
        }
        
        // 表示幅が変わるので、文字サイズの自動調整をやり直す
        setTimeout(() => scheduleFit(), 300);

        // スイッチ操作時にメニューが閉じないようにする場合は下の行をコメントアウトしてください
        // ellipsisMenu.classList.remove('show');
      });
    }

const darkModeCheckbox = menuArea.querySelector('#darkModeCheckbox');
const darkModeSwitch = menuArea.querySelector('#darkModeSwitch');
const darkModeNotice = menuArea.querySelector('#darkModeNotice');

if (isTopPage) {
  if (darkModeCheckbox) {
    darkModeCheckbox.disabled = true;
    darkModeCheckbox.checked = false;
  }

} else if (isDownload) {
  if (darkModeCheckbox) {
    darkModeCheckbox.disabled = true;
    darkModeCheckbox.checked = false;
  }

} else if (isUpdate) {
  if (darkModeCheckbox) {
    darkModeCheckbox.disabled = true;
    darkModeCheckbox.checked = false;
  }

} else if (isReq) {
  if (darkModeCheckbox) {
    darkModeCheckbox.disabled = true;
    darkModeCheckbox.checked = false;
  }

} else if (isBlog) {
  if (darkModeCheckbox) {
    darkModeCheckbox.disabled = true;
    darkModeCheckbox.checked = false;
  }

} else if (isTerms) {
  if (darkModeCheckbox) {
    darkModeCheckbox.disabled = true;
    darkModeCheckbox.checked = false;
  }

} else if (isPotal) {
  if (darkModeCheckbox) {
    darkModeCheckbox.disabled = true;
    darkModeCheckbox.checked = false;
  }

} else if (isPhoto) {
  if (darkModeCheckbox) {
    darkModeCheckbox.disabled = true;
    darkModeCheckbox.checked = false;
  }

  if (darkModeSwitch) {
    darkModeSwitch.classList.add('is-disabled');
  }

  if (darkModeNotice) {
    darkModeNotice.hidden = false;
  }
}

    // ▼ ダークモードのスイッチ（既定はOFF。選択は他のページにも引き継ぐ） ▼
    const setDarkMode = (on) => {
  if (isTopPage) {
    // トップページでは html 要素のクラスを変更しない
    return;
  }
      if (on) {
        document.documentElement.classList.add('dark-mode');
      } else {
        document.documentElement.classList.remove('dark-mode');
      }
      try {
        localStorage.setItem('menuDarkMode', on ? '1' : '0');
      } catch (err) { /* 保存できない環境でも、そのページ内では切り替わる */ }
      applyMenuTextColor();
      if (darkModeCheckbox) darkModeCheckbox.checked = on;
    };
    if (darkModeCheckbox) {
      darkModeCheckbox.checked = isDarkMode();
      darkModeCheckbox.addEventListener('change', (e) => {
        setDarkMode(e.target.checked);
      });
    }

    // ▼ メニューの開閉管理：350px以下の「開く」ボタン ／ 画面外になったときの右上ボタン ▼
    const linksOpenBtn = menuArea.querySelector('#linksOpenBtn');
    const linksContainer = menuArea.querySelector('#pageLinksContainer');
    const menuOverlay = menuArea.querySelector('#menuOverlay');

    // 折りたたみ表示用：現在開いているページの名前を、展開ボタンの隣に表示する
    const linksCurrentChip = menuArea.querySelector('#linksCurrentChip');
    const currentLinkEl = linksContainer ? linksContainer.querySelector('.page-link-current') : null;
    if (linksCurrentChip && currentLinkEl) {
      linksCurrentChip.textContent = currentLinkEl.textContent;
    }

    let floatOpen = false;         // 右上ボタンからメニューを展開中かどうか
    let headerPlaceholder = null;  // 展開中、ヘッダーの元の場所を確保しておく空き要素

    // 暗い背景：どちらかのメニューが開いている間だけ表示
    const syncOverlay = () => {
      if (!menuOverlay || !header) return;
      if (floatOpen || header.classList.contains('links-menu-open')) {
        menuOverlay.classList.add('show');
      } else {
        menuOverlay.classList.remove('show');
      }
    };

    // 350px以下：ページリンクの展開／折りたたみ
    const setLinksMenu = (open) => {
      if (!header) return;
      if (open) {
        header.classList.add('links-menu-open');
      } else {
        header.classList.remove('links-menu-open');
      }
      if (linksOpenBtn) {
        linksOpenBtn.textContent = open ? '閉じる' : '開く';
        linksOpenBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      syncOverlay();
    };

    // 右上に表示するメニュー展開用ボタン（メニュー・パンくずリストが画面外のときだけフェードイン）
    const floatBtn = document.createElement('button');
    floatBtn.type = 'button';
    floatBtn.id = 'floatMenuBtn';
    floatBtn.className = 'float-menu-btn';
    floatBtn.setAttribute('aria-label', 'メニューを開く');
    floatBtn.innerHTML = '<span class="float-menu-icon"><span></span><span></span><span></span></span><span class="float-menu-label">メニュー</span>';
    document.body.appendChild(floatBtn);

// ▼ 右端ツール（拡大鏡・ページ内検索）／目次ジャンプ時の点滅 ▼
const ZOOM_LEVELS = [1, 1.25, 1.5, 1.75];

// 部分拡大レンズの設定
const LOUPE_MAGS = [2, 3, 4];                                   // 倍率
const LOUPE_SIZES = [                                           // レンズの大きさ（直径px）
  { key: 's', label: '小', px: 130 },
  { key: 'm', label: '中', px: 190 },
  { key: 'l', label: '大', px: 260 }
];
// レンズ内の複製に含めないもの（右端ツール・固定ボタン・スクリプトなど）
const LOUPE_REMOVE_SELECTOR = '.float-tool-btn, .float-tool-panel, .float-loupe, .back-to-top, .float-menu-btn, .menu-overlay, .toc-flash-box, .greeting-bubble, script, noscript';
// 複製に入れると読み込み・再生が始まってしまうもの（同じ大きさの空き枠に置き換える）
const LOUPE_MEDIA_SELECTOR = 'iframe, video, audio, object, embed';

// ページ本体(body)に zoom をかけても影響されないよう、<html> 直下に置く
const makeToolBtn = (id, ariaLabel, controls, iconSvg, text) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'float-tool-btn';
  btn.id = id;
  btn.setAttribute('aria-label', ariaLabel);
  btn.setAttribute('aria-haspopup', 'true');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', controls);
  btn.innerHTML = iconSvg + '<span class="float-tool-label">' + text + '</span>';
  document.documentElement.appendChild(btn);
  return btn;
};

const makeToolPanel = (id, extraClass, ariaLabel, html) => {
  const panel = document.createElement('div');
  panel.className = 'float-tool-panel ' + extraClass;
  panel.id = id;
  panel.setAttribute('role', 'group');
  panel.setAttribute('aria-label', ariaLabel);
  panel.innerHTML = html;
  document.documentElement.appendChild(panel);
  return panel;
};

// 検索ボタンを上、拡大鏡ボタンを下に積む（TOPに戻るボタンのすぐ上が拡大鏡）
const floatSearchFab = makeToolBtn(
  'floatSearchFab', 'ページ内検索を開く', 'floatSearchPanel',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
  '<circle cx="10.5" cy="10.5" r="6.5"></circle><line x1="15.5" y1="15.5" x2="21" y2="21"></line></svg>',
  '検索'
);
const floatZoomFab = makeToolBtn(
  'floatZoomFab', '拡大鏡を開く', 'floatZoomPanel',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
  '<circle cx="10.5" cy="10.5" r="6.5"></circle><line x1="15.5" y1="15.5" x2="21" y2="21"></line>' +
  '<line x1="7.8" y1="10.5" x2="13.2" y2="10.5"></line><line x1="10.5" y1="7.8" x2="10.5" y2="13.2"></line></svg>',
  '拡大'
);
floatZoomFab.insertAdjacentHTML('beforeend', '<span class="float-zoom-badge" id="floatZoomBadge"></span>');
const floatZoomBadge = floatZoomFab.querySelector('#floatZoomBadge');
floatZoomFab.insertAdjacentHTML('beforeend', '<span class="float-loupe-badge" id="floatLoupeBadge"></span>');

const floatZoomPanel = makeToolPanel(
  'floatZoomPanel', 'float-zoom-panel', '拡大鏡',
  '<span class="float-zoom-head"><span>拡大鏡（ページ全体）</span><span class="float-zoom-current" id="floatZoomCurrent">100%</span></span>' +
  '<span class="float-zoom-options">' +
  ZOOM_LEVELS.map((z) =>
    '<button type="button" class="float-zoom-opt" data-zoom="' + z + '" aria-pressed="' + (z === 1) + '">' +
    Math.round(z * 100) + '%</button>'
  ).join('') +
  '</span>' +
  '<span class="float-loupe-sep"></span>' +
  '<span class="float-zoom-head float-loupe-head"><span>部分拡大（レンズ）</span>' +
  '<button type="button" class="float-loupe-switch" id="floatLoupeSwitch" role="switch" aria-checked="false">' +
  '<span class="float-loupe-switch-knob"></span><span class="float-loupe-switch-text" id="floatLoupeSwitchText">オフ</span></button></span>' +
  '<span class="float-loupe-opts" id="floatLoupeOpts" hidden>' +
  '<span class="float-loupe-row"><span class="float-loupe-label">倍率</span><span class="float-zoom-options">' +
  LOUPE_MAGS.map((m) =>
    '<button type="button" class="float-zoom-opt float-loupe-mag-opt" data-mag="' + m + '" aria-pressed="' + (m === 3) + '">\u00d7' + m + '</button>'
  ).join('') +
  '</span></span>' +
  '<span class="float-loupe-row"><span class="float-loupe-label">大きさ</span><span class="float-zoom-options">' +
  LOUPE_SIZES.map((s) =>
    '<button type="button" class="float-zoom-opt float-loupe-size-opt" data-size="' + s.key + '" aria-pressed="' + (s.key === 'm') + '">' + s.label + '</button>'
  ).join('') +
  '</span></span>' +
  '<span class="float-loupe-hint">レンズをドラッグして動かします。矢印キーでも動かせ、+ / - で倍率を変えられます。</span>' +
  '</span>'
);
const floatZoomCurrent = floatZoomPanel.querySelector('#floatZoomCurrent');

const floatSearchPanel = makeToolPanel(
  'floatSearchPanel', 'float-search-panel', 'ページ内検索',
  '<span class="float-search-row">' +
  '<input type="search" class="float-search-input" id="floatSearchInput" placeholder="ページ内を検索" ' +
  'autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="ページ内を検索">' +
  '<button type="button" class="float-search-clear" id="floatSearchClear" aria-label="入力を消す" hidden>×</button>' +
  '</span>' +
  '<span class="float-search-row">' +
  '<span class="float-search-count" id="floatSearchCount" aria-live="polite">キーワードを入力</span>' +
  '<button type="button" class="float-search-step" id="floatSearchPrev" aria-label="前の検索結果" disabled>▲</button>' +
  '<button type="button" class="float-search-step" id="floatSearchNext" aria-label="次の検索結果" disabled>▼</button>' +
  '</span>'
);
const floatSearchInput = floatSearchPanel.querySelector('#floatSearchInput');
const floatSearchClear = floatSearchPanel.querySelector('#floatSearchClear');
const floatSearchCount = floatSearchPanel.querySelector('#floatSearchCount');
const floatSearchPrev = floatSearchPanel.querySelector('#floatSearchPrev');
const floatSearchNext = floatSearchPanel.querySelector('#floatSearchNext');

// 現在のページ拡大率（body の zoom）
const getPageZoom = () => Number(document.body.style.zoom) || 1;

// ---------- 位置：TOPに戻るボタン（右下）の真上に、拡大鏡→検索の順で積む ----------
// TOPに戻るボタンは body 内にあり zoom で拡大されるので、拡大率を掛けて合わせる。
// ホバー時にTOPに戻るボタンが 1.7 倍に膨らむ分も見込んで、重ならないようにしている。
function layoutToolUI() {
  const btt = document.querySelector('.back-to-top');
  const z = getPageZoom();
  const tabW = floatZoomFab.offsetWidth || 46;
  const tabH = floatZoomFab.offsetHeight || 54;
  let bottom = 30, h = 60;
  if (btt) {
    const cs = window.getComputedStyle(btt);
    bottom = parseFloat(cs.bottom) || bottom;
    h = btt.offsetHeight || h;
  }
  const zoomBottom = (bottom + h) * z + h * 0.35 * z + 10;
  const searchBottom = zoomBottom + tabH + 10;
  floatZoomFab.style.bottom = zoomBottom + 'px';
  floatSearchFab.style.bottom = searchBottom + 'px';
  // パネルは、対応するボタンの左隣に、下端をそろえて開く
  floatZoomPanel.style.right = (tabW + 8) + 'px';
  floatZoomPanel.style.bottom = zoomBottom + 'px';
  floatSearchPanel.style.right = (tabW + 8) + 'px';
  floatSearchPanel.style.bottom = searchBottom + 'px';
}

// ---------- 不透明度：背後のコンテンツが多いほど大きく透かす（1.0～0.3） ----------
const TOOL_ALPHA_MIN = 0.3;
const MEDIA_TAGS = /^(img|video|canvas|svg|picture|iframe|object|embed|input|select|textarea|button|hr)$/i;

// 「中身のある要素」か：画像などのメディア／直接の文字／背景画像をもつもの
const isContentEl = (el) => {
  if (MEDIA_TAGS.test(el.tagName)) return true;
  for (let n = el.firstChild; n; n = n.nextSibling) {
    if (n.nodeType === 3 && n.nodeValue.trim()) return true;
  }
  return window.getComputedStyle(el).backgroundImage !== 'none';
};

// 要素の背後を 3×3 の9点で調べ、中身のある点の割合(0～1)を返す
const coverageOf = (el) => {
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return 0;
  const oldPointerEvents = el.style.pointerEvents;
  el.style.pointerEvents = 'none';
  let hit = 0;
  let total = 0;
  try {
    [0.2, 0.5, 0.8].forEach((fy) => {
      [0.2, 0.5, 0.8].forEach((fx) => {
        total++;
        const t = document.elementFromPoint(r.left + r.width * fx, r.top + r.height * fy);
        if (!t || t === document.body || t === document.documentElement) return;
        if (t.closest('.float-tool-btn, .float-tool-panel, .float-loupe, .common-header-bar, .float-menu-btn, .toc-flash-box')) return;
        if (isContentEl(t)) hit++;
      });
    });
  } finally {
    el.style.pointerEvents = oldPointerEvents;
  }
  return hit / total;
};

const applyToolOpacity = () => {
  const isDark =
    document.documentElement.classList.contains('dark-mode') ||
    document.body.classList.contains('dark-mode');
  const base = isDark ? '30, 32, 36' : '255, 255, 255';
  [floatZoomFab, floatSearchFab, floatZoomPanel, floatSearchPanel].forEach((el) => {
    if (!el.classList.contains('show') && !el.classList.contains('is-open')) return;
    const alpha = 1 - (1 - TOOL_ALPHA_MIN) * coverageOf(el);
    el.style.setProperty('--ui-bg', 'rgba(' + base + ', ' + alpha.toFixed(2) + ')');
  });
};

let toolOpacityTimer = null;
const queueToolOpacity = () => {
  if (toolOpacityTimer) return;
  toolOpacityTimer = setTimeout(() => {
    toolOpacityTimer = null;
    applyToolOpacity();
  }, 80);
};
window.addEventListener('scroll', queueToolOpacity, true);
window.addEventListener('resize', queueToolOpacity);
new MutationObserver(queueToolOpacity).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['class']
});

// ---------- 表示・開閉の管理 ----------
let menuOutOfView = false;     // メニューバーが画面外に出ているか
let zoomPanelOpen = false;
let loupeOn = false;          // 部分拡大レンズが出ているか
let searchPanelOpen = false;

// ボタンは、メニューが画面外のとき、またはパネルを開いている間だけ出す
const syncToolVisibility = () => {
  const visible = (menuOutOfView || zoomPanelOpen || searchPanelOpen || loupeOn) && !floatOpen;
  floatZoomFab.classList.toggle('show', visible);
  floatSearchFab.classList.toggle('show', visible);
  layoutToolUI();
  queueToolOpacity();
};

const setZoomPanelOpen = (open) => {
  if (open && searchPanelOpen) setSearchPanelOpen(false);
  zoomPanelOpen = open;
  floatZoomPanel.classList.toggle('is-open', open);
  floatZoomFab.setAttribute('aria-expanded', open ? 'true' : 'false');
  floatZoomFab.setAttribute('aria-label', open ? '拡大鏡を閉じる' : '拡大鏡を開く');
  syncToolVisibility();
  if (open) {
    applyToolOpacity();
    setTimeout(applyToolOpacity, 320); // 開くアニメーション後の位置でもう一度判定
  }
};

// 現在の倍率を、パネルのボタン・バッジ・表示に反映する
const syncZoomUI = (zoom) => {
  floatZoomPanel.querySelectorAll('.float-zoom-opt[data-zoom]').forEach((btn) => {
    btn.setAttribute('aria-pressed', Number(btn.dataset.zoom) === zoom ? 'true' : 'false');
  });
  const label = Math.round(zoom * 100) + '%';
  floatZoomCurrent.textContent = label;
  floatZoomBadge.textContent = zoom === 1 ? '' : label;
};

floatZoomFab.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  setZoomPanelOpen(!zoomPanelOpen);
});

floatZoomPanel.addEventListener('click', (e) => {
  e.stopPropagation();
  const btn = e.target.closest ? e.target.closest('.float-zoom-opt[data-zoom]') : null;
  if (btn) applyPageZoom(btn.dataset.zoom);
});

// ---------- 部分拡大レンズ ----------
// 拡大鏡パネルの「部分拡大」をオンにすると、丸いレンズが現れる。
// レンズの中には、ページ（body）の複製を拡大して置き、レンズの中心の真下にある部分が中心に来るよう位置を合わせる。
// ドラッグ／矢印キーで動かせて、スクロールしても中身は追従する。ページ側が変化したときは複製を作り直す。
const floatLoupe = document.createElement('div');
floatLoupe.className = 'float-loupe';
floatLoupe.id = 'floatLoupe';
floatLoupe.tabIndex = 0;
floatLoupe.setAttribute('role', 'group');
floatLoupe.setAttribute('aria-label', '部分拡大レンズ（ドラッグか矢印キーで移動、+と-で倍率、Escで閉じる）');
floatLoupe.innerHTML =
  '<div class="float-loupe-view"><div class="float-loupe-stage" aria-hidden="true"></div></div>' +
  '<span class="float-loupe-mag" id="floatLoupeMag"></span>' +
  '<button type="button" class="float-loupe-close" id="floatLoupeClose" aria-label="部分拡大を閉じる">\u00d7</button>';
document.documentElement.appendChild(floatLoupe);

const loupeView = floatLoupe.querySelector('.float-loupe-view');
const loupeStage = floatLoupe.querySelector('.float-loupe-stage');
loupeStage.setAttribute('inert', '');
const floatLoupeMagLabel = floatLoupe.querySelector('#floatLoupeMag');
const floatLoupeClose = floatLoupe.querySelector('#floatLoupeClose');

const floatLoupeSwitch = floatZoomPanel.querySelector('#floatLoupeSwitch');
const floatLoupeSwitchText = floatZoomPanel.querySelector('#floatLoupeSwitchText');
const floatLoupeOpts = floatZoomPanel.querySelector('#floatLoupeOpts');
const floatLoupeBadge = floatZoomFab.querySelector('#floatLoupeBadge');
const loupeOpenBtn = menuArea.querySelector('#loupeOpenBtn');
// 三点リーダー内の「季節画像図鑑」ボタン：メニューを閉じて図鑑モーダルを開く
    const menuZukanOpenBtn = menuArea.querySelector('#menuZukanOpenBtn');
    if (menuZukanOpenBtn) {
      menuZukanOpenBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (ellipsisMenu) ellipsisMenu.classList.remove('show');
        requestAnimationFrame(() => {
          if (typeof window.openSeasonZukan === 'function') {
            window.openSeasonZukan();
          } else {
            const backdrop = document.getElementById('seasonZukanBackdrop');
            if (backdrop) backdrop.classList.add('is-open');
          }
        });
      });
    }

let loupeMag = 3;            // 倍率
let loupeSizeKey = 'm';      // レンズの大きさ（LOUPE_SIZES の key）
let loupeX = -1;             // レンズの中心（画面上の位置）。-1 は未設定
let loupeY = -1;
let loupeRaf = 0;
let loupeRefreshAt = 0;
let loupeRefreshTimer = null;
let loupeObserver = null;
let loupeDrag = null;

const loupeSizePx = () => {
  const preset = (LOUPE_SIZES.find((s) => s.key === loupeSizeKey) || LOUPE_SIZES[1]).px;
  const limit = Math.min(document.documentElement.clientWidth, window.innerHeight) - 16;
  return Math.max(80, Math.min(preset, limit));
};

const clampLoupe = () => {
  loupeX = Math.min(Math.max(loupeX, 0), document.documentElement.clientWidth);
  loupeY = Math.min(Math.max(loupeY, 0), window.innerHeight);
};

// レンズの位置・大きさと、中身の位置合わせ
const updateLoupe = () => {
  loupeRaf = 0;
  if (!loupeOn) return;
  const size = loupeSizePx();
  floatLoupe.style.width = size + 'px';
  floatLoupe.style.height = size + 'px';
  floatLoupe.style.left = (loupeX - size / 2) + 'px';
  floatLoupe.style.top = (loupeY - size / 2) + 'px';
  const half = (floatLoupe.clientWidth || (size - 8)) / 2;   // 枠線を除いた内側の半分
  const px = loupeX + (window.pageXOffset || 0);             // レンズの中心にあるページ上の位置
  const py = loupeY + (window.pageYOffset || 0);
  loupeStage.style.transform =
    'translate(' + (half - px * loupeMag) + 'px,' + (half - py * loupeMag) + 'px) scale(' + loupeMag + ')';
};

const queueLoupeUpdate = () => {
  if (!loupeOn || loupeRaf) return;
  loupeRaf = requestAnimationFrame(updateLoupe);
};

// ページの複製を作り直す（iframe・動画などは同じ大きさの空き枠に置き換える。スクリプトや右端ツールは複製しない）
const rebuildLoupeStage = () => {
  loupeRefreshAt = Date.now();
  const body = document.body;
  const z = getPageZoom();
  const root = document.createElement('body');
  root.className = body.className;
  if (body.id) root.id = body.id;
  root.style.cssText = body.style.cssText;

  for (let n = body.firstChild; n; n = n.nextSibling) {
    if (n.nodeType === 1) {
      if (n.matches(LOUPE_REMOVE_SELECTOR)) continue;
      root.appendChild(n.cloneNode(true));
    } else if (n.nodeType === 3) {
      root.appendChild(n.cloneNode(false));
    }
  }
  Array.prototype.forEach.call(root.querySelectorAll(LOUPE_REMOVE_SELECTOR), (el) => {
    if (el.parentNode) el.parentNode.removeChild(el);
  });

  // 読み込み・再生が始まらないよう、まだページに入れていないうちに置き換える
  const origMedia = body.querySelectorAll(LOUPE_MEDIA_SELECTOR);
  const cloneMedia = root.querySelectorAll(LOUPE_MEDIA_SELECTOR);
  const sameMedia = origMedia.length === cloneMedia.length;
  Array.prototype.forEach.call(cloneMedia, (el, i) => {
    const ph = document.createElement('div');
    ph.className = 'float-loupe-ph';
    if (sameMedia) {
      const r = origMedia[i].getBoundingClientRect();
      const disp = window.getComputedStyle(origMedia[i]).display;
      ph.style.width = (r.width / z) + 'px';
      ph.style.height = (r.height / z) + 'px';
      ph.style.display = disp === 'none' ? 'none' : (disp === 'inline' ? 'inline-block' : disp);
    } else {
      ph.style.width = '300px';
      ph.style.height = '150px';
    }
    if (el.parentNode) el.parentNode.replaceChild(ph, el);
  });

  // canvas は描いた内容もコピーする
  const origCanvas = body.querySelectorAll('canvas');
  const cloneCanvas = root.querySelectorAll('canvas');
  if (origCanvas.length === cloneCanvas.length) {
    Array.prototype.forEach.call(cloneCanvas, (c, i) => {
      try { c.getContext('2d').drawImage(origCanvas[i], 0, 0); } catch (err) { /* 描けなくても続行 */ }
    });
  }

  // ページの背景色をレンズの背景にも使う
  const bgOf = (el) => {
    const c = window.getComputedStyle(el).backgroundColor;
    return (c && c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)') ? c : '';
  };
  const dark = document.documentElement.classList.contains('dark-mode');
  loupeView.style.backgroundColor = bgOf(body) || bgOf(document.documentElement) || (dark ? '#1e2024' : '#ffffff');

  loupeStage.textContent = '';
  loupeStage.style.width = document.documentElement.clientWidth + 'px';
  loupeStage.appendChild(root);
  updateLoupe();
};

// ページが変化したら、少し待ってから作り直す（連続する変化は 0.8 秒に 1 回までにまとめる）
const scheduleLoupeRefresh = () => {
  if (!loupeOn || loupeRefreshTimer) return;
  const wait = Math.max(250, 800 - (Date.now() - loupeRefreshAt));
  loupeRefreshTimer = setTimeout(() => {
    loupeRefreshTimer = null;
    if (loupeOn) rebuildLoupeStage();
  }, wait);
};

const syncLoupeUI = () => {
  floatLoupeSwitch.setAttribute('aria-checked', loupeOn ? 'true' : 'false');
  floatLoupeSwitchText.textContent = loupeOn ? 'オン' : 'オフ';
  floatLoupeOpts.hidden = !loupeOn;
  floatZoomPanel.querySelectorAll('.float-loupe-mag-opt').forEach((btn) => {
    btn.setAttribute('aria-pressed', Number(btn.dataset.mag) === loupeMag ? 'true' : 'false');
  });
  floatZoomPanel.querySelectorAll('.float-loupe-size-opt').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.size === loupeSizeKey ? 'true' : 'false');
  });
  floatLoupeMagLabel.textContent = '\u00d7' + loupeMag;
  floatLoupeBadge.textContent = loupeOn ? '\u00d7' + loupeMag : '';
  if (loupeOpenBtn) loupeOpenBtn.textContent = loupeOn ? '閉じる' : '開く';
};

const setLoupeOn = (on) => {
  if (on === loupeOn) {
    syncLoupeUI();
    return;
  }
  loupeOn = on;
  if (on) {
    if (loupeX < 0 || loupeY < 0) {
      loupeX = document.documentElement.clientWidth / 2;
      loupeY = window.innerHeight * 0.3;   // 設定パネル（下寄り）と重ならないよう、少し上に出す
    }
    clampLoupe();
    rebuildLoupeStage();
    floatLoupe.classList.add('show');
    if (!loupeObserver && typeof MutationObserver !== 'undefined') {
      loupeObserver = new MutationObserver(scheduleLoupeRefresh);
      loupeObserver.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true });
    }
  } else {
    floatLoupe.classList.remove('show');
    clearTimeout(loupeRefreshTimer);
    loupeRefreshTimer = null;
    if (loupeObserver) {
      loupeObserver.disconnect();
      loupeObserver = null;
    }
    setTimeout(() => { if (!loupeOn) loupeStage.textContent = ''; }, 300);   // 消えるアニメーション後に複製を捨てる
  }
  syncLoupeUI();
  syncToolVisibility();
};

const applyLoupeSettings = () => {
  syncLoupeUI();
  queueLoupeUpdate();
};

const stepLoupeMag = (dir) => {
  const i = LOUPE_MAGS.indexOf(loupeMag);
  const next = LOUPE_MAGS[Math.min(Math.max(i + dir, 0), LOUPE_MAGS.length - 1)];
  if (next === loupeMag) return;
  loupeMag = next;
  applyLoupeSettings();
};

// パネル内のスイッチ・倍率・大きさ
floatZoomPanel.addEventListener('click', (e) => {
  const t = e.target.closest ? e.target.closest('button') : null;
  if (!t) return;
  if (t.id === 'floatLoupeSwitch') {
    setLoupeOn(!loupeOn);
  } else if (t.classList.contains('float-loupe-mag-opt')) {
    loupeMag = Number(t.dataset.mag);
    applyLoupeSettings();
  } else if (t.classList.contains('float-loupe-size-opt')) {
    loupeSizeKey = t.dataset.size;
    applyLoupeSettings();
  }
});

// 三点リーダー内の「部分拡大」ボタン：メニューを閉じて、レンズと設定パネルを開く
if (loupeOpenBtn) {
  loupeOpenBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (ellipsisMenu) ellipsisMenu.classList.remove('show');
    if (loupeOn) {
      setLoupeOn(false);
    } else {
      setLoupeOn(true);
      setZoomPanelOpen(true);
    }
  });
}

// レンズを動かす（マウス・タッチ・ペン共通）
floatLoupe.addEventListener('pointerdown', (e) => {
  if (e.target.closest && e.target.closest('.float-loupe-close')) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  e.preventDefault();
  loupeDrag = { id: e.pointerId, dx: loupeX - e.clientX, dy: loupeY - e.clientY };
  try { floatLoupe.setPointerCapture(e.pointerId); } catch (err) { /* 取れなくても動かせる */ }
  floatLoupe.classList.add('is-dragging');
  floatLoupe.focus({ preventScroll: true });
});
floatLoupe.addEventListener('pointermove', (e) => {
  if (!loupeDrag || e.pointerId !== loupeDrag.id) return;
  loupeX = e.clientX + loupeDrag.dx;
  loupeY = e.clientY + loupeDrag.dy;
  clampLoupe();
  queueLoupeUpdate();
});
const endLoupeDrag = (e) => {
  if (!loupeDrag || e.pointerId !== loupeDrag.id) return;
  try { floatLoupe.releasePointerCapture(e.pointerId); } catch (err) { /* 何もしない */ }
  loupeDrag = null;
  floatLoupe.classList.remove('is-dragging');
};
floatLoupe.addEventListener('pointerup', endLoupeDrag);
floatLoupe.addEventListener('pointercancel', endLoupeDrag);

// キーボード：矢印キーで移動（Shiftで大きく）、+ / - で倍率
floatLoupe.addEventListener('keydown', (e) => {
  if (e.target !== floatLoupe) return;
  const step = e.shiftKey ? 80 : 24;
  switch (e.key) {
    case 'ArrowLeft':  loupeX -= step; break;
    case 'ArrowRight': loupeX += step; break;
    case 'ArrowUp':    loupeY -= step; break;
    case 'ArrowDown':  loupeY += step; break;
    case '+': case '=': stepLoupeMag(1); e.preventDefault(); return;
    case '-': case '_': stepLoupeMag(-1); e.preventDefault(); return;
    default: return;
  }
  e.preventDefault();
  clampLoupe();
  queueLoupeUpdate();
});

// クリックしてもパネルが閉じないようにする（外側クリックで閉じる処理の対象外）
floatLoupe.addEventListener('click', (e) => { e.stopPropagation(); });
floatLoupeClose.addEventListener('click', (e) => {
  e.stopPropagation();
  setLoupeOn(false);
});

window.addEventListener('scroll', queueLoupeUpdate, { passive: true });
window.addEventListener('resize', () => {
  if (!loupeOn) return;
  clampLoupe();
  queueLoupeUpdate();
  scheduleLoupeRefresh();
});
window.addEventListener('load', scheduleLoupeRefresh);
// 画像の読み込みでページの高さが変わったとき（レンズ内の複製の読み込みは除く）
document.addEventListener('load', (e) => {
  const t = e.target;
  if (!loupeOn || !t || t.tagName !== 'IMG') return;
  if (t.closest && t.closest('.float-loupe')) return;
  scheduleLoupeRefresh();
}, true);

syncLoupeUI();


// ---------- ページ内検索 ----------
// 全角/半角・大文字/小文字・ひらがな/カタカナの違いを無視して探す。
// 1文字は必ず1文字に変換するので、検索用に変換した文字列の位置が元の文字列の位置と一致する。
const foldChar = (c) => {
  let n = c.normalize('NFKC');
  if (n.length !== 1) n = c;
  const code = n.charCodeAt(0);
  if (code >= 0x30A1 && code <= 0x30F6) n = String.fromCharCode(code - 0x60); // カタカナ→ひらがな
  const lower = n.toLowerCase();
  return lower.length === 1 ? lower : n;
};
const foldText = (s) => s.replace(/[\s\S]/g, foldChar);

const SEARCH_SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'IFRAME', 'SVG', 'CANVAS', 'OBJECT']);
const SEARCH_EXCLUDE_SELECTOR = '.common-header-bar, .back-to-top, .menu-overlay, .float-menu-btn, mark.pgsearch-hit';
const SEARCH_MAX_HITS = 2000;

let searchHits = [];
let searchIndex = -1;
let searchCapped = false;
let lastSearchQuery = '';
let searchTimer = null;

const updateSearchCount = () => {
  const n = searchHits.length;
  const hasQuery = floatSearchInput.value.trim() !== '';
  floatSearchClear.hidden = floatSearchInput.value === '';
  floatSearchPrev.disabled = n < 2;
  floatSearchNext.disabled = n < 2;
  if (!hasQuery) {
    floatSearchCount.textContent = 'キーワードを入力';
  } else if (n === 0) {
    floatSearchCount.textContent = '見つかりません';
  } else {
    floatSearchCount.textContent = (searchIndex + 1) + ' / ' + n + (searchCapped ? '+' : '') + ' 件';
  }
};

const clearSearchMarks = () => {
  const parents = new Set();
  document.querySelectorAll('mark.pgsearch-hit').forEach((mark) => {
    const parent = mark.parentNode;
    if (!parent) return;
    parents.add(parent);
    while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
    parent.removeChild(mark);
  });
  parents.forEach((p) => p.normalize()); // 分割された文字列をもとに戻す
  searchHits = [];
  searchIndex = -1;
  searchCapped = false;
};

// 検索対象になる（見えている）文字列ノードを集める。メニュー・ボタン類は除く
const collectSearchNodes = () => {
  const nodes = [];
  const visibleCache = new Map();
  const isVisible = (el) => {
    if (visibleCache.has(el)) return visibleCache.get(el);
    const ok = el.getClientRects().length > 0 && window.getComputedStyle(el).visibility !== 'hidden';
    visibleCache.set(el, ok);
    return ok;
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const p = node.parentElement;
      if (!p || SEARCH_SKIP_TAGS.has(p.tagName.toUpperCase())) return NodeFilter.FILTER_REJECT;
      if (p.closest(SEARCH_EXCLUDE_SELECTOR)) return NodeFilter.FILTER_REJECT;
      return isVisible(p) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  while (walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
};

const setCurrentHit = (i) => {
  if (searchHits[searchIndex]) searchHits[searchIndex].classList.remove('is-current');
  searchIndex = i;
  const mark = searchHits[i];
  if (mark) {
    mark.classList.add('is-current');
    mark.scrollIntoView({ block: 'center', inline: 'nearest' });
  }
  updateSearchCount();
};

const stepSearch = (dir) => {
  const n = searchHits.length;
  if (n === 0) return;
  setCurrentHit((searchIndex + dir + n) % n);
};

const runSearch = (raw) => {
  clearTimeout(searchTimer);
  searchTimer = null;
  clearSearchMarks();
  const query = foldText(raw.trim());
  lastSearchQuery = query;
  if (!query) {
    updateSearchCount();
    return;
  }

  const hits = [];
  const nodes = collectSearchNodes();
  outer:
  for (const node of nodes) {
    const hay = foldText(node.nodeValue);
    const starts = [];
    let idx = hay.indexOf(query);
    while (idx !== -1) {
      starts.push(idx);
      if (hits.length + starts.length >= SEARCH_MAX_HITS) {
        searchCapped = true;
        break;
      }
      idx = hay.indexOf(query, idx + query.length);
    }
    // 後ろから囲むと、前の位置がずれない
    for (let i = starts.length - 1; i >= 0; i--) {
      const range = document.createRange();
      range.setStart(node, starts[i]);
      range.setEnd(node, starts[i] + query.length);
      const mark = document.createElement('mark');
      mark.className = 'pgsearch-hit';
      range.surroundContents(mark);
      hits.push(mark);
    }
    if (searchCapped) break outer;
  }
  hits.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  searchHits = hits;

  // いま見えている位置に一番近い（それ以降で最初の）ヒットから始める
  let start = hits.findIndex((m) => m.getBoundingClientRect().top >= 0);
  if (start < 0) start = 0;
  if (hits.length) {
    setCurrentHit(start);
  } else {
    updateSearchCount();
  }
};

const setSearchPanelOpen = (open) => {
  if (open && zoomPanelOpen) setZoomPanelOpen(false);
  searchPanelOpen = open;
  floatSearchPanel.classList.toggle('is-open', open);
  floatSearchFab.setAttribute('aria-expanded', open ? 'true' : 'false');
  floatSearchFab.setAttribute('aria-label', open ? 'ページ内検索を閉じる' : 'ページ内検索を開く');
  syncToolVisibility();
  if (open) {
    applyToolOpacity();
    setTimeout(applyToolOpacity, 320);
    setTimeout(() => {
      floatSearchInput.focus({ preventScroll: true });
      floatSearchInput.select();
    }, 30);
    if (floatSearchInput.value.trim()) runSearch(floatSearchInput.value);
  } else {
    clearTimeout(searchTimer);
    searchTimer = null;
    clearSearchMarks();
    updateSearchCount();
  }
};

floatSearchFab.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  setSearchPanelOpen(!searchPanelOpen);
});

floatSearchPanel.addEventListener('click', (e) => {
  e.stopPropagation();
});

// 入力：日本語入力の変換中は検索せず、確定してから探す
let searchComposing = false;
floatSearchInput.addEventListener('compositionstart', () => { searchComposing = true; });
floatSearchInput.addEventListener('compositionend', () => {
  searchComposing = false;
  runSearch(floatSearchInput.value);
});
floatSearchInput.addEventListener('input', () => {
  floatSearchClear.hidden = floatSearchInput.value === '';
  if (searchComposing) return;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => runSearch(floatSearchInput.value), 200);
});
floatSearchInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  if (e.isComposing || e.keyCode === 229) return; // 変換確定のEnterは無視
  e.preventDefault();
  if (foldText(floatSearchInput.value.trim()) !== lastSearchQuery) {
    runSearch(floatSearchInput.value); // 入力直後のEnter：まず検索する
  } else {
    stepSearch(e.shiftKey ? -1 : 1);   // Enterで次へ、Shift+Enterで前へ
  }
});
floatSearchPrev.addEventListener('click', () => stepSearch(-1));
floatSearchNext.addEventListener('click', () => stepSearch(1));
floatSearchClear.addEventListener('click', () => {
  floatSearchInput.value = '';
  runSearch('');
  floatSearchInput.focus({ preventScroll: true });
});

// 拡大鏡パネルは、外側をクリックしたら閉じる。検索パネルは読みながら使うので閉じない
document.addEventListener('click', (e) => {
  if (zoomPanelOpen && !floatZoomPanel.contains(e.target) && !floatZoomFab.contains(e.target)) {
    setZoomPanelOpen(false);
  }
});
// Escキーで、開いているパネルを閉じる
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' && e.key !== 'Esc') return;
  if (searchPanelOpen) {
    setSearchPanelOpen(false);
    floatSearchFab.focus({ preventScroll: true });
  } else if (zoomPanelOpen) {
    setZoomPanelOpen(false);
    floatZoomFab.focus({ preventScroll: true });
  } else if (loupeOn) {
    setLoupeOn(false);
  }
});

// TOPに戻るボタンの画像が読み込まれて大きさが決まったら、位置を取り直す
window.addEventListener('load', layoutToolUI);

// 拡大率を変更し、メニュー内の選択欄と右端のパネルを同期する
const applyPageZoom = (value) => {
  const zoom = Number(value);

  if (!ZOOM_LEVELS.includes(zoom)) return;

  document.body.style.zoom = String(zoom);

  const menuSelect = menuArea.querySelector('#pageZoomSelect');
  if (menuSelect) menuSelect.value = String(zoom);
  syncZoomUI(zoom);

  // 拡大率変更後にヘッダーのレイアウトを再計算
  if (typeof scheduleFit === 'function') {
    scheduleFit();
  }
  updateFloatBtn();
};

// 三点リーダー内の選択欄
const pageZoomSelect = menuArea.querySelector('#pageZoomSelect');
if (pageZoomSelect) {
  pageZoomSelect.value = '1';
  pageZoomSelect.addEventListener('change', (e) => {
    applyPageZoom(e.target.value);
  });
}

// 三点リーダー内の「ページ内検索」ボタン：メニューを閉じて、検索パネルを開く
const pageSearchOpenBtn = menuArea.querySelector('#pageSearchOpenBtn');
if (pageSearchOpenBtn) {
  pageSearchOpenBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (ellipsisMenu) ellipsisMenu.classList.remove('show');
    setSearchPanelOpen(true);
  });
}

const updateFloatBtn = () => {
  menuOutOfView = menuArea.getBoundingClientRect().bottom <= 0;
  floatBtn.classList.toggle('show', menuOutOfView && !floatOpen);

  // 右上のメニューを展開している間は、右端ツールのパネルを閉じる
  if (floatOpen) {
    if (zoomPanelOpen) setZoomPanelOpen(false);
    if (searchPanelOpen) setSearchPanelOpen(false);
  }
  syncToolVisibility();
};

// ▼ 目次から移動したとき、移動先のセクションを囲って2秒間点滅させる ▼
const TOC_FLASH_MS = 2000;
let tocFlashBox = null;
let tocFlashTimer = null;
let tocFlashRaf = 0;

const clearTocFlash = () => {
  clearTimeout(tocFlashTimer);
  cancelAnimationFrame(tocFlashRaf);
  tocFlashTimer = null;
  tocFlashRaf = 0;
  if (tocFlashBox && tocFlashBox.parentNode) tocFlashBox.parentNode.removeChild(tocFlashBox);
  tocFlashBox = null;
};

const findTocTarget = (id) => {
  if (!id) return null;
  return document.getElementById(id) ||
    document.querySelector('[name="' + id.replace(/"/g, '\\"') + '"]');
};

const isHeadingEl = (el) => /^H[1-6]$/.test(el.tagName);

// 見出しなら「次の同レベル以上の見出しの手前まで」をそのセクションとして扱う
const sectionElementsOf = (el) => {
  if (!isHeadingEl(el)) return [el];
  const level = Number(el.tagName.charAt(1));
  const levelSel = [1, 2, 3, 4, 5, 6].filter((n) => n <= level).map((n) => 'h' + n).join(',');
  const els = [el];
  for (let s = el.nextElementSibling; s; s = s.nextElementSibling) {
    if (isHeadingEl(s) && Number(s.tagName.charAt(1)) <= level) break;
    if (s.querySelector(levelSel)) break;
    els.push(s);
  }
  return els;
};

const unionRect = (els) => {
  let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
  els.forEach((el) => {
    const rc = el.getBoundingClientRect();
    if (!rc.width || !rc.height) return;
    l = Math.min(l, rc.left);
    t = Math.min(t, rc.top);
    r = Math.max(r, rc.right);
    b = Math.max(b, rc.bottom);
  });
  return l === Infinity ? null : { left: l, top: t, right: r, bottom: b };
};

// 点滅させる範囲（セクション全体）の矩形を、いまの画面位置で求める
const measureTocSection = (target) => {
  let el = target;
  const rc = el.getBoundingClientRect();
  if (!rc.width || !rc.height) { // 中身のないアンカーなどは、隣・親の要素を代わりに囲む
    const p = el.parentElement;
    if (p && isHeadingEl(p)) el = p;
    else if (el.nextElementSibling) el = el.nextElementSibling;
    else if (p && p !== document.body && p !== document.documentElement) el = p;
    else return null;
  }
  let els = sectionElementsOf(el);
  let rect = unionRect(els);
  if (!rect) return null;
  const tooTall = () => rect.bottom - rect.top > window.innerHeight * 1.5;
  if (tooTall()) {
    // 画面に収まらないほど長いときは、先頭の見出しだけを囲む
    const heading = isHeadingEl(el) ? el : el.querySelector('h1,h2,h3,h4,h5,h6');
    if (heading) {
      els = [heading];
      rect = unionRect(els) || rect;
    }
  }
  return rect;
};

const startTocFlash = (target) => {
  clearTocFlash();
  const box = document.createElement('span');
  box.className = 'toc-flash-box';
  box.setAttribute('aria-hidden', 'true');
  document.documentElement.appendChild(box);
  tocFlashBox = box;

  const PAD = 6;
  const place = () => {
    const rect = measureTocSection(target);
    if (!rect) {
      box.style.display = 'none';
    } else {
      // 画面からはみ出す場合も、見える範囲に枠が出るよう画面内に収める
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const left = Math.max(2, rect.left - PAD);
      const top = Math.max(2, rect.top - PAD);
      const right = Math.min(vw - 2, rect.right + PAD);
      const bottom = Math.min(vh - 2, rect.bottom + PAD);
      if (right - left < 4 || bottom - top < 4) {
        box.style.display = 'none';
      } else {
        box.style.display = 'block';
        box.style.left = left + 'px';
        box.style.top = top + 'px';
        box.style.width = (right - left) + 'px';
        box.style.height = (bottom - top) + 'px';
      }
    }
    tocFlashRaf = requestAnimationFrame(place); // スクロール・拡大に追従
  };
  place();
  tocFlashTimer = setTimeout(clearTocFlash, TOC_FLASH_MS);
};

// スムーズスクロールが止まってから点滅を始める（移動中に点滅が終わってしまわないように）
const flashAfterScroll = (id) => {
  const target = findTocTarget(id);
  if (!target) return;
  const t0 = performance.now();
  let last = window.scrollY;
  let stable = 0;
  const tick = () => {
    const y = window.scrollY;
    stable = Math.abs(y - last) < 1 ? stable + 1 : 0;
    last = y;
    const elapsed = performance.now() - t0;
    if ((stable >= 8 && elapsed > 80) || elapsed > 1500) {
      startTocFlash(target);
    } else {
      requestAnimationFrame(tick);
    }
  };
  requestAnimationFrame(tick);
};

if (tocMenu) {
  tocMenu.addEventListener('click', (e) => {
    const a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.indexOf('#') < 0) return;
    let url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }
    let id = url.hash.replace(/^#/, '');
    try { id = decodeURIComponent(id); } catch (err) { /* そのまま使う */ }
    if (!id) return;
    if (url.origin === location.origin && url.pathname === location.pathname) {
      flashAfterScroll(id);          // 同じページ内の移動
    } else {
      try {                          // 別ページへ移動：到着後に点滅させる
        sessionStorage.setItem('tocFlashTarget', JSON.stringify({
          path: url.pathname, id: id, t: Date.now()
        }));
      } catch (err) { /* 保存できない環境では点滅なしで移動 */ }
    }
  });
}

// 別ページの目次から移動してきたとき
try {
  const raw = sessionStorage.getItem('tocFlashTarget');
  if (raw) {
    sessionStorage.removeItem('tocFlashTarget');
    const d = JSON.parse(raw);
    if (d && d.id && d.path === location.pathname && Date.now() - d.t < 15000) {
      if (document.readyState === 'complete') {
        flashAfterScroll(d.id);
      } else {
        window.addEventListener('load', () => flashAfterScroll(d.id));
      }
    }
  }
} catch (err) { /* sessionStorageが使えない環境では何もしない */ }

    // 右上ボタンからの展開：実際のメニューバーを画面上部に固定表示する
    const setFloatMenu = (open) => {
      if (!header || floatOpen === open) return;
      floatOpen = open;
      if (open) {
        // 固定表示にするとヘッダーの場所が詰まってしまうため、同じ高さの空き要素を置いて位置を維持
        headerPlaceholder = document.createElement('div');
        headerPlaceholder.style.height = header.offsetHeight + 'px';
        header.parentNode.insertBefore(headerPlaceholder, header);
        header.classList.add('float-open');
      } else {
        header.classList.remove('float-open');
        if (headerPlaceholder && headerPlaceholder.parentNode) {
          headerPlaceholder.parentNode.removeChild(headerPlaceholder);
        }
        headerPlaceholder = null;
        if (tocMenu) tocMenu.classList.remove('show');
        if (ellipsisMenu) ellipsisMenu.classList.remove('show');
        setLinksMenu(false);
      }
      syncOverlay();
      updateFloatBtn();
    };

    floatBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setFloatMenu(true);
    });

    // 固定表示中にメニュー内のリンクを押したら、メニューを閉じる
    header.addEventListener('click', (e) => {
      const clickedLink = e.target.closest ? e.target.closest('a') : null;
      if (clickedLink && floatOpen) setFloatMenu(false);
    });

    // 「開く」ボタン（350px以下のみ表示）
    if (linksOpenBtn) {
      linksOpenBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !header.classList.contains('links-menu-open');
        if (tocMenu) tocMenu.classList.remove('show');
        if (ellipsisMenu) ellipsisMenu.classList.remove('show');
        setLinksMenu(willOpen);
      });
    }

    // Escキーで閉じる
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' || e.key === 'Esc') {
        setFloatMenu(false);
        setLinksMenu(false);
      }
    });

    // 画面幅が変わったら（レイアウトが変わるので）「開く」メニューを閉じる
    // ※スマホでアドレスバーが出入りするだけの高さの変化では閉じない
    let lastViewportWidth = window.innerWidth;
    window.addEventListener('resize', () => {
      if (window.innerWidth !== lastViewportWidth) {
        lastViewportWidth = window.innerWidth;
        setLinksMenu(false);
      }
      updateFloatBtn();
    });

    // スクロールに合わせて右上ボタンの表示・非表示を切り替え
    let scrollTicking = false;
    window.addEventListener('scroll', () => {
      if (scrollTicking) return;
      scrollTicking = true;
      const run = () => {
        scrollTicking = false;
        updateFloatBtn();
      };
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(run);
      } else {
        run();
      }
    });
    updateFloatBtn();

    // メニュー外部をクリックしたときにメニューを閉じる処理
    document.addEventListener('click', (e) => {
      // 暗い背景（オーバーレイ）など、メニュー外をクリックしたら右上ボタンからの展開メニューも閉じる
      if (floatOpen && !header.contains(e.target)) {
        setFloatMenu(false);
      }
      // 「開く」メニューも同様
      if (linksContainer && !linksContainer.contains(e.target)) {
        setLinksMenu(false);
      }
      if (tocMenu && !tocMenu.contains(e.target)) {
        tocMenu.classList.remove('show');
      }
      if (ellipsisMenu && !ellipsisMenu.contains(e.target)) {
        ellipsisMenu.classList.remove('show');
      }
    });

    // ▼ 画面幅に合わせた自動調整 ▼
    // ・ロゴ＋目次 と 日付・画像・三点リーダー は、どんな幅でも必ず同じ行に並べる（折り返さない）。
    //   はみ出す手前で文字サイズ・余白を縮小して収める（縮小率は CSS変数 --fit）。
    // ・ページリンク群は、縮小の下限（LINK_MIN）でも枠に収まらなければ、現在のページだけ残して折りたたみ、
    //   隣の「開く」ボタンから展開する（header に links-collapsed クラスを付ける）。
    const navList = header.querySelector('.common-nav-list');
    const mainGroup = header.querySelector('.header-main-group');
    const infoGroup = header.querySelector('.header-info-group');
    const logoImg = header.querySelector('.header-logo');
    const tocDropdown = header.querySelector('.toc-dropdown');
    const linksBar = header.querySelector('#linksBar');
    const FIT_MIN = 0.65;   // ロゴ・目次・日付などの縮小の下限（これ以上は小さくしない）
    const LINK_MIN = 0.8;  // ページリンクの縮小の下限（これより小さくなるなら折りたたむ）
    const DATE_MIN = 0.8;      // 日付・季節画像をヘッダーに残したまま許容する縮小の下限（これ以下なら日付を三点リーダー内へ移す。季節画像はヘッダーに残す）
    const GREETING_MIN = 0.9;  // 挨拶をヘッダーに出したまま許容する縮小の下限（これ以下なら三点リーダー内へ移す）
    const greetingGroup = header.querySelector('.header-greeting-group');

    const overflowsX = (el) => !!el && el.scrollWidth > el.clientWidth + 1;

    // 1行目（ロゴ・目次／日付・画像・三点リーダー）が収まっているかを、実際に表示されている要素の位置で判定
    // （非表示のドロップダウンメニューの幅は scrollWidth に含まれてしまうため、scrollWidth は使わない）
    const rowOverflows = () => {
      const navRect = navList.getBoundingClientRect();
      if (infoGroup.getBoundingClientRect().right > navRect.right + 1) return true;      // 右端がはみ出す
      if (tocDropdown && tocDropdown.getBoundingClientRect().right > mainGroup.getBoundingClientRect().right + 1) return true; // 左グループが列に収まらない
      if (mainGroup.getBoundingClientRect().right > infoGroup.getBoundingClientRect().left - 3) return true;  // ロゴ・目次と右側グループ（三点リーダー等）が重なる
      return false;
    };
    // 折りたたみバーが枠（メニューバーの幅）に収まっているか
    const barOverflows = () => {
      return linksBar.getBoundingClientRect().width > navList.getBoundingClientRect().width + 1;
    };

    // 縮小率 prop を、はみ出さない最大の値（min～1）に決める
    const searchScale = (prop, isOverflowing, min) => {
      header.style.setProperty(prop, '1');
      if (!isOverflowing()) return;
      header.style.setProperty(prop, String(min));
      if (isOverflowing()) return; // 下限でも収まらない場合は下限のまま
      let lo = min;
      let hi = 1;
      for (let i = 0; i < 7; i++) {
        const mid = (lo + hi) / 2;
        header.style.setProperty(prop, mid.toFixed(3));
        if (isOverflowing()) {
          hi = mid;
        } else {
          lo = mid;
        }
      }
      header.style.setProperty(prop, lo.toFixed(3));
    };

    // 目次メニュー（非表示中も幅を持つ）が画面の右端を越えて横スクロールを発生させないよう、最大幅を画面内に収める
    // ロゴ・目次が中央寄りになって右側の余白が足りないときは、目次メニューを左向きに開く（open-left）
    const updateTocRoom = () => {
      if (tocMenu && tocDropdown) {
        const rect = tocDropdown.getBoundingClientRect();
        const roomRight = document.documentElement.clientWidth - rect.left - 15;
        const roomLeft = rect.right - 15;
        if (roomRight < 160 && roomLeft > roomRight) {
          tocMenu.classList.add('open-left');
          tocMenu.style.maxWidth = Math.max(120, roomLeft) + 'px';
        } else {
          tocMenu.classList.remove('open-left');
          tocMenu.style.maxWidth = Math.max(120, roomRight) + 'px';
        }
      }
    };

    const fitHeader = () => {
      if (!navList || !linksBar) return;
      if (header.classList.contains('links-menu-open')) return; // 展開中は再計算しない
      updateTocRoom();
      // いったん原寸・展開状態に戻してから測定
      header.classList.remove('header-compact');
      header.classList.remove('links-collapsed');
      header.classList.remove('greeting-in-menu');
      header.classList.remove('date-in-menu');
      header.classList.remove('season-in-menu');
      header.classList.remove('logo-left');
      header.style.setProperty('--fit-links', '1');

      if (window.getComputedStyle(navList).display === 'grid') {
        // 縮小表示（2行）：1行目とページリンク（2行目）を別々に調整
        // まず文字を少し縮小して日付・季節画像を同じ行に収める。DATE_MINまで縮めても収まらない（重なる）幅では、
        // 日付だけをヘッダーから外して三点リーダー内（日付＋季節画像）へ格納し、季節画像はヘッダーに残す。
        // ロゴ・目次は中央揃えにする（縮小率は元に戻して再調整）
        searchScale('--fit', rowOverflows, DATE_MIN);
        if (rowOverflows()) {
          header.classList.add('date-in-menu');
          searchScale('--fit', rowOverflows, FIT_MIN);
          if (rowOverflows()) {
            // 下限まで縮めても、中央揃えでは季節画像・三点リーダーと重なる極端な幅：左寄せに戻す
            header.classList.add('logo-left');
            searchScale('--fit', rowOverflows, FIT_MIN);
            if (rowOverflows()) {
              // それでも収まらない：季節画像もヘッダーから外し、三点リーダー内だけに表示する
              header.classList.add('season-in-menu');
              searchScale('--fit', rowOverflows, FIT_MIN);
            }
          }
        }
        searchScale('--fit-links', () => overflowsX(linksContainer), LINK_MIN);
        if (overflowsX(linksContainer)) {
          // リンクを下限まで縮小しても枠に収まらない：現在のページ＋「開く」ボタンに折りたたむ
          header.classList.add('links-collapsed');
          searchScale('--fit-links', barOverflows, FIT_MIN);
        }
      } else {
        // 通常表示（1行）：挨拶は、ほとんど縮小しなくても収まる場合だけヘッダーに表示し、
        // 収まらなければ三点リーダー内に移す（ページリンクの折りたたみより優先して退避）
        if (greetingGroup) {
          header.style.setProperty('--fit', String(GREETING_MIN));
          if (rowOverflows()) header.classList.add('greeting-in-menu');
        }
        // まず全体を縮小。ページリンクが下限でも入らなければ折りたたむ
        searchScale('--fit', rowOverflows, LINK_MIN);
        if (rowOverflows()) {
          header.classList.add('links-collapsed');
          searchScale('--fit', rowOverflows, FIT_MIN);
          if (rowOverflows()) {
            header.classList.add('header-compact');
            searchScale('--fit', rowOverflows, FIT_MIN);
          }
        }
      }
      // レイアウト（ロゴ・目次の位置）が変わった可能性があるので、目次メニューの最大幅を再計算
      updateTocRoom();
    };

    let fitQueued = false;
    const scheduleFit = () => {
      if (fitQueued) return;
      fitQueued = true;
      const run = () => {
        fitQueued = false;
        fitHeader();
      };
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(run);
      } else {
        setTimeout(run, 16);
      }
    };

    // ロゴ画像の元の高さを記録（小さい画像を基準サイズより拡大しないため）。画像の読み込み後にも再調整
    const onImageReady = (img) => {
      if (img === logoImg && img.naturalHeight) {
        img.style.setProperty('--logo-nat', img.naturalHeight + 'px');
      }
      scheduleFit();
    };
    header.querySelectorAll('img').forEach((img) => {
      if (img.complete) {
        onImageReady(img);
      } else {
        img.addEventListener('load', () => onImageReady(img));
        img.addEventListener('error', scheduleFit);
      }
    });

    window.addEventListener('resize', scheduleFit);
    window.addEventListener('orientationchange', scheduleFit);
    window.addEventListener('load', scheduleFit);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleFit);
    }
    fitHeader();
  }

// ▼ 現在の年を取得してリストに含まれるか判定する処理
  const years = [2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035, 2036, 2037, 2038, 2039, 2040, 2041, 2042, 2043, 2044, 2045, 2046, 2047, 2048, 2049, 2050]; // 2013年から2040年まで対応
  const currentYear = new Date().getFullYear(); // 現在の西暦年を取得（例: 2026年）

  // リストに現在の年が含まれている場合は現在年を使用、なければリストの一番新しい年を使用
  const newestYear = years.includes(currentYear) ? currentYear : Math.max(...years);
  const oldestYear = Math.min(...years);

  const siteName = "MU Soft / HomeMade Tools Project by Sakurai"; // 必要に応じてサイト名に変更してください

  const yearDisplay = (oldestYear === newestYear) ? oldestYear : `${oldestYear}-${newestYear}`;
  const copyrightText = `&copy; ${yearDisplay} ${siteName} All Rights Reserved.`;

  const copyrightElement = document.getElementById('copyright');
  if (copyrightElement) {
    copyrightElement.innerHTML = copyrightText;
  }

  // ▼ TOPに戻るボタンの動的追加
  if (!document.querySelector('.back-to-top')) {
    const isTopPage = document.getElementById('top-page') !== null;
    const topImgSrc = isTopPage ? 'top.png' : '../top.png';

    const backToTopBtn = document.createElement('a');
    backToTopBtn.href = '#top';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.onclick = (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    backToTopBtn.innerHTML = `<img src="${topImgSrc}" alt="TOPに戻る">`;
    document.body.appendChild(backToTopBtn);

// ▼ 追加: スクロールに合わせてTOPに戻るボタンの表示・非表示を切り替える処理 ▼
    window.addEventListener('scroll', () => {
      // 画面を200px以上下にスクロールしたら表示、それ以外は非表示
      if (window.scrollY > 200) {
        backToTopBtn.classList.add('show-btn');
      } else {
        backToTopBtn.classList.remove('show-btn');
      }
    });

function getOverlapRightWidth(container) {
  const rect = container.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return 0;

  // パンくずリストより前面にある要素（ヘッダー・メニュー・オーバーレイ等）を候補にする
  const candidates = document.querySelectorAll(
    'header, nav, [role="dialog"], .overlay, .drawer, .modal, .menu, .sidebar, .floating'
  );

  let maxOverlapRight = 0;

  candidates.forEach((el) => {
    if (el === container || container.contains(el) || el.contains(container)) return;

    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) {
      return;
    }

    const zIndex = parseInt(style.zIndex, 10);
    const isPositionedAbove =
      (style.position === 'fixed' || style.position === 'sticky' || style.position === 'absolute') &&
      (Number.isNaN(zIndex) || zIndex >= 1);

    if (!isPositionedAbove) return;

    const elRect = el.getBoundingClientRect();
    const intersectsY = elRect.bottom > rect.top && elRect.top < rect.bottom;
    const intersectsX = elRect.right > rect.left && elRect.left < rect.right;

    if (intersectsY && intersectsX) {
      // 右側から被さっている場合はその幅分、左/中央から被さっている場合は右端までの残り幅を制限
      if (elRect.left > rect.left) {
        maxOverlapRight = Math.max(maxOverlapRight, rect.right - elRect.left);
      } else {
        maxOverlapRight = Math.max(maxOverlapRight, elRect.right - rect.left);
      }
    }
  });

  return Math.max(0, Math.min(rect.width, Math.ceil(maxOverlapRight)));
}

function fitBreadcrumbs() {
  document.querySelectorAll('.breadcrumb-container').forEach((container) => {
    const list = container.querySelector('.breadcrumb-list');
    if (!list) return;

    const overlapRight = getOverlapRightWidth(container);
    container.style.setProperty('--breadcrumb-overlap-right', `${overlapRight}px`);

    const minSize = 6.0;
    const overflowMinSize = 5.5;
    const maxSize = window.innerWidth <= 450 ? 9 : window.innerWidth <= 768 ? 9.5 : 10;

    container.classList.remove('is-truncated');
    container.style.fontSize = `${maxSize}px`;
    let currentSize = maxSize;

    const availableWidth = Math.max(0, container.clientWidth - overlapRight);

    // まずは省略なしで文字サイズを最小値まで下げる
    while (list.scrollWidth > availableWidth && currentSize > minSize) {
      currentSize -= 0.5;
      container.style.fontSize = `${currentSize}px`;
    }

    // 重なっている場合、または文字サイズを下げても収まらない場合は ... 省略を有効にする
    if (overlapRight > 0 || list.scrollWidth > availableWidth) {
      container.classList.add('is-truncated');
      while (list.scrollWidth > availableWidth && currentSize > overflowMinSize) {
        currentSize -= 0.5;
        container.style.fontSize = `${currentSize}px`;
      }
    }
  });
}
window.addEventListener('DOMContentLoaded', fitBreadcrumbs);
window.addEventListener('resize', fitBreadcrumbs);
window.addEventListener('scroll', fitBreadcrumbs, { passive: true });
  }
});