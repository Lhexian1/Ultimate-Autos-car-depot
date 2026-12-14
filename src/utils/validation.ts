import type { VehicleCondition, VehicleBodyType, VehicleTransmission, VehicleFuelType, VehicleStatus } from '../types/dealership';

export interface VehicleRequestFormValues {
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  preferredMake: string;
  preferredModel: string;
  condition: string;
  preferredYear: string;
  budgetRange: string;
  message: string;
  consent: boolean;
}

export interface ContactFormValues {
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  message: string;
  consent: boolean;
}

export interface VehicleFormValues {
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
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_REGEX = /^[+0-9\s()-]{7,30}$/;
const LISTING_REF_REGEX = /^[a-zA-Z0-9_-]+$/;

export function validateVehicleRequestForm(values: VehicleRequestFormValues): ValidationErrors<VehicleRequestFormValues> {
  const errors: ValidationErrors<VehicleRequestFormValues> = {};
  const name = values.fullName.trim();
  const phone = values.phone.trim();
  const whatsapp = values.whatsapp.trim();
  const email = values.email.trim();

  if (name.length < 2 || name.length > 100) {
    errors.fullName = 'Please enter your full name (2 to 100 characters).';
  }
  if (!PHONE_DIGITS_REGEX.test(phone)) {
    errors.phone = 'Please enter a valid phone number (at least 7 digits).';
  }
  if (whatsapp && !PHONE_DIGITS_REGEX.test(whatsapp)) {
    errors.whatsapp = 'Please enter a valid WhatsApp number.';
  }
  if (email && (!EMAIL_REGEX.test(email) || email.length > 120)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.preferredMake.trim().length < 2) {
    errors.preferredMake = 'Please specify the preferred vehicle make.';
  }
  if (values.preferredModel.trim().length < 1) {
    errors.preferredModel = 'Please specify the preferred model.';
  }
  if (!values.condition) {
    errors.condition = 'Please select Foreign Used or Locally Used.';
  }
  if (!values.budgetRange.trim()) {
    errors.budgetRange = 'Please specify your target budget range.';
  }
  if (values.message.trim().length > 2000) {
    errors.message = 'Additional requirements must be 2,000 characters or fewer.';
  }
  if (!values.consent) {
    errors.consent = 'Please confirm that Ultimate Autos NG may contact you regarding this request.';
  }

  return errors;
}

export function validateContactForm(values: ContactFormValues): ValidationErrors<ContactFormValues> {
  const errors: ValidationErrors<ContactFormValues> = {};
  const name = values.fullName.trim();
  const phone = values.phone.trim();
  const email = values.email.trim();

  if (name.length < 2 || name.length > 100) {
    errors.fullName = 'Please enter your full name (2 to 100 characters).';
  }
  if (!PHONE_DIGITS_REGEX.test(phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (email && (!EMAIL_REGEX.test(email) || email.length > 120)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.message.trim().length < 5 || values.message.trim().length > 2000) {
    errors.message = 'Please enter a brief message (5 to 2,000 characters).';
  }
  if (!values.consent) {
    errors.consent = 'Please consent to receive a response from Ultimate Autos NG.';
  }

  return errors;
}

export function validateVehicleForm(values: VehicleFormValues): ValidationErrors<VehicleFormValues> {
  const errors: ValidationErrors<VehicleFormValues> = {};
  const ref = values.listingRef.trim();

  if (!ref || ref.length > 40 || !LISTING_REF_REGEX.test(ref)) {
    errors.listingRef = 'Listing reference must be 1–40 characters (letters, numbers, hyphens, underscores).';
  }
  if (values.make.trim().length < 1 || values.make.trim().length > 60) {
    errors.make = 'Make is required (max 60 characters).';
  }
  if (values.model.trim().length < 1 || values.model.trim().length > 80) {
    errors.model = 'Model is required (max 80 characters).';
  }
  if (!Number.isInteger(values.year) || values.year < 1980 || values.year > 2030) {
    errors.year = 'Enter a valid vehicle year (1980–2030).';
  }
  if (Number.isNaN(values.priceNgn) || values.priceNgn < 0) {
    errors.priceNgn = 'Enter a valid Naira price.';
  }
  if (Number.isNaN(values.mileageKm) || values.mileageKm < 0) {
    errors.mileageKm = 'Enter a valid mileage in km.';
  }
  if (values.description.trim().length > 2000) {
    errors.description = 'Description must be 2,000 characters or fewer.';
  }
  if (values.images.length === 0) {
    errors.images = 'Add at least one vehicle image URL or upload.';
  }

  return errors;
}
