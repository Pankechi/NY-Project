(function () {
  var slides = [].slice.call(document.querySelectorAll(".slide")),
    total = slides.length,
    current = 0,
    prevBtn = document.getElementById("prev"),
    nextBtn = document.getElementById("next"),
    bar = document.getElementById("bar"),
    counter = document.getElementById("counter"),
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function loadAround(i) {
    for (var j = i - 1; j <= i + 1; j++) {
      if (!slides[j]) continue;
      [].forEach.call(slides[j].querySelectorAll("img[data-src]"), function (img) {
        img.src = img.getAttribute("data-src");
        img.removeAttribute("data-src");
      });
    }
  }

  function render() {
    slides.forEach(function (s, i) {
      s.classList.toggle("active", i === current);
    });
    bar.style.width = ((current + 1) / total) * 100 + "%";
    counter.textContent = current + 1 + " / " + total;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;
    loadAround(current);
  }

  function go(i) {
    if (i < 0 || i >= total || i === current) return;
    current = i;
    render();
  }

  prevBtn.addEventListener("click", function () {
    go(current - 1);
  });
  nextBtn.addEventListener("click", function () {
    go(current + 1);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      go(current + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      go(current - 1);
    } else if (e.key === "Home") {
      go(0);
    } else if (e.key === "End") {
      go(total - 1);
    }
  });

  var tx = 0,
    ty = 0;
  document.addEventListener(
    "touchstart",
    function (e) {
      tx = e.touches[0].clientX;
      ty = e.touches[0].clientY;
    },
    { passive: true },
  );
  document.addEventListener(
    "touchend",
    function (e) {
      var dx = e.changedTouches[0].clientX - tx,
        dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy))
        go(current + (dx < 0 ? 1 : -1));
    },
    { passive: true },
  );

  render();

  /* ---------- garland ---------- */
  var lights = document.getElementById("lights"),
    colors = ["#ffd98a", "#ff8f8f", "#9fe3a8", "#8fc7ff", "#ffd98a", "#f0a6ff"],
    count = Math.max(14, Math.min(30, Math.floor(window.innerWidth / 55)));
  for (var i = 0; i < count; i++) {
    var b = document.createElement("span");
    b.className = "bulb";
    var c = colors[i % colors.length];
    b.style.background = c;
    b.style.boxShadow = "0 0 10px 2px " + c;
    b.style.marginTop = 6 + (i % 3) * 6 + "px";
    b.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
    lights.appendChild(b);
  }

  /* ---------- snow ---------- */
  if (!reduced) {
    var canvas = document.getElementById("snow"),
      ctx = canvas.getContext("2d"),
      W,
      H,
      flakes = [];
    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();
    for (var k = 0; k < 70; k++) {
      flakes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.8 + Math.random() * 2.2,
        s: 0.25 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      });
    }
    (function tick(t) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#ffffff";
      for (var f, i = 0; i < flakes.length; i++) {
        f = flakes[i];
        f.y += f.s;
        f.x += Math.sin(t / 1600 + f.phase) * 0.3;
        if (f.y > H + 4) {
          f.y = -4;
          f.x = Math.random() * W;
        }
        if (f.x > W + 4) f.x = -4;
        else if (f.x < -4) f.x = W + 4;
        ctx.globalAlpha = 0.3 + 0.45 * (f.r / 3);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 7);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    })(0);
  }
})();
