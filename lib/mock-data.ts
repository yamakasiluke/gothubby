import type { HostProfile, Order, Report, Session } from "@/lib/types";

export const hostProfiles: HostProfile[] = [
  {
    id: "host_1",
    displayName: "Mina Vale",
    category: "Late-night conversation",
    bio: "Calm, warm, and fast at de-escalating anxious users.",
    status: "online",
    verificationStatus: "passed",
    pricePerMinute: 2.4,
    rating: 4.9
  },
  {
    id: "host_2",
    displayName: "Juno Park",
    category: "Career venting",
    bio: "Structured listener focused on work stress and routines.",
    status: "busy",
    verificationStatus: "passed",
    pricePerMinute: 3.1,
    rating: 4.8
  },
  {
    id: "host_3",
    displayName: "Sera Bloom",
    category: "Lifestyle and travel chat",
    bio: "High-energy host with strong repeat-spend behavior.",
    status: "offline",
    verificationStatus: "passed",
    pricePerMinute: 2.8,
    rating: 4.7
  }
];

export const sessions: Session[] = [
  {
    id: "sess_1001",
    customerId: "cust_1",
    hostId: "host_1",
    status: "active",
    startedAt: "2026-03-11T10:00:00.000Z",
    endedAt: null,
    billableMinutes: 14,
    totalAmount: 33.6
  }
];

export const orders: Order[] = [
  {
    id: "ord_1001",
    customerId: "cust_1",
    sessionId: "sess_1001",
    amount: 33.6,
    platformFee: 10.08,
    hostPayout: 23.52,
    status: "paid"
  }
];

export const moderationQueue: Report[] = [
  {
    id: "rep_1",
    reporterId: "cust_4",
    targetUserId: "host_3",
    sessionId: "sess_0921",
    reason: "Attempted off-platform contact exchange",
    status: "reviewing",
    severity: "high",
    owner: "Risk Ops"
  },
  {
    id: "rep_2",
    reporterId: "host_2",
    targetUserId: "cust_9",
    sessionId: "sess_0918",
    reason: "Chargeback risk after repeated short sessions",
    status: "open",
    severity: "medium",
    owner: "Payments"
  }
];

export const dashboardStats = [
  {
    label: "Verified hosts",
    value: "24",
    note: "Approval pipeline with identity plus age verification gates."
  },
  {
    label: "First-chat rate",
    value: "38%",
    note: "Measured from completed signup to first paid or trial session."
  },
  {
    label: "Repeat purchase",
    value: "21%",
    note: "Seven-day repeat among customers with one completed paid session."
  },
  {
    label: "Complaint rate",
    value: "1.1%",
    note: "Weighted across report volume, chargebacks, and moderation outcomes."
  }
];

export const productTracks = [
  {
    name: "Verification and onboarding",
    window: "Week 1",
    outcome: "Approve adult hosts only and create a complete audit trail."
  },
  {
    name: "Metered sessions and billing",
    window: "Week 2",
    outcome: "Track live sessions, accumulate billable minutes, and post orders."
  },
  {
    name: "Moderation and reports",
    window: "Week 3",
    outcome: "Route flagged sessions into manual review with accountable owners."
  }
];

export const growthExperiments = [
  {
    name: "First session credit",
    metric: "Signup -> first chat",
    hypothesis: "A capped credit reduces hesitation without inviting major abuse."
  },
  {
    name: "Host trust card",
    metric: "Host profile conversion",
    hypothesis: "Showing response time, repeat rate, and verification status lifts starts."
  },
  {
    name: "Rechat reminder",
    metric: "7-day repeat purchase",
    hypothesis: "A timed reminder after positive sessions increases rebooking."
  }
];
