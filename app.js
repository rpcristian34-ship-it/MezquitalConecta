const STORAGE_KEYS = {
  session: "mezquital_v9_session",
  listings: "mezquital_v9_listings",
  chats: "mezquital_v9_chats",
  moderation: "mezquital_v9_moderation",
  lang: "mezquital_v9_lang"
};

const INITIAL_STATE = {
  session: null,
  listings: [],
  chats: {
    general: [],
    trueque: [],
    encuentros: []
  },
  moderation: {
    strikes: 0,
    banUntil: 0,
    permanentBan: false
  }
};

const BAD_WORDS = [
  "pendejo", "pendeja", "idiota", "imbecil", "imbécil", "estupido", "estúpido",
  "puto", "puta", "chingar", "chingada", "chingón", "chingon", "verga", "cabron", "cabrón",
  "mierda", "culero", "culera", "pinche", "maldito", "maldita", "perra", "zorra", "mamón", "mamon"
];

const TRANSLATIONS = {
  es: {
    title: "Mezquital Conecta",
    subtitle: "Del campo a tu comunidad • Valle del Mezquital, Hidalgo",
    searchPlaceholder: "Buscar cosecha, artesanía o trueque...",
    chats: "Chats",
    publicar: "+ Publicar",
    loginBtn: "Iniciar sesión",
    modalidad: "Modalidad:",
    todos: "Todos",
    menudeo: "Menudeo",
    mayoreo: "Mayoreo",
    trueque: "Trueque",
    calc: "Calculadora de Trueque",
    tts: "Leer catálogo",
    bannerTitle: "Inicia sesión y acepta las normas comunitarias para participar",
    bannerDesc: "Para publicar productos, enviar mensajes en chat o registrar trueques, primero debes iniciar sesión con tus datos y ubicación.",
    bannerBtn: "Iniciar sesión ahora",
    catalogTitle: "Catálogo Comunitario",
    emptyTitle: "Aún no hay publicaciones en el catálogo",
    emptySub: "Inicia sesión y usa '+ Publicar' para compartir cosechas, artesanías o propuestas de trueque.",
    chatTitle: "Chats de Negociación y Comunidad",
    chatSub: "Respeto obligatorio: lenguaje ofensivo conlleva 3 días de suspensión y baneo permanente si reincide."
  },
  hnu: {
    title: "Mezquital Conecta",
    subtitle: "Hñähñu • Ja ya hai asta ri hnini • Valle del Mezquital",
    searchPlaceholder: "Hyoni yä t'o̲t'e, thuhu o trueque...",
    chats: "Chats",
    publicar: "+ Pehni",
    loginBtn: "Hyoni sesión",
    modalidad: "Modo:",
    todos: "Gat'ho",
    menudeo: "Menudeo",
    mayoreo: "Mayoreo",
    trueque: "Trueque",
    calc: "Calculadora Trueque",
    tts: "Hñeti catálogo",
    bannerTitle: "Hyoni ri sesión ne thoki yä regla pa gi participá",
    bannerDesc: "Pa gi pehni productos, gi menza o gi trueque, mʉdi bi hyoni sesión.",
    bannerBtn: "Hyoni sesión nu'bya",
    catalogTitle: "Catálogo ri hnini",
    emptyTitle: "Hinda t'o̲t'e pehni nu'bya",
    emptySub: "Hyoni sesión ne usa '+ Pehni' pa gi comparte ri cosecha o trueque.",
    chatTitle: "Chats ri hnini ne negociación",
    chatSub: "Nza̲tho respeto: xä nts'o ñäni dä mʉdi 3 pa o permanentemente."
  },
  nan: {
    title: "Mezquital Conecta",
    subtitle: "Nañu • De campo a comunidad • Valle del Mezquital",
    searchPlaceholder: "Buscar producto, artesanía o trueque...",
    chats: "Chats",
    publicar: "+ Publicar",
    loginBtn: "Iniciar sesión",
    modalidad: "Modalidad:",
    todos: "Todos",
    menudeo: "Menudeo",
    mayoreo: "Mayoreo",
    trueque: "Trueque",
    calc: "Calculadora Trueque",
    tts: "Leer catálogo",
    bannerTitle: "Inicia sesión para publicar o chatear en la comunidad",
    bannerDesc: "Primero inicia sesión, acepta las reglas y ubica tu punto en Google Maps.",
    bannerBtn: "Iniciar sesión ahora",
    catalogTitle: "Catálogo Comunitario",
    emptyTitle: "Aún no hay publicaciones en el catálogo",
    emptySub: "Inicia sesión y usa '+ Publicar' para agregar una oferta.",
    chatTitle: "Chats de Negociación y Comunidad",
    chatSub: "Lenguaje ofensivo: 3 días de suspensión y baneo permanente si reincide."
  },
  nah: {
    title: "Mezquital Conecta",
    subtitle: "Náhuatl • Tlalli huan altepetl • Valle del Mezquital",
    searchPlaceholder: "Xitemo tlamantli, artesanía o trueque...",
    chats: "Chats",
    publicar: "+ Tlali",
    loginBtn: "Calaki sesión",
    modalidad: "Tlamanalli:",
    todos: "Nochi",
    menudeo: "Menudeo",
    mayoreo: "Mayoreo",
    trueque: "Trueque",
    calc: "Calculadora Trueque",
    tts: "Xipohua catálogo",
    bannerTitle: "Xicalaki sesión huan xicuelita tlanahuatilli para titlapohuas",
    bannerDesc: "Para titlalis tlamantli o titlahuahuas ipan chat, achto xicalaki sesión.",
    bannerBtn: "Calaki sesión axan",
    catalogTitle: "Catálogo Comunitario",
    emptyTitle: "Ayamo onka tlamantli ipan catálogo",
    emptySub: "Xicalaki sesión huan xiquinotsa '+ Tlali' para titlalis.",
    chatTitle: "Chats de Negociación y Comunidad",
    chatSub: "Amo xitlahuaca tlen ahmo cualli: 3 tonalli o nochipa."
  }
};

