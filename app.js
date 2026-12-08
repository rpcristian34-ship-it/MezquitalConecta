// MEZQUITALCONECTA v7 - Universal (Móviles y Escritorio), 100% Multilingüe, Sin Datos de Prueba, URL/QR Únicos y Sincronización Firestore

// Si pegas aquí tu firebaseConfig real antes de subir a GitHub, TODOS los teléfonos y computadoras se conectarán automáticamente sin pedir configuración manual:
const DEFAULT_FIREBASE_CONFIG = null;

const i18n = {
  es: {
    offlineTag: "Sin Conexión (Caché Activa)",
    topBanner: "Valle del Mezquital, Hidalgo • Red Familiar y Comunitaria Sin Intermediarios",
    fontLabel: "Letra:",
    subtitle: "Catálogo Agrícola, Artesanal y Trueque 2.0",
    searchPlaceholder: "Buscar nopal, miel, bordado, ixtle...",
    navCatalog: "Catálogo",
    navChat: "Chats",
    publishBtn: "Publicar",
    voiceShort: "Voz",
    profileShort: "Perfil",
    navAccount: "Mi Cuenta",
    navRegister: "Registrarse",
    cloudBtnLocal: "Nube Local",
    cloudBtnActive: "Nube Activa",
    hero1Badge: "NATURALEZA Y COSECHA FAMILIAR",
    hero1Title: "Del Campo y la Naturaleza Directo a tu Hogar",
    hero1Desc: "Conecta de manera directa y segura con agricultores y familias productoras del Valle del Mezquital, sin intermediarios.",
    hero1Cta: "Ver Productos del Campo",
    openChatsCta: "Abrir Chats Directos",
    hero2Badge: "IDENTIDAD ARTESANAL Y COMUNITARIA",
    hero2Title: "Bordados, Fibras Naturales y Oficio Familiar",
    hero2Desc: "Apoya el trabajo de las familias de la región en Español, Hñähñu, Nañu o Náhuatl y acuerda entregas en puntos seguros.",
    hero2Cta: "Explorar Artesanías",
    hero3Badge: "TRUEQUE 2.0 • CHAT DE VOZ • MAPAS",
    hero3Title: "Intercambio Justo con Voz, Mapa y Lectura Familiar",
    hero3Desc: "Habla para buscar o chatear, escucha mensajes en voz alta, calcula equivalencias de trueque y comparte ubicación en Google Maps.",
    hero3Cta: "Calcular Trueque 2.0",
    seasonTitle: "Temporada y Cosecha Regional",
    seasonDesc: "Diciembre: Nopal verdura, maíz criollo, miel de mezquite, ayates de ixtle y textiles bordados.",
    barterCalcTitle: "Calculadora de Trueque 2.0",
    barterCalcDesc: "Equivalencias claras entre cosechas, artesanías e insumos agrícolas.",
    openBtn: "Abrir",
    voiceHelpTitle: "Chat por Voz y Lectura Familiar",
    voiceHelpDesc: "Dicta mensajes con el micrófono y escucha fichas o mensajes en voz alta con un toque.",
    catAll: "Todos",
    catFarm: "Productos del Campo",
    catCraft: "Artesanías y Textiles",
    catSupplies: "Insumos y Herramientas",
    filterBarter: "Solo con Trueque 2.0",
    emptyCatalogTitle: "Aún no hay productos publicados en esta categoría",
    emptyCatalogDesc: "Pulsa «Publicar» para agregar el primer producto real de tu comunidad.",
    waTitle: "Chats Comunitarios",
    waSubtitle: "Acuerdos directos, voz y ubicación",
    waSearchPlaceholder: "Buscar conversación o producto...",
    backCatalog: "Catálogo",
    selectChatTitle: "Selecciona un chat",
    selectChatSub: "Punto de encuentro y producto",
    shareMapBtn: "Mapa",
    closeDealBtn: "Trato",
    chatInputPlaceholder: "Escribe o dicta por voz tu mensaje...",
    chatActionBtn: "Chat",
    barterTag: "Trueque",
    barterBadge: "Trueque 2.0",
    saleModeLabel: "Modalidad:",
    saleTypeLabel: "Venta:",
    kiloPriceTag: "Precio por kilo:",
    wholesaleTag: "Mayoreo:",
    saleRetail: "Menudeo",
    saleWholesale: "Mayoreo",
    saleBoth: "Mayoreo y Menudeo",
    pubModalTitle: "Publicar Producto o Artesanía",
    pubCatLabel: "Categoría",
    pubFreshLabel: "Disponibilidad y Frescura",
    freshToday: "Cosechado Hoy",
    freshWeek: "Disponible esta semana",
    freshOrder: "Bajo pedido artesanal (3 días)",
    pubNameLabel: "Nombre del Producto",
    pubNamePh: "Ej. Nopal verdura limpio o Camino de mesa bordado",
    pubDescLabel: "Descripción (con dictado por voz)",
    pubDescPh: "Detalles de calidad, cosecha o tejido...",
    pubPricingHeader: "Modalidad, Presentación y Precios",
    pubSaleModeLabel: "Modalidad de Venta",
    pubUnitLabel: "Tipo de Venta / Presentación",
    pubPriceLabel: "Precio Unitario ($)",
    pubKiloPriceLabel: "Precio por Kilo ($/kg)",
    pubQtyLabel: "Cantidad Disponible",
    pubWholesalePriceLabel: "Precio Mayoreo Ref. ($)",
    pubWholesaleMinLabel: "Mínimo para Mayoreo",
    pubWholesaleMinPh: "Ej. 10 kg",
    pubLocLabel: "Comunidad / Punto Público de Encuentro",
    pubLocPh: "Ej. Progreso de Obregón, Hidalgo",
    pubBarterLabel: "Acepto Trueque 2.0 (Intercambio directo)",
    pubBarterPh: "¿Qué buscas a cambio?",
    pubImgLabel: "Fotografía del Producto (Obligatoria)",
    pubImgReady: "Fotografía optimizada y lista.",
    pubSubmitBtn: "Publicar en el Catálogo Comunitario",
    profModalTitle: "Perfil Comunitario y Cuenta",
    profDataLabel: "Datos del perfil y fotografía:",
    profSaveBtn: "Guardar Cambios",
    profDealsTitle: "Historial de Negociaciones Cerradas",
    profNoDeals: "Aún no tienes tratos registrados.",
    profLogoutBtn: "Cerrar Sesión",
    profLogoutConfirm: "¿Estás seguro de que deseas cerrar sesión en este dispositivo?",
    profLoggedOutAlert: "Has cerrado sesión correctamente.",
    profNotLoggedTitle: "Sesión no iniciada",
    profNotLoggedDesc: "Registra tu cuenta con un correo único para publicar productos, chatear y guardar tu historial.",
    profOpenRegBtn: "Registrarme / Iniciar Cuenta",
    barterModalTitle: "Calculadora de Trueque 2.0",
    barterModalDesc: "Calcula una equivalencia justa sin usar dinero según el valor de referencia en tianguis regionales del Valle del Mezquital.",
    barterOfferLabel: "Producto que ofreces:",
    barterSeekLabel: "Insumo o producto que buscas recibir:",
    barterResultLabel: "Equivalencia Sugerida:",
    calcOptNopal: "Nopal limpio ($25 / kg)",
    calcOptMiel: "Miel de mezquite ($130 / litro)",
    calcOptMaiz: "Maíz criollo ($18 / kg)",
    calcOptBordado: "Camino de mesa bordado ($480 / pza)",
    calcOptAbono: "Saco de abono orgánico ($50 / saco)",
    calcOptHilo: "Madeja de hilo algodón ($45 / pza)",
    calcOptFrijol: "Frijol bayo ($32 / kg)",
    calcOptAyate: "Ayate de ixtle ($220 / pza)",
    qrModalTitle: "Ficha QR para Tianguis",
    qrModalDesc: "Escanea en el punto de venta o tianguis para abrir directamente este producto.",
    qrUniqueUrlLabel: "Enlace único del producto:",
    copyLinkBtn: "Copiar Enlace Único",
    copiedLinkAlert: "Enlace único copiado al portapapeles.",
    sharedProductBadge: "Producto compartido mediante enlace directo / QR",
    closeSharedBannerBtn: "Ver todo el catálogo",
    revModalTitle: "Comentarios y Calificación",
    revFormLabel: "Califica este producto y el trato del productor o comprador:",
    revCommentPh: "Escribe tu comentario...",
    revSubmitBtn: "Publicar Reseña",
    revEmpty: "Aún no hay comentarios registrados para este producto.",
    regModalTitle: "Registro Obligatorio y Acuerdos Legales",
    regModalIntro: "Para publicar productos o enviar mensajes en el chat es obligatorio registrar tu cuenta con un correo electrónico único y aceptar los acuerdos legales.",
    regNameLabel: "Nombre Completo",
    regEmailLabel: "Correo Electrónico (Único, sin repetir)",
    regCommLabel: "Comunidad o Municipio en el Valle del Mezquital",
    regTermsBoxTitle: "Acuerdos Legales Comunitarios:",
    regTerm1: "Declaro que la información, precios, cantidades y fotografías que publique son verídicos y lícitos.",
    regTerm2: "Me comprometo a mantener un trato respetuoso y acordar entregas en lugares públicos seguros.",
    regTerm3: "Acepto la moderación automática por lenguaje ofensivo: 1ª falta = advertencia; reincidencia = bloqueo de 3 días.",
    regAcceptPrefix: "Acepto los acuerdos legales y los",
    regTermsLink: "Usos y Términos de Condiciones",
    regSubmitBtn: "Registrar Cuenta y Aceptar Acuerdos",
    termsModalTitle: "Usos y Términos de Condiciones",
    termsP1: "1. Registro Obligatorio y Correo Único: Cada cuenta debe registrarse con un correo electrónico válido sin duplicarse en el sistema.",
    termsP2: "2. Uso Comunitario Responsable: Enlace directo para productos del campo, artesanías, insumos y Trueque 2.0 en el Valle del Mezquital, Hidalgo.",
    termsP3: "3. Moderación de Lenguaje: 1ª falta = advertencia; reincidencia = bloqueo temporal de 3 días; tercera falta = expulsión de la cuenta.",
    termsP4: "4. Acuerdos Presenciales: Los acuerdos de compra o trueque se coordinan directamente entre las partes en puntos públicos seguros.",
    understoodBtn: "Entendido",
    cloudModalTitle: "Sincronización en la Nube (Todos los Dispositivos)",
    cloudModalDesc: "Pega aquí tu configuración gratuita de Firebase (Cloud Firestore) o fíjala en DEFAULT_FIREBASE_CONFIG dentro de app.js para que todos los teléfonos y computadoras sincronicen el catálogo, fotos, QR y correos registrados.",
    cloudInputLabel: "Objeto firebaseConfig (JSON o bloque JS):",
    cloudLocalOnlyBtn: "Usar solo este dispositivo",
    cloudSaveBtn: "Conectar y Sincronizar",
    alertInvalidEmail: "Ingresa un correo electrónico válido (ejemplo: usuario@dominio.com).",
    alertDuplicateEmail: "Este correo electrónico ya está registrado en el sistema. Usa otro correo distinto.",
    alertCompleteReg: "Completa tu nombre, correo único válido, comunidad y acepta los acuerdos legales.",
    alertRegSuccess: "¡Cuenta registrada correctamente! Tu sesión permanecerá guardada en este dispositivo.",
    alertImgRequired: "Es obligatorio adjuntar una fotografía del producto para publicarlo.",
    alertPublishedOk: "¡Publicación registrada en el catálogo!",
    alertDealSaved: "Trato guardado en el historial de tu cuenta.",
    units: { Kilos: "Kilos", Piezas: "Piezas", Litros: "Litros", Docenas: "Docenas", Cubetas: "Cubetas", Sacos: "Sacos", Manojos: "Manojos" },
    unitKilos: "Kilos",
    unitPiezas: "Piezas",
    unitDocenas: "Docenas",
    unitCubetas: "Cubetas",
    unitLitros: "Litros",
    unitSacos: "Sacos",
    unitManojos: "Manojos",
    freshnessMap: {
      "Cosechado Hoy": "Cosechado Hoy",
      "Disponible esta semana": "Disponible esta semana",
      "Bajo pedido artesanal (3 días)": "Bajo pedido artesanal (3 días)"
    }
  },
  oto: {
    offlineTag: "Hinto rä red (Guardado)",
    topBanner: "Ra B'atha rä Mezquital • Mäkä nt'ot'e dega yä familia",
    fontLabel: "Hñäni:",
    subtitle: "Nt'ot'e yä bohai, yä 'bëfi ne Üni",
    searchPlaceholder: "Honi nopal, m'ëfi, bordado, ixtle...",
    navCatalog: "Nt'ot'e",
    navChat: "Yä Chat",
    publishBtn: "Udi",
    voiceShort: "Hñä",
    profileShort: "Perfil",
    navAccount: "Mä Cuenta",
    navRegister: "Udi thuhu",
    cloudBtnLocal: "Nube Local",
    cloudBtnActive: "Nube Activa",
    hero1Badge: "RÄ 'MUI NE RÄ BOHAI",
    hero1Title: "Dega bohai ne rä 'mui asta rä nguu",
    hero1Desc: "Nthe̱wi ko yä 'bëfi ne yä familia dega B'atha rä Mezquital.",
    hero1Cta: "Hyandi nt'ot'e dega bohai",
    openChatsCta: "Xoki yä chat",
    hero2Badge: "YÄ 'BËFI YÄ 'YE̱ NE HNINI",
    hero2Title: "Yä bordado, ixtle ne 'bëfi dega familia",
    hero2Desc: "Maxts'i yä 'bëfi yä jä'i dega hnini ne hñäki habu̱ gi nthe̱wi.",
    hero2Cta: "Hyandi yä 'bëfi yä 'ye̱",
    hero3Badge: "ÜNI 2.0 • CHAT KO HÑÄ • MAPA",
    hero3Title: "Üni xänho ko hñä, mapa ne ñäni",
    hero3Desc: "Ñä ko rä hñä, oye yä män'a, pädi rä üni ne udi rä mapa.",
    hero3Cta: "Pädi rä Üni 2.0",
    seasonTitle: "¿Te di hoki rä pa ya?",
    seasonDesc: "Diciembre: Nopal, detha, m'ëfi, ayate ne bordado.",
    barterCalcTitle: "Pädi rä Üni (Trueque 2.0)",
    barterCalcDesc: "Pädi te gi üni ko ma'ra yä nt'ot'e dega bohai.",
    openBtn: "Xoki",
    voiceHelpTitle: "Chat ko hñä ne ñäni ko hñä",
    voiceHelpDesc: "Ñä ko rä micrófono ne oye yä män'a ko hñä.",
    catAll: "Gatho",
    catFarm: "Nt'ot'e dega Bohai",
    catCraft: "Yä 'Bëfi yä 'Ye̱",
    catSupplies: "Yä Herramienta",
    filterBarter: "Ho̱nse̱ ko Üni",
    emptyCatalogTitle: "Hinto nt'ot'e ha nuna categoría",
    emptyCatalogDesc: "Udi rä m'u̱i nt'ot'e ko «Udi».",
    waTitle: "Yä Chat dega Nthe̱wi",
    waSubtitle: "Ñä directo, hñä ne mapa",
    waSearchPlaceholder: "Honi chat o nt'ot'e...",
    backCatalog: "Nt'ot'e",
    selectChatTitle: "Huahni n'a rä chat",
    selectChatSub: "Hnini ne nt'ot'e",
    shareMapBtn: "Mapa",
    closeDealBtn: "Hñäki",
    chatInputPlaceholder: "Udi o ñä ko rä hñä...",
    chatActionBtn: "Chat",
    barterTag: "Üni",
    barterBadge: "Üni 2.0",
    saleModeLabel: "Hanja di pa:",
    saleTypeLabel: "Medida:",
    kiloPriceTag: "Bojä por kilo:",
    wholesaleTag: "Mayoreo:",
    saleRetail: "Menudeo",
    saleWholesale: "Mayoreo",
    saleBoth: "Mayoreo ne Menudeo",
    pubModalTitle: "Udi Nt'ot'e o 'Bëfi yä 'Ye̱",
    pubCatLabel: "Clase nt'ot'e",
    pubFreshLabel: "Hoki rä pa ya",
    freshToday: "Hoki ya",
    freshWeek: "Hoki nuna semana",
    freshOrder: "Hoki 3 pa",
    pubNameLabel: "Thuhu nt'ot'e",
    pubNamePh: "Thuhu rä nt'ot'e...",
    pubDescLabel: "Udi te di 'bu̱ (ko hñä)",
    pubDescPh: "Udi hanja 'bu̱ rä nt'ot'e...",
    pubPricingHeader: "Hanja di pa ne Bojä",
    pubSaleModeLabel: "Hanja di pa",
    pubUnitLabel: "Medida",
    pubPriceLabel: "Bojä ($)",
    pubKiloPriceLabel: "Bojä por Kilo ($/kg)",
    pubQtyLabel: "Cuanto",
    pubWholesalePriceLabel: "Bojä Mayoreo ($)",
    pubWholesaleMinLabel: "Mínimo Mayoreo",
    pubWholesaleMinPh: "10 kg",
    pubLocLabel: "Hnini habu̱ gi nthe̱wi",
    pubLocPh: "Progreso de Obregón, Hidalgo",
    pubBarterLabel: "Di üni ko Üni 2.0",
    pubBarterPh: "¿Te gi ne gi hä?",
    pubImgLabel: "Foto nt'ot'e (Obligatoria)",
    pubImgReady: "Foto lista pa gi udi.",
    pubSubmitBtn: "Udi ha rä Nt'ot'e",
    profModalTitle: "Perfil ne Cuenta",
    profDataLabel: "Datos dega perfil ne foto:",
    profSaveBtn: "K'uati",
    profDealsTitle: "Yä Trato xä Hñäki",
    profNoDeals: "Hinto trato ya.",
    profLogoutBtn: "Poni Cuenta (Cerrar Sesión)",
    profLogoutConfirm: "¿Gi ne gi poni dega mä cuenta ha nuna teléfono?",
    profLoggedOutAlert: "Xä poni dega cuenta.",
    profNotLoggedTitle: "Hinto sesión abierta",
    profNotLoggedDesc: "Udi ri thuhu ne ri correo pa gi udi nt'ot'e ne gi ñä ha chat.",
    profOpenRegBtn: "Udi Cuenta",
    barterModalTitle: "Pädi rä Üni (Trueque 2.0)",
    barterModalDesc: "Pädi cuanto gi üni ko ma'ra nt'ot'e dega hnini.",
    barterOfferLabel: "Nt'ot'e gi udi:",
    barterSeekLabel: "Nt'ot'e gi ne gi hä:",
    barterResultLabel: "Cuanto di üni:",
    calcOptNopal: "Nopal ($25 / kg)",
    calcOptMiel: "M'ëfi ($130 / litro)",
    calcOptMaiz: "Detha ($18 / kg)",
    calcOptBordado: "Bordado ($480 / pza)",
    calcOptAbono: "Abono ($50 / saco)",
    calcOptHilo: "Hilo ($45 / pza)",
    calcOptFrijol: "Jü ($32 / kg)",
    calcOptAyate: "Ayate ($220 / pza)",
    qrModalTitle: "Código QR dega Tianguis",
    qrModalDesc: "Escanea ha rä tianguis pa gi hyandi nuna nt'ot'e.",
    qrUniqueUrlLabel: "Enlace único dega nt'ot'e:",
    copyLinkBtn: "Copia Enlace",
    copiedLinkAlert: "Enlace copiado.",
    sharedProductBadge: "Nt'ot'e compartido ko enlace / QR",
    closeSharedBannerBtn: "Hyandi gatho",
    revModalTitle: "Yä män'a ne Estrellas",
    revFormLabel: "Udi hanja 'bu̱ rä nt'ot'e:",
    revCommentPh: "Udi ri män'a...",
    revSubmitBtn: "Udi Reseña",
    revEmpty: "Hinto män'a ya.",
    regModalTitle: "Udi Cuenta ne Acuerdos",
    regModalIntro: "Pa gi udi nt'ot'e o gi ñä ha chat, udi ri thuhu ne n'a correo único.",
    regNameLabel: "Thuhu Completo",
    regEmailLabel: "Correo Electrónico (Sin repetir)",
    regCommLabel: "Hnini ha rä B'atha rä Mezquital",
    regTermsBoxTitle: "Acuerdos dega Hnini:",
    regTerm1: "Di män'a ge rä nt'ot'e ne rä bojä xä mäkä.",
    regTerm2: "Di ñä ko respeto ha yä chat.",
    regTerm3: "Di pädi rä moderación dega hñä.",
    regAcceptPrefix: "Di pädi ne di hñäki yä",
    regTermsLink: "Usos y Términos",
    regSubmitBtn: "Udi Cuenta",
    termsModalTitle: "Usos y Términos",
    termsP1: "1. Correo único por cuenta.",
    termsP2: "2. Nt'ot'e xänho dega B'atha rä Mezquital.",
    termsP3: "3. Respeto ha yä chat.",
    termsP4: "4. Nthe̱wi directo habu̱ xänho.",
    understoodBtn: "Di pädi",
    cloudModalTitle: "Nube (Gatho yä Teléfonos)",
    cloudModalDesc: "Udi configuración Firebase pa gatho yä teléfonos.",
    cloudInputLabel: "firebaseConfig:",
    cloudLocalOnlyBtn: "Ho̱nse̱ nuna teléfono",
    cloudSaveBtn: "Conectar Nube",
    alertInvalidEmail: "Udi n'a correo válido.",
    alertDuplicateEmail: "Nuna correo ya 'bu̱i registrado. Huahni ma'na correo.",
    alertCompleteReg: "Udi gatho yä datos ne correo único.",
    alertRegSuccess: "¡Cuenta registrada!",
    alertImgRequired: "Udi n'a foto dega nt'ot'e.",
    alertPublishedOk: "¡Nt'ot'e publicado!",
    alertDealSaved: "Trato guardado.",
    units: { Kilos: "Kilos", Piezas: "Piezas", Litros: "Litros", Docenas: "Docenas", Cubetas: "Cubetas", Sacos: "Sacos", Manojos: "Manojos" },
    unitKilos: "Kilos",
    unitPiezas: "Piezas",
    unitDocenas: "Docenas",
    unitCubetas: "Cubetas",
    unitLitros: "Litros",
    unitSacos: "Sacos",
    unitManojos: "Manojos",
    freshnessMap: {
      "Cosechado Hoy": "Hoki ya",
      "Disponible esta semana": "Hoki nuna semana",
      "Bajo pedido artesanal (3 días)": "Hoki 3 pa"
    }
  },
  nanu: {
    offlineTag: "Nújuá internet (Guardado)",
    topBanner: "Nújuá Valle del Mezquital • Nt'ot'e dega yä jä'i",
    fontLabel: "Letra:",
    subtitle: "Nt'ot'e yä bohai, 'bëfi ne Üni",
    searchPlaceholder: "Honi nopal, m'ëfi, 'bëfi yä 'ye̱...",
    navCatalog: "Nt'ot'e",
    navChat: "Yä Chat",
    publishBtn: "Udi",
    voiceShort: "Voz",
    profileShort: "Perfil",
    navAccount: "Mä Cuenta",
    navRegister: "Registrarse",
    cloudBtnLocal: "Nube Local",
    cloudBtnActive: "Nube Activa",
    hero1Badge: "RÄ 'MUI NE RÄ BOHAI",
    hero1Title: "Dega bohai asta rä nguu dega familia",
    hero1Desc: "Nthe̱wi ko yä 'bëfi dega Valle del Mezquital sin intermediarios.",
    hero1Cta: "Nt'ot'e dega Bohai",
    openChatsCta: "Xoki yä Chat",
    hero2Badge: "YÄ 'BËFI YÄ 'YE̱",
    hero2Title: "Bordado, ixtle ne 'bëfi dega hnini",
    hero2Desc: "Maxts'i yä familia dega hnini ne hñäki habu̱ gi nthe̱wi.",
    hero2Cta: "Hyandi 'Bëfi yä 'Ye̱",
    hero3Badge: "ÜNI 2.0 • VOZ • MAPA",
    hero3Title: "Üni justo ko voz ne mapa",
    hero3Desc: "Ñä ko voz, oye män'a, pädi üni ne udi Google Maps.",
    hero3Cta: "Calculadora Üni 2.0",
    seasonTitle: "Cosecha dega temporada",
    seasonDesc: "Diciembre: Nopal, maíz criollo, miel, ixtle ne bordado.",
    barterCalcTitle: "Calculadora Üni 2.0",
    barterCalcDesc: "Equivalencia justa entre nt'ot'e ne insumos.",
    openBtn: "Xoki",
    voiceHelpTitle: "Chat ko voz ne lectura",
    voiceHelpDesc: "Dicta män'a ko micrófono ne oye ko hñä.",
    catAll: "Gatho",
    catFarm: "Nt'ot'e dega Bohai",
    catCraft: "Yä 'Bëfi yä 'Ye̱",
    catSupplies: "Insumos",
    filterBarter: "Solo Üni 2.0",
    emptyCatalogTitle: "Hinto nt'ot'e ha nuna categoría",
    emptyCatalogDesc: "Udi nt'ot'e ko «Udi».",
    waTitle: "Chats Comunitarios",
    waSubtitle: "Acuerdo directo, voz ne mapa",
    waSearchPlaceholder: "Honi chat o nt'ot'e...",
    backCatalog: "Nt'ot'e",
    selectChatTitle: "Huahni chat",
    selectChatSub: "Hnini ne nt'ot'e",
    shareMapBtn: "Mapa",
    closeDealBtn: "Trato",
    chatInputPlaceholder: "Escribe o dicta ko voz...",
    chatActionBtn: "Chat",
    barterTag: "Üni",
    barterBadge: "Üni 2.0",
    saleModeLabel: "Modalidad:",
    saleTypeLabel: "Venta:",
    kiloPriceTag: "Precio por kilo:",
    wholesaleTag: "Mayoreo:",
    saleRetail: "Menudeo",
    saleWholesale: "Mayoreo",
    saleBoth: "Mayoreo ne Menudeo",
    pubModalTitle: "Udi Nt'ot'e o 'Bëfi",
    pubCatLabel: "Categoría",
    pubFreshLabel: "Disponibilidad",
    freshToday: "Cosechado Hoy",
    freshWeek: "Esta semana",
    freshOrder: "Bajo pedido (3 días)",
    pubNameLabel: "Nombre nt'ot'e",
    pubNamePh: "Nombre nt'ot'e...",
    pubDescLabel: "Descripción (ko voz)",
    pubDescPh: "Detalles...",
    pubPricingHeader: "Modalidad ne Precios",
    pubSaleModeLabel: "Modalidad",
    pubUnitLabel: "Unidad",
    pubPriceLabel: "Precio ($)",
    pubKiloPriceLabel: "Precio Kilo ($/kg)",
    pubQtyLabel: "Cantidad",
    pubWholesalePriceLabel: "Precio Mayoreo ($)",
    pubWholesaleMinLabel: "Mínimo Mayoreo",
    pubWholesaleMinPh: "10 kg",
    pubLocLabel: "Comunidad / Punto",
    pubLocPh: "Progreso de Obregón, Hidalgo",
    pubBarterLabel: "Acepto Üni 2.0",
    pubBarterPh: "¿Te gi busca?",
    pubImgLabel: "Foto nt'ot'e (Obligatoria)",
    pubImgReady: "Foto lista.",
    pubSubmitBtn: "Publicar ha Nt'ot'e",
    profModalTitle: "Perfil ne Cuenta",
    profDataLabel: "Datos perfil ne foto:",
    profSaveBtn: "Guardar",
    profDealsTitle: "Historial Tratos",
    profNoDeals: "Hinto tratos.",
    profLogoutBtn: "Cerrar Sesión",
    profLogoutConfirm: "¿Seguro gi cerrar sesión?",
    profLoggedOutAlert: "Sesión cerrada.",
    profNotLoggedTitle: "Sin sesión",
    profNotLoggedDesc: "Registra cuenta ko correo único.",
    profOpenRegBtn: "Registrar Cuenta",
    barterModalTitle: "Calculadora Üni 2.0",
    barterModalDesc: "Equivalencia justa entre productos.",
    barterOfferLabel: "Producto gi ofreces:",
    barterSeekLabel: "Insumo gi buscas:",
    barterResultLabel: "Equivalencia:",
    calcOptNopal: "Nopal ($25 / kg)",
    calcOptMiel: "Miel ($130 / litro)",
    calcOptMaiz: "Maíz ($18 / kg)",
    calcOptBordado: "Bordado ($480 / pza)",
    calcOptAbono: "Abono ($50 / saco)",
    calcOptHilo: "Hilo ($45 / pza)",
    calcOptFrijol: "Frijol ($32 / kg)",
    calcOptAyate: "Ayate ($220 / pza)",
    qrModalTitle: "Código QR Tianguis",
    qrModalDesc: "Escanea pa hyandi datos.",
    qrUniqueUrlLabel: "Enlace único:",
    copyLinkBtn: "Copiar Enlace",
    copiedLinkAlert: "Enlace copiado.",
    sharedProductBadge: "Producto compartido ko enlace / QR",
    closeSharedBannerBtn: "Ver todo",
    revModalTitle: "Comentarios ne Estrellas",
    revFormLabel: "Califica este producto:",
    revCommentPh: "Comentario...",
    revSubmitBtn: "Publicar Reseña",
    revEmpty: "Hinto comentarios.",
    regModalTitle: "Registro Obligatorio",
    regModalIntro: "Registra cuenta ko correo único.",
    regNameLabel: "Nombre Completo",
    regEmailLabel: "Correo Electrónico (Sin repetir)",
    regCommLabel: "Comunidad",
    regTermsBoxTitle: "Acuerdos:",
    regTerm1: "Datos verídicos.",
    regTerm2: "Respeto ha chat.",
    regTerm3: "Moderación automática.",
    regAcceptPrefix: "Acepto",
    regTermsLink: "Usos y Términos",
    regSubmitBtn: "Registrar Cuenta",
    termsModalTitle: "Usos y Términos",
    termsP1: "1. Correo único.",
    termsP2: "2. Uso comunitario.",
    termsP3: "3. Moderación.",
    termsP4: "4. Acuerdos seguros.",
    understoodBtn: "Entendido",
    cloudModalTitle: "Nube (Todos los Teléfonos)",
    cloudModalDesc: "Pega configuración Firebase.",
    cloudInputLabel: "firebaseConfig:",
    cloudLocalOnlyBtn: "Solo este dispositivo",
    cloudSaveBtn: "Conectar Nube",
    alertInvalidEmail: "Correo inválido.",
    alertDuplicateEmail: "Este correo ya está registrado.",
    alertCompleteReg: "Completa todos los datos.",
    alertRegSuccess: "¡Cuenta registrada!",
    alertImgRequired: "Foto obligatoria.",
    alertPublishedOk: "¡Publicado!",
    alertDealSaved: "Trato guardado.",
    units: { Kilos: "Kilos", Piezas: "Piezas", Litros: "Litros", Docenas: "Docenas", Cubetas: "Cubetas", Sacos: "Sacos", Manojos: "Manojos" },
    unitKilos: "Kilos",
    unitPiezas: "Piezas",
    unitDocenas: "Docenas",
    unitCubetas: "Cubetas",
    unitLitros: "Litros",
    unitSacos: "Sacos",
    unitManojos: "Manojos",
    freshnessMap: {
      "Cosechado Hoy": "Cosechado Hoy",
      "Disponible esta semana": "Esta semana",
      "Bajo pedido artesanal (3 días)": "Bajo pedido (3 días)"
    }
  },
  nah: {
    offlineTag: "Amo onka internet (Tlatlalilli)",
    topBanner: "Valle del Mezquital, Hidalgo • Tequitiliztli ica nochi calpan",
    fontLabel: "Tlajkuilolli:",
    subtitle: "Tlamanalli tlalli, tlahcuilolli huan Trueque 2.0",
    searchPlaceholder: "Xitemoa nopal, melli, ixtle, tlahcuilolli...",
    navCatalog: "Tlamanalli",
    navChat: "Monotzalli",
    publishBtn: "Tlapoua",
    voiceShort: "Tlajtolli",
    profileShort: "Tlacatl",
    navAccount: "Nocuenta",
    navRegister: "Ximotlacuilo",
    cloudBtnLocal: "Mixtli Local",
    cloudBtnActive: "Mixtli Activo",
    hero1Badge: "TLALLI HUAN TONALTIN",
    hero1Title: "Ica tlalli huan tonalli ixpan mochan",
    hero1Desc: "Ximonotza ica tlachihuani ipan Valle del Mezquital.",
    hero1Cta: "Xiquitta Tlamanalli Tlalli",
    openChatsCta: "Xitlapoua Monotzalli",
    hero2Badge: "TLACHIHUALLI ICA MAITL",
    hero2Title: "Tlahcuilolli, ixtle huan tequitiliztli",
    hero2Desc: "Xipalehui calpan tlachihuani ipan Español, Hñähñu, Nañu o Náhuatl.",
    hero2Cta: "Xiquitta Tlachihualli",
    hero3Badge: "TRUEQUE 2.0 • TLAJTOLLI • MAPA",
    hero3Title: "Patlaliztli ica tlajtolli huan mapa",
    hero3Desc: "Xitlahua ica micrófono, xicaki tlajtolli huan ximopatlali.",
    hero3Cta: "Tlapouhqui Trueque 2.0",
    seasonTitle: "Tlaxcaliliztli ipan tonalli",
    seasonDesc: "Diciembre: Nopal, cintli, melli, ixtle huan tlahcuilolli.",
    barterCalcTitle: "Tlapouhqui Trueque 2.0",
    barterCalcDesc: "Ximopatlali ica tlamanalli huan tequitiliztli.",
    openBtn: "Xitlapoua",
    voiceHelpTitle: "Monotzalli ica tlajtolli",
    voiceHelpDesc: "Xitlahua ica micrófono huan xicaki tlajtolli.",
    catAll: "Nochi",
    catFarm: "Tlamanalli Tlalli",
    catCraft: "Tlachihualli Maitl",
    catSupplies: "Tequitiliztli",
    filterBarter: "San Trueque 2.0",
    emptyCatalogTitle: "Ayamo onka tlamanalli nican",
    emptyCatalogDesc: "Xitlapoua tlamanalli ica «Tlapoua».",
    waTitle: "Monotzalli Calpan",
    waSubtitle: "Monotzalli, tlajtolli huan mapa",
    waSearchPlaceholder: "Xitemoa monotzalli o tlamanalli...",
    backCatalog: "Tlamanalli",
    selectChatTitle: "Xipejpena monotzalli",
    selectChatSub: "Calpan huan tlamanalli",
    shareMapBtn: "Mapa",
    closeDealBtn: "Monotzalli",
    chatInputPlaceholder: "Xitlajkuilo o xitlahua...",
    chatActionBtn: "Chat",
    barterTag: "Trueque",
    barterBadge: "Trueque 2.0",
    saleModeLabel: "Tlamantli:",
    saleTypeLabel: "Tamachihualiztli:",
    kiloPriceTag: "Patlaliztli kilo:",
    wholesaleTag: "Mayoreo:",
    saleRetail: "Menudeo",
    saleWholesale: "Mayoreo",
    saleBoth: "Mayoreo huan Menudeo",
    pubModalTitle: "Tlapoua Tlamanalli o Tlachihualli",
    pubCatLabel: "Tlamantli",
    pubFreshLabel: "Tlaxcaliliztli",
    freshToday: "Axcan tlaxcalilli",
    freshWeek: "Inin semana",
    freshOrder: "Ipan 3 tonalli",
    pubNameLabel: "Tlamanalli itoca",
    pubNamePh: "Tlamanalli itoca...",
    pubDescLabel: "Tlajtolli (ica micrófono)",
    pubDescPh: "Tlajtolli...",
    pubPricingHeader: "Tamachihualiztli huan Patlaliztli",
    pubSaleModeLabel: "Tlamantli",
    pubUnitLabel: "Tamachihualiztli",
    pubPriceLabel: "Patlaliztli ($)",
    pubKiloPriceLabel: "Patlaliztli Kilo ($/kg)",
    pubQtyLabel: "Cuanto",
    pubWholesalePriceLabel: "Mayoreo ($)",
    pubWholesaleMinLabel: "Mínimo Mayoreo",
    pubWholesaleMinPh: "10 kg",
    pubLocLabel: "Calpan / Monotzalli",
    pubLocPh: "Progreso de Obregón, Hidalgo",
    pubBarterLabel: "Nicnequi Trueque 2.0",
    pubBarterPh: "¿Tlen ticnequi?",
    pubImgLabel: "Ixtlahuatl tlamanalli (Monequi)",
    pubImgReady: "Ixtlahuatl cuali.",
    pubSubmitBtn: "Tlapoua ipan Tlamanalli",
    profModalTitle: "Tlacatl huan Cuenta",
    profDataLabel: "Tlacatl huan ixtlahuatl:",
    profSaveBtn: "Xictlali",
    profDealsTitle: "Monotzalli Tlamantli",
    profNoDeals: "Ayamo onka.",
    profLogoutBtn: "Xiquiza Cuenta (Cerrar Sesión)",
    profLogoutConfirm: "¿Ticnequi tiquizaz ipan mocuenta?",
    profLoggedOutAlert: "Otiquiz ipan mocuenta.",
    profNotLoggedTitle: "Amo onka cuenta",
    profNotLoggedDesc: "Ximotlacuilo ica mocorreo.",
    profOpenRegBtn: "Ximotlacuilo",
    barterModalTitle: "Tlapouhqui Trueque 2.0",
    barterModalDesc: "Ximopatlali ica tlamanalli.",
    barterOfferLabel: "Tlamanalli tictemaca:",
    barterSeekLabel: "Tlamanalli tiquita:",
    barterResultLabel: "Patlaliztli:",
    calcOptNopal: "Nopal ($25 / kg)",
    calcOptMiel: "Melli ($130 / litro)",
    calcOptMaiz: "Cintli ($18 / kg)",
    calcOptBordado: "Tlahcuilolli ($480 / pza)",
    calcOptAbono: "Abono ($50 / saco)",
    calcOptHilo: "Icxotl ($45 / pza)",
    calcOptFrijol: "Etl ($32 / kg)",
    calcOptAyate: "Ayate ($220 / pza)",
    qrModalTitle: "Código QR Tianguis",
    qrModalDesc: "Xiquitta ipan tianguis.",
    qrUniqueUrlLabel: "Enlace único:",
    copyLinkBtn: "Xiccopiar Enlace",
    copiedLinkAlert: "Enlace copiado.",
    sharedProductBadge: "Tlamanalli ica enlace / QR",
    closeSharedBannerBtn: "Xiquitta nochi",
    revModalTitle: "Tlajtolli huan Citlalimeh",
    revFormLabel: "Xiquitta inin tlamanalli:",
    revCommentPh: "Xitlajkuilo...",
    revSubmitBtn: "Tlapoua Tlajtolli",
    revEmpty: "Ayamo onka tlajtolli.",
    regModalTitle: "Ximotlacuilo",
    regModalIntro: "Ximotlacuilo ica mocorreo único.",
    regNameLabel: "Motoca",
    regEmailLabel: "Correo Electrónico",
    regCommLabel: "Calpan",
    regTermsBoxTitle: "Tlanahuatilli:",
    regTerm1: "Melahuac tlajtolli.",
    regTerm2: "Tlamachtiliztli ipan monotzalli.",
    regTerm3: "Moderación.",
    regAcceptPrefix: "Nicnequi",
    regTermsLink: "Usos y Términos",
    regSubmitBtn: "Ximotlacuilo",
    termsModalTitle: "Usos y Términos",
    termsP1: "1. Correo único.",
    termsP2: "2. Tequitiliztli calpan.",
    termsP3: "3. Moderación.",
    termsP4: "4. Monotzalli cuali.",
    understoodBtn: "Nicmati",
    cloudModalTitle: "Mixtli (Nochi Teléfonos)",
    cloudModalDesc: "Xictlali Firebase.",
    cloudInputLabel: "firebaseConfig:",
    cloudLocalOnlyBtn: "San nican",
    cloudSaveBtn: "Conectar Mixtli",
    alertInvalidEmail: "Correo amo cuali.",
    alertDuplicateEmail: "Inin correo ya onka. Xictlali ocse.",
    alertCompleteReg: "Xictlali nochi.",
    alertRegSuccess: "¡Cuenta registrada!",
    alertImgRequired: "Monequi ixtlahuatl.",
    alertPublishedOk: "¡Tlapoualli!",
    alertDealSaved: "Monotzalli tlatlalilli.",
    units: { Kilos: "Kilos", Piezas: "Piezas", Litros: "Litros", Docenas: "Docenas", Cubetas: "Cubetas", Sacos: "Sacos", Manojos: "Manojos" },
    unitKilos: "Kilos",
    unitPiezas: "Piezas",
    unitDocenas: "Docenas",
    unitCubetas: "Cubetas",
    unitLitros: "Litros",
    unitSacos: "Sacos",
    unitManojos: "Manojos",
    freshnessMap: {
      "Cosechado Hoy": "Axcan tlaxcalilli",
      "Disponible esta semana": "Inin semana",
      "Bajo pedido artesanal (3 días)": "Ipan 3 tonalli"
    }
  }
};

