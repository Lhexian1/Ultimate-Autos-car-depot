export type LuxuryBrandName = 'Lexus' | 'BMW' | 'Mercedes-Benz' | 'Toyota' | 'Acura';
export type MegaMenuBrandTab = 'All Brands' | LuxuryBrandName;
export type MegaMenuBodyStyle = 'All' | 'SUV' | 'Sedan' | 'Coupe' | 'Pickup';
export type ShowcaseCategoryFilter = 'All' | 'SUV' | 'Sedan' | 'Pickup' | 'Luxury';

export interface MultiBrandShowcaseItem {
  id: string;
  brand: LuxuryBrandName;
  model: string;
  bodyStyle: Exclude<MegaMenuBodyStyle, 'All'>;
  showcaseCategories: Exclude<ShowcaseCategoryFilter, 'All'>[];
  conditionLabel: 'Brand New' | 'Certified Pre-Owned';
  tagline: string;
  specSummary: string;
  priceNgn: number;
  imageKey: string;
  to: string;
  isFeatured?: boolean;
}

export interface HeroSlideItem {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  imageKey: string;
  imageAlt: string;
  primaryCtaLabel: string;
  primaryCtaTo: string;
  secondaryCtaLabel: string;
  secondaryCtaTo: string;
}

export interface OwnershipHighlightItem {
  id: string;
  title: string;
  description: string;
  metric: string;
  to: string;
}

export interface NewsArticleItem {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  imageKey: string;
  featured?: boolean;
}

export interface ShowroomLocationItem {
  id: string;
  name: string;
  badgeLabel: string;
  address: string;
  hours: string;
  phone: string;
  whatsapp: string;
  imageKey: string;
  description: string;
}

export const MEGA_MENU_BRANDS: MegaMenuBrandTab[] = [
  'All Brands',
  'Lexus',
  'BMW',
  'Mercedes-Benz',
  'Toyota',
  'Acura',
];

export const MEGA_MENU_BODY_STYLES: MegaMenuBodyStyle[] = [
  'All',
  'SUV',
  'Sedan',
  'Coupe',
  'Pickup',
];

export const SHOWCASE_BRAND_TABS: MegaMenuBrandTab[] = [
  'All Brands',
  'Lexus',
  'BMW',
  'Mercedes-Benz',
  'Toyota',
  'Acura',
];

export const SHOWCASE_CATEGORY_TABS: ShowcaseCategoryFilter[] = [
  'All',
  'SUV',
  'Sedan',
  'Pickup',
  'Luxury',
];

