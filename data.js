(function () {
  "use strict";

  function createFieldBannerSVG(skyTop, skyBottom, sunColor, hillBack, hillMid, hillFront, cropColor) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice">' +
      '<defs>' +
      '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + skyTop + '"/>' +
      '<stop offset="100%" stop-color="' + skyBottom + '"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<rect width="1200" height="500" fill="url(#sky)"/>' +
      '<circle cx="960" cy="115" r="54" fill="' + sunColor + '" opacity="0.9"/>' +
      '<path d="M0 270 Q300 175 620 250 T1200 220 L1200 500 L0 500 Z" fill="' + hillBack + '"/>' +
      '<path d="M0 320 Q380 245 780 315 T1200 285 L1200 500 L0 500 Z" fill="' + hillMid + '"/>' +
      '<path d="M0 365 Q450 325 900 370 T1200 350 L1200 500 L0 500 Z" fill="' + hillFront + '"/>' +
      '<g stroke="' + cropColor + '" stroke-width="4" opacity="0.55">' +
      '<line x1="0" y1="405" x2="1200" y2="385"/>' +
      '<line x1="0" y1="435" x2="1200" y2="415"/>' +
      '<line x1="0" y1="468" x2="1200" y2="450"/>' +
      '</g>' +
      '</svg>';
    return "url('data:image/svg+xml;utf8," + encodeURIComponent(svg) + "')";
  }

  window.MEZQUITAL_CAROUSEL_SLIDES = [
    {
      tag: "Zonas Agrícolas · Valle del Mezquital",
      slogan: "Del surco de nuestra tierra directo a tu mesa, sin intermediarios.",
      description: "Impulsamos a agricultores de Progreso, Mixquiahuala, Actopan e Ixmiquilpan con comercio justo y precios transparentes.",
      bg: createFieldBannerSVG("#0284c7", "#bae6fd", "#fde047", "#15803d", "#166534", "#14532d", "#86efac")
    },
    {
      tag: "Campos Vivos y Cosecha Fresca",
      slogan: "Quien siembra con esfuerzo merece el valor real de su cosecha.",
      description: "Conecta con productores locales de hortalizas, maíz, miel de mezquite y lácteos frescos en menudeo y mayoreo.",
      bg: createFieldBannerSVG("#0369a1", "#fef08a", "#fb923c", "#4d7c0f", "#3f6212", "#365314", "#bef264")
    },
    {
      tag: "Identidad Hñähñu y Trueque 2.0",
      slogan: "Nuestras raíces alimentan el presente: intercambia, apoya y crece en comunidad.",
      description: "Usa nuestra Calculadora Trueque 2.0 y ubica puntos de entrega seguros en todo el Valle del Mezquital.",
      bg: createFieldBannerSVG("#0f766e", "#99f6e4", "#fde68a", "#047857", "#065f46", "#064e3b", "#6ee7b7")
    },
    {
      tag: "Artesanía y Sabores del Desierto",
      slogan: "Cada producto cuenta la historia de manos trabajadoras del Mezquital.",
      description: "Apoya el talento local: ayates de ixtle, bordados tradicionales y alimentos artesanales hechos en Hidalgo.",
      bg: createFieldBannerSVG("#1d4ed8", "#fed7aa", "#facc15", "#b45309", "#78350f", "#14532d", "#fde047")
    }
  ];

  window.MEZQUITAL_TRANSLATIONS = {
    es: {
      subtitle: "Valle del Mezquital · Comercio Local y Campo Vivo",
      status: "Acceso público activo: sin inicio de sesión obligatorio, compatible con iOS, Android y escritorio.",
      catalogHeading: "Catálogo Comunitario",
      truequeHeading: "Calculadora Trueque 2.0",
      retail: "Menudeo",
      wholesale: "Mayoreo"
    },
    oto: {
      subtitle: "B'atha Rä Xi'mhäi · N'a rä ñäni pa gat'ho",
      status: "Rä nt'ani xä xogi pa gat'ho yä jä'i ne gat'ho yä celular.",
      catalogHeading: "Yä T'øt'e rä Hnini",
      truequeHeading: "Rä Pädi Trueque 2.0",
      retail: "N'a ngu n'a",
      wholesale: "Ndunthi"
    },
    nah: {
      subtitle: "Mezquital Tlalpan · Tlapouhqui para nochimeh",
      status: "Tlapouhqui pan nochi teposmeh iOS, Android huan computadora.",
      catalogHeading: "Tlamantli tlen Altepetl",
      truequeHeading: "Tlapohualoni Trueque 2.0",
      retail: "Zan quentzin",
      wholesale: "Miequintin"
    }
  };

  window.MEZQUITAL_PRODUCTS = [
    {
      id: "prod-01",
      name: "Miel de Flor de Mezquite",
      category: "alimentos",
      categoryLabel: "Alimentos y Campo",
      emoji: "🍯",
      producer: "Apiario El Cardonal",
      community: "Ixmiquilpan, Hgo.",
      unit: "Frasco 500 g",
      retailPrice: 120,
      wholesalePrice: 95,
      minWholesale: 6,
      description: "Miel 100% pura cosechada en floración de mezquite del Valle del Mezquital.",
      meetupPoint: "Jardín Principal de Ixmiquilpan",
      mapsQuery: "https://www.google.com/maps/search/?api=1&query=Jardin+Principal+Ixmiquilpan+Hidalgo",
      bannerBg: createFieldBannerSVG("#f59e0b", "#fef3c7", "#ffffff", "#d97706", "#b45309", "#78350f", "#fde68a")
    },
    {
      id: "prod-02",
      name: "Elote y Maíz Criollo de Riego",
      category: "alimentos",
      categoryLabel: "Alimentos y Campo",
      emoji: "🌽",
      producer: "Parcela Ejidal El Tinaco",
      community: "Progreso de Obregón, Hgo.",
      unit: "Docena / Costal",
      retailPrice: 75,
      wholesalePrice: 58,
      minWholesale: 10,
      description: "Maíz tierno recién cortado de las zonas agrícolas de riego del Valle del Mezquital.",
      meetupPoint: "Centro de Progreso de Obregón",
      mapsQuery: "https://www.google.com/maps/search/?api=1&query=Progreso+de+Obregon+Hidalgo",
      bannerBg: createFieldBannerSVG("#0284c7", "#bae6fd", "#fde047", "#16a34a", "#15803d", "#14532d", "#bbf7d0")
    },
    {
      id: "prod-03",
      name: "Queso Fresco de Rancho",
      category: "alimentos",
      categoryLabel: "Alimentos y Campo",
      emoji: "🧀",
      producer: "Lácteos La Reforma",
      community: "Mixquiahuala, Hgo.",
      unit: "Pieza 1 kg",
      retailPrice: 110,
      wholesalePrice: 90,
      minWholesale: 5,
      description: "Queso artesanal elaborado diariamente con leche fresca de establo local.",
      meetupPoint: "Mercado Municipal de Mixquiahuala",
      mapsQuery: "https://www.google.com/maps/search/?api=1&query=Mixquiahuala+de+Juarez+Hidalgo",
      bannerBg: createFieldBannerSVG("#0ea5e9", "#e0f2fe", "#fef08a", "#4d7c0f", "#3f6212", "#365314", "#d9f99d")
    },
    {
      id: "prod-04",
      name: "Ayate Tejido de Ixtle",
      category: "artesanias",
      categoryLabel: "Artesanías",
      emoji: "🧶",
      producer: "Colectivo Artesanal Hñähñu",
      community: "Santiago de Anaya, Hgo.",
      unit: "Pieza artesanal",
      retailPrice: 280,
      wholesalePrice: 220,
      minWholesale: 5,
      description: "Tejido tradicional de fibra de maguey elaborado a mano con técnicas ancestrales.",
      meetupPoint: "Plaza Cívica de Santiago de Anaya",
      mapsQuery: "https://www.google.com/maps/search/?api=1&query=Santiago+de+Anaya+Hidalgo",
      bannerBg: createFieldBannerSVG("#0f766e", "#ccfbf1", "#fde68a", "#115e59", "#134e4a", "#042f2e", "#5eead4")
    },
    {
      id: "prod-05",
      name: "Xoconostle Deshidratado Enchilado",
      category: "alimentos",
      categoryLabel: "Alimentos y Campo",
      emoji: "🌵",
      producer: "Sabores del Desierto",
      community: "Actopan, Hgo.",
      unit: "Bolsa 250 g",
      retailPrice: 65,
      wholesalePrice: 50,
      minWholesale: 10,
      description: "Botana saludable de xoconostle regional con chile natural sin conservadores.",
      meetupPoint: "Obelisco de Actopan",
      mapsQuery: "https://www.google.com/maps/search/?api=1&query=Actopan+Hidalgo",
      bannerBg: createFieldBannerSVG("#ea580c", "#fed7aa", "#fef08a", "#15803d", "#166534", "#14532d", "#86efac")
    },
    {
      id: "prod-06",
      name: "Flete Agrícola en Camioneta",
      category: "servicios",
      categoryLabel: "Servicios Locales",
      emoji: "🚚",
      producer: "Transportes Comunitarios VM",
      community: "Valle del Mezquital",
      unit: "Viaje regional",
      retailPrice: 300,
      wholesalePrice: 250,
      minWholesale: 3,
      description: "Traslado seguro de cosechas, mercancía y herramientas entre comunidades vecinas.",
      meetupPoint: "Crucero Progreso - Mixquiahuala",
      mapsQuery: "https://www.google.com/maps/search/?api=1&query=Progreso+de+Obregon+Hidalgo",
      bannerBg: createFieldBannerSVG("#1e3a8a", "#bfdbfe", "#fde047", "#047857", "#065f46", "#064e3b", "#6ee7b7")
    }
  ];
})();
