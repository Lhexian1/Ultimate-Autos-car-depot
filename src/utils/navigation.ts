export type ScrollDirection = 'up' | 'down' | 'idle';

export interface NavScrollInput {
  scrollY: number;
  prevScrollY: number;
  docHeight: number;
  viewportHeight: number;
  prevHidden: boolean;
  forceVisible: boolean;
}

export interface NavScrollState {
  scrollY: number;
  isScrolled: boolean;
  isHidden: boolean;
  scrollDirection: ScrollDirection;
  scrollProgress: number;
}

export interface NavRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface MagneticOffset {
  x: number;
  y: number;
}

export interface NavSubItem {
  label: string;
  to: string;
  description?: string;
  children?: NavSubItem[];
}

export interface NavGroupItem {
  id: string;
  label: string;
  to: string;
  matchPaths: string[];
  hasMegaMenu?: boolean;
  subItems?: NavSubItem[];
}

export const SOLID_NAV_SCROLL_THRESHOLD = 36;
export const AUTO_HIDE_SCROLL_THRESHOLD = 120;
export const AUTO_HIDE_DIRECTION_DELTA = 6;

/**
 * Pure state calculator for Scroll-Aware Sticky Navigation,
 * Transparent-to-Solid threshold, Smart Auto-Hide, and Scroll Progress Indicator.
 */
export function computeNavScrollState(input: NavScrollInput): NavScrollState {
  const scrollY = Math.max(0, input.scrollY);
  const prevScrollY = Math.max(0, input.prevScrollY);
  const delta = scrollY - prevScrollY;

  const maxScrollable = Math.max(0, input.docHeight - input.viewportHeight);
  const rawProgress = maxScrollable > 0 ? scrollY / maxScrollable : 0;
  const scrollProgress = Math.min(1, Math.max(0, rawProgress));

  const isScrolled = scrollY > SOLID_NAV_SCROLL_THRESHOLD;

  let scrollDirection: ScrollDirection = 'idle';
  if (delta >= AUTO_HIDE_DIRECTION_DELTA) {
    scrollDirection = 'down';
  } else if (delta <= -AUTO_HIDE_DIRECTION_DELTA) {
    scrollDirection = 'up';
  }

  let isHidden = input.prevHidden;
  if (input.forceVisible || scrollY <= AUTO_HIDE_SCROLL_THRESHOLD) {
    isHidden = false;
  } else if (scrollDirection === 'down') {
    isHidden = true;
  } else if (scrollDirection === 'up') {
    isHidden = false;
  }

  return {
    scrollY,
    isScrolled,
    isHidden,
    scrollDirection,
    scrollProgress,
  };
}

/**
 * Pure cursor-pull calculation for Magnetic Navigation Links.
 * Returns normalized translation offsets bounded by maxPull pixels.
 */
export function calculateMagneticOffset(
  cursorX: number,
  cursorY: number,
  rect: NavRect,
  maxPull = 6,
  disabled = false
): MagneticOffset {
  if (disabled || rect.width <= 0 || rect.height <= 0 || maxPull <= 0) {
    return { x: 0, y: 0 };
  }

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const normX = Math.max(-1, Math.min(1, (cursorX - centerX) / (rect.width / 2)));
  const normY = Math.max(-1, Math.min(1, (cursorY - centerY) / (rect.height / 2)));

  return {
    x: Number((normX * maxPull).toFixed(2)),
    y: Number((normY * maxPull).toFixed(2)),
  };
}

/**
 * Determines whether a primary navigation item (or any of its nested routes) is active.
 */
export function isNavGroupActive(pathname: string, item: NavGroupItem): boolean {
  if (item.to === '/') {
    return pathname === '/';
  }

  return item.matchPaths.some((prefix) =>
    prefix === '/' ? pathname === '/' : pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

/**
 * Extracts a clean element ID from a hash or route+hash target (e.g. '/#featured-inventory' -> 'featured-inventory').
 */
export function parseSectionTarget(target: string): { path: string; sectionId: string | null } {
  const hashIndex = target.indexOf('#');
  if (hashIndex === -1) {
    return { path: target || '/', sectionId: null };
  }

  const pathPart = target.slice(0, hashIndex) || '/';
  const sectionId = target.slice(hashIndex + 1).trim() || null;
  return { path: pathPart, sectionId };
}

/**
 * Smoothly scrolls to a DOM element ID while accounting for the fixed header offset.
 */
export function smoothScrollToElement(sectionId: string, headerOffset = 80, instant = false): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return false;
  }

  const element = document.getElementById(sectionId);
  if (!element) {
    return false;
  }

  const top = element.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: instant ? 'auto' : 'smooth',
  });
  return true;
}

