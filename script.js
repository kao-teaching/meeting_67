(function () {
  "use strict";
  var CFG = window.CONFIG || {};

  /* ข้อความ LINE */
  var lineBox = document.getElementById("lineBox");
  if (CFG.lineText) document.getElementById("lineText").textContent = CFG.lineText;
  else lineBox.classList.add("hidden");

  /* ---------- โหลดรูปในช่อง .ph ---------- */
  function probe(src) {
    return new Promise(function (res) {
      var i = new Image();
      i.onload = function () { res(true); };
      i.onerror = function () { res(false); };
      i.src = src;
    });
  }
  var phJobs = Array.prototype.map.call(document.querySelectorAll(".ph"), function (el) {
    var src = el.getAttribute("data-src");
    return probe(src).then(function (ok) {
      if (ok) el.style.backgroundImage = "url('" + src + "')";
      else el.classList.add("empty");
      return ok;
    });
  });

  /* ---------- พื้นหลังหน้าแรก ---------- */
  var stack = document.getElementById("bgStack");
  Promise.all((CFG.bgPhotos || []).map(function (s) {
    return probe(s).then(function (ok) { return ok ? s : null; });
  })).then(function (list) {
    list = list.filter(Boolean);
    if (!list.length) return;
    var layers = list.map(function (s) {
      var d = document.createElement("div");
      d.className = "bg";
      d.style.backgroundImage = "url('" + s + "')";
      stack.appendChild(d);
      return d;
    });
    var k = 0;
    layers[0].classList.add("on");
    if (layers.length > 1) {
      setInterval(function () {
        var prev = layers[k];
        k = (k + 1) % layers.length;
        prev.classList.remove("on");
        // รีสตาร์ท animation ของภาพถัดไป
        layers[k].classList.remove("on");
        void layers[k].offsetWidth;
        layers[k].classList.add("on");
      }, CFG.bgIntervalMs || 6000);
    }
  });

  /* ---------- สไลด์ ---------- */
  var deck = document.getElementById("deck");
  var slides = [];
  var cur = 0;
  var dotsEl = document.getElementById("dots");
  var countEl = document.getElementById("count");
  var bar = document.getElementById("bar");
  var brand = document.getElementById("brand");

  function collect() {
    slides = Array.prototype.slice.call(deck.querySelectorAll(".slide"));
    dotsEl.innerHTML = "";
    slides.forEach(function (s, i) {
      var d = document.createElement("i");
      d.title = s.getAttribute("data-title") || "";
      d.onclick = function () { go(i); };
      dotsEl.appendChild(d);
    });
  }

  function go(n) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    cur = n;
    slides.forEach(function (s, i) {
      s.classList.toggle("active", i === n);
      s.classList.toggle("before", i < n);
    });
    Array.prototype.forEach.call(dotsEl.children, function (d, i) { d.classList.toggle("on", i === n); });
    countEl.textContent = (n + 1) + " / " + slides.length;
    bar.style.width = ((n + 1) / slides.length * 100) + "%";
    var s = slides[n];
    brand.classList.toggle("hide", s.classList.contains("cover") || s.classList.contains("closing"));
    try { history.replaceState(null, "", "#" + (n + 1)); } catch (e) {}
  }

  collect();
  var start = parseInt((location.hash || "").replace("#", ""), 10);
  go(isNaN(start) ? 0 : start - 1);

  // ซ่อนสไลด์ที่เป็น optional หากไม่มีรูปเลย
  Promise.all(phJobs).then(function () {
    document.querySelectorAll('.slide[data-optional="true"]').forEach(function (s) {
      var any = Array.prototype.some.call(s.querySelectorAll(".ph"), function (p) { return !p.classList.contains("empty"); });
      if (!any) s.remove();
    });
    var keep = slides[cur];
    collect();
    go(Math.max(0, slides.indexOf(keep)));
  });

  document.getElementById("next").onclick = function () { go(cur + 1); };
  document.getElementById("prev").onclick = function () { go(cur - 1); };
  document.getElementById("fs").onclick = toggleFS;

  function toggleFS() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    else document.exitFullscreen();
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k === "ArrowRight" || k === "PageDown" || k === " " || k === "Enter") { e.preventDefault(); go(cur + 1); }
    else if (k === "ArrowLeft" || k === "PageUp" || k === "Backspace") { e.preventDefault(); go(cur - 1); }
    else if (k === "Home") go(0);
    else if (k === "End") go(slides.length - 1);
    else if (k === "f" || k === "F") toggleFS();
  });

  /* ปัดซ้าย/ขวาบนมือถือ */
  var sx = null;
  document.addEventListener("touchstart", function (e) {
    document.body.classList.add("touch");
    sx = e.touches[0].clientX;
  }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 60) go(cur + (dx < 0 ? 1 : -1));
    sx = null;
  }, { passive: true });
})();
