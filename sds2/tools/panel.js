/* Statistics and Data Science II - a small SVG plot used by the tools.
   Each panel redraws at the width it is given, so text keeps its size on a
   phone and in the two-column layout. No dependencies, no build step. */
(function () {
    "use strict";

    var NS = "http://www.w3.org/2000/svg";
    var C = {
        ink: "#17181a",
        body: "#33383d",
        muted: "#858b91",
        rule: "#c9ccd0",
        hair: "#e7e9eb",
        arg: "#9a5b3d",
        tech: "#2c5f7c",
        font: '"Source Sans 3", -apple-system, BlinkMacSystemFont, sans-serif'
    };
    var clipNo = 0;

    function el(parent, tag, at, txt) {
        var e = document.createElementNS(NS, tag);
        for (var k in at) if (Object.prototype.hasOwnProperty.call(at, k)) e.setAttribute(k, at[k]);
        if (txt !== undefined && txt !== null) e.textContent = txt;
        if (parent) parent.appendChild(e);
        return e;
    }

    function minus(s) { return String(s).replace(/^-/, "−"); }

    /* spec: xlim, ylim, xt, yt, xlab, ylab, xfmt, yfmt, height, grid, draw(p), hover(p, x) */
    function Panel(host, spec) {
        this.host = host;
        this.spec = spec;
        this.hoverX = null;
        this.clipId = "sdsclip" + (++clipNo);
        this.svg = el(host, "svg", { "class": "panel-svg", role: "img" });
        if (spec.label) this.svg.setAttribute("aria-label", spec.label);

        var self = this;
        if (spec.hover) {
            var at = function (e) {
                var r = self.svg.getBoundingClientRect();
                var cxp = e.touches && e.touches.length ? e.touches[0].clientX : e.clientX;
                var mx = (cxp - r.left) * (self.W / r.width);
                if (mx < self.L || mx > self.W - self.R) self.hoverX = null;
                else self.hoverX = self.xv(mx);
                self.render();
            };
            var off = function () { self.hoverX = null; self.render(); };
            this.svg.addEventListener("mousemove", at);
            this.svg.addEventListener("mouseleave", off);
            this.svg.addEventListener("touchstart", at, { passive: true });
            this.svg.addEventListener("touchmove", at, { passive: true });
            this.svg.addEventListener("touchend", off);
        }

        var pending;
        window.addEventListener("resize", function () {
            clearTimeout(pending);
            pending = setTimeout(function () { self.render(); }, 60);
        });
        this.render();
    }

    Panel.prototype.px = function (v) {
        var x = this.spec.xlim;
        return this.L + (v - x[0]) / (x[1] - x[0]) * (this.W - this.L - this.R);
    };
    Panel.prototype.py = function (v) {
        var y = this.spec.ylim;
        return this.H - this.B - (v - y[0]) / (y[1] - y[0]) * (this.H - this.T - this.B);
    };
    Panel.prototype.xv = function (px) {
        var x = this.spec.xlim;
        return x[0] + (px - this.L) / (this.W - this.L - this.R) * (x[1] - x[0]);
    };

    /* An svg path through points (xs[i], ys[i]) in data units. */
    Panel.prototype.path = function (xs, ys) {
        var d = "";
        for (var i = 0; i < xs.length; i++) {
            d += (i ? "L" : "M") + this.px(xs[i]).toFixed(1) + "," + this.py(ys[i]).toFixed(1);
        }
        return d;
    };
    /* A closed band between lo and hi. */
    Panel.prototype.band = function (xs, lo, hi) {
        var d = this.path(xs, hi), i;
        for (i = xs.length - 1; i >= 0; i--) d += "L" + this.px(xs[i]).toFixed(1) + "," + this.py(lo[i]).toFixed(1);
        return d + "Z";
    };

    Panel.prototype.render = function () {
        var s = this.spec, svg = this.svg, i;
        var w = Math.max(260, Math.round(this.host.clientWidth || 600));
        var small = w < 380;
        this.small = small;
        this.W = w;
        this.H = small ? (s.heightSmall || 230) : (s.height || 300);
        this.L = small ? 50 : 62;
        this.R = s.right || 14;
        this.T = s.top || 14;
        this.B = 44;

        while (svg.firstChild) svg.removeChild(svg.firstChild);
        svg.setAttribute("viewBox", "0 0 " + this.W + " " + this.H);
        svg.setAttribute("width", this.W);
        svg.setAttribute("height", this.H);
        svg.style.width = "100%";
        svg.style.height = "auto";
        svg.style.fontFamily = C.font;

        var fs = small ? 11 : 13, ls = small ? 12 : 14;
        var xfmt = s.xfmt || String, yfmt = s.yfmt || String;
        var x0 = this.L, x1 = this.W - this.R, yb = this.H - this.B;

        if (s.grid) {
            for (i = 0; i < s.yt.length; i++) {
                el(svg, "line", { x1: x0, x2: x1, y1: this.py(s.yt[i]), y2: this.py(s.yt[i]), stroke: C.hair, "stroke-width": 1 });
            }
        }
        el(svg, "path", { d: "M" + x0 + "," + this.T + "V" + yb + "H" + x1, fill: "none", stroke: C.rule, "stroke-width": 1 });

        for (i = 0; i < s.xt.length; i++) {
            if (small && s.xt.length > 6 && i % 2) continue;
            var X = this.px(s.xt[i]);
            el(svg, "line", { x1: X, x2: X, y1: yb, y2: yb + 5, stroke: C.rule });
            el(svg, "text", { x: X, y: yb + 9 + fs, "text-anchor": "middle", fill: C.muted, "font-size": fs }, minus(xfmt(s.xt[i])));
        }
        for (i = 0; i < s.yt.length; i++) {
            if (small && s.yt.length > 6 && i % 2) continue;
            var Y = this.py(s.yt[i]);
            el(svg, "line", { x1: x0 - 5, x2: x0, y1: Y, y2: Y, stroke: C.rule });
            el(svg, "text", { x: x0 - 9, y: Y + fs * 0.35, "text-anchor": "end", fill: C.muted, "font-size": fs }, minus(yfmt(s.yt[i])));
        }
        el(svg, "text", { x: (x0 + x1) / 2, y: this.H - 5, "text-anchor": "middle", fill: C.body, "font-size": ls }, s.xlab);
        var my = this.T + (yb - this.T) / 2;
        el(svg, "text", { x: 0, y: 0, "text-anchor": "middle", fill: C.body, "font-size": ls,
            transform: "translate(" + (ls) + "," + my + ") rotate(-90)" }, s.ylab);

        var defs = el(svg, "defs", {});
        var cp = el(defs, "clipPath", { id: this.clipId });
        el(cp, "rect", { x: x0, y: this.T - 4, width: x1 - x0, height: yb - this.T + 8 });
        this.layer = el(svg, "g", { "clip-path": "url(#" + this.clipId + ")" });
        this.top = el(svg, "g", {});

        if (s.draw) s.draw(this);
        if (s.hover && this.hoverX !== null) s.hover(this, this.hoverX);
    };

    /* Dashed guides to both axes from (x, y), a dot, and a readout. */
    Panel.prototype.readout = function (x, y, text, colour) {
        var s = this.spec;
        if (y < s.ylim[0] || y > s.ylim[1]) return;
        var X = this.px(x), Y = this.py(y), g = this.top;
        el(g, "path", { d: "M" + X + "," + Y + "V" + (this.H - this.B) + "M" + X + "," + Y + "H" + this.L,
            fill: "none", stroke: C.muted, "stroke-dasharray": "4 4" });
        el(g, "circle", { cx: X, cy: Y, r: 5, fill: colour || C.arg });
        var flip = X > this.W - (this.small ? 150 : 220);
        el(g, "text", { x: X + (flip ? -12 : 12), y: Y - 10, "text-anchor": flip ? "end" : "start",
            fill: C.ink, "font-size": this.small ? 13 : 15, "font-weight": 600 }, text);
    };

    function seq(lo, hi, step) {
        var out = [], v = lo;
        while (v <= hi + 1e-9) { out.push(Math.round(v * 1e6) / 1e6); v += step; }
        return out;
    }

    /* A range input that keeps arrow keys to itself, and fires fn on input. */
    function onInput(input, fn) {
        input.addEventListener("input", fn);
        input.addEventListener("change", fn);
    }

    window.SDS = { Panel: Panel, el: el, seq: seq, minus: minus, onInput: onInput, C: C };
})();
