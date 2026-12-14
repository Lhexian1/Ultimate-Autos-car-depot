import { useDealership } from '../context/DealershipContext';
import { SEOHead } from '../components/SEOHead';

export function PrivacyPolicyPage() {
  const { siteContent } = useDealership();

  return (
    <>
      <SEOHead
        title="Privacy Policy | Ultimate Autos NG"
        description="Privacy Policy for Ultimate Autos NG regarding enquiry details, wishlist storage, and direct contact."
      />
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-2">Legal</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#101114] mb-8">Privacy Policy</h1>

        <div className="bg-white border border-black/10 p-8 space-y-6 text-sm text-[#555860] leading-relaxed">
          <section>
            <h2 className="text-base font-semibold text-[#101114] mb-2">1. Information We Collect</h2>
            <p>
              When you submit a contact form or vehicle request form on Ultimate Autos NG, we collect the contact details and vehicle preferences you choose to provide (such as your name, phone number, WhatsApp number, optional email address, and enquiry notes).
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-[#101114] mb-2">2. How We Use Information</h2>
            <p>
              Submitted enquiry information is used solely to respond to your vehicle enquiry, confirm availability, and provide customer assistance related to your request.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-[#101114] mb-2">3. Local Browser Storage</h2>
            <p>
              Features such as your Wishlist and Vehicle Comparison list are stored locally in your browser so your saved selections remain available when you revisit the site.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-[#101114] mb-2">4. Contact</h2>
            <p>
              For questions about your enquiry records or this policy, contact Ultimate Autos NG at {siteContent.phone} or visit {siteContent.location}.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
