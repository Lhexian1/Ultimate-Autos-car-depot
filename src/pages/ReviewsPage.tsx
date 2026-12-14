import { useMemo, useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDealership } from '../context/DealershipContext';
import { GOOGLE_REVIEWS, sortGoogleReviews, type ReviewSortOption } from '../data/reviewsData';
import { GoogleReviewCard, REVIEW_SORT_OPTIONS } from '../components/GoogleReviewCard';
import { SEOHead } from '../components/SEOHead';

export function ReviewsPage() {
  const { siteContent } = useDealership();
  const [sortBy, setSortBy] = useState<ReviewSortOption>('relevant');

  const sortedReviews = useMemo(
    () => sortGoogleReviews(GOOGLE_REVIEWS, sortBy),
    [sortBy]
  );

  return (
    <>
      <SEOHead
        title="Customer Reviews | Ultimate Autos NG — Client Testimonials"
        description="Read verified customer reviews for Ultimate Autos NG, offering curated Lexus, BMW, Mercedes-Benz, Toyota, and Acura vehicles in Lagos, Nigeria."
      />

      <section className="bg-[#101114] text-white py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-3">
              Customer Reviews
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              What Our Customers Say
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[#A5A7AD]">
              <div className="flex items-center gap-1 text-[#C8A45D]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C8A45D]" aria-hidden="true" />
                ))}
              </div>
              <span>{GOOGLE_REVIEWS.length} Google Reviews</span>
            </div>
          </div>

          {siteContent.googleReviewsUrl && (
            <a
              href={siteContent.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C8A45D] text-[#08090B] text-sm font-semibold hover:bg-[#b5914a] transition-colors self-start md:self-auto"
            >
              <span>Open Google Reviews</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-black/10">
          <p className="text-sm text-[#555860]">
            Showing <span className="font-semibold text-[#101114]">{sortedReviews.length}</span> customer reviews
          </p>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Sort reviews">
            <span className="text-xs font-medium text-[#555860] mr-1">Sort by:</span>
            {REVIEW_SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSortBy(opt.value)}
                aria-pressed={sortBy === opt.value}
                className={`px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                  sortBy === opt.value
                    ? 'bg-[#101114] text-white border-[#101114]'
                    : 'bg-white text-[#101114] border-black/15 hover:border-[#101114]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedReviews.map((rev) => (
            <GoogleReviewCard key={rev.id} review={rev} />
          ))}
        </div>

        <div className="mt-14 pt-10 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#555860]">
            Ready to speak with our team about your next car?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/vehicles"
              className="px-5 py-2.5 bg-[#101114] text-white text-sm font-semibold hover:bg-[#08090B] transition-colors"
            >
              Explore Available Cars
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 border border-black/20 text-sm font-semibold text-[#101114] hover:border-[#101114] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
