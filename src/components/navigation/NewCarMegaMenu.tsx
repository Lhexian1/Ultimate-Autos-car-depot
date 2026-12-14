import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useDealership } from '../../context/DealershipContext';
import { formatNaira } from '../../utils/inventory';
import {
  MEGA_MENU_BODY_STYLES,
  MEGA_MENU_BRANDS,
  SHOWCASE_MODELS,
  filterMegaMenuModels,
  type LuxuryBrandName,
  type MegaMenuBodyStyle,
  type MegaMenuBrandTab,
  type MultiBrandShowcaseItem,
} from '../../utils/showcaseCatalog';
import { resolveShowcaseImage } from '../../data/showcaseMedia';
import { VehicleImage } from '../VehicleImage';

interface NewCarMegaMenuProps {
  onNavigate: (to: string) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

const KNOWN_BRANDS: LuxuryBrandName[] = [
  'Lexus',
  'BMW',
  'Mercedes-Benz',
  'Toyota',
  'Acura',
];

function normalizeLuxuryBrand(make: string): LuxuryBrandName {
  const found = KNOWN_BRANDS.find(
    (brand) => brand.toLowerCase() === make.trim().toLowerCase()
  );
  return found ?? 'Lexus';
}

export function NewCarMegaMenu({
  onNavigate,
  onMouseEnter,
  onMouseLeave,
}: NewCarMegaMenuProps) {
  const { vehicles } = useDealership();
  const prefersReducedMotion = useReducedMotion();
  const [activeBrand, setActiveBrand] = useState<MegaMenuBrandTab>('All Brands');
  const [activeBodyStyle, setActiveBodyStyle] = useState<MegaMenuBodyStyle>('All');

  const combinedCatalog = useMemo(() => {
    const existingModels = new Set(SHOWCASE_MODELS.map((m) => m.model.toLowerCase()));
    const dynamicLiveModels: (MultiBrandShowcaseItem & { customImageUrl?: string })[] = vehicles
      .filter(
        (v) =>
          !v.listingRef.startsWith('UA-LAG-') &&
          v.status === 'Available' &&
          !existingModels.has(v.model.toLowerCase())
      )
      .slice(0, 4)
      .map((v) => {
        const mappedStyle: Exclude<MegaMenuBodyStyle, 'All'> =
          v.bodyType === 'SUV'
            ? 'SUV'
            : v.bodyType === 'Truck'
            ? 'Pickup'
            : v.bodyType === 'Coupe' || v.bodyType === 'Convertible'
            ? 'Coupe'
            : 'Sedan';
        const showcaseCat = mappedStyle === 'Coupe' ? 'Luxury' : mappedStyle;
        return {
          id: `live-${v.id}`,
          brand: normalizeLuxuryBrand(v.make),
          model: `${v.year} ${v.model}`,
          bodyStyle: mappedStyle,
          showcaseCategories: [showcaseCat],
          conditionLabel: v.condition === 'Brand New' ? 'Brand New' : 'Certified Pre-Owned',
          tagline: `${v.condition} · ${v.transmission}`,
          specSummary: `${v.engineCapacity || v.fuelType} · ${v.exteriorColor}`,
          priceNgn: v.priceNgn,
          imageKey: 'lexusRx',
          customImageUrl: v.images[0],
          to: `/vehicles/${v.id}`,
        };
      });

    return [...SHOWCASE_MODELS, ...dynamicLiveModels];
  }, [vehicles]);

  const filteredModels = useMemo(
    () => filterMegaMenuModels(combinedCatalog, activeBrand, activeBodyStyle),
    [combinedCatalog, activeBrand, activeBodyStyle]
  );

  const brandCatalogueRoute =
    activeBrand === 'All Brands'
      ? '/vehicles'
      : `/vehicles?make=${encodeURIComponent(activeBrand)}`;

  return (
    <motion.div
      role="region"
      aria-label="Inventory Mega Menu"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: EASE_LUXURY }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="fixed left-0 right-0 top-16 bg-white text-[#101114] border-b border-black/10 shadow-[0_24px_60px_rgba(8,9,11,0.22)] z-50"
    >
      <div className="max-w-[1280px] mx-auto px-6 py-7">
        {/* Top Row: Luxury Brand Tabs + Body-Style Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-black/10">
          <div className="flex flex-wrap items-center gap-5 sm:gap-6" role="tablist" aria-label="Brand selection">
            {MEGA_MENU_BRANDS.map((brand) => {
              const isSelected = activeBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveBrand(brand);
                    setActiveBodyStyle('All');
                  }}
                  className={`relative pb-2 text-sm font-bold tracking-tight transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'text-[#101114]'
                      : 'text-[#6B6E75] hover:text-[#101114]'
                  }`}
                >
                  <span>{brand}</span>
                  {isSelected && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#E85A1B]" />
                  )}
                </button>
              );
            })}
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter models by body style"
          >
            {MEGA_MENU_BODY_STYLES.map((style) => {
              const isActive = activeBodyStyle === style;
              return (
                <button
                  key={style}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveBodyStyle(style)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#101114] text-white'
                      : 'bg-[#F5F5F3] text-[#101114]/75 hover:bg-black/10 hover:text-[#101114]'
                  }`}
                >
                  {style}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Vehicle Preview Cards */}
        {filteredModels.length === 0 ? (
          <div className="py-10 flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-[#101114]">
                No {activeBodyStyle} showcase models currently pinned under {activeBrand}
              </p>
              <p className="text-xs text-[#6B6E75] mt-1">
                Explore all {activeBrand === 'All Brands' ? 'available' : activeBrand} listings or request a custom import specification.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate(brandCatalogueRoute)}
                className="px-4 py-2 bg-[#101114] text-white text-xs font-semibold hover:bg-[#08090B] transition-colors cursor-pointer"
              >
                Browse {activeBrand}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/request-vehicle')}
                className="px-4 py-2 bg-[#E85A1B] text-white text-xs font-semibold hover:bg-[#cf4d14] transition-colors cursor-pointer"
              >
                Pre-Order / Request Trim
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredModels.slice(0, 5).map((item) => {
              const customUrl = (item as MultiBrandShowcaseItem & { customImageUrl?: string })
                .customImageUrl;
              const imgSrc = customUrl || resolveShowcaseImage(item.imageKey);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.to)}
                  className="group text-left bg-[#F5F5F3] hover:bg-[#ECECE8] rounded-xl p-3.5 transition-all duration-200 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-white mb-2.5">
                      <VehicleImage
                        src={imgSrc}
                        alt={`${item.brand} ${item.model} side profile`}
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6E75] truncate">
                      {item.brand} · {item.bodyStyle}
                    </p>
                    <h3 className="text-sm font-bold text-[#101114] mt-0.5 truncate">
                      {item.model}
                    </h3>
                    <p className="text-xs text-[#555860] mt-1 line-clamp-1">{item.specSummary}</p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-black/10 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#101114] tabular-nums truncate">
                      {item.priceNgn ? formatNaira(item.priceNgn) : 'Enquire'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E85A1B] group-hover:translate-x-0.5 transition-transform shrink-0">
                      <span>Explore More</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Mega-Menu Footer Strip */}
        <div className="mt-5 pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#555860]">
          <span>
            Curated brand new and certified pre-owned Lexus, BMW, Mercedes-Benz, Toyota & Acura stock in Lagos.
          </span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate(brandCatalogueRoute)}
              className="font-semibold text-[#101114] hover:text-[#E85A1B] inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Browse {activeBrand === 'All Brands' ? 'Full Catalogue' : activeBrand}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact?subject=test-drive')}
              className="font-semibold text-[#E85A1B] hover:text-[#101114] inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Book A Test Drive</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
