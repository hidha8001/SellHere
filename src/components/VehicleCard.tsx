import { Link } from 'react-router-dom';
import { ArrowRight, GitCompareArrows, Heart, ShoppingBag } from 'lucide-react';
import { formatINR, formatKm, Vehicle } from '../data/vehicles';
import { useStore } from '../context/StoreContext';
import VehicleImage from './VehicleImage';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const { isWishlisted, toggleWishlist, isCompared, toggleCompare, isInCart, toggleCart } = useStore();
  const saved = isWishlisted(vehicle.id);
  const compared = isCompared(vehicle.id);
  const inCart = isInCart(vehicle.id);

  return (
    <article className="group flex h-full flex-col bg-white border border-slate-200/90 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_14px_30px_-18px_rgba(11,25,44,0.22)]">
      <Link
        to={`/vehicles/${vehicle.id}`}
        className="block aspect-[4/3] w-full overflow-hidden bg-[#EEF0F4]"
        aria-label={`View details for ${vehicle.name}`}
      >
        <VehicleImage
          src={vehicle.image}
          alt={`${vehicle.brand} ${vehicle.name}`}
          className="h-full w-full"
          filterClassName={vehicle.imageFilterClass}
          imgClassName="group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="truncate font-medium text-slate-600">{vehicle.brand}</span>
          <span className="shrink-0 whitespace-nowrap">
            {vehicle.condition} <span aria-hidden="true">·</span>{' '}
            <span className="tabular-nums">{vehicle.year}</span>
          </span>
        </div>

        <h3 className="mt-2 font-[var(--font-sans)] text-[1.0625rem] font-semibold leading-snug tracking-tight text-[#0B192C]">
          <Link
            to={`/vehicles/${vehicle.id}`}
            className="transition-colors hover:text-[#967238]"
          >
            {vehicle.name}
          </Link>
        </h3>

        <p className="mt-1.5 text-lg font-semibold tracking-tight text-[#0B192C] tabular-nums">
          {formatINR(vehicle.price)}
        </p>

        <p className="mt-2 mb-5 text-xs text-slate-500">
          {vehicle.fuel} <span aria-hidden="true">·</span> {vehicle.transmission}{' '}
          <span aria-hidden="true">·</span>{' '}
          <span className="tabular-nums">{formatKm(vehicle.kilometres)}</span>
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
          <Link
            to={`/vehicles/${vehicle.id}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#0B192C] transition-colors hover:text-[#967238] whitespace-nowrap shrink-0"
          >
            View details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => toggleCart(vehicle.id)}
              aria-label={inCart ? `Remove ${vehicle.name} from enquiry cart` : `Add ${vehicle.name} to enquiry cart`}
              aria-pressed={inCart}
              title={inCart ? 'In enquiry cart' : 'Add to enquiry cart'}
              className={`inline-flex h-9 w-9 items-center justify-center border transition-colors ${
                inCart
                  ? 'border-[#0B192C] bg-[#0B192C] text-white'
                  : 'border-slate-200 text-slate-600 hover:border-[#0B192C] hover:text-[#0B192C]'
              }`}
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => toggleCompare(vehicle.id)}
              aria-label={compared ? `Remove ${vehicle.name} from compare` : `Add ${vehicle.name} to compare`}
              aria-pressed={compared}
              title={compared ? 'In comparison' : 'Compare vehicle'}
              className={`inline-flex h-9 w-9 items-center justify-center border transition-colors ${
                compared
                  ? 'border-[#B89352] bg-[#F4ECE0] text-[#0B192C]'
                  : 'border-slate-200 text-slate-600 hover:border-[#B89352] hover:text-[#0B192C]'
              }`}
            >
              <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(vehicle.id)}
              aria-label={saved ? `Remove ${vehicle.name} from wishlist` : `Save ${vehicle.name} to wishlist`}
              aria-pressed={saved}
              title={saved ? 'Saved in wishlist' : 'Save to wishlist'}
              className={`inline-flex h-9 w-9 items-center justify-center border transition-colors ${
                saved
                  ? 'border-[#967238] bg-[#967238]/10 text-[#967238]'
                  : 'border-slate-200 text-slate-600 hover:border-[#967238] hover:text-[#967238]'
              }`}
            >
              <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
