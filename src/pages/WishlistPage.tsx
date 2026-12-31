import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { getVehicleById, Vehicle } from '../data/vehicles';
import { useStore } from '../context/StoreContext';
import VehicleCard from '../components/VehicleCard';

export default function WishlistPage() {
  const { wishlist, clearWishlist, enquiryCart } = useStore();

  const savedVehicles = wishlist
    .map((id) => getVehicleById(id))
    .filter((v): v is Vehicle => Boolean(v));

  return (
    <div className="animate-fade-up min-h-[calc(100vh-4rem)] bg-[#E9DDF5]">
      <div className="border-b border-[#CBB8E0] bg-[#DDD0EE]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-10 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#967238]">Saved in browser</p>
            <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl">
              Wishlist
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              <span className="font-semibold text-[#0B192C] tabular-nums">
                {savedVehicles.length}
              </span>{' '}
              {savedVehicles.length === 1 ? 'vehicle' : 'vehicles'} saved locally in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/cart"
              className="inline-flex min-h-[40px] items-center justify-center border border-[#0B192C] px-4 text-xs font-semibold text-[#0B192C] transition-colors hover:bg-[#0B192C] hover:text-white whitespace-nowrap tabular-nums"
            >
              View enquiry cart ({enquiryCart.length})
            </Link>
            {savedVehicles.length > 0 && (
              <button
                type="button"
                onClick={clearWishlist}
                className="text-xs font-semibold text-slate-600 transition-colors hover:text-[#0B192C]"
              >
                Clear wishlist
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {savedVehicles.length === 0 ? (
          <div className="border border-slate-200 bg-white px-6 py-16 text-center">
            <Heart className="mx-auto h-9 w-9 text-slate-300 stroke-[1.5]" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-semibold text-[#0B192C]">Your wishlist is empty</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              Save cars, bikes, or scooters while browsing to keep track of favourites across
              sessions. Everything stays stored locally in your browser.
            </p>
            <Link
              to="/vehicles"
              className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 bg-[#0B192C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#132844]"
            >
              Browse vehicles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
