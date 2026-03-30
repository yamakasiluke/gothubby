import { toHostProfile } from "@/lib/mappers";
import { prisma } from "@/lib/prisma";

export async function listHosts() {
  const hosts = await prisma.hostAccount.findMany({
    where: {
      applicationStatus: "approved",
      user: {
        profile: {
          is: {
            ageVerified: true
          }
        }
      }
    },
    include: {
      user: {
        include: {
          profile: true,
          verificationLogs: true
        }
      }
    },
    orderBy: [{ createdAt: "desc" }]
  });

  return hosts.map(toHostProfile).filter((host) => host.verificationStatus === "passed");
}
