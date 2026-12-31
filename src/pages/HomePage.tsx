import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import {
  CATEGORY_IMAGES,
  HERO_IMAGE,
  VEHICLE_TYPES,
  VEHICLES,
  VehicleType,
} from '../data/vehicles';
import { TESTIMONIALS, VALUE_PILLARS } from '../data/content';
import VehicleCard from '../components/VehicleCard';
import VehicleImage from '../components/VehicleImage';

const CATEGORY_COPY: Record<VehicleType, string> = {
  Car: 'SUVs, executive sedans, and electric crossovers ready for city and highway.',
  Bike: 'Heritage cruisers, modern roadsters, and versatile dual-road motorcycles.',
  Scooter: 'Nimble electric and fuel-injected commuters built for effortless daily rides.',
};

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');

  const featuredVehicles = VEHICLES.filter((v) => v.featured).slice(0, 6);

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedType !== 'All') params.set('type', selectedType);
    const qs = params.toString();
    navigate(qs ? `/vehicles?${qs}` : '/vehicles');
  };

  return (
    <div className="animate-fade-up">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#071120] text-white">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="SellHere twilight automotive showroom with navy executive SUV"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071120]/95 via-[#071120]/78 to-[#071120]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071120]/75 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:min-h-[610px] lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-white">
              Vehicles chosen with clarity, priced for real buyers.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Browse new and inspected pre-owned cars, motorcycles, and scooters with transparent ₹
              pricing, side-by-side comparison, and instant EMI estimates.
            </p>

            {/* Quick Search Form */}
            <form
              onSubmit={handleHeroSearch}
              aria-label="Quick vehicle search"
              className="mt-8 grid grid-cols-1 gap-2 bg-white p-2 shadow-2xl sm:grid-cols-12 sm:gap-2"
            >
              <label className="relative sm:col-span-5">
                <span className="sr-only">Search by model, brand, or city</span>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search model, brand, or city"
                  className="min-h-[44px] w-full bg-slate-50 pl-9 pr-3 text-sm text-[#0B192C] placeholder:text-slate-500 focus:bg-white focus:outline-none"
                />
              </label>

              <label className="sm:col-span-3">
                <span className="sr-only">Vehicle category</span>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="min-h-[44px] w-full bg-slate-50 px-3 text-sm font-medium text-[#0B192C] focus:bg-white focus:outline-none"
                >
                  <option value="All">All types</option>
                  {VEHICLE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}s
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#0B192C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132844] whitespace-nowrap sm:col-span-4"
              >
                Search Vehicles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
              <span>Quick jump:</span>
              <Link to="/vehicles?condition=New" className="underline decoration-white/40 underline-offset-4 transition-colors hover:text-[#CCA868]">
                New arrivals
              </Link>
              <Link to="/vehicles?fuel=Electric" className="underline decoration-white/40 underline-offset-4 transition-colors hover:text-[#CCA868]">
                Electric range
              </Link>
              <Link to="/vehicles?condition=Used" className="underline decoration-white/40 underline-offset-4 transition-colors hover:text-[#CCA868]">
                Certified pre-owned
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#967238]">Browse by category</p>
            <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#0B192C]">
              Cars, bikes, and scooters
            </h2>
          </div>
          <Link
            to="/vehicles"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] transition-colors hover:text-[#967238] whitespace-nowrap"
          >
            Explore full inventory
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VEHICLE_TYPES.map((type) => {
            const count = VEHICLES.filter((v) => v.type === type).length;
            return (
              <Link
                key={type}
                to={`/vehicles?type=${type}`}
                className="group flex flex-col border border-slate-200 bg-white transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#B89352]/70 hover:shadow-[0_14px_30px_-18px_rgba(11,25,44,0.2)]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EEF0F4]">
                  <VehicleImage
                    src={CATEGORY_IMAGES[type]}
                    alt={`${type} collection at SellHere`}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-xl font-semibold text-[#0B192C]">{type}s</h3>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      {count} available
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{CATEGORY_COPY[type]}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B192C] transition-colors group-hover:text-[#967238]">
                    Shop {type.toLowerCase()}s
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="border-y border-slate-200/80 bg-[#F7F8FA]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#967238]">Curated selection</p>
              <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#0B192C]">
                Featured vehicles
              </h2>
            </div>
            <Link
              to="/vehicles"
              className="inline-flex min-h-[40px] items-center justify-center gap-2 border border-[#0B192C] px-5 py-2 text-sm font-semibold text-[#0B192C] transition-colors hover:bg-[#0B192C] hover:text-white whitespace-nowrap"
            >
              View all {VEHICLES.length} vehicles
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose SellHere */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-wide text-[#967238]">Our standard</p>
          <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#0B192C]">
            Why choose SellHere
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Every detail—from inspection records to EMI calculations—is structured so you can decide
            calmly and confidently.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PILLARS.map((pillar) => (
            <div key={pillar.index} className="border-t border-slate-200 pt-6">
              <span className="text-xs font-semibold text-[#967238] tabular-nums">
                {pillar.index}
              </span>
              <h3 className="mt-3 font-[var(--font-sans)] text-lg font-semibold leading-snug text-[#0B192C]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-slate-200/80 bg-[#0B192C] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#CCA868]">Buyer stories</p>
              <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-white">
                Feedback from drivers and riders
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CCA868] transition-colors hover:text-white whitespace-nowrap"
            >
              Read about SellHere
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between border-t border-white/15 pt-6"
              >
                <p className="text-base leading-relaxed text-slate-200">“{item.quote}”</p>
                <footer className="mt-6 text-sm">
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {item.city} <span aria-hidden="true">·</span> {item.vehicle}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
