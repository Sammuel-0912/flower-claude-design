# Hanama 花間 — Seasonal Florist UI

以季節為主題的線上花店前端設計稿，使用 React 19 + Vite 8 建置。

## 技術棧

- **React 19** + **Vite 8**
- **@vitejs/plugin-react**（Babel transform）
- 純 CSS 自訂樣式（`styles.css`），以 `oklch` 色彩空間實現動態主色調

## 專案結構

```
flower-claude-design/
├── src/
│   ├── main.jsx          # 入口，掛載 <App/>
│   ├── App.jsx           # 主元件：Nav、Hero、商品列表、購物車
│   ├── data.jsx          # 商品資料（PRODUCTS、CATEGORIES、SORTS）
│   ├── tweaks-panel.jsx  # 浮動調色面板（TweaksPanel、useTweaks 等）
│   ├── styles.css        # 全站樣式
│   └── index.css         # Vite 預設重置樣式
├── Hanama.html           # 原始靜態版（HTML + Babel CDN）
├── Hanama-print.html     # 列印版
└── index.html            # Vite 入口 HTML
```

## 本地開發

```bash
npm install
npm run dev
```

開啟 `http://localhost:5173` 即可查看。

## 可用指令

| 指令 | 說明 |
|---|---|
| `npm run dev` | 啟動開發伺服器（HMR） |
| `npm run build` | 打包至 `dist/` |
| `npm run preview` | 預覽 production 打包結果 |
| `npm run lint` | 執行 ESLint 檢查 |

## Tweaks Panel

點擊右下角浮動面板可即時調整主色相（Hue），內建六種色票：

| 色票 | Hue |
|---|---|
| 玫瑰粉 | 12 |
| 茶玫瑰 | 30 |
| 杏色 | 60 |
| 青苔綠 | 140 |
| 霧霾藍 | 240 |
| 薰衣草 | 290 |
