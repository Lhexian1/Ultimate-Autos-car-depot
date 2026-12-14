import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { OWNERSHIP_HIGHLIGHTS } from '../../utils/showcaseCatalog';
import { resolveShowcaseImage } from '../../data/showcaseMedia';
import { VehicleImage } from '../VehicleImage';

export function OwnershipCareSection() {
  return (
    <section
      id="ownership-care"
      aria-label="Independent dealership warranty, roadside recovery, and buyer guarantees"
      className="scroll-mt-20 bg-white border-y border-black/10 py-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#E85A1B] font-semibold mb-2">
              Buyer Protection &amp; Ownership Care
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101114]">
              Independent Dealership Guarantees
            </h2>
          </div>
          <Link
            to="/why-choose-us"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#101114] hover:text-[#E85A1B] transition-colors whitespace-nowrap"
          >
            <span>Explore Protection Plans</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 2-Column Dark/Image-Backed Guarantee Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/why-choose-us"
            className="group relative min-h-[320px] rounded-2xl overflow-hidden bg-[#08090B] text-white flex flex-col justify-end p-7 sm:p-9"
          >
            <VehicleImage
              src={resolveShowcaseImage('careBay')}
              alt="Diagnostic service bay for comprehensive dealership warranty and service plan"
              className="absolute inset-0 w-full h-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/95 via-[#08090B]/55 to-transparent" />

            <div className="relative z-10 flex items-end justify-between gap-4">
              <div className="max-w-md">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C8A45D] font-semibold mb-2">
                  Dealership Guarantee
                </p>
                <h3 className="text-2xl font-bold tracking-tight text-white">
                  Comprehensive Dealership Warranty &amp; Service Plan
                </h3>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">
                  Powertrain assurance, preventative scheduled maintenance, and specialist diagnostics across Lexus, BMW, Mercedes-Benz, Toyota, and Acura.
                </p>
              </div>
              <span className="w-11 h-11 rounded-full bg-white text-[#08090B] group-hover:bg-[#E85A1B] group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </Link>

          <Link
            to="/contact"
            className="group relative min-h-[320px] rounded-2xl overflow-hidden bg-[#08090B] text-white flex flex-col justify-end p-7 sm:p-9"
          >
            <VehicleImage
              src={resolveShowcaseImage('mercedesGleHero')}
              alt="Luxury SUV supported by 24/7 roadside assistance and recovery dispatch"
              className="absolute inset-0 w-full h-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/95 via-[#08090B]/55 to-transparent" />

            <div className="relative z-10 flex items-end justify-between gap-4">
              <div className="max-w-md">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C8A45D] font-semibold mb-2">
                  Owner Peace of Mind
                </p>
                <h3 className="text-2xl font-bold tracking-tight text-white">
                  24/7 Roadside Assistance &amp; Recovery
                </h3>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">
                  Priority roadside coordination, emergency flatbed towing support, and rapid mobile battery or tire dispatch across Lagos and major highways.
                </p>
              </div>
              <span className="w-11 h-11 rounded-full bg-white text-[#08090B] group-hover:bg-[#E85A1B] group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>

        {/* Full-Width Dark Promo Banner */}
        <div className="relative rounded-2xl overflow-hidden bg-[#08090B] text-white p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#E85A1B] font-semibold mb-2.5">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Ultimate Autos NG Inspection Standard</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Schedule a Private Showroom Viewing or Test Drive in Lagos
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-[#A5A7AD] leading-relaxed">
              Bring your trusted specialist or review live OBD-II diagnostic reports, customs documentation, and service records directly with our showroom team.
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
            <Link
              to="/financing"
              className="inline-flex items-center justify-center px-6 py-3.5 border border-white/25 text-white text-sm font-semibold hover:bg-white hover:text-[#08090B] transition-colors whitespace-nowrap"
            >
              Financing Options
            </Link>
          </div>
        </div>

        {/* Guarantee Strip Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {OWNERSHIP_HIGHLIGHTS.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="group bg-[#F5F5F3] hover:bg-[#ECECE8] rounded-xl p-5 border border-black/8 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#E85A1B] mb-2">
                  <span>{item.metric}</span>
                  <CheckCircle2
                    className="w-4 h-4 text-[#101114]/40 group-hover:text-[#E85A1B] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h4 className="text-base font-bold text-[#101114]">{item.title}</h4>
                <p className="mt-1.5 text-xs sm:text-sm text-[#555860] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#101114] group-hover:text-[#E85A1B] transition-colors">
                <span>Learn more</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
