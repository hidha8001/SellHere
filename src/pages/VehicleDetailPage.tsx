import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  GitCompareArrows,
  Heart,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  calculateEMI,
  formatINR,
  formatKm,
  getSimilarVehicles,
  getVehicleById,
} from '../data/vehicles';
import { useStore } from '../context/StoreContext';
import VehicleImage from '../components/VehicleImage';
import VehicleCard from '../components/VehicleCard';

type ModalMode = null | 'enquire' | 'test-drive';

export default function VehicleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const vehicle = id ? getVehicleById(id) : undefined;
  const { isWishlisted, toggleWishlist, isCompared, toggleCompare, isInCart, toggleCart } =
    useStore();

  const [activeSlide, setActiveSlide] = useState(0);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Demo form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');

  // EMI calculator state
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(9.2);
  const [tenureMonths, setTenureMonths] = useState(48);

  useEffect(() => {
    setActiveSlide(0);
    setModalMode(null);
    setFormSubmitted(false);
    setDownPaymentPercent(20);
    setInterestRate(vehicle?.type === 'Car' ? 9.1 : 10.5);
    setTenureMonths(vehicle?.type === 'Car' ? 60 : 36);
  }, [vehicle?.id, vehicle?.type]);

  const emi = useMemo(() => {
    if (!vehicle) return null;
    const downPayment = Math.round((vehicle.price * downPaymentPercent) / 100);
    return {
      downPayment,
      ...calculateEMI(vehicle.price, downPayment, interestRate, tenureMonths),
    };
  }, [vehicle, downPaymentPercent, interestRate, tenureMonths]);

  if (!vehicle) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-3xl font-semibold text-[#0B192C]">Vehicle not found</h1>
        <p className="mt-3 text-sm text-slate-600">
          This listing may have been removed or the link may be incorrect.
        </p>
        <Link
          to="/vehicles"
          className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 bg-[#0B192C] px-6 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to vehicles
        </Link>
      </div>
    );
  }

  const similar = getSimilarVehicles(vehicle, 3);
  const currentSlide = vehicle.gallery[activeSlide] ?? vehicle.gallery[0];
  const saved = isWishlisted(vehicle.id);
  const compared = isCompared(vehicle.id);
  const inCart = isInCart(vehicle.id);

  const openModal = (mode: Exclude<ModalMode, null>) => {
    setFormSubmitted(false);
    setModalMode(mode);
  };

  const handleDemoSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % vehicle.gallery.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + vehicle.gallery.length) % vehicle.gallery.length);
  };

  const specRows = [
    { label: 'Engine / Motor', value: vehicle.specs.engineOrMotor },
    { label: 'Power', value: vehicle.specs.power },
    { label: 'Torque', value: vehicle.specs.torque },
    { label: 'Mileage / Range', value: vehicle.specs.mileageOrRange },
    { label: 'Tank / Battery', value: vehicle.specs.fuelCapacityOrBattery },
    { label: 'Seating', value: vehicle.specs.seating },
    { label: 'Boot / Kerb Weight', value: vehicle.specs.weightOrBoot },
    { label: 'Finish Color', value: vehicle.specs.color },
    { label: 'Registration', value: vehicle.specs.registrationCity },
    { label: 'Ownership', value: vehicle.specs.owners },
    { label: 'Warranty', value: vehicle.specs.warranty },
  ];

  return (
    <div className="animate-fade-up bg-[#E9DDF5]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#CBB8E0] bg-[#DDD0EE]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 text-xs text-slate-500 sm:px-6 lg:px-8">
          <Link to="/" className="hover:text-[#0B192C]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/vehicles" className="hover:text-[#0B192C]">
            Vehicles
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={`/vehicles?type=${vehicle.type}`} className="hover:text-[#0B192C]">
            {vehicle.type}s
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#0B192C]">{vehicle.name}</span>
        </div>
      </div>

      {/* Primary Split: Gallery + Purchase Module */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-slate-200 bg-[#EEF0F4]">
              <VehicleImage
                src={currentSlide.src}
                alt={currentSlide.alt}
                className="h-full w-full"
                filterClassName={vehicle.imageFilterClass}
                objectPosition={currentSlide.objectPosition}
                scale={currentSlide.scale}
                loading="eager"
              />

              {vehicle.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous image view"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/90 text-[#0B192C] shadow-sm transition-colors hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next image view"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/90 text-[#0B192C] shadow-sm transition-colors hover:bg-white"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
              <span>View: {currentSlide.label}</span>
              <span className="tabular-nums">
                {activeSlide + 1} / {vehicle.gallery.length}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-4 gap-3">
              {vehicle.gallery.map((slide, idx) => (
                <button
                  key={slide.label}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show ${slide.label}`}
                  aria-pressed={idx === activeSlide}
                  className={`group overflow-hidden border transition-colors ${
                    idx === activeSlide
                      ? 'border-[#0B192C] ring-1 ring-[#0B192C]'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="aspect-[4/3] w-full">
                    <VehicleImage
                      src={slide.src}
                      alt={slide.alt}
                      className="h-full w-full"
                      filterClassName={vehicle.imageFilterClass}
                      objectPosition={slide.objectPosition}
                      scale={slide.scale}
                    />
                  </div>
                  <span className="block bg-white px-2 py-1.5 text-center text-[11px] font-medium text-slate-700 truncate">
                    {slide.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Contiguous Purchase / Action Module */}
          <div className="lg:col-span-5">
            <div className="text-xs font-medium text-slate-500">
              <span>{vehicle.brand}</span>
              <span aria-hidden="true"> · </span>
              <span>{vehicle.type}</span>
              <span aria-hidden="true"> · </span>
              <span>{vehicle.location}</span>
            </div>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl">
              {vehicle.name}
            </h1>

            <p className="mt-4 text-3xl font-semibold tracking-tight text-[#0B192C] tabular-nums">
              {formatINR(vehicle.price)}
            </p>
            {emi && (
              <p className="mt-1 text-sm text-slate-600 tabular-nums">
                Est. EMI from <span className="font-semibold text-[#967238]">{formatINR(emi.monthlyEmi)}/mo</span>{' '}
                with {downPaymentPercent}% down
              </p>
            )}

            {/* Key Facts Row */}
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-slate-200 py-5 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Condition</dt>
                <dd className="mt-0.5 font-semibold text-[#0B192C]">
                  {vehicle.condition} · <span className="tabular-nums">{vehicle.year}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Kilometres driven</dt>
                <dd className="mt-0.5 font-semibold text-[#0B192C] tabular-nums">
                  {formatKm(vehicle.kilometres)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Fuel type</dt>
                <dd className="mt-0.5 font-semibold text-[#0B192C]">{vehicle.fuel}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Transmission</dt>
                <dd className="mt-0.5 font-semibold text-[#0B192C]">{vehicle.transmission}</dd>
              </div>
            </dl>

            <p className="mt-6 text-sm leading-relaxed text-slate-600">{vehicle.description}</p>

            {/* Primary CTAs */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => openModal('enquire')}
                className="inline-flex min-h-[46px] items-center justify-center bg-[#0B192C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132844]"
              >
                Enquire
              </button>
              <button
                type="button"
                onClick={() => openModal('test-drive')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#0B192C] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B192C] transition-colors hover:bg-[#0B192C] hover:text-white"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book Test Drive
              </button>
            </div>

            {/* Secondary Utility Actions */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => toggleCart(vehicle.id)}
                aria-pressed={inCart}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 border px-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  inCart
                    ? 'border-[#0B192C] bg-[#0B192C] text-white'
                    : 'border-slate-200 text-slate-700 hover:border-[#0B192C]'
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                {inCart ? 'In Cart' : 'Add to Cart'}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(vehicle.id)}
                aria-pressed={saved}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 border px-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  saved
                    ? 'border-[#967238] bg-[#F4ECE0] text-[#0B192C]'
                    : 'border-slate-200 text-slate-700 hover:border-[#967238]'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${saved ? 'fill-[#967238] text-[#967238]' : ''}`} aria-hidden="true" />
                {saved ? 'Saved' : 'Wishlist'}
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(vehicle.id)}
                aria-pressed={compared}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 border px-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  compared
                    ? 'border-[#B89352] bg-[#F4ECE0] text-[#0B192C]'
                    : 'border-slate-200 text-slate-700 hover:border-[#B89352]'
                }`}
              >
                <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                {compared ? 'Comparing' : 'Compare'}
              </button>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              No online payment is taken. All enquiry and test-drive forms operate in demo mode.
            </p>

            {/* Key Highlights */}
            <div className="mt-8 border-t border-slate-200 pt-6">
              <h2 className="font-[var(--font-sans)] text-sm font-semibold text-[#0B192C]">
                Key highlights
              </h2>
              <ul className="mt-3 space-y-2.5">
                {vehicle.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#967238]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications & EMI Calculator */}
      <section className="border-y border-[#CBB8E0] bg-[#DDD0EE]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Specifications */}
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-semibold tracking-tight text-[#0B192C]">
                Specifications
              </h2>
              <div className="mt-5 border border-slate-200 bg-white">
                <dl className="divide-y divide-slate-100">
                  {specRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-2 gap-4 px-5 py-3.5 text-sm"
                    >
                      <dt className="text-slate-500">{row.label}</dt>
                      <dd className="text-right font-medium text-[#0B192C] tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Interactive EMI Calculator */}
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-semibold tracking-tight text-[#0B192C]">
                EMI calculator
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Estimate monthly instalments in ₹ for the {vehicle.name}.
              </p>

              {emi && (
                <div className="mt-5 border border-slate-200 bg-white p-6">
                  <div className="border-b border-slate-100 pb-5">
                    <span className="text-xs font-medium text-slate-500">
                      Estimated monthly EMI
                    </span>
                    <p className="mt-1 text-4xl font-semibold tracking-tight text-[#0B192C] tabular-nums">
                      {formatINR(emi.monthlyEmi)}
                      <span className="text-base font-normal text-slate-500"> / month</span>
                    </p>
                  </div>

                  <div className="mt-6 space-y-5">
                    {/* Down Payment */}
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="emi-downpayment" className="font-medium text-slate-700">
                          Down payment ({downPaymentPercent}%)
                        </label>
                        <span className="font-semibold text-[#0B192C] tabular-nums">
                          {formatINR(emi.downPayment)}
                        </span>
                      </div>
                      <input
                        id="emi-downpayment"
                        type="range"
                        min={10}
                        max={70}
                        step={5}
                        value={downPaymentPercent}
                        onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                        className="mt-2 h-1.5 w-full cursor-pointer appearance-none bg-slate-200 accent-[#0B192C]"
                      />
                    </div>

                    {/* Interest Rate */}
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="emi-rate" className="font-medium text-slate-700">
                          Interest rate (annual)
                        </label>
                        <span className="font-semibold text-[#0B192C] tabular-nums">
                          {interestRate.toFixed(1)}%
                        </span>
                      </div>
                      <input
                        id="emi-rate"
                        type="range"
                        min={6.5}
                        max={16}
                        step={0.1}
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="mt-2 h-1.5 w-full cursor-pointer appearance-none bg-slate-200 accent-[#0B192C]"
                      />
                    </div>

                    {/* Tenure */}
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label htmlFor="emi-tenure" className="font-medium text-slate-700">
                          Loan tenure
                        </label>
                        <span className="font-semibold text-[#0B192C] tabular-nums">
                          {tenureMonths} months ({(tenureMonths / 12).toFixed(1)} yrs)
                        </span>
                      </div>
                      <div className="mt-2 grid grid-cols-5 gap-1.5">
                        {[12, 24, 36, 48, 60].map((months) => (
                          <button
                            key={months}
                            type="button"
                            onClick={() => setTenureMonths(months)}
                            className={`min-h-[38px] border text-xs font-medium transition-colors tabular-nums ${
                              tenureMonths === months
                                ? 'border-[#0B192C] bg-[#0B192C] text-white'
                                : 'border-slate-200 text-slate-700 hover:border-slate-400'
                            }`}
                          >
                            {months}m
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Summary Breakdown */}
                  <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-100 pt-5 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Loan principal</dt>
                      <dd className="mt-0.5 font-semibold text-[#0B192C] tabular-nums">
                        {formatINR(emi.principal)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Total interest</dt>
                      <dd className="mt-0.5 font-semibold text-[#0B192C] tabular-nums">
                        {formatINR(emi.totalInterest)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Total payable</dt>
                      <dd className="mt-0.5 font-semibold text-[#0B192C] tabular-nums">
                        {formatINR(emi.totalPayable)}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-xs text-slate-500">
                    Illustrative estimate only. Road tax, insurance, and lender fees are excluded.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Similar Vehicles */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-[#0B192C] sm:text-3xl">
            Similar vehicles
          </h2>
          <Link
            to={`/vehicles?type=${vehicle.type}`}
            className="text-sm font-semibold text-[#0B192C] hover:text-[#967238] whitespace-nowrap"
          >
            View all {vehicle.type.toLowerCase()}s
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {similar.map((item) => (
            <VehicleCard key={item.id} vehicle={item} />
          ))}
        </div>
      </section>

      {/* Enquiry / Test Drive Demo Modal */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071120]/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vehicle-modal-title"
          onClick={() => setModalMode(null)}
        >
          <div
            className="w-full max-w-lg border border-slate-200 bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2
                  id="vehicle-modal-title"
                  className="text-2xl font-semibold text-[#0B192C]"
                >
                  {modalMode === 'enquire' ? 'Vehicle enquiry' : 'Book a test drive'}
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  {vehicle.name} · <span className="tabular-nums">{formatINR(vehicle.price)}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                aria-label="Close modal"
                className="p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0B192C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 border border-[#B89352]/40 bg-[#F4ECE0]/60 px-3.5 py-2.5 text-xs leading-relaxed text-[#0B192C]">
              <strong>Demo form:</strong> This static website has no backend. Submitting this form
              only previews a confirmation locally — nothing is sent or booked.
            </div>

            {formSubmitted ? (
              <div className="py-8 text-center">
                <h3 className="text-xl font-semibold text-[#0B192C]">Demo preview complete</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600">
                  Your {modalMode === 'enquire' ? 'enquiry' : 'test-drive request'} for the{' '}
                  <strong>{vehicle.name}</strong> was <strong>not</strong> sent anywhere because
                  SellHere is running in static demo mode.
                </p>
                <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      if (!inCart) toggleCart(vehicle.id);
                      setModalMode(null);
                    }}
                    className="inline-flex min-h-[42px] items-center justify-center bg-[#0B192C] px-5 text-sm font-semibold text-white"
                  >
                    {inCart ? 'Close preview' : 'Save to enquiry cart'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-semibold text-slate-700">
                    Full name
                  </label>
                  <input
                    id="modal-name"
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 min-h-[42px] w-full border border-slate-300 px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="modal-email"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Email address
                    </label>
                    <input
                      id="modal-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 min-h-[42px] w-full border border-slate-300 px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-phone"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Phone number
                    </label>
                    <input
                      id="modal-phone"
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98000 00000"
                      className="mt-1.5 min-h-[42px] w-full border border-slate-300 px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>
                </div>

                {modalMode === 'test-drive' && (
                  <div>
                    <label
                      htmlFor="modal-date"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Preferred date
                    </label>
                    <input
                      id="modal-date"
                      required
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-1.5 min-h-[42px] w-full border border-slate-300 px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="modal-notes" className="block text-xs font-semibold text-slate-700">
                    Questions or notes (optional)
                  </label>
                  <textarea
                    id="modal-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ask about availability, inspection report, or financing..."
                    className="mt-1.5 w-full border border-slate-300 px-3 py-2 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalMode(null)}
                    className="min-h-[42px] px-4 text-sm font-medium text-slate-600 hover:text-[#0B192C]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] items-center justify-center bg-[#0B192C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#132844]"
                  >
                    Preview demo submission
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
