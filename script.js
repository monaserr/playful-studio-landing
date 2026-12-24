// POPFIZZ — playful studio interactions
(function () {
  "use strict";

  /* Mobile menu */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  /* Scroll reveal */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target);
        setTimeout(function () { e.target.style.transitionDelay = "0ms"; }, 1000); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 80 + "ms";
    io.observe(el);
  });

  /* Animated counters */
  var counters = document.querySelectorAll("[data-count]");
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      var target = +e.target.getAttribute("data-count"), start = null;
      function tick(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1200, 1);
        e.target.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  counters.forEach(function (c) { cio.observe(c); });

  /* Work filter */
  var filters = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll("#workGrid .card");
  var empty = document.getElementById("workEmpty");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter"), visible = 0;
      cards.forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-cat") === f;
        card.classList.toggle("hide", !show);
        if (show) { visible++; card.classList.add("in"); card.classList.remove("pop-in"); void card.offsetWidth; card.classList.add("pop-in"); }
      });
      empty.hidden = visible !== 0;
    });
  });

  /* Testimonial slider */
  var slides = document.getElementById("slides");
  var total = slides.children.length, index = 0, timer;
  var dotsWrap = document.getElementById("dots");
  for (var i = 0; i < total; i++) {
    var d = document.createElement("button");
    d.setAttribute("aria-label", "Go to testimonial " + (i + 1));
    (function (n) { d.addEventListener("click", function () { go(n); restart(); }); })(i);
    dotsWrap.appendChild(d);
  }
  function go(n) {
    index = (n + total) % total;
    slides.style.transform = "translateX(-" + index * 100 + "%)";
    Array.prototype.forEach.call(dotsWrap.children, function (dot, i) {
      dot.classList.toggle("active", i === index);
    });
  }
  function restart() { clearInterval(timer); timer = setInterval(function () { go(index + 1); }, 5500); }
  document.getElementById("prevBtn").addEventListener("click", function () { go(index - 1); restart(); });
  document.getElementById("nextBtn").addEventListener("click", function () { go(index + 1); restart(); });
  go(0); restart();

  /* CTA form (front-end demo validation) */
  var form = document.getElementById("ctaForm");
  var msg = document.getElementById("formMsg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = document.getElementById("email").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.textContent = "Hmm — that email looks flat. Check it and try again.";
      return;
    }
    msg.textContent = "🎉 Fizz received! We'll reply to " + email + " within two working days.";
    form.reset();
  });

  /* Hero parallax — stickers & shapes drift with the pointer (signature motion) */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hero = document.querySelector(".hero");
  var layers = hero ? hero.querySelectorAll("[data-depth]") : [];
  if (!reduced && layers.length && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    function parallaxLoop() {
      cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07;
      layers.forEach(function (el) {
        var depth = +el.getAttribute("data-depth");
        el.style.setProperty("--px", (cx * depth).toFixed(1) + "px");
        el.style.setProperty("--py", (cy * depth).toFixed(1) + "px");
      });
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(parallaxLoop);
      else raf = null;
    }
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(parallaxLoop);
    });
    hero.addEventListener("mouseleave", function () {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(parallaxLoop);
    });
  }

  /* Back to top */
  document.getElementById("toTop").addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