let currentLang = localStorage.getItem("mc_lang_v7") || "es";
let currentCategory = "todos";
let heroIndex = 0;
let baseFontSize = 16;
let activeChatProductId = null;
let activeReviewProductId = null;
let uploadedBase64 = "";
let currentQrShareUrl = "";
let highlightedProductId = null;

// Arranca sin productos falsos de prueba: solo productos reales creados y sincronizados
let products = JSON.parse(localStorage.getItem("mc_products_v7")) || [];
let registeredEmails = JSON.parse(localStorage.getItem("mc_emails_v7")) || [];

function t(key) {
  const dict = i18n[currentLang] || i18n.es;
  return dict[key] !== undefined ? dict[key] : (i18n.es[key] || key);
}

function normalizeEmail(email) {
  return (email || "").trim().toLowerCase();
}

function isValidEmailFormat(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizeEmail(email));
}

function buildProductUniqueUrl(productId) {
  const baseUrl = window.location.origin + window.location.pathname;
  return `${baseUrl}?producto=${encodeURIComponent(productId)}`;
}

function generateUniqueProductId() {
  const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `MC-${Date.now()}-${rand}`;
}

const BANNED_STEMS = [
  "pendej", "idiot", "imbecil", "estupid", "mierd", "cabron", "put",
  "verg", "ching", "maldit", "perr", "zorr", "culer", "mamad", "pinch",
  "babos", "tarad", "mens", "jodid", "caraj"
];

