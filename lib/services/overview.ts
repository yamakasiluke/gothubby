import { dashboardStats, growthExperiments, productTracks } from "@/lib/mock-data";
import { toOrder } from "@/lib/mappers";
import { prisma } from "@/lib/prisma";
import { listHosts } from "@/lib/services/hosts";
import { listOpenReports } from "@/lib/services/reports";
import { listRecentSessions } from "@/lib/services/sessions";

export async function getOverview() {
  const [hosts, sessions, orders, moderationQueue] = await Promise.all([
    listHosts(),
    listRecentSessions(),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 10
    }),
    listOpenReports()
  ]);

  return {
    stats: dashboardStats,
    hosts,
    sessions,
    orders: orders.map(toOrder),
    moderationQueue,
    productTracks,
    growthExperiments
  };
}
