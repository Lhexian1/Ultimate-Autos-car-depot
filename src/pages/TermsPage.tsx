import { useDealership } from '../context/DealershipContext';
import { SEOHead } from '../components/SEOHead';

export function TermsPage() {
  const { siteContent } = useDealership();

  return (
    <>
      <SEOHead
        title="Terms and Conditions | Ultimate Autos NG"
        description="Terms and Conditions for browsing listings and submitting enquiries on Ultimate Autos NG."
      />
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-2">Legal</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#101114] mb-8">Terms and Conditions</h1>

        <div className="bg-white border border-black/10 p-8 space-y-6 text-sm text-[#555860] leading-relaxed">
          <section>
            <h2 className="text-base font-semibold text-[#101114] mb-2">1. Vehicle Listings & Availability</h2>
            <p>
              Vehicle listings, pricing, and specifications displayed on Ultimate Autos NG are provided for informational browsing. Availability should always be confirmed directly with our dealership team before visiting.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-[#101114] mb-2">2. Enquiries & Requests</h2>
            <p>
              Submitting a vehicle request or contact enquiry does not constitute a reservation or purchase agreement. All vehicle inspections, pricing confirmations, and sales terms are agreed directly with Ultimate Autos NG.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-[#101114] mb-2">3. Dealership Details</h2>
            <p>
              Ultimate Autos NG · {siteContent.location} · Phone: {siteContent.phone} · {siteContent.sundayHours}.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