let state = {
  session: loadJson(STORAGE_KEYS.session, INITIAL_STATE.session),
  listings: loadJson(STORAGE_KEYS.listings, INITIAL_STATE.listings),
  chats: loadJson(STORAGE_KEYS.chats, INITIAL_STATE.chats),
  moderation: loadJson(STORAGE_KEYS.moderation, INITIAL_STATE.moderation),
  lang: localStorage.getItem(STORAGE_KEYS.lang) || "es",
  mode: "todos",
  search: "",
  activeRoom: "general",
  slideIndex: 0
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
  localStorage.setItem(STORAGE_KEYS.chats, JSON.stringify(state.chats));
  localStorage.setItem(STORAGE_KEYS.moderation, JSON.stringify(state.moderation));
  localStorage.setItem(STORAGE_KEYS.lang, state.lang);
}

function requireSession(actionLabel = "realizar esta acción") {
  if (!state.session || !state.session.nombre) {
    openModal("modal-perfil");
    const err = document.getElementById("login-error-msg");
    err.textContent = `Debes iniciar sesión y aceptar las normas antes de ${actionLabel}.`;
    err.classList.remove("hidden");
    return false;
  }
  return true;
}

function cerrarSesion() {
  state.session = null;
  localStorage.removeItem(STORAGE_KEYS.session);
  sessionStorage.clear();

  ["input-perfil-nombre", "input-perfil-correo", "input-perfil-origen", "input-perfil-calle", "input-perfil-cp"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  ["check-cookies", "check-lenguaje", "check-terminos"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.checked = false;
  });

  renderUI();
  closeModal("modal-perfil");
}

