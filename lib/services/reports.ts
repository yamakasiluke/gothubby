import { toReport } from "@/lib/mappers";
import { prisma } from "@/lib/prisma";
import type { Report } from "@/lib/types";
import type { ReportInput } from "@/lib/validations";

export async function submitReport(input: ReportInput): Promise<Report> {
  const report = await prisma.report.create({
    data: {
      reporterId: input.reporterId,
      targetUserId: input.targetUserId,
      sessionId: input.sessionId,
      reason: input.reason,
      status: "open"
    }
  });

  return {
    ...toReport(report),
    severity: input.severity
  };
}

export async function listOpenReports(limit = 10): Promise<Report[]> {
  const reports = await prisma.report.findMany({
    where: {
      status: {
        in: ["open", "reviewing"]
      }
    },
    orderBy: { createdAt: "desc" },
    take: limit
  });

  return reports.map(toReport);
}