let moderationState = JSON.parse(localStorage.getItem("mc_moderation_v12")) || {
  infractions: 0,
  warnings: 0,
  blockedUntil: 0,
  expelled: false,
  isAdmin: false
};

function normalizeObfuscatedText(text) {
  const leetMap = {
    "0": "o", "1": "i", "!": "i", "|": "i", "3": "e", "4": "a", "@": "a",
    "5": "s", "$": "s", "7": "t", "+": "t", "8": "b", "9": "g"
  };
  const base = (text || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  let mapped = "";
  for (const ch of base) mapped += leetMap[ch] || ch;
  const lettersOnly = mapped.replace(/[^a-z0-9]+/g, " ").replace(/([a-z])+/g, "$1");
  const compactNoSpaces = mapped.replace(/[^a-z0-9]/g, "").replace(/([a-z])+/g, "$1");
  return { spaced: lettersOnly, compact: compactNoSpaces };
}

function hasBadWords(text) {
  const { spaced, compact } = normalizeObfuscatedText(text);
  const words = spaced.split(/\s+/).filter(Boolean);
  return BANNED_STEMS.some(stem => {
    const cleanStem = stem.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/([a-z])+/g, "$1");
    return words.some(w => w.startsWith(cleanStem)) || compact.includes(cleanStem);
  });
}

