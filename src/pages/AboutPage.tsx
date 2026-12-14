import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { useDealership } from '../context/DealershipContext';
import { VehicleImage } from '../components/VehicleImage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SEOHead } from '../components/SEOHead';

export function AboutPage() {
  const { siteContent } = useDealership();

  return (
    <>
      <SEOHead
        title="About Us | Ultimate Autos NG — Luxury & Executive Dealership Lagos"
        description="Learn about Ultimate Autos NG, an independent luxury and executive automotive dealership specializing in Lexus, BMW, Mercedes-Benz, Toyota, and Acura vehicles in Lagos, Nigeria."
      />

      <section className="bg-[#101114] text-white py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-3">
              About Ultimate Autos NG
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Driven by Your Next Destination.
            </h1>
            <p className="mt-5 text-base text-[#A5A7AD] leading-relaxed">
              {siteContent.businessDescription}
            </p>
            <p className="mt-4 text-base text-[#A5A7AD] leading-relaxed">
              Located at {siteContent.location}, we work directly with buyers across Lagos and Nigeria who want straightforward guidance when choosing between foreign used and locally used vehicles.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/vehicles"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8A45D] text-[#08090B] text-sm font-semibold hover:bg-[#b5914a] transition-colors"
              >
                <span>Browse Vehicles</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <WhatsAppButton
                message="Hello Ultimate Autos NG, I would like to learn more about your available vehicles."
                label="Message Us on WhatsApp"
                variant="ghost"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] bg-[#08090B] overflow-hidden border border-white/10">
              <VehicleImage
                src="/assets/aistudio/image_c692fe22.png"
                alt="Luxury SUV at Ultimate Autos NG dealership showcase"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-black/10 pt-12">
          <div>
            <h2 className="text-lg font-semibold text-[#101114] mb-2">Independent Multi-Brand Focus</h2>
            <p className="text-sm text-[#555860] leading-relaxed">
              We specialize in brand new and certified pre-owned Lexus, BMW, Mercedes-Benz, Toyota, and Acura vehicles across SUVs, sedans, coupes, and utility pickups.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#101114] mb-2">Direct Dealership Assistance</h2>
            <p className="text-sm text-[#555860] leading-relaxed">
              Every enquiry goes straight to our showroom team. Whether confirming availability, reviewing diagnostic checks, or sourcing a specific trim, we work directly with buyers.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#101114] mb-2">Lagos Showrooms</h2>
            <p className="text-sm text-[#555860] leading-relaxed mb-4">
              Visit our flagship gallery at {siteContent.location}. Note: {siteContent.sundayHours}.
            </p>
            <div className="space-y-2 text-sm text-[#101114]">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C8A45D]" aria-hidden="true" />
                <span>Lekki Phase 1, Lagos</span>
              </p>
              <a href={`tel:${siteContent.whatsapp}`} className="flex items-center gap-2 hover:text-[#C8A45D]">
                <Phone className="w-4 h-4 text-[#C8A45D]" aria-hidden="true" />
                <span className="tabular-nums">{siteContent.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
