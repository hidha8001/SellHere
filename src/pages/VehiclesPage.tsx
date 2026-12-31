import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  CONDITION_TYPES,
  FUEL_TYPES,
  getAllBrands,
  getAllYears,
  TRANSMISSION_TYPES,
  VEHICLE_TYPES,
  VEHICLES,
} from '../data/vehicles';
import VehicleCard from '../components/VehicleCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'year-desc' | 'km-asc';

const PRICE_RANGES = [
  { id: 'all', label: 'Any price', min: 0, max: Infinity },
  { id: 'under-2l', label: 'Under ₹2,00,000', min: 0, max: 200000 },
  { id: '2l-10l', label: '₹2,00,000 – ₹10,00,000', min: 200000, max: 1000000 },
  { id: '10l-20l', label: '₹10,00,000 – ₹20,00,000', min: 1000000, max: 2000000 },
  { id: 'above-20l', label: 'Above ₹20,00,000', min: 2000000, max: Infinity },
];

export default function VehiclesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [typeFilter, setTypeFilter] = useState(searchParams.get('type') ?? 'All');
  const [brandFilter, setBrandFilter] = useState(searchParams.get('brand') ?? 'All');
  const [priceFilter, setPriceFilter] = useState(searchParams.get('price') ?? 'all');
  const [yearFilter, setYearFilter] = useState(searchParams.get('year') ?? 'All');
  const [fuelFilter, setFuelFilter] = useState(searchParams.get('fuel') ?? 'All');
  const [transmissionFilter, setTransmissionFilter] = useState(
    searchParams.get('transmission') ?? 'All'
  );
  const [conditionFilter, setConditionFilter] = useState(searchParams.get('condition') ?? 'All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const brands = useMemo(() => getAllBrands(), []);
  const years = useMemo(() => getAllYears(), []);

  // Keep state synchronized when navigating between category links in header/footer
  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
    setTypeFilter(searchParams.get('type') ?? 'All');
    setBrandFilter(searchParams.get('brand') ?? 'All');
    setPriceFilter(searchParams.get('price') ?? 'all');
    setYearFilter(searchParams.get('year') ?? 'All');
    setFuelFilter(searchParams.get('fuel') ?? 'All');
    setTransmissionFilter(searchParams.get('transmission') ?? 'All');
    setConditionFilter(searchParams.get('condition') ?? 'All');
  }, [searchParams]);

  const activeFilterCount = [
    query.trim() !== '',
    typeFilter !== 'All',
    brandFilter !== 'All',
    priceFilter !== 'all',
    yearFilter !== 'All',
    fuelFilter !== 'All',
    transmissionFilter !== 'All',
    conditionFilter !== 'All',
  ].filter(Boolean).length;

  const resetFilters = () => {
    setQuery('');
    setTypeFilter('All');
    setBrandFilter('All');
    setPriceFilter('all');
    setYearFilter('All');
    setFuelFilter('All');
    setTransmissionFilter('All');
    setConditionFilter('All');
    setSortBy('featured');
    setSearchParams({});
  };

  const filteredVehicles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const range = PRICE_RANGES.find((r) => r.id === priceFilter) ?? PRICE_RANGES[0];

    const matched = VEHICLES.filter((v) => {
      if (typeFilter !== 'All' && v.type !== typeFilter) return false;
      if (brandFilter !== 'All' && v.brand !== brandFilter) return false;
      if (v.price < range.min || v.price > range.max) return false;
      if (yearFilter !== 'All' && String(v.year) !== yearFilter) return false;
      if (fuelFilter !== 'All' && v.fuel !== fuelFilter) return false;
      if (transmissionFilter !== 'All' && v.transmission !== transmissionFilter) return false;
      if (conditionFilter !== 'All' && v.condition !== conditionFilter) return false;
      if (q) {
        const haystack =
          `${v.name} ${v.brand} ${v.type} ${v.fuel} ${v.location} ${v.condition} ${v.shortDescription}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...matched].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'year-desc':
          return b.year - a.year || b.price - a.price;
        case 'km-asc':
          return a.kilometres - b.kilometres || a.price - b.price;
        case 'featured':
        default:
          return Number(b.featured) - Number(a.featured) || b.year - a.year;
      }
    });
  }, [
    query,
    typeFilter,
    brandFilter,
    priceFilter,
    yearFilter,
    fuelFilter,
    transmissionFilter,
    conditionFilter,
    sortBy,
  ]);

  const filterControls = (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="font-[var(--font-sans)] text-sm font-semibold text-[#0B192C]">Filters</h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-medium text-[#967238] transition-colors hover:text-[#0B192C]"
          >
            Reset all ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Type */}
      <div>
        <label className="block text-xs font-semibold text-slate-700" htmlFor="filter-type">
          Vehicle type
        </label>
        <div className="mt-2 grid grid-cols-2 gap-1.5" role="group" aria-label="Filter by vehicle type">
          {['All', ...VEHICLE_TYPES].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setTypeFilter(option)}
              className={`min-h-[38px] border px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                typeFilter === option
                  ? 'border-[#0B192C] bg-[#0B192C] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              {option === 'All' ? 'All types' : `${option}s`}
            </button>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div>
        <span className="block text-xs font-semibold text-slate-700">Condition</span>
        <div className="mt-2 grid grid-cols-3 gap-1.5" role="group" aria-label="Filter by condition">
          {['All', ...CONDITION_TYPES].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setConditionFilter(option)}
              className={`min-h-[38px] border px-2 text-xs font-medium transition-colors whitespace-nowrap ${
                conditionFilter === option
                  ? 'border-[#0B192C] bg-[#0B192C] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <label htmlFor="filter-brand" className="block text-xs font-semibold text-slate-700">
          Brand
        </label>
        <select
          id="filter-brand"
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
          className="mt-2 min-h-[42px] w-full border border-slate-300 bg-white px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
        >
          <option value="All">All brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      {/* Price */}
      <div>
        <label htmlFor="filter-price" className="block text-xs font-semibold text-slate-700">
          Price range (₹)
        </label>
        <select
          id="filter-price"
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
          className="mt-2 min-h-[42px] w-full border border-slate-300 bg-white px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none tabular-nums"
        >
          {PRICE_RANGES.map((range) => (
            <option key={range.id} value={range.id}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

      {/* Year */}
      <div>
        <label htmlFor="filter-year" className="block text-xs font-semibold text-slate-700">
          Model year
        </label>
        <select
          id="filter-year"
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}
          className="mt-2 min-h-[42px] w-full border border-slate-300 bg-white px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none tabular-nums"
        >
          <option value="All">All years</option>
          {years.map((year) => (
            <option key={year} value={String(year)}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {/* Fuel */}
      <div>
        <label htmlFor="filter-fuel" className="block text-xs font-semibold text-slate-700">
          Fuel type
        </label>
        <select
          id="filter-fuel"
          value={fuelFilter}
          onChange={(e) => setFuelFilter(e.target.value)}
          className="mt-2 min-h-[42px] w-full border border-slate-300 bg-white px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
        >
          <option value="All">All fuel types</option>
          {FUEL_TYPES.map((fuel) => (
            <option key={fuel} value={fuel}>
              {fuel}
            </option>
          ))}
        </select>
      </div>

      {/* Transmission */}
      <div>
        <label htmlFor="filter-transmission" className="block text-xs font-semibold text-slate-700">
          Transmission
        </label>
        <select
          id="filter-transmission"
          value={transmissionFilter}
          onChange={(e) => setTransmissionFilter(e.target.value)}
          className="mt-2 min-h-[42px] w-full border border-slate-300 bg-white px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
        >
          <option value="All">All transmissions</option>
          {TRANSMISSION_TYPES.map((tx) => (
            <option key={tx} value={tx}>
              {tx}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <div className="animate-fade-up bg-[#E9DDF5] min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <div className="border-b border-[#CBB8E0] bg-[#DDD0EE]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wide text-[#967238]">SellHere inventory</p>
          <div className="mt-1.5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl">
                {typeFilter === 'All' ? 'All vehicles' : `${typeFilter}s`}
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Showing{' '}
                <span className="font-semibold text-[#0B192C] tabular-nums">
                  {filteredVehicles.length}
                </span>{' '}
                of <span className="tabular-nums">{VEHICLES.length}</span> curated listings priced
                in ₹.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 border border-slate-200 bg-white p-6">
              {filterControls}
            </div>
          </aside>

          {/* Search, Sort & Results Grid */}
          <div className="lg:col-span-9">
            {/* Toolbar */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <label htmlFor="vehicle-search" className="sr-only">
                  Search vehicles
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="vehicle-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by model, brand, fuel, or city..."
                  className="min-h-[44px] w-full border border-slate-300 bg-white pl-10 pr-4 text-sm text-[#0B192C] placeholder:text-slate-500 focus:border-[#0B192C] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen((prev) => !prev)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-slate-300 bg-white px-4 text-sm font-medium text-[#0B192C] lg:hidden whitespace-nowrap"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                </button>

                <label htmlFor="vehicle-sort" className="sr-only">
                  Sort vehicles
                </label>
                <select
                  id="vehicle-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="min-h-[44px] border border-slate-300 bg-white px-3 text-sm font-medium text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="year-desc">Year: Newest First</option>
                  <option value="km-asc">Kilometres: Lowest First</option>
                </select>
              </div>
            </div>

            {/* Mobile Collapsible Filters */}
            {mobileFiltersOpen && (
              <div className="mb-6 border border-slate-200 bg-white p-5 lg:hidden">
                <div className="mb-4 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B192C]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    Close filters
                  </button>
                </div>
                {filterControls}
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="mt-6 flex min-h-[44px] w-full items-center justify-center bg-[#0B192C] px-4 text-sm font-semibold text-white"
                >
                  Show {filteredVehicles.length} vehicles
                </button>
              </div>
            )}

            {/* Results */}
            {filteredVehicles.length === 0 ? (
              <div className="border border-slate-200 bg-white px-6 py-16 text-center">
                <h2 className="text-2xl font-semibold text-[#0B192C]">No matching vehicles</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                  No listings match all selected criteria. Clear a filter or reset your search to
                  view all {VEHICLES.length} vehicles.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 inline-flex min-h-[42px] items-center justify-center bg-[#0B192C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#132844]"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredVehicles.map((vehicle) => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
