const STORAGE_KEYS = {
  session: "mezquital_v8_session",
  listings: "mezquital_v8_listings",
  negotiations: "mezquital_v8_negotiations",
  lang: "mezquital_v8_lang"
};

// Sin datos de prueba ni usuarios precargados
const INITIAL_STATE = {
  session: null,
  listings: [],
  negotiations: []
};

const TRANSLATIONS = {
  es: {
    title: "MEZQUITALCONECTA",
    subtitle: "Catálogo Agrícola, Artesanal y Trueque 2.0 • SIGPE 27-AS4698",
    loginBtn: "Iniciar sesión",
    logoutBtn: "Cerrar sesión",
    guestBanner: "Estás navegando sin sesión iniciada. Inicia sesión o crea tu perfil para publicar ofertas y registrar trueques."
  },
  hnu: {
    title: "MEZQUITALCONECTA",
    subtitle: "Hñähñu • Catálogo Agrícola, Artesanal y Trueque 2.0",
    loginBtn: "Hyoni sesión",
    logoutBtn: "Cerrar sesión (Hyoni)",
    guestBanner: "Hinda sesión activa. Hyoni ri perfil pa gi pehni ofertas."
  },
  nan: {
    title: "MEZQUITALCONECTA",
    subtitle: "Nañu • Catálogo Agrícola, Artesanal y Trueque 2.0",
    loginBtn: "Iniciar sesión",
    logoutBtn: "Cerrar sesión",
    guestBanner: "Sin sesión activa en este dispositivo."
  },
  nah: {
    title: "MEZQUITALCONECTA",
    subtitle: "Náhuatl • Catálogo Agrícola, Artesanal y Trueque 2.0",
    loginBtn: "Calaki sesión",
    logoutBtn: "Cerrar sesión",
    guestBanner: "Amo onka sesión tlen tzintli. Xicalaki para titlapohuas."
  }
};

let state = {
  session: loadJson(STORAGE_KEYS.session, INITIAL_STATE.session),
  listings: loadJson(STORAGE_KEYS.listings, INITIAL_STATE.listings),
  negotiations: loadJson(STORAGE_KEYS.negotiations, INITIAL_STATE.negotiations),
  lang: localStorage.getItem(STORAGE_KEYS.lang) || "es",
  mode: "todos",
  search: ""
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  if (state.session) {
    localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(state.session));
  } else {
    localStorage.removeItem(STORAGE_KEYS.session);
  }
  localStorage.setItem(STORAGE_KEYS.listings, JSON.stringify(state.listings));
  localStorage.setItem(STORAGE_KEYS.negotiations, JSON.stringify(state.negotiations));
  localStorage.setItem(STORAGE_KEYS.lang, state.lang);
}

function cerrarSesion() {
  state.session = null;
  localStorage.removeItem(STORAGE_KEYS.session);
  sessionStorage.clear();

  document.getElementById("input-perfil-nombre").value = "";
  document.getElementById("input-perfil-correo").value = "";
  document.getElementById("input-perfil-ubicacion").value = "";

  renderUI();
}

function renderSessionUI() {
  const t = TRANSLATIONS[state.lang] || TRANSLATIONS.es;
  const btnPerfil = document.getElementById("btn-perfil");
  const activeBox = document.getElementById("active-session-box");
  const banner = document.getElementById("session-banner");

  if (state.session && state.session.nombre) {
    btnPerfil.textContent = state.session.nombre;
    activeBox.classList.remove("hidden");
    document.getElementById("perfil-nombre-display").textContent = state.session.nombre;
    document.getElementById("perfil-correo-display").textContent = state.session.correo || "";
    document.getElementById("perfil-ubicacion-display").textContent = state.session.ubicacion || "";
    banner.classList.add("hidden");

    document.getElementById("input-perfil-nombre").value = state.session.nombre;
    document.getElementById("input-perfil-correo").value = state.session.correo || "";
    document.getElementById("input-perfil-ubicacion").value = state.session.ubicacion || "";
  } else {
    btnPerfil.textContent = t.loginBtn;
    activeBox.classList.add("hidden");
    banner.classList.remove("hidden");
    banner.querySelector("span").textContent = t.guestBanner;
  }

  const histEl = document.getElementById("historial-negociaciones");
  if (!state.negotiations.length) {
    histEl.innerHTML = '<p class="text-stone-400 italic">Sin negociaciones registradas todavía.</p>';
  } else {
    histEl.innerHTML = state.negotiations
      .map((item) => `<div class="p-2.5 rounded-lg bg-stone-50 border border-stone-200">${escapeHtml(item.resumen)}</div>`)
      .join("");
  }
}

