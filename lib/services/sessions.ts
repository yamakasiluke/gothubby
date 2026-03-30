import { toSession } from "@/lib/mappers";
import { prisma } from "@/lib/prisma";
import type { Session } from "@/lib/types";
import type { CreateSessionInput } from "@/lib/validations";

export async function createSession(input: CreateSessionInput): Promise<Session> {
  const session = await prisma.chatSession.create({
    data: {
      customerId: input.customerId,
      hostId: input.hostId,
      status: "active",
      startedAt: new Date(),
      billableMinutes: input.startingMinutes,
      totalAmount: 0
    }
  });

  return toSession(session);
}

export async function listRecentSessions(limit = 10): Promise<Session[]> {
  const sessions = await prisma.chatSession.findMany({
    orderBy: { createdAt: "desc" },
    take: limit
  });

  return sessions.map(toSession);
}