function showModerationDialog({ badge, title, heading, description, detailHtml }) {
  const badgeEl = document.getElementById("modLevelBadge");
  const titleEl = document.getElementById("modModalTitle");
  const headingEl = document.getElementById("modHeading");
  const descEl = document.getElementById("modDescription");
  const detailEl = document.getElementById("modDetailBox");
  if (badgeEl) badgeEl.textContent = badge;
  if (titleEl) titleEl.textContent = title;
  if (headingEl) headingEl.textContent = heading;
  if (descEl) descEl.textContent = description;
  if (detailEl) detailEl.innerHTML = detailHtml;
  openModal("moderationAlertModal");
}

function saveModerationState() {
  localStorage.setItem("mc_moderation_v12", JSON.stringify(moderationState));
}

function isUserBlockedFor3Days() {
  if (moderationState && moderationState.isAdmin) return false;
  if (moderationState && moderationState.expelled) {
    showModerationDialog({
      badge: "Expulsado",
      title: "Acceso Denegado",
      heading: "Cuenta expulsada",
      description: "Reincidencia en lenguaje ofensivo.",
      detailHtml: ""
    });
    return true;
  }
  const now = Date.now();
  if (moderationState.blockedUntil && now < moderationState.blockedUntil) {
    const remainingHours = Math.ceil((moderationState.blockedUntil - now) / (1000 * 60 * 60));
    showModerationDialog({
      badge: "Bloqueo 3 Días",
      title: "Restricción Temporal",
      heading: "Bloqueo activo de 3 días",
      description: "No puedes publicar ni chatear temporalmente.",
      detailHtml: `<div>• ~${remainingHours} h</div>`
    });
    return true;
  }
  return false;
}

function registerBadWordInfraction() {
  if (moderationState && moderationState.isAdmin) return false;
  const now = Date.now();
  const wasBlocked = Boolean(moderationState.blockedUntil && now < moderationState.blockedUntil);
  moderationState.infractions = (moderationState.infractions || 0) + 1;
  if (wasBlocked || moderationState.infractions >= 3) {
    moderationState.expelled = true;
    moderationState.blockedUntil = now + (3 * 24 * 60 * 60 * 1000);
    saveModerationState();
    showModerationDialog({ badge: "Expulsión", title: "Cuenta Expulsada", heading: "Sanción máxima aplicada", description: "Acceso deshabilitado.", detailHtml: "" });
    return true;
  }
  if (moderationState.infractions === 2) {
    moderationState.blockedUntil = now + (3 * 24 * 60 * 60 * 1000);
    saveModerationState();
    showModerationDialog({ badge: "Bloqueo 3 Días", title: "Sanción 3 Días", heading: "Bloqueo de 3 días activado", description: "Reincidencia detectada.", detailHtml: "" });
    return true;
  }
  moderationState.warnings = 1;
  saveModerationState();
  showModerationDialog({ badge: "Advertencia 1/2", title: "Advertencia", heading: "Lenguaje ofensivo bloqueado", description: "Siguiente falta: bloqueo de 3 días.", detailHtml: "" });
  return true;
}

let currentUser = JSON.parse(localStorage.getItem("mc_user_v7")) || {
  name: "",
  email: "",
  community: "",
  role: "Productor / Artesano",
  authMethod: "",
  registered: false,
  acceptedTerms: false,
  verified: false,
  avatar: ""
};

function updateNavAccountLabel() {
  const navEl = document.getElementById("navUserName");
  if (!navEl) return;
  if (currentUser && currentUser.registered && currentUser.name) {
    navEl.textContent = currentUser.name.split(" ")[0];
  } else {
    navEl.textContent = t("navRegister");
  }
}

function ensureRegisteredAccount() {
  if (isUserBlockedFor3Days()) return false;
  if (!currentUser || !currentUser.registered || !isValidEmailFormat(currentUser.email) || !currentUser.acceptedTerms) {
    document.getElementById("regFullName").value = currentUser?.name || "";
    document.getElementById("regEmail").value = currentUser?.email || "";
    document.getElementById("regCommunity").value = currentUser?.community || "";
    document.getElementById("regAcceptTermsCheck").checked = Boolean(currentUser?.acceptedTerms);
    openModal("registerAccountModal");
    return false;
  }
  return true;
}

function isEmailAlreadyTaken(emailToCheck) {
  const target = normalizeEmail(emailToCheck);
  if (!target) return false;
  const inRegistry = registeredEmails.some(e => normalizeEmail(e) === target);
  const inProducts = products.some(p => normalizeEmail(p.sellerEmail) === target);
  return inRegistry || inProducts;
}

function completeAccountRegistration(e) {
  e.preventDefault();
  if (isUserBlockedFor3Days()) return;
  const fullName = document.getElementById("regFullName").value.trim();
  const rawEmail = document.getElementById("regEmail").value.trim();
  const normEmail = normalizeEmail(rawEmail);
  const community = document.getElementById("regCommunity").value.trim();
  const accepted = document.getElementById("regAcceptTermsCheck").checked;

  if (!fullName || !community || !accepted) {
    alert(t("alertCompleteReg"));
    return;
  }
  if (!isValidEmailFormat(normEmail)) {
    alert(t("alertInvalidEmail"));
    return;
  }
  if (isEmailAlreadyTaken(normEmail)) {
    alert(t("alertDuplicateEmail"));
    return;
  }

  registeredEmails.push(normEmail);
  currentUser = {
    ...currentUser,
    name: fullName,
    email: normEmail,
    community,
    acceptedTerms: true,
    registered: true,
    verified: true,
    authMethod: normEmail
  };

  updateNavAccountLabel();
  saveAll();
  closeModal("registerAccountModal");
  alert(t("alertRegSuccess"));
}

function logoutCurrentSession() {
  if (!confirm(t("profLogoutConfirm"))) return;
  currentUser = {
    name: "",
    email: "",
    community: "",
    role: "Productor / Artesano",
    authMethod: "",
    registered: false,
    acceptedTerms: false,
    verified: false,
    avatar: ""
  };
  localStorage.removeItem("mc_user_v7");
  updateNavAccountLabel();
  closeModal("profileModal");
  alert(t("profLoggedOutAlert"));
}

