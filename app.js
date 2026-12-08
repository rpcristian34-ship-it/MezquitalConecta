(function () {
  "use strict";

  var slides = Array.isArray(window.MEZQUITAL_CAROUSEL_SLIDES) ? window.MEZQUITAL_CAROUSEL_SLIDES : [];
  var products = Array.isArray(window.MEZQUITAL_PRODUCTS) ? window.MEZQUITAL_PRODUCTS : [];
  var translations = window.MEZQUITAL_TRANSLATIONS || {};

  var state = {
    lang: "es",
    mode: "retail",
    category: "todos",
    search: "",
    slideIndex: 0
  };

  var carouselTrack = document.getElementById("carousel-track");
  var carouselDots = document.getElementById("carousel-dots");
  var btnPrev = document.getElementById("carousel-prev");
  var btnNext = document.getElementById("carousel-next");

  var langSelect = document.getElementById("lang-select");
  var btnRetail = document.getElementById("btn-retail");
  var btnWholesale = document.getElementById("btn-wholesale");
  var searchInput = document.getElementById("search-input");
  var btnVoice = document.getElementById("btn-voice");
  var categoryFilters = document.getElementById("category-filters");
  var catalogGrid = document.getElementById("catalog-grid");
  var resultsCount = document.getElementById("results-count");

  var offerItemSelect = document.getElementById("offer-item");
  var offerQtyInput = document.getElementById("offer-qty");
  var requestItemSelect = document.getElementById("request-item");
  var truequeResult = document.getElementById("trueque-result");

  var detailModal = document.getElementById("detail-modal");
  var modalTitle = document.getElementById("modal-title");
  var modalBody = document.getElementById("modal-body");
  var btnCloseModal = document.getElementById("btn-close-modal");

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatMXN(value) {
    return "$" + Number(value).toFixed(2) + " MXN";
  }

  function renderCarousel() {
    if (!slides.length) return;
    var slidesHTML = "";
    var dotsHTML = "";
    for (var i = 0; i < slides.length; i++) {
      var s = slides[i];
      var isActive = i === state.slideIndex;
      slidesHTML +=
        '<div class="carousel-slide' + (isActive ? " active" : "") + '" style="background-image:' + s.bg + ';">' +
        '  <div class="carousel-overlay"></div>' +
        '  <div class="carousel-content">' +
        '    <span class="carousel-tag">' + escapeHTML(s.tag) + "</span>" +
        '    <h2 class="carousel-slogan">' + escapeHTML(s.slogan) + "</h2>" +
        '    <p class="carousel-desc">' + escapeHTML(s.description) + "</p>" +
        "  </div>" +
        "</div>";

      dotsHTML +=
        '<button type="button" class="carousel-dot' + (isActive ? " active" : "") + '" data-slide="' + i + '" aria-label="Diapositiva ' + (i + 1) + '"></button>';
    }
    carouselTrack.innerHTML = slidesHTML;
    carouselDots.innerHTML = dotsHTML;
  }

  function goToSlide(index) {
    if (!slides.length) return;
    state.slideIndex = (index + slides.length) % slides.length;
    renderCarousel();
  }

  btnPrev.addEventListener("click", function () {
    goToSlide(state.slideIndex - 1);
  });

  btnNext.addEventListener("click", function () {
    goToSlide(state.slideIndex + 1);
  });

  carouselDots.addEventListener("click", function (e) {
    var dot = e.target.closest("[data-slide]");
    if (!dot) return;
    goToSlide(parseInt(dot.getAttribute("data-slide"), 10));
  });

  setInterval(function () {
    goToSlide(state.slideIndex + 1);
  }, 6000);

  function updateLanguageUI() {
    var t = translations[state.lang] || translations.es;
    if (!t) return;
    document.getElementById("app-subtitle").textContent = t.subtitle;
    document.getElementById("status-text").textContent = t.status;
    document.getElementById("catalog-heading").textContent = t.catalogHeading;
    document.getElementById("trueque-heading").textContent = t.truequeHeading;
    btnRetail.textContent = t.retail;
    btnWholesale.textContent = t.wholesale;
  }

  function getFilteredProducts() {
    var q = state.search.trim().toLowerCase();
    return products.filter(function (item) {
      var matchCat = state.category === "todos" || item.category === state.category;
      var matchText =
        !q ||
        item.name.toLowerCase().indexOf(q) !== -1 ||
        item.producer.toLowerCase().indexOf(q) !== -1 ||
        item.community.toLowerCase().indexOf(q) !== -1 ||
        item.description.toLowerCase().indexOf(q) !== -1;
      return matchCat && matchText;
    });
  }

  function renderCatalog() {
    var list = getFilteredProducts();
    resultsCount.textContent = list.length + (list.length === 1 ? " producto" : " productos");

    if (list.length === 0) {
      catalogGrid.innerHTML =
        '<div class="card"><p>No se encontraron productos con ese filtro. Intenta con otra búsqueda.</p></div>';
      return;
    }

    var html = "";
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var activePrice = state.mode === "wholesale" ? item.wholesalePrice : item.retailPrice;
      var subNote =
        state.mode === "wholesale"
          ? "Mayoreo (mín. " + item.minWholesale + " unidades)"
          : "Menudeo · Mayoreo: " + formatMXN(item.wholesalePrice);

      html +=
        '<article class="product-card">' +
        '  <div class="product-banner" style="background-image:' + item.bannerBg + ';">' +
        '    <span class="product-emoji" aria-hidden="true">' + escapeHTML(item.emoji) + "</span>" +
        '    <span class="product-cat">' + escapeHTML(item.categoryLabel) + "</span>" +
        "  </div>" +
        '  <div class="product-body">' +
        "    <div>" +
        '      <h3 class="product-title">' + escapeHTML(item.name) + "</h3>" +
        '      <p class="product-meta"><strong>' + escapeHTML(item.producer) + "</strong> · " + escapeHTML(item.community) + "</p>" +
        '      <p class="product-desc">' + escapeHTML(item.description) + "</p>" +
        "    </div>" +
        "    <div>" +
        '      <div class="product-price-box">' +
        '        <div class="price-main">' + formatMXN(activePrice) + "</div>" +
        '        <div class="price-sub">' + escapeHTML(item.unit) + " · " + escapeHTML(subNote) + "</div>" +
        "      </div>" +
        '      <div class="product-actions">' +
        '        <button type="button" class="btn btn-primary" data-detail-id="' + escapeHTML(item.id) + '">Ficha y QR</button>' +
        '        <a class="btn btn-outline" href="' + escapeHTML(item.mapsQuery) + '" target="_blank" rel="noopener noreferrer">Mapa</a>' +
        "      </div>" +
        "    </div>" +
        "  </div>" +
        "</article>";
    }

    catalogGrid.innerHTML = html;
  }

  function populateTruequeSelects() {
    var optionsHTML = "";
    for (var i = 0; i < products.length; i++) {
      var p = products[i];
      optionsHTML +=
        '<option value="' +
        escapeHTML(p.id) +
        '">' +
        escapeHTML(p.name) +
        " (" +
        formatMXN(p.retailPrice) +
        " / " +
        escapeHTML(p.unit) +
        ")</option>";
    }
    offerItemSelect.innerHTML = optionsHTML;
    requestItemSelect.innerHTML = optionsHTML;
    if (products.length > 1) {
      requestItemSelect.selectedIndex = 1;
    }
    calculateTrueque();
  }

  function calculateTrueque() {
    var offerId = offerItemSelect.value;
    var requestId = requestItemSelect.value;
    var qty = parseFloat(offerQtyInput.value);

    if (isNaN(qty) || qty <= 0) {
      truequeResult.textContent = "Ingresa una cantidad válida mayor a 0.";
      return;
    }

    var offerProd = products.find(function (p) { return p.id === offerId; });
    var reqProd = products.find(function (p) { return p.id === requestId; });
    if (!offerProd || !reqProd) return;

    var totalValue = offerProd.retailPrice * qty;
    var equivalentUnits = totalValue / reqProd.retailPrice;

    truequeResult.innerHTML =
      "<strong>" + qty + " × " + escapeHTML(offerProd.name) + "</strong> (" + formatMXN(totalValue) + ") " +
      "equivale aproximadamente a <strong>" + equivalentUnits.toFixed(2) + " × " + escapeHTML(reqProd.name) + "</strong>.";
  }

  function openProductModal(productId) {
    var item = products.find(function (p) { return p.id === productId; });
    if (!item) return;

    var shareText = "MezquitalConecta | " + item.name + " - " + item.producer + " (" + item.community + ") - Menudeo: " + formatMXN(item.retailPrice);
    var qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=" + encodeURIComponent(shareText);

    modalTitle.textContent = item.name;
    modalBody.innerHTML =
      '<p class="modal-row"><strong>Productor:</strong> ' + escapeHTML(item.producer) + "</p>" +
      '<p class="modal-row"><strong>Comunidad:</strong> ' + escapeHTML(item.community) + "</p>" +
      '<p class="modal-row"><strong>Precio Menudeo:</strong> ' + formatMXN(item.retailPrice) + " (" + escapeHTML(item.unit) + ")</p>" +
      '<p class="modal-row"><strong>Precio Mayoreo:</strong> ' + formatMXN(item.wholesalePrice) + " (mín. " + item.minWholesale + " u.)</p>" +
      '<p class="modal-row"><strong>Punto de entrega seguro:</strong> ' + escapeHTML(item.meetupPoint) + "</p>" +
      '<div class="qr-box">' +
      '  <img src="' + qrUrl + '" alt="Código QR de ficha del producto" loading="lazy" />' +
      "  <small>Escanea este código QR desde cualquier teléfono iOS o Android para compartir la ficha.</small>" +
      "</div>" +
      '<a class="btn btn-primary full-width" href="' + escapeHTML(item.mapsQuery) + '" target="_blank" rel="noopener noreferrer">Abrir punto de encuentro en Google Maps</a>';

    detailModal.classList.remove("hidden");
  }

  function closeProductModal() {
    detailModal.classList.add("hidden");
  }

  langSelect.addEventListener("change", function (e) {
    state.lang = e.target.value;
    updateLanguageUI();
  });

  btnRetail.addEventListener("click", function () {
    state.mode = "retail";
    btnRetail.classList.add("active");
    btnWholesale.classList.remove("active");
    renderCatalog();
  });

  btnWholesale.addEventListener("click", function () {
    state.mode = "wholesale";
    btnWholesale.classList.add("active");
    btnRetail.classList.remove("active");
    renderCatalog();
  });

  searchInput.addEventListener("input", function (e) {
    state.search = e.target.value;
    renderCatalog();
  });

  categoryFilters.addEventListener("click", function (e) {
    var btn = e.target.closest(".pill");
    if (!btn) return;
    var pills = categoryFilters.querySelectorAll(".pill");
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.remove("active");
    }
    btn.classList.add("active");
    state.category = btn.getAttribute("data-cat") || "todos";
    renderCatalog();
  });

  catalogGrid.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-detail-id]");
    if (!btn) return;
    openProductModal(btn.getAttribute("data-detail-id"));
  });

  btnCloseModal.addEventListener("click", closeProductModal);
  detailModal.addEventListener("click", function (e) {
    if (e.target === detailModal) closeProductModal();
  });

  offerItemSelect.addEventListener("change", calculateTrueque);
  requestItemSelect.addEventListener("change", calculateTrueque);
  offerQtyInput.addEventListener("input", calculateTrueque);

  btnVoice.addEventListener("click", function () {
    var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Tu navegador actual no soporta búsqueda por voz. Puedes escribir directamente en el buscador.");
      searchInput.focus();
      return;
    }
    var recognition = new SpeechRecognition();
    recognition.lang = "es-MX";
    recognition.interimResults = false;
    btnVoice.textContent = "🎙️ Escuchando...";
    recognition.onresult = function (event) {
      var transcript = event.results[0][0].transcript;
      searchInput.value = transcript;
      state.search = transcript;
      renderCatalog();
    };
    recognition.onerror = function () {
      alert("No se pudo capturar el audio. Verifica los permisos de micrófono o escribe tu búsqueda.");
    };
    recognition.onend = function () {
      btnVoice.textContent = "🎤 Voz";
    };
    recognition.start();
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      for (var i = 0; i < regs.length; i++) {
        regs[i].unregister();
      }
    }).catch(function () {});
  }

  renderCarousel();
  updateLanguageUI();
  renderCatalog();
  populateTruequeSelects();
})();
