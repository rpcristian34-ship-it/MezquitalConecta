(function () {
  "use strict";

  const { slides, i18n, products } = window.MEZQUITAL_DATA;

  const state = {
    lang: "es",
    mode: "retail",
    category: "todos",
    search: "",
    slide: 0
  };

  const $ = (id) => document.getElementById(id);

  function gradientBg(colors) {
    return `linear-gradient(135deg, ${colors[0]} 0%, ${colors[1]} 55%, ${colors[2]} 100%)`;
  }

  function formatMXN(n) {
    return "$" + Number(n).toFixed(2) + " MXN";
  }

  function renderCarousel() {
    const wrap = $("carousel-slides");
    const dots = $("carousel-dots");
    wrap.innerHTML = slides
      .map(
        (s, idx) => `
      <div class="slide ${idx === state.slide ? "active" : ""}" style="background:${gradientBg(s.colors)}">
        <div class="slide-inner">
          <span class="slide-kicker">${s.kicker}</span>
          <h2>${s.title}</h2>
          <p>${s.desc}</p>
        </div>
      </div>`
      )
      .join("");

    dots.innerHTML = slides
      .map(
        (_, idx) =>
          `<button type="button" class="dot ${idx === state.slide ? "active" : ""}" data-idx="${idx}" aria-label="Slide ${idx + 1}"></button>`
      )
      .join("");
  }

  function setSlide(idx) {
    state.slide = (idx + slides.length) % slides.length;
    renderCarousel();
  }

  function applyLang() {
    const t = i18n[state.lang] || i18n.es;
    $("t-tagline").textContent = t.tagline;
    $("t-catalog").textContent = t.catalog;
    $("t-trueque").textContent = t.trueque;
    $("t-trueque-sub").textContent = t.truequeSub;
    $("mode-retail").textContent = t.retail;
    $("mode-wholesale").textContent = t.wholesale;
  }

  function filteredProducts() {
    const q = state.search.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = state.category === "todos" || p.category === state.category;
      const textOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.producer.toLowerCase().includes(q) ||
        p.community.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }

  function renderCatalog() {
    const list = filteredProducts();
    $("catalog-count").textContent = `${list.length} ${list.length === 1 ? "registro" : "registros"}`;

    if (!list.length) {
      $("catalog-grid").innerHTML = `<div class="panel"><p>No hay resultados para ese filtro.</p></div>`;
      return;
    }

    $("catalog-grid").innerHTML = list
      .map((p) => {
        const price = state.mode === "wholesale" ? p.wholesale : p.retail;
        const note =
          state.mode === "wholesale"
            ? `Mayoreo (mín. ${p.minWholesale})`
            : `Menudeo · Mayoreo ${formatMXN(p.wholesale)}`;

        return `
        <article class="card">
          <div class="card-banner" style="background:${gradientBg(["#0f766e", "#15803d", "#064e3b"])}">
            <span class="card-emoji">${p.emoji}</span>
            <span class="card-cat">${p.categoryName}</span>
          </div>
          <div class="card-body">
            <div>
              <h3 class="card-title">${p.name}</h3>
              <p class="card-meta"><strong>${p.producer}</strong> · ${p.community}</p>
              <p class="card-desc">${p.desc}</p>
            </div>
            <div>
              <div class="price-box">
                <div class="price-val">${formatMXN(price)}</div>
                <div class="price-note">${p.unit} · ${note}</div>
              </div>
              <div class="card-actions">
                <button type="button" class="btn btn-primary" data-open="${p.id}">Ficha y QR</button>
                <a class="btn btn-outline" href="${p.mapsUrl}" target="_blank" rel="noopener noreferrer">Mapa</a>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function initTrueque() {
    const opts = products
      .map((p) => `<option value="${p.id}">${p.name} (${formatMXN(p.retail)} / ${p.unit})</option>`)
      .join("");
    $("trueque-offer").innerHTML = opts;
    $("trueque-want").innerHTML = opts;
    if (products.length > 1) $("trueque-want").selectedIndex = 1;
    calcTrueque();
  }

  function calcTrueque() {
    const offer = products.find((p) => p.id === $("trueque-offer").value);
    const want = products.find((p) => p.id === $("trueque-want").value);
    const qty = parseFloat($("trueque-qty").value);
    if (!offer || !want || isNaN(qty) || qty <= 0) {
      $("trueque-box").textContent = "Ingresa una cantidad mayor a 0.";
      return;
    }
    const subtotal = offer.retail * qty;
    const equiv = subtotal / want.retail;
    $("trueque-box").innerHTML =
      `${qty} × <strong>${offer.name}</strong> (${formatMXN(subtotal)}) ≈ ` +
      `<strong>${equiv.toFixed(2)} × ${want.name}</strong> (${want.unit}).`;
  }

  function openModal(id) {
    const p = products.find((item) => item.id === id);
    if (!p) return;

    $("modal-title").textContent = p.name;
    $("modal-body").innerHTML = `
      <p><strong>Productor:</strong> ${p.producer}</p>
      <p><strong>Comunidad:</strong> ${p.community}</p>
      <p><strong>Menudeo:</strong> ${formatMXN(p.retail)} (${p.unit})</p>
      <p><strong>Mayoreo:</strong> ${formatMXN(p.wholesale)} (mín. ${p.minWholesale})</p>
      <p><strong>Punto de encuentro:</strong> ${p.meetup}</p>
      <div class="qr-wrap">
        <div id="qr-canvas"></div>
        <span class="muted">Tarjeta QR de referencia comunitaria</span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a class="btn btn-primary" style="flex:1" href="${p.mapsUrl}" target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a>
        <button type="button" class="btn btn-ghost" onclick="window.print()">Imprimir</button>
      </div>
    `;

    $("card-modal").classList.remove("hidden");

    const qrTarget = $("qr-canvas");
    qrTarget.innerHTML = "";
    if (window.QRCode) {
      new window.QRCode(qrTarget, {
        text: `MezquitalConecta | ${p.name} | ${p.producer} | ${p.community} | ${formatMXN(p.retail)}`,
        width: 148,
        height: 148
      });
    }
  }

  $("prev-slide").addEventListener("click", () => setSlide(state.slide - 1));
  $("next-slide").addEventListener("click", () => setSlide(state.slide + 1));
  $("carousel-dots").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-idx]");
    if (btn) setSlide(Number(btn.dataset.idx));
  });
  setInterval(() => setSlide(state.slide + 1), 6500);

  $("lang-select").addEventListener("change", (e) => {
    state.lang = e.target.value;
    applyLang();
  });

  $("mode-retail").addEventListener("click", () => {
    state.mode = "retail";
    $("mode-retail").classList.add("active");
    $("mode-wholesale").classList.remove("active");
    renderCatalog();
  });

  $("mode-wholesale").addEventListener("click", () => {
    state.mode = "wholesale";
    $("mode-wholesale").classList.add("active");
    $("mode-retail").classList.remove("active");
    renderCatalog();
  });

  $("search-input").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  $("category-bar").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-cat]");
    if (!chip) return;
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    state.category = chip.dataset.cat;
    renderCatalog();
  });

  $("catalog-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open]");
    if (btn) openModal(btn.dataset.open);
  });

  $("close-modal").addEventListener("click", () => $("card-modal").classList.add("hidden"));
  $("card-modal").addEventListener("click", (e) => {
    if (e.target === $("card-modal")) $("card-modal").classList.add("hidden");
  });

  $("trueque-offer").addEventListener("change", calcTrueque);
  $("trueque-want").addEventListener("change", calcTrueque);
  $("trueque-qty").addEventListener("input", calcTrueque);

  $("voice-btn").addEventListener("click", () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Tu navegador no admite reconocimiento de voz; escribe en el buscador.");
      return;
    }
    const rec = new SR();
    rec.lang = "es-MX";
    rec.onresult = (ev) => {
      const txt = ev.results[0][0].transcript;
      $("search-input").value = txt;
      state.search = txt;
      renderCatalog();
    };
    rec.start();
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  renderCarousel();
  applyLang();
  renderCatalog();
  initTrueque();
})();
