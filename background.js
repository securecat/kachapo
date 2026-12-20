// ─────────────────────────────────────────────
//  kachapo — background.js
// ─────────────────────────────────────────────

// インストール・更新のとき、すでに開いているタブへ content.js を入れ直す。
// 入れ直さないと、そのタブでは更新前の content.js が拡張との接続が切れたまま
// 動き続け、設定の変更が届かない（タブを再読み込みするまで直らない）。
chrome.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason !== 'install' && reason !== 'update') return;
  const tabs = await chrome.tabs.query({});
  await Promise.all(tabs.map(async (tab) => {
    // 破棄されたタブは、次に開いたときに読み込み直されるので入れなくてよい
    if (tab.id === undefined || tab.discarded) return;
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['content.js'],
      });
    } catch {
      // chrome:// のページやウェブストアなど、拡張が入れないタブは飛ばす
    }
  }));
});
