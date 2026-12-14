import type { SortOption, Vehicle, VehicleFilters } from '../types/dealership';

export const WHATSAPP_NUMBER = '2348165695833';
export const PHONE_DISPLAY = '0816 569 5833';
export const PHONE_E164 = '+2348165695833';

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatMileage(km: number): string {
  return `${new Intl.NumberFormat('en-NG').format(km)} km`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildVehicleWhatsAppMessage(vehicle: Pick<Vehicle, 'year' | 'make' | 'model' | 'listingRef'>): string {
  const title = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
  return `Hello Ultimate Autos NG, I am interested in the ${title} (Ref: ${vehicle.listingRef}). Please provide more information about its availability and price.`;
}

export function matchesPriceRange(priceNgn: number, priceRange: string): boolean {
  if (!priceRange || priceRange === 'all') return true;
  switch (priceRange) {
    case 'under-15m':
      return priceNgn < 15_000_000;
    case '15m-25m':
      return priceNgn >= 15_000_000 && priceNgn <= 25_000_000;
    case '25m-40m':
      return priceNgn > 25_000_000 && priceNgn <= 40_000_000;
    case 'over-40m':
      return priceNgn > 40_000_000;
    default:
      return true;
  }
}

export function filterVehicles(vehicles: Vehicle[], filters: Partial<VehicleFilters>): Vehicle[] {
  const search = (filters.search || '').trim().toLowerCase();
  const make = (filters.make || '').trim().toLowerCase();
  const model = (filters.model || '').trim().toLowerCase();
  const minYearNum = filters.minYear && filters.minYear !== 'all' ? Number(filters.minYear) : 0;

  return vehicles.filter((v) => {
    if (filters.status && filters.status !== 'all' && v.status !== filters.status) {
      return false;
    }
    if (filters.condition && filters.condition !== 'all' && v.condition !== filters.condition) {
      return false;
    }
    if (filters.bodyType && filters.bodyType !== 'all') {
      if (filters.bodyType === 'Luxury') {
        if (!v.isLuxury && v.bodyType !== 'Luxury') return false;
      } else if (v.bodyType !== filters.bodyType) {
        return false;
      }
    }
    if (filters.luxuryOnly && !v.isLuxury && v.bodyType !== 'Luxury') {
      return false;
    }
    if (make && make !== 'all' && v.make.toLowerCase() !== make) {
      return false;
    }
    if (model && model !== 'all' && !v.model.toLowerCase().includes(model)) {
      return false;
    }
    if (filters.transmission && filters.transmission !== 'all' && v.transmission !== filters.transmission) {
      return false;
    }
    if (filters.fuelType && filters.fuelType !== 'all' && v.fuelType !== filters.fuelType) {
      return false;
    }
    if (minYearNum > 0 && v.year < minYearNum) {
      return false;
    }
    if (filters.priceRange && !matchesPriceRange(v.priceNgn, filters.priceRange)) {
      return false;
    }
    if (search) {
      const haystack = `${v.year} ${v.make} ${v.model} ${v.condition} ${v.bodyType} ${v.listingRef}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    return true;
  });
}

export function sortVehicles(vehicles: Vehicle[], sortBy: SortOption): Vehicle[] {
  const copy = [...vehicles];
  switch (sortBy) {
    case 'price-asc':
      return copy.sort((a, b) => a.priceNgn - b.priceNgn);
    case 'price-desc':
      return copy.sort((a, b) => b.priceNgn - a.priceNgn);
    case 'year-desc':
      return copy.sort((a, b) => b.year - a.year || b.priceNgn - a.priceNgn);
    case 'newest':
    default:
      return copy.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }
}

export interface ComparisonRow {
  label: string;
  key: string;
  values: string[];
  hasDifference: boolean;
}

export function buildComparisonMatrix(vehicles: Vehicle[]): ComparisonRow[] {
  if (vehicles.length === 0) return [];
  const specs: Array<{ label: string; key: string; extract: (v: Vehicle) => string }> = [
    { label: 'Price', key: 'priceNgn', extract: (v) => formatNaira(v.priceNgn) },
    { label: 'Year', key: 'year', extract: (v) => String(v.year) },
    { label: 'Condition', key: 'condition', extract: (v) => v.condition },
    { label: 'Body Type', key: 'bodyType', extract: (v) => v.bodyType },
    { label: 'Mileage', key: 'mileageKm', extract: (v) => formatMileage(v.mileageKm) },
    { label: 'Transmission', key: 'transmission', extract: (v) => v.transmission },
    { label: 'Fuel Type', key: 'fuelType', extract: (v) => v.fuelType },
    { label: 'Engine Capacity', key: 'engineCapacity', extract: (v) => v.engineCapacity },
    { label: 'Exterior Colour', key: 'exteriorColor', extract: (v) => v.exteriorColor },
    { label: 'Interior Colour', key: 'interiorColor', extract: (v) => v.interiorColor },
    { label: 'Availability', key: 'status', extract: (v) => v.status },
  ];

  return specs.map((spec) => {
    const values = vehicles.map(spec.extract);
    const unique = new Set(values);
    return {
      label: spec.label,
      key: spec.key,
      values,
      hasDifference: vehicles.length > 1 && unique.size > 1,
    };
  });
}

export function vehiclesToCsv(vehicles: Vehicle[]): string {
  const headers = [
    'listingRef',
    'make',
    'model',
    'year',
    'condition',
    'bodyType',
    'isLuxury',
    'priceNgn',
    'mileageKm',
    'transmission',
    'fuelType',
    'engineCapacity',
    'exteriorColor',
    'interiorColor',
    'status',
    'featured',
    'isDemo',
    'description',
  ];

  const escapeCell = (val: unknown): string => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = vehicles.map((v) =>
    headers.map((h) => escapeCell(v[h as keyof Vehicle])).join(',')
  );

  return [headers.join(','), ...rows].join('\n');
}

export function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}
