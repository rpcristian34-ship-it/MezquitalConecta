// Datos iniciales locales (respaldo sin dependencia de cuenta ni sesión privada)
// Listo para conectarse posteriormente a Firebase / MySQL / API REST sin romper la vista.

window.MEZQUITAL_TRANSLATIONS = {
  es: {
    subtitle: "Valle del Mezquital · Acceso Público Universal",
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
    mapsQuery: "https://www.google.com/maps/search/?api=1&query=Jardin+Principal+Ixmiquilpan+Hidalgo"
  },
  {
    id: "prod-02",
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
    mapsQuery: "https://www.google.com/maps/search/?api=1&query=Santiago+de+Anaya+Hidalgo"
  },
  {
    id: "prod-03",
    name: "Queso Fresco de Rancho",
    category: "alimentos",
    categoryLabel: "Alimentos y Campo",
    emoji: "🧀",
    producer: "Lácteos La Reforma",
    community: "Progreso de Obregón, Hgo.",
    unit: "Pieza 1 kg",
    retailPrice: 110,
    wholesalePrice: 90,
    minWholesale: 5,
    description: "Queso artesanal elaborado diariamente con leche fresca de establo local.",
    meetupPoint: "Centro de Progreso de Obregón",
    mapsQuery: "https://www.google.com/maps/search/?api=1&query=Progreso+de+Obregon+Hidalgo"
  },
  {
    id: "prod-04",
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
    mapsQuery: "https://www.google.com/maps/search/?api=1&query=Actopan+Hidalgo"
  },
  {
    id: "prod-05",
    name: "Bordado Tradicional Pepenado",
    category: "artesanias",
    categoryLabel: "Artesanías",
    emoji: "🪡",
    producer: "Manos del Valle",
    community: "El Nith, Ixmiquilpan",
    unit: "Blusa / Camino",
    retailPrice: 450,
    wholesalePrice: 370,
    minWholesale: 3,
    description: "Bordado fino a mano con iconografía tradicional de flora y fauna del Valle.",
    meetupPoint: "Comunidad El Nith, Ixmiquilpan",
    mapsQuery: "https://www.google.com/maps/search/?api=1&query=El+Nith+Ixmiquilpan+Hidalgo"
  },
  {
    id: "prod-06",
    name: "Flete Local en Camioneta",
    category: "servicios",
    categoryLabel: "Servicios Locales",
    emoji: "🚚",
    producer: "Transportes Comunitarios VM",
    community: "Mixquiahuala / Progreso",
    unit: "Viaje regional",
    retailPrice: 300,
    wholesalePrice: 250,
    minWholesale: 3,
    description: "Traslado seguro de cosechas, mercancía y herramientas entre municipios vecinos.",
    meetupPoint: "Mercado Municipal de Mixquiahuala",
    mapsQuery: "https://www.google.com/maps/search/?api=1&query=Mixquiahuala+de+Juarez+Hidalgo"
  }
];
