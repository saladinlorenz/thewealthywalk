// Scroll reveal animations + analytics consent banner
(function () {
  // ---------- Scroll reveal ----------
  var els = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (els.length) {
    function show(el) {
      el.classList.add("is-visible");
    }

    if (!("IntersectionObserver" in window)) {
      els.forEach(show);
    } else {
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
    }
  }

  // ---------- Analytics consent (Google Analytics 4 + Consent Mode v2) ----------
  var banner = document.getElementById("consent-banner");
  if (banner) {
    var stored = null;
    try { stored = localStorage.getItem("tw-consent"); } catch (e) {}

    if (!stored) {
      banner.hidden = false;
    }

    var accept = document.getElementById("consent-accept");
    var decline = document.getElementById("consent-decline");

    if (accept) {
      accept.addEventListener("click", function () {
        try { localStorage.setItem("tw-consent", "granted"); } catch (e) {}
        banner.hidden = true;
        // Reload so gtag starts with analytics_storage=granted
        window.location.reload();
      });
    }
    if (decline) {
      decline.addEventListener("click", function () {
        try { localStorage.setItem("tw-consent", "denied"); } catch (e) {}
        banner.hidden = true;
      });
    }
  }
})();