let partnerLang = localStorage.getItem("mc_partner_lang_v7") || "oto";
let chats = JSON.parse(localStorage.getItem("mc_chats_v7")) || {};
let dealsHistory = JSON.parse(localStorage.getItem("mc_deals_v7")) || [];

const wordLexicon = {
  hola: { es: "hola", oto: "xänho", nanu: "xänho", nah: "niltze" },
  adios: { es: "adiós", oto: "hasta ma'ra", nanu: "hasta ma'ra", nah: "timottaseh" },
  gracias: { es: "gracias", oto: "jamädi", nanu: "jamädi", nah: "tlazohcamati" },
  si: { es: "sí", oto: "hä", nanu: "hä", nah: "quema" },
  no: { es: "no", oto: "hinto", nanu: "hinto", nah: "amo" },
  cuanto: { es: "cuánto", oto: "cuanto", nanu: "cuanto", nah: "cuanto" },
  precio: { es: "precio", oto: "bojä", nanu: "bojä", nah: "patlaliztli" },
  nopal: { es: "nopal", oto: "nopal", nanu: "nopal", nah: "nopal" },
  miel: { es: "miel", oto: "m'ëfi", nanu: "miel", nah: "melli" },
  maiz: { es: "maíz", oto: "detha", nanu: "maíz", nah: "cintli" },
  agua: { es: "agua", oto: "dehe", nanu: "dehe", nah: "atl" }
};

