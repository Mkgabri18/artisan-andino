import type { IconName } from "@/components/Icons";

export interface NavItem {
  label: string;
  mobileLabel: string;
  href: string;
  accent?: boolean;
}

export interface ScrollChapter {
  range: [number, number];
  beat: string;
  badge: string;
  tagline: string;
  headline: string;
  subtext: string;
  description: string;
  metric: string;
  highlight: string;
  icon: IconName;
}

export interface FiberSpec {
  id: string;
  eyebrow: string;
  title: string;
  micron: string;
  altitude: string;
  summary: string;
  attributes: { label: string; value: string }[];
  idealFor: string;
  accentColor: string;
}

export interface DyeSwatch {
  name: string;
  quechuaName: string;
  hex: string;
  source: string;
  notes: string;
}

export interface GarmentCard {
  badge: string;
  origin: string;
  loomHours: string;
  micron: string;
  title: string;
  description: string;
  fiber: string;
  price: string;
  ctaLabel: string;
  swatchHexes: string[];
}

export interface StatItem {
  value: string;
  label: string;
}

export const siteConfig = {
  brand: {
    name: "AWANA ANDINA",
    spacedName: "A W A N A",
    monogram: "A",
    subtitle: "3,762m SNM • Chinchero, Perú",
    tagline: "Telar del Valle Sagrado y Tejidos de Alpaca",
    copyrightHolder: "TALLER AWANA ANDINA",
  },

  seo: {
    lang: "es",
    title: "Awana Andina | Tejidos de Alpaca y Ponchos Artesanales del Perú",
    description:
      "Prendas de punto y ponchos tejidos a mano en los Andes peruanos con fibra de alpaca bebé de 18.5µm y lana de llama de altura, teñidos con cochinilla, chilca e índigo fermentado.",
    keywords: [
      "Tejido Andino",
      "Suéter de Alpaca Bebé",
      "Poncho Tejido a Mano",
      "Chinchero Perú",
      "Tinte Natural de Cochinilla",
      "Artesanía Altoandina",
    ],
    author: "Taller Awana Andina",
    openGraph: {
      title: "Awana Andina | De la Fibra de Altura al Telar del Valle Sagrado",
      description:
        "Un recorrido visual interactivo por los talleres de adobe en Chinchero, las tinas de tintes naturales y los textiles de alpaca bebé de 18.5µm.",
      locale: "es_PE",
    },
  },

  theme: {
    themeColor: "#EBE7DF",
    canvasBackground: "#2B2B2A",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600&family=Zilla+Slab:ital,wght@0,500;0,600;0,700;1,500&display=swap",
  },

  features: {
    showStandaloneHero: false,
    enableAmbientAudio: true,
    enableDebugHud: process.env.NEXT_PUBLIC_DEBUG_SCROLL === "true",
    enableNewsletter: true,
  },

  navigation: {
    homeHref: "#journey",
    links: [
      {
        label: "El Telar",
        mobileLabel: "01. El Telar (Relato Visual)",
        href: "#journey",
      },
      {
        label: "Fibra y Tinte",
        mobileLabel: "02. Capítulo I — Fibra y Tinte",
        href: "#fiber-loom",
      },
      {
        label: "Prendas",
        mobileLabel: "03. Capítulo II — Prendas Curadas",
        href: "#garments",
      },
      {
        label: "Taller",
        mobileLabel: "04. Capítulo III — Taller Altoandino",
        href: "#heritage",
        accent: true,
      },
    ] as NavItem[],
    cta: {
      label: "Cita Privada",
      href: "#heritage",
    },
  },

  preloader: {
    topLeft: "TALLER CHINCHERO",
    topCenter: "3,762m SNM • 13°23'33\"S 72°02'48\"W",
    topRight: "VALLE SAGRADO, PERÚ",
    eyebrow: "Capítulo 00 • Vellón Crudo y Tinte Natural",
    quote:
      "Cada hebra guarda la altitud de la cordillera y la memoria de las manos que la hilaron.",
    progressLabel: "PREPARANDO SECUENCIA DEL TELAR",
    footerLeft: "18.5µm ALPACA BEBÉ Y LANA DE LLAMA",
    footerRight: "ARCHIVO SINCRONIZADO AL SCROLL",
  },

  scrollCanvas: {
    sectionId: "journey",
    totalFrames: 300,
    readyThreshold: 12,
    concurrentDownloadLimit: 8,
    frameDirectory: "/frames",
    framePrefix: "artisan_andino_",
    frameExtension: "webp",
    framePadLength: 4,
    scrollHeightVh: 300,
    topHudTitle: "AWANA ANDINA",
    topHudSubtitle: "3,762m SNM — CHINCHERO, PERÚ",
    metricLabel: "ACTO ACTIVO",
    overlayHero: {
      badge: "TEJIDO A MANO EN LOS ANDES PERUANOS",
      headline: "Hilos de la Cordillera",
      description:
        "Sigue el viaje sereno del vellón sin blanquear: desde las tinas de cochinilla y los telares de cedro en adobe hasta la pampa ventosa del altiplano.",
      scrollCtaDesktop: "DESLIZA PARA DESENROLLAR LA HEBRA",
      scrollCtaMobile: "DESLIZA PARA EXPLORAR",
    },
    bottomScrollHint: "DESLIZA PARA AVANZAR LA SECUENCIA",
    elementsLabel: "ORIGEN ARTESANAL:",
    chapters: [
      {
        range: [0.0, 0.3],
        beat: "ACTO 01 / 03",
        badge: "PIGMENTOS NATURALES Y TOKAPU",
        tagline: "0–30% • TEXTIL EN DETALLE",
        headline: "Geometría Tejida y Tintes Vivos",
        subtext: "Rojo Pirqa • Índigo del Pacífico • Oro Inti",
        description:
          "Los motivos tokapu de rombos escalonados nacen pasada a pasada. Los hilos teñidos con cochinilla, hojas silvestres de chilca y arcilla mineral conservan un color que madura con las décadas.",
        metric: "18.5µm ALPACA BEBÉ",
        highlight: "Dactylopius coccus • Indigofera • Hilado a mano 2 cabos",
        icon: "layers",
      },
      {
        range: [0.3, 0.75],
        beat: "ACTO 02 / 03",
        badge: "TALLER DE ADOBE Y CEDRO",
        tagline: "30–75% • LA MAESTRA TEJEDORA",
        headline: "Tensión Serena en el Telar de Adobe",
        subtext: "Oficio en Telar de Cintura y Pedal",
        description:
          "Bajo vigas de adobe secadas al sol, una maestra tejedora inspecciona la tensión de un tejido recién terminado, comprobando cada orillo al tacto bajo la luz diáfana de los Andes.",
        metric: "42–68 HORAS DE TELAR",
        highlight: "Cooperativa de Chinchero • Telar de Cedro • Cero Sintéticos",
        icon: "eye",
      },
      {
        range: [0.75, 1.0],
        beat: "ACTO 03 / 03",
        badge: "ORIGEN EN ALTA MONTAÑA",
        tagline: "75–100% • EL ALTIPLANO",
        headline: "Hacia la Meseta Ventosa",
        subtext: "3,762m SNM — Horizonte del Valle Sagrado",
        description:
          "Tras la puerta tallada en cedro aguarda el origen: alpacas y llamas de pastoreo libre cuyo vellón de fibra hueca evolucionó para abrigar frente a las heladas a cuatro mil metros de altura.",
        metric: "3,762m SNM — CHINCHERO",
        highlight: "Fibra Térmica Hueca • Pastoreo Regenerativo",
        icon: "mountain",
      },
    ] as ScrollChapter[],
  },

  fiberAndLoom: {
    sectionId: "fiber-loom",
    eyebrow: "CAPÍTULO I — LA FIBRA Y EL TELAR",
    title: "Dos Vellones de Altura, Una Herencia Viva",
    description:
      "El verdadero tejido andino comienza con la selección de la fibra. Antes de que una sola hebra cruce la lanzadera, cada vellón se clasifica a mano según su finura en micras: Alpaca Bebé para suéteres suaves al contacto con la piel y Llama de Altura para ponchos resistentes a la intemperie.",
    fibers: [
      {
        id: "baby-alpaca",
        eyebrow: "FIBRA PRINCIPAL DE PUNTO",
        title: "Alpaca Royal y Bebé",
        micron: "18.5µm – 20.1µm",
        altitude: "4,100m SNM • AUSANGATE",
        summary:
          "Esquilada una vez al año de los cortes más finos del pecho y los hombros. Sus bolsas de aire microscópicas brindan tres veces más abrigo que la lana de oveja con la mitad de peso, sin lanolina ni picazón.",
        attributes: [
          { label: "DIÁMETRO EN MICRAS", value: "18.5µm" },
          { label: "PERFIL TÉRMICO", value: "AISLAMIENTO DE FIBRA HUECA" },
          { label: "TACTO EN PIEL", value: "SEDOSO / HIPOALERGÉNICO" },
        ],
        idealFor: "Suéteres tejidos a mano, cárdigans de herencia y chalinas ligeras",
        accentColor: "var(--color-primary)",
      },
      {
        id: "highland-llama",
        eyebrow: "FIBRA DE ABRIGO Y PONCHOS",
        title: "Lana de Llama de Altura",
        micron: "28.0µm – 32.0µm",
        altitude: "3,850m SNM • MARAS Y CHINCHERO",
        summary:
          "Descerdada a mano para separar el pelo grueso exterior del subpelo mullido. Naturalmente hidrofóbica y estructurada, la fibra de llama sostiene con firmeza la geometría aguayo y protege ante chubascos de cordillera.",
        attributes: [
          { label: "DIÁMETRO EN MICRAS", value: "29.5µm" },
          { label: "DEFENSA CLIMÁTICA", value: "CAÍDA HIDROFÓBICA" },
          { label: "ESTRUCTURA DE TRAMA", value: "URDIMBRE DE ALTA TENACIDAD" },
        ],
        idealFor: "Ponchos ceremoniales, ruanas reversibles y capas de montaña",
        accentColor: "var(--color-tertiary)",
      },
    ] as FiberSpec[],
    dyesTitle: "Archivo de Pigmentos Botánicos y Minerales",
    dyesSubtitle:
      "Cero tintes petroquímicos. Cada madeja se mordienta con alumbre andino y hierve en ollas de barro sobre brasas de eucalipto.",
    swatches: [
      {
        name: "Inti Gold",
        quechuaName: "Inti • Q’illu",
        hex: "#E5A912",
        source: "Flores silvestres de q’olle y caléndula cocidas a fuego lento",
        notes: "Pigmento dorado solar reservado para franjas ceremoniales.",
      },
      {
        name: "Kantuta Pink",
        quechuaName: "Kantuta • Puka",
        hex: "#D11956",
        source: "Cochinilla altoandina y pétalos silvestres de montaña",
        notes: "Magenta vivo que evoca la flor sagrada de la Kantuta.",
      },
      {
        name: "Pacific Blue",
        quechuaName: "Anqas • Añil",
        hex: "#162A7B",
        source: "Hojas fermentadas de Indigofera en tinas de piedra",
        notes: "Cobalto profundo logrado mediante tres inmersiones minerales.",
      },
      {
        name: "Pirqa Red",
        quechuaName: "Pirqa • Cochinilla",
        hex: "#B71C1C",
        source: "Dactylopius coccus molida con arcilla ferrosa",
        notes: "Carmesí terroso anclado en los tonos de la piedra inca.",
      },
      {
        name: "Allpa Charcoal",
        quechuaName: "Allpa • Yana",
        hex: "#2B2B2A",
        source: "Alpaca negra sin teñir y limo volcánico de río",
        notes: "Neutro obsidiana profundo para contraste estructural.",
      },
      {
        name: "Yuraq Wool",
        quechuaName: "Yuraq • Millma",
        hex: "#EBE7DF",
        source: "Vellón crudo sin blanquear de alpaca y llama de altura",
        notes: "Crema natural al sol: el lienzo de todo aguayo.",
      },
    ] as DyeSwatch[],
    quoteBanner: {
      eyebrow: "MANIFIESTO DEL TELAR • CHINCHERO",
      quote:
        "No tejemos para correr tras la temporada. Un solo poncho toma cuarenta horas en el telar para abrigar a tres generaciones.",
      attribution: "MAESTRA NAYDA QUISPE • GREMIO DE TEJEDORAS DE CHINCHERO",
    },
  },

  garments: {
    sectionId: "garments",
    eyebrow: "CAPÍTULO II — PRENDAS CURADAS",
    title: "Tejidas para la Altura, Terminadas a Mano",
    description:
      "Cada pieza numerada se teje en telar o a dos agujas en pequeños lotes estacionales junto a familias maestras de Chinchero, Pisac y el macizo del Ausangate.",
    stats: [
      { value: "18.5µm", label: "GRADO ALPACA BEBÉ" },
      { value: "100%", label: "TINTE BOTÁNICO Y MINERAL" },
      { value: "42–68h", label: "HORAS DE TELAR POR PIEZA" },
    ] as StatItem[],
    cards: [
      {
        badge: "ORIGEN CHINCHERO",
        origin: "3,762m SNM • CHINCHERO",
        loomHours: "56 HORAS DE TELAR",
        micron: "29.0µm LLAMA Y ALPACA",
        title: "Poncho Ceremonial Aguayo Inti",
        description:
          "Tejido en telar de cintura tradicional con franjas crema sin teñir y rojo pirqa, rematado con símbolos tokapu de rombos escalonados.",
        fiber: "70% Llama de Altura Descerdada / 30% Alpaca Bebé",
        price: "$480 USD",
        ctaLabel: "Reservar Pieza",
        swatchHexes: ["#B71C1C", "#EBE7DF", "#162A7B"],
      },
      {
        badge: "ORIGEN AUSANGATE",
        origin: "4,100m SNM • OCONGATE",
        loomHours: "38 HORAS DE TEJIDO",
        micron: "18.5µm ALPACA BEBÉ",
        title: "Suéter Acanalado Ausangate",
        description:
          "Punto inglés denso de galga 5 en tono oro inti cálido. Volumen térmico ultraligero con hombros montados y puños remallados a mano.",
        fiber: "100% Alpaca Bebé Royal Pura",
        price: "$360 USD",
        ctaLabel: "Reservar Pieza",
        swatchHexes: ["#E5A912", "#EBE7DF", "#2B2B2A"],
      },
      {
        badge: "ORIGEN VALLE SAGRADO",
        origin: "2,972m SNM • PISAC",
        loomHours: "44 HORAS DE TELAR",
        micron: "19.5µm ALPACA BEBÉ",
        title: "Ruana Reversible Urubamba",
        description:
          "Tejido jacquard de doble faz que alterna azul pacífico profundo y crema yuraq, terminado con flecos retorcidos a mano en el bajo.",
        fiber: "100% Alpaca Bebé Cepillada",
        price: "$410 USD",
        ctaLabel: "Reservar Pieza",
        swatchHexes: ["#162A7B", "#EBE7DF", "#D11956"],
      },
      {
        badge: "ORIGEN MARAS",
        origin: "3,380m SNM • MARAS",
        loomHours: "64 HORAS DE TELAR",
        micron: "18.5µm ALPACA BEBÉ",
        title: "Cárdigan Herencia Salineras",
        description:
          "Cárdigan arquitectónico con cuello chal, botones tallados en asta y ribete interior en rojo pirqa y oro inti.",
        fiber: "100% Alpaca Bebé Hilada a Mano",
        price: "$445 USD",
        ctaLabel: "Reservar Pieza",
        swatchHexes: ["#2B2B2A", "#B71C1C", "#E5A912"],
      },
    ] as GarmentCard[],
  },

  footer: {
    sectionId: "heritage",
    eyebrow: "CAPÍTULO III — HERENCIA ALTOANDINA",
    headline: "Visita el Taller del Valle Sagrado",
    description:
      "Encarga un poncho a medida, solicita nuestro muestrario físico de fibras y tintes o reserva una cita privada en nuestro taller de Chinchero y patio en Cusco.",
    primaryCta: {
      label: "Solicitar Muestrario",
      href: "mailto:atelier@awanaandina.pe?subject=Solicitud%20de%20Muestrario",
    },
    newsletter: {
      title: "Crónica de Esquila Estacional",
      description:
        "Recibe avisos tranquilos cuando nuevos lotes de tintes naturales y ediciones numeradas salgan de los talleres altoandinos.",
      placeholder: "tu@correo.com",
      buttonLabel: "Unirse al Registro",
      subscribedLabel: "Registrado con Éxito",
    },
    aboutDescription:
      "Awana Andina colabora directamente con treinta y cuatro maestras tejedoras en Chinchero y Ocongate, preservando recetas de tintes precolombinas y precios justos por cosecha.",
    aboutBadge: "COOPERATIVA ALTOANDINA CERTIFICADA",
    location: {
      heading: "TALLER EN ALTURA",
      line1: "Calle Inca Roca 214, Chinchero",
      line2: "Cusco 08651, Valle Sagrado, Perú",
      coordinates: "13°23'33\"S 72°02'48\"W • 3,762m SNM",
    },
    hours: {
      heading: "HORARIO DEL TALLER",
      slots: [
        { label: "Telares:", schedule: "Lunes – Viernes", time: "09:00 – 17:30 PET" },
        { label: "Mercado:", schedule: "Sábado – Domingo", time: "10:00 – 14:00 PET" },
      ],
    },
    communications: {
      heading: "CONTACTO DIRECTO",
      email: "atelier@awanaandina.pe",
      phone: "+51 84 204 819",
    },
    secondaryLinks: ["PROCEDENCIA", "GUÍA DE CUIDADO", "COSECHA JUSTA"],
  },
} as const;
