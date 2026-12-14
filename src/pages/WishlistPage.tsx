import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { useDealership } from '../context/DealershipContext';
import { buildVehicleWhatsAppMessage, formatMileage, formatNaira } from '../utils/inventory';
import { VehicleImage } from '../components/VehicleImage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SEOHead } from '../components/SEOHead';

export function WishlistPage() {
  const { vehicles, wishlistIds, removeFromWishlist } = useDealership();
  const savedVehicles = vehicles.filter((v) => wishlistIds.includes(v.id));

  return (
    <>
      <SEOHead
        title="Saved Wishlist | Ultimate Autos NG"
        description="View and enquire about vehicles saved to your Ultimate Autos NG wishlist."
      />

      <section className="bg-[#101114] text-white py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-2">
            Saved Vehicles
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Your Wishlist</h1>
          <p className="mt-2 text-sm text-[#A5A7AD]">
            Saved vehicles stay available in your browser so you can review or enquire anytime.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12">
        {savedVehicles.length === 0 ? (
          <div className="bg-white border border-black/10 p-14 text-center">
            <Heart className="w-10 h-10 text-[#C8A45D] mx-auto mb-4" aria-hidden="true" />
            <h2 className="text-xl font-semibold text-[#101114]">Your wishlist is empty</h2>
            <p className="mt-2 text-sm text-[#555860] max-w-md mx-auto">
              Save any vehicle while browsing to keep track of your preferred options and message our team when ready.
            </p>
            <Link
              to="/vehicles"
              className="mt-6 inline-flex px-6 py-3 bg-[#101114] text-white text-sm font-semibold hover:bg-[#08090B]"
            >
              Browse Available Cars
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedVehicles.map((v) => {
              const title = `${v.year} ${v.make} ${v.model}`;
              return (
                <article key={v.id} className="bg-white border border-black/10 flex flex-col">
                  <Link to={`/vehicles/${v.id}`} className="aspect-[4/3] bg-[#101114] overflow-hidden block">
                    <VehicleImage
                      src={v.images[0]}
                      alt={title}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#6B6E75]">
                        {v.year} · {v.condition} · {formatMileage(v.mileageKm)}
                      </p>
                      <h2 className="mt-1 text-lg font-semibold text-[#101114]">
                        <Link to={`/vehicles/${v.id}`} className="hover:text-[#C8A45D]">
                          {v.make} {v.model}
                        </Link>
                      </h2>
                      <p className="mt-2 text-lg font-semibold font-mono tabular-nums text-[#101114]">
                        {formatNaira(v.priceNgn)}
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-4 border-t border-black/10">
                      <WhatsAppButton
                        message={buildVehicleWhatsAppMessage(v)}
                        label="Enquire on WhatsApp"
                        fullWidth
                      />
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/vehicles/${v.id}`}
                          className="flex-1 text-center py-2 border border-black/15 text-xs font-semibold text-[#101114] hover:border-[#101114]"
                        >
                          Open Details
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromWishlist(v.id)}
                          aria-label={`Remove ${title} from wishlist`}
                          className="px-3 py-2 border border-black/15 text-xs text-[#555860] hover:text-[#101114] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