function normalizeWord(w) {
  return w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function translateChatMessage(msg, targetLang) {
  const sourceLang = msg.sourceLang || "es";
  const rawText = msg.text || "";
  if (!targetLang || sourceLang === targetLang) {
    return { displayText: rawText, isTranslated: false };
  }
  let changedAny = false;
  const translatedTokens = rawText.split(/(\s+)/).map(token => {
    const match = token.match(/^([^a-zA-ZñÑáéíóúÁÉÍÓÚäëïöüÄËÏÖÜ'’]+)?([a-zA-ZñÑáéíóúÁÉÍÓÚäëïöüÄËÏÖÜ'’]+)([^a-zA-ZñÑáéíóúÁÉÍÓÚäëïöüÄËÏÖÜ'’]+)?$/);
    if (!match) return token;
    const [, lead = "", word, trail = ""] = match;
    const norm = normalizeWord(word);
    if (wordLexicon[norm] && wordLexicon[norm][targetLang]) {
      changedAny = true;
      let out = wordLexicon[norm][targetLang];
      if (word[0] === word[0].toUpperCase()) out = out.charAt(0).toUpperCase() + out.slice(1);
      return `${lead}${out}${trail}`;
    }
    return token;
  });
  return { displayText: changedAny ? translatedTokens.join("") : rawText, isTranslated: changedAny };
}

function setPartnerLanguage(langCode) {
  partnerLang = i18n[langCode] ? langCode : "oto";
  localStorage.setItem("mc_partner_lang_v7", partnerLang);
  renderWhatsAppSidebar();
  renderWhatsAppConversation();
}

function getLocalizedProduct(p) {
  const dict = i18n[currentLang] || i18n.es;
  const unitText = (dict.units && dict.units[p.unit]) || p.unit;
  const freshText = (dict.freshnessMap && dict.freshnessMap[p.freshness]) || p.freshness;
  return { ...p, unitText, freshText };
}

function saveAll() {
  localStorage.setItem("mc_lang_v7", currentLang);
  localStorage.setItem("mc_products_v7", JSON.stringify(products));
  localStorage.setItem("mc_emails_v7", JSON.stringify(registeredEmails));
  localStorage.setItem("mc_user_v7", JSON.stringify(currentUser));
  localStorage.setItem("mc_chats_v7", JSON.stringify(chats));
  localStorage.setItem("mc_deals_v7", JSON.stringify(dealsHistory));
  updateChatBadge();
  if (typeof pushStateToCloud === "function") {
    pushStateToCloud();
  }
}

function applyTranslations(langCode) {
  currentLang = i18n[langCode] ? langCode : "es";
  const dict = i18n[currentLang];
  const selectEl = document.getElementById("langSelect");
  if (selectEl && selectEl.value !== currentLang) selectEl.value = currentLang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });

  updateNavAccountLabel();
  updateCloudBadgeUi(Boolean(cloudDb));
  calculateBarter();
  saveAll();
  renderSharedProductBanner();
  renderCatalog();
  if (!document.getElementById("whatsappChatView").classList.contains("hidden")) {
    renderWhatsAppSidebar();
    renderWhatsAppConversation();
  }
}

function switchView(view) {
  const catView = document.getElementById("catalogView");
  const waView = document.getElementById("whatsappChatView");
  if (view === "chat") {
    catView.classList.add("hidden");
    waView.classList.remove("hidden");
    renderWhatsAppSidebar();
    renderWhatsAppConversation();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    waView.classList.add("hidden");
    catView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function openProductChat(productId) {
  if (!ensureRegisteredAccount()) return;
  activeChatProductId = productId;
  const raw = products.find(item => item.id === productId);
  if (!raw) return;
  const p = getLocalizedProduct(raw);
  if (!chats[productId]) {
    chats[productId] = [
      { sender: p.seller, sourceLang: "es", text: `${p.seller} • ${p.title} (${p.community})`, time: "Ahora" }
    ];
  }
  saveAll();
  switchView("chat");
  if (window.innerWidth < 768) {
    document.getElementById("waSidebar").classList.add("hidden");
    document.getElementById("waConversationPane").classList.remove("hidden");
    document.getElementById("waConversationPane").classList.add("flex");
  }
}

function backToWaListMobile() {
  document.getElementById("waSidebar").classList.remove("hidden");
  document.getElementById("waConversationPane").classList.add("hidden");
  document.getElementById("waConversationPane").classList.remove("flex");
}

function selectWaConversation(productId) {
  activeChatProductId = productId;
  renderWhatsAppSidebar();
  renderWhatsAppConversation();
  if (window.innerWidth < 768) {
    document.getElementById("waSidebar").classList.add("hidden");
    document.getElementById("waConversationPane").classList.remove("hidden");
    document.getElementById("waConversationPane").classList.add("flex");
  }
}

function renderWhatsAppSidebar() {
  const listEl = document.getElementById("waChatList");
  if (!listEl) return;
  const filterQ = (document.getElementById("waSearchInput")?.value || "").toLowerCase();
  const chatIds = Array.from(new Set([...Object.keys(chats), ...products.map(p => p.id)]));

  const items = chatIds
    .map(pid => {
      const raw = products.find(x => x.id === pid);
      if (!raw || raw.suspended) return null;
      const prod = getLocalizedProduct(raw);
      const msgs = chats[pid] || [];
      const lastRaw = msgs[msgs.length - 1] || { text: prod.title, time: "", sender: prod.seller };
      const isMeLast = lastRaw.sender === currentUser.name;
      const targetForLast = isMeLast ? partnerLang : currentLang;
      const lastTranslated = lastRaw.isMap ? { displayText: lastRaw.text } : translateChatMessage(lastRaw, targetForLast);
      return { prod, lastMsg: { ...lastRaw, displayText: lastTranslated.displayText } };
    })
    .filter(Boolean)
    .filter(({ prod, lastMsg }) => !filterQ || `${prod.seller} ${prod.title} ${lastMsg.displayText}`.toLowerCase().includes(filterQ));

  if (!items.length) {
    listEl.innerHTML = `<div class="p-4 text-xs text-stone-500 text-center">${t("emptyCatalogTitle")}</div>`;
    return;
  }

  listEl.innerHTML = items.map(({ prod, lastMsg }) => {
    const isSelected = prod.id === activeChatProductId;
    return `
      <button type="button" onclick="selectWaConversation('${prod.id}')" class="w-full text-left px-4 py-3 flex items-center gap-3 transition ${isSelected ? "bg-emerald-50 border-l-4 border-[#143D24]" : "hover:bg-stone-50"}">
        <div class="w-10 h-10 rounded-full bg-[#143D24] text-amber-300 font-extrabold flex items-center justify-center text-sm shrink-0">
          ${(prod.seller || "M").charAt(0).toUpperCase()}
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-sm text-stone-900 truncate">${prod.seller}</span>
            <span class="text-[10px] text-stone-400 shrink-0">${lastMsg.time || ""}</span>
          </div>
          <p class="text-[11px] font-semibold text-mezquital-forest truncate">${prod.title}</p>
          <p class="text-xs text-stone-500 truncate mt-0.5">${lastMsg.displayText}</p>
        </div>
      </button>
    `;
  }).join("");
}

function renderWhatsAppConversation() {
  const raw = products.find(item => item.id === activeChatProductId) || products[0];
  if (!raw) {
    document.getElementById("waActiveTitle").textContent = t("selectChatTitle");
    document.getElementById("waActiveSub").textContent = t("selectChatSub");
    document.getElementById("waMessagesContainer").innerHTML = "";
    return;
  }
  activeChatProductId = raw.id;
  const p = getLocalizedProduct(raw);
  if (!chats[p.id]) chats[p.id] = [];

  const pSelect = document.getElementById("partnerLangSelect");
  if (pSelect && pSelect.value !== partnerLang) pSelect.value = partnerLang;

  document.getElementById("waActiveAvatar").textContent = (p.seller || "M").charAt(0).toUpperCase();
  document.getElementById("waActiveTitle").textContent = `${p.seller} • ${p.title}`;
  document.getElementById("waActiveSub").textContent = `${p.community} • $${p.price}/${p.unitText}`;

  const box = document.getElementById("waMessagesContainer");
  const msgs = chats[p.id] || [];

  box.innerHTML = msgs.map(m => {
    const isMe = m.sender === currentUser.name;
    const viewerLang = isMe ? partnerLang : currentLang;
    const tr = m.isMap ? { displayText: m.text } : translateChatMessage(m, viewerLang);
    const safeSpoken = encodeURIComponent(`${m.sender}: ${tr.displayText}`);
    return `
      <div class="flex flex-col ${isMe ? "items-end" : "items-start"}">
        <div class="flex items-end gap-1.5 max-w-[88%] sm:max-w-[75%]">
          ${!isMe ? `<button type="button" onclick="speakText(decodeURIComponent('${safeSpoken}'))" class="text-mezquital-forest bg-white border border-stone-200 w-7 h-7 rounded-full flex items-center justify-center shrink-0 shadow-sm"><i class="fa-solid fa-volume-high text-[11px]"></i></button>` : ""}
          <div class="${isMe ? "bg-[#DCFCE7] text-stone-900 border border-emerald-200 rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl" : "bg-white text-stone-800 border border-stone-200 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl"} px-3.5 py-2 text-xs sm:text-sm shadow-sm leading-relaxed break-words">
            ${!isMe ? `<div class="text-[11px] font-bold text-mezquital-forest mb-0.5">${m.sender}</div>` : ""}
            ${m.isMap ? `<a href="${m.mapUrl}" target="_blank" rel="noopener" class="underline font-bold text-blue-700 flex items-center gap-1.5"><i class="fa-solid fa-map-location-dot"></i> ${tr.displayText}</a>` : tr.displayText}
            <div class="text-[10px] text-stone-400 text-right mt-1">${m.time || ""}</div>
          </div>
          ${isMe ? `<button type="button" onclick="speakText(decodeURIComponent('${safeSpoken}'))" class="text-stone-600 bg-white border border-stone-200 w-7 h-7 rounded-full flex items-center justify-center shrink-0 shadow-sm"><i class="fa-solid fa-volume-high text-[11px]"></i></button>` : ""}
        </div>
      </div>
    `;
  }).join("");

  box.scrollTop = box.scrollHeight;
}

// Administración
let adminDeletionLogs = JSON.parse(localStorage.getItem("mc_admin_deletions_v14")) || [];
const ADMIN_SECRET_CODE = "monty555";

function saveAdminDeletions() {
  localStorage.setItem("mc_admin_deletions_v14", JSON.stringify(adminDeletionLogs));
}

function syncAdminUiVisibility() {
  const adminBtn = document.getElementById("adminHeaderBtn");
  if (!adminBtn) return;
  if (moderationState && moderationState.isAdmin) adminBtn.classList.remove("hidden");
  else adminBtn.classList.add("hidden");
}

function activateSupremeAdminMode() {
  moderationState = { infractions: 0, warnings: 0, blockedUntil: 0, expelled: false, isAdmin: true };
  saveModerationState();
  const chatInputEl = document.getElementById("chatTextInput");
  if (chatInputEl && chatInputEl.value.trim().toLowerCase() === ADMIN_SECRET_CODE) chatInputEl.value = "";
  const searchInputEl = document.getElementById("searchInput");
  if (searchInputEl && searchInputEl.value.trim().toLowerCase() === ADMIN_SECRET_CODE) searchInputEl.value = "";
  syncAdminUiVisibility();
  switchView("catalog");
  renderCatalog();
}

function openSingleAdminDelete(productId) {
  if (!moderationState || !moderationState.isAdmin) return;
  const prod = products.find(p => p.id === productId);
  if (!prod) return;
  const loc = getLocalizedProduct(prod);
  document.getElementById("singleAdminDeleteProductId").value = prod.id;
  document.getElementById("singleAdminDeleteReason").value = "";
  document.getElementById("singleAdminDeletePreview").innerHTML = `
    <img src="${prod.image}" alt="${loc.title}" class="w-16 h-16 rounded-xl object-cover border border-red-200 shrink-0" />
    <div class="min-w-0 text-xs space-y-0.5">
      <div class="font-extrabold text-stone-900 truncate">${loc.title}</div>
      <div class="text-stone-700 font-semibold">${prod.seller}</div>
      <div class="text-stone-500">${prod.community} • $${prod.price}/${loc.unitText}</div>
    </div>
  `;
  openModal("adminSingleDeleteModal");
}

function submitSingleAdminDelete(e) {
  e.preventDefault();
  if (!moderationState || !moderationState.isAdmin) return;
  const pid = document.getElementById("singleAdminDeleteProductId").value;
  const category = document.getElementById("singleAdminDeleteCategory").value;
  const reasonText = document.getElementById("singleAdminDeleteReason").value.trim();
  if (!pid || !reasonText) return;
  const prod = products.find(p => p.id === pid);
  if (!prod) return;
  prod.deletedByAdmin = true;
  prod.suspended = true;
  adminDeletionLogs.unshift({
    id: "del_" + Date.now(),
    productId: prod.id,
    title: prod.title,
    seller: prod.seller,
    community: prod.community,
    category,
    reason: reasonText,
    date: new Date().toLocaleString("es-MX")
  });
  saveAll();
  saveAdminDeletions();
  closeModal("adminSingleDeleteModal");
  renderCatalog();
}

function openAdminPanel(preselectProductId) {
  if (!moderationState || !moderationState.isAdmin) return;
  const selectEl = document.getElementById("adminTargetProductSelect");
  const activeProds = products.filter(p => !p.suspended && !p.deletedByAdmin);
  if (selectEl) {
    selectEl.innerHTML = activeProds.map(p => `<option value="${p.id}" ${preselectProductId === p.id ? "selected" : ""}>${p.title} — ${p.seller}</option>`).join("");
  }
  renderAdminDeletedLogs();
  openModal("adminPanelModal");
}

function confirmAdminDeleteProduct() {
  if (!moderationState || !moderationState.isAdmin) return;
  const pid = document.getElementById("adminTargetProductSelect")?.value || "";
  const category = document.getElementById("adminDeleteCategory")?.value || "";
  const reasonText = (document.getElementById("adminDeleteReasonInput")?.value || "").trim();
  if (!pid || !reasonText) return;
  const prod = products.find(p => p.id === pid);
  if (!prod) return;
  prod.deletedByAdmin = true;
  prod.suspended = true;
  adminDeletionLogs.unshift({
    id: "del_" + Date.now(),
    productId: prod.id,
    title: prod.title,
    seller: prod.seller,
    community: prod.community,
    category,
    reason: reasonText,
    date: new Date().toLocaleString("es-MX")
  });
  document.getElementById("adminDeleteReasonInput").value = "";
  saveAll();
  saveAdminDeletions();
  renderCatalog();
  openAdminPanel();
}

function restoreAdminDeletedProduct(productId) {
  const prod = products.find(p => p.id === productId);
  if (prod) { prod.deletedByAdmin = false; prod.suspended = false; }
  adminDeletionLogs = adminDeletionLogs.filter(item => item.productId !== productId);
  saveAll();
  saveAdminDeletions();
  renderCatalog();
  openAdminPanel();
}

function renderAdminDeletedLogs() {
  const listEl = document.getElementById("adminDeletedLogsList");
  if (!listEl) return;
  listEl.innerHTML = adminDeletionLogs.map(log => `
    <div class="bg-red-50/70 border border-red-200 rounded-xl p-3 text-xs flex items-center justify-between gap-2">
      <div class="min-w-0">
        <div class="font-extrabold text-red-950 truncate">${log.title} (${log.seller})</div>
        <div class="text-red-800">${log.category}: ${log.reason}</div>
      </div>
      <button type="button" onclick="restoreAdminDeletedProduct('${log.productId}')" class="bg-white border border-stone-300 font-bold px-2.5 py-1 rounded-lg shrink-0">Restaurar</button>
    </div>
  `).join("");
}

function resetAllModerationFromAdmin() {
  moderationState = { infractions: 0, warnings: 0, blockedUntil: 0, expelled: false, isAdmin: true };
  saveModerationState();
}

function exitAdminMode() {
  moderationState.isAdmin = false;
  saveModerationState();
  syncAdminUiVisibility();
  renderCatalog();
  closeModal("adminPanelModal");
}

function unlockAdminBySecretCode(rawText) {
  if ((rawText || "").trim().toLowerCase() === ADMIN_SECRET_CODE) {
    activateSupremeAdminMode();
    return true;
  }
  return false;
}

function sendChatMessage(e) {
  e.preventDefault();
  const input = document.getElementById("chatTextInput");
  const text = input ? input.value.trim() : "";
  if (!text) return;
  if (unlockAdminBySecretCode(text)) {
    renderWhatsAppSidebar();
    renderWhatsAppConversation();
    return;
  }
  if (!ensureRegisteredAccount()) return;
  if (!activeChatProductId) return;
  if (hasBadWords(text)) {
    registerBadWordInfraction();
    return;
  }
  if (!chats[activeChatProductId]) chats[activeChatProductId] = [];
  chats[activeChatProductId].push({
    sender: currentUser.name,
    sourceLang: currentLang,
    text,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });
  input.value = "";
  saveAll();
  renderWhatsAppSidebar();
  renderWhatsAppConversation();
}

function shareMeetingLocation() {
  if (!ensureRegisteredAccount() || !activeChatProductId) return;
  const raw = products.find(item => item.id === activeChatProductId);
  if (!raw) return;
  const query = encodeURIComponent(raw.community || "Valle del Mezquital, Hidalgo");
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;
  if (!chats[raw.id]) chats[raw.id] = [];
  chats[raw.id].push({
    sender: currentUser.name,
    text: `Google Maps (${raw.community})`,
    isMap: true,
    mapUrl,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });
  saveAll();
  renderWhatsAppSidebar();
  renderWhatsAppConversation();
}

function registerClosedDeal() {
  if (!ensureRegisteredAccount() || !activeChatProductId) return;
  const raw = products.find(item => item.id === activeChatProductId);
  if (!raw) return;
  dealsHistory.unshift({
    id: "d" + Date.now(),
    detail: `${raw.title} ($${raw.price})`,
    partner: raw.seller,
    date: new Date().toLocaleDateString("es-MX")
  });
  saveAll();
  alert(t("alertDealSaved"));
}

function updateChatBadge() {
  const badge = document.getElementById("chatCountBadge");
  if (badge) badge.textContent = Object.keys(chats).length;
}

// Carrusel Principal
function goToHeroSlide(index) {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");
  if (!slides.length) return;
  heroIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    const active = i === heroIndex;
    slide.classList.toggle("opacity-100", active);
    slide.classList.toggle("z-10", active);
    slide.classList.toggle("opacity-0", !active);
    slide.classList.toggle("pointer-events-none", !active);
    slide.classList.toggle("z-0", !active);
  });
  dots.forEach((dot, i) => {
    dot.className = i === heroIndex
      ? "hero-dot w-7 h-2.5 rounded-full bg-amber-400 transition-all"
      : "hero-dot w-2.5 h-2.5 rounded-full bg-white/50 hover:bg-white/80 transition-all";
  });
}
function nextHeroSlide() { goToHeroSlide(heroIndex + 1); }
function prevHeroSlide() { goToHeroSlide(heroIndex - 1); }
setInterval(nextHeroSlide, 6500);

function scrollToCatalog(cat) {
  switchView("catalog");
  setCategory(cat);
  document.getElementById("catalogSection")?.scrollIntoView({ behavior: "smooth" });
}

// Accesibilidad y Voz segura multi-navegador (Chrome, Safari iOS, Huawei, Oppo, Honor)
function changeFontSize(delta) {
  baseFontSize = Math.min(22, Math.max(13, baseFontSize + delta));
  document.documentElement.style.setProperty("--base-font-size", baseFontSize + "px");
}

function speakText(text) {
  try {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "es-MX";
    window.speechSynthesis.speak(utter);
  } catch (err) {}
}

function speakProduct(id) {
  const raw = products.find(item => item.id === id);
  if (!raw) return;
  const p = getLocalizedProduct(raw);
  const barterText = p.barter ? `${t("barterTag")}: ${p.barterNeed}.` : "";
  speakText(`${p.title}. $${p.price} / ${p.unitText}. ${p.qty} ${p.unitText}. ${p.community}. ${p.seller}. ${barterText}`);
}

function createSpeechRecognizer(onText) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;
  try {
    const recog = new SpeechRecognition();
    recog.lang = "es-MX";
    recog.interimResults = false;
    recog.onresult = (e) => onText(e.results[0][0].transcript);
    return recog;
  } catch (err) {
    return null;
  }
}

function startVoiceSearch() {
  switchView("catalog");
  const recog = createSpeechRecognizer((transcript) => {
    document.getElementById("searchInput").value = transcript;
    renderCatalog();
  });
  if (recog) recog.start();
}

function dictateDescription() {
  const recog = createSpeechRecognizer((transcript) => {
    const area = document.getElementById("prodDesc");
    area.value = area.value ? `${area.value} ${transcript}` : transcript;
  });
  if (recog) recog.start();
}

function dictateChatMessage() {
  const micBtn = document.getElementById("chatMicBtn");
  const recog = createSpeechRecognizer((transcript) => {
    const input = document.getElementById("chatTextInput");
    input.value = input.value ? `${input.value} ${transcript}` : transcript;
    input.focus();
  });
  if (!recog) return;
  micBtn.classList.add("listening-pulse", "bg-red-600", "text-white", "border-red-600");
  recog.onend = () => micBtn.classList.remove("listening-pulse", "bg-red-600", "text-white", "border-red-600");
  recog.onerror = () => micBtn.classList.remove("listening-pulse", "bg-red-600", "text-white", "border-red-600");
  recog.start();
}

// Vista destacada cuando alguien entra desde un enlace único (?producto=ID) o escanea un QR
function renderSharedProductBanner() {
  const box = document.getElementById("sharedProductHighlight");
  const body = document.getElementById("sharedProductHighlightBody");
  if (!box || !body) return;
  if (!highlightedProductId) {
    box.classList.add("hidden");
    return;
  }
  const raw = products.find(p => p.id === highlightedProductId && !p.suspended);
  if (!raw) {
    box.classList.add("hidden");
    return;
  }
  const p = getLocalizedProduct(raw);
  box.classList.remove("hidden");
  body.innerHTML = `
    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div class="flex items-center gap-3.5 min-w-0">
        <img src="${p.image}" alt="${p.title}" class="w-20 h-20 rounded-xl object-cover border border-stone-200 shrink-0" />
        <div class="min-w-0">
          <span class="inline-block bg-emerald-100 text-emerald-900 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full mb-1">${t("sharedProductBadge")}</span>
          <h2 class="font-extrabold text-base sm:text-lg text-stone-900 truncate">${p.title} — $${p.price} / ${p.unitText}</h2>
          <p class="text-xs text-stone-600 truncate">${p.seller} • ${p.community} • ID: ${p.id}</p>
        </div>
      </div>
      <div class="flex items-center gap-2 shrink-0 w-full sm:w-auto">
        <button type="button" onclick="openProductChat('${p.id}')" class="flex-1 sm:flex-initial bg-mezquital-deep hover:bg-mezquital-forest text-white text-xs font-bold px-3.5 py-2.5 rounded-xl transition">
          <i class="fa-solid fa-comments mr-1"></i> ${t("chatActionBtn")}
        </button>
        <button type="button" onclick="clearSharedProductHighlight()" class="bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold px-3 py-2.5 rounded-xl transition">
          ${t("closeSharedBannerBtn")}
        </button>
      </div>
    </div>
  `;
}

function clearSharedProductHighlight() {
  highlightedProductId = null;
  if (window.history && window.history.replaceState) {
    window.history.replaceState({}, document.title, window.location.pathname);
  }
  renderSharedProductBanner();
}

// Catálogo y filtros
function setCategory(cat) {
  currentCategory = cat;
  document.querySelectorAll(".cat-btn").forEach(btn => {
    const active = btn.getAttribute("data-cat") === cat;
    btn.className = active
      ? "cat-btn bg-mezquital-deep text-white px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-sm transition"
      : "cat-btn bg-white text-stone-700 hover:bg-emerald-50 border border-stone-300 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition";
  });
  renderCatalog();
}

function renderCatalog() {
  const rawSearchVal = (document.getElementById("searchInput")?.value || "").trim();
  if (rawSearchVal.toLowerCase() === ADMIN_SECRET_CODE) {
    activateSupremeAdminMode();
    return;
  }
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;

  const q = rawSearchVal.toLowerCase();
  const onlyBarter = Boolean(document.getElementById("onlyBarterFilter")?.checked);
  const chatBtnLabel = t("chatActionBtn");
  const barterTagLabel = t("barterTag");
  const barterBadgeLabel = t("barterBadge");

  const visible = products
    .filter(p => {
      if (p.suspended || p.reports >= 8) return false;
      if (currentCategory !== "todos" && p.category !== currentCategory) return false;
      if (onlyBarter && !p.barter) return false;
      const loc = getLocalizedProduct(p);
      if (q && !(`${loc.title} ${loc.desc} ${loc.community} ${loc.seller}`.toLowerCase().includes(q))) return false;
      return true;
    })
    .map(getLocalizedProduct);

  if (!visible.length) {
    grid.innerHTML = `
      <div class="col-span-full bg-white border border-stone-200 rounded-2xl text-center py-12 px-4 space-y-2">
        <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-mezquital-forest mx-auto flex items-center justify-center text-xl">
          <i class="fa-solid fa-seedling"></i>
        </div>
        <h3 class="font-bold text-stone-900 text-base">${t("emptyCatalogTitle")}</h3>
        <p class="text-xs text-stone-500 max-w-md mx-auto">${t("emptyCatalogDesc")}</p>
      </div>`;
    return;
  }

  grid.innerHTML = visible.map(p => {
    const avgStars = (p.reviews && p.reviews.length)
      ? (p.reviews.reduce((acc, r) => acc + r.stars, 0) / p.reviews.length).toFixed(1)
      : "5.0";
    const freshBadge = (p.freshness || "").includes("Hoy")
      ? "bg-emerald-100 text-emerald-900 border border-emerald-200"
      : "bg-amber-100 text-amber-900 border border-amber-200";
    const saleModeTranslated = p.saleMode === "Mayoreo" ? t("saleWholesale")
      : (p.saleMode === "Mayoreo y Menudeo" ? t("saleBoth") : t("saleRetail"));

    return `
      <article class="bg-white rounded-2xl shadow-sm border border-stone-200/90 overflow-hidden flex flex-col justify-between hover:shadow-md transition min-w-0">
        <div>
          <div class="relative h-48 bg-stone-200 overflow-hidden">
            <img src="${p.image}" alt="${p.title}" loading="lazy" class="w-full h-full object-cover" />
            <span class="absolute top-3 left-3 ${freshBadge} text-xs font-bold px-2.5 py-1 rounded-full max-w-[72%] truncate">
              ${p.freshText}
            </span>
            <button type="button" onclick="speakProduct('${p.id}')" class="absolute top-3 right-3 bg-white/95 hover:bg-mezquital-deep hover:text-white text-mezquital-deep w-9 h-9 rounded-full shadow-sm flex items-center justify-center transition">
              <i class="fa-solid fa-volume-high text-sm"></i>
            </button>
            ${p.barter ? `<span class="absolute bottom-3 left-3 bg-amber-400 text-stone-950 text-xs font-extrabold px-2.5 py-1 rounded-lg shadow-sm">${barterBadgeLabel}</span>` : ""}
          </div>

          <div class="p-4 space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <h3 class="font-bold text-base text-stone-900 leading-snug break-words min-w-0">${p.title}</h3>
              <span class="bg-emerald-50 text-mezquital-deep font-extrabold text-sm px-2.5 py-1 rounded-lg border border-emerald-200 shrink-0">
                $${p.price} / ${p.unitText}
              </span>
            </div>

            <p class="text-xs text-stone-600 leading-relaxed break-words">${p.desc}</p>

            ${p.barter ? `<div class="bg-amber-50/90 border border-amber-200 rounded-xl p-2.5 text-xs text-amber-950 break-words"><span class="font-bold">${barterTagLabel}:</span> ${p.barterNeed}</div>` : ""}

            <div class="bg-stone-50 border border-stone-200/80 rounded-xl p-2.5 text-xs text-stone-700 space-y-1">
              <div class="flex flex-wrap items-center justify-between gap-1">
                <span><strong class="text-stone-900">${t("saleModeLabel")}</strong> <span class="font-bold text-mezquital-deep">${saleModeTranslated}</span></span>
                <span><strong class="text-stone-900">${t("saleTypeLabel")}</strong> ${p.unitText}</span>
              </div>
              ${(p.pricePerKilo && Number(p.pricePerKilo) > 0) ? `<div><strong class="text-stone-900">${t("kiloPriceTag")}</strong> <span class="font-extrabold text-emerald-800">$${Number(p.pricePerKilo)} / kg</span></div>` : ""}
              ${(p.wholesalePrice && Number(p.wholesalePrice) > 0) ? `<div><strong class="text-stone-900">${t("wholesaleTag")}</strong> <span class="font-bold text-amber-900">$${Number(p.wholesalePrice)}</span> ${p.wholesaleMin ? `<span class="text-stone-500">(${p.wholesaleMin})</span>` : ""}</div>` : ""}
            </div>

            <div class="text-xs text-stone-600 space-y-1.5 pt-1">
              <div><i class="fa-solid fa-boxes-stacked text-mezquital-forest mr-1.5"></i> <strong class="text-stone-800">${p.qty} ${p.unitText}</strong></div>
              <div class="truncate"><i class="fa-solid fa-location-dot text-amber-700 mr-1.5"></i> ${p.community}</div>
              <div class="flex items-center justify-between gap-2 pt-0.5">
                <span class="font-medium text-stone-700 truncate"><i class="fa-solid fa-circle-check text-mezquital-forest mr-1"></i> ${p.seller}</span>
                <button type="button" onclick="openReviewsModal('${p.id}')" class="text-amber-700 font-bold hover:underline shrink-0">
                  ★ ${avgStars} (${(p.reviews || []).length})
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="px-4 pb-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <button type="button" onclick="openProductChat('${p.id}')" class="flex-1 bg-mezquital-deep hover:bg-mezquital-forest text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition">
            <i class="fa-solid fa-comments"></i> ${chatBtnLabel}
          </button>
          <button type="button" onclick="openQrModal('${p.id}')" class="bg-stone-100 hover:bg-stone-200 text-stone-700 p-2.5 rounded-xl transition shrink-0" title="QR">
            <i class="fa-solid fa-qrcode"></i>
          </button>
          ${(moderationState && moderationState.isAdmin) ? `<button type="button" onclick="openSingleAdminDelete('${p.id}')" class="bg-red-700 hover:bg-red-800 text-white px-2.5 py-2.5 rounded-xl text-xs font-extrabold transition shrink-0"><i class="fa-solid fa-trash-can"></i></button>` : ""}
          <button type="button" onclick="reportProduct('${p.id}')" class="bg-red-50 hover:bg-red-100 text-red-700 p-2.5 rounded-xl text-xs font-bold transition shrink-0">
            <i class="fa-solid fa-flag"></i>
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function reportProduct(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  p.reports = (p.reports || 0) + 1;
  if (p.reports >= 8) p.suspended = true;
  saveAll();
  renderCatalog();
}

// Compresión ligera de imagen (evita saturar los 1 GiB de Firestore y carga rápido en todos los teléfonos)
function previewProductImg(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxW = 540;
      const scale = img.width > maxW ? (maxW / img.width) : 1;
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      uploadedBase64 = canvas.toDataURL("image/jpeg", 0.62);
      const prev = document.getElementById("prodImagePreview");
      const status = document.getElementById("prodImgStatus");
      prev.src = uploadedBase64;
      prev.classList.remove("hidden");
      if (status) status.classList.remove("hidden");
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function syncKiloFromUnitIfKilos() {
  const unit = document.getElementById("prodUnit")?.value;
  const price = document.getElementById("prodPrice")?.value;
  const kiloInput = document.getElementById("prodPricePerKilo");
  if (unit === "Kilos" && kiloInput && price) kiloInput.value = price;
}

function toggleKiloPriceField() {
  syncKiloFromUnitIfKilos();
}

function handlePublishProduct(e) {
  e.preventDefault();
  if (!ensureRegisteredAccount()) return;

  if (!uploadedBase64) {
    alert(t("alertImgRequired"));
    return;
  }

  const productId = generateUniqueProductId();
  const uniqueUrl = buildProductUniqueUrl(productId);
  const qrPayload = uniqueUrl;

  const titleVal = document.getElementById("prodTitle").value.trim();
  const descVal = document.getElementById("prodDesc").value.trim();
  const locVal = document.getElementById("prodLocation").value.trim();
  const priceVal = Number(document.getElementById("prodPrice").value) || 1;
  const qtyVal = Number(document.getElementById("prodQty").value) || 1;
  const unitVal = document.getElementById("prodUnit").value;
  const saleModeVal = document.getElementById("prodSaleMode")?.value || "Menudeo";
  const rawKiloVal = Number(document.getElementById("prodPricePerKilo")?.value || 0);
  const pricePerKiloVal = rawKiloVal > 0 ? rawKiloVal : (unitVal === "Kilos" ? priceVal : 0);
  const wholesalePriceVal = Number(document.getElementById("prodWholesalePrice")?.value || 0);
  const wholesaleMinVal = (document.getElementById("prodWholesaleMin")?.value || "").trim();

  const newProd = {
    id: productId,
    uniqueUrl,
    qrCodeData: qrPayload,
    createdAt: new Date().toISOString(),
    category: document.getElementById("prodCat").value,
    title: titleVal,
    desc: descVal,
    price: priceVal,
    pricePerKilo: pricePerKiloVal,
    saleMode: saleModeVal,
    wholesalePrice: wholesalePriceVal,
    wholesaleMin: wholesaleMinVal,
    qty: qtyVal,
    unit: unitVal,
    freshness: document.getElementById("prodFreshness").value,
    seller: currentUser.name,
    sellerEmail: currentUser.email,
    sellerVerified: true,
    community: locVal,
    barter: document.getElementById("prodBarterCheck").checked,
    barterNeed: document.getElementById("prodBarterNeed").value.trim() || "Trueque 2.0",
    reports: 0,
    suspended: false,
    image: uploadedBase64,
    reviews: []
  };

  products.unshift(newProd);
  chats[newProd.id] = [
    { sender: currentUser.name, sourceLang: currentLang, text: `${newProd.title} (${newProd.qty} ${newProd.unit}) - ${newProd.community}`, time: "Ahora" }
  ];

  uploadedBase64 = "";
  document.getElementById("publishForm").reset();
  document.getElementById("barterNeedBox").classList.add("hidden");
  document.getElementById("prodImagePreview").classList.add("hidden");
  document.getElementById("prodImgStatus")?.classList.add("hidden");

  saveAll();
  switchView("catalog");
  setCategory("todos");
  closeModal("publishModal");
  alert(t("alertPublishedOk"));
}

// Reseñas
function openReviewsModal(productId) {
  activeReviewProductId = productId;
  const p = products.find(x => x.id === productId);
  if (!p) return;
  const list = document.getElementById("reviewsList");
  list.innerHTML = (p.reviews && p.reviews.length)
    ? p.reviews.map(r => `
        <div class="bg-stone-50 border border-stone-200 rounded-xl p-3">
          <div class="flex justify-between text-xs font-bold text-stone-800">
            <span>${r.user}</span>
            <span class="text-amber-600">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</span>
          </div>
          <p class="text-xs text-stone-600 mt-1">${r.text}</p>
        </div>
      `).join("")
    : `<p class="text-xs text-stone-500">${t("revEmpty")}</p>`;
  openModal("reviewsModal");
}

function submitReview(e) {
  e.preventDefault();
  if (!ensureRegisteredAccount()) return;
  const p = products.find(x => x.id === activeReviewProductId);
  if (!p) return;
  if (!Array.isArray(p.reviews)) p.reviews = [];
  p.reviews.push({
    user: currentUser.name,
    stars: Number(document.getElementById("reviewStars").value),
    text: document.getElementById("reviewComment").value.trim()
  });
  document.getElementById("reviewComment").value = "";
  saveAll();
  renderCatalog();
  openReviewsModal(activeReviewProductId);
}

// Perfil, Sesión Persistente y Cerrar Sesión
function openProfileOrAuth() {
  const container = document.getElementById("profileModalContent");
  if (!currentUser || !currentUser.registered || !currentUser.email) {
    container.innerHTML = `
      <div class="text-center space-y-4 py-3">
        <div class="w-14 h-14 rounded-2xl bg-emerald-50 text-mezquital-forest mx-auto flex items-center justify-center text-2xl border border-emerald-200">
          <i class="fa-solid fa-user-plus"></i>
        </div>
        <div class="space-y-1">
          <h4 class="font-extrabold text-base text-stone-900">${t("profNotLoggedTitle")}</h4>
          <p class="text-xs text-stone-600 leading-relaxed">${t("profNotLoggedDesc")}</p>
        </div>
        <button type="button" onclick="closeModal('profileModal'); ensureRegisteredAccount();" class="w-full bg-mezquital-deep hover:bg-mezquital-forest text-white font-bold py-3 rounded-xl transition">
          ${t("profOpenRegBtn")}
        </button>
      </div>
    `;
    openModal("profileModal");
    return;
  }

  container.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center gap-3.5 bg-emerald-50/80 p-3.5 rounded-xl border border-emerald-200">
        <div class="w-14 h-14 rounded-full bg-mezquital-deep text-white flex items-center justify-center text-xl font-bold overflow-hidden shrink-0">
          ${currentUser.avatar ? `<img src="${currentUser.avatar}" class="w-full h-full object-cover" />` : currentUser.name.charAt(0).toUpperCase()}
        </div>
        <div class="min-w-0 flex-1">
          <h4 class="font-extrabold text-base text-stone-900 truncate">${currentUser.name}</h4>
          <p class="text-xs text-stone-600 truncate">${currentUser.email}</p>
          <p class="text-xs text-mezquital-forest font-semibold truncate">${currentUser.community}</p>
        </div>
      </div>

      <form onsubmit="updateUserProfile(event)" class="space-y-2.5 border-b border-stone-200 pb-4">
        <label class="font-bold text-xs block text-stone-800">${t("profDataLabel")}</label>
        <input id="profName" type="text" value="${currentUser.name}" class="w-full border border-stone-300 rounded-xl p-2.5" required />
        <input id="profComm" type="text" value="${currentUser.community}" class="w-full border border-stone-300 rounded-xl p-2.5" required />
        <input type="file" accept="image/*" onchange="updateAvatar(event)" class="text-xs text-stone-600" />
        <button type="submit" class="bg-mezquital-deep hover:bg-mezquital-forest text-white text-xs font-bold px-4 py-2.5 rounded-xl transition">
          ${t("profSaveBtn")}
        </button>
      </form>

      <div>
        <h5 class="font-bold text-stone-900 mb-2"><i class="fa-solid fa-handshake mr-1.5 text-mezquital-forest"></i> ${t("profDealsTitle")}</h5>
        <div class="space-y-2 max-h-36 overflow-y-auto">
          ${dealsHistory.length ? dealsHistory.map(d => `
            <div class="bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-xs">
              <div class="font-bold text-mezquital-deep">${d.detail}</div>
              <div class="text-stone-500 mt-0.5">${d.partner} • ${d.date}</div>
            </div>
          `).join("") : `<p class="text-xs text-stone-500">${t("profNoDeals")}</p>`}
        </div>
      </div>

      <div class="pt-2 border-t border-stone-200">
        <button type="button" onclick="logoutCurrentSession()" class="w-full bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-extrabold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-2">
          <i class="fa-solid fa-right-from-bracket"></i> ${t("profLogoutBtn")}
        </button>
      </div>
    </div>
  `;
  openModal("profileModal");
}

function updateAvatar(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    currentUser.avatar = reader.result;
    saveAll();
    openProfileOrAuth();
  };
  reader.readAsDataURL(file);
}

function updateUserProfile(e) {
  e.preventDefault();
  currentUser.name = document.getElementById("profName").value.trim();
  currentUser.community = document.getElementById("profComm").value.trim();
  updateNavAccountLabel();
  saveAll();
  closeModal("profileModal");
}

// Calculadora de Trueque
function calculateBarter() {
  const itemA = document.getElementById("calcItemA");
  const qtyAEl = document.getElementById("calcQtyA");
  const itemB = document.getElementById("calcItemB");
  const resEl = document.getElementById("calcResultText");
  if (!itemA || !qtyAEl || !itemB || !resEl) return;
  const valA = Number(itemA.value) || 1;
  const qtyA = Number(qtyAEl.value) || 1;
  const valB = Number(itemB.value) || 1;
  const totalValue = valA * qtyA;
  const suggestedB = (totalValue / valB).toFixed(1);
  resEl.textContent = `${suggestedB} ($${totalValue} MXN)`;
}

// Generador QR Único por Producto + Enlace Único Compartible
function openQrModal(productId) {
  const raw = products.find(x => x.id === productId);
  if (!raw) return;
  const p = getLocalizedProduct(raw);
  const uniqueUrl = raw.uniqueUrl || buildProductUniqueUrl(raw.id);
  currentQrShareUrl = uniqueUrl;

  document.getElementById("qrProductTitle").textContent = `${p.title} — ${p.seller}`;
  const urlInput = document.getElementById("qrUniqueUrlInput");
  if (urlInput) urlInput.value = uniqueUrl;

  const container = document.getElementById("qrcodeContainer");
  container.innerHTML = "";
  new QRCode(container, {
    text: uniqueUrl,
    width: 170,
    height: 170,
    correctLevel: QRCode.CorrectLevel.M
  });
  openModal("qrModal");
}

function copyCurrentProductUrl() {
  if (!currentQrShareUrl) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(currentQrShareUrl).then(() => alert(t("copiedLinkAlert"))).catch(() => {});
  } else {
    const inp = document.getElementById("qrUniqueUrlInput");
    if (inp) { inp.select(); document.execCommand("copy"); alert(t("copiedLinkAlert")); }
  }
}

function openPublishModal() { if (!ensureRegisteredAccount()) return; openModal("publishModal"); }
function openModal(id) { document.getElementById(id)?.classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id)?.classList.add("hidden"); }

