import { z } from "zod";

export const createSessionSchema = z.object({
  customerId: z.string().min(1),
  hostId: z.string().min(1),
  startingMinutes: z.number().int().positive().max(120).default(10)
});

export const reportSchema = z.object({
  reporterId: z.string().min(1),
  targetUserId: z.string().min(1),
  sessionId: z.string().min(1),
  reason: z.string().min(8).max(280),
  severity: z.enum(["low", "medium", "high"]).default("medium")
});

export type CreateSessionInput = z.infer<typeof createSessionSchema>;
export type ReportInput = z.infer<typeof reportSchema>;
