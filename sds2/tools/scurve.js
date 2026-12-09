/* Moving the S-curve: Lecture 5's slide of the same name. The same model as a
   probability (the S) and as log-odds (a straight line). */
(function () {
    "use strict";
    var S = window.SDS;
    if (!S) return;

    function start() {
        var hostA = document.getElementById("scurveA"), hostB = document.getElementById("scurveB");
        if (!hostA || !hostB) return;
        var r0 = document.getElementById("scurveB0"),
            r1 = document.getElementById("scurveB1"),
            eq = document.getElementById("scurveEq"),
            stat = document.getElementById("scurveStat");
        var xs = S.seq(0, 80, 0.4);

        function logit(x) { return +r0.value + +r1.value * x; }
        function prob(x) { return 1 / (1 + Math.exp(-logit(x))); }
        function mid() { var b1 = +r1.value; return b1 === 0 ? null : -(+r0.value) / b1; }

        function draw(f, ref, colour) {
            return function (p) {
                S.el(p.layer, "line", { x1: p.px(0), x2: p.px(80), y1: p.py(ref), y2: p.py(ref),
                    stroke: S.C.rule, "stroke-dasharray": "5 4" });
                S.el(p.layer, "path", { d: p.path(xs, xs.map(f)), fill: "none", stroke: colour, "stroke-width": 3 });
                var m = mid();
                if (m !== null && m >= 0 && m <= 80) {
                    S.el(p.layer, "circle", { cx: p.px(m), cy: p.py(ref), r: 5, fill: colour });
                }
            };
        }

        var pct = function (v) { return Math.round(v * 100) + "%"; };
        var A = new S.Panel(hostA, {
            label: "The probability of passing against hours studied",
            xlim: [0, 80], ylim: [0, 1], xt: [0, 20, 40, 60, 80], yt: [0, 0.25, 0.5, 0.75, 1], yfmt: pct,
            xlab: "Hours studied", ylab: "Probability of passing", height: 260, heightSmall: 220, grid: true,
            draw: draw(prob, 0.5, S.C.tech)
        });
        var B = new S.Panel(hostB, {
            label: "The log-odds of passing against hours studied",
            xlim: [0, 80], ylim: [-6, 6], xt: [0, 20, 40, 60, 80], yt: [-6, -3, 0, 3, 6],
            xlab: "Hours studied", ylab: "Log-odds of passing", height: 260, heightSmall: 220, grid: true,
            draw: draw(logit, 0, S.C.arg)
        });

        function update() {
            var b0 = +r0.value, b1 = +r1.value, m = mid();
            eq.innerHTML = S.minus(b0.toFixed(1)) + " " + (b1 < 0 ? "−" : "+") + " " + Math.abs(b1).toFixed(3);
            if (m === null) stat.innerHTML = "&beta;<sub>1</sub> = 0: <b>the same probability at every number of hours</b>";
            else if (m >= 0 && m <= 80) stat.innerHTML = "The probability of passing is <b>50% at " + m.toFixed(0) +
                " hours</b>, where the log-odds are 0";
            else stat.innerHTML = "The 50% point is outside 0 to 80 hours";
            A.render(); B.render();
        }

        S.onInput(r0, update); S.onInput(r1, update);
        document.getElementById("scurveReset").addEventListener("click", function () { r0.value = -4; r1.value = 0.1; update(); });
        r0.value = -4; r1.value = 0.1;
        update();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