function detectarUbicacionGoogleMaps() {
  const statusEl = document.getElementById("maps-status-msg");
  const calleInput = document.getElementById("input-perfil-calle");
  const cpInput = document.getElementById("input-perfil-cp");
  const origenInput = document.getElementById("input-perfil-origen");

  const fallbackUbicacion = () => {
    const origen = origenInput.value.trim() || "Progreso de Obregón, Hidalgo";
    if (!calleInput.value.trim()) {
      calleInput.value = `Zona Centro, ${origen}`;
    }
    if (!cpInput.value.trim()) {
      cpInput.value = "42730";
    }
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${calleInput.value} ${cpInput.value} ${origen}`)}`;
    statusEl.innerHTML = `Ubicación preparada para <strong>${escapeHtml(calleInput.value)}</strong> (CP ${escapeHtml(cpInput.value)}). <a href="${mapsUrl}" target="_blank" rel="noopener" class="underline font-bold text-emerald-800">Abrir en Google Maps</a>`;
    window.open(mapsUrl, "_blank", "noopener");
  };

  if (!("geolocation" in navigator)) {
    fallbackUbicacion();
    return;
  }

  statusEl.textContent = "Solicitando ubicación a tu dispositivo y Google Maps...";
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      const latStr = latitude.toFixed(6);
      const lngStr = longitude.toFixed(6);
      const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${latStr},${lngStr}`;

      let direccionTexto = `Coordenadas Google Maps (${latStr}, ${lngStr})`;
      let codigoPostal = cpInput.value.trim() || "42730";

      try {
        const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latStr}&lon=${lngStr}`);
        if (resp.ok) {
          const data = await resp.json();
          const addr = data.address || {};
          const road = addr.road || addr.suburb || addr.village || addr.town || addr.city || "";
          const muni = addr.county || addr.state || "Hidalgo";
          if (road) {
            direccionTexto = `${road}, ${muni}`;
          }
          if (addr.postcode) {
            codigoPostal = String(addr.postcode).slice(0, 8);
          }
          if (!origenInput.value.trim() && (addr.town || addr.village || addr.city)) {
            origenInput.value = `${addr.town || addr.village || addr.city}, ${addr.state || "Hidalgo"}`;
          }
        }
      } catch {
        // Conserva coordenadas exactas si no responde el geocodificador
      }

      calleInput.value = direccionTexto;
      cpInput.value = codigoPostal;
      statusEl.innerHTML = `Detectado en Google Maps: <strong>${escapeHtml(direccionTexto)}</strong> • CP <strong>${escapeHtml(codigoPostal)}</strong>. <a href="${mapsUrl}" target="_blank" rel="noopener" class="underline font-bold text-emerald-800">Ver en Google Maps</a>`;
      window.open(mapsUrl, "_blank", "noopener");
    },
    () => {
      fallbackUbicacion();
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
}

