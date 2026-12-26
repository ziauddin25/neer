export type AreaId = "mirpur-12" | "pallabi" | "uttara-sector-18";

export interface Area {
  id: AreaId;
  name: string;
  city: string;
}

export type Furnishing = "unfurnished" | "semi-furnished" | "fully-furnished";

export type PropertyType = "apartment" | "family_house" | "single_room" | "office" | "sublet";

/** Moderation lifecycle — kept separate from availability (spec §12). */
export type ModerationStatus =
  | "DRAFT"
  | "PENDING_REVIEW"
  | "NEEDS_CHANGES"
  | "REJECTED"
  | "PUBLISHED"
  | "ARCHIVED";

/** Rental availability — separate from moderation (spec §12). */
export type AvailabilityStatus = "AVAILABLE" | "PENDING_CONFIRMATION" | "UNAVAILABLE" | "RENTED";

export type VerificationStatus = "pending" | "verified" | "rejected";

export interface PropertyImage {
  id: string;
  url: string;
  alt: string;
}

/**
 * A rental property published by an owner.
 * Contact details are never exposed publicly — inquiries go through the platform.
 */
export interface PropertyListing {
  id: string;
  /** Authenticated owner user id. Absent on seed/demo listings. */
  ownerId?: string;
  title: string;
  description: string;
  areaId: AreaId;
  /** Area name denormalized for display; derived from `areaId` in services. */
  areaName: string;
  /** Detailed block/sector/road info shown after basic area. */
  locationDetail: string;
  priceMonthly: number; // BDT
  bedrooms: number;
  bathrooms: number;
  areaSqft: number;
  floor?: number;
  totalFloors?: number;
  furnishing: Furnishing;
  propertyType?: PropertyType;
  rentalCategory?: "family" | "bachelor" | "sublet" | "office";
  amenities?: string[];
  serviceChargeMonthly?: number; // BDT
  deposit?: number; // BDT
  moderationStatus?: ModerationStatus;
  availabilityStatus?: AvailabilityStatus;
  /** ISO datetime when availability was last confirmed by the owner. */
  lastConfirmedAt?: string;
  utilitiesIncluded: string[];
  availableFrom: string; // ISO date
  postedByName: string; // display name only — never phone/email
  verificationStatus: VerificationStatus;
  /**
   * True when this record comes from seed/mock data.
   * Demo data must never be presented as a real listing — the UI must badge it.
   */
  isDemo: boolean;
  images: PropertyImage[];
  createdAt: string; // ISO datetime
}

export type RequirementUrgency = "immediate" | "within_1_month" | "within_3_months" | "flexible";

/**
 * A home requirement posted by someone searching for a rental.
 */
export interface HomeRequirement {
  id: string;
  /** Authenticated poster user id. Absent on seed/demo requirements. */
  ownerId?: string;
  /** Budget range in BDT per month. */
  budgetMin: number;
  budgetMax: number;
  bedrooms: number;
  preferredAreaIds: AreaId[];
  moveInDate?: string; // ISO date
  urgency: RequirementUrgency;
  description: string;
  postedByName: string;
  verificationStatus: VerificationStatus;
  isDemo: boolean;
  createdAt: string;
}
