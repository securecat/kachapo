# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.8.0] - 2026-12-21

### Added
- Korean onomatopoeia: choose "Korean" as the language in the popup. It is the default when Chrome's display language is Korean
- Korean onomatopoeia are shown in a Hangul font
- Korean UI: choose "Korean" as the UI Language in Options to show the popup and options page in Korean. It is the default when Chrome's display language is Korean
- Korean extension name (카차포) and description

### Changed
- Requests the `scripting` permission and access to all sites, to load kachapo into tabs that are already open (see Fixed). The permission warning is the same as before

### Fixed
- After kachapo is installed or updated, it now works right away in tabs that were already open: settings changes reach them without reloading the tab. Previously, those tabs kept running the old version with its old settings
- Onomatopoeia from the old version left running in those tabs are no longer shown

## [1.7.0] - 2026-11-16

### Added
- Pressing a button or link with the keyboard (Enter, or also Space for buttons) now shows a click onomatopoeia
- Onomatopoeia respect the system setting to reduce motion: they fade in and out without growing, shrinking, or moving

### Changed
- Popup and Options: labels and buttons are now also underlined on hover
- Options: the "regex" badge in the excluded URL list is shown as "正規表現" in the Japanese UI

### Fixed
- On-page onomatopoeia are now hidden from screen readers so they don't interrupt reading
- Improved contrast of accent-colored text and the "Add" button (Popup and Options), and of the "Options" link in dark mode (Popup)
- Popup and Options now use `sans-serif` only, with a minimum font size of 16px
- Options: the error message for excluded URLs now also clears when you toggle "Regex", remove an entry, or leave the page
- Options: removed an invalid `aria-label` from the "regex" badge

## [1.6.0] - 2026-08-12

