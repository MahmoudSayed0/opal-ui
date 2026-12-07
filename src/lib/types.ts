// Shapes mirror the Supabase tables so the mock layer can be swapped for
// real queries without touching the screens.

export type OrderStatus =
  | "awaiting_offers"
  | "sent"
  | "accepted"
  | "on_the_way"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "expired";

export type OfferStatus = "active" | "withdrawn" | "accepted" | "declined";
export type ApplicationStatus = "pending" | "approved" | "rejected";
export type CancellationStatus = "pending" | "approved" | "rejected";

export interface Category {
  id: string;
  name: string;
  nameEn: string;
}

export interface Provider {
  id: string;
  name: string;
  phone: string;
  categoryId: string;
  governorate: string;
  area: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  completedJobs: number;
  offersSent: number;
  offersWon: number;
  isActive: boolean;
  isAvailable: boolean;
  subscriptionExpiresAt: string;
  lastPaymentAt: string | null;
  joinedAt: string;
}

export interface Application {
  id: string;
  name: string;
  phone: string;
  categoryId: string;
  governorate: string;
  area: string;
  experienceYears: number;
  bio: string;
  submittedAt: string;
  status: ApplicationStatus;
  reviewNote: string;
}

export interface Offer {
  id: string;
  providerId: string;
  price: number;
  etaMinutes: number;
  note: string;
  includesMaterials: boolean;
  status: OfferStatus;
  createdAt: string;
}

export interface TimelineEvent {
  status: OrderStatus | "offer";
  at: string;
  offerId?: string;
}

export interface Order {
  id: string;
  code: string;
  customerName: string;
  customerPhone: string;
  categoryId: string;
  problem: string;
  governorate: string;
  area: string;
  scheduledDate: string;
  scheduledTime: string;
  status: OrderStatus;
  createdAt: string;
  offersCloseAt: string;
  preferredProviderId: string | null;
  providerId: string | null;
  agreedPrice: number | null;
  offers: Offer[];
  timeline: TimelineEvent[];
  cancellation: {
    reason: string;
    status: CancellationStatus;
    requestedBy: "customer" | "provider";
  } | null;
}

export interface AuditEntry {
  id: string;
  at: string;
  actor: string;
  action:
    | "application.approved"
    | "application.rejected"
    | "provider.suspended"
    | "provider.reactivated"
    | "subscription.extended"
    | "order.cancelled"
    | "cancellation.resolved";
  target: string;
  detail: string;
}

export interface DailyPoint {
  date: string;
  requests: number;
  accepted: number;
  completed: number;
}
