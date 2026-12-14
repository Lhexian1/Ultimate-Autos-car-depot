import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { WhatsAppButton } from '../components/WhatsAppButton';

const PILLARS = [
  {
    num: '01',
    title: 'Vehicle Options',
    body: 'Explore both foreign used and locally used vehicles spanning practical daily sedans, family SUVs, and luxury trims.',
  },
  {
    num: '02',
    title: 'Customer Assistance',
    body: 'Get clear answers on model differences, transmission, mileage, and current availability before making a decision.',
  },
  {
    num: '03',
    title: 'Direct Communication',
    body: 'Connect directly with Ultimate Autos NG via phone or WhatsApp without middlemen.',
  },
  {
    num: '04',
    title: 'Enquiry Process',
    body: 'Every vehicle listing lets you send a prefilled WhatsApp message containing the exact vehicle name and listing reference.',
  },
  {
    num: '05',
    title: 'Vehicle Discovery',
    body: 'Filter by condition, body type, make, model, price range, year, transmission, and fuel type, or compare up to three cars side-by-side.',
  },
  {
    num: '06',
    title: 'Personalised Assistance',
    body: 'If the specific vehicle you have in mind is not currently displayed, submit a vehicle request and our team will follow up.',
  },
];

export function WhyChooseUsPage() {
  return (
    <>
      <SEOHead
        title="Why Choose Us | Ultimate Autos NG"
        description="Discover how Ultimate Autos NG helps buyers explore foreign and locally used vehicles in Lagos with direct communication and personal assistance."
      />

      <section className="bg-[#101114] text-white py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-3">
            The Ultimate Autos NG Experience
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Why Choose Ultimate Autos NG
          </h1>
          <p className="mt-4 text-base text-[#A5A7AD] leading-relaxed">
            A straightforward, customer-focused way to discover foreign and locally used cars in Lagos, Nigeria.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((item) => (
            <div key={item.num} className="bg-white border border-black/10 p-7">
              <span className="text-xs font-mono text-[#C8A45D]">{item.num}.</span>
              <h2 className="mt-3 text-xl font-semibold text-[#101114]">{item.title}</h2>
              <p className="mt-3 text-sm text-[#555860] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-white border border-black/10 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-[#101114]">Ready to explore available vehicles?</h2>
            <p className="mt-1 text-sm text-[#555860]">
              Browse current listings or reach out directly to our Lagos showroom team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/vehicles"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#101114] text-white text-sm font-semibold hover:bg-[#08090B] transition-colors"
            >
              <span>Browse Cars</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <WhatsAppButton
              message="Hello Ultimate Autos NG, I would like assistance finding a vehicle."
              label="WhatsApp Us"
            />
          </div>
        </div>
      </section>
    </>
  );
}
