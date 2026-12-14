import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { useDealership } from '../context/DealershipContext';
import { SEOHead } from '../components/SEOHead';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function FinancingPage() {
  const { siteContent } = useDealership();

  return (
    <>
      <SEOHead
        title="Financing Information | Ultimate Autos NG"
        description="Speak directly with Ultimate Autos NG to discuss payment arrangements for foreign and locally used vehicles in Lagos."
      />

      <section className="bg-[#101114] text-white py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-3">
            Payment & Arrangements
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Financing Information
          </h1>
          <p className="mt-4 text-base text-[#A5A7AD] leading-relaxed">
            Discuss available payment arrangements directly with our dealership team.
          </p>
        </div>
      </section>

      <section className="max-w-[960px] mx-auto px-4 sm:px-6 py-20">
        <div className="bg-white border border-black/10 p-8 sm:p-10 space-y-6">
          <h2 className="text-2xl font-bold text-[#101114]">
            Direct Payment & Arrangement Enquiries
          </h2>
          <p className="text-sm sm:text-base text-[#555860] leading-relaxed">
            Every vehicle purchase and customer situation is different. Ultimate Autos NG does not publish fixed third-party loan rates or pre-approved financing packages online. Instead, we invite you to speak directly with our team to discuss the vehicle you are interested in and any available payment arrangements.
          </p>
          <p className="text-sm sm:text-base text-[#555860] leading-relaxed">
            When contacting us, it helps to share the vehicle reference (or preferred make, model, and year) along with your preferred timeline so our team can give you accurate, current guidance.
          </p>

          <div className="pt-4 border-t border-black/10 flex flex-wrap items-center gap-4">
            <WhatsAppButton
              message="Hello Ultimate Autos NG, I would like to discuss payment arrangements for a vehicle."
              label="Discuss via WhatsApp"
            />
            <a
              href={`tel:${siteContent.whatsapp}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#101114] text-white text-sm font-semibold hover:bg-[#08090B] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C8A45D]" aria-hidden="true" />
              <span>Call {siteContent.phone}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-black/20 text-sm font-semibold text-[#101114] hover:border-[#101114] transition-colors"
            >
              <span>Send Enquiry Form</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
