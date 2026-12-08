(function () {
  "use strict";

  var DATA = window.MEZQUITAL_DATA;
  var STORAGE_KEY = "mezquitalconecta_state_v4";
  var CHANNEL_NAME = "mezquitalconecta_sync_v4";
  var bc = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(CHANNEL_NAME) : null;

  var defaultState = {
    lang: "es",
    mode: "retail",
    activeTab: "catalog",
    category: "todos",
    search: "",
    slideIndex: 0,
    termsAccepted: false,
    user: null,
    registeredEmails: [],
    products: [],
    deletedProductIds: [],
    privateChats: [],
    activeChatId: "",
    pendingPhotoDataUrl: ""
  };

  var state = loadState();
  var cloudDb = window.MEZQUITAL_DB || null;

  function pushCloudUser(user) {
    if (cloudDb && cloudDb.isConfigured() && user) {
      cloudDb.syncUserProfile(user);
    }
  }

  function pushCloudProduct(product) {
    if (cloudDb && cloudDb.isConfigured() && product) {
      cloudDb.upsertProduct(product);
    }
  }

  function removeCloudProduct(productId) {
    if (cloudDb && cloudDb.isConfigured() && productId) {
      cloudDb.deleteProduct(productId);
    }
  }

  function pushCloudChat(chat) {
    if (cloudDb && cloudDb.isConfigured() && chat) {
      cloudDb.upsertChat(chat);
    }
  }

  function syncPendingProducts() {
    if (!cloudDb || !cloudDb.isConfigured()) return;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf("pending_product_") === 0) {
          var raw = localStorage.getItem(k);
          if (raw) {
            var parsed = JSON.parse(raw);
            if (parsed && parsed.id) cloudDb.upsertProduct(parsed);
          }
        }
      }
    } catch (e) {}
  }

  var productsUnsubscribe = null;

  var pendingSharedProdId = "";
  var openedSharedProdId = "";

  function isDeletedProductId(prodId) {
    if (!prodId || !Array.isArray(state.deletedProductIds)) return false;
    return state.deletedProductIds.indexOf(String(prodId)) !== -1;
  }

  function markProductDeletedGlobally(prodId) {
    if (!prodId) return;
    var sid = String(prodId);
    if (!Array.isArray(state.deletedProductIds)) {
      state.deletedProductIds = [];
    }
    if (state.deletedProductIds.indexOf(sid) === -1) {
      state.deletedProductIds.push(sid);
    }
    state.products = state.products.filter(function (item) {
      return item && String(item.id) !== sid;
    });
    try {
      localStorage.removeItem("pending_product_" + sid);
    } catch (e) {}
    removeCloudProduct(sid);
    saveState(true);
  }

  function applyRemoteProductsList(remoteProducts) {
    if (!Array.isArray(remoteProducts)) return;
    var remoteIds = {};
    var byId = {};
    remoteProducts.forEach(function (rp) {
      if (!rp || !rp.id) return;
      var rid = String(rp.id);
      remoteIds[rid] = true;
      if (isDeletedProductId(rid)) {
        removeCloudProduct(rid);
        return;
      }
      byId[rid] = rp;
    });

    if (Array.isArray(state.deletedProductIds)) {
      state.deletedProductIds = state.deletedProductIds.filter(function (did) {
        return Boolean(remoteIds[String(did)]);
      });
    }

    state.products = Object.keys(byId).map(function (k) { return byId[k]; });
    saveState(false);
    renderCatalog();
    initTrueque();
    renderProfile();

    if (pendingSharedProdId && openedSharedProdId !== pendingSharedProdId) {
      var foundShared = state.products.find(function (p) {
        return String(p.id) === String(pendingSharedProdId) || String(p.qrCode) === String(pendingSharedProdId);
      });
      if (foundShared) {
        openedSharedProdId = String(pendingSharedProdId);
        openProductDetail(foundShared.id);
      }
    }
  }

  function hydrateFromCloud() {
    if (!cloudDb || !cloudDb.isConfigured()) return;
    syncPendingProducts();
    if (!productsUnsubscribe && typeof cloudDb.subscribeProducts === "function") {
      productsUnsubscribe = cloudDb.subscribeProducts(function (remoteProducts) {
        applyRemoteProductsList(remoteProducts);
      });
    }
    cloudDb.fetchProducts().then(function (remoteProducts) {
      if (Array.isArray(remoteProducts) && remoteProducts.length) {
        applyRemoteProductsList(remoteProducts);
      }
    });

    if (state.user && state.user.email) {
      cloudDb.fetchUserChats(state.user.email).then(function (remoteChats) {
        if (Array.isArray(remoteChats) && remoteChats.length) {
          var chatMap = {};
          remoteChats.forEach(function (rc) { chatMap[rc.id] = rc; });
          state.privateChats.forEach(function (lc) {
            if (!chatMap[lc.id]) chatMap[lc.id] = lc;
          });
          state.privateChats = Object.keys(chatMap).map(function (k) { return chatMap[k]; });
          saveState(false);
          renderChats();
        }
      });
    }
  }


  // Validación y hash seguro de contraseña (Web Crypto PBKDF2 con sal aleatoria)
  function evaluatePasswordStrength(pwd) {
    var val = String(pwd || "");
    var score = 0;
    if (val.length >= 8) score++;
    if (val.length >= 12) score++;
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    return score;
  }

  function isStrongPassword(pwd) {
    var val = String(pwd || "");
    return (
      val.length >= 8 &&
      /[A-Z]/.test(val) &&
      /[a-z]/.test(val) &&
      /[0-9]/.test(val) &&
      /[^A-Za-z0-9]/.test(val)
    );
  }

  function generateSaltHex() {
    if (window.crypto && window.crypto.getRandomValues) {
      var arr = new Uint8Array(16);
      window.crypto.getRandomValues(arr);
      return Array.prototype.map.call(arr, function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    }
    return "salt-" + Date.now().toString(16);
  }

  async function hashPasswordWithSalt(password, saltHex) {
    var enc = new TextEncoder();
    if (window.crypto && window.crypto.subtle && typeof window.crypto.subtle.importKey === "function") {
      try {
        var keyMaterial = await window.crypto.subtle.importKey(
          "raw",
          enc.encode(password),
          { name: "PBKDF2" },
          false,
          ["deriveBits"]
        );
        var derivedBits = await window.crypto.subtle.deriveBits(
          {
            name: "PBKDF2",
            salt: enc.encode(saltHex),
            iterations: 100000,
            hash: "SHA-256"
          },
          keyMaterial,
          256
        );
        var bytes = new Uint8Array(derivedBits);
        return Array.prototype.map.call(bytes, function (b) {
          return ("0" + b.toString(16)).slice(-2);
        }).join("");
      } catch (e) {}
    }
    var fallback = saltHex + ":" + password;
    var h = 2166136261;
    for (var i = 0; i < fallback.length; i++) {
      h ^= fallback.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return "fnv1a-" + (h >>> 0).toString(16);
  }

  function updatePasswordMeterUI() {
    var pwdEl = document.getElementById("inp-password");
    var fillEl = document.getElementById("pwd-meter-fill");
    var textEl = document.getElementById("pwd-strength-text");
    if (!pwdEl || !fillEl || !textEl) return;
    var val = pwdEl.value || "";
    if (!val && state.user && state.user.passwordHash) {
      fillEl.style.width = "100%";
      fillEl.style.backgroundColor = "#0f766e";
      textEl.textContent = "Contraseña guardada en la base de datos (déjala vacía para conservarla)";
      return;
    }
    var sc = evaluatePasswordStrength(val);
    var pct = Math.min(100, sc * 20);
    var color = "#dc2626";
    var label = "Débil: usa 8+ caracteres, mayúscula, minúscula, número y símbolo";
    if (sc >= 5) {
      color = "#0f766e";
      label = "Seguridad alta: contraseña segura lista para guardar";
    } else if (sc >= 3) {
      color = "#d97706";
      label = "Seguridad media: añade mayúsculas, números y símbolos";
    }
    fillEl.style.width = pct + "%";
    fillEl.style.backgroundColor = color;
    textEl.textContent = label;
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      var parsed = JSON.parse(raw);
      return Object.assign({}, JSON.parse(JSON.stringify(defaultState)), parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState(broadcast) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      var slimProducts = state.products.map(function (p) {
        return Object.assign({}, p, { imageUrl: p.imageUrl && p.imageUrl.length < 110000 ? p.imageUrl : "" });
      });
      var slimState = Object.assign({}, state, { products: slimProducts, pendingPhotoDataUrl: "" });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(slimState));
      } catch (e2) {}
    }
    if (broadcast !== false && bc) {
      try {
        bc.postMessage({ type: "STATE_UPDATED", state: state });
      } catch (e) {}
    }
  }

  if (bc) {
    bc.onmessage = function (ev) {
      if (ev.data && ev.data.type === "STATE_UPDATED" && ev.data.state) {
        state = Object.assign({}, state, ev.data.state);
        renderAll();
  hydrateFromCloud();
      }
    };
  }

  window.addEventListener("storage", function (ev) {
    if (ev.key === STORAGE_KEY && ev.newValue) {
      state = loadState();
      renderAll();
    }
  });

  function t(key) {
    var dict = DATA.i18n[state.lang] || DATA.i18n.es;
    return dict[key] || DATA.i18n.es[key] || key;
  }

  function translateProductText(text) {
    if (!text) return "";
    if (state.lang === "es") return text;
    var map = (DATA.productTranslations && DATA.productTranslations[state.lang]) || {};
    var out = text;
    Object.keys(map).forEach(function (term) {
      var re = new RegExp("\\b" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "gi");
      out = out.replace(re, map[term]);
    });
    return out;
  }

  function formatMXN(val) {
    return "$" + Number(val || 0).toFixed(2) + " MXN";
  }

  function generateUniqueId(prefix) {
    return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).substring(2, 7).toUpperCase();
  }

  function buildProductShareUrl(productId) {
    var cleanOrigin = window.location.origin || "https://rpcristian34-ship-it.github.io";
    var cleanPath = window.location.pathname || "/MezquitalConecta/";
    if (cleanPath.indexOf("/MezquitalConecta") === -1 && cleanOrigin.indexOf("github.io") !== -1) {
      cleanPath = "/MezquitalConecta/";
    }
    return cleanOrigin + cleanPath + "?producto=" + encodeURIComponent(productId);
  }

  function generateUniqueQrCodeForProduct(productId) {
    var existingCodes = {};
    state.products.forEach(function (p) {
      if (p && p.qrCode) existingCodes[String(p.qrCode).toUpperCase()] = true;
    });
    var attempt = 0;
    var candidate = "";
    do {
      var suffix = Math.random().toString(36).substring(2, 6).toUpperCase() + (attempt > 0 ? String(attempt) : "");
      candidate = "MC-" + Date.now().toString(36).toUpperCase() + "-" + suffix;
      attempt++;
    } while (existingCodes[candidate]);
    return candidate;
  }

  // Lectura pausada en voz alta del producto (accesibilidad / personas que no leen o discapacidad visual)
  function speakProductSlowly(product) {
    if (!product || typeof window.speechSynthesis === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      var price = state.mode === "wholesale" ? product.wholesale : product.retail;
      var segments = [
        translateProductText(product.name),
        translateProductText(product.kilos),
        Number(price || 0) + " pesos",
        translateProductText(product.origin),
        translateProductText(product.location)
      ].filter(Boolean);

      var idx = 0;
      function speakNext() {
        if (idx >= segments.length) return;
        var utter = new SpeechSynthesisUtterance(String(segments[idx]));
        utter.lang = "es-MX";
        utter.rate = 0.78;
        utter.pitch = 1.0;
        idx++;
        utter.onend = speakNext;
        utter.onerror = speakNext;
        window.speechSynthesis.speak(utter);
      }
      speakNext();
    } catch (e) {}
  }

  // Compresión de imagen en cliente para evitar sobrecargar la base de datos
  function compressImageFile(file, maxWidth, quality, cb) {
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        var w = img.width;
        var h = img.height;
        if (w > maxWidth) {
          h = Math.round((h * maxWidth) / w);
          w = maxWidth;
        }
        var canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        var dataUrl = canvas.toDataURL("image/jpeg", quality);
        cb(null, dataUrl);
      };
      img.onerror = function () {
        cb(new Error("Image load error"));
      };
      img.src = ev.target.result;
    };
    reader.onerror = function () {
      cb(new Error("File read error"));
    };
    reader.readAsDataURL(file);
  }

  // Ubicación vía Google Maps / Geolocation
  function requestGoogleMapsLocation(targetInputId, cpInputId, originInputId, onDone) {
    function applyLocationText(label, postalCode, cityOrRegion) {
      var locInput = document.getElementById(targetInputId);
      if (locInput) locInput.value = label;
      if (cpInputId && postalCode) {
        var cpEl = document.getElementById(cpInputId);
        if (cpEl && !cpEl.value) cpEl.value = postalCode;
      }
      if (originInputId && cityOrRegion) {
        var origEl = document.getElementById(originInputId);
        if (origEl && !origEl.value) origEl.value = cityOrRegion;
      }
      if (typeof onDone === "function") onDone(label);
    }

    if (!navigator.geolocation) {
      var manual = "Valle del Mezquital, Hidalgo";
      window.open("https://www.google.com/maps", "_blank", "noopener,noreferrer");
      applyLocationText(manual, "", "Valle del Mezquital, Hgo.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      function (pos) {
        var lat = pos.coords.latitude.toFixed(6);
        var lng = pos.coords.longitude.toFixed(6);
        var mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + lat + "," + lng;
        window.open(mapsUrl, "_blank", "noopener,noreferrer");

        fetch("https://nominatim.openstreetmap.org/reverse?format=json&lat=" + lat + "&lon=" + lng)
          .then(function (r) { return r.json(); })
          .then(function (data) {
            var addr = (data && data.address) || {};
            var cp = addr.postcode || "";
            var city = addr.city || addr.town || addr.village || addr.municipality || "Valle del Mezquital";
            var stateName = addr.state || "Hidalgo";
            var formatted = (data && data.display_name) ? data.display_name.split(",").slice(0, 3).join(",").trim() : (city + ", " + stateName);
            applyLocationText(formatted, cp, city + ", " + stateName);
          })
          .catch(function () {
            applyLocationText("Lat " + lat + ", Lng " + lng, "", "Valle del Mezquital, Hgo.");
          });
      },
      function () {
        window.open("https://www.google.com/maps", "_blank", "noopener,noreferrer");
        applyLocationText("Valle del Mezquital, Hidalgo", "", "Valle del Mezquital, Hgo.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  function applyI18n() {
    document.getElementById("ui-subtitle").textContent = t("subtitle");
    document.getElementById("btn-mode-retail").textContent = t("retail");
    document.getElementById("btn-mode-wholesale").textContent = t("wholesale");

    var authBtn = document.getElementById("btn-open-auth");
    authBtn.textContent = state.user ? (state.user.fullName || state.user.email) : t("loginBtn");

    document.getElementById("tab-catalog").textContent = t("tabCatalog");
    document.getElementById("tab-publish").textContent = t("tabPublish");
    document.getElementById("tab-trueque").textContent = t("tabTrueque");
    document.getElementById("tab-chats").textContent = t("tabChats");
    document.getElementById("tab-profile").textContent = t("tabProfile");

    document.getElementById("search-input").placeholder = t("searchPlaceholder");
    document.getElementById("btn-voice").textContent = t("voiceBtn");
    document.getElementById("chip-all").textContent = t("chipAll");
    document.getElementById("chip-campo").textContent = t("chipCampo");
    document.getElementById("chip-lacteos").textContent = t("chipLacteos");
    document.getElementById("chip-artesanias").textContent = t("chipArtesanias");
    document.getElementById("chip-servicios").textContent = t("chipServicios");

    document.getElementById("sec-catalog-title").textContent = t("catalogTitle");
    document.getElementById("sec-publish-title").textContent = t("publishTitle");
    document.getElementById("publish-storage-note").textContent = t("storageNote");
    document.getElementById("lbl-pub-name").textContent = t("lblPubName");
    document.getElementById("lbl-pub-cat").textContent = t("lblPubCat");
    document.getElementById("opt-cat-campo").textContent = t("chipCampo");
    document.getElementById("opt-cat-lacteos").textContent = t("chipLacteos");
    document.getElementById("opt-cat-artesanias").textContent = t("chipArtesanias");
    document.getElementById("opt-cat-servicios").textContent = t("chipServicios");
    document.getElementById("lbl-pub-kilos").textContent = t("lblPubKilos");
    document.getElementById("lbl-pub-retail").textContent = t("lblPubRetail");
    document.getElementById("lbl-pub-wholesale").textContent = t("lblPubWholesale");
    document.getElementById("lbl-pub-origin").textContent = t("lblPubOrigin");
    document.getElementById("lbl-pub-location").textContent = t("lblPubLocation");
    document.getElementById("btn-pub-maps").textContent = t("btnMapsShort");
    document.getElementById("lbl-pub-photo").textContent = t("lblPubPhoto");
    document.getElementById("pub-photo-note").textContent = t("pubPhotoNote");
    document.getElementById("lbl-pub-desc").textContent = t("lblPubDesc");
    document.getElementById("lbl-pub-trueque").textContent = t("lblPubTrueque");
    document.getElementById("btn-submit-product").textContent = t("btnSubmitProduct");

    document.getElementById("sec-trueque-title").textContent = t("truequeTitle");
    document.getElementById("trueque-badge").textContent = t("truequeBadge");
    document.getElementById("trueque-desc").textContent = t("truequeDesc");
    document.getElementById("lbl-trq-offer").textContent = t("lblTrqOffer");
    document.getElementById("lbl-trq-qty").textContent = t("lblTrqQty");
    document.getElementById("lbl-trq-want").textContent = t("lblTrqWant");

    document.getElementById("chat-rooms-title").textContent = t("chatRoomsTitle");
    document.getElementById("btn-new-dm").textContent = t("btnNewDm");
    document.getElementById("chat-input").placeholder = t("chatPlaceholder");
    document.getElementById("btn-chat-send").textContent = t("chatSend");

    document.getElementById("terms-title").textContent = t("termsTitle");
    document.getElementById("terms-cookies").textContent = t("termsCookies");
    document.getElementById("terms-conduct").textContent = t("termsConduct");
    document.getElementById("lbl-chk-cookies").textContent = t("chkCookies");
    document.getElementById("lbl-chk-conduct").textContent = t("chkConduct");
    document.getElementById("terms-error").textContent = t("termsError");
    document.getElementById("btn-accept-terms").textContent = t("btnAcceptTerms");

    document.getElementById("auth-title").textContent = t("authTitle");
    document.getElementById("auth-google-hint").textContent = t("authGoogleHint");
    document.getElementById("txt-google-signin").textContent = t("btnGoogleSignin");
    document.getElementById("lbl-fullname").textContent = t("lblFullname");
    document.getElementById("lbl-email").textContent = t("lblEmail");
    document.getElementById("lbl-origin").textContent = t("lblOrigin");
    document.getElementById("lbl-cp").textContent = t("lblCp");
    document.getElementById("lbl-street").textContent = t("lblStreet");
    document.getElementById("lbl-location").textContent = t("lblLocation");
    document.getElementById("btn-maps-locate").textContent = t("btnMapsShort");
    document.getElementById("maps-help").textContent = t("mapsHelp");
    document.getElementById("btn-save-profile").textContent = t("btnSaveProfile");

    document.getElementById("logout-title").textContent = t("logoutTitle");
    document.getElementById("logout-question").textContent = t("logoutQuestion");
    document.getElementById("btn-cancel-logout").textContent = t("btnCancelLogout");
    document.getElementById("btn-confirm-logout").textContent = t("btnConfirmLogout");

    document.getElementById("footer-brand").textContent = t("footerBrand");
    document.getElementById("footer-sync").textContent = t("footerSync");
  }

  function renderCarousel() {
    var slidesEl = document.getElementById("carousel-slides");
    var dotsEl = document.getElementById("carousel-dots");
    var html = "";
    var dots = "";

    for (var i = 0; i < DATA.carouselSlides.length; i++) {
      var s = DATA.carouselSlides[i];
      var tx = s.texts[state.lang] || s.texts.es;
      var active = i === state.slideIndex;
      html +=
        '<div class="carousel-slide' + (active ? " active" : "") + '" style=\'background-image:url("' + s.image + '");\'>' +
        '  <div class="carousel-caption">' +
        '    <h2>' + tx.title + "</h2>" +
        '    <p>' + tx.desc + "</p>" +
        "  </div>" +
        "</div>";
      dots += '<button type="button" class="dot' + (active ? " active" : "") + '" data-dot="' + i + '"></button>';
    }
    slidesEl.innerHTML = html;
    dotsEl.innerHTML = dots;
  }

  function getCategoryLabel(catKey) {
    var map = {
      campo: t("chipCampo"),
      lacteos: t("chipLacteos"),
      artesanias: t("chipArtesanias"),
      servicios: t("chipServicios")
    };
    return map[catKey] || catKey;
  }

  function getFilteredProducts() {
    var q = (state.search || "").trim().toLowerCase();
    return state.products.filter(function (p) {
      var catOk = state.category === "todos" || p.category === state.category;
      var nameTr = translateProductText(p.name).toLowerCase();
      var textOk =
        !q ||
        (p.name && p.name.toLowerCase().indexOf(q) !== -1) ||
        nameTr.indexOf(q) !== -1 ||
        (p.producer && p.producer.toLowerCase().indexOf(q) !== -1) ||
        (p.origin && p.origin.toLowerCase().indexOf(q) !== -1) ||
        (p.location && p.location.toLowerCase().indexOf(q) !== -1) ||
        (p.desc && p.desc.toLowerCase().indexOf(q) !== -1);
      return catOk && textOk;
    });
  }

  function renderCatalog() {
    var list = getFilteredProducts();
    document.getElementById("catalog-badge").textContent = list.length + " " + t("itemsCount");

    var grid = document.getElementById("catalog-grid");
    if (!list.length) {
      grid.innerHTML = '<div class="card"><p class="info-line">' + t("emptyCatalog") + "</p></div>";
      return;
    }

    var html = "";
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var price = state.mode === "wholesale" ? p.wholesale : p.retail;
      var modeLabel = state.mode === "wholesale" ? t("unitWholesale") : t("unitRetail");
      var truequeLabel = p.acceptTrueque ? t("truequeYes") : t("truequeNo");
      var catLabel = getCategoryLabel(p.category);
      var dispName = translateProductText(p.name);
      var dispKilos = translateProductText(p.kilos);
      var dispOrigin = translateProductText(p.origin);
      var dispLoc = translateProductText(p.location);

      var mediaHtml = p.imageUrl
        ? '<img src="' + p.imageUrl + '" alt="' + dispName + '" loading="lazy" />'
        : '<span style="font-size:1.05rem;font-weight:800;color:#334155;">' + catLabel + "</span>";

      html +=
        '<article class="prod-card">' +
        '  <div class="prod-media">' +
        mediaHtml +
        '    <span class="prod-tag">' + truequeLabel + "</span>" +
        "  </div>" +
        '  <div class="prod-body">' +
        "    <div>" +
        '      <h3 class="prod-title">' + dispName + "</h3>" +
        '      <p class="prod-meta">' + catLabel + " · " + dispKilos + " · " + dispOrigin + "</p>" +
        '      <p class="prod-meta">' + dispLoc + "</p>" +
        '      <p class="prod-price">' + formatMXN(price) + ' <span style="font-size:0.78rem;font-weight:600;color:#475569;">(' + modeLabel + ")</span></p>" +
        "    </div>" +
        '    <div class="prod-actions">' +
        '      <button type="button" class="btn btn-primary" data-open-prod="' + p.id + '">' + t("btnDetailQr") + "</button>" +
        '      <button type="button" class="btn btn-secondary" data-chat-prod="' + p.id + '" title="' + t("btnChatSeller") + '" aria-label="' + t("btnChatSeller") + '">💬</button>' +
        '      <button type="button" class="btn btn-speaker" data-speak-prod="' + p.id + '" title="' + t("btnReadAloud") + '" aria-label="' + t("btnReadAloud") + '">🔊</button>' +
        '      <a class="btn btn-outline" href="' + (p.mapsUrl || "https://www.google.com/maps") + '" target="_blank" rel="noopener noreferrer">' + t("btnMap") + "</a>" +
        "    </div>" +
        "  </div>" +
        "</article>";
    }
    grid.innerHTML = html;
  }

  function initTrueque() {
    var offerSel = document.getElementById("trq-offer");
    var wantSel = document.getElementById("trq-want");
    var out = document.getElementById("trq-output");

    if (!state.products.length) {
      offerSel.innerHTML = "";
      wantSel.innerHTML = "";
      out.textContent = t("truequeEmpty");
      return;
    }

    var prevOffer = offerSel.value;
    var prevWant = wantSel.value;

    var opts = "";
    for (var i = 0; i < state.products.length; i++) {
      var p = state.products[i];
      var dispName = translateProductText(p.name);
      opts += '<option value="' + p.id + '">' + dispName + " (" + formatMXN(p.retail) + " · " + p.kilos + ")</option>";
    }
    offerSel.innerHTML = opts;
    wantSel.innerHTML = opts;

    if (prevOffer && state.products.some(function (x) { return x.id === prevOffer; })) {
      offerSel.value = prevOffer;
    }
    if (prevWant && state.products.some(function (x) { return x.id === prevWant; })) {
      wantSel.value = prevWant;
    } else if (state.products.length > 1) {
      wantSel.selectedIndex = 1;
    }
    calcTrueque();
  }

  function calcTrueque() {
    var offerId = document.getElementById("trq-offer").value;
    var wantId = document.getElementById("trq-want").value;
    var qty = parseFloat(document.getElementById("trq-qty").value);
    var out = document.getElementById("trq-output");

    var offer = state.products.find(function (p) { return p.id === offerId; });
    var want = state.products.find(function (p) { return p.id === wantId; });
    if (!offer || !want || isNaN(qty) || qty <= 0) {
      out.textContent = state.products.length ? "—" : t("truequeEmpty");
      return;
    }

    var total = offer.retail * qty;
    var equiv = total / (want.retail || 1);
    out.innerHTML =
      qty + " × <strong>" + translateProductText(offer.name) + "</strong> (" + formatMXN(total) + ") = " +
      "<strong>" + equiv.toFixed(2) + " × " + translateProductText(want.name) + "</strong>";
  }

  // Chats personales entre usuarios o mensajes a uno mismo en la bandeja
  function isSelfChat(chat, me) {
    if (!chat || !chat.participants || !chat.participants.length) return false;
    return chat.participants.every(function (p) { return p === me; });
  }

  function getChatPeerEmail(chat, me) {
    if (isSelfChat(chat, me)) return me;
    return chat.participants.find(function (p) { return p !== me; }) || chat.peerLabel || me;
  }

  function getOrCreateDirectChat(targetEmail, targetName, initialText, productId, productContext) {
    if (!state.user) return null;
    var me = state.user.email.trim().toLowerCase();
    var peer = (targetEmail || me).trim().toLowerCase();
    var selfMode = peer === me;

    var existing = state.privateChats.find(function (c) {
      if (!c.participants) return false;
      if (selfMode) return isSelfChat(c, me);
      return !isSelfChat(c, me) && c.participants.indexOf(me) !== -1 && c.participants.indexOf(peer) !== -1;
    });

    var nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    if (existing) {
      if (targetName && !existing.peerName) existing.peerName = targetName;
      if (productId) existing.productId = productId;
      if (productContext) existing.productContext = productContext;
      if (initialText) {
        existing.messages = existing.messages || [];
        existing.messages.push({
          id: generateUniqueId("msg"),
          sender: state.user.fullName || state.user.email,
          senderEmail: me,
          text: initialText,
          time: nowStr
        });
      }
      // Mover al inicio de la bandeja de mensajes
      state.privateChats = [existing].concat(state.privateChats.filter(function (c) { return c.id !== existing.id; }));
      state.activeChatId = existing.id;
      return existing;
    }

    var newChat = {
      id: generateUniqueId("dm"),
      participants: selfMode ? [me, me] : [me, peer],
      peerLabel: peer,
      peerName: selfMode ? (state.user.fullName || me) : (targetName || peer),
      productId: productId || "",
      productContext: productContext || (selfMode ? t("selfChatNote") : ""),
      messages: initialText
        ? [
            {
              id: generateUniqueId("msg"),
              sender: state.user.fullName || state.user.email,
              senderEmail: me,
              text: initialText,
              time: nowStr
            }
          ]
        : []
    };

    state.privateChats.unshift(newChat);
    state.activeChatId = newChat.id;
    return newChat;
  }

  function getVisiblePrivateChats() {
    if (!state.user) return [];
    var me = state.user.email.trim().toLowerCase();
    return state.privateChats.filter(function (c) {
      return c.participants && c.participants.indexOf(me) !== -1;
    });
  }

  function renderChats() {
    var listEl = document.getElementById("chat-rooms-list");
    var msgsEl = document.getElementById("chat-messages");
    var titleEl = document.getElementById("chat-active-title");
    var subEl = document.getElementById("chat-active-sub");

    if (!state.user) {
      listEl.innerHTML = "";
      titleEl.textContent = t("chatDefaultTitle");
      subEl.textContent = t("needLoginForAction");
      msgsEl.innerHTML = '<div class="msg-item"><div>' + t("needLoginForAction") + "</div></div>";
      return;
    }

    var me = state.user.email.trim().toLowerCase();
    var chats = getVisiblePrivateChats();
    if (!chats.length) {
      listEl.innerHTML = "";
      titleEl.textContent = t("chatDefaultTitle");
      subEl.textContent = t("chatDefaultSub");
      msgsEl.innerHTML = "";
      return;
    }

    if (!state.activeChatId || !chats.some(function (c) { return c.id === state.activeChatId; })) {
      state.activeChatId = chats[0].id;
    }

    listEl.innerHTML = chats
      .map(function (c) {
        var selfMode = isSelfChat(c, me);
        var otherEmail = getChatPeerEmail(c, me);
        var roomTitle = selfMode
          ? (t("selfChatNote") + " (" + me + ")")
          : (c.peerName && c.peerName !== otherEmail ? (c.peerName + " (" + otherEmail + ")") : otherEmail);
        var lastMsg = c.messages && c.messages.length ? c.messages[c.messages.length - 1].text : "";
        var preview = lastMsg ? '<div style="font-size:0.75rem;font-weight:400;opacity:0.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">' + translateProductText(lastMsg) + "</div>" : "";
        return (
          '<button type="button" class="room-btn' + (state.activeChatId === c.id ? " active" : "") + '" data-chat-id="' + c.id + '">' +
          "  <div>" + roomTitle + "</div>" +
          preview +
          "</button>"
        );
      })
      .join("");

    var activeChat = chats.find(function (c) { return c.id === state.activeChatId; }) || chats[0];
    var activeSelf = isSelfChat(activeChat, me);
    var other = getChatPeerEmail(activeChat, me);
    titleEl.textContent = activeSelf
      ? (t("selfChatNote") + " · " + me)
      : (activeChat.peerName && activeChat.peerName !== other ? (activeChat.peerName + " · " + other) : other);
    subEl.textContent = activeChat.productContext || t("chatDefaultSub");

    msgsEl.innerHTML = (activeChat.messages || [])
      .map(function (m) {
        return (
          '<div class="msg-item">' +
          '  <div class="msg-meta">' + m.sender + " · " + m.time + "</div>" +
          "  <div>" + translateProductText(m.text) + "</div>" +
          "</div>"
        );
      })
      .join("");
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function deleteUserProduct(productId) {
    if (!state.user) return;
    var prod = state.products.find(function (item) { return item.id === productId; });
    if (!prod) return;
    var me = (state.user.email || "").trim().toLowerCase();
    var owner = (prod.producerEmail || "").trim().toLowerCase();
    if (owner && owner !== me) return;

    if (!window.confirm(t("confirmDeletePost"))) return;

    markProductDeletedGlobally(productId);

    var detailModal = document.getElementById("detail-modal");
    if (detailModal && !detailModal.classList.contains("hidden")) {
      if (typeof window.speechSynthesis !== "undefined") {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
      detailModal.classList.add("hidden");
    }

    renderCatalog();
    initTrueque();
    renderProfile();
  }

  function renderProfile() {
    var box = document.getElementById("profile-card-content");
    if (!state.user) {
      box.innerHTML =
        '<div class="section-top"><h2>' + t("tabProfile") + "</h2></div>" +
        '<p class="info-line">' + t("authGoogleHint") + "</p>" +
        '<button type="button" id="btn-prof-login" class="btn btn-primary">' + t("loginBtn") + "</button>";
      var b = document.getElementById("btn-prof-login");
      if (b) b.addEventListener("click", openAuthModal);
      return;
    }

    var u = state.user;
    var me = (u.email || "").trim().toLowerCase();
    var myPosts = state.products.filter(function (p) {
      return p.producerEmail && p.producerEmail.trim().toLowerCase() === me;
    });

    var postsHtml = "";
    if (!myPosts.length) {
      postsHtml = '<p class="info-line">' + t("myPublicationsEmpty") + "</p>";
    } else {
      postsHtml = '<div class="catalog-grid">';
      for (var i = 0; i < myPosts.length; i++) {
        var p = myPosts[i];
        var dispName = translateProductText(p.name);
        var catLabel = getCategoryLabel(p.category);
        var mediaHtml = p.imageUrl
          ? '<img src="' + p.imageUrl + '" alt="' + dispName + '" loading="lazy" />'
          : '<span style="font-size:1.05rem;font-weight:800;color:#334155;">' + catLabel + "</span>";

        postsHtml +=
          '<article class="prod-card">' +
          '  <div class="prod-media">' +
          mediaHtml +
          '    <span class="prod-tag">' + (p.acceptTrueque ? t("truequeYes") : t("truequeNo")) + "</span>" +
          "  </div>" +
          '  <div class="prod-body">' +
          "    <div>" +
          '      <h3 class="prod-title">' + dispName + "</h3>" +
          '      <p class="prod-meta">' + catLabel + " · " + translateProductText(p.kilos) + " · " + translateProductText(p.origin) + "</p>" +
          '      <p class="prod-meta">QR: ' + p.qrCode + "</p>" +
          '      <p class="prod-price">' + formatMXN(p.retail) + ' <span style="font-size:0.78rem;font-weight:600;color:#475569;">(' + t("unitRetail") + " / " + formatMXN(p.wholesale) + " " + t("unitWholesale") + ")</span></p>" +
          "    </div>" +
          '    <div class="prod-actions">' +
          '      <button type="button" class="btn btn-primary" data-prof-open="' + p.id + '">' + t("btnDetailQr") + "</button>" +
          '      <button type="button" class="btn btn-danger" data-prof-delete="' + p.id + '">' + t("btnDeletePost") + "</button>" +
          "    </div>" +
          "  </div>" +
          "</article>";
      }
      postsHtml += "</div>";
    }

    box.innerHTML =
      '<div class="section-top">' +
      "  <h2>" + u.fullName + "</h2>" +
      '  <span class="badge">' + u.email + "</span>" +
      "</div>" +
      '<p class="info-line"><strong>' + t("lblOrigin") + ":</strong> " + u.origin + "</p>" +
      '<p class="info-line"><strong>' + t("lblCp") + ":</strong> " + u.cp + "</p>" +
      '<p class="info-line"><strong>' + t("lblStreet") + ":</strong> " + u.street + "</p>" +
      '<p class="info-line"><strong>' + t("lblLocation") + ":</strong> " + u.location + "</p>" +
      '<div class="row-gap" style="margin-top:14px;">' +
      '  <button type="button" id="btn-prof-edit" class="btn btn-secondary">' + t("btnSaveProfile") + "</button>" +
      '  <button type="button" id="btn-prof-logout" class="btn btn-danger">' + t("logoutBtn") + "</button>" +
      "</div>" +
      '<hr style="border:0;border-top:1px solid #e2e8f0;margin:20px 0;" />' +
      '<div class="section-top">' +
      "  <h3>" + t("myPublicationsTitle") + "</h3>" +
      '  <span class="badge">' + myPosts.length + " " + t("itemsCount") + "</span>" +
      "</div>" +
      postsHtml;

    document.getElementById("btn-prof-edit").addEventListener("click", openAuthModal);
    document.getElementById("btn-prof-logout").addEventListener("click", openLogoutModal);

    var openBtns = box.querySelectorAll("[data-prof-open]");
    for (var j = 0; j < openBtns.length; j++) {
      openBtns[j].addEventListener("click", function () {
        openProductDetail(this.getAttribute("data-prof-open"));
      });
    }

    var delBtns = box.querySelectorAll("[data-prof-delete]");
    for (var k = 0; k < delBtns.length; k++) {
      delBtns[k].addEventListener("click", function () {
        deleteUserProduct(this.getAttribute("data-prof-delete"));
      });
    }
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    saveState(false);

    var tabs = document.querySelectorAll(".nav-tab");
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle("active", tabs[i].getAttribute("data-tab") === tabName);
    }

    var views = ["catalog", "publish", "trueque", "chats", "profile"];
    for (var j = 0; j < views.length; j++) {
      var el = document.getElementById("view-" + views[j]);
      if (el) el.classList.toggle("hidden", views[j] !== tabName);
    }

    if (tabName === "profile") renderProfile();
    if (tabName === "chats") renderChats();
    if (tabName === "trueque") initTrueque();
  }

  function chatWithSeller(product) {
    if (!product) return;
    if (!state.user) {
      openAuthModal();
      return;
    }

    var me = state.user.email.trim().toLowerCase();
    var sellerEmail = (product.producerEmail || "").trim().toLowerCase();
    var sellerName = (product.producer || "").trim();

    if (!sellerEmail) {
      var manualPeer = window.prompt(t("sellerLabel") + " (email)", me);
      if (!manualPeer) return;
      sellerEmail = manualPeer.trim().toLowerCase();
      if (sellerEmail.indexOf("@") === -1) return;
    }

    var dispName = translateProductText(product.name);
    var price = state.mode === "wholesale" ? product.wholesale : product.retail;
    var contextNote =
      t("productChatPrefix") +
      " " +
      dispName +
      " (" +
      product.kilos +
      " · " +
      formatMXN(price) +
      " · QR: " +
      product.qrCode +
      ")";

    getOrCreateDirectChat(sellerEmail, sellerName || sellerEmail, contextNote, product.id, contextNote);

    saveState(true);
    if (typeof window.speechSynthesis !== "undefined") {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    document.getElementById("detail-modal").classList.add("hidden");
    switchTab("chats");
  }

  function openProductDetail(productId) {
    var p = state.products.find(function (item) { return item.id === productId; });
    if (!p) return;

    var shareUrl = p.qrUrl || buildProductShareUrl(p.id);
    if (!p.qrUrl) {
      p.qrUrl = shareUrl;
      pushCloudProduct(p);
      saveState(false);
    }
    var qrPayload = shareUrl;
    var dispName = translateProductText(p.name);
    var dispDesc = translateProductText(p.desc);

    document.getElementById("detail-title").textContent = dispName;
    document.getElementById("detail-body").innerHTML =
      '<p class="info-line"><strong>QR:</strong> ' + p.qrCode + "</p>" +
      '<p class="info-line"><strong>' + t("lblPubKilos") + ":</strong> " + p.kilos + "</p>" +
      '<p class="info-line"><strong>' + t("unitRetail") + ":</strong> " + formatMXN(p.retail) + "</p>" +
      '<p class="info-line"><strong>' + t("unitWholesale") + ":</strong> " + formatMXN(p.wholesale) + "</p>" +
      '<p class="info-line"><strong>' + t("lblPubOrigin") + ":</strong> " + p.origin + "</p>" +
      '<p class="info-line"><strong>' + t("sellerLabel") + ":</strong> " + (p.producer || t("sellerContactFallback")) + (p.producerEmail ? " (" + p.producerEmail + ")" : "") + "</p>" +
      '<p class="info-line"><strong>' + t("lblPubLocation") + ":</strong> " + p.location + "</p>" +
      (dispDesc ? '<p class="info-line">' + dispDesc + "</p>" : "") +
      '<div class="qr-box">' +
      '  <div id="prod-qr-target"></div>' +
      '  <span class="hint-text">' + t("qrCaption") + "</span>" +
      '  <span class="hint-text"><strong>' + t("urlLabel") + ":</strong></span>" +
      '  <input type="text" class="share-url-box" readonly value="' + shareUrl + '" />' +
      "</div>" +
      '<div class="row-gap" style="flex-wrap:wrap;">' +
      '  <button type="button" class="btn btn-primary flex-1" id="btn-detail-chat-seller">💬 ' + t("btnChatSeller") + "</button>" +
      '  <button type="button" class="btn btn-speaker" id="btn-detail-speak">🔊 ' + t("btnReadAloud") + "</button>" +
      '  <a class="btn btn-outline" href="' + (p.mapsUrl || "https://www.google.com/maps") + '" target="_blank" rel="noopener noreferrer">' + t("btnMap") + "</a>" +
      '  <button type="button" class="btn btn-secondary" id="btn-print-detail">' + t("btnPrint") + "</button>" +
      ((state.user && p.producerEmail && p.producerEmail.trim().toLowerCase() === state.user.email.trim().toLowerCase())
        ? '  <button type="button" class="btn btn-danger" id="btn-detail-delete">' + t("btnDeletePost") + "</button>"
        : "") +
      "</div>";

    document.getElementById("detail-modal").classList.remove("hidden");

    var qrTarget = document.getElementById("prod-qr-target");
    qrTarget.innerHTML = "";
    if (window.QRCode) {
      new window.QRCode(qrTarget, {
        text: qrPayload,
        width: 148,
        height: 148
      });
    }

    document.getElementById("btn-detail-chat-seller").addEventListener("click", function () {
      chatWithSeller(p);
    });

    document.getElementById("btn-detail-speak").addEventListener("click", function () {
      speakProductSlowly(p);
    });

    document.getElementById("btn-print-detail").addEventListener("click", function () {
      window.print();
    });

    var delDetailBtn = document.getElementById("btn-detail-delete");
    if (delDetailBtn) {
      delDetailBtn.addEventListener("click", function () {
        deleteUserProduct(p.id);
      });
    }
  }

  function openTermsModal() {
    document.getElementById("terms-modal").classList.remove("hidden");
  }

  function openAuthModal() {
    if (!state.termsAccepted) {
      openTermsModal();
      return;
    }
    var u = state.user || {};
    document.getElementById("inp-fullname").value = u.fullName || "";
    document.getElementById("inp-email").value = u.email || "";
    document.getElementById("inp-origin").value = u.origin || "";
    document.getElementById("inp-cp").value = u.cp || "";
    document.getElementById("inp-street").value = u.street || "";
    document.getElementById("inp-location").value = u.location || "";
    var pwdEl = document.getElementById("inp-password");
    var pwdConfEl = document.getElementById("inp-password-confirm");
    var hasSavedPwd = Boolean(u.passwordHash);
    if (pwdEl) {
      pwdEl.value = "";
      pwdEl.required = !hasSavedPwd;
    }
    if (pwdConfEl) {
      pwdConfEl.value = "";
      pwdConfEl.required = !hasSavedPwd;
    }
    updatePasswordMeterUI();
    document.getElementById("auth-error").classList.add("hidden");
    document.getElementById("auth-modal").classList.remove("hidden");
  }

  function openLogoutModal() {
    document.getElementById("logout-modal").classList.remove("hidden");
  }

  function renderAll() {
    applyI18n();
    renderCarousel();
    renderCatalog();
    initTrueque();
    renderChats();
    renderProfile();
    switchTab(state.activeTab);
  }

  // Bindings
  document.getElementById("btn-accept-terms").addEventListener("click", function () {
    var c1 = document.getElementById("chk-cookies").checked;
    var c2 = document.getElementById("chk-conduct").checked;
    var err = document.getElementById("terms-error");
    if (!c1 || !c2) {
      err.classList.remove("hidden");
      return;
    }
    err.classList.add("hidden");
    state.termsAccepted = true;
    saveState();
    document.getElementById("terms-modal").classList.add("hidden");
    if (!state.user) {
      openAuthModal();
    }
  });

  document.getElementById("btn-open-auth").addEventListener("click", function () {
    if (state.user) {
      switchTab("profile");
    } else {
      openAuthModal();
    }
  });

  document.getElementById("btn-close-auth").addEventListener("click", function () {
    document.getElementById("auth-modal").classList.add("hidden");
  });

  document.getElementById("btn-google-signin").addEventListener("click", function () {
    var statusEl = document.getElementById("auth-email-status");
    var errEl = document.getElementById("auth-error");
    var emailInput = document.getElementById("inp-email");
    errEl.classList.add("hidden");

    if (emailInput) {
      emailInput.focus();
      var currentVal = (emailInput.value || "").trim().toLowerCase();
      if (currentVal && currentVal.indexOf("@") !== -1 && statusEl) {
        statusEl.textContent = currentVal;
        statusEl.classList.remove("hidden");
      }
    }
  });

  document.getElementById("btn-maps-locate").addEventListener("click", function () {
    requestGoogleMapsLocation("inp-location", "inp-cp", "inp-origin");
  });

  document.getElementById("btn-pub-maps").addEventListener("click", function () {
    requestGoogleMapsLocation("pub-location", null, "pub-origin");
  });

  var pwdInputEl = document.getElementById("inp-password");
  if (pwdInputEl) {
    pwdInputEl.addEventListener("input", updatePasswordMeterUI);
  }

  document.getElementById("profile-form").addEventListener("submit", async function (e) {
    e.preventDefault();
    var errEl = document.getElementById("auth-error");
    var email = document.getElementById("inp-email").value.trim().toLowerCase();
    var fullName = document.getElementById("inp-fullname").value.trim();
    var origin = document.getElementById("inp-origin").value.trim();
    var cp = document.getElementById("inp-cp").value.trim();
    var street = document.getElementById("inp-street").value.trim();
    var location = document.getElementById("inp-location").value.trim();
    var rawPwd = document.getElementById("inp-password") ? document.getElementById("inp-password").value : "";
    var rawPwdConf = document.getElementById("inp-password-confirm") ? document.getElementById("inp-password-confirm").value : "";

    if (!email) {
      errEl.textContent = t("btnGoogleSignin");
      errEl.classList.remove("hidden");
      return;
    }

    var usedByOther =
      state.registeredEmails.indexOf(email) !== -1 &&
      (!state.user || state.user.email.toLowerCase() !== email);

    if (usedByOther) {
      errEl.textContent = email;
      errEl.classList.remove("hidden");
      return;
    }

    var existingHash = (state.user && state.user.email && state.user.email.toLowerCase() === email && state.user.passwordHash)
      ? state.user.passwordHash
      : "";
    var existingSalt = (state.user && state.user.email && state.user.email.toLowerCase() === email && state.user.passwordSalt)
      ? state.user.passwordSalt
      : "";
    var existingPwdUpdated = (state.user && state.user.email && state.user.email.toLowerCase() === email && state.user.passwordUpdatedAt)
      ? state.user.passwordUpdatedAt
      : "";

    var finalHash = existingHash;
    var finalSalt = existingSalt;
    var finalPwdUpdated = existingPwdUpdated;

    if (rawPwd || !existingHash) {
      if (!isStrongPassword(rawPwd)) {
        errEl.textContent = "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un símbolo.";
        errEl.classList.remove("hidden");
        return;
      }
      if (rawPwd !== rawPwdConf) {
        errEl.textContent = "Las contraseñas no coinciden.";
        errEl.classList.remove("hidden");
        return;
      }
      finalSalt = generateSaltHex();
      finalHash = await hashPasswordWithSalt(rawPwd, finalSalt);
      finalPwdUpdated = new Date().toISOString();
    }

    errEl.classList.add("hidden");

    if (state.registeredEmails.indexOf(email) === -1) {
      state.registeredEmails.push(email);
    }

    state.user = {
      fullName: fullName,
      email: email,
      passwordHash: finalHash,
      passwordSalt: finalSalt,
      passwordUpdatedAt: finalPwdUpdated,
      origin: origin,
      cp: cp,
      street: street,
      location: location
    };

    pushCloudUser(state.user);
    saveState();
    document.getElementById("auth-modal").classList.add("hidden");
    renderAll();
  });

  document.getElementById("btn-cancel-logout").addEventListener("click", function () {
    document.getElementById("logout-modal").classList.add("hidden");
  });

  document.getElementById("btn-confirm-logout").addEventListener("click", function () {
    state.user = null;
    saveState();
    document.getElementById("logout-modal").classList.add("hidden");
    switchTab("catalog");
    renderAll();
  });

  document.getElementById("lang-select").addEventListener("change", function (e) {
    state.lang = e.target.value;
    saveState();
    renderAll();
  });

  document.getElementById("btn-mode-retail").addEventListener("click", function () {
    state.mode = "retail";
    document.getElementById("btn-mode-retail").classList.add("active");
    document.getElementById("btn-mode-wholesale").classList.remove("active");
    saveState();
    renderCatalog();
  });

  document.getElementById("btn-mode-wholesale").addEventListener("click", function () {
    state.mode = "wholesale";
    document.getElementById("btn-mode-wholesale").classList.add("active");
    document.getElementById("btn-mode-retail").classList.remove("active");
    saveState();
    renderCatalog();
  });

  var navTabs = document.querySelectorAll(".nav-tab");
  for (var i = 0; i < navTabs.length; i++) {
    navTabs[i].addEventListener("click", function () {
      switchTab(this.getAttribute("data-tab"));
    });
  }

  document.getElementById("carousel-prev").addEventListener("click", function () {
    state.slideIndex = (state.slideIndex - 1 + DATA.carouselSlides.length) % DATA.carouselSlides.length;
    renderCarousel();
  });

  document.getElementById("carousel-next").addEventListener("click", function () {
    state.slideIndex = (state.slideIndex + 1) % DATA.carouselSlides.length;
    renderCarousel();
  });

  document.getElementById("carousel-dots").addEventListener("click", function (e) {
    var dot = e.target.closest("[data-dot]");
    if (!dot) return;
    state.slideIndex = parseInt(dot.getAttribute("data-dot"), 10);
    renderCarousel();
  });

  document.getElementById("search-input").addEventListener("input", function (e) {
    state.search = e.target.value;
    renderCatalog();
  });

  document.getElementById("btn-voice").addEventListener("click", function () {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      document.getElementById("search-input").focus();
      return;
    }
    var rec = new SR();
    rec.lang = "es-MX";
    rec.onresult = function (ev) {
      var val = ev.results[0][0].transcript;
      document.getElementById("search-input").value = val;
      state.search = val;
      renderCatalog();
    };
    rec.start();
  });

  document.getElementById("cat-chips").addEventListener("click", function (e) {
    var chip = e.target.closest("[data-cat]");
    if (!chip) return;
    var allChips = document.querySelectorAll("#cat-chips .chip");
    for (var j = 0; j < allChips.length; j++) {
      allChips[j].classList.remove("active");
    }
    chip.classList.add("active");
    state.category = chip.getAttribute("data-cat");
    renderCatalog();
  });

  document.getElementById("pub-photo").addEventListener("change", function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    compressImageFile(file, 720, 0.72, function (err, compressedUrl) {
      if (err) return;
      state.pendingPhotoDataUrl = compressedUrl;
      var wrap = document.getElementById("pub-preview-wrap");
      var img = document.getElementById("pub-preview-img");
      img.src = compressedUrl;
      wrap.classList.remove("hidden");
    });
  });

  document.getElementById("publish-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = document.getElementById("publish-msg");

    if (!state.user) {
      msg.textContent = t("needLoginForAction");
      msg.classList.remove("hidden");
      openAuthModal();
      return;
    }

    var name = document.getElementById("pub-name").value.trim();
    var category = document.getElementById("pub-cat").value;
    var kilos = document.getElementById("pub-kilos").value.trim();
    var retail = parseFloat(document.getElementById("pub-retail").value) || 0;
    var wholesale = parseFloat(document.getElementById("pub-wholesale").value) || retail;
    var origin = document.getElementById("pub-origin").value.trim();
    var location = document.getElementById("pub-location").value.trim();
    var desc = document.getElementById("pub-desc").value.trim();
    var acceptTrueque = document.getElementById("pub-accept-trueque").checked;

    var newId = generateUniqueId("prod");
    var newQr = generateUniqueQrCodeForProduct(newId);
    var newQrUrl = buildProductShareUrl(newId);

    var newProduct = {
      id: newId,
      qrCode: newQr,
      qrUrl: newQrUrl,
      name: name,
      category: category,
      kilos: kilos,
      retail: retail,
      wholesale: wholesale,
      origin: origin,
      location: location,
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(location),
      acceptTrueque: acceptTrueque,
      producer: state.user.fullName,
      producerEmail: state.user.email,
      desc: desc,
      imageUrl: state.pendingPhotoDataUrl || ""
    };

    state.products.unshift(newProduct);
    state.pendingPhotoDataUrl = "";
    pushCloudProduct(newProduct);
    saveState(true);

    document.getElementById("publish-form").reset();
    document.getElementById("pub-preview-wrap").classList.add("hidden");
    msg.textContent = newQr;
    msg.classList.remove("hidden");

    renderCatalog();
    initTrueque();
    switchTab("catalog");
  });

  document.getElementById("catalog-grid").addEventListener("click", function (e) {
    var chatBtn = e.target.closest("[data-chat-prod]");
    if (chatBtn) {
      var chId = chatBtn.getAttribute("data-chat-prod");
      var chProd = state.products.find(function (item) { return item.id === chId; });
      if (chProd) chatWithSeller(chProd);
      return;
    }

    var speakBtn = e.target.closest("[data-speak-prod]");
    if (speakBtn) {
      var spId = speakBtn.getAttribute("data-speak-prod");
      var spProd = state.products.find(function (item) { return item.id === spId; });
      if (spProd) speakProductSlowly(spProd);
      return;
    }

    var detailBtn = e.target.closest("[data-open-prod]");
    if (detailBtn) {
      openProductDetail(detailBtn.getAttribute("data-open-prod"));
    }
  });

  document.getElementById("btn-close-detail").addEventListener("click", function () {
    if (typeof window.speechSynthesis !== "undefined") {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    document.getElementById("detail-modal").classList.add("hidden");
  });

  document.getElementById("trq-offer").addEventListener("change", calcTrueque);
  document.getElementById("trq-want").addEventListener("change", calcTrueque);
  document.getElementById("trq-qty").addEventListener("input", calcTrueque);

  document.getElementById("btn-new-dm").addEventListener("click", function () {
    if (!state.user) {
      openAuthModal();
      return;
    }
    var me = state.user.email.trim().toLowerCase();
    var peer = window.prompt("Email", me);
    if (!peer) return;
    var normPeer = peer.trim().toLowerCase();
    if (normPeer.indexOf("@") === -1) return;

    getOrCreateDirectChat(normPeer, normPeer === me ? (state.user.fullName || me) : normPeer, "", "", "");
    saveState(true);
    renderChats();
    var inp = document.getElementById("chat-input");
    if (inp) inp.focus();
  });

  document.getElementById("chat-rooms-list").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-chat-id]");
    if (!btn) return;
    state.activeChatId = btn.getAttribute("data-chat-id");
    saveState();
    renderChats();
  });

  document.getElementById("chat-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!state.user) {
      openAuthModal();
      return;
    }
    var inp = document.getElementById("chat-input");
    var txt = inp.value.trim();
    if (!txt) return;

    var chats = getVisiblePrivateChats();
    var activeChat = chats.find(function (c) { return c.id === state.activeChatId; }) || chats[0];
    if (!activeChat) {
      var me = state.user.email.trim().toLowerCase();
      activeChat = getOrCreateDirectChat(me, state.user.fullName || me, "", "", "");
    }

    activeChat.messages = activeChat.messages || [];
    activeChat.messages.push({
      id: generateUniqueId("msg"),
      sender: state.user.fullName || state.user.email,
      senderEmail: state.user.email.trim().toLowerCase(),
      text: txt,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });

    // Mantener la conversación más reciente arriba en la bandeja
    state.privateChats = [activeChat].concat(state.privateChats.filter(function (c) { return c.id !== activeChat.id; }));
    state.activeChatId = activeChat.id;

    pushCloudChat(activeChat);
    inp.value = "";
    saveState(true);
    renderChats();
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }

  document.getElementById("lang-select").value = state.lang;
  if (state.mode === "wholesale") {
    document.getElementById("btn-mode-wholesale").classList.add("active");
    document.getElementById("btn-mode-retail").classList.remove("active");
  }

  renderAll();
  hydrateFromCloud();

  var params = new URLSearchParams(window.location.search);
  var sharedProdId = params.get("producto");
  if (sharedProdId) {
    pendingSharedProdId = sharedProdId;
    openProductDetail(sharedProdId);
  }

  if (!state.termsAccepted) {
    openTermsModal();
  }
})();