window.addEventListener("online", () => document.getElementById("offlineBadge")?.classList.add("hidden"));
window.addEventListener("offline", () => document.getElementById("offlineBadge")?.classList.remove("hidden"));

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

const langSelectEl = document.getElementById("langSelect");
if (langSelectEl) {
  langSelectEl.value = currentLang;
  langSelectEl.addEventListener("change", (ev) => applyTranslations(ev.target.value));
}

// Sincronización en la Nube vía Firebase Cloud Firestore
const CLOUD_CONFIG_STORAGE_KEY = "mc_firebase_config_v1";
const CLOUD_DOC_PATH = ["mezquitalconecta_shared", "public_state"];

let cloudDb = null;
let cloudUnsubscribe = null;
let isApplyingCloudSnapshot = false;

function getStoredCloudConfig() {
  if (DEFAULT_FIREBASE_CONFIG && DEFAULT_FIREBASE_CONFIG.apiKey && DEFAULT_FIREBASE_CONFIG.projectId) {
    return DEFAULT_FIREBASE_CONFIG;
  }
  try {
    const raw = localStorage.getItem(CLOUD_CONFIG_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.apiKey && parsed.projectId) return parsed;
  } catch (err) {}
  return null;
}

function parseLooseFirebaseConfig(inputText) {
  const cleaned = (inputText || "").trim();
  if (!cleaned) return null;
  try { return JSON.parse(cleaned); } catch (e) {}
  const extractField = (field) => {
    const m = cleaned.match(new RegExp(field + "\s*:\s*['\"]([^'\"]+)['\"]"));
    return m ? m[1] : "";
  };
  const cfg = {
    apiKey: extractField("apiKey"),
    authDomain: extractField("authDomain"),
    projectId: extractField("projectId"),
    storageBucket: extractField("storageBucket"),
    messagingSenderId: extractField("messagingSenderId"),
    appId: extractField("appId")
  };
  if (cfg.apiKey && cfg.projectId) return cfg;
  throw new Error("apiKey / projectId");
}

