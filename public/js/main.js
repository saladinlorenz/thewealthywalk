// Scroll reveal animations + analytics consent banner
(function () {
  var menu = document.querySelector('.nav-toggle');
  if (menu) {
    document.querySelector('.nav').classList.add('nav-ready');
    menu.addEventListener('click', function () {
      menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
    });
    document.querySelector('.nav').addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        menu.setAttribute('aria-expanded', 'false');
        menu.focus();
      }
    });
  }

  var offer = document.querySelector('[data-offer-service]');
  if (offer) {
    var serviceSelect = offer.form.elements.service;
    var choice = offer.form.querySelector('[data-quote-option]');
    serviceSelect.addEventListener('change', function () {
      offer.disabled = serviceSelect.value !== offer.dataset.offerService;
      choice.hidden = offer.disabled;
    });
  }

  var videoFields = document.querySelector('[data-video-fields]');
  if (videoFields) {
    var videoServiceSelect = videoFields.form.elements.service;
    function toggleVideoFields() {
      videoFields.hidden = videoServiceSelect.value !== 'video';
      videoFields.disabled = videoFields.hidden;
    }
    videoServiceSelect.addEventListener('change', toggleVideoFields);
    toggleVideoFields();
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