function renderListings() {
  const grid = document.getElementById("listings-grid");
  const empty = document.getElementById("empty-state");
  const q = state.search.trim().toLowerCase();

  const filtered = state.listings.filter((item) => {
    const matchesMode = state.mode === "todos" || item.modalidad === state.mode;
    const matchesQuery =
      !q ||
      item.titulo.toLowerCase().includes(q) ||
      (item.trueque || "").toLowerCase().includes(q) ||
      (item.autor || "").toLowerCase().includes(q);
    return matchesMode && matchesQuery;
  });

  if (!filtered.length) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");
  grid.innerHTML = filtered
    .map(
      (item, idx) => `
      <article class="bg-white rounded-2xl border border-stone-200 shadow-sm p-5 flex flex-col justify-between gap-4">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
              ${escapeHtml(item.modalidad)}
            </span>
            <span class="font-bold text-emerald-800 text-base">$${Number(item.precio).toFixed(2)} / ${escapeHtml(item.unidad)}</span>
          </div>
          <h3 class="font-bold text-lg text-stone-900">${escapeHtml(item.titulo)}</h3>
          ${item.trueque ? `<p class="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 mt-2">Trueque: ${escapeHtml(item.trueque)}</p>` : ""}
          <p class="text-xs text-stone-500 mt-3">Publicado por: ${escapeHtml(item.autor || "Productor local")}</p>
        </div>
        <div class="flex items-center justify-between gap-2 pt-3 border-t border-stone-100">
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.ubicacion || "Progreso de Obregon Hidalgo")}"
             target="_blank" rel="noopener"
             class="text-xs font-semibold text-emerald-700 hover:underline">
            📍 Punto en Maps
          </a>
          <button type="button" data-qr-index="${idx}"
                  class="btn-ver-qr text-xs font-semibold bg-stone-100 hover:bg-stone-200 text-stone-800 px-3 py-1.5 rounded-lg">
            QR Tarjeta
          </button>
        </div>
      </article>`
    )
    .join("");

  document.querySelectorAll(".btn-ver-qr").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = filtered[Number(btn.dataset.qrIndex)];
      openQrModal(target);
    });
  });
}

function renderUI() {
  const t = TRANSLATIONS[state.lang] || TRANSLATIONS.es;
  document.getElementById("app-title").textContent = t.title;
  document.getElementById("app-subtitle").textContent = t.subtitle;
  document.getElementById("lang-select").value = state.lang;
  renderSessionUI();
  renderListings();
}

function openModal(id) {
  const el = document.getElementById(id);
  el.classList.remove("hidden");
  el.classList.add("flex");
}

function closeModal(id) {
  const el = document.getElementById(id);
  el.classList.add("hidden");
  el.classList.remove("flex");
}

function openQrModal(item) {
  const container = document.getElementById("qr-container");
  container.innerHTML = "";
  const payload = JSON.stringify({
    app: "MezquitalConecta",
    sigpe: "27-AS4698",
    producto: item.titulo,
    precio: item.precio,
    unidad: item.unidad
  });
  if (window.QRCode) {
    new QRCode(container, { text: payload, width: 160, height: 160 });
  }
  document.getElementById("qr-caption").textContent = `${item.titulo} • $${item.precio} / ${item.unidad}`;
  openModal("modal-qr");
}

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

