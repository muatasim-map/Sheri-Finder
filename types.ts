export type SehriStatus = "Open Now" | "Opens Soon" | "Closed";

export interface SehriSpot {
  id: number;
  name: string;
  area: string;
  address: string;
  timing: string;
  status: SehriStatus;
  verified: boolean;
  verifiedBy: string | null;
  preBooking: boolean;
  bringContainer: boolean;
  capacity: string;
  specialNotes: string;
  phone: string;
  lastVerified: string;
  distance: string;
  features: string[];
}

export type SortOption = "Nearest" | "Opens Soon" | "Verified";

export interface FilterState {
  area: string | null;
  verifiedOnly: boolean;
  openNow: boolean;
  preBooking: boolean;
}