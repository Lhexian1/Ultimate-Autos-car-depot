import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDealership } from '../context/DealershipContext';
import { SEOHead } from '../components/SEOHead';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function FaqPage() {
  const { siteContent } = useDealership();
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(siteContent.faqs[0]?.id || null);

  const filteredFaqs = siteContent.faqs.filter((faq) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      faq.question.toLowerCase().includes(q) ||
      faq.answer.toLowerCase().includes(q)
    );
  });

  return (
    <>
      <SEOHead
        title="Frequently Asked Questions | Ultimate Autos NG"
        description="Answers to common questions about foreign and locally used vehicles, enquiries, and visiting Ultimate Autos NG in Lagos."
      />

      <section className="bg-[#101114] text-white py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-3">
            FAQ
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base text-[#A5A7AD]">
            Find clear answers about our vehicle options, how to enquire, and how to reach our team in Lagos.
          </p>

          <div className="mt-8 relative">
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <Search
              className="w-4 h-4 text-[#A5A7AD] absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g. foreign used, availability, location)..."
              className="w-full h-12 pl-11 pr-4 bg-white/10 border border-white/20 text-sm text-white placeholder:text-[#A5A7AD] focus:outline-none focus:border-[#C8A45D]"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[960px] mx-auto px-4 sm:px-6 py-16">
        {filteredFaqs.length === 0 ? (
          <div className="bg-white border border-black/10 p-10 text-center">
            <h2 className="text-lg font-semibold text-[#101114]">No matching questions found</h2>
            <p className="mt-2 text-sm text-[#555860]">
              Clear your search or send your question directly to our team.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setQuery('')}
                className="px-4 py-2 border border-black/20 text-sm font-medium cursor-pointer"
              >
                Reset Search
              </button>
              <Link
                to="/contact"
                className="px-4 py-2 bg-[#101114] text-white text-sm font-semibold"
              >
                Contact Us
              </Link>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-black/10 bg-white border border-black/10">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F5F5F3]/60 transition-colors cursor-pointer"
                  >
                    <span className="text-base font-semibold text-[#101114]">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#555860] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[#555860] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-12 bg-white border border-black/10 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-semibold text-[#101114]">Still have a question?</h2>
            <p className="mt-1 text-sm text-[#555860]">
              Reach Ultimate Autos NG directly on WhatsApp or visit our Contact page.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <WhatsAppButton
              message="Hello Ultimate Autos NG, I have a question about your vehicles."
              label="Ask on WhatsApp"
            />
            <Link
              to="/contact"
              className="px-5 py-2.5 border border-black/20 text-sm font-semibold text-[#101114] hover:border-[#101114]"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
