import type { HostProfile, Order, Report, Session } from "@/lib/types";
import type {
  ChatSession,
  HostAccount,
  Order as PrismaOrder,
  Profile,
  Report as PrismaReport,
  VerificationRecord
} from "@prisma/client";

export function toHostProfile(record: {
  userId: string;
  availabilityStatus: string;
  pricePerMinute: unknown;
  rating: unknown;
  applicationStatus: string;
  user: {
    profile: Profile | null;
    verificationLogs: VerificationRecord[];
  };
} & HostAccount): HostProfile {
  const latestAgeCheck = record.user.verificationLogs
    .filter((item) => item.type === "age")
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0];

  return {
    id: record.userId,
    displayName: record.user.profile?.displayName ?? "Unnamed host",
    category: record.user.profile?.country ?? "General conversation",
    bio: record.user.profile?.bio ?? "",
    status: normalizeHostStatus(record.availabilityStatus),
    verificationStatus: normalizeVerification(latestAgeCheck?.status),
    pricePerMinute: Number(record.pricePerMinute),
    rating: Number(record.rating)
  };
}

export function toSession(session: ChatSession): Session {
  return {
    id: session.id,
    customerId: session.customerId,
    hostId: session.hostId,
    status: normalizeSessionStatus(session.status),
    startedAt: session.startedAt?.toISOString() ?? null,
    endedAt: session.endedAt?.toISOString() ?? null,
    billableMinutes: session.billableMinutes,
    totalAmount: Number(session.totalAmount)
  };
}

export function toOrder(order: PrismaOrder): Order {
  return {
    id: order.id,
    customerId: order.customerId,
    sessionId: order.sessionId,
    amount: Number(order.amount),
    platformFee: Number(order.platformFee),
    hostPayout: Number(order.hostPayout),
    status: normalizeOrderStatus(order.status)
  };
}

export function toReport(report: PrismaReport): Report {
  return {
    id: report.id,
    reporterId: report.reporterId,
    targetUserId: report.targetUserId,
    sessionId: report.sessionId,
    reason: report.reason,
    status: normalizeReportStatus(report.status),
    severity: "medium",
    owner: "Risk Ops"
  };
}

function normalizeHostStatus(value: string): HostProfile["status"] {
  if (value === "online" || value === "busy" || value === "offline") {
    return value;
  }

  return "offline";
}

function normalizeVerification(value?: string): HostProfile["verificationStatus"] {
  if (value === "pending" || value === "passed" || value === "failed") {
    return value;
  }

  return "pending";
}

function normalizeSessionStatus(value: string): Session["status"] {
  if (value === "pending" || value === "active" || value === "ended" || value === "cancelled") {
    return value;
  }

  return "pending";
}

function normalizeOrderStatus(value: string): Order["status"] {
  if (value === "pending" || value === "paid" || value === "refunded" || value === "failed") {
    return value;
  }

  return "pending";
}

function normalizeReportStatus(value: string): Report["status"] {
  if (value === "open" || value === "reviewing" || value === "resolved" || value === "dismissed") {
    return value;
  }

  return "open";
}
