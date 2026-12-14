export type VehicleCondition = 'Brand New' | 'Foreign Used' | 'Locally Used';
export type VehicleBodyType =
  | 'SUV'
  | 'Sedan'
  | 'Luxury'
  | 'Coupe'
  | 'Convertible'
  | 'Truck'
  | 'Hatchback';
export type VehicleTransmission = 'Automatic' | 'Manual' | 'CVT';
export type VehicleFuelType = 'Petrol' | 'Hybrid' | 'Diesel' | 'Electric';
export type VehicleStatus = 'Available' | 'Sold';

export interface Vehicle {
  id: string;
  listingRef: string;
  make: string;
  model: string;
  year: number;
  condition: VehicleCondition;
  bodyType: VehicleBodyType;
  isLuxury: boolean;
  priceNgn: number;
  mileageKm: number;
  transmission: VehicleTransmission;
  fuelType: VehicleFuelType;
  engineCapacity: string;
  exteriorColor: string;
  interiorColor: string;
  description: string;
  images: string[];
  status: VehicleStatus;
  featured: boolean;
  isDemo: boolean;
  createdAt: string;
  updatedAt: string;
}

export type EnquiryType = 'vehicle_request' | 'contact' | 'vehicle_enquiry';
export type EnquiryStatus = 'New' | 'Contacted' | 'Follow-up' | 'Completed' | 'Closed';

export interface Enquiry {
  id: string;
  type: EnquiryType;
  fullName: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  preferredMake?: string;
  preferredModel?: string;
  condition?: string;
  preferredYear?: string;
  budgetRange?: string;
  vehicleId?: string;
  vehicleTitle?: string;
  message?: string;
  consent: boolean;
  status: EnquiryStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
  storageMode?: 'firestore' | 'local-demo';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ReviewExcerpt {
  id: string;
  quote: string;
  source: string;
}

export interface SiteContent {
  announcementText: string;
  heroHeadline: string;
  heroDescription: string;
  businessDescription: string;
  phone: string;
  whatsapp: string;
  location: string;
  sundayHours: string;
  googleRating: number;
  googleReviewCount: number;
  googleReviewsUrl?: string;
  faqs: FAQItem[];
  reviews: ReviewExcerpt[];
  updatedAt: string;
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'year-desc';

export interface VehicleFilters {
  search: string;
  condition: string;
  bodyType: string;
  make: string;
  model: string;
  priceRange: string;
  minYear: string;
  transmission: string;
  fuelType: string;
  luxuryOnly?: boolean;
  status?: string;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}
