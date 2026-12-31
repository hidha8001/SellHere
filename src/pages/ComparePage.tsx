import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import {
  calculateEMI,
  formatINR,
  formatKm,
  getVehicleById,
  Vehicle,
  VEHICLES,
} from '../data/vehicles';
import { useStore } from '../context/StoreContext';
import VehicleImage from '../components/VehicleImage';

interface CompareRow {
  label: string;
  render: (v: Vehicle) => string;
}

const COMPARE_ROWS: CompareRow[] = [
  { label: 'Price (₹)', render: (v) => formatINR(v.price) },
  {
    label: 'Est. EMI (20% down, 48m)',
    render: (v) => {
      const rate = v.type === 'Car' ? 9.1 : 10.5;
      const result = calculateEMI(v.price, Math.round(v.price * 0.2), rate, 48);
      return `${formatINR(result.monthlyEmi)}/mo`;
    },
  },
  { label: 'Category', render: (v) => v.type },
  { label: 'Condition', render: (v) => v.condition },
  { label: 'Model Year', render: (v) => String(v.year) },
  { label: 'Kilometres Driven', render: (v) => formatKm(v.kilometres) },
  { label: 'Fuel Type', render: (v) => v.fuel },
  { label: 'Transmission', render: (v) => v.transmission },
  { label: 'Engine / Motor', render: (v) => v.specs.engineOrMotor },
  { label: 'Power', render: (v) => v.specs.power },
  { label: 'Torque', render: (v) => v.specs.torque },
  { label: 'Mileage / Range', render: (v) => v.specs.mileageOrRange },
  { label: 'Tank / Battery', render: (v) => v.specs.fuelCapacityOrBattery },
  { label: 'Seating', render: (v) => v.specs.seating },
  { label: 'Boot / Kerb Weight', render: (v) => v.specs.weightOrBoot },
  { label: 'Ownership', render: (v) => v.specs.owners },
  { label: 'Location', render: (v) => v.location },
  { label: 'Warranty', render: (v) => v.specs.warranty },
];