document.addEventListener("DOMContentLoaded", () => {
  renderUI();

  // Botones de perfil y cerrar sesión
  document.getElementById("btn-perfil").addEventListener("click", () => openModal("modal-perfil"));
  document.getElementById("btn-banner-login").addEventListener("click", () => openModal("modal-perfil"));
  document.getElementById("close-modal-perfil").addEventListener("click", () => closeModal("modal-perfil"));
  document.getElementById("btn-cerrar-sesion").addEventListener("click", cerrarSesion);

  document.getElementById("form-perfil").addEventListener("submit", (e) => {
    e.preventDefault();
    state.session = {
      nombre: document.getElementById("input-perfil-nombre").value.trim(),
      correo: document.getElementById("input-perfil-correo").value.trim(),
      ubicacion: document.getElementById("input-perfil-ubicacion").value.trim()
    };
    saveState();
    renderUI();
    closeModal("modal-perfil");
  });

  // Publicaciones
  document.getElementById("btn-publicar").addEventListener("click", () => openModal("modal-publicar"));
  document.getElementById("close-modal-publicar").addEventListener("click", () => closeModal("modal-publicar"));
  document.getElementById("form-publicar").addEventListener("submit", (e) => {
    e.preventDefault();
    const nueva = {
      titulo: document.getElementById("pub-titulo").value.trim(),
      precio: Number(document.getElementById("pub-precio").value),
      unidad: document.getElementById("pub-unidad").value.trim(),
      modalidad: document.getElementById("pub-modalidad").value,
      trueque: document.getElementById("pub-trueque").value.trim(),
      autor: state.session?.nombre || "Productor local",
      ubicacion: state.session?.ubicacion || "Valle del Mezquital, Hidalgo"
    };
    state.listings.unshift(nueva);
    saveState();
    renderListings();
    e.target.reset();
    closeModal("modal-publicar");
  });

  // Filtros y búsqueda
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach((b) => {
        b.className = b.dataset.mode === state.mode
          ? "mode-btn bg-emerald-600 text-white px-2.5 py-1 rounded-md font-semibold"
          : "mode-btn bg-emerald-900 hover:bg-emerald-800 text-emerald-100 px-2.5 py-1 rounded-md";
      });
      renderListings();
    });
  });

  document.getElementById("search-input").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderListings();
  });

  document.getElementById("lang-select").addEventListener("change", (e) => {
    state.lang = e.target.value;
    saveState();
    renderUI();
  });

  // Voz (Web Speech API)
  document.getElementById("btn-voice-search").addEventListener("click", () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const rec = new SpeechRecognition();
    rec.lang = "es-MX";
    rec.onresult = (ev) => {
      const text = ev.results[0][0].transcript;
      const input = document.getElementById("search-input");
      input.value = text;
      state.search = text;
      renderListings();
    };
    rec.start();
  });

  document.getElementById("btn-tts").addEventListener("click", () => {
    if (!("speechSynthesis" in window)) return;
    const summary = state.listings.length
      ? state.listings.map((i) => `${i.titulo}, ${i.precio} pesos por ${i.unidad}`).join(". ")
      : "No hay publicaciones registradas todavía.";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(summary));
  });

  // Calculadora Trueque 2.0
  document.getElementById("btn-calc-trueque").addEventListener("click", () => openModal("modal-trueque"));
  document.getElementById("close-modal-trueque").addEventListener("click", () => closeModal("modal-trueque"));
  document.getElementById("btn-calcular-eq").addEventListener("click", () => {
    const valA = Number(document.getElementById("calc-valor-a").value) || 0;
    const priceB = Number(document.getElementById("calc-precio-b").value) || 1;
    const eq = (valA / priceB).toFixed(2);
    document.getElementById("resultado-trueque").textContent = `Equivalencia: ${eq} unidades del artículo B`;
  });

  // QR
  document.getElementById("close-modal-qr").addEventListener("click", () => closeModal("modal-qr"));
});
