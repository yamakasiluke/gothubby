import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function createHost(input) {
  const user = await prisma.user.create({
    data: {
      role: "host",
      email: input.email,
      status: "active",
      profile: {
        create: {
          displayName: input.displayName,
          bio: input.bio,
          country: input.category,
          ageVerified: true
        }
      },
      hostAccount: {
        create: {
          applicationStatus: "approved",
          pricePerMinute: input.pricePerMinute,
          availabilityStatus: input.availabilityStatus,
          rating: input.rating
        }
      },
      verificationLogs: {
        create: {
          provider: "manual-seed",
          type: "age",
          status: "passed",
          reviewedAt: new Date()
        }
      }
    }
  });

  return user;
}

async function main() {
  await prisma.moderationLog.deleteMany();
  await prisma.report.deleteMany();
  await prisma.order.deleteMany();
  await prisma.message.deleteMany();
  await prisma.chatSession.deleteMany();
  await prisma.verificationRecord.deleteMany();
  await prisma.payoutAccount.deleteMany();
  await prisma.hostAccount.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  const [mina, juno, sera] = await Promise.all([
    createHost({
      email: "mina@example.com",
      displayName: "Mina Vale",
      bio: "Calm, warm, and fast at de-escalating anxious users.",
      category: "Late-night conversation",
      pricePerMinute: "2.40",
      rating: "4.90",
      availabilityStatus: "online"
    }),
    createHost({
      email: "juno@example.com",
      displayName: "Juno Park",
      bio: "Structured listener focused on work stress and routines.",
      category: "Career venting",
      pricePerMinute: "3.10",
      rating: "4.80",
      availabilityStatus: "busy"
    }),
    createHost({
      email: "sera@example.com",
      displayName: "Sera Bloom",
      bio: "High-energy host with strong repeat-spend behavior.",
      category: "Lifestyle and travel chat",
      pricePerMinute: "2.80",
      rating: "4.70",
      availabilityStatus: "offline"
    })
  ]);

  const customer = await prisma.user.create({
    data: {
      role: "customer",
      email: "customer@example.com",
      status: "active",
      profile: {
        create: {
          displayName: "First Customer",
          bio: "Seed customer",
          ageVerified: true
        }
      }
    }
  });

  const session = await prisma.chatSession.create({
    data: {
      customerId: customer.id,
      hostId: mina.id,
      status: "active",
      startedAt: new Date(),
      billableMinutes: 14,
      totalAmount: "33.60"
    }
  });

  await prisma.order.create({
    data: {
      customerId: customer.id,
      sessionId: session.id,
      amount: "33.60",
      platformFee: "10.08",
      hostPayout: "23.52",
      status: "paid"
    }
  });

  await prisma.report.create({
    data: {
      reporterId: customer.id,
      targetUserId: sera.id,
      sessionId: session.id,
      reason: "Attempted off-platform contact exchange",
      status: "reviewing"
    }
  });

  await prisma.report.create({
    data: {
      reporterId: juno.id,
      targetUserId: customer.id,
      sessionId: session.id,
      reason: "Chargeback risk after repeated short sessions",
      status: "open"
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