export default function ComparePage() {
  const { compareList, maxCompare, toggleCompare, removeFromCompare, clearCompare, isInCart, toggleCart } =
    useStore();
  const [differencesOnly, setDifferencesOnly] = useState(false);

  const selectedVehicles = compareList
    .map((id) => getVehicleById(id))
    .filter((v): v is Vehicle => Boolean(v));

  const availableToAdd = VEHICLES.filter((v) => !compareList.includes(v.id));
  const emptySlots = Math.max(0, maxCompare - selectedVehicles.length);

  const visibleRows = COMPARE_ROWS.filter((row) => {
    if (!differencesOnly || selectedVehicles.length < 2) return true;
    const values = selectedVehicles.map((v) => row.render(v));
    return new Set(values).size > 1;
  });

  return (
    <div className="animate-fade-up min-h-[calc(100vh-4rem)] bg-[#E9DDF5]">
      <div className="border-b border-[#CBB8E0] bg-[#DDD0EE]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-10 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#967238]">Side by side</p>
            <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl">
              Compare vehicles
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Select up to {maxCompare} cars, motorcycles, or scooters to compare pricing and
              specifications directly.
            </p>
          </div>

          {selectedVehicles.length > 0 && (
            <div className="flex flex-wrap items-center gap-4">
              {selectedVehicles.length >= 2 && (
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={differencesOnly}
                    onChange={(e) => setDifferencesOnly(e.target.checked)}
                    className="h-4 w-4 accent-[#0B192C]"
                  />
                  Show differences only
                </label>
              )}
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs font-semibold text-slate-600 transition-colors hover:text-[#0B192C]"
              >
                Clear comparison
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="overflow-x-auto border border-slate-200 bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 align-top">
                <th className="w-52 bg-[#F7F8FA] p-5 text-xs font-semibold text-slate-600">
                  Specification
                  <span className="mt-1 block font-normal text-slate-500 tabular-nums">
                    {selectedVehicles.length} / {maxCompare} selected
                  </span>
                </th>

                {selectedVehicles.map((vehicle) => {
                  const inCart = isInCart(vehicle.id);
                  return (
                    <th key={vehicle.id} className="w-1/4 border-l border-slate-200 p-5 font-normal">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-medium text-slate-500">{vehicle.brand}</span>
                        <button
                          type="button"
                          onClick={() => removeFromCompare(vehicle.id)}
                          aria-label={`Remove ${vehicle.name} from comparison`}
                          className="p-1 text-slate-400 transition-colors hover:text-[#0B192C]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <Link
                        to={`/vehicles/${vehicle.id}`}
                        className="mt-2 block aspect-[4/3] w-full overflow-hidden bg-[#EEF0F4]"
                      >
                        <VehicleImage
                          src={vehicle.image}
                          alt={vehicle.name}
                          className="h-full w-full"
                          filterClassName={vehicle.imageFilterClass}
                        />
                      </Link>

                      <Link
                        to={`/vehicles/${vehicle.id}`}
                        className="mt-3 block text-base font-semibold text-[#0B192C] hover:text-[#967238]"
                      >
                        {vehicle.name}
                      </Link>

                      <div className="mt-3 flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => toggleCart(vehicle.id)}
                          className={`inline-flex min-h-[36px] items-center justify-center gap-1.5 border px-3 text-xs font-semibold transition-colors ${
                            inCart
                              ? 'border-[#0B192C] bg-[#0B192C] text-white'
                              : 'border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white'
                          }`}
                        >
                          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                          {inCart ? 'In enquiry cart' : 'Add to enquiry cart'}
                        </button>
                        <Link
                          to={`/vehicles/${vehicle.id}`}
                          className="inline-flex items-center justify-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0B192C]"
                        >
                          View details
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </th>
                  );
                })}

                {Array.from({ length: emptySlots }).map((_, index) => (
                  <th
                    key={`empty-${index}`}
                    className="w-1/4 border-l border-slate-200 bg-[#F7F8FA]/50 p-5 align-middle font-normal"
                  >
                    <div className="flex flex-col items-center justify-center border border-dashed border-slate-300 bg-white p-5 text-center">
                      <Plus className="h-5 w-5 text-slate-400" aria-hidden="true" />
                      <p className="mt-2 text-xs font-medium text-slate-600">Add a vehicle</p>
                      <label htmlFor={`compare-add-${index}`} className="sr-only">
                        Select vehicle to compare
                      </label>
                      <select
                        id={`compare-add-${index}`}
                        defaultValue=""
                        onChange={(e) => {
                          if (e.target.value) {
                            toggleCompare(e.target.value);
                            e.target.value = '';
                          }
                        }}
                        className="mt-3 min-h-[40px] w-full border border-slate-300 bg-white px-2.5 text-xs font-medium text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                      >
                        <option value="">Choose vehicle…</option>
                        {availableToAdd.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.name} ({v.type})
                          </option>
                        ))}
                      </select>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {selectedVehicles.length > 0 && (
              <tbody className="divide-y divide-slate-100 text-sm">
                {visibleRows.map((row) => (
                  <tr key={row.label} className="hover:bg-[#F7F8FA]/60">
                    <th scope="row" className="bg-[#F7F8FA] px-5 py-3.5 text-xs font-semibold text-slate-600">
                      {row.label}
                    </th>
                    {selectedVehicles.map((vehicle) => (
                      <td
                        key={`${vehicle.id}-${row.label}`}
                        className="border-l border-slate-200 px-5 py-3.5 text-[#0B192C] tabular-nums"
                      >
                        {row.render(vehicle)}
                      </td>
                    ))}
                    {Array.from({ length: emptySlots }).map((_, idx) => (
                      <td
                        key={`blank-${row.label}-${idx}`}
                        className="border-l border-slate-200 px-5 py-3.5 text-slate-300"
                      >
                        —
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            )}
          </table>
        </div>

        {selectedVehicles.length === 0 && (
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              Pick a vehicle from the columns above or browse our full inventory to start comparing.
            </p>
            <Link
              to="/vehicles"
              className="mt-4 inline-flex min-h-[42px] items-center justify-center bg-[#0B192C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#132844]"
            >
              Browse vehicles
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
