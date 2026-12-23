// Scroll reveal animations + analytics consent banner
(function () {
  var menu = document.querySelector('.nav-toggle');
  if (menu) {
    document.querySelector('.nav').classList.add('nav-ready');
    menu.addEventListener('click', function () {
      menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
    });
    document.addEventListener('click', function (event) {
      if (!event.target.closest('.nav') || event.target.closest('.nav-links a')) menu.setAttribute('aria-expanded','false');
    });
    document.querySelector('.nav').addEventListener('focusout', function(event) {
      if (event.relatedTarget && !this.contains(event.relatedTarget)) menu.setAttribute('aria-expanded','false');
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

  var projectGroups = document.querySelectorAll('[data-service-fields]');
  if (projectGroups.length) {
    var projectServiceSelect = projectGroups[0].form.elements.service;
    function toggleProjectFields() {
      projectGroups.forEach(function (group) {
        group.hidden = projectServiceSelect.value !== group.dataset.serviceFields;
        group.disabled = group.hidden;
      });
    }
    projectServiceSelect.addEventListener('change', toggleProjectFields);
    window.addEventListener('pageshow', toggleProjectFields);
    toggleProjectFields();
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
