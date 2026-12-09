/* Sampling variation: new samples of students from a made-up world shaped
   like the exam data (hours studied about normal, mean 44, sd 12; the line
   for everyone 100.2 + 0.35 x hours; residual sd 10.3, as in the students'
   file). Each sample is fitted with least squares; the slopes pile up on the
   right. Lecture 2 shows the same idea in "Other samples of students". */
(function () {
    "use strict";
    var S = window.SDS;
    if (!S) return;

    var A0 = 100.16, B0 = 0.3508, SIGMA = 10.27, HMEAN = 44.34, HSD = 12.12;
    var BIN = 0.02, LO = -0.4, HI = 1.1, NBIN = Math.round((HI - LO) / BIN), CAP = 5000;

    function normal() {
        var u = 0, v = 0;
        while (u === 0) u = Math.random();
        while (v === 0) v = Math.random();
        return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }

    function draw(n) {
        var h = new Array(n), y = new Array(n), i;
        for (i = 0; i < n; i++) {
            var x;
            do { x = HMEAN + HSD * normal(); } while (x < 5 || x > 80);
            h[i] = x;
            y[i] = A0 + B0 * x + SIGMA * normal();
        }
        var mh = 0, my = 0;
        for (i = 0; i < n; i++) { mh += h[i]; my += y[i]; }
        mh /= n; my /= n;
        var sxx = 0, sxy = 0;
        for (i = 0; i < n; i++) { sxx += (h[i] - mh) * (h[i] - mh); sxy += (h[i] - mh) * (y[i] - my); }
        var b = sxy / sxx, a = my - b * mh, ssr = 0;
        for (i = 0; i < n; i++) { var e = y[i] - a - b * h[i]; ssr += e * e; }
        return { h: h, y: y, a: a, b: b, se: Math.sqrt(ssr / (n - 2) / sxx) };
    }

    function niceStep(max) {
        var steps = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
        for (var i = 0; i < steps.length; i++) if (max / steps[i] <= 5) return steps[i];
        return 2000;
    }

    function start() {
        var hostA = document.getElementById("sampA"), hostB = document.getElementById("sampB");
        if (!hostA || !hostB) return;
        var eq = document.getElementById("sampEq"), stat = document.getElementById("sampStat"),
            nb = document.querySelectorAll("#sampling .seg button");
        var n = 50, pile = [], last = null, counts = new Array(NBIN);

        function binOf(b) { return Math.floor((b - LO) / BIN); }
        function clear() { pile = []; for (var i = 0; i < NBIN; i++) counts[i] = 0; }
        function add(k) {
            for (var j = 0; j < k; j++) {
                last = draw(n);
                if (pile.length < CAP) {
                    pile.push(last.b);
                    var i = binOf(last.b);
                    if (i >= 0 && i < NBIN) counts[i]++;
                }
            }
        }

        var A = new S.Panel(hostA, {
            label: "One sample of students: exam score against hours studied, with the sample's line and the line for everyone",
            xlim: [0, 80], ylim: [60, 160], xt: [0, 20, 40, 60, 80], yt: [60, 80, 100, 120, 140, 160],
            xlab: "Hours studied", ylab: "Exam score", height: 280, heightSmall: 230, grid: true,
            draw: function (p) {
                if (!last) return;
                var r = n > 200 ? 2 : (n > 60 ? 2.6 : 3.2), i;
                for (i = 0; i < last.h.length; i++) {
                    S.el(p.layer, "circle", { cx: p.px(last.h[i]), cy: p.py(last.y[i]), r: r, fill: S.C.tech, "fill-opacity": 0.55 });
                }
                S.el(p.layer, "line", { x1: p.px(0), x2: p.px(80), y1: p.py(A0), y2: p.py(A0 + 80 * B0),
                    stroke: S.C.body, "stroke-width": 1.6, "stroke-dasharray": "6 5" });
                S.el(p.layer, "line", { x1: p.px(0), x2: p.px(80), y1: p.py(last.a), y2: p.py(last.a + 80 * last.b),
                    stroke: S.C.arg, "stroke-width": 3 });
                var lx = p.L + 12, ly = p.T + 10, fs = p.small ? 12 : 13;
                S.el(p.top, "line", { x1: lx, x2: lx + 22, y1: ly, y2: ly, stroke: S.C.arg, "stroke-width": 3 });
                S.el(p.top, "text", { x: lx + 28, y: ly + 4, fill: S.C.body, "font-size": fs }, "this sample");
                S.el(p.top, "line", { x1: lx, x2: lx + 22, y1: ly + 18, y2: ly + 18, stroke: S.C.body, "stroke-width": 1.6, "stroke-dasharray": "6 5" });
                S.el(p.top, "text", { x: lx + 28, y: ly + 22, fill: S.C.body, "font-size": fs }, "everyone");
            }
        });

        var B = new S.Panel(hostB, {
            label: "The slopes from all samples drawn so far",
            xlim: [LO, HI], ylim: [0, 5], xt: [-0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8, 1.0], yt: [0, 5],
            xfmt: function (v) { return v.toFixed(1); },
            xlab: "Slope for hours studied", ylab: "Number of samples", height: 280, heightSmall: 230,
            draw: function (p) {
                var lb = last && pile.length ? binOf(last.b) : -1, i;
                var w = p.px(LO + BIN) - p.px(LO);
                for (i = 0; i < NBIN; i++) {
                    if (!counts[i]) continue;
                    var x = p.px(LO + i * BIN), top = p.py(counts[i]);
                    S.el(p.layer, "rect", { x: x + 0.5, y: top, width: Math.max(1, w - 1), height: p.py(0) - top,
                        fill: i === lb ? S.C.arg : S.C.tech, "fill-opacity": i === lb ? 1 : 0.55 });
                }
                var X = p.px(B0);
                S.el(p.top, "line", { x1: X, x2: X, y1: p.T, y2: p.py(0), stroke: S.C.body, "stroke-width": 1.4, "stroke-dasharray": "5 4" });
                S.el(p.top, "text", { x: X + 6, y: p.T + 12, fill: S.C.body, "font-size": p.small ? 12 : 13 }, "everyone: 0.35");
                if (!pile.length) {
                    S.el(p.top, "text", { x: (p.L + p.W - p.R) / 2, y: p.py(2.5), "text-anchor": "middle", fill: S.C.muted,
                        "font-size": p.small ? 13 : 14 }, "No samples yet");
                }
            }
        });

        function sd(v) {
            if (v.length < 2) return null;
            var m = 0, s = 0, i;
            for (i = 0; i < v.length; i++) m += v[i];
            m /= v.length;
            for (i = 0; i < v.length; i++) s += (v[i] - m) * (v[i] - m);
            return Math.sqrt(s / (v.length - 1));
        }

        function update() {
            var max = 0, i;
            for (i = 0; i < NBIN; i++) if (counts[i] > max) max = counts[i];
            var step = niceStep(Math.max(5, max)), top = Math.max(5, Math.ceil(max * 1.12 / step) * step);
            B.spec.ylim = [0, top];
            B.spec.yt = S.seq(0, top, step);
            for (i = 0; i < nb.length; i++) nb[i].classList.toggle("on", +nb[i].getAttribute("data-n") === n);

            if (last) {
                eq.innerHTML = "This sample of " + n + ": &#375; = " + last.a.toFixed(1) + " " + (last.b < 0 ? "&minus;" : "+") +
                    " " + Math.abs(last.b).toFixed(2) + " &times; hours studied";
            } else eq.innerHTML = "&nbsp;";
            var s = sd(pile), k = pile.length;
            stat.innerHTML = k === 0 ? "Draw a sample to start." :
                "<b>" + k + (k === 1 ? " sample" : " samples") + "</b> of " + n + " students." +
                (s === null ? "" : "<span class=\"sep\">&middot;</span>Standard deviation of the slopes: <b>" + s.toFixed(3) + "</b>") +
                (last ? "<span class=\"sep\">&middot;</span>The standard error R reports for this sample: <b>" + last.se.toFixed(3) + "</b>" : "") +
                (k >= CAP ? " (the pile stops at " + CAP + ")" : "");
            A.render(); B.render();
        }

        for (var i = 0; i < nb.length; i++) {
            nb[i].addEventListener("click", function () { n = +this.getAttribute("data-n"); clear(); add(1); update(); });
        }
        document.getElementById("sampOne").addEventListener("click", function () { add(1); update(); });
        document.getElementById("sampMany").addEventListener("click", function () { add(100); update(); });
        document.getElementById("sampClear").addEventListener("click", function () { clear(); last = null; update(); });

        clear(); add(1); update();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
