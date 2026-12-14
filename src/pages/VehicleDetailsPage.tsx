import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  GitCompareArrows,
  Heart,
  MapPin,
  Phone,
  Share2,
} from 'lucide-react';
import { useDealership } from '../context/DealershipContext';
import {
  buildVehicleWhatsAppMessage,
  formatMileage,
  formatNaira,
} from '../utils/inventory';
import { VehicleImage } from '../components/VehicleImage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { VehicleCard } from '../components/VehicleCard';
import { SEOHead } from '../components/SEOHead';

export function VehicleDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const {
    vehicles,
    siteContent,
    wishlistIds,
    compareIds,
    toggleWishlist,
    toggleCompare,
  } = useDealership();

  const vehicle = useMemo(() => vehicles.find((v) => v.id === id), [vehicles, id]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copiedShare, setCopiedShare] = useState(false);
  const [compareNotice, setCompareNotice] = useState<string | null>(null);

  useEffect(() => {
    setActiveImageIndex(0);
    setCompareNotice(null);
  }, [id]);

  if (!vehicle) {
    return (
      <>
        <SEOHead
          title="Vehicle Not Found | Ultimate Autos NG"
          description="This vehicle listing could not be found."
        />
        <section className="max-w-[960px] mx-auto px-4 sm:px-6 py-24 text-center">
          <h1 className="text-3xl font-bold text-[#101114]">Vehicle Listing Not Found</h1>
          <p className="mt-3 text-sm text-[#555860]">
            The vehicle you selected may no longer be listed. Explore current vehicles or submit a vehicle request.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Link
              to="/vehicles"
              className="px-5 py-2.5 bg-[#101114] text-white text-sm font-semibold"
            >
              Browse All Vehicles
            </Link>
            <Link
              to="/request-vehicle"
              className="px-5 py-2.5 border border-black/20 text-sm font-semibold text-[#101114]"
            >
              Request a Vehicle
            </Link>
          </div>
        </section>
      </>
    );
  }

  const title = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
  const isWishlisted = wishlistIds.includes(vehicle.id);
  const isCompared = compareIds.includes(vehicle.id);
  const whatsappMessage = buildVehicleWhatsAppMessage(vehicle);

  const similarVehicles = vehicles
    .filter((v) => v.id !== vehicle.id && (v.bodyType === vehicle.bodyType || v.condition === vehicle.condition))
    .slice(0, 3);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url: shareUrl });
        return;
      } catch {
        // Fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      setCopiedShare(false);
    }
  };

  const handleCompare = () => {
    const res = toggleCompare(vehicle.id);
    if (res.limitReached) {
      setCompareNotice('Compare is limited to 3 vehicles. Open Compare to remove one.');
    } else {
      setCompareNotice(null);
    }
  };

  const specRows = [
    { label: 'Listing Reference', value: vehicle.listingRef },
    { label: 'Condition', value: vehicle.condition },
    { label: 'Year', value: String(vehicle.year) },
    { label: 'Body Type', value: vehicle.bodyType },
    { label: 'Mileage', value: formatMileage(vehicle.mileageKm) },
    { label: 'Transmission', value: vehicle.transmission },
    { label: 'Fuel Type', value: vehicle.fuelType },
    { label: 'Engine Capacity', value: vehicle.engineCapacity },
    { label: 'Exterior Colour', value: vehicle.exteriorColor },
    { label: 'Interior Colour', value: vehicle.interiorColor },
    { label: 'Availability', value: vehicle.status },
  ];

  return (
    <>
      <SEOHead
        title={`${title} (${vehicle.condition}) | Ultimate Autos NG`}
        description={`${title} - ${vehicle.condition} ${vehicle.bodyType} at Ultimate Autos NG, Lagos.`}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
        <Link
          to="/vehicles"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#555860] hover:text-[#101114] transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Browse Vehicles</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] bg-[#101114] overflow-hidden border border-black/10">
              <VehicleImage
                src={vehicle.images[activeImageIndex] || vehicle.images[0]}
                alt={`${title} view ${activeImageIndex + 1}`}
                priority
                className="w-full h-full object-cover"
              />
            </div>

            {vehicle.images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {vehicle.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View image ${idx + 1} of ${title}`}
                    className={`aspect-[4/3] bg-[#101114] overflow-hidden border-2 transition-colors cursor-pointer ${
                      activeImageIndex === idx ? 'border-[#C8A45D]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <VehicleImage
                      src={img}
                      alt={`${title} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Description & Specs */}
            <div className="bg-white border border-black/10 p-6 sm:p-8 mt-6">
              <h2 className="text-xl font-semibold text-[#101114] mb-3">Vehicle Overview</h2>
              <p className="text-sm sm:text-base text-[#555860] leading-relaxed">
                {vehicle.description}
              </p>

              <h3 className="text-lg font-semibold text-[#101114] mt-8 mb-4">
                Specifications
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y divide-black/10 border-t border-b border-black/10">
                {specRows.map((row) => (
                  <div key={row.label} className="py-3 flex items-center justify-between gap-4 text-sm">
                    <dt className="text-[#6B6E75]">{row.label}</dt>
                    <dd className="font-medium text-[#101114] text-right tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: Contiguous Purchase / Enquiry Module */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-black/10 p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6B6E75] font-mono mb-2">
                <span>{vehicle.listingRef}</span>
                <span aria-hidden="true">·</span>
                <span>{vehicle.condition}</span>
                <span aria-hidden="true">·</span>
                <span className={vehicle.status === 'Available' ? 'text-[#101114] font-semibold' : 'text-[#6B6E75]'}>
                  {vehicle.status}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-[#101114] tracking-tight">
                {title}
              </h1>

              <p className="mt-3 text-3xl font-bold text-[#101114] font-mono tabular-nums">
                {formatNaira(vehicle.priceNgn)}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 py-4 border-y border-black/10 text-xs">
              <div>
                <p className="text-[#6B6E75]">Mileage</p>
                <p className="mt-1 font-semibold text-[#101114] tabular-nums">
                  {formatMileage(vehicle.mileageKm)}
                </p>
              </div>
              <div>
                <p className="text-[#6B6E75]">Transmission</p>
                <p className="mt-1 font-semibold text-[#101114]">{vehicle.transmission}</p>
              </div>
              <div>
                <p className="text-[#6B6E75]">Fuel</p>
                <p className="mt-1 font-semibold text-[#101114]">{vehicle.fuelType}</p>
              </div>
            </div>

            <div className="space-y-3">
              <WhatsAppButton
                message={whatsappMessage}
                label="Enquire on WhatsApp"
                variant="gold"
                fullWidth
                className="py-3.5"
              />

              <a
                href={`tel:${siteContent.whatsapp}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#101114] text-white text-sm font-semibold hover:bg-[#08090B] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C8A45D]" aria-hidden="true" />
                <span>Call Dealership ({siteContent.phone})</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              <button
                type="button"
                onClick={() => toggleWishlist(vehicle.id)}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border text-xs font-medium transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'bg-[#101114] text-white border-[#101114]'
                    : 'bg-white text-[#101114] border-black/15 hover:border-black/40'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-[#C8A45D] text-[#C8A45D]' : ''}`} aria-hidden="true" />
                <span>{isWishlisted ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                onClick={handleCompare}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border text-xs font-medium transition-colors cursor-pointer ${
                  isCompared
                    ? 'bg-[#C8A45D]/15 text-[#101114] border-[#C8A45D]'
                    : 'bg-white text-[#101114] border-black/15 hover:border-black/40'
                }`}
              >
                <GitCompareArrows className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isCompared ? 'Comparing' : 'Compare'}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border border-black/15 text-xs font-medium text-[#101114] hover:border-black/40 transition-colors cursor-pointer"
              >
                {copiedShare ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C8A45D]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>

            {compareNotice && (
              <p className="text-xs text-[#101114] bg-[#F5F5F3] p-3 border border-black/10">
                {compareNotice}{' '}
                <Link to="/compare" className="underline font-semibold">
                  Open Compare
                </Link>
              </p>
            )}

            <div className="pt-4 border-t border-black/10 text-xs text-[#555860] space-y-1.5">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C8A45D] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteContent.location}</span>
              </p>
              <p className="pl-5">{siteContent.sundayHours}</p>
            </div>
          </aside>
        </div>

        {/* Similar Vehicles */}
        {similarVehicles.length > 0 && (
          <section className="mt-20 pt-14 border-t border-black/10">
            <h2 className="text-2xl font-bold text-[#101114] mb-6">Similar Vehicles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarVehicles.map((sim) => (
                <VehicleCard key={sim.id} vehicle={sim} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