function contieneLenguajeInapropiado(texto) {
  const limpio = String(texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
  return BAD_WORDS.some((palabra) => {
    const pNorm = palabra.normalize("NFD").replace(/[̀-ͯ]/g, "");
    const regex = new RegExp(`\b${pNorm}\b`, "i");
    return regex.test(limpio);
  });
}

function evaluarModeracion() {
  const mod = state.moderation;
  const now = Date.now();
  if (mod.permanentBan) {
    return { blocked: true, reason: "Cuenta sancionada de forma permanente por reincidir en lenguaje inapropiado." };
  }
  if (mod.banUntil && now < mod.banUntil) {
    const diasRestantes = Math.ceil((mod.banUntil - now) / (1000 * 60 * 60 * 24));
    return { blocked: true, reason: `Chat suspendido por 3 días por lenguaje inapropiado (restan ~${diasRestantes} día(s)).` };
  }
  return { blocked: false, reason: "" };
}

function renderSessionUI() {
  const t = TRANSLATIONS[state.lang] || TRANSLATIONS.es;
  const lblSesionBtn = document.getElementById("lbl-sesion-btn");
  const activeBox = document.getElementById("active-session-box");
  const formPerfil = document.getElementById("form-perfil");
  const banner = document.getElementById("session-banner");

  if (state.session && state.session.nombre) {
    lblSesionBtn.textContent = state.session.nombre.split(" ")[0];
    activeBox.classList.remove("hidden");
    formPerfil.classList.add("hidden");
    banner.classList.add("hidden");

    document.getElementById("perfil-nombre-display").textContent = state.session.nombre;
    document.getElementById("perfil-correo-display").textContent = state.session.correo || "";
    document.getElementById("perfil-ubicacion-display").textContent =
      `${state.session.origen || ""} • ${state.session.calle || ""}`;
    document.getElementById("perfil-cp-display").textContent = `Código Postal: ${state.session.cp || "No especificado"}`;

    const q = encodeURIComponent(`${state.session.calle || ""} ${state.session.cp || ""} ${state.session.origen || ""}`);
    document.getElementById("perfil-maps-link").href = `https://www.google.com/maps/search/?api=1&query=${q}`;
  } else {
    lblSesionBtn.textContent = t.loginBtn;
    activeBox.classList.add("hidden");
    formPerfil.classList.remove("hidden");
    banner.classList.remove("hidden");
    document.getElementById("banner-title").textContent = t.bannerTitle;
    document.getElementById("banner-desc").textContent = t.bannerDesc;
    document.getElementById("lbl-banner-btn").textContent = t.bannerBtn;
  }
}

function renderListings() {
  const grid = document.getElementById("listings-grid");
  const empty = document.getElementById("empty-state");
  const counter = document.getElementById("catalog-counter");
  const q = state.search.trim().toLowerCase();

  const filtered = state.listings.filter((item) => {
    const matchesMode =
      state.mode === "todos" ||
      item.modalidad === state.mode ||
      (state.mode === "trueque" && item.aceptaTrueque) ||
      (state.mode === "mayoreo" && item.modalidad.includes("mayoreo")) ||
      (state.mode === "menudeo" && item.modalidad.includes("menudeo"));

    const matchesQuery =
      !q ||
      item.titulo.toLowerCase().includes(q) ||
      (item.ubicacion || "").toLowerCase().includes(q) ||
      (item.cantidad || "").toLowerCase().includes(q) ||
      (item.truequeDetalle || "").toLowerCase().includes(q);
    return matchesMode && matchesQuery;
  });

  counter.textContent = `${filtered.length} ${filtered.length === 1 ? "publicación" : "publicaciones"}`;

  if (!filtered.length) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");
  grid.innerHTML = filtered
    .map(
      (item, idx) => `
      <article class="bg-white rounded-3xl border border-emerald-900/15 shadow-sm hover:shadow-md transition p-5 flex flex-col justify-between gap-4">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-950">
              ${escapeHtml(item.modalidad)}
            </span>
            <span class="font-extrabold text-emerald-800 text-base">$${Number(item.precio).toFixed(2)} MXN</span>
          </div>

          <h3 class="font-extrabold text-lg text-stone-900">${escapeHtml(item.titulo)}</h3>
          <p class="text-xs font-semibold text-stone-700 mt-1">Disponible: ${escapeHtml(item.cantidad)}</p>
          <p class="text-xs text-stone-600 mt-1">Ubicación: ${escapeHtml(item.ubicacion)}</p>

          ${
            item.aceptaTrueque
              ? `<p class="text-xs text-amber-950 bg-amber-100 border border-amber-300 rounded-xl px-3 py-2 mt-2.5 font-medium">
                   Trueque disponible${item.truequeDetalle ? `: ${escapeHtml(item.truequeDetalle)}` : ""}
                 </p>`
              : ""
          }

          <p class="text-[11px] text-stone-500 mt-3">Productor: ${escapeHtml(item.autor)}</p>
        </div>

        <div class="flex items-center justify-between gap-2 pt-3 border-t border-stone-100">
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.ubicacion)}"
             target="_blank" rel="noopener"
             class="text-xs font-bold text-emerald-800 hover:underline">
            📍 Google Maps
          </a>
          <button type="button" data-qr-index="${idx}"
                  class="btn-ver-qr text-xs font-bold bg-stone-100 hover:bg-stone-200 text-stone-800 px-3 py-1.5 rounded-xl">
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

function renderChats() {
  const container = document.getElementById("chat-messages");
  const notice = document.getElementById("chat-restriction-notice");
  const msgs = state.chats[state.activeRoom] || [];
  let totalMsgs = 0;
  Object.values(state.chats).forEach((arr) => {
    totalMsgs += arr.length;
  });
  document.getElementById("chat-count").textContent = String(totalMsgs);

  const modStatus = evaluarModeracion();
  if (modStatus.blocked) {
    notice.textContent = modStatus.reason;
    notice.classList.remove("hidden");
  } else {
    notice.classList.add("hidden");
  }

  if (!msgs.length) {
    container.innerHTML = `
      <div class="rounded-xl bg-emerald-50 border border-emerald-200/80 p-3.5 text-xs text-stone-700">
        <p class="font-bold text-emerald-950">Canal listo para iniciar conversación</p>
        <p class="mt-0.5">Inicia sesión y escribe un mensaje para coordinar compras, kilos, mayoreo, menudeo o trueques.</p>
      </div>`;
    return;
  }

  container.innerHTML = msgs
    .map(
      (m) => `
      <div class="rounded-2xl bg-stone-50 border border-stone-200 p-3 text-xs">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold text-emerald-950">${escapeHtml(m.autor)}</span>
          <span class="text-[10px] text-stone-400">${escapeHtml(m.hora)}</span>
        </div>
        <p class="text-stone-800 mt-1">${escapeHtml(m.texto)}</p>
      </div>`
    )
    .join("");
  container.scrollTop = container.scrollHeight;
}

function renderUI() {
  const t = TRANSLATIONS[state.lang] || TRANSLATIONS.es;
  document.getElementById("app-title").textContent = t.title;
  document.getElementById("app-subtitle").textContent = t.subtitle;
  document.getElementById("search-input").placeholder = t.searchPlaceholder;
  document.getElementById("lbl-chats").textContent = t.chats;
  document.getElementById("lbl-publicar").textContent = t.publicar;
  document.getElementById("lbl-modalidad").textContent = t.modalidad;
  document.querySelectorAll(".mode-label-todos").forEach((el) => (el.textContent = t.todos));
  document.querySelectorAll(".mode-label-menudeo").forEach((el) => (el.textContent = t.menudeo));
  document.querySelectorAll(".mode-label-mayoreo").forEach((el) => (el.textContent = t.mayoreo));
  document.querySelectorAll(".mode-label-trueque").forEach((el) => (el.textContent = t.trueque));
  document.getElementById("lbl-calc").textContent = t.calc;
  document.getElementById("lbl-tts").textContent = t.tts;
  document.getElementById("section-catalog-title").textContent = t.catalogTitle;
  document.getElementById("empty-title").textContent = t.emptyTitle;
  document.getElementById("empty-sub").textContent = t.emptySub;
  document.getElementById("chat-section-title").textContent = t.chatTitle;
  document.getElementById("chat-section-sub").textContent = t.chatSub;
  document.getElementById("lang-select").value = state.lang;

  renderSessionUI();
  renderListings();
  renderChats();
}

function setSlide(idx) {
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".carousel-dot");
  if (!slides.length) return;
  state.slideIndex = (idx + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    const active = i === state.slideIndex;
    slide.classList.toggle("opacity-100", active);
    slide.classList.toggle("opacity-0", !active);
    slide.classList.toggle("pointer-events-none", !active);
  });
  dots.forEach((dot, i) => {
    dot.className = i === state.slideIndex
      ? "carousel-dot w-3 h-3 rounded-full bg-amber-400"
      : "carousel-dot w-3 h-3 rounded-full bg-white/50";
  });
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
    app: "Mezquital Conecta",
    sigpe: "27-AS4698",
    producto: item.titulo,
    precio: item.precio,
    ubicacion: item.ubicacion
  });
  if (window.QRCode) {
    new QRCode(container, { text: payload, width: 164, height: 164 });
  }
  document.getElementById("qr-caption").textContent = `${item.titulo} • $${item.precio} MXN • ${item.ubicacion}`;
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
  setSlide(0);

  setInterval(() => {
    setSlide(state.slideIndex + 1);
  }, 5500);

  document.getElementById("prev-slide").addEventListener("click", () => setSlide(state.slideIndex - 1));
  document.getElementById("next-slide").addEventListener("click", () => setSlide(state.slideIndex + 1));
  document.querySelectorAll(".carousel-dot").forEach((dot) => {
    dot.addEventListener("click", () => setSlide(Number(dot.dataset.slide)));
  });

  document.getElementById("btn-perfil").addEventListener("click", () => {
    document.getElementById("login-error-msg").classList.add("hidden");
    openModal("modal-perfil");
  });
  document.getElementById("btn-banner-login").addEventListener("click", () => {
    document.getElementById("login-error-msg").classList.add("hidden");
    openModal("modal-perfil");
  });
  document.getElementById("close-modal-perfil").addEventListener("click", () => closeModal("modal-perfil"));
  document.getElementById("btn-cerrar-sesion").addEventListener("click", cerrarSesion);
  document.getElementById("btn-ubicar-maps").addEventListener("click", detectarUbicacionGoogleMaps);

  document.getElementById("form-perfil").addEventListener("submit", (e) => {
    e.preventDefault();
    const cookiesOk = document.getElementById("check-cookies").checked;
    const lenguajeOk = document.getElementById("check-lenguaje").checked;
    const terminosOk = document.getElementById("check-terminos").checked;
    const errEl = document.getElementById("login-error-msg");

    if (!cookiesOk || !lenguajeOk || !terminosOk) {
      errEl.textContent = "Debes marcar las tres casillas obligatorias (cookies, prohibición de lenguaje inapropiado y condiciones) para iniciar sesión.";
      errEl.classList.remove("hidden");
      return;
    }

    errEl.classList.add("hidden");
    state.session = {
      nombre: document.getElementById("input-perfil-nombre").value.trim(),
      correo: document.getElementById("input-perfil-correo").value.trim(),
      origen: document.getElementById("input-perfil-origen").value.trim(),
      calle: document.getElementById("input-perfil-calle").value.trim(),
      cp: document.getElementById("input-perfil-cp").value.trim()
    };

    const pubUb = document.getElementById("pub-ubicacion");
    if (pubUb && !pubUb.value.trim()) {
      pubUb.value = `${state.session.calle}, ${state.session.origen} (CP ${state.session.cp})`;
    }

    saveState();
    renderUI();
    closeModal("modal-perfil");
  });

  document.getElementById("btn-publicar").addEventListener("click", () => {
    if (!requireSession("publicar un producto o trueque")) return;
    const pubUb = document.getElementById("pub-ubicacion");
    if (state.session && !pubUb.value.trim()) {
      pubUb.value = `${state.session.calle}, ${state.session.origen} (CP ${state.session.cp})`;
    }
    openModal("modal-publicar");
  });
  document.getElementById("close-modal-publicar").addEventListener("click", () => closeModal("modal-publicar"));

  document.getElementById("form-publicar").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!requireSession("publicar")) return;

    const nueva = {
      titulo: document.getElementById("pub-titulo").value.trim(),
      ubicacion: document.getElementById("pub-ubicacion").value.trim(),
      cantidad: document.getElementById("pub-cantidad").value.trim(),
      precio: Number(document.getElementById("pub-precio").value),
      modalidad: document.getElementById("pub-modalidad").value,
      aceptaTrueque: document.getElementById("pub-acepta-trueque").checked,
      truequeDetalle: document.getElementById("pub-trueque-detalle").value.trim(),
      autor: state.session.nombre
    };
    state.listings.unshift(nueva);
    saveState();
    renderListings();
    e.target.reset();
    closeModal("modal-publicar");
  });

  document.getElementById("btn-chats").addEventListener("click", () => {
    if (!requireSession("entrar a los chats comunitarios")) return;
    document.getElementById("chat-section").scrollIntoView({ behavior: "smooth" });
  });

  document.querySelectorAll(".chat-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!requireSession("ver los chats de la comunidad")) return;
      state.activeRoom = btn.dataset.room;
      document.querySelectorAll(".chat-room-btn").forEach((b) => {
        b.className = b.dataset.room === state.activeRoom
          ? "chat-room-btn w-full text-left px-3 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-bold"
          : "chat-room-btn w-full text-left px-3 py-2.5 rounded-xl hover:bg-emerald-100 text-emerald-950 text-xs font-semibold";
      });
      renderChats();
    });
  });

  document.getElementById("form-chat").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!requireSession("enviar mensajes en el chat")) return;

    const modStatus = evaluarModeracion();
    if (modStatus.blocked) {
      renderChats();
      return;
    }

    const input = document.getElementById("chat-input");
    const texto = input.value.trim();
    if (!texto) return;

    if (contieneLenguajeInapropiado(texto)) {
      state.moderation.strikes += 1;
      if (state.moderation.strikes >= 2) {
        state.moderation.permanentBan = true;
      } else {
        state.moderation.banUntil = Date.now() + 3 * 24 * 60 * 60 * 1000;
      }
      input.value = "";
      saveState();
      renderChats();
      return;
    }

    const ahora = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    state.chats[state.activeRoom].push({
      autor: `${state.session.nombre} (${state.session.origen})`,
      texto,
      hora: ahora
    });
    input.value = "";
    saveState();
    renderChats();
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach((b) => {
        b.className = b.dataset.mode === state.mode
          ? "mode-btn bg-amber-500 text-stone-950 px-3 py-1 rounded-lg font-bold"
          : "mode-btn bg-emerald-800 hover:bg-emerald-700 text-emerald-50 px-3 py-1 rounded-lg font-medium";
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
      ? state.listings.map((i) => `${i.titulo}, ${i.precio} pesos, ${i.cantidad}`).join(". ")
      : "No hay publicaciones registradas todavía en Mezquital Conecta.";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(summary));
  });

  document.getElementById("btn-calc-trueque").addEventListener("click", () => openModal("modal-trueque"));
  document.getElementById("close-modal-trueque").addEventListener("click", () => closeModal("modal-trueque"));
  document.getElementById("btn-calcular-eq").addEventListener("click", () => {
    const valA = Number(document.getElementById("calc-valor-a").value) || 0;
    const priceB = Number(document.getElementById("calc-precio-b").value) || 1;
    const eq = (valA / priceB).toFixed(2);
    document.getElementById("resultado-trueque").textContent = `Equivalencia: ${eq} unidades del producto a recibir`;
  });

  document.getElementById("close-modal-qr").addEventListener("click", () => closeModal("modal-qr"));
});
