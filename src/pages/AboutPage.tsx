import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, VEHICLES } from '../data/vehicles';
import { SHOWROOM_LOCATIONS, VALUE_PILLARS } from '../data/content';

export default function AboutPage() {
  return (
    <div className="animate-fade-up bg-[#E9DDF5]">
      {/* Header */}
      <section className="border-b border-[#CBB8E0] bg-[#2B144A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-xs font-medium tracking-wide text-[#CCA868]">About SellHere</p>
          <h1 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            A calmer way to research and shortlist your next vehicle.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
            SellHere brings together new and inspected pre-owned cars, motorcycles, and scooters in
            one clean catalog. No cluttered banners, no hidden price layers, and no rushed online
            checkout prompts.
          </p>
        </div>
      </section>

      {/* Editorial Split */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden border border-slate-200 bg-[#EEF0F4] lg:h-full lg:aspect-auto">
              <img
                src={HERO_IMAGE}
                alt="SellHere showroom interior"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6 lg:pl-6">
            <h2 className="text-3xl font-semibold tracking-tight text-[#0B192C]">
              Built for informed decisions across every budget
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Whether you are evaluating an all-wheel-drive family SUV, a weekend twin-cylinder
              motorcycle, or a practical electric city scooter, SellHere presents the exact figures
              that matter side by side: clear pricing in ₹, ownership history, kilometres driven,
              estimated EMI, and warranty coverage.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              This site is deployed as a static demo storefront. All vehicle listings, showroom
              addresses, and testimonials are illustrative sample entries designed to demonstrate the
              complete browsing, comparison, and enquiry workflow.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/vehicles"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#0B192C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#132844]"
              >
                Explore vehicles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center justify-center border border-[#0B192C] px-6 text-sm font-semibold text-[#0B192C] transition-colors hover:bg-[#0B192C] hover:text-white"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Summary Strip */}
      <section className="border-y border-[#CBB8E0] bg-[#DDD0EE]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <p className="text-3xl font-semibold text-[#0B192C] tabular-nums">{VEHICLES.length}</p>
            <p className="mt-1 text-xs text-slate-600">Sample vehicles in catalog</p>
          </div>
          <div>
            <p className="text-3xl font-semibold text-[#0B192C] tabular-nums">3</p>
            <p className="mt-1 text-xs text-slate-600">Categories: Cars, Bikes, Scooters</p>
          </div>
          <div>
            <p className="text-3xl font-semibold text-[#0B192C] tabular-nums">180</p>
            <p className="mt-1 text-xs text-slate-600">Inspection points in standard</p>
          </div>
          <div>
            <p className="text-3xl font-semibold text-[#0B192C] tabular-nums">3</p>
            <p className="mt-1 text-xs text-slate-600">Vehicles comparable side by side</p>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="text-3xl font-semibold tracking-tight text-[#0B192C]">How we work</h2>
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PILLARS.map((pillar) => (
            <div key={pillar.index} className="border-t border-slate-200 pt-5">
              <span className="text-xs font-semibold text-[#967238] tabular-nums">
                {pillar.index}
              </span>
              <h3 className="mt-2 font-[var(--font-sans)] text-base font-semibold text-[#0B192C]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Showrooms */}
      <section className="border-t border-[#CBB8E0] bg-[#DDD0EE]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-semibold tracking-tight text-[#0B192C] sm:text-3xl">
              Sample showroom locations
            </h2>
            <Link to="/faq" className="text-sm font-semibold text-[#967238] hover:text-[#0B192C]">
              Read frequently asked questions
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SHOWROOM_LOCATIONS.map((loc) => (
              <div key={loc.city} className="border border-slate-200 bg-white p-6">
                <h3 className="text-xl font-semibold text-[#0B192C]">{loc.city}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{loc.address}</p>
                <p className="mt-4 text-xs text-slate-500">{loc.hours}</p>
                <p className="mt-1 text-sm font-medium text-[#0B192C] tabular-nums">{loc.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
