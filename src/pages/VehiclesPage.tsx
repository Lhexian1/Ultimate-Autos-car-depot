import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useDealership } from '../context/DealershipContext';
import { filterVehicles, sortVehicles } from '../utils/inventory';
import type { SortOption } from '../types/dealership';
import { VehicleCard } from '../components/VehicleCard';
import { SEOHead } from '../components/SEOHead';

interface VehiclesPageProps {
  presetCondition?: 'Brand New' | 'Foreign Used' | 'Locally Used';
  presetBodyType?: 'SUV' | 'Sedan' | 'Luxury';
  pageTitle?: string;
  pageSubtitle?: string;
  seoTitle?: string;
  seoDescription?: string;
}

const PAGE_SIZE = 6;

export function VehiclesPage({
  presetCondition,
  presetBodyType,
  pageTitle = 'Browse All Vehicles',
  pageSubtitle = 'Explore brand new and certified pre-owned Lexus, BMW, Mercedes-Benz, Toyota, and Acura vehicles at Ultimate Autos NG.',
  seoTitle = 'Browse Vehicles | Ultimate Autos NG — Luxury & Executive Cars in Lagos',
  seoDescription = 'Search and filter brand new and pre-owned Lexus, BMW, Mercedes-Benz, Toyota, and Acura SUVs, sedans, and coupes at Ultimate Autos NG.',
}: VehiclesPageProps) {
  const { vehicles } = useDealership();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [condition, setCondition] = useState(presetCondition || searchParams.get('condition') || 'all');
  const [bodyType, setBodyType] = useState(presetBodyType || searchParams.get('bodyType') || 'all');
  const [make, setMake] = useState(searchParams.get('make') || 'all');
  const [model, setModel] = useState(searchParams.get('model') || 'all');
  const [priceRange, setPriceRange] = useState(searchParams.get('priceRange') || 'all');
  const [minYear, setMinYear] = useState(searchParams.get('minYear') || 'all');
  const [transmission, setTransmission] = useState(searchParams.get('transmission') || 'all');
  const [fuelType, setFuelType] = useState(searchParams.get('fuelType') || 'all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [compareLimitNotice, setCompareLimitNotice] = useState(false);

  // Sync presets when navigating between category routes
  useEffect(() => {
    setCondition(presetCondition || searchParams.get('condition') || 'all');
    setBodyType(presetBodyType || searchParams.get('bodyType') || 'all');
    setSearch(searchParams.get('search') || '');
    setMake(searchParams.get('make') || 'all');
    setModel(searchParams.get('model') || 'all');
    setPriceRange(searchParams.get('priceRange') || 'all');
    setVisibleCount(PAGE_SIZE);
  }, [presetCondition, presetBodyType, searchParams]);

  const uniqueMakes = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.make))).sort(),
    [vehicles]
  );

  const uniqueYears = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.year))).sort((a, b) => b - a),
    [vehicles]
  );

  const filteredVehicles = useMemo(() => {
    const matches = filterVehicles(vehicles, {
      search,
      condition,
      bodyType,
      make,
      model,
      priceRange,
      minYear,
      transmission,
      fuelType,
    });
    return sortVehicles(matches, sortBy);
  }, [vehicles, search, condition, bodyType, make, model, priceRange, minYear, transmission, fuelType, sortBy]);

  const paginatedVehicles = filteredVehicles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredVehicles.length;

  const clearAllFilters = () => {
    setSearch('');
    setCondition(presetCondition || 'all');
    setBodyType(presetBodyType || 'all');
    setMake('all');
    setModel('all');
    setPriceRange('all');
    setMinYear('all');
    setTransmission('all');
    setFuelType('all');
    setSortBy('newest');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({});
  };

  return (
    <>
      <SEOHead title={seoTitle} description={seoDescription} />

      <section className="bg-[#101114] text-white py-14 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-2">
              Vehicle Marketplace
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{pageTitle}</h1>
            <p className="mt-2 text-sm sm:text-base text-[#A5A7AD] max-w-2xl">{pageSubtitle}</p>
          </div>

          <div className="text-xs font-mono text-[#A5A7AD] tabular-nums shrink-0">
            Showing {paginatedVehicles.length} of {filteredVehicles.length} vehicles
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10">
        {/* Toolbar */}
        <div className="bg-white border border-black/10 p-4 mb-6 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="relative flex-1">
            <label htmlFor="market-search" className="sr-only">
              Search by make or model
            </label>
            <Search
              className="w-4 h-4 text-[#6B6E75] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="market-search"
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search make, model, year, or listing reference..."
              className="w-full h-10 pl-10 pr-4 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114] focus:outline-none focus:border-[#101114]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center gap-2 px-3.5 h-10 border border-black/15 text-xs font-semibold text-[#101114] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs text-[#555860] whitespace-nowrap">
                Sort by
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 px-3 bg-[#F5F5F3] border border-black/15 text-xs font-medium text-[#101114] focus:outline-none focus:border-[#101114]"
              >
                <option value="newest">Newest Listed</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="year-desc">Year: Newest First</option>
              </select>
            </div>

            <div className="flex items-center border border-black/15 bg-[#F5F5F3] p-0.5">
              <button
                type="button"
                onClick={() => setLayout('grid')}
                aria-label="Grid view"
                aria-pressed={layout === 'grid'}
                className={`w-9 h-8 inline-flex items-center justify-center transition-colors cursor-pointer ${
                  layout === 'grid' ? 'bg-white text-[#101114] shadow-xs' : 'text-[#6B6E75]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setLayout('list')}
                aria-label="List view"
                aria-pressed={layout === 'list'}
                className={`w-9 h-8 inline-flex items-center justify-center transition-colors cursor-pointer ${
                  layout === 'list' ? 'bg-white text-[#101114] shadow-xs' : 'text-[#6B6E75]'
                }`}
              >
                <List className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
          {/* Filters Sidebar */}
          <aside
            className={`bg-white border border-black/10 p-5 space-y-5 ${
              mobileFiltersOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-black/10">
              <h2 className="text-sm font-semibold text-[#101114]">Refine Results</h2>
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 text-xs text-[#555860] hover:text-[#101114] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Clear all</span>
              </button>
            </div>

            <div>
              <label htmlFor="filter-condition" className="block text-xs font-medium text-[#555860] mb-1.5">
                Condition
              </label>
              <select
                id="filter-condition"
                value={condition}
                onChange={(e) => {
                  setCondition(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
              >
                <option value="all">All Conditions</option>
                <option value="Brand New">Brand New</option>
                <option value="Foreign Used">Foreign Used</option>
                <option value="Locally Used">Locally Used</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-body" className="block text-xs font-medium text-[#555860] mb-1.5">
                Body Type
              </label>
              <select
                id="filter-body"
                value={bodyType}
                onChange={(e) => {
                  setBodyType(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
              >
                <option value="all">All Body Types</option>
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
                <option value="Luxury">Luxury</option>
                <option value="Convertible">Convertible</option>
                <option value="Coupe">Coupe</option>
                <option value="Truck">Truck</option>
                <option value="Hatchback">Hatchback</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-make" className="block text-xs font-medium text-[#555860] mb-1.5">
                Make
              </label>
              <select
                id="filter-make"
                value={make}
                onChange={(e) => {
                  setMake(e.target.value);
                  setModel('all');
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
              >
                <option value="all">All Makes</option>
                {uniqueMakes.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-price" className="block text-xs font-medium text-[#555860] mb-1.5">
                Price Range
              </label>
              <select
                id="filter-price"
                value={priceRange}
                onChange={(e) => {
                  setPriceRange(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
              >
                <option value="all">Any Price</option>
                <option value="under-15m">Under ₦15,000,000</option>
                <option value="15m-25m">₦15,000,000 – ₦25,000,000</option>
                <option value="25m-40m">₦25,000,000 – ₦40,000,000</option>
                <option value="over-40m">Over ₦40,000,000</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-year" className="block text-xs font-medium text-[#555860] mb-1.5">
                Minimum Year
              </label>
              <select
                id="filter-year"
                value={minYear}
                onChange={(e) => {
                  setMinYear(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
              >
                <option value="all">Any Year</option>
                {uniqueYears.map((yr) => (
                  <option key={yr} value={String(yr)}>
                    {yr} & Newer
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-transmission" className="block text-xs font-medium text-[#555860] mb-1.5">
                Transmission
              </label>
              <select
                id="filter-transmission"
                value={transmission}
                onChange={(e) => {
                  setTransmission(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
              >
                <option value="all">Any Transmission</option>
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
                <option value="CVT">CVT</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-fuel" className="block text-xs font-medium text-[#555860] mb-1.5">
                Fuel Type
              </label>
              <select
                id="filter-fuel"
                value={fuelType}
                onChange={(e) => {
                  setFuelType(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
              >
                <option value="all">Any Fuel Type</option>
                <option value="Petrol">Petrol</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
              </select>
            </div>
          </aside>

          {/* Results */}
          <div>
            {compareLimitNotice && (
              <div
                role="status"
                className="mb-6 px-4 py-3 bg-[#101114] text-white text-xs flex items-center justify-between gap-4"
              >
                <span>Compare is limited to 3 vehicles at once.</span>
                <Link to="/compare" className="text-[#C8A45D] font-semibold">
                  Go to Compare
                </Link>
              </div>
            )}

            {paginatedVehicles.length === 0 ? (
              <div className="bg-white border border-black/10 p-12 text-center">
                <h2 className="text-xl font-semibold text-[#101114]">
                  No vehicles match your selected filters
                </h2>
                <p className="mt-2 text-sm text-[#555860] max-w-md mx-auto">
                  Try resetting your filters or send us a vehicle request so our team can assist you.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="px-5 py-2.5 border border-black/20 text-sm font-semibold text-[#101114] hover:border-[#101114] cursor-pointer"
                  >
                    Reset Filters
                  </button>
                  <Link
                    to="/request-vehicle"
                    className="px-5 py-2.5 bg-[#C8A45D] text-[#08090B] text-sm font-semibold hover:bg-[#b5914a]"
                  >
                    Request a Vehicle
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div
                  className={
                    layout === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                      : 'space-y-4'
                  }
                >
                  {paginatedVehicles.map((vehicle) => (
                    <VehicleCard
                      key={vehicle.id}
                      vehicle={vehicle}
                      layout={layout}
                      onCompareLimit={() => setCompareLimitNotice(true)}
                    />
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                      className="px-6 py-3 bg-[#101114] text-white text-sm font-semibold hover:bg-[#08090B] transition-colors cursor-pointer"
                    >
                      Load More Vehicles ({filteredVehicles.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