export const SHOWCASE_MODELS: MultiBrandShowcaseItem[] = [
  {
    id: 'lexus-rx350-fsport',
    brand: 'Lexus',
    model: 'RX 350 F-Sport',
    bodyStyle: 'SUV',
    showcaseCategories: ['SUV', 'Luxury'],
    conditionLabel: 'Certified Pre-Owned',
    tagline: 'Executive Luxury Crossover',
    specSummary: '3.5L V6 · 8-Speed Auto · AWD',
    priceNgn: 44500000,
    imageKey: 'lexusRx',
    to: '/vehicles/lexus-rx350-fsport-2018',
    isFeatured: true,
  },
  {
    id: 'lexus-lx600-ultra',
    brand: 'Lexus',
    model: 'LX 600 Ultra Luxury',
    bodyStyle: 'SUV',
    showcaseCategories: ['SUV', 'Luxury'],
    conditionLabel: 'Brand New',
    tagline: 'Flagship Full-Size Luxury SUV',
    specSummary: '3.4L Twin-Turbo V6 · 10-Speed Auto',
    priceNgn: 185000000,
    imageKey: 'heroSuv',
    to: '/vehicles/lexus-lx600-2024',
    isFeatured: true,
  },
  {
    id: 'mercedes-gle450-amg',
    brand: 'Mercedes-Benz',
    model: 'GLE 450 4MATIC AMG',
    bodyStyle: 'SUV',
    showcaseCategories: ['SUV', 'Luxury'],
    conditionLabel: 'Brand New',
    tagline: 'Mild-Hybrid Command SUV',
    specSummary: '3.0L Inline-6 Turbo · 9G-TRONIC',
    priceNgn: 138000000,
    imageKey: 'mercedesGleHero',
    to: '/vehicles/mercedes-gle450-2024',
    isFeatured: true,
  },
  {
    id: 'mercedes-c300-amg',
    brand: 'Mercedes-Benz',
    model: 'C 300 AMG Line',
    bodyStyle: 'Sedan',
    showcaseCategories: ['Sedan', 'Luxury'],
    conditionLabel: 'Certified Pre-Owned',
    tagline: 'Refined Executive Sports Sedan',
    specSummary: '2.0L Turbo EQ Boost · Digital Cockpit',
    priceNgn: 64500000,
    imageKey: 'mercedesC300Profile',
    to: '/vehicles/mercedes-c300-2022',
    isFeatured: true,
  },
  {
    id: 'bmw-x5-msport',
    brand: 'BMW',
    model: 'X5 xDrive40i M-Sport',
    bodyStyle: 'SUV',
    showcaseCategories: ['SUV', 'Luxury'],
    conditionLabel: 'Brand New',
    tagline: 'Precision Driving Performance SUV',
    specSummary: '3.0L TwinPower Turbo · xDrive AWD',
    priceNgn: 129000000,
    imageKey: 'bmwX5Profile',
    to: '/vehicles/bmw-x5-msport-2023',
    isFeatured: true,
  },
  {
    id: 'bmw-5series-530i',
    brand: 'BMW',
    model: '530i M-Sport Sedan',
    bodyStyle: 'Sedan',
    showcaseCategories: ['Sedan', 'Luxury'],
    conditionLabel: 'Certified Pre-Owned',
    tagline: 'Executive Business Athlete',
    specSummary: '2.0L TwinPower Turbo · 8-Speed Steptronic',
    priceNgn: 69000000,
    imageKey: 'bmwMercedesHero',
    to: '/vehicles/bmw-530i-2022',
    isFeatured: true,
  },
  {
    id: 'toyota-land-cruiser-300',
    brand: 'Toyota',
    model: 'Land Cruiser 300 VX',
    bodyStyle: 'SUV',
    showcaseCategories: ['SUV', 'Luxury'],
    conditionLabel: 'Brand New',
    tagline: 'Unmatched All-Terrain Prestige',
    specSummary: '3.5L Twin-Turbo V6 · Full-Time 4WD',
    priceNgn: 162000000,
    imageKey: 'landCruiserProfile',
    to: '/vehicles/toyota-landcruiser-2024',
    isFeatured: true,
  },
  {
    id: 'toyota-camry-xse',
    brand: 'Toyota',
    model: 'Camry XSE V6',
    bodyStyle: 'Sedan',
    showcaseCategories: ['Sedan'],
    conditionLabel: 'Certified Pre-Owned',
    tagline: 'Clean Foreign Used Executive Sedan',
    specSummary: '2.5L / 3.5L · Panoramic Glass Roof',
    priceNgn: 29500000,
    imageKey: 'camrySilver',
    to: '/vehicles/toyota-camry-xse-2020',
    isFeatured: true,
  },
  {
    id: 'toyota-hilux-grsport',
    brand: 'Toyota',
    model: 'Hilux / Tundra Double Cab',
    bodyStyle: 'Pickup',
    showcaseCategories: ['Pickup'],
    conditionLabel: 'Brand New',
    tagline: 'Heavy-Duty Executive Utility Pickup',
    specSummary: '4WD · Crew Cab · Leather Interior',
    priceNgn: 78500000,
    imageKey: 'landCruiserProfile',
    to: '/vehicles/toyota-tundra-2023',
    isFeatured: false,
  },
  {
    id: 'acura-mdx-types',
    brand: 'Acura',
    model: 'MDX Type S Advance',
    bodyStyle: 'SUV',
    showcaseCategories: ['SUV', 'Luxury'],
    conditionLabel: 'Brand New',
    tagline: 'Precision Crafted 3-Row SUV',
    specSummary: '3.0L Turbo V6 · SH-AWD · 355 HP',
    priceNgn: 82000000,
    imageKey: 'acuraMdxProfile',
    to: '/vehicles/acura-mdx-2023',
    isFeatured: true,
  },
  {
    id: 'acura-tlx-aspec',
    brand: 'Acura',
    model: 'TLX A-Spec SH-AWD',
    bodyStyle: 'Sedan',
    showcaseCategories: ['Sedan', 'Luxury'],
    conditionLabel: 'Certified Pre-Owned',
    tagline: 'Sculpted Sport Sedan Handling',
    specSummary: '2.0L VTEC Turbo · ELS Studio 3D Audio',
    priceNgn: 46500000,
    imageKey: 'darkSedan',
    to: '/vehicles/acura-tlx-2022',
    isFeatured: false,
  },
  {
    id: 'lexus-is-convertible',
    brand: 'Lexus',
    model: 'IS 350 / LC Coupe & Cabriolet',
    bodyStyle: 'Coupe',
    showcaseCategories: ['Luxury'],
    conditionLabel: 'Certified Pre-Owned',
    tagline: 'Grand Touring Coupe Silhouette',
    specSummary: 'V6 Naturally Aspirated · F-Sport Package',
    priceNgn: 38000000,
    imageKey: 'lexusConvertible',
    to: '/vehicles/lexus-isc-convertible-2013',
    isFeatured: false,
  },
];

