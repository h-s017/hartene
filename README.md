# HARTENE — The Art of Allowing

允許一切流過自己。

## 網站
新版品牌首頁位於 `app/page.tsx`，獨立靜態版本位於 `docs/index.html`。
舊商品、第三方選物及其價格已從新版首頁移除。香氛作品區等待正式商品資料。
原會員與購物車資料庫未刪除，目前前台不提供會員及購物功能。

## GitHub Pages
在本 repository 的 Settings → Pages，選擇 Deploy from a branch，分支 main，目錄 /docs，儲存。
預期網址：https://h-s017.github.io/hartene/ （須完成 Pages 設定及部署後才有效）。

靜態版不依賴 Supabase、Node.js 或原 ChatGPT Sites 建置服務；字型使用 Google Fonts。

## 舊版應用程式
保留原 Next/Vinext 專案與資料庫遷移記錄。舊版建置需要 Node.js >=22.13.0。
正式恢復會員功能前須驗證 Supabase Auth redirect URLs、RLS 與新商品資料。
