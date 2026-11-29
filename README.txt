飛行藝術家 Flightartist 工作室網站

一、在電腦上預覽
解壓縮整個 ZIP，保留原有資料夾結構，在瀏覽器開啟 index.html。
本網站由 HTML、CSS、JavaScript 和圖片組成，可直接使用，無須安裝套件或編譯。

二、上傳到自己的主機
將 index.html、同層的 CSS 與 JavaScript 檔，以及完整的 assets 資料夾放到靜態網站主機的網站根目錄。README.txt 是維護說明，可留在電腦上。
在主機後台綁定你持有的網址，依主機指示到網域註冊商設定 DNS，並啟用 HTTPS。
正式網址可使用後，打開 index.html，把 og:image 的 content 由 assets/studio.webp 改成該圖片的完整 HTTPS 網址，再重新上傳 index.html，讓社群平台能讀取分享圖片。

三、日後維護
首頁文字、LINE、電話、社群與地圖連結在 index.html。
作品位於 assets/work/，共 20 張 WebP 圖片，其中 4 件以原影片的靜態畫面呈現。
替換既有作品時，使用同名 WebP 圖片；新增作品時，在 gallery.js 的 works 清單填寫檔名（slug）、分類（type）、名稱（title）及說明（detail），再把 slug 加入 works-available.js 的 FLIGHT_WORKS 清單。
若日後取得原始影片，可在 assets/work/ 放入同名 .mp4，保留 WebP 封面，並把 slug 加入 works-available.js 的 FLIGHT_VIDEOS 清單。