export const HERO_SLIDER_ITEMS: HeroSlideItem[] = [
  {
    id: 'slide-mercedes-gle-prestige',
    eyebrow: '',
    headline: 'Drive Prestige. Own With Confidence.',
    description:
      'Curated Luxury & Executive Vehicles — Lexus, Mercedes-Benz, BMW, Toyota & Acura',
    imageKey: 'mercedesGleHero',
    imageAlt: 'Mercedes-Benz GLE 450 AMG Line luxury SUV in a modern glass-and-concrete architectural showroom',
    primaryCtaLabel: 'Explore Inventory',
    primaryCtaTo: '/vehicles',
    secondaryCtaLabel: 'Book A Test Drive',
    secondaryCtaTo: '/contact?subject=test-drive',
  },
  {
    id: 'slide-bmw-executive-sedans',
    eyebrow: 'BRAND NEW & CERTIFIED PRE-OWNED',
    headline: 'German & Japanese Engineering, Ready Today.',
    description:
      'Explore freshly inspected Lexus RX & LX, BMW X5 & 5 Series, Mercedes-Benz GLE & C 300, Toyota Land Cruiser, and Acura MDX.',
    imageKey: 'bmwMercedesHero',
    imageAlt: 'Silver BMW 5 Series executive sedan beside a glass automotive gallery at golden hour',
    primaryCtaLabel: 'Browse Luxury Lineup',
    primaryCtaTo: '/luxury',
    secondaryCtaLabel: 'Book A Test Drive',
    secondaryCtaTo: '/contact?subject=test-drive',
  },
  {
    id: 'slide-certified-preowned',
    eyebrow: '150-POINT DIAGNOSTIC INSPECTION',
    headline: 'Verified Provenance. Zero Intermediaries.',
    description:
      'Full OBD-II diagnostics, verified VIN history, and complete Nigerian customs clearing documentation before keys exchange hands.',
    imageKey: 'lexusRx',
    imageAlt: 'Lexus RX luxury SUV inspected and ready for test drive',
    primaryCtaLabel: 'Shop Pre-Owned',
    primaryCtaTo: '/foreign-used',
    secondaryCtaLabel: 'Chat on WhatsApp',
    secondaryCtaTo: 'https://wa.me/2348165695833',
  },
];

export const OWNERSHIP_HIGHLIGHTS: OwnershipHighlightItem[] = [
  {
    id: 'highlight-delivery',
    title: 'Nationwide Vehicle Delivery',
    description:
      'Secure insured flatbed transport and tracked inter-state handover to Abuja, Port Harcourt, Enugu, and across Nigeria.',
    metric: 'All 36 States',
    to: '/why-choose-us',
  },
  {
    id: 'highlight-inspection',
    title: '150-Point Diagnostic Inspection',
    description:
      'Compression testing, suspension geometry, AC tropical cooling check, and full VIN & Carfax audit before showroom display.',
    metric: '150 Checks',
    to: '/why-choose-us',
  },
  {
    id: 'highlight-papers',
    title: 'Verified Customs & Title History',
    description:
      'Complete original customs clearing papers, Form M verification, and direct ownership documentation prior to payment.',
    metric: 'Full Paperwork',
    to: '/faq',
  },
  {
    id: 'highlight-sourcing',
    title: 'Pre-Order Sourcing & Trade-In',
    description:
      'Bespoke direct import sourcing and transparent executive upgrade evaluations tailored to your preferred trim and budget.',
    metric: 'Direct Sourcing',
    to: '/request-vehicle',
  },
];