function updateCloudBadgeUi(active) {
  const lbl = document.getElementById("cloudSyncLabel");
  const btn = document.getElementById("cloudSyncBtn");
  if (lbl) lbl.textContent = active ? t("cloudBtnActive") : t("cloudBtnLocal");
  if (btn) {
    btn.className = active
      ? "bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-300/50 px-2.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition shadow-sm"
      : "bg-emerald-900/70 hover:bg-emerald-800 text-emerald-100 border border-emerald-400/30 px-2.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition";
  }
}

function openCloudConfigModal() {
  const existing = getStoredCloudConfig();
  const ta = document.getElementById("cloudConfigJsonInput");
  const banner = document.getElementById("cloudStatusBanner");
  if (ta) ta.value = existing ? JSON.stringify(existing, null, 2) : "";
  if (banner) {
    if (cloudDb && existing) {
      banner.className = "bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-950 font-semibold";
      banner.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-700 mr-1"></i> Firebase: <strong>${existing.projectId}</strong>`;
    } else {
      banner.className = "bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-950";
      banner.innerHTML = `<strong>Firebase:</strong> ${t("cloudBtnLocal")}`;
    }
  }
  openModal("cloudConfigModal");
}

function saveCloudConfigFromForm(e) {
  e.preventDefault();
  const raw = document.getElementById("cloudConfigJsonInput")?.value || "";
  try {
    const cfg = parseLooseFirebaseConfig(raw);
    if (!cfg) return;
    localStorage.setItem(CLOUD_CONFIG_STORAGE_KEY, JSON.stringify(cfg));
    initCloudSync(true);
    closeModal("cloudConfigModal");
  } catch (err) {
    alert(err.message);
  }
}

function clearCloudConfig() {
  localStorage.removeItem(CLOUD_CONFIG_STORAGE_KEY);
  if (typeof cloudUnsubscribe === "function") { cloudUnsubscribe(); cloudUnsubscribe = null; }
  cloudDb = null;
  updateCloudBadgeUi(false);
  closeModal("cloudConfigModal");
}

function pushStateToCloud() {
  if (!cloudDb || isApplyingCloudSnapshot) return;
  try {
    cloudDb.collection(CLOUD_DOC_PATH[0]).doc(CLOUD_DOC_PATH[1]).set({
      products,
      registeredEmails,
      adminDeletionLogs: typeof adminDeletionLogs !== "undefined" ? adminDeletionLogs : [],
      updatedAt: new Date().toISOString()
    }, { merge: true }).catch(() => {});
  } catch (err) {}
}

function initCloudSync(pushInitialIfEmpty) {
  const cfg = getStoredCloudConfig();
  if (!cfg || typeof firebase === "undefined" || !firebase.firestore) {
    updateCloudBadgeUi(false);
    return;
  }
  try {
    const appName = "mezquitalconecta_cloud_app";
    let appInstance = null;
    try { appInstance = firebase.app(appName); } catch (e) { appInstance = firebase.initializeApp(cfg, appName); }
    cloudDb = appInstance.firestore();
    updateCloudBadgeUi(true);

    if (typeof cloudUnsubscribe === "function") cloudUnsubscribe();
    const docRef = cloudDb.collection(CLOUD_DOC_PATH[0]).doc(CLOUD_DOC_PATH[1]);
    cloudUnsubscribe = docRef.onSnapshot((snap) => {
      if (!snap.exists) {
        if (pushInitialIfEmpty) pushStateToCloud();
        return;
      }
      const data = snap.data() || {};
      isApplyingCloudSnapshot = true;
      try {
        if (Array.isArray(data.products)) {
          products = data.products;
          localStorage.setItem("mc_products_v7", JSON.stringify(products));
        }
        if (Array.isArray(data.registeredEmails)) {
          registeredEmails = Array.from(new Set([...registeredEmails, ...data.registeredEmails]));
          localStorage.setItem("mc_emails_v7", JSON.stringify(registeredEmails));
        }
        if (Array.isArray(data.adminDeletionLogs)) {
          adminDeletionLogs = data.adminDeletionLogs;
          localStorage.setItem("mc_admin_deletions_v14", JSON.stringify(adminDeletionLogs));
        }
        renderSharedProductBanner();
        renderCatalog();
        renderWhatsAppSidebar();
      } finally {
        isApplyingCloudSnapshot = false;
      }
    }, () => {
      updateCloudBadgeUi(false);
    });
  } catch (err) {
    updateCloudBadgeUi(false);
  }
}

// Detectar parámetro ?producto=ID al abrir enlace compartido o escanear QR
(function detectSharedProductFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const pid = params.get("producto");
    if (pid) highlightedProductId = pid;
  } catch (err) {}
})();

// Inicialización
updateNavAccountLabel();
updateChatBadge();
calculateBarter();
syncAdminUiVisibility();
initCloudSync(false);
applyTranslations(currentLang);
