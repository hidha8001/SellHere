import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SHOWROOM_LOCATIONS } from '../data/content';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { wishlist, enquiryCart, compareList, toast, dismissToast } = useStore();
  const location = useLocation();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
      isActive
        ? 'text-[#0B192C] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-[#B89352]'
        : 'text-slate-600 hover:text-[#0B192C]'
    }`;

  const mobileLinkClass = (path: string) =>
    `flex min-h-[44px] items-center justify-between border-b border-slate-100 py-2 text-base font-medium ${
      location.pathname === path ? 'text-[#967238]' : 'text-[#0B192C]'
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-[#E9DDF5] text-[#0B192C]">
      {/* Header follows the strict 3-zone top bar contract */}
      <header className="sticky top-0 z-40 border-b border-[#CBB8E0] bg-[#E9DDF5]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-xl font-semibold tracking-tight text-[#0B192C] whitespace-nowrap shrink-0"
          >
            SellHere
          </Link>

          {/* Zone 2: 5 Single-line Nav Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            <NavLink to="/vehicles" className={navLinkClass}>
              Vehicles
            </NavLink>
            <NavLink to="/compare" className={navLinkClass}>
              Compare{compareList.length > 0 ? ` (${compareList.length})` : ''}
            </NavLink>
            <NavLink to="/wishlist" className={navLinkClass}>
              Wishlist{wishlist.length > 0 ? ` (${wishlist.length})` : ''}
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/cart"
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center bg-[#0B192C] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#132844] whitespace-nowrap shrink-0 tabular-nums"
            >
              Enquiry Cart{enquiryCart.length > 0 ? ` (${enquiryCart.length})` : ''}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center text-[#0B192C] transition-colors hover:bg-slate-100 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#CBB8E0] bg-[#E9DDF5] px-4 pb-5 pt-2 md:hidden"
          >
            <Link to="/" onClick={() => setMobileOpen(false)} className={mobileLinkClass('/')}>
              Home
            </Link>
            <Link
              to="/vehicles"
              onClick={() => setMobileOpen(false)}
              className={mobileLinkClass('/vehicles')}
            >
              Vehicles
            </Link>
            <Link
              to="/compare"
              onClick={() => setMobileOpen(false)}
              className={mobileLinkClass('/compare')}
            >
              <span>Compare</span>
              {compareList.length > 0 && (
                <span className="text-sm text-slate-500 tabular-nums">{compareList.length}/3</span>
              )}
            </Link>
            <Link
              to="/wishlist"
              onClick={() => setMobileOpen(false)}
              className={mobileLinkClass('/wishlist')}
            >
              <span>Wishlist</span>
              {wishlist.length > 0 && (
                <span className="text-sm text-slate-500 tabular-nums">{wishlist.length}</span>
              )}
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className={mobileLinkClass('/about')}
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className={mobileLinkClass('/contact')}
            >
              Contact
            </Link>
            <Link
              to="/faq"
              onClick={() => setMobileOpen(false)}
              className={mobileLinkClass('/faq')}
            >
              FAQ
            </Link>
            <Link
              to="/cart"
              onClick={() => setMobileOpen(false)}
              className="mt-4 flex min-h-[44px] w-full items-center justify-center bg-[#0B192C] px-4 py-2.5 text-sm font-semibold text-white tabular-nums"
            >
              Enquiry Cart{enquiryCart.length > 0 ? ` (${enquiryCart.length})` : ''}
            </Link>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-4 bg-[#0B192C] px-4 py-3 text-sm text-white shadow-xl"
        >
          <span className="leading-snug">{toast.text}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="shrink-0 p-1 text-slate-300 transition-colors hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#2B144A] text-purple-100">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <Link
                to="/"
                style={{ fontFamily: 'var(--font-display)' }}
                className="text-2xl font-semibold tracking-tight text-white"
              >
                SellHere
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
                A curated static marketplace showcasing new and inspected pre-owned cars, motorcycles,
                and scooters across India with transparent pricing in ₹.
              </p>
            </div>

            <div className="md:col-span-2">
              <h2 className="font-[var(--font-sans)] text-sm font-semibold text-white">Browse</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/vehicles" className="transition-colors hover:text-[#CCA868]">
                    All Vehicles
                  </Link>
                </li>
                <li>
                  <Link to="/vehicles?type=Car" className="transition-colors hover:text-[#CCA868]">
                    Cars
                  </Link>
                </li>
                <li>
                  <Link to="/vehicles?type=Bike" className="transition-colors hover:text-[#CCA868]">
                    Bikes
                  </Link>
                </li>
                <li>
                  <Link
                    to="/vehicles?type=Scooter"
                    className="transition-colors hover:text-[#CCA868]"
                  >
                    Scooters
                  </Link>
                </li>
                <li>
                  <Link to="/compare" className="transition-colors hover:text-[#CCA868]">
                    Compare Vehicles
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h2 className="font-[var(--font-sans)] text-sm font-semibold text-white">Company</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/about" className="transition-colors hover:text-[#CCA868]">
                    About SellHere
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-[#CCA868]">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="transition-colors hover:text-[#CCA868]">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/wishlist" className="transition-colors hover:text-[#CCA868]">
                    Wishlist
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="transition-colors hover:text-[#CCA868]">
                    Enquiry Cart
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="font-[var(--font-sans)] text-sm font-semibold text-white">
                Sample Showrooms
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {SHOWROOM_LOCATIONS.map((loc) => (
                  <li key={loc.city}>
                    <span className="font-medium text-white">{loc.city}</span>
                    <span className="block text-xs text-slate-400">{loc.address}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} SellHere. All sample listings and prices are illustrative.</p>
            <p>Demo storefront — no online payments or external form submissions.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