export const EDITORIAL_NEWS_ARTICLES: NewsArticleItem[] = [
  {
    id: 'news-luxury-suv-comparison',
    category: 'Model Comparison',
    date: 'December 2026',
    readTime: '5 min read',
    title: 'Lexus RX 350 vs. BMW X5 vs. Mercedes-Benz GLE: Choosing Your Executive SUV in Lagos',
    excerpt:
      'Comparing ride comfort on island bridges, maintenance predictability, ground clearance, and long-term resale strength across Nigeria’s top three luxury crossovers.',
    body: [
      'For Lagos executives choosing between a Lexus RX 350, BMW X5, or Mercedes-Benz GLE 450, the decision comes down to how you balance suspension refinement, cabin tech, and long-term service simplicity.',
      'The Lexus RX 350 and Toyota Land Cruiser platforms consistently command the strongest Nigerian resale retention thanks to naturally aspirated longevity and parts availability. Meanwhile, the Mercedes-Benz GLE 450 and BMW X5 xDrive40i elevate highway composure, acoustic insulation, and MBUX/iDrive cockpit prestige.',
      'Visit our Lagos showroom to inspect all three models side-by-side—or book a scheduled test drive to experience each cabin firsthand.',
    ],
    imageKey: 'bmwMercedesHero',
    featured: true,
  },
  {
    id: 'news-150-point-checklist',
    category: 'Buying Guide',
    date: 'November 2026',
    readTime: '4 min read',
    title: 'Inside Our 150-Point Diagnostic Inspection for Acura, Lexus, and German Sedans',
    excerpt:
      'How Ultimate Autos NG validates transmission health, tropical AC output, undercarriage integrity, and original customs clearance before any listing goes live.',
    body: [
      'Luxury vehicles from BMW, Mercedes-Benz, Lexus, and Acura feature sophisticated multi-zone electronics and adaptive suspension systems that require factory-grade OBD-II telemetry scans prior to purchase.',
      'Every unit entering our Lagos inventory passes 150 checks across engine compression, gearbox shift mapping, cooling pressure under afternoon ambient heat, and full title authenticity verification.',
    ],
    imageKey: 'careBay',
  },
  {
    id: 'news-toyota-landcruiser-guide',
    category: 'Ownership Spotlight',
    date: 'October 2026',
    readTime: '4 min read',
    title: 'Why the Toyota Land Cruiser 300 & Acura MDX Lead Executive Fleet Upgrades',
    excerpt:
      'From bulletproof resale value and three-row family utility to seamless pre-order sourcing tailored to Nigerian highway conditions.',
    body: [
      'Executive buyers and corporate fleets increasingly combine the rugged authority of the Toyota Land Cruiser 300 with the agile three-row refinement of the Acura MDX Type S.',
      'Our bespoke Pre-Order Sourcing desk handles trim selection, pre-export condition inspection, customs clearance, and insured door-to-door delivery anywhere in Nigeria.',
    ],
    imageKey: 'showroomExterior',
  },
];

export const SHOWROOM_LOCATIONS: ShowroomLocationItem[] = [
  {
    id: 'branch-lekki-flagship',
    name: 'Lekki Phase 1 Flagship Showroom',
    badgeLabel: 'Primary Gallery',
    address: 'Plot 14, Admiralty Way, Lekki Phase 1, Lagos, Nigeria',
    hours: 'Sunday: Closed (Call 0816 569 5833 to confirm Monday – Saturday showroom hours)',
    phone: '0816 569 5833',
    whatsapp: '+2348165695833',
    imageKey: 'showroomExterior',
    description:
      'Private indoor viewing gallery featuring curated Brand New and Certified Pre-Owned Lexus, BMW, Mercedes-Benz, Toyota, and Acura vehicles.',
  },
  {
    id: 'branch-vi-diagnostic',
    name: 'Victoria Island Inspection & Handover Lounge',
    badgeLabel: 'Diagnostic & Delivery',
    address: 'Adeola Odeku Street, Victoria Island, Lagos, Nigeria',
    hours: 'Sunday: Closed (Private test drives & mechanic inspections Monday – Saturday)',
    phone: '0816 569 5833',
    whatsapp: '+2348165695833',
    imageKey: 'careBay',
    description:
      'Equipped 150-point pre-delivery diagnostic bay for third-party mechanic inspections, paperwork audits, and white-glove client handovers.',
  },
  {
    id: 'branch-ikeja-concierge',
    name: 'Ikeja GRA Mainland Executive Desk',
    badgeLabel: 'Sourcing & Pre-Order',
    address: 'Isaac John Street, Ikeja GRA, Lagos, Nigeria',
    hours: 'Sunday: Closed (Direct WhatsApp concierge responses Monday – Saturday)',
    phone: '0816 569 5833',
    whatsapp: '+2348165695833',
    imageKey: 'mercedesGleHero',
    description:
      'Mainland client consultation desk for custom vehicle sourcing, corporate fleet acquisitions, and interstate dispatch coordination.',
  },
];

/**
 * Pure filter for the Inventory full-width mega-menu.
 */
export function filterMegaMenuModels<T extends { brand: LuxuryBrandName; bodyStyle: string }>(
  models: T[],
  brandTab: MegaMenuBrandTab,
  bodyStyle: MegaMenuBodyStyle
): T[] {
  return models.filter((item) => {
    if (brandTab !== 'All Brands' && item.brand !== brandTab) return false;
    if (bodyStyle !== 'All' && item.bodyStyle !== bodyStyle) return false;
    return true;
  });
}

/**
 * Pure filter for the "Browse By Brand & Body Style" interactive showcase.
 */
export function filterShowcaseModels<
  T extends { brand: LuxuryBrandName; showcaseCategories: Exclude<ShowcaseCategoryFilter, 'All'>[] }
>(
  models: T[],
  brandTab: MegaMenuBrandTab,
  categoryTab: ShowcaseCategoryFilter
): T[] {
  return models.filter((item) => {
    if (brandTab !== 'All Brands' && item.brand !== brandTab) return false;
    if (categoryTab !== 'All' && !item.showcaseCategories.includes(categoryTab)) return false;
    return true;
  });
}
