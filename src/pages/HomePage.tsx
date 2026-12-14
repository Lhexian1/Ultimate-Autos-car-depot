import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useDealership } from '../context/DealershipContext';
import { VehicleCard } from '../components/VehicleCard';
import { SEOHead } from '../components/SEOHead';
import { GoogleReviewCard, REVIEW_SORT_OPTIONS } from '../components/GoogleReviewCard';
import { HeroSliderSection } from '../components/home/HeroSliderSection';
import { MultiBrandShowcase } from '../components/home/MultiBrandShowcase';
import { OwnershipCareSection } from '../components/home/OwnershipCareSection';
import { EditorialNewsSection } from '../components/home/EditorialNewsSection';
import { ShowroomCarouselSection } from '../components/home/ShowroomCarouselSection';
import {
  GOOGLE_REVIEWS,
  sortGoogleReviews,
  type ReviewSortOption,
} from '../data/reviewsData';

export function HomePage() {
  const { vehicles } = useDealership();
  const navigate = useNavigate();

  const [condition, setCondition] = useState('all');
  const [bodyType, setBodyType] = useState('all');
  const [make, setMake] = useState('all');
  const [model, setModel] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [compareLimitNotice, setCompareLimitNotice] = useState(false);
  const [reviewSort, setReviewSort] = useState<ReviewSortOption>('relevant');
  const [showAllReviews, setShowAllReviews] = useState(false);

  const sortedReviews = useMemo(
    () => sortGoogleReviews(GOOGLE_REVIEWS, reviewSort),
    [reviewSort]
  );
  const visibleReviews = showAllReviews ? sortedReviews : sortedReviews.slice(0, 6);

  const uniqueMakes = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.make))).sort(),
    [vehicles]
  );

  const availableModels = useMemo(() => {
    const filtered = make === 'all' ? vehicles : vehicles.filter((v) => v.make === make);
    return Array.from(new Set(filtered.map((v) => v.model))).sort();
  }, [vehicles, make]);

  const featuredVehicles = useMemo(() => {
    const featured = vehicles.filter((v) => v.featured && v.status === 'Available');
    return (featured.length > 0 ? featured : vehicles).slice(0, 6);
  }, [vehicles]);

  const handleQuickSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (condition !== 'all') params.set('condition', condition);
    if (bodyType !== 'all') params.set('bodyType', bodyType);
    if (make !== 'all') params.set('make', make);
    if (model !== 'all') params.set('model', model);
    if (priceRange !== 'all') params.set('priceRange', priceRange);
    const qs = params.toString();
    navigate(qs ? `/vehicles?${qs}` : '/vehicles');
  };

  return (
    <>
      <SEOHead
        title="Ultimate Autos NG | Luxury & Executive Vehicles in Lagos, Nigeria"
        description="Ultimate Autos NG — Independent luxury and executive dealership for brand new and certified pre-owned Lexus, BMW, Mercedes-Benz, Toyota, and Acura vehicles in Lagos."
      />

      {/* Hero Slider + Overlapping New / Certified Split Cards */}
      <HeroSliderSection />

      {/* Quick Vehicle Search */}
      <section
        id="quick-search"
        aria-label="Quick vehicle search"
        className="scroll-mt-20 max-w-[1280px] mx-auto px-4 sm:px-6 pt-8"
      >
        <div className="bg-white rounded-2xl border border-black/8 shadow-sm p-5 sm:p-6">
          <form onSubmit={handleQuickSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
            <div>
              <label htmlFor="qs-condition" className="block text-xs font-medium text-[#555860] mb-1.5">
                Condition
              </label>
              <select
                id="qs-condition"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full h-11 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114] focus:outline-none focus:border-[#101114]"
              >
                <option value="all">All Conditions</option>
                <option value="Brand New">Brand New</option>
                <option value="Foreign Used">Foreign Used</option>
                <option value="Locally Used">Locally Used</option>
              </select>
            </div>

            <div>
              <label htmlFor="qs-type" className="block text-xs font-medium text-[#555860] mb-1.5">
                Vehicle Type
              </label>
              <select
                id="qs-type"
                value={bodyType}
                onChange={(e) => setBodyType(e.target.value)}
                className="w-full h-11 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114] focus:outline-none focus:border-[#101114]"
              >
                <option value="all">All Types</option>
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
                <option value="Luxury">Luxury</option>
                <option value="Convertible">Convertible</option>
              </select>
            </div>

            <div>
              <label htmlFor="qs-make" className="block text-xs font-medium text-[#555860] mb-1.5">
                Make
              </label>
              <select
                id="qs-make"
                value={make}
                onChange={(e) => {
                  setMake(e.target.value);
                  setModel('all');
                }}
                className="w-full h-11 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114] focus:outline-none focus:border-[#101114]"
              >
                <option value="all">Any Make</option>
                {uniqueMakes.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="qs-model" className="block text-xs font-medium text-[#555860] mb-1.5">
                Model
              </label>
              <select
                id="qs-model"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full h-11 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114] focus:outline-none focus:border-[#101114]"
              >
                <option value="all">Any Model</option>
                {availableModels.map((mod) => (
                  <option key={mod} value={mod}>
                    {mod}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="qs-price" className="block text-xs font-medium text-[#555860] mb-1.5">
                Price Range
              </label>
              <select
                id="qs-price"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full h-11 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114] focus:outline-none focus:border-[#101114]"
              >
                <option value="all">Any Price</option>
                <option value="under-15m">Under ₦15M</option>
                <option value="15m-25m">₦15M – ₦25M</option>
                <option value="25m-40m">₦25M – ₦40M</option>
                <option value="over-40m">Over ₦40M</option>
              </select>
            </div>

            <div>
              <button
                type="submit"
                className="w-full h-11 px-5 bg-[#101114] text-white text-sm font-semibold hover:bg-[#E85A1B] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search className="w-4 h-4 text-white" aria-hidden="true" />
                <span>Search Stock</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Interactive Multi-Brand Showcase ("Browse By Brand & Body Style") */}
      <MultiBrandShowcase />

      {/* Live Dealership Inventory Showcase */}
      <section id="featured-inventory" className="scroll-mt-20 max-w-[1280px] mx-auto px-4 sm:px-6 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#E85A1B] font-semibold mb-2">
              Featured Showroom Stock
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101114]">
              Find Your Next Drive
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#555860]">
              Inspected foreign used and locally used vehicles available through Ultimate Autos NG.
            </p>
          </div>

          <Link
            to="/vehicles"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#101114] hover:text-[#E85A1B] transition-colors whitespace-nowrap"
          >
            <span>View All Vehicles</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {compareLimitNotice && (
          <div
            role="status"
            className="mb-6 px-4 py-3 bg-[#101114] text-white text-xs flex items-center justify-between gap-4"
          >
            <span>You can compare up to 3 vehicles at once. Visit the Compare page to adjust your selection.</span>
            <Link to="/compare" className="text-[#E85A1B] font-semibold whitespace-nowrap">
              Open Compare
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onCompareLimit={() => setCompareLimitNotice(true)}
            />
          ))}
        </div>
      </section>

      {/* Ownership Care Bento + Dark Promo Banner + Quick Highlight Strip */}
      <OwnershipCareSection />

      {/* Asymmetric Editorial News Grid */}
      <EditorialNewsSection />

      {/* Customer Reviews (All 54 Google Reviews with Sorting) */}
      <section id="customer-reviews" className="scroll-mt-20 bg-white border-t border-black/10 py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#E85A1B] font-semibold mb-2">
                Verified Buyer Feedback
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#101114]">
                Customer Reviews ({GOOGLE_REVIEWS.length})
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Sort reviews">
              <span className="text-xs font-medium text-[#555860] mr-1">Sort by:</span>
              {REVIEW_SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setReviewSort(opt.value)}
                  aria-pressed={reviewSort === opt.value}
                  className={`px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                    reviewSort === opt.value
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
            {visibleReviews.map((rev) => (
              <GoogleReviewCard key={rev.id} review={rev} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-black/10">
            <button
              type="button"
              onClick={() => setShowAllReviews((prev) => !prev)}
              className="px-5 py-2.5 bg-[#101114] text-white text-xs font-semibold hover:bg-[#08090B] transition-colors cursor-pointer"
            >
              {showAllReviews
                ? 'Show Fewer Reviews'
                : `Show All ${GOOGLE_REVIEWS.length} Reviews`}
            </button>

            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-black/20 text-xs font-semibold text-[#101114] hover:border-[#101114] transition-colors"
            >
              <span>Open Dedicated Reviews Page</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Showroom Carousel & Conversion Bar */}
      <ShowroomCarouselSection />
    </>
  );
}