export const PRIMARY_NAV_ITEMS: NavGroupItem[] = [
  {
    id: 'inventory',
    label: 'Inventory',
    to: '/vehicles',
    matchPaths: ['/vehicles', '/suvs', '/sedans', '/luxury'],
    hasMegaMenu: true,
    subItems: [
      { label: 'Brand New Inventory', to: '/vehicles?condition=Brand%20New', description: 'Latest luxury & executive arrivals' },
      { label: 'Lexus Collection', to: '/vehicles?make=Lexus', description: 'RX 350, LX 600, IS & GS F-Sport' },
      { label: 'BMW Collection', to: '/vehicles?make=BMW', description: 'X5 M-Sport & 5 Series sedans' },
      { label: 'Mercedes-Benz Collection', to: '/vehicles?make=Mercedes-Benz', description: 'GLE 450, C 300 & flagship SUVs' },
      { label: 'Toyota & Acura Lineup', to: '/vehicles?make=Toyota', description: 'Land Cruiser, Camry, MDX & TLX' },
    ],
  },
  {
    id: 'pre-owned',
    label: 'Pre-Owned',
    to: '/foreign-used',
    matchPaths: ['/foreign-used', '/locally-used', '/compare', '/wishlist'],
    subItems: [
      { label: 'Certified Foreign Used', to: '/foreign-used', description: '150-point inspected Tokunbo stock' },
      { label: 'Inspected Locally Used', to: '/locally-used', description: 'Verified Nigeria-registered cars' },
      { label: 'All Available Vehicles', to: '/vehicles', description: 'Search every make & body style' },
      {
        label: 'Buyer Tools',
        to: '/compare',
        description: 'Compare, shortlist & request',
        children: [
          { label: 'Compare Vehicles', to: '/compare', description: 'Side-by-side up to 3 cars' },
          { label: 'Saved Wishlist', to: '/wishlist', description: 'Shortlisted showroom cars' },
          { label: 'Request a Vehicle', to: '/request-vehicle', description: 'Custom trim & model sourcing' },
        ],
      },
    ],
  },
  {
    id: 'protection',
    label: 'Buyer Protection',
    to: '/why-choose-us',
    matchPaths: ['/why-choose-us', '/faq'],
    subItems: [
      { label: 'Dealership Warranty & Service Plan', to: '/#ownership-care', description: 'Coverage beyond handover' },
      { label: '150-Point Diagnostic Inspection', to: '/why-choose-us', description: 'Engine, cooling & VIN verification' },
      { label: '24/7 Roadside Assistance', to: '/#ownership-care', description: 'Nationwide recovery support' },
      { label: 'Buyer FAQs', to: '/faq', description: 'Documentation, hours & delivery' },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    to: '/financing',
    matchPaths: ['/financing', '/request-vehicle', '/contact'],
    subItems: [
      { label: 'Financing & Payment Options', to: '/financing', description: 'Discuss tailored payment plans' },
      { label: 'Pre-Order & Custom Sourcing', to: '/request-vehicle', description: 'Source exact trims across 5 marques' },
      { label: 'Maintenance & Inspections', to: '/contact?subject=test-drive', description: 'Schedule mechanic checks & drives' },
      { label: 'Showroom Locations', to: '/#meet-in-person', description: 'Visit our Lagos showrooms' },
    ],
  },
  {
    id: 'about',
    label: 'About Us',
    to: '/about',
    matchPaths: ['/about', '/reviews'],
    subItems: [
      { label: 'About Ultimate Autos NG', to: '/about', description: 'Independent luxury & executive dealership' },
      { label: 'Why Choose Us', to: '/why-choose-us', description: 'Direct service with zero middlemen' },
      { label: 'Customer Reviews', to: '/reviews', description: 'Verified client testimonials' },
      { label: 'Automotive News & Guides', to: '/#editorial-news', description: 'Comparisons & luxury buying guides' },
    ],
  },
];
