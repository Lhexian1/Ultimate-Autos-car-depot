import { Link } from 'react-router-dom';
import { GitCompareArrows, Trash2 } from 'lucide-react';
import { useDealership } from '../context/DealershipContext';
import { buildComparisonMatrix, buildVehicleWhatsAppMessage } from '../utils/inventory';
import { VehicleImage } from '../components/VehicleImage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SEOHead } from '../components/SEOHead';

export function ComparePage() {
  const { vehicles, compareIds, toggleCompare, clearCompare } = useDealership();

  const compared = vehicles.filter((v) => compareIds.includes(v.id));
  const availableToAdd = vehicles.filter((v) => !compareIds.includes(v.id));
  const matrix = buildComparisonMatrix(compared);

  return (
    <>
      <SEOHead
        title="Compare Vehicles | Ultimate Autos NG"
        description="Compare up to three foreign or locally used vehicles side-by-side on price, year, mileage, transmission, and specs."
      />

      <section className="bg-[#101114] text-white py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-2">
              Side-by-Side Comparison
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Compare Vehicles</h1>
            <p className="mt-2 text-sm text-[#A5A7AD]">
              Select up to 3 vehicles to compare key specifications and pricing side-by-side.
            </p>
          </div>
          {compared.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="px-4 py-2 border border-white/20 text-xs font-medium text-white hover:border-white cursor-pointer self-start sm:self-auto"
            >
              Clear All
            </button>
          )}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12">
        {compared.length < 3 && availableToAdd.length > 0 && (
          <div className="mb-8 bg-white border border-black/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <label htmlFor="add-compare-select" className="text-sm font-medium text-[#101114]">
              Add a vehicle to compare ({compared.length}/3 selected):
            </label>
            <select
              id="add-compare-select"
              value=""
              onChange={(e) => {
                if (e.target.value) toggleCompare(e.target.value);
              }}
              className="h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114] sm:w-80"
            >
              <option value="">Select a vehicle...</option>
              {availableToAdd.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.year} {v.make} {v.model} ({v.condition})
                </option>
              ))}
            </select>
          </div>
        )}

        {compared.length === 0 ? (
          <div className="bg-white border border-black/10 p-14 text-center">
            <GitCompareArrows className="w-10 h-10 text-[#C8A45D] mx-auto mb-4" aria-hidden="true" />
            <h2 className="text-xl font-semibold text-[#101114]">No vehicles selected for comparison</h2>
            <p className="mt-2 text-sm text-[#555860] max-w-md mx-auto">
              Use the dropdown above or click Compare on any listing card to evaluate up to three vehicles side-by-side.
            </p>
            <Link
              to="/vehicles"
              className="mt-6 inline-flex px-6 py-3 bg-[#101114] text-white text-sm font-semibold hover:bg-[#08090B]"
            >
              Browse Vehicles
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-black/10 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-black/10">
                  <th className="p-5 w-48 text-xs uppercase tracking-wider text-[#6B6E75] font-semibold align-top">
                    Specification
                  </th>
                  {compared.map((v) => (
                    <th key={v.id} className="p-5 align-top min-w-[220px]">
                      <div className="aspect-[4/3] bg-[#101114] overflow-hidden mb-3">
                        <VehicleImage
                          src={v.images[0]}
                          alt={`${v.year} ${v.make} ${v.model}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <Link
                        to={`/vehicles/${v.id}`}
                        className="text-base font-semibold text-[#101114] hover:text-[#C8A45D] block"
                      >
                        {v.year} {v.make} {v.model}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleCompare(v.id)}
                        className="mt-2 inline-flex items-center gap-1 text-xs text-[#6B6E75] hover:text-[#101114] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 text-sm">
                {matrix.map((row) => (
                  <tr
                    key={row.key}
                    className={row.hasDifference ? 'bg-[#C8A45D]/[0.07]' : ''}
                  >
                    <th className="p-4 text-xs font-semibold text-[#555860]">
                      <span>{row.label}</span>
                      {row.hasDifference && (
                        <span className="block text-[11px] font-normal text-[#8E6F32]">
                          Differs
                        </span>
                      )}
                    </th>
                    {row.values.map((val, idx) => (
                      <td
                        key={`${row.key}-${idx}`}
                        className="p-4 text-[#101114] font-medium tabular-nums"
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="p-4 text-xs font-semibold text-[#555860]">Enquire</td>
                  {compared.map((v) => (
                    <td key={`cta-${v.id}`} className="p-4">
                      <WhatsAppButton
                        message={buildVehicleWhatsAppMessage(v)}
                        label="WhatsApp"
                        className="w-full text-xs py-2"
                      />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
