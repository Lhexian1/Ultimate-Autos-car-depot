import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { HERO_SLIDER_ITEMS } from '../../utils/showcaseCatalog';
import { resolveShowcaseImage } from '../../data/showcaseMedia';
import { DynamicHeroTyping } from '../DynamicHeroTyping';
import { VehicleImage } from '../VehicleImage';

const EASE_HERO = [0.22, 1, 0.36, 1] as const;

export function HeroSliderSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDER_ITEMS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const currentSlide = HERO_SLIDER_ITEMS[activeIndex] ?? HERO_SLIDER_ITEMS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDER_ITEMS.length) % HERO_SLIDER_ITEMS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDER_ITEMS.length);
  };

  return (
    <>
      {/* Full-Bleed Hero Slider with Dynamic Typing Campaign */}
      <section
        aria-label="Featured luxury and executive vehicles slider"
        className="relative bg-[#08090B] text-white overflow-hidden min-h-[560px] md:min-h-[640px] lg:min-h-[700px] flex items-center"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_HERO }}
            className="absolute inset-0"
          >
            <VehicleImage
              src={resolveShowcaseImage(currentSlide.imageKey)}
              alt={currentSlide.imageAlt}
              priority
              className="w-full h-full object-cover object-center opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#08090B]/92 via-[#08090B]/66 to-[#08090B]/22" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/90 via-transparent to-[#08090B]/45" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-4 sm:px-6 pt-28 pb-28 sm:pb-32 md:pt-36 md:pb-40">
          <div className="max-w-3xl">
            <DynamicHeroTyping />

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/vehicles"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E85A1B] text-white text-sm font-semibold tracking-wide hover:bg-[#cf4d14] transition-colors whitespace-nowrap"
              >
                <span>EXPLORE AVAILABLE CARS</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="https://wa.me/2348165695833"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#08090B]/70 border border-white/45 text-white text-sm font-semibold tracking-wide hover:bg-white hover:text-[#08090B] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>CHAT WITH US</span>
              </a>
            </div>
          </div>

          {/* Slider Bottom Controls: Arrows + Pagination Dots */}
          <div className="mt-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slide pagination">
              {HERO_SLIDER_ITEMS.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View showcase background ${index + 1}`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-8 bg-[#E85A1B]' : 'w-2.5 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous hero slide"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/25 text-white hover:bg-white hover:text-[#08090B] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next hero slide"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/25 text-white hover:bg-white hover:text-[#08090B] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Split Cards: Brand New Inventory & Certified Pre-Owned */}
      <section
        aria-label="Vehicle acquisition pathways"
        className="relative z-20 -mt-12 sm:-mt-16 max-w-[1280px] mx-auto px-4 sm:px-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* Card 1: Brand New Inventory */}
          <Link
            to="/vehicles?condition=Brand%20New"
            className="group bg-white rounded-2xl shadow-[0_18px_45px_rgba(8,9,11,0.12)] border border-black/5 p-6 sm:p-8 flex items-center justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E85A1B]">
                BRAND NEW INVENTORY
              </p>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[#101114]">
                Explore Brand New Vehicles
              </h2>
              <p className="mt-2 text-sm text-[#555860] leading-relaxed max-w-md">
                Latest models from Lexus, BMW, Mercedes-Benz, Toyota &amp; Acura
              </p>
            </div>
            <span className="w-12 h-12 rounded-full bg-[#101114] text-white group-hover:bg-[#E85A1B] inline-flex items-center justify-center shrink-0 transition-colors">
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </span>
          </Link>

          {/* Card 2: Certified Pre-Owned */}
          <Link
            to="/foreign-used"
            className="group bg-white rounded-2xl shadow-[0_18px_45px_rgba(8,9,11,0.12)] border border-black/5 p-6 sm:p-8 flex items-center justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B6E75]">
                CERTIFIED PRE-OWNED
              </p>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[#101114]">
                Shop Inspected Pre-Owned
              </h2>
              <p className="mt-2 text-sm text-[#555860] leading-relaxed max-w-md">
                Verified history, multi-point inspected, ready to drive
              </p>
            </div>
            <span className="w-12 h-12 rounded-full border border-black/20 text-[#101114] group-hover:bg-[#101114] group-hover:text-white group-hover:border-[#101114] inline-flex items-center justify-center shrink-0 transition-colors">
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
