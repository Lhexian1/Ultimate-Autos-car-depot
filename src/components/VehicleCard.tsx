import { Link } from 'react-router-dom';
import { ArrowRight, GitCompareArrows, Heart } from 'lucide-react';
import type { Vehicle } from '../types/dealership';
import { formatMileage, formatNaira } from '../utils/inventory';
import { useDealership } from '../context/DealershipContext';
import { VehicleImage } from './VehicleImage';

interface VehicleCardProps {
  vehicle: Vehicle;
  layout?: 'grid' | 'list';
  onCompareLimit?: () => void;
}

export function VehicleCard({ vehicle, layout = 'grid', onCompareLimit }: VehicleCardProps) {
  const { wishlistIds, compareIds, toggleWishlist, toggleCompare } = useDealership();
  const isWishlisted = wishlistIds.includes(vehicle.id);
  const isCompared = compareIds.includes(vehicle.id);
  const title = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;

  const handleCompareClick = () => {
    const res = toggleCompare(vehicle.id);
    if (res.limitReached && onCompareLimit) {
      onCompareLimit();
    }
  };

  if (layout === 'list') {
    return (
      <article className="group bg-white border border-black/10 transition-colors hover:border-black/25 grid grid-cols-1 md:grid-cols-[320px_1fr]">
        <Link to={`/vehicles/${vehicle.id}`} className="relative aspect-[4/3] md:aspect-auto md:h-full overflow-hidden bg-[#101114] block">
          <VehicleImage
            src={vehicle.images[0]}
            alt={`${title} - ${vehicle.condition} ${vehicle.bodyType}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {vehicle.status === 'Sold' && (
            <span className="absolute top-3 right-3 bg-[#101114] text-white px-2.5 py-1 text-[11px] font-mono tracking-wider uppercase">
              SOLD
            </span>
          )}
        </Link>

        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#6B6E75] font-mono tracking-wider mb-1">
                  {vehicle.listingRef}
                  <span aria-hidden="true"> · </span>
                  {vehicle.condition}
                  <span aria-hidden="true"> · </span>
                  {vehicle.bodyType}
                </p>
                <h3 className="text-xl font-semibold text-[#101114] tracking-tight">
                  <Link to={`/vehicles/${vehicle.id}`} className="hover:text-[#C8A45D] transition-colors">
                    {title}
                  </Link>
                </h3>
              </div>
              <p className="text-lg font-semibold text-[#101114] font-mono tabular-nums whitespace-nowrap">
                {formatNaira(vehicle.priceNgn)}
              </p>
            </div>

            <p className="mt-3 text-sm text-[#101114]/70 line-clamp-2">{vehicle.description}</p>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#555860]">
              <span>{vehicle.transmission}</span>
              <span aria-hidden="true">·</span>
              <span>{vehicle.fuelType}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{formatMileage(vehicle.mileageKm)}</span>
              <span aria-hidden="true">·</span>
              <span>{vehicle.engineCapacity}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleWishlist(vehicle.id)}
                aria-label={isWishlisted ? `Remove ${title} from wishlist` : `Save ${title} to wishlist`}
                aria-pressed={isWishlisted}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border transition-colors cursor-pointer ${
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
                onClick={handleCompareClick}
                aria-label={isCompared ? `Remove ${title} from compare` : `Add ${title} to compare`}
                aria-pressed={isCompared}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                  isCompared
                    ? 'bg-[#C8A45D]/15 text-[#101114] border-[#C8A45D]'
                    : 'bg-white text-[#101114] border-black/15 hover:border-black/40'
                }`}
              >
                <GitCompareArrows className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isCompared ? 'Comparing' : 'Compare'}</span>
              </button>
            </div>

            <Link
              to={`/vehicles/${vehicle.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#101114] text-white text-xs font-semibold hover:bg-[#08090B] transition-colors whitespace-nowrap"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white border border-black/10 transition-all duration-200 hover:-translate-y-0.5 hover:border-black/25 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#101114]">
        <Link to={`/vehicles/${vehicle.id}`} className="block w-full h-full">
          <VehicleImage
            src={vehicle.images[0]}
            alt={`${title} - ${vehicle.condition} ${vehicle.bodyType}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>
        {vehicle.status === 'Sold' && (
          <span className="absolute top-3 right-3 bg-[#101114] text-white px-2.5 py-1 text-[11px] font-mono tracking-wider uppercase pointer-events-none">
            SOLD
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#6B6E75] mb-1.5">
            <span>{vehicle.year}</span>
            <span aria-hidden="true">·</span>
            <span>{vehicle.condition}</span>
            <span aria-hidden="true">·</span>
            <span>{vehicle.bodyType}</span>
          </div>

          <h3 className="text-lg font-semibold text-[#101114] tracking-tight leading-snug">
            <Link to={`/vehicles/${vehicle.id}`} className="hover:text-[#C8A45D] transition-colors">
              {vehicle.make} {vehicle.model}
            </Link>
          </h3>

          <p className="mt-2 text-lg font-semibold text-[#101114] font-mono tabular-nums">
            {formatNaira(vehicle.priceNgn)}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#555860]">
            <span>{vehicle.transmission}</span>
            <span aria-hidden="true">·</span>
            <span>{vehicle.fuelType}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatMileage(vehicle.mileageKm)}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-black/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleWishlist(vehicle.id)}
              aria-label={isWishlisted ? `Remove ${title} from wishlist` : `Save ${title} to wishlist`}
              aria-pressed={isWishlisted}
              className={`w-9 h-9 inline-flex items-center justify-center border transition-colors cursor-pointer ${
                isWishlisted
                  ? 'bg-[#101114] text-white border-[#101114]'
                  : 'bg-white text-[#101114] border-black/15 hover:border-black/40'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#C8A45D] text-[#C8A45D]' : ''}`} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleCompareClick}
              aria-label={isCompared ? `Remove ${title} from compare` : `Compare ${title}`}
              aria-pressed={isCompared}
              className={`w-9 h-9 inline-flex items-center justify-center border transition-colors cursor-pointer ${
                isCompared
                  ? 'bg-[#C8A45D]/20 text-[#101114] border-[#C8A45D]'
                  : 'bg-white text-[#101114] border-black/15 hover:border-black/40'
              }`}
            >
              <GitCompareArrows className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <Link
            to={`/vehicles/${vehicle.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#101114] text-white text-xs font-semibold hover:bg-[#08090B] transition-colors whitespace-nowrap"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
