import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SHOWROOM_LOCATIONS } from '../../utils/showcaseCatalog';
import { buildWhatsAppUrl } from '../../utils/inventory';
import { resolveShowcaseImage } from '../../data/showcaseMedia';
import { VehicleImage } from '../VehicleImage';

export function ShowroomCarouselSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeLocation = SHOWROOM_LOCATIONS[activeIndex] ?? SHOWROOM_LOCATIONS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SHOWROOM_LOCATIONS.length) % SHOWROOM_LOCATIONS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SHOWROOM_LOCATIONS.length);
  };

  return (
    <section
      id="meet-in-person"
      aria-label="Meet us in person showroom locations"
      className="scroll-mt-20 bg-[#F5F5F3] border-t border-black/10 py-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#E85A1B] font-semibold mb-2">
              Visit Our Dealership
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101114]">
              Meet us in person
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous showroom location"
              className="w-10 h-10 rounded-full border border-black/15 bg-white text-[#101114] hover:border-[#101114] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next showroom location"
              className="w-10 h-10 rounded-full border border-black/15 bg-white text-[#101114] hover:border-[#101114] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 2-Column Showroom Card */}
        <div className="bg-white rounded-2xl border border-black/8 shadow-[0_14px_40px_rgba(8,9,11,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[360px] bg-[#101114]">
            <VehicleImage
              src={resolveShowcaseImage(activeLocation.imageKey)}
              alt={activeLocation.name}
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E85A1B]">
                {activeLocation.badgeLabel}
              </p>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#101114]">
                {activeLocation.name}
              </h3>
              <p className="mt-3 text-sm text-[#555860] leading-relaxed">
                {activeLocation.description}
              </p>

              <div className="mt-6 space-y-3.5 text-sm text-[#101114] border-t border-black/10 pt-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E85A1B] shrink-0 mt-1" aria-hidden="true" />
                  <span>{activeLocation.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#E85A1B] shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${activeLocation.whatsapp}`}
                    className="font-semibold hover:text-[#E85A1B] transition-colors tabular-nums"
                  >
                    {activeLocation.phone}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#E85A1B] shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-[#555860]">{activeLocation.hours}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `Ultimate Autos NG ${activeLocation.address}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101114] hover:text-[#E85A1B] transition-colors"
              >
                <span>Open in Google Maps</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Pagination Bars Underneath */}
        <div
          role="tablist"
          aria-label="Showroom location pagination"
          className="flex items-center justify-center gap-2.5 pt-1"
        >
          {SHOWROOM_LOCATIONS.map((loc, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={loc.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show ${loc.name}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? 'w-12 bg-[#E85A1B]' : 'w-6 bg-black/20 hover:bg-black/40'
                }`}
              />
            );
          })}
        </div>

        {/* Dark Conversion Action Bar Directly Below */}
        <div className="bg-[#08090B] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Ready to Inspect or Drive Your Next Car?
            </h3>
            <p className="mt-1.5 text-sm text-[#A5A7AD]">
              Speak directly with our Lagos showroom advisors to reserve a viewing, confirm availability, or arrange a private test drive.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact?subject=test-drive"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E85A1B] text-white text-sm font-semibold hover:bg-[#cf4d14] transition-colors whitespace-nowrap"
            >
              <span>Book A Test Drive</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl(
                'Hello Ultimate Autos NG, I would like to schedule a showroom visit or enquire about a vehicle.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 border border-white/25 text-white text-sm font-semibold hover:bg-white hover:text-[#08090B] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
