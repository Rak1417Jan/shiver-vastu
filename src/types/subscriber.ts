export type BookingStatus = "PENDING" | "CONFIRMED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export interface Service {
  id: string;
  name: string;
  type: "video" | "voice" | "chat" | "in_person" | "report";
  durationMinutes: number;
  price: number;
  description?: string;
}

export interface Astrologer {
  id: string;
  slug: string;
  name: string;
  photo?: string;
  coverImage?: string;
  category: string;
  location: string;
  rating: number;
  reviewCount: number;
  totalBookings: number;
  experience: number;
  specializations: string[];
  languages: string[];
  bio: string;
  isOnline: boolean;
  isAvailableNow: boolean;
  priceFrom: number;
  services: Service[];
  kycVerified?: boolean;
}

export interface Booking {
  id: string;
  astrologerId: string;
  astrologerName: string;
  astrologerPhoto?: string;
  serviceName: string;
  serviceType: string;
  scheduledAt: string;
  amount: number;
  status: BookingStatus;
  customerName: string;
  customerNotes?: string;
  birthDetails?: { dob: string; birthTime: string; birthPlace: string };
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  birthDetails?: { dob: string; birthTime: string; birthPlace: string };
  languagePreference?: string;
}

export interface Transaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  description: string;
  date: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  link?: string;
}

export interface PanchangDay {
  date: string;
  tithi: string;
  nakshatra: string;
  yoga: string;
  karana: string;
  paksha: string;
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  rahuKaal: { start: string; end: string };
  muhurats: { name: string; start: string; end: string; type: string }[];
  festivals: { name: string; description: string; date: string }[];
}

export interface KundaliPlanet {
  name: string;
  sign: string;
  degree: string;
  nakshatra: string;
  house: number;
}

export interface KundaliChart {
  planets: KundaliPlanet[];
  rulingPlanet?: string;
  reportSnippet?: string;
}

export interface ReportItem {
  id: string;
  title: string;
  type: string;
  date: string;
}

export interface Address {
  id: string;
  label: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

/** Expert (subscriber) types */
export interface SubscriberBooking {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone?: string;
  customerEmail?: string;
  serviceName: string;
  serviceType: string;
  scheduledAt: string;
  amount: number;
  netEarning: number;
  status: BookingStatus;
  birthDetails?: { dob: string; birthTime: string; birthPlace: string };
  customerNotes?: string;
}

export interface Client {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  lastVisit: string;
  totalBookings: number;
  segment?: "VIP" | "New" | "Regular";
}

export interface EarningEntry {
  id: string;
  date: string;
  amount: number;
  bookingId: string;
  description: string;
}

export interface AvailabilityDay {
  day: "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
  enabled: boolean;
  start: string;
  end: string;
}

export interface BlockedDate {
  id: string;
  start: string;
  end: string;
  reason: string;
}

export interface SubscriberService {
  id: string;
  name: string;
  type: "video" | "voice" | "chat" | "in_person" | "report";
  durationMinutes: number;
  price: number;
  active: boolean;
}
