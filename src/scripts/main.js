/* ==========================================================================
   YoLab 官方網站 — 互動腳本
   原生 JavaScript,無相依套件。除首屏主視覺(使用者要求一直播放)外,動畫尊重 prefers-reduced-motion。
   ========================================================================== */
(function () {
    "use strict";

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var $ = function (sel, root) { return (root || document).querySelector(sel); };
    var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

    /* ---------- 深色 / 淺色模式 ---------- */
    (function theme() {
        var toggle = $("#themeToggle");
        if (!toggle) return;

        function current() {
            var set = document.documentElement.getAttribute("data-theme");
            if (set) return set;
            return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        }

        toggle.addEventListener("click", function () {
            var next = current() === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            try { localStorage.setItem("yolab-theme", next); } catch (e) {}
            var meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.setAttribute("content", next === "dark" ? "#080a14" : "#0066cc");
        });
    })();

    /* ---------- 導覽列:捲動樣式、行動版選單、目前區塊 ---------- */
    (function nav() {
        var navbar = $("#navbar");
        var burger = $("#hamburger");
        var links = $("#navLinks");

        if (navbar) {
            var onScroll = function () {
                navbar.classList.toggle("is-scrolled", window.scrollY > 8);
            };
            onScroll();
            window.addEventListener("scroll", onScroll, { passive: true });
        }

        if (burger && links) {
            burger.addEventListener("click", function () {
                var open = links.classList.toggle("is-open");
                burger.classList.toggle("is-open", open);
                burger.setAttribute("aria-expanded", open ? "true" : "false");
                burger.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
            });

            $$("a", links).forEach(function (a) {
                a.addEventListener("click", function () {
                    links.classList.remove("is-open");
                    burger.classList.remove("is-open");
                    burger.setAttribute("aria-expanded", "false");
                });
            });

            document.addEventListener("click", function (e) {
                if (!links.classList.contains("is-open")) return;
                if (links.contains(e.target) || burger.contains(e.target)) return;
                links.classList.remove("is-open");
                burger.classList.remove("is-open");
                burger.setAttribute("aria-expanded", "false");
            });

            document.addEventListener("keydown", function (e) {
                if (e.key === "Escape" && links.classList.contains("is-open")) {
                    links.classList.remove("is-open");
                    burger.classList.remove("is-open");
                    burger.setAttribute("aria-expanded", "false");
                    burger.focus();
                }
            });
        }

        /* 捲到哪一區,導覽對應項目就亮起來 */
        var navAnchors = $$('.nav-links > a[href^="#"]:not(.nav-cta)');
        var sections = navAnchors
            .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
            .filter(Boolean);

        if (sections.length && "IntersectionObserver" in window) {
            var spy = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    navAnchors.forEach(function (a) {
                        a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
                    });
                });
            }, { rootMargin: "-45% 0px -50% 0px" });
            sections.forEach(function (s) { spy.observe(s); });
        }
    })();

    /* ---------- 跑馬燈:滑鼠移入暫停 ---------- */
    (function marquee() {
        $$("[data-marquee]").forEach(function (track) {
            var zone = track.parentElement || track;
            zone.addEventListener("mouseenter", function () { track.classList.add("is-paused"); });
            zone.addEventListener("mouseleave", function () { track.classList.remove("is-paused"); });
        });
    })();

    /* ---------- 費用試算:只問人數與時數;時薪、天數、可省比例與比較方案寫在 data-* 與畫面說明 ---------- */
    (function calc() {
        var root = $("[data-calc]");
        if (!root) return;
        function q(s) { return root.querySelector(s); }
        function num(el) { var v = parseFloat(el.value); return isFinite(v) && v > 0 ? v : 0; }
        function attr(k) { return Number(root.getAttribute(k)) || 0; }
        function money(v) { return "NT$" + Math.round(v).toLocaleString("zh-TW"); }
        function months(v) { return v < 10 ? (Math.round(Math.max(v, 0.1) * 10) / 10) : Math.round(v); }
        var people = q("[data-calc-people]"), hours = q("[data-calc-hours]");
        function update() {
            var cost = num(people) * num(hours) * attr("data-days") * attr("data-wage");
            var save = cost * attr("data-ratio") / 100;
            var min = attr("data-min"), max = attr("data-max");
            q("[data-calc-out-cost]").textContent = money(cost);
            q("[data-calc-out-save]").textContent = money(save);
            q("[data-calc-out-payback]").textContent = save > 0 ? "約 " + months(min / save) + "–" + months(max / save) + " 個月" : "—";
        }
        [people, hours].forEach(function (el) { el.addEventListener("input", update); });
        update();
    })();

    /* ---------- 作品 Demo 輪播:每 6 秒自動換下一張;滑鼠移入、聚焦、觸控時暫停;可左右滑動 ---------- */
    (function demoCarousel() {
        $$("[data-demo-carousel]").forEach(function (root) {
            var vp = root.querySelector("[data-demo-viewport]");
            var slides = vp ? vp.children : [];
            if (!vp || slides.length < 2) return;
            var dots = root.querySelectorAll("[data-demo-dot]");
            var stops = root.querySelectorAll("[data-demo-stop]");
            var idx = 0, hover = false, visible = true, resumeAt = 0, st;

            function current() {
                var best = 0, d = Infinity;
                for (var k = 0; k < slides.length; k++) {
                    var dk = Math.abs(slides[k].offsetLeft - slides[0].offsetLeft - vp.scrollLeft);
                    if (dk < d) { d = dk; best = k; }
                }
                return best;
            }
            function mark(i) {
                idx = i;
                for (var k = 0; k < dots.length; k++) {
                    dots[k].classList.toggle("is-active", k === i);
                    dots[k].setAttribute("aria-current", k === i ? "true" : "false");
                }
                for (k = 0; k < stops.length; k++) {
                    stops[k].classList.toggle("is-active", k === i);
                    stops[k].setAttribute("aria-current", k === i ? "true" : "false");
                }
            }
            function go(i) {
                var n = slides.length;
                i = (i + n) % n;
                vp.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: reduceMotion ? "auto" : "smooth" });
                mark(i);
            }
            function holdOff() { resumeAt = Date.now() + 10000; }
            function tick() {
                if (root.querySelector("dialog[open]")) return;
                if (hover || !visible || document.hidden || Date.now() < resumeAt) return;
                go(idx + 1);
            }

            vp.addEventListener("scroll", function () {
                clearTimeout(st);
                st = setTimeout(function () { mark(current()); }, 80);
            }, { passive: true });
            root.addEventListener("mouseenter", function () { hover = true; });
            root.addEventListener("mouseleave", function () { hover = false; });
            root.addEventListener("focusin", function () { hover = true; });
            root.addEventListener("focusout", function () { hover = false; });
            vp.addEventListener("touchstart", holdOff, { passive: true });
            var prev = root.querySelector("[data-demo-prev]"), next = root.querySelector("[data-demo-next]");
            if (prev) prev.addEventListener("click", function () { holdOff(); go(current() - 1); });
            if (next) next.addEventListener("click", function () { holdOff(); go(current() + 1); });
            for (var k = 0; k < dots.length; k++) {
                dots[k].addEventListener("click", function (e) { holdOff(); go(Number(e.currentTarget.getAttribute("data-demo-dot"))); });
            }
            for (k = 0; k < stops.length; k++) {
                stops[k].addEventListener("click", function (e) { holdOff(); go(Number(e.currentTarget.getAttribute("data-demo-stop"))); });
            }
            if ("IntersectionObserver" in window) {
                new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.3 }).observe(root);
            }
            mark(0);
            if (!reduceMotion) setInterval(tick, 6000);
        });
    })();

    /* ---------- Demo 示意短片:點按鈕才載入與播放,關閉即停止 ---------- */
    (function demoVideo() {
        var dlg = document.querySelector("[data-demo-dialog]");
        if (!dlg || typeof dlg.showModal !== "function") return;
        var v = dlg.querySelector("[data-demo-video]");
        var title = dlg.querySelector("[data-demo-dialog-title]");
        $$("[data-demo-play]").forEach(function (b) {
            b.addEventListener("click", function () {
                v.poster = b.getAttribute("data-demo-poster");
                v.src = b.getAttribute("data-demo-play");
                title.textContent = b.getAttribute("data-demo-title");
                dlg.showModal();
                v.muted = false;
                var p = v.play();
                /* 瀏覽器不允許有聲自動播放時，改成靜音播放，使用者可自行開聲音 */
                if (p && p.catch) p.catch(function () { v.muted = true; v.play().catch(function () {}); });
            });
        });
        dlg.querySelector("[data-demo-close]").addEventListener("click", function () { dlg.close(); });
        dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
        dlg.addEventListener("close", function () { v.pause(); v.removeAttribute("src"); v.load(); });
    })();

    /* ---------- Demo 截圖相簿 ---------- */
    (function demoGallery() {
        var dlg = document.querySelector("[data-gallery-dialog]");
        if (!dlg || typeof dlg.showModal !== "function") return;
        var img = dlg.querySelector("[data-gallery-img]");
        var cap = dlg.querySelector("[data-gallery-caption]");
        var cnt = dlg.querySelector("[data-gallery-count]");
        var title = dlg.querySelector("[data-gallery-title]");
        var list = [], i = 0;
        function show(k) {
            i = (k + list.length) % list.length;
            img.src = list[i].src; img.alt = list[i].alt;
            cap.textContent = list[i].caption;
            cnt.textContent = (i + 1) + " / " + list.length;
        }
        $$("[data-demo-gallery]").forEach(function (b) {
            b.addEventListener("click", function () {
                list = JSON.parse(b.getAttribute("data-demo-gallery"));
                title.textContent = b.getAttribute("data-demo-title");
                show(0);
                dlg.showModal();
            });
        });
        dlg.querySelector("[data-gallery-prev]").addEventListener("click", function () { show(i - 1); });
        dlg.querySelector("[data-gallery-next]").addEventListener("click", function () { show(i + 1); });
        dlg.querySelector("[data-gallery-close]").addEventListener("click", function () { dlg.close(); });
        dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
        dlg.addEventListener("keydown", function (e) {
            if (e.key === "ArrowLeft") show(i - 1);
            if (e.key === "ArrowRight") show(i + 1);
        });
        var sx = null;
        img.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
        img.addEventListener("touchend", function (e) {
            if (sx === null) return;
            var dx = e.changedTouches[0].clientX - sx; sx = null;
            if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
        });
    })();

    /* ---------- Hero:Excel 格子 → 匯流 → 立體 Y(canvas 粒子動畫) ----------
       依使用者要求一直播放、不放暫停鍵;只有捲出畫面時停止計算(看不到,省電)。 */
    (function heroFx() {
        var cv = $("#heroFx");
        if (!cv || !cv.getContext) return;
        var ctx = cv.getContext("2d");

        var COLS = 44, ROWS = 28, N = COLS * ROWS, GAP = 0.9;
        var LOOP = 15, T_GRID = 2.4, T_FLOW = 3.0, T_HOLD = 7.2; // 秒
        var seed = 7;
        var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

        // 平放的試算表:第 0 列是欄名、第 0 欄是列號,與資料格之間留縫
        var sheet = [], yPos = [], isErr = [], isHead = [], delay = [];
        for (var r = 0; r < ROWS; r++) {
            for (var c = 0; c < COLS; c++) {
                var gc = c ? c + GAP : 0, gr = r ? r + GAP : 0;
                sheet.push([(gc / (COLS - 1 + GAP) - 0.5) * 3.2, -1.15, (gr / (ROWS - 1 + GAP) - 0.5) * 2.0]);
                var head = !r || !c;
                isHead.push(head);
                isErr.push(!head && rnd() < 0.07);
                delay.push(c / COLS * 0.55 + rnd() * 0.25);
            }
        }

        // Y 字:三段圓管表面取樣(兩隻手臂 + 主幹)
        var segs = [[[-0.95, 1.05, 0], [0, 0.08, 0]], [[0.95, 1.05, 0], [0, 0.08, 0]], [[0, 0.08, 0], [0, -1.15, 0]]];
        var len = function (s) { return Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1], s[1][2] - s[0][2]); };
        var total = segs.reduce(function (a, s) { return a + len(s); }, 0), R = 0.17;
        for (var i = 0; i < N; i++) {
            var u = rnd() * total, k = 0;
            while (u > len(segs[k]) && k < 2) { u -= len(segs[k]); k++; }
            var A = segs[k][0], B = segs[k][1], L = len(segs[k]), t = u / L;
            var d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L, (B[2] - A[2]) / L];
            var n1 = [d[1], -d[0], 0], m = Math.hypot(n1[0], n1[1], n1[2]) || 1;
            n1 = [n1[0] / m, n1[1] / m, n1[2] / m];
            var n2 = [d[1] * n1[2] - d[2] * n1[1], d[2] * n1[0] - d[0] * n1[2], d[0] * n1[1] - d[1] * n1[0]];
            var th = rnd() * Math.PI * 2, rr = R * (0.92 + rnd() * 0.12), co = Math.cos(th), si = Math.sin(th);
            yPos.push([
                A[0] + (B[0] - A[0]) * t + rr * (co * n1[0] + si * n2[0]),
                A[1] + (B[1] - A[1]) * t + rr * (co * n1[1] + si * n2[1]),
                A[2] + (B[2] - A[2]) * t + rr * (co * n1[2] + si * n2[2])
            ]);
        }

        var ease = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
        var W = 0, H = 0, mx = 0, my = 0, tmx = 0, tmy = 0, dark = false;
        var palette = [], headCol = "#94a3b8", greenCol = "#00a86b";

        function colors() {
            var bg = (getComputedStyle(document.body).backgroundColor.match(/\d+/g) || [255, 255, 255]);
            dark = (+bg[0] + +bg[1] + +bg[2]) < 200;
            palette = [];
            for (var p = 0; p < 24; p++) {
                var q = p / 23;
                palette.push(dark ? "hsl(" + (208 + q * 6) + " 95% " + (50 + q * 28) + "%)" : "hsl(" + (210 + q * 4) + " 100% " + (62 - q * 32) + "%)");
            }
            headCol = dark ? "#64748b" : "#94a3b8";
            greenCol = dark ? "#4fd39a" : "#00a86b";
        }
        function size() {
            var dpr = Math.min(2, window.devicePixelRatio || 1);
            W = cv.clientWidth; H = cv.clientHeight;
            cv.width = W * dpr; cv.height = H * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        var order = new Int32Array(N), depth = new Float32Array(N), sx = new Float32Array(N), sy = new Float32Array(N), mixv = new Float32Array(N);
        for (var o = 0; o < N; o++) order[o] = o;

        function frame(time) {
            var t = (time / 1000) % LOOP;
            mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
            var tf = T_GRID, te = T_GRID + T_FLOW, th2 = te + T_HOLD;
            ctx.clearRect(0, 0, W, H);
            var sc = Math.min(W * 0.27, H * 0.34), cx = W / 2, cy = H * 0.5;

            var glow = ctx.createRadialGradient(cx, cy + sc * 0.2, 0, cx, cy + sc * 0.2, sc * 1.6);
            glow.addColorStop(0, dark ? "rgba(43,138,230,.28)" : "rgba(0,102,204,.12)");
            glow.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

            var avg = 0, rot = Math.sin(time / 1000 * 0.5) * 0.8 + mx * 1.2, i, e;
            for (i = 0; i < N; i++) {
                if (t < tf) e = 0;
                else if (t < te) e = ease((t - tf) / T_FLOW * 1.6 - delay[i]);
                else if (t < th2) e = 1;
                else e = 1 - ease((t - th2) / (LOOP - th2) * 1.5 - (0.8 - delay[i]) * 0.6);
                avg += e; mixv[i] = e;
                var a = sheet[i], b = yPos[i];
                var wave = Math.sin(a[0] * 2.2 + time / 600) * 0.035 * (1 - e);
                var x = a[0] + (b[0] - a[0]) * e, y = a[1] + wave + (b[1] - a[1]) * e + Math.sin(Math.PI * e) * 0.55, z = a[2] + (b[2] - a[2]) * e;
                var sw = Math.sin(Math.PI * e) * 1.4, cs = Math.cos(sw), sn = Math.sin(sw);
                var xs = x * cs - z * sn; z = x * sn + z * cs; x = xs;
                depth[i] = x; sx[i] = y; sy[i] = z;
            }
            avg /= N;
            var tilt = 0.42 * (1 - avg) + 0.1 + my * 0.5, ry = rot * avg + mx * 0.6 * (1 - avg);
            var cr = Math.cos(ry), sr = Math.sin(ry), ct = Math.cos(tilt), st = Math.sin(tilt);
            for (i = 0; i < N; i++) {
                var px = depth[i], py = sx[i], pz = sy[i];
                var x1 = px * cr + pz * sr, z1 = -px * sr + pz * cr, y2 = py * ct - z1 * st, z2 = py * st + z1 * ct;
                var persp = 3.4 / (3.4 + z2);
                sx[i] = cx + x1 * sc * persp; sy[i] = cy - y2 * sc * persp; depth[i] = z2;
            }
            order.sort(function (p, q) { return depth[q] - depth[p]; });
            for (var j = 0; j < N; j++) {
                i = order[j];
                var zz = depth[i], kk = Math.max(0, Math.min(23, Math.round((1 - (zz + 1.3) / 2.6) * 23)));
                var mv = mixv[i], err = isErr[i] && mv < 0.85, hd = isHead[i] && mv < 0.5;
                // 錯誤格到位後先亮綠一下(修好了),再融入藍色
                var fixed = isErr[i] && !err && t >= te && t < te + 1.6;
                var rad = (err ? 2.9 : hd ? 2.4 : 2.2 + 0.5 * mv) * (3.4 / (3.4 + zz)) * (sc / 220);
                ctx.globalAlpha = err ? 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(time / 240 + i * 1.7)) : 0.62 + 0.38 * (kk / 23);
                ctx.fillStyle = err ? "#ef4444" : fixed ? greenCol : hd ? headCol : palette[kk];
                ctx.beginPath(); ctx.arc(sx[i], sy[i], Math.max(0.8, rad), 0, 6.283); ctx.fill();
            }
            ctx.globalAlpha = 1;
        }

        var running = false, raf = 0, clock = 0, last = null, visible = false;
        function loop(now) {
            if (last !== null) clock += Math.min(64, now - last);
            last = now;
            frame(clock);
            if (running) raf = requestAnimationFrame(loop);
        }
        function start() { if (running || !visible) return; running = true; last = null; raf = requestAnimationFrame(loop); }
        function stop() { running = false; cancelAnimationFrame(raf); }

        colors(); size();
        if ("ResizeObserver" in window) {
            new ResizeObserver(function () { size(); if (!running) frame(clock); }).observe(cv);
        } else {
            window.addEventListener("resize", function () { size(); });
        }
        // 切換深色/淺色時重新取色
        new MutationObserver(function () { colors(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
        var mq = window.matchMedia("(prefers-color-scheme: dark)");
        if (mq.addEventListener) mq.addEventListener("change", colors);

        cv.addEventListener("pointermove", function (ev) {
            var bx = cv.getBoundingClientRect();
            tmx = (ev.clientX - bx.left) / bx.width - 0.5;
            tmy = (ev.clientY - bx.top) / bx.height - 0.5;
        });
        cv.addEventListener("pointerleave", function () { tmx = 0; tmy = 0; });

        if ("IntersectionObserver" in window) {
            new IntersectionObserver(function (entries) {
                visible = entries[0].isIntersecting;
                if (visible) start(); else stop();
            }).observe(cv);
        } else {
            visible = true; start();
        }
        document.addEventListener("visibilitychange", function () {
            if (document.hidden) stop(); else start();
        });
    })();

    /* ---------- 數據列:數字由 0 跑上去 ---------- */
    (function counters() {
        var nums = $$(".count");
        if (!nums.length) return;

        function run(el) {
            var target = parseInt(el.getAttribute("data-count"), 10) || 0;
            if (reduceMotion) { el.textContent = String(target); return; }

            var duration = 1500;
            var startTime = null;

            function step(now) {
                if (startTime === null) startTime = now;
                var p = Math.min(1, (now - startTime) / duration);
                var eased = 1 - Math.pow(1 - p, 3);
                el.textContent = String(Math.round(target * eased));
                if (p < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        }

        if (!("IntersectionObserver" in window)) { nums.forEach(run); return; }

        var io = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                run(e.target);
                obs.unobserve(e.target);
            });
        }, { threshold: 0.6 });
        nums.forEach(function (n) { io.observe(n); });
    })();

    /* ---------- 專案案例:分類篩選 ---------- */
    (function cases() {
        var tabs = $$(".case-tabs .tab");
        var cards = $$(".case-grid .case");
        var empty = $("#caseEmpty");
        if (!tabs.length || !cards.length) return;

        tabs.forEach(function (tab) {
            tab.addEventListener("click", function () {
                var filter = tab.getAttribute("data-filter");

                tabs.forEach(function (t) {
                    var on = t === tab;
                    t.classList.toggle("is-active", on);
                    t.setAttribute("aria-selected", on ? "true" : "false");
                });

                var visible = 0;
                cards.forEach(function (card) {
                    var cats = (card.getAttribute("data-category") || "").split(/\s+/);
                    var show = filter === "all" || cats.indexOf(filter) !== -1;
                    card.classList.toggle("is-hidden", !show);
                    if (show) visible++;
                });

                if (empty) empty.hidden = visible !== 0;
            });
        });
    })();

    /* ---------- 常見問題:手風琴 ---------- */
    (function faq() {
        var items = $$(".faq-item");
        if (!items.length) return;

        items.forEach(function (item) {
            var btn = $(".faq-q", item);
            if (!btn) return;

            btn.addEventListener("click", function () {
                var willOpen = !item.classList.contains("is-open");

                items.forEach(function (other) {
                    other.classList.remove("is-open");
                    var b = $(".faq-q", other);
                    if (b) b.setAttribute("aria-expanded", "false");
                });

                if (willOpen) {
                    item.classList.add("is-open");
                    btn.setAttribute("aria-expanded", "true");
                }
            });
        });
    })();

    /* ---------- 進場動畫 + 流程時間軸點亮 ---------- */
    (function reveal() {
        var targets = $$(".reveal");
        var steps = $$(".timeline .step");

        if (reduceMotion || !("IntersectionObserver" in window)) {
            targets.forEach(function (el) { el.classList.add("is-in"); });
            steps.forEach(function (el) { el.classList.add("is-on"); });
            return;
        }

        var io = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                e.target.classList.add("is-in");
                obs.unobserve(e.target);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        targets.forEach(function (el) { io.observe(el); });

        if (steps.length) {
            var stepIo = new IntersectionObserver(function (entries, obs) {
                entries.forEach(function (e) {
                    if (!e.isIntersecting) return;
                    var el = e.target;
                    var order = steps.indexOf(el);
                    setTimeout(function () { el.classList.add("is-on"); }, Math.max(0, order) * 90);
                    obs.unobserve(el);
                });
            }, { threshold: 0.4 });
            steps.forEach(function (el) { stepIo.observe(el); });
        }
    })();

    /* ---------- 回到頂端 ---------- */
    (function toTop() {
        var btn = $("#toTop");
        if (!btn) return;

        var onScroll = function () {
            btn.classList.toggle("is-visible", window.scrollY > 600);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });

        btn.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        });
    })();


    /* ---------- 案例頁返回：從本站點進來就回到原本的位置 ---------- */
    var caseBack = $("[data-case-back]");
    if (caseBack) {
        caseBack.addEventListener("click", function (e) {
            try {
                if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
                    e.preventDefault();
                    history.back();
                }
            } catch (err) { /* 無法判斷來源時照連結前往 */ }
        });
    }
})();
