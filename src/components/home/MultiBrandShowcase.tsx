import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatNaira } from '../../utils/inventory';
import {
  SHOWCASE_BRAND_TABS,
  SHOWCASE_CATEGORY_TABS,
  SHOWCASE_MODELS,
  filterShowcaseModels,
  type MegaMenuBrandTab,
  type ShowcaseCategoryFilter,
} from '../../utils/showcaseCatalog';
import { resolveShowcaseImage } from '../../data/showcaseMedia';
import { VehicleImage } from '../VehicleImage';

export function MultiBrandShowcase() {
  const [activeBrand, setActiveBrand] = useState<MegaMenuBrandTab>('All Brands');
  const [activeCategory, setActiveCategory] = useState<ShowcaseCategoryFilter>('All');
  const scrollTrackRef = useRef<HTMLDivElement>(null);

  const filteredModels = useMemo(
    () => filterShowcaseModels(SHOWCASE_MODELS, activeBrand, activeCategory),
    [activeBrand, activeCategory]
  );

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!scrollTrackRef.current) return;
    const distance = direction === 'left' ? -360 : 360;
    scrollTrackRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <section
      id="brand-showcase"
      aria-label="Browse By Brand & Body Style"
      className="scroll-mt-20 max-w-[1280px] mx-auto px-4 sm:px-6 pt-16 pb-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#E85A1B] font-semibold mb-2">
            Multi-Brand Lineup
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101114]">
            Browse By Brand &amp; Body Style
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#555860] max-w-2xl">
            Filter our curated Lexus, BMW, Mercedes-Benz, Toyota, and Acura lineup by marque or body category without leaving the showroom page.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label="Scroll showcase left"
            className="w-10 h-10 rounded-full border border-black/15 bg-white text-[#101114] hover:border-[#101114] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label="Scroll showcase right"
            className="w-10 h-10 rounded-full border border-black/15 bg-white text-[#101114] hover:border-[#101114] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Dual Interactive Filter Bar: Brands + Categories */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-black/10 pb-4 mb-8">
        <div
          role="tablist"
          aria-label="Filter showcase by brand"
          className="flex flex-wrap items-center gap-2"
        >
          {SHOWCASE_BRAND_TABS.map((brand) => {
            const isActive = activeBrand === brand;
            return (
              <button
                key={brand}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveBrand(brand)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#101114] text-white'
                    : 'bg-white text-[#101114]/75 border border-black/10 hover:text-[#101114] hover:border-black/25'
                }`}
              >
                {brand === 'All Brands' ? 'All' : brand}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Filter showcase by body style"
          className="flex flex-wrap items-center gap-2"
        >
          {SHOWCASE_CATEGORY_TABS.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#E85A1B] text-white'
                    : 'bg-white text-[#101114]/75 border border-black/10 hover:border-black/30 hover:text-[#101114]'
                }`}
              >
                {category === 'All' ? 'All Styles' : category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Scrollable Showcase */}
      {filteredModels.length === 0 ? (
        <div className="bg-white rounded-2xl border border-black/10 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-[#101114]">
              No {activeCategory} models currently highlighted under {activeBrand}
            </h3>
            <p className="mt-1 text-sm text-[#555860]">
              Reset filters above or submit a custom vehicle request for direct sourcing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveBrand('All Brands');
                setActiveCategory('All');
              }}
              className="px-4 py-2.5 bg-[#101114] text-white text-xs font-semibold hover:bg-[#08090B] transition-colors cursor-pointer"
            >
              Show All Models
            </button>
            <Link
              to="/request-vehicle"
              className="px-4 py-2.5 bg-[#E85A1B] text-white text-xs font-semibold hover:bg-[#cf4d14] transition-colors"
            >
              Pre-Order / Sourcing
            </Link>
          </div>
        </div>
      ) : (
        <div
          ref={scrollTrackRef}
          className="flex items-stretch gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
        >
          {filteredModels.map((item) => (
            <article
              key={item.id}
              className="group snap-start min-w-[290px] sm:min-w-[330px] max-w-[350px] shrink-0 bg-white rounded-2xl border border-black/8 overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-[0_14px_34px_rgba(8,9,11,0.08)]"
            >
              <div>
                <div className="aspect-[16/10] bg-[#F5F5F3] overflow-hidden">
                  <VehicleImage
                    src={resolveShowcaseImage(item.imageKey)}
                    alt={`${item.brand} ${item.model}`}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B6E75]">
                    {item.brand} · {item.bodyStyle} · {item.conditionLabel}
                  </p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-[#101114]">
                    {item.model}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#555860] leading-relaxed">{item.tagline}</p>
                  <p className="mt-3 text-xs font-medium text-[#6B6E75]">{item.specSummary}</p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-black/8 flex items-center justify-between gap-4">
                <span className="text-sm font-bold text-[#101114] tabular-nums">
                  {formatNaira(item.priceNgn)}
                </span>
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E85A1B] hover:text-[#101114] transition-colors whitespace-nowrap"
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
