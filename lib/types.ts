export type UserRole = "customer" | "host" | "admin";

export type VerificationStatus = "pending" | "passed" | "failed";

export type HostStatus = "online" | "offline" | "busy";

export type SessionStatus = "pending" | "active" | "ended" | "cancelled";

export type ReportStatus = "open" | "reviewing" | "resolved" | "dismissed";

export interface HostProfile {
  id: string;
  displayName: string;
  category: string;
  bio: string;
  status: HostStatus;
  verificationStatus: VerificationStatus;
  pricePerMinute: number;
  rating: number;
}

export interface Session {
  id: string;
  customerId: string;
  hostId: string;
  status: SessionStatus;
  startedAt: string | null;
  endedAt: string | null;
  billableMinutes: number;
  totalAmount: number;
}

export interface Order {
  id: string;
  customerId: string;
  sessionId: string;
  amount: number;
  platformFee: number;
  hostPayout: number;
  status: "pending" | "paid" | "refunded" | "failed";
}

export interface Report {
  id: string;
  reporterId: string;
  targetUserId: string;
  sessionId: string;
  reason: string;
  status: ReportStatus;
  severity: "low" | "medium" | "high";
  owner: string;
}
