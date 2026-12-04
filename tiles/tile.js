/* Shared helpers for single-tile widgets.
   URL options common to every tile:
     ?color=orange|blue|red|yellow|green|gray|white|black|<hex without #>
     ?theme=light|dark   (colour around the tile; follows the system by default)
     ?frame=on           (adds the black bento frame around the tile)
     ?font=rounded       (M PLUS Rounded 1c, Black) */
(function () {
  var q = new URLSearchParams(location.search);
  var root = document.documentElement;

  var PALETTE = {
    orange: ["#ff9123", "#0c0c0d"],
    blue:   ["#5cb6f2", "#0c0c0d"],
    red:    ["#ff4122", "#0c0c0d"],
    yellow: ["#ffd60a", "#0c0c0d"],
    green:  ["#3ee07a", "#0c0c0d"],
    gray:   ["#d8d8d6", "#0c0c0d"],
    white:  ["#f2f2f0", "#0c0c0d"],
    black:  ["#1b1b1d", "#f2f2f0"],
    navy:   ["#14213d", "#f2f2f0"]
  };

  function luminance(hex) {
    var n = parseInt(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex, 16);
    var c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(function (v) {
      v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }

  function applyColor(name) {
    var pair = PALETTE[name];
    if (!pair && /^[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(name || "")) {
      pair = ["#" + name, luminance(name) > 0.35 ? "#0c0c0d" : "#f2f2f0"];
    }
    if (!pair) return;
    root.style.setProperty("--bg", pair[0]);
    root.style.setProperty("--fg", pair[1]);
    root.style.setProperty("--sub", pair[1] === "#0c0c0d" ? "rgba(12,12,13,.6)" : "rgba(242,242,240,.55)");
  }

  var t = q.get("theme");
  if (t === "light" || t === "dark") root.setAttribute("data-theme", t);
  applyColor(root.getAttribute("data-default-color"));
  applyColor(q.get("color"));
  if (q.get("frame") === "on") root.classList.add("framed");

  // ?ratio=2:1 | 1.5 | fill   (default comes from data-ratio on <html>)
  // ?min=120 / ?max=300       (tile height in px)
  // ?align=left|center|right  (horizontal position inside the embed frame)
  function parseRatio(v) {
    if (!v) return null;
    if (v === "fill") return "fill";
    var m = /^(\d+(?:\.\d+)?)(?:[:x\/](\d+(?:\.\d+)?))?$/.exec(v);
    if (!m) return null;
    var r = m[2] ? +m[1] / +m[2] : +m[1];
    return r > 0.1 && r < 10 ? r : null;
  }
  var ratio = parseRatio(q.get("ratio")) || parseRatio(root.getAttribute("data-ratio")) || 1;
  if (ratio === "fill") root.classList.add("fill");
  else root.style.setProperty("--ratio-value", ratio);
  function px(v) { return /^\d{1,4}$/.test(v || "") ? v + "px" : null; }
  var minPx = px(q.get("min")), maxPx = px(q.get("max"));
  var ALIGN = { left: "flex-start", center: "center", right: "flex-end" };
  var align = ALIGN[q.get("align")];
  document.addEventListener("DOMContentLoaded", function () {
    var tile = document.querySelector(".tile");
    if (!tile) return;
    if (ratio !== "fill") tile.style.setProperty("--r", ratio);
    if (minPx) tile.style.setProperty("--min", minPx);
    if (maxPx) tile.style.setProperty("--max", maxPx);
    if (align) document.body.style.setProperty("--align-x", align);
  });

  // ?font=rounded -> M PLUS Rounded 1c at its heaviest weight (Black 900)
  if (q.get("font") === "rounded") {
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@800;900&display=swap";
    document.head.appendChild(l);
    root.style.setProperty("--font", '"M PLUS Rounded 1c", "Hiragino Maru Gothic ProN", system-ui, sans-serif');
    root.style.setProperty("--w-big", "900");
    root.style.setProperty("--w-small", "800");
  }

  var fmt = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", year: "numeric", month: "numeric", day: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23", weekday: "short" });

  window.Tile = {
    params: q,
    WD: { Sun: "日曜日", Mon: "月曜日", Tue: "火曜日", Wed: "水曜日", Thu: "木曜日", Fri: "金曜日", Sat: "土曜日" },
    WD_SHORT: { Sun: "日", Mon: "月", Tue: "火", Wed: "水", Thu: "木", Fri: "金", Sat: "土" },
    now: function () {
      var p = {};
      fmt.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      p.y = +p.year; p.m = +p.month; p.d = +p.day; p.h = +p.hour; p.mi = +p.minute; p.s = +p.second;
      return p;
    },
    // Shrink any .big / .mid / .digits text that is wider than its box, so
    // nothing is ever cut off whatever the font, ratio or frame size.
    fit: function () {
      var els = document.querySelectorAll(".big, .mid, .digits");
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        el.style.fontSize = "";
        el.style.whiteSpace = "nowrap";
        var box = el.parentElement, cs = getComputedStyle(box);
        var avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        if (box.classList.contains("tile")) avail *= 0.92;
        var need = el.scrollWidth;
        if (need > avail && avail > 0) {
          el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * avail / need * 0.97) + "px";
        }
      }
    },
    every: function (fn) {
      function run() { fn(Tile.now()); Tile.fit(); }
      run();
      setInterval(run, 1000);
      window.addEventListener("resize", Tile.fit);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(Tile.fit);
    }
  };
})();
