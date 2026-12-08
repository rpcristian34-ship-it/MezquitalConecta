window.MEZQUITAL_DATA = {
  firebaseConfig: null,

  slides: [
    {
      kicker: "Zonas Agrícolas · Valle del Mezquital",
      title: "Del surco de nuestra tierra directo a tu mesa",
      desc: "Conexión directa con productores de Ixmiquilpan, Progreso de Obregón, Mixquiahuala y Actopan.",
      colors: ["#0284c7", "#15803d", "#14532d"]
    },
    {
      kicker: "Campos Vivos y Cosecha Local",
      title: "El valor de la cosecha se queda en la comunidad",
      desc: "Consulta precios de menudeo y mayoreo sin intermediarios innecesarios.",
      colors: ["#0f766e", "#166534", "#064e3b"]
    },
    {
      kicker: "Trueque 2.0 e Identidad Regional",
      title: "Intercambio justo entre cosechas, alimentos y oficio",
      desc: "Calcula equivalencias al instante y acuerda puntos de entrega visibles en el mapa.",
      colors: ["#b45309", "#15803d", "#1e293b"]
    }
  ],

  i18n: {
    es: {
      tagline: "Valle del Mezquital · Comercio Justo y Trueque 2.0",
      catalog: "Catálogo Local",
      trueque: "Calculadora Trueque 2.0",
      truequeSub: "Calcula equivalencias justas entre productos de la región sin intermediarios.",
      retail: "Menudeo",
      wholesale: "Mayoreo"
    },
    hnahnu: {
      tagline: "B'atha Rä Xi'mhäi · N'a rä ñäni pa gat'ho",
      catalog: "Yä T'øt'e rä Hnini",
      trueque: "Rä Pädi Trueque 2.0",
      truequeSub: "B'edi yä t'øt'e rä hnini xä hño.",
      retail: "N'a ngu n'a",
      wholesale: "Ndunthi"
    },
    nanu: {
      tagline: "Valle del Mezquital · Ñäñho Comercio Local",
      catalog: "Catálogo Comunitario Ñäñho",
      trueque: "Calculadora Trueque 2.0",
      truequeSub: "Equivalencia directa entre productores locales.",
      retail: "Menudeo",
      wholesale: "Mayoreo"
    },
    nahuatl: {
      tagline: "Mezquital Tlalpan · Tlapouhqui para nochimeh",
      catalog: "Tlamantli tlen Altepetl",
      trueque: "Tlapohualoni Trueque 2.0",
      truequeSub: "Xiquinpohua tlamantli tlen altepetl.",
      retail: "Zan quentzin",
      wholesale: "Miequintin"
    }
  },

  products: [
    {
      id: "miel-mezquite",
      name: "Miel de Flor de Mezquite",
      category: "lacteos",
      categoryName: "Lácteos y Miel",
      emoji: "🍯",
      producer: "Apiario El Cardonal",
      community: "Ixmiquilpan, Hgo.",
      unit: "Frasco 500 g",
      retail: 120,
      wholesale: 95,
      minWholesale: 6,
      meetup: "Jardín Principal de Ixmiquilpan",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jardin+Principal+Ixmiquilpan+Hidalgo",
      desc: "Miel pura de floración regional, cosecha directa sin aditivos."
    },
    {
      id: "maiz-criollo",
      name: "Maíz Criollo y Elote de Riego",
      category: "campo",
      categoryName: "Campo y Cosecha",
      emoji: "🌽",
      producer: "Parcela Ejidal El Tinaco",
      community: "Progreso de Obregón, Hgo.",
      unit: "Docena / Costal",
      retail: 75,
      wholesale: 58,
      minWholesale: 10,
      meetup: "Centro de Progreso de Obregón",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Progreso+de+Obregon+Hidalgo",
      desc: "Cosecha fresca de las zonas agrícolas de riego del Valle del Mezquital."
    },
    {
      id: "queso-rancho",
      name: "Queso Fresco de Rancho",
      category: "lacteos",
      categoryName: "Lácteos y Miel",
      emoji: "🧀",
      producer: "Lácteos La Reforma",
      community: "Mixquiahuala, Hgo.",
      unit: "Pieza 1 kg",
      retail: 110,
      wholesale: 90,
      minWholesale: 5,
      meetup: "Mercado Municipal de Mixquiahuala",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mixquiahuala+de+Juarez+Hidalgo",
      desc: "Elaboración diaria con leche fresca de establo local."
    },
    {
      id: "ayate-ixtle",
      name: "Ayate Tejido de Ixtle",
      category: "artesanias",
      categoryName: "Artesanías",
      emoji: "🧶",
      producer: "Taller Artesanal Regional",
      community: "Santiago de Anaya, Hgo.",
      unit: "Pieza",
      retail: 280,
      wholesale: 220,
      minWholesale: 5,
      meetup: "Plaza Cívica de Santiago de Anaya",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Santiago+de+Anaya+Hidalgo",
      desc: "Fibra de maguey trabajada a mano con técnica tradicional."
    },
    {
      id: "xoconostle",
      name: "Xoconostle Deshidratado",
      category: "campo",
      categoryName: "Campo y Cosecha",
      emoji: "🌵",
      producer: "Sabores del Desierto",
      community: "Actopan, Hgo.",
      unit: "Bolsa 250 g",
      retail: 65,
      wholesale: 50,
      minWholesale: 10,
      meetup: "Obelisco de Actopan",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Actopan+Hidalgo",
      desc: "Fruto regional deshidratado de forma artesanal."
    },
    {
      id: "flete-local",
      name: "Flete Agrícola Local",
      category: "servicios",
      categoryName: "Servicios",
      emoji: "🚚",
      producer: "Transportes Comunitarios",
      community: "Valle del Mezquital",
      unit: "Viaje local",
      retail: 300,
      wholesale: 250,
      minWholesale: 3,
      meetup: "Crucero Progreso - Mixquiahuala",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Progreso+de+Obregon+Hidalgo",
      desc: "Traslado de cosechas, cajas e insumos entre comunidades cercanas."
    }
  ]
};
