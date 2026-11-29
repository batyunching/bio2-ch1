# 下冊第1章 新生命的誕生｜手工育苗村

國中自然（生物）南一版下冊第 1 章互動學習網站，屬於「生物學系網站」的一章。沿用上冊第1章「手工小鎮」的黏土＋剪紙＋毛氈定格動畫風，所有角色與圖案皆為原創、由程式繪製。

網址（上線後）：https://batyunching.github.io/bio2-ch1/

## 頁面（✔ 已完成）

| 地點 | 檔案 | 內容 |
| --- | --- | --- |
| ✔ 育苗村地圖 | index.html | 首頁地圖、生活情境小劇場、教學影片、我的手作包、徽章牆 |
| ✔ 剪紙分身工坊 | unit1-1.html | 1-1 細胞的分裂（6 任務＋收工挑戰），課本 p.10–14 |
| ✔ 多肉盆栽溫室 | unit1-2.html | 1-2 無性生殖（6 任務），p.15–19 |
| ✔ 毛氈育嬰屋 | unit1-3a.html | 1-3 有性生殖：動物與人類（5 任務） |
| ✔ 花花果園 | unit1-3b.html | 1-3 有性生殖：開花植物（5 任務） |
| ✔ 自然觀察工作台 | lab.html | 實驗 1-1 植物營養器官的繁殖、1-2 探索花的構造、1-3 觀察卵細胞 |
| ✔ 生命旅程卷軸 | explore.html | 科學漫遊 |
| ✔ 剪貼筆記本 | mindmap.html | 全章心智圖 |
| ✔ 毛線球挑戰塔 | quiz.html | ★～★★★ 題庫、錯題本 |
| ✔ 修補小舖 | analysis.html | 個人迷思分析 |
| ✔ 遊樂園 | games/ | 剪紙分身術、溫室繁殖輸送帶、生命旅程桌遊、授粉快遞與種子大遠征、新生命賓果 |
| 村長辦公室 | teacher.html | 老師模式 |

新完成的頁面要加進 `js/common.js` 的 `READY` 清單，地圖和選單才會開放。

## 檔案

- `js/clay.js`：沿用上冊第1章的黏土素材（小泡泡、波吉博士、徽章、功能地點）
- `js/clay-b1.js`：本章新增的原創素材與育苗村地圖
- `js/common.js`：單元、任務、徽章、導覽列、進度（localStorage 開頭 `b2ch1.`）
- `js/unit.js`：任務卡、檢核 3 題、收工挑戰、分類箱、排序清單
- `data/selfcheck.js`：任務檢核題（每任務 5 題）
- `data/questions.js`：挑戰塔 ★★ 30 題、★★★ 25 題（★ 直接用任務檢核題）
- `data/myths.js`：常見迷思 M1–M25
- `data/terms.js`：新生命賓果 40 個關鍵詞與提示
- `js/board.js`：遊樂園班級排行榜（`leaderboards/b2ch1-<遊戲>/<班級>`）

## 帳號

每頁 `<head>` 載入總入口的共用帳號程式：
`<script src="https://batyunching.github.io/bio/js/account.js" data-chapter="b2ch1" data-prefix="b2ch1."></script>`
在自己電腦直接雙擊 `index.html` 也能使用（不需登入，進度只存在這台電腦）。
