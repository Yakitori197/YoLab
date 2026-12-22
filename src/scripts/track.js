/* 按鈕點擊統計(Umami,不使用 cookie)。只記「哪個按鈕、在哪個位置」,不記試算數字或任何個人資料。
   統計服務沒載入或被擋掉時,send 什麼都不做,網站功能不受影響。 */
(function () {
    "use strict";

    function send(name, data) {
        try {
            if (window.umami && typeof window.umami.track === "function") {
                var p = window.umami.track(name, data);
                if (p && p.catch) p.catch(function () {});
            }
        } catch (e) { /* 統計失敗不影響網站 */ }
    }

    function place(el) {
        if (el.closest(".topbar")) return "頂部列";
        if (el.closest(".fab-line")) return "浮動按鈕";
        if (el.closest("footer")) return "頁尾";
        if (el.closest(".hero-actions")) return "首屏";
        if (location.pathname.indexOf("/articles/") !== -1) return "文章";
        if (location.pathname.indexOf("/cases/") !== -1) return "案例";
        if (el.closest("#contact")) return "聯絡區";
        return "其他";
    }

    var film = "", played = false;

    document.addEventListener("click", function (e) {
        var el = e.target.closest && e.target.closest("a, button");
        if (!el) return;
        var href = el.getAttribute("href") || "";
        if (href.indexOf("https://line.me/") === 0) send("line_click", { place: place(el) });
        else if (href.indexOf("https://docs.google.com/forms/") === 0) send("form_click", { place: place(el) });
        else if (el.hasAttribute("data-demo-gallery")) send("gallery_open", { demo: el.getAttribute("data-demo-title") });
        else if (el.hasAttribute("data-demo-play")) { film = el.getAttribute("data-demo-title"); played = false; }
    }, true);

    /* 影片事件不會冒泡,用 capture 接;每次開啟只記一次開始 */
    document.addEventListener("playing", function (e) {
        if (!e.target.hasAttribute("data-demo-video") || played) return;
        played = true;
        send("video_play", { demo: film });
    }, true);
    document.addEventListener("ended", function (e) {
        if (e.target.hasAttribute("data-demo-video")) send("video_end", { demo: film });
    }, true);

    var calc = document.querySelector("[data-calc]");
    if (calc) calc.addEventListener("input", function () { send("calc_use"); }, { once: true });
})();
