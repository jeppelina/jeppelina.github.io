/* Moving the curve: Lecture 4's slide of the same name. The intercept and the
   slopes for x and x squared, with the straight line beside it. */
(function () {
    "use strict";
    var S = window.SDS;
    if (!S) return;

    function start() {
        var host = document.getElementById("curveA");
        if (!host) return;
        var r0 = document.getElementById("curveB0"),
            r1 = document.getElementById("curveB1"),
            r2 = document.getElementById("curveB2"),
            lin = document.getElementById("curveLin"),
            eq = document.getElementById("curveEq"),
            stat = document.getElementById("curveStat");

        function f(x) { return +r0.value + +r1.value * x + +r2.value * x * x; }

        var xs = S.seq(0, 10, 0.05);
        var panel = new S.Panel(host, {
            label: "A curve for y against x, set by the three sliders",
            xlim: [0, 10], ylim: [-50, 150],
            xt: [0, 2, 4, 6, 8, 10], yt: [-50, 0, 50, 100, 150],
            xlab: "x", ylab: "y", height: 300, grid: true,
            draw: function (p) {
                var b0 = +r0.value, b1 = +r1.value;
                if (lin.checked) {
                    S.el(p.layer, "line", { x1: p.px(0), x2: p.px(10), y1: p.py(b0), y2: p.py(b0 + 10 * b1),
                        stroke: S.C.muted, "stroke-width": 1.6, "stroke-dasharray": "6 5" });
                }
                S.el(p.layer, "path", { d: p.path(xs, xs.map(f)), fill: "none", stroke: S.C.arg, "stroke-width": 3 });
            },
            hover: function (p, x) {
                var y = f(x);
                p.readout(x, y, "x = " + x.toFixed(1) + "   ŷ = " + S.minus(y.toFixed(1)));
            }
        });

        function sign(v) { return v < 0 ? "−" : "+"; }
        function update() {
            var b0 = +r0.value, b1 = +r1.value, b2 = +r2.value;
            eq.innerHTML = b0.toFixed(0) + " " + sign(b1) + " " + Math.abs(b1).toFixed(1) + " &times; <i>x</i> " +
                sign(b2) + " " + Math.abs(b2).toFixed(2) + " &times; <i>x</i>&sup2;";
            if (b2 === 0) stat.innerHTML = "&beta;<sub>2</sub> = 0: a straight line";
            else {
                var turn = -b1 / (2 * b2);
                stat.innerHTML = "The curve turns at <i>x</i> = &minus;&beta;<sub>1</sub> / (2&beta;<sub>2</sub>) = <b>" +
                    S.minus(turn.toFixed(1)) + "</b>" + (turn < 0 || turn > 10 ? ", outside the plot" : "");
            }
            panel.render();
        }

        [r0, r1, r2].forEach(function (r) { S.onInput(r, update); });
        lin.addEventListener("change", update);
        document.getElementById("curveReset").addEventListener("click", function () {
            r0.value = 50; r1.value = 5; r2.value = 0; lin.checked = true; update();
        });
        r0.value = 50; r1.value = 5; r2.value = 0;
        update();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