### Added
- UI Language setting in Options: choose English or Japanese for the popup and options page UI (defaults to Chrome's display language)
- Popup and Options UI fully localized in English and Japanese

### Fixed
- Removed `system-ui` from all `font-family` declarations
- Improved contrast ratios for muted text and danger/error text in both light and dark themes (Options page)
- Fixed footer link underline being removed on hover (Options page)

## [1.5.4] - 2026-08-08

### Fixed
- Japanese extension name corrected to "カチャポ" in `_locales/ja/messages.json`

## [1.5.3] - 2026-08-06

### Added
- Pre-seeded excluded URL: Born Digital invoice PDF page (`https://invoice.borndigital.jp/genpdf/`)
- Localization support for Chrome Web Store: added `_locales/en/` and `_locales/ja/` with localized extension name and description

## [1.5.2] - 2026-07-15

### Added
- "Report it on GitHub Issues" link at the bottom of the Options page

### Fixed
- Contrast ratio of the "Add" button in dark mode on the Options page
- Contrast ratio of the "Options" link in dark mode on the popup

## [1.5.1] - 2026-07-07

### Added
- Pre-seeded excluded URL: e-Tax (`https://clientweb.e-tax.nta.go.jp/`)

## [1.5.0] - 2026-06-30

### Added
- Double-click: the second mousedown now spawns a larger onomatopoeia (38px vs 26px)

### Fixed
- Double-clicking no longer erroneously triggers a drag onomatopoeia from the browser's word-selection behavior

## [1.4.1] - 2026-06-07

### Changed
- Default language now follows Chrome's UI language setting (Japanese if Chrome is set to Japanese, English otherwise)

## [1.4.0] - 2026-06-06

### Added
- Excluded URLs now support regular expressions — check "Regex" when adding an entry in Options
- Pre-seeded second default excluded URL: Peatix payout page (as a regex pattern)

## [1.3.3] - 2026-06-06

### Added
- kachapo now activates on the Options page, responding to all triggers and respecting popup settings in real time

## [1.3.2] - 2026-06-06

### Added
- Popup now shows wheel onomatopoeia when scrolling inside the popup, matching the throttle and cursor position of real-page behavior

## [1.3.1] - 2026-06-05

### Fixed
- Popup preview animation is now suppressed when Triggers is set to Disabled

### Changed
- Triggers section divider changed to dashed style

## [1.3.0] - 2026-06-05

### Added
- Triggers: Enabled / Disabled master toggle — when set to Disabled, all triggers are suppressed regardless of individual settings

## [1.2.0] - 2026-06-05

### Added
- Options page (accessible via chrome://extensions → Details → Extension options) for managing excluded URLs
- Excluded URLs: pages whose URL starts with a listed prefix are silently skipped by kachapo, regardless of other settings
- Pre-seeded excluded URL: `https://payment.dmm.com/receipt/issue/`

## [1.1.1] - 2026-05-28

### Fixed
- Onomatopoeia now appears when operating checkboxes (Space) and radio buttons (Space / arrow keys) via keyboard

## [1.1.0] - 2026-05-28

### Added
- Mouse wheel trigger: onomatopoeia appears on scroll
- Per-trigger toggles in popup (Click / Drag / Wheel / Typing)
- Onomatopoeia on checkbox toggle in popup

### Fixed
- Popup font sizes updated to meet WCAG 2.2 AA minimum (16px)
- Legend color contrast in popup
- Onomatopoeia clipping: no longer shows mostly off-screen when input is near viewport edge
- Popup preview: onomatopoeia now appears near the interacted label

## [1.0.9] - 2026-05-26

### Fixed
- Drag-select onomatopoeia position: now appears above or below the selection to avoid overlap

## [1.0.8] - 2026-05-21

### Fixed
- Typing onomatopoeia position: now appears above or below the input field to avoid blocking input

## [1.0.7] - 2026-05-19

### Changed
- Reduced popup width from 300px to 250px

## [1.0.6] - 2026-05-19

### Changed
- Renamed "Kachapo color" section to "Text stroke"
- Updated color labels to "Black" and "White"

## [1.0.5] - 2026-05-19

### Fixed
- Kachapo color setting not applying to onomatopoeia stroke color

### Changed
- Updated Kachapo color labels to "黒で縁取り" and "白で縁取り"

### Removed
- "Device default" color option

## [1.0.4] - 2026-05-19

### Changed
- Replaced auto-hiding "Saved" indicator with onomatopoeia preview animation
- Renamed Color section to "Kachapo color" and removed sub-labels

## [1.0.3] - 2026-05-19

### Fixed
- Radio button contrast in non-selected state

### Changed
- Various design adjustments in popup

## [1.0.2] - 2026-05-19

### Added
- Dark mode support for the popup UI

## [1.0.1] - 2026-05-19

### Added
- README.md

### Changed
- Improved popup accessibility (WCAG 2.2 AA)
- Improved semantic HTML structure

## [1.0.0] - 2026-05-19

### Added
- Initial release

---

# 更新履歴

このファイルには、プロジェクトのすべての重要な変更が記録されています。

形式は [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に準拠し、
バージョン管理は [Semantic Versioning](https://semver.org/lang/ja/) に従います。

## [1.8.0] - 2026-12-21

### 追加
- 韓国語の擬音語：ポップアップで言語に「韓国語」を選べるように。Chrome の表示言語が韓国語なら、既定も韓国語に
- 韓国語の擬音語は、ハングルの書体で表示するように
- 韓国語の UI：オプションページの「UI言語」で「韓国語」を選ぶと、ポップアップとオプションページを韓国語で表示するように。Chrome の表示言語が韓国語なら、既定も韓国語に
- 拡張機能の名前（카차포）と説明の韓国語版

### 変更
- すでに開いているタブにもカチャポを読み込むため（「修正」を参照）、`scripting` 権限とすべてのサイトへのアクセスを要求するように。権限の警告文は以前と同じ

### 修正
- カチャポのインストール・更新のあと、すでに開いていたタブでもすぐ動くように。設定の変更も、タブを再読み込みせずに反映される。以前は、そうしたタブで古いバージョンが古い設定のまま動き続けていた
- そうしたタブに残った古いバージョンの擬音語を表示しないように

## [1.7.0] - 2026-11-16

### 追加
- ボタンやリンクをキーボードで押したとき（Enter、ボタンでは Space も）にも、クリックの擬音語が出るように
- OSの「動きを減らす」設定に対応：擬音語が拡大・縮小・移動をせず、その場で現れて消えるように

### 変更
- ポップアップとオプションページで、ホバー時にラベルやボタンの文字に下線も付けるように
- オプションページの除外URLリストの「regex」バッジを、日本語UIでは「正規表現」と表示するように

### 修正
- ページ上の擬音語をスクリーンリーダーから隠し、読み上げの邪魔をしないように
- アクセント色の文字と「追加」ボタン（ポップアップ・オプションページ）、ダークテーマの「オプション」リンク（ポップアップ）のコントラスト比を改善
- ポップアップとオプションページのフォントを `sans-serif` のみにし、文字サイズを最小 16px に
- オプションページの除外URLのエラーメッセージが、「正規表現」の切り替え、エントリの削除、ページから離れたときにも消えるように
- オプションページの「regex」バッジから、不正な `aria-label` を削除

## [1.6.0] - 2026-08-12

### 追加
- オプションページに「UI言語」設定を追加：ポップアップとオプションページの表示言語を英語・日本語から選択できます（デフォルトは Chrome の表示言語に連動）
- ポップアップとオプションページの UI を日英で完全ローカライズ

### 修正
- すべての `font-family` 宣言から `system-ui` を除去
- オプションページのミュートテキストおよびエラーテキストのコントラスト比を改善（ライト・ダーク両テーマ）
- オプションページのフッターリンクのホバー時に下線が消えていた問題を修正

## [1.5.4] - 2026-08-08

### 修正
- `_locales/ja/messages.json` の拡張機能名を「カチャポ」に修正

## [1.5.3] - 2026-08-06

### 追加
- デフォルト除外URL にボーンデジタル請求書PDFページ（`https://invoice.borndigital.jp/genpdf/`）を追加
- Chrome Web Store 向けロケール対応：`_locales/en/` と `_locales/ja/` を追加し、拡張機能名・説明文を日英で提供

## [1.5.2] - 2026-07-15

### 追加
- オプションページ下部に GitHub Issues へのリンクを追加

### 修正
- オプションページの「Add」ボタンのダークモード時のコントラスト比を改善
- ポップアップの「Options」リンクのダークモード時のコントラスト比を改善

## [1.5.1] - 2026-07-07

### 追加
- デフォルト除外URL に e-Tax（`https://clientweb.e-tax.nta.go.jp/`）を追加

## [1.5.0] - 2026-06-30

### 追加
- ダブルクリック：2発目の mousedown でより大きな擬音語（38px）を表示するよう追加

### 修正
- ダブルクリック時にブラウザの単語選択に起因する不要なドラッグ擬音語が出ていたバグを修正

## [1.4.1] - 2026-06-07

### 変更
- デフォルト言語を Chrome の UI 言語設定に連動するよう変更（Chrome が日本語なら Japanese、それ以外は English）

## [1.4.0] - 2026-06-06

### 追加
- 除外URLに正規表現を使えるよう対応 — オプションページでエントリ追加時に「Regex」にチェックを入れるだけ
- デフォルト除外URL に Peatix 支払い明細ページを正規表現パターンで追加

## [1.3.3] - 2026-06-06

### 追加
- オプションページ上でも kachapo が動作するよう追加。全トリガーに対応し、ポップアップの設定変更にリアルタイムで追従します

## [1.3.2] - 2026-06-06

### 追加
- ポップアップ内でスクロールすると、実際のページと同じスロットルとカーソル位置でホイール擬音語が表示されるよう追加

## [1.3.1] - 2026-06-05

### 修正
- Triggers が Disabled の時、ポップアップ内のプレビュー擬音も表示されないよう修正

### 変更
- トリガーセクションの区切り線を破線に変更

## [1.3.0] - 2026-06-05

### 追加
- トリガーの Enabled / Disabled マスタートグルを追加 — Disabled にすると個別設定に関わらずすべてのトリガーが無効になります

## [1.2.0] - 2026-06-05

### 追加
- オプションページを追加（chrome://extensions → 詳細 → 拡張機能のオプション）で除外URLリストを管理できます
- 除外URL機能：登録したURLで始まるページでは、他の設定に関わらず kachapo が動作しません
- デフォルト除外URL：`https://payment.dmm.com/receipt/issue/`

## [1.1.1] - 2026-05-28

### 修正
- チェックボックス（Space キー）・ラジオボタン（Space・矢印キー）のキーボード操作でも擬音語が出るよう修正

## [1.1.0] - 2026-05-28

### 追加
- マウスホイールトリガーを追加（スクロール時に擬音語が出る）
- ポップアップにトリガーのON/OFFを追加（クリック・ドラッグ・ホイール・タイピング）
- ポップアップ内のチェックボックス操作でも擬音語が表示されるよう追加

### 修正
- ポップアップのフォントサイズをWCAG 2.2 AA基準（16px最小）に修正
- ポップアップの凡例テキストのコントラストを修正
- 入力欄がビューポート端に近い時に擬音語が見切れる問題を修正
- ポップアップ内の擬音語プレビューを操作したラベルの近くに表示するよう修正

## [1.0.9] - 2026-05-26

### 修正
- 選択範囲と被らないようにテキスト選択時の擬音語の位置を調整

## [1.0.8] - 2026-05-21

### 修正
- 入力の邪魔にならないようにタイピング擬音の位置を調整

## [1.0.7] - 2026-05-19

### 変更
- ポップアップの横幅を 300px から 250px に縮小

## [1.0.6] - 2026-05-19

### 変更
- 「Kachapo color」セクションを「Text stroke」に改称
- カラーラベルを「Black」「White」に変更

## [1.0.5] - 2026-05-19

### 修正
- Kachapo color の設定が縁取り色に反映されないバグを修正

### 変更
- Kachapo color のラベルを「黒で縁取り」「白で縁取り」に変更

### 削除
- 「デバイス自動」カラーオプションを削除

## [1.0.4] - 2026-05-19

### 変更
- 「Saved」自動消え表示を廃止し、擬音プレビューアニメーションに置き換え
- Color セクションを「Kachapo color」に改称し、説明文を削除

## [1.0.3] - 2026-05-19

### 修正
- ラジオボタン非選択時のコントラスト修正

### 変更
- その他デザイン調整

## [1.0.2] - 2026-05-19

### 追加
- ポップアップのダークモード対応

## [1.0.1] - 2026-05-19

### 追加
- README.md を追加

### 変更
- ポップアップのアクセシビリティ改善（WCAG 2.2 AA 対応）
- セマンティックHTMLへの改善

## [1.0.0] - 2026-05-19

### 追加
- 初回リリース
