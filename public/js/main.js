// Scroll reveal animations
(function () {
  var els = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (!els.length) return;

  function show(el) {
    el.classList.add("is-visible");
  }

  if (!("IntersectionObserver" in window)) {
    els.forEach(show);
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          show(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  els.forEach(function (el, i) {
    el.style.transitionDelay = Math.min(i % 4, 3) * 80 + "ms";
    io.observe(el);
  });

  // Safety net: reveal anything the observer missed (instant jumps via
  // scrollbar / End key can skip frames and never trigger the callback).
  var ticking = false;
  function revealPassed() {
    ticking = false;
    for (var i = els.length - 1; i >= 0; i--) {
      var el = els[i];
      if (el.classList.contains("is-visible")) {
        els.splice(i, 1);
        continue;
      }
      if (el.getBoundingClientRect().top < window.innerHeight) {
        show(el);
        io.unobserve(el);
        els.splice(i, 1);
      }
    }
    if (!els.length) {
      window.removeEventListener("scroll", onScroll);
    }
  }
  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(revealPassed);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  revealPassed();
})();
