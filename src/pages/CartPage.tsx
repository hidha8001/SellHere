import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { formatINR, formatKm, getVehicleById, Vehicle } from '../data/vehicles';
import { useStore } from '../context/StoreContext';
import VehicleImage from '../components/VehicleImage';

export default function CartPage() {
  const { enquiryCart, removeFromCart, clearCart, wishlist } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const items = enquiryCart
    .map((id) => getVehicleById(id))
    .filter((v): v is Vehicle => Boolean(v));

  const combinedValue = items.reduce((sum, item) => sum + item.price, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="animate-fade-up min-h-[calc(100vh-4rem)] bg-[#E9DDF5]">
      <div className="border-b border-[#CBB8E0] bg-[#DDD0EE]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-10 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#967238]">Shortlist &amp; demo enquiry</p>
            <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl">
              Enquiry cart
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Group vehicles you want to ask about in one list. No online payments are processed.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/wishlist"
              className="inline-flex min-h-[40px] items-center justify-center border border-[#0B192C] px-4 text-xs font-semibold text-[#0B192C] transition-colors hover:bg-[#0B192C] hover:text-white whitespace-nowrap tabular-nums"
            >
              View wishlist ({wishlist.length})
            </Link>
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-semibold text-slate-600 transition-colors hover:text-[#0B192C]"
              >
                Clear cart
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="border border-slate-200 bg-white px-6 py-16 text-center">
            <ShoppingBag className="mx-auto h-9 w-9 text-slate-300 stroke-[1.5]" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-semibold text-[#0B192C]">
              Your enquiry cart is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              Add vehicles from the catalog or detail pages to build a single enquiry shortlist.
              Selections remain saved locally in your browser.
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
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Shortlisted Vehicle Items */}
            <div className="space-y-4 lg:col-span-7">
              {items.map((vehicle) => (
                <article
                  key={vehicle.id}
                  className="flex flex-col gap-4 border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <Link
                    to={`/vehicles/${vehicle.id}`}
                    className="block aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#EEF0F4] sm:w-44"
                  >
                    <VehicleImage
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="h-full w-full"
                      filterClassName={vehicle.imageFilterClass}
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          {vehicle.brand} · {vehicle.type} · {vehicle.condition}
                        </p>
                        <h2 className="mt-1 font-[var(--font-sans)] text-lg font-semibold text-[#0B192C]">
                          <Link to={`/vehicles/${vehicle.id}`} className="hover:text-[#967238]">
                            {vehicle.name}
                          </Link>
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(vehicle.id)}
                        aria-label={`Remove ${vehicle.name} from enquiry cart`}
                        className="p-1.5 text-slate-400 transition-colors hover:text-[#0B192C]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-500">
                      {vehicle.year} · {vehicle.fuel} · {vehicle.transmission} ·{' '}
                      <span className="tabular-nums">{formatKm(vehicle.kilometres)}</span>
                    </p>

                    <div className="mt-2 flex items-center justify-between gap-3">
                      <span className="text-lg font-semibold text-[#0B192C] tabular-nums">
                        {formatINR(vehicle.price)}
                      </span>
                      <Link
                        to={`/vehicles/${vehicle.id}`}
                        className="text-xs font-semibold text-[#967238] hover:text-[#0B192C]"
                      >
                        View details
                      </Link>
                    </div>
                  </div>
                </article>
              ))}

              <div className="flex items-center justify-between border border-slate-200 bg-white px-5 py-4">
                <span className="text-sm font-medium text-slate-600">
                  Combined reference value ({items.length}{' '}
                  {items.length === 1 ? 'vehicle' : 'vehicles'})
                </span>
                <span className="text-xl font-semibold text-[#0B192C] tabular-nums">
                  {formatINR(combinedValue)}
                </span>
              </div>
            </div>

            {/* Grouped Enquiry Demo Form */}
            <aside className="border border-slate-200 bg-white p-6 lg:col-span-5 lg:sticky lg:top-24">
              <h2 className="text-2xl font-semibold text-[#0B192C]">Prepare enquiry</h2>
              <p className="mt-1.5 text-xs text-slate-600">
                Includes all {items.length} shortlisted{' '}
                {items.length === 1 ? 'vehicle' : 'vehicles'} listed on the left.
              </p>

              <div className="mt-4 border border-[#B89352]/40 bg-[#F4ECE0]/60 px-3.5 py-2.5 text-xs leading-relaxed text-[#0B192C]">
                <strong>Demo notice:</strong> This site is fully static with no backend or payment
                system. Submitting this form previews a confirmation only — nothing is sent.
              </div>

              {submitted ? (
                <div className="mt-6 border-t border-slate-100 pt-6">
                  <h3 className="text-lg font-semibold text-[#0B192C]">Demo summary ready</h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Your enquiry draft for <strong>{items.length}</strong>{' '}
                    {items.length === 1 ? 'vehicle' : 'vehicles'} was <strong>not</strong> sent to
                    any server. Your shortlist remains saved in your browser.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 inline-flex min-h-[40px] items-center justify-center border border-[#0B192C] px-4 text-xs font-semibold text-[#0B192C] hover:bg-[#0B192C] hover:text-white"
                  >
                    Edit demo form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="cart-name" className="block text-xs font-semibold text-slate-700">
                      Full name
                    </label>
                    <input
                      id="cart-name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 min-h-[42px] w-full border border-slate-300 px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cart-email" className="block text-xs font-semibold text-slate-700">
                      Email address
                    </label>
                    <input
                      id="cart-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 min-h-[42px] w-full border border-slate-300 px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cart-phone" className="block text-xs font-semibold text-slate-700">
                        Phone
                      </label>
                      <input
                        id="cart-phone"
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98000 00000"
                        className="mt-1.5 min-h-[42px] w-full border border-slate-300 px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="cart-city" className="block text-xs font-semibold text-slate-700">
                        City
                      </label>
                      <input
                        id="cart-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Bengaluru"
                        className="mt-1.5 min-h-[42px] w-full border border-slate-300 px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cart-message" className="block text-xs font-semibold text-slate-700">
                      Preferred timing or questions
                    </label>
                    <textarea
                      id="cart-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Mention preferred test-drive days or financing questions..."
                      className="mt-1.5 w-full border border-slate-300 px-3 py-2 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex min-h-[46px] w-full items-center justify-center bg-[#0B192C] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#132844]"
                  >
                    Preview demo enquiry
                  </button>
                </form>
              )}
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
