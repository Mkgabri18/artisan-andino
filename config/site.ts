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
    subtitle: "3,762m AMSL • Chinchero, Peru",
    tagline: "Sacred Valley Loom & Alpaca Knitwear",
    copyrightHolder: "AWANA ANDINA ATELIER",
  },

  seo: {
    lang: "en",
    title: "Awana Andina | Handwoven Alpaca Knitwear & Highland Ponchos",
    description:
      "Authentic Peruvian highland knitwear and backstrap-woven ponchos crafted from 18.5µm baby alpaca and highland llama wool, dyed with cochineal, chilca, and fermented indigo.",
    keywords: [
      "Andean Knitwear",
      "Baby Alpaca Sweater",
      "Handwoven Poncho",
      "Chinchero Peru",
      "Natural Cochineal Dye",
      "Peruvian Highland Craft",
    ],
    author: "Awana Andina Atelier",
    openGraph: {
      title: "Awana Andina | From Highland Fleece to Sacred Valley Loom",
      description:
        "An interactive scrollytelling journey through Chinchero's adobe workshops, natural pigment vats, and 18.5µm baby alpaca textiles.",
      locale: "en_US",
    },
  },

  theme: {
    themeColor: "#F7F3EB",
    canvasBackground: "#1F1916",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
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
        label: "The Loom",
        mobileLabel: "01. The Loom (Scroll Story)",
        href: "#journey",
      },
      {
        label: "Fiber & Dye",
        mobileLabel: "02. Chapter I — Fiber & Dye",
        href: "#fiber-loom",
      },
      {
        label: "Garments",
        mobileLabel: "03. Chapter II — Curated Garments",
        href: "#garments",
      },
      {
        label: "Atelier",
        mobileLabel: "04. Chapter III — Highland Atelier",
        href: "#heritage",
        accent: true,
      },
    ] as NavItem[],
    cta: {
      label: "Private Fitting",
      href: "#heritage",
    },
  },

  preloader: {
    topLeft: "CHINCHERO ATELIER",
    topCenter: "3,762m AMSL • 13°23'33\"S 72°02'48\"W",
    topRight: "SACRED VALLEY, PERU",
    eyebrow: "Chapter 00 • Unbleached Fleece & Natural Dye",
    quote:
      "Every thread carries the altitude of the cordillera and the memory of the hands that spun it.",
    progressLabel: "PREPARING LOOM SEQUENCE",
    footerLeft: "18.5µm BABY ALPACA & LLAMA WOOL",
    footerRight: "SCROLL-LINKED ARCHIVE",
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
    topHudSubtitle: "3,762m AMSL — CHINCHERO, PERU",
    metricLabel: "ACTIVE BEAT",
    overlayHero: {
      badge: "HANDWOVEN IN THE PERUVIAN HIGHLANDS",
      headline: "Threads of the Cordillera",
      description:
        "Follow the quiet journey of unbleached alpaca fleece—from natural cochineal dye vats and cedar-framed adobe looms to the windswept altiplano.",
      scrollCtaDesktop: "SCROLL TO UNWIND THE THREAD",
      scrollCtaMobile: "SCROLL TO EXPLORE",
    },
    bottomScrollHint: "SCROLL TO ADVANCE SEQUENCE",
    elementsLabel: "CRAFT PROVENANCE:",
    chapters: [
      {
        range: [0.0, 0.3],
        beat: "BEAT 01 / 03",
        badge: "NATURAL PIGMENTS & TOKAPU",
        tagline: "0–30% • MACRO TEXTILE",
        headline: "Handwoven Geometry & Living Dyes",
        subtext: "Cochineal Crimson • Fermented Indigo • Saffron",
        description:
          "Stepped-diamond tokapu motifs emerge one pick at a time. Yarns steeped in crushed cochineal, wild chilca leaves, and highland mineral clay hold color that deepens over decades.",
        metric: "18.5µm BABY ALPACA",
        highlight: "Dactylopius coccus • Indigofera • Hand-spun 2-ply",
        icon: "layers",
      },
      {
        range: [0.3, 0.75],
        beat: "BEAT 02 / 03",
        badge: "ADOBE & CEDAR WORKSHOP",
        tagline: "30–75% • THE MASTER WEAVER",
        headline: "Quiet Tension Inside the Adobe Loom",
        subtext: "Backstrap & Treadle Craftsmanship",
        description:
          "Beneath sun-dried adobe beams, a master weaver inspects the rib tension of freshly finished knitwear—checking every selvedge by touch in diffused Andean daylight.",
        metric: "42–68 LOOM HOURS",
        highlight: "Chinchero Cooperative • Cedar Loom • Zero Synthetics",
        icon: "eye",
      },
      {
        range: [0.75, 1.0],
        beat: "BEAT 03 / 03",
        badge: "HIGH-ALTITUDE ORIGIN",
        tagline: "75–100% • THE ALTIPLANO",
        headline: "Out to the Windswept Plateau",
        subtext: "3,762m AMSL — Sacred Valley Horizon",
        description:
          "Beyond the carved cedar doorway lies the source: free-grazing alpacas and llamas whose hollow-core fleece evolved to insulate against frosts four thousand meters above sea level.",
        metric: "3,762m AMSL — CHINCHERO",
        highlight: "Hollow-Core Thermal Fiber • Regenerative Grazing",
        icon: "mountain",
      },
    ] as ScrollChapter[],
  },

  fiberAndLoom: {
    sectionId: "fiber-loom",
    eyebrow: "CHAPTER I — THE FIBER & THE LOOM",
    title: "Two Highland Fleeces, One Living Heritage",
    description:
      "True Andean knitwear begins with fiber selection. Before a single thread meets the shuttle, fleeces are sorted by hand into distinct micron grades—pairing gossamer Baby Alpaca for skin-soft sweaters with resilient Highland Llama for weather-shedding ponchos.",
    fibers: [
      {
        id: "baby-alpaca",
        eyebrow: "PRIMARY KNITWEAR FIBER",
        title: "Royal & Baby Alpaca",
        micron: "18.5µm – 20.1µm",
        altitude: "4,100m AMSL • AUSANGATE",
        summary:
          "Sheared once a year from the first and finest clips along the chest and shoulder. Microscopic hollow air pockets deliver three times the warmth of sheep’s wool at half the weight, without lanolin or itch.",
        attributes: [
          { label: "MICRON DIAMETER", value: "18.5µm" },
          { label: "THERMAL PROFILE", value: "HOLLOW-CORE INSULATION" },
          { label: "SURFACE FEEL", value: "SILK-LIKE / HYPOALLERGENIC" },
        ],
        idealFor: "Hand-knitted crewneck sweaters, heirloom cardigans & next-to-skin scarves",
        accentColor: "var(--color-primary)",
      },
      {
        id: "highland-llama",
        eyebrow: "OUTERWEAR & PONCHO FIBER",
        title: "Highland Llama Wool",
        micron: "28.0µm – 32.0µm",
        altitude: "3,850m AMSL • MARAS & CHINCHERO",
        summary:
          "De-haired by hand to separate coarse guard hairs from the lofty undercoat. Naturally water-repellent and structured, llama wool holds crisp aguayo geometry and shields against sudden cordillera squalls.",
        attributes: [
          { label: "MICRON DIAMETER", value: "29.5µm" },
          { label: "WEATHER DEFENSE", value: "HYDROPHOBIC OUTER DRAPE" },
          { label: "WEAVE STRUCTURE", value: "HIGH-TENSILE WARP" },
        ],
        idealFor: "Ceremonial ponchos, reversible ruanas & wind-resistant highland capes",
        accentColor: "var(--color-tertiary)",
      },
    ] as FiberSpec[],
    dyesTitle: "Botanical & Mineral Dye Archive",
    dyesSubtitle:
      "Zero petrochemical pigments. Every skein is mordanted with Andean alum salt and simmered in clay vats over eucalyptus embers.",
    swatches: [
      {
        name: "Cochineal Crimson",
        quechuaName: "Puka • Cochinilla",
        hex: "#A62639",
        source: "Dactylopius coccus harvested from highland prickly pear",
        notes: "Shifted toward deep carmine with lime juice and wood-ash.",
      },
      {
        name: "Terracotta & Vicuña Ochre",
        quechuaName: "K’illu • Q’olle",
        hex: "#C86D2D",
        source: "Wild marigold blossoms, eucalyptus bark & iron-rich clay",
        notes: "Warm earthen saffron evoking sun-baked adobe walls.",
      },
      {
        name: "Andean Indigo",
        quechuaName: "Anqas • Añil",
        hex: "#1E4E68",
        source: "Fermented Indigofera leaves steeped in stone vats",
        notes: "Layered in three dips for deep nocturnal cobalt.",
      },
      {
        name: "Mineral Turquoise",
        quechuaName: "Q’omer • Chilca & Copper",
        hex: "#2E8B75",
        source: "Chilca foliage over-dyed with oxidized mineral salts",
        notes: "Reserved for sacred mountain border accents.",
      },
    ] as DyeSwatch[],
    quoteBanner: {
      eyebrow: "WEAVER’S MANIFESTO • CHINCHERO",
      quote:
        "We do not weave to outrun the season. A single poncho takes forty hours at the loom so it may warm three generations.",
      attribution: "MAESTRA NAYDA QUISPE • CHINCHERO WEAVERS GUILD",
    },
  },

  garments: {
    sectionId: "garments",
    eyebrow: "CHAPTER II — CURATED GARMENTS",
    title: "Woven for Elevation, Finished by Hand",
    description:
      "Each numbered piece is loomed or hand-knitted in small seasonal batches by partner families across Chinchero, Pisac, and the Ausangate massif.",
    stats: [
      { value: "18.5µm", label: "BABY ALPACA GRADE" },
      { value: "100%", label: "BOTANICAL & MINERAL DYE" },
      { value: "42–68h", label: "LOOM HOURS PER PIECE" },
    ] as StatItem[],
    cards: [
      {
        badge: "CHINCHERO ORIGIN",
        origin: "3,762m AMSL • CHINCHERO",
        loomHours: "56 LOOM HOURS",
        micron: "29.0µm LLAMA & ALPACA",
        title: "Inti Ceremonial Aguayo Poncho",
        description:
          "Woven on a traditional backstrap loom in unbleached cream and cochineal crimson bands, bordered with stepped-diamond tokapu protection symbols.",
        fiber: "70% De-Haired Highland Llama / 30% Baby Alpaca",
        price: "$480 USD",
        ctaLabel: "Reserve Piece",
        swatchHexes: ["#A62639", "#F7F3EB", "#1E4E68"],
      },
      {
        badge: "AUSANGATE ORIGIN",
        origin: "4,100m AMSL • OCONGATE",
        loomHours: "38 KNITTING HOURS",
        micron: "18.5µm BABY ALPACA",
        title: "Ausangate Fisherman Rib Sweater",
        description:
          "Dense 5-gauge hand-linked fisherman rib in warm terracotta ochre. Weightless thermal loft with saddle shoulders and hand-finished cuffs.",
        fiber: "100% Unblended Royal Baby Alpaca",
        price: "$360 USD",
        ctaLabel: "Reserve Piece",
        swatchHexes: ["#C86D2D", "#EDE5D8", "#231C18"],
      },
      {
        badge: "SACRED VALLEY ORIGIN",
        origin: "2,972m AMSL • PISAC",
        loomHours: "44 LOOM HOURS",
        micron: "19.5µm BABY ALPACA",
        title: "Urubamba Reversible Ruana",
        description:
          "Double-faced jacquard weave reversing from deep Andean indigo to raw alpaca cream, finished with hand-twisted fringe along the lower hem.",
        fiber: "100% Brushed Baby Alpaca",
        price: "$410 USD",
        ctaLabel: "Reserve Piece",
        swatchHexes: ["#1E4E68", "#F7F3EB", "#2E8B75"],
      },
      {
        badge: "MARAS ORIGIN",
        origin: "3,380m AMSL • MARAS",
        loomHours: "64 LOOM HOURS",
        micron: "18.5µm BABY ALPACA",
        title: "Salineras Heritage Cardigan",
        description:
          "Architectural shawl-collar cardigan featuring carved horn buttons and subtle mineral-turquoise selvedge piping along the interior placket.",
        fiber: "100% Hand-Spun Baby Alpaca",
        price: "$445 USD",
        ctaLabel: "Reserve Piece",
        swatchHexes: ["#231C18", "#A62639", "#2E8B75"],
      },
    ] as GarmentCard[],
  },

  footer: {
    sectionId: "heritage",
    eyebrow: "CHAPTER III — HIGH-ALTITUDE HERITAGE",
    headline: "Visit the Sacred Valley Atelier",
    description:
      "Commission a bespoke-sized poncho, request fiber swatch cards by post, or book a private appointment at our Chinchero showroom and Cusco courtyard.",
    primaryCta: {
      label: "Request Swatch Book",
      href: "mailto:atelier@awanaandina.pe?subject=Swatch%20Book%20Request",
    },
    newsletter: {
      title: "Seasonal Shearing Dispatch",
      description:
        "Receive quiet dispatches when new natural-dye lots and numbered loom editions leave the highland workshops.",
      placeholder: "you@domain.com",
      buttonLabel: "Join the Ledger",
      subscribedLabel: "Added to the Ledger",
    },
    aboutDescription:
      "Awana Andina partners directly with thirty-four master weavers in Chinchero and Ocongate, preserving pre-Columbian dye recipes and fair-harvest wool pricing.",
    aboutBadge: "CERTIFIED HIGHLAND COOPERATIVE",
    location: {
      heading: "HIGHLAND WORKSHOP",
      line1: "Calle Inca Roca 214, Chinchero",
      line2: "Cusco 08651, Sacred Valley, Peru",
      coordinates: "13°23'33\"S 72°02'48\"W • 3,762m AMSL",
    },
    hours: {
      heading: "ATELIER HOURS",
      slots: [
        { label: "Looms:", schedule: "Monday – Friday", time: "09:00 – 17:30 PET" },
        { label: "Market:", schedule: "Saturday – Sunday", time: "10:00 – 14:00 PET" },
      ],
    },
    communications: {
      heading: "DIRECT DISPATCH",
      email: "atelier@awanaandina.pe",
      phone: "+51 84 204 819",
    },
    secondaryLinks: ["PROVENANCE", "CARE GUIDE", "FAIR HARVEST"],
  },
} as const;
