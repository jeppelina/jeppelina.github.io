/* Random assignment: Lecture 7's slide of the same name. n people, each a
   woman with probability 0.5 and more motivated with probability 0.4. The
   colours show women and men; motivation is not drawn, since nobody measured
   it, and only the table shows it. Each press
   draws exactly half of the people at random into the treatment group, and
   they fall from the crowd into their group. */
(function () {
    "use strict";

    var WOMAN = "#d08c3a", MAN = "#574b90", RULE = "#c9ccd0", INK = "#33383d", MUTED = "#858b91", TECH = "#2c5f7c",
        FONT = '"Source Sans 3", -apple-system, BlinkMacSystemFont, sans-serif';

    function start() {
        var cv = document.getElementById("randCv");
        if (!cv) return;
        var host = cv.parentNode, cx, W, H, POOL, BK, n = 20, people = [], r = 8, raf = null, settled = false;

        function layout() {
            var dpr = window.devicePixelRatio || 1;
            W = Math.max(280, Math.min(560, host.clientWidth || 500));
            H = W < 420 ? 300 : 352;
            cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
            cv.style.width = W + "px"; cv.style.height = H + "px";
            cx = cv.getContext("2d"); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
            var gap = W < 420 ? 14 : 28, side = 8;
            POOL = { x0: 12, x1: W - 12, y0: 30, y1: H < 340 ? 104 : 112 };
            var bw = (W - 2 * side - gap) / 2, top = POOL.y1 + (H < 340 ? 36 : 48), bot = H - 34;
            BK = [{ x0: side, x1: side + bw, y0: top, y1: bot, lab: "Control group", col: INK },
                  { x0: side + bw + gap, x1: W - side, y0: top, y1: bot, lab: "Treatment group", col: TECH }];
        }
        function rad() {
            var bw = BK[0].x1 - BK[0].x0 - 10, bh = BK[0].y1 - BK[0].y0 - 8,
                pa = (POOL.x1 - POOL.x0) * (POOL.y1 - POOL.y0);
            return Math.max(2, Math.min(13, 0.42 * Math.sqrt(bw * bh / Math.ceil(n / 2)), 0.42 * Math.sqrt(pa / n)));
        }
        function make() {
            people = [];
            for (var i = 0; i < n; i++) people.push({ w: Math.random() < 0.5, m: Math.random() < 0.4 });
            r = rad(); crowd();
        }
        function crowd() {
            people.forEach(function (p) {
                p.x = p.sx = POOL.x0 + r + Math.random() * (POOL.x1 - POOL.x0 - 2 * r);
                p.y = p.sy = POOL.y0 + r + Math.random() * (POOL.y1 - POOL.y0 - 2 * r);
                p.g = -1;
            });
            settled = false;
        }
        function slots(shuffle) {
            var ord = people.slice(), i;
            if (shuffle) {
                for (i = ord.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = ord[i]; ord[i] = ord[j]; ord[j] = t; }
            }
            var half = Math.floor(n / 2), step = 2 * r + 1.2, k = [0, 0];
            ord.forEach(function (p, i) {
                var g = shuffle ? (i < half ? 1 : 0) : p.g;
                var b = BK[g], bw = b.x1 - b.x0 - 10, cols = Math.max(1, Math.floor(bw / step)),
                    off = (bw - cols * step) / 2, s = k[g]++;
                p.g = g;
                p.tx = b.x0 + 5 + off + step / 2 + (s % cols) * step;
                p.ty = b.y1 - 4 - step / 2 - Math.floor(s / cols) * step;
                p.d = Math.random() * Math.min(1100, 70 * n);
            });
        }
        function draw() {
            cx.clearRect(0, 0, W, H);
            cx.font = "13px " + FONT; cx.textBaseline = "middle"; cx.textAlign = "left";
            var lx = W - 130;
            cx.fillStyle = WOMAN; cx.beginPath(); cx.arc(lx, 12, 5, 0, 6.2832); cx.fill();
            cx.fillStyle = MUTED; cx.fillText("Women", lx + 10, 12);
            cx.fillStyle = MAN; cx.beginPath(); cx.arc(lx + 68, 12, 5, 0, 6.2832); cx.fill();
            cx.fillStyle = MUTED; cx.fillText("Men", lx + 78, 12);
            BK.forEach(function (b, g) {
                cx.strokeStyle = g ? TECH : RULE; cx.lineWidth = 2.5; cx.beginPath();
                cx.moveTo(b.x0, b.y0); cx.lineTo(b.x0, b.y1); cx.lineTo(b.x1, b.y1); cx.lineTo(b.x1, b.y0); cx.stroke();
                cx.fillStyle = b.col; cx.textAlign = "center"; cx.font = "600 " + (W < 420 ? 13 : 15) + "px " + FONT;
                cx.fillText(b.lab, (b.x0 + b.x1) / 2, b.y1 + 18);
            });
            people.forEach(function (p) {
                cx.fillStyle = p.w ? WOMAN : MAN; cx.beginPath(); cx.arc(p.x, p.y, r, 0, 6.2832); cx.fill();
            });
        }
        function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
        function sgn(d) { return d === 0 ? "0" : (d < 0 ? "−" : "+") + Math.abs(d); }
        function table(done) {
            var ids = ["c0", "t0", "c1", "t1", "d1", "c2", "t2", "d2"];
            if (!done) { ids.forEach(function (i) { document.getElementById("rand" + i).textContent = ""; }); return; }
            var c = [0, 0], w = [0, 0], m = [0, 0];
            people.forEach(function (p) { c[p.g]++; if (p.w) w[p.g]++; if (p.m) m[p.g]++; });
            var v = { c0: c[0], t0: c[1],
                c1: pct(w[0], c[0]) + "%", t1: pct(w[1], c[1]) + "%", d1: sgn(pct(w[1], c[1]) - pct(w[0], c[0])),
                c2: pct(m[0], c[0]) + "%", t2: pct(m[1], c[1]) + "%", d2: sgn(pct(m[1], c[1]) - pct(m[0], c[0])) };
            ids.forEach(function (i) { document.getElementById("rand" + i).textContent = v[i]; });
        }
        function go() {
            if (raf) cancelAnimationFrame(raf);
            crowd(); slots(true); table(false);
            var t0 = null, dur = 560;
            function frame(now) {
                if (t0 === null) t0 = now;
                var left = false;
                people.forEach(function (p) {
                    var u = Math.max(0, Math.min(1, (now - t0 - p.d) / dur));
                    if (u < 1) left = true;
                    var e = 1 - (1 - u) * (1 - u);
                    p.x = p.sx + (p.tx - p.sx) * e; p.y = p.sy + (p.ty - p.sy) * u * u;
                });
                draw();
                if (left) raf = requestAnimationFrame(frame);
                else { raf = null; settled = true; table(true); }
            }
            raf = requestAnimationFrame(frame);
        }

        var bs = document.querySelectorAll("#randN button");
        function mark() { for (var i = 0; i < bs.length; i++) bs[i].classList.toggle("on", +bs[i].getAttribute("data-n") === n); }
        for (var i = 0; i < bs.length; i++) {
            bs[i].addEventListener("click", function () {
                if (raf) { cancelAnimationFrame(raf); raf = null; }
                n = +this.getAttribute("data-n"); mark(); make(); table(false); draw();
            });
        }
        document.getElementById("randGo").addEventListener("click", go);

        /* On a new width, keep the same people and the same groups. */
        var pending, lastW = 0;
        window.addEventListener("resize", function () {
            clearTimeout(pending);
            pending = setTimeout(function () {
                var w = Math.max(280, Math.min(560, host.clientWidth || 500));
                if (w === lastW) return;
                lastW = w;
                if (raf) { cancelAnimationFrame(raf); raf = null; settled = true; table(true); }
                layout(); r = rad();
                if (settled) { slots(false); people.forEach(function (p) { p.x = p.tx; p.y = p.ty; }); }
                else crowd();
                draw();
            }, 80);
        });

        layout(); lastW = W; mark(); make(); table(false); draw();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
