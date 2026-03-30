import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = "/Users/liangcheng/program/ai/gothubby";

function read(relPath) {
  return fs.readFileSync(path.join(root, relPath), "utf8");
}

test("plan coverage: core API routes exist", () => {
  const requiredRoutes = [
    "app/api/hosts/route.ts",
    "app/api/overview/route.ts",
    "app/api/reports/route.ts",
    "app/api/sessions/route.ts"
  ];

  for (const route of requiredRoutes) {
    assert.equal(fs.existsSync(path.join(root, route)), true, `${route} is missing`);
  }
});

test("plan coverage: schema contains the marketplace entities", () => {
  const schema = read("prisma/schema.prisma");
  const requiredModels = [
    "model User",
    "model Profile",
    "model HostAccount",
    "model VerificationRecord",
    "model ChatSession",
    "model Message",
    "model Order",
    "model PayoutAccount",
    "model Report",
    "model ModerationLog"
  ];

  for (const model of requiredModels) {
    assert.match(schema, new RegExp(model), `${model} is missing from schema`);
  }
});

test("plan coverage: non-negotiable safety rules are present in the product surface", () => {
  const page = read("app/page.tsx");

  assert.match(page, /18\+ enforced/);
  assert.match(page, /identity and age verification/i);
  assert.match(page, /No off-platform payments or contact exchange/i);
  assert.match(page, /No in-person arrangements or sexual services/i);
  assert.match(page, /Reports, blocks, audit logs, and spend caps are mandatory/i);
});

test("plan coverage: session creation validation enforces bounded startup billing", () => {
  const validations = read("lib/validations.ts");

  assert.match(validations, /startingMinutes: z\.number\(\)\.int\(\)\.positive\(\)\.max\(120\)\.default\(10\)/);
  assert.match(validations, /customerId: z\.string\(\)\.min\(1\)/);
  assert.match(validations, /hostId: z\.string\(\)\.min\(1\)/);
});

test("plan coverage: reporting validation requires actionable moderation input", () => {
  const validations = read("lib/validations.ts");

  assert.match(validations, /reason: z\.string\(\)\.min\(8\)\.max\(280\)/);
  assert.match(validations, /severity: z\.enum\(\["low", "medium", "high"\]\)\.default\("medium"\)/);
});

test("plan coverage: host listing only returns passed verification records", () => {
  const service = read("lib/services/hosts.ts");

  assert.match(service, /verificationStatus === "passed"/);
});

test("plan coverage: overview service exposes the operational dashboard domains", () => {
  const overview = read("lib/services/overview.ts");

  assert.match(overview, /stats: dashboardStats/);
  assert.match(overview, /listHosts\(\)/);
  assert.match(overview, /listRecentSessions\(\)/);
  assert.match(overview, /prisma\.order\.findMany/);
  assert.match(overview, /hosts,/);
  assert.match(overview, /sessions,/);
  assert.match(overview, /orders: orders\.map\(toOrder\)/);
  assert.match(overview, /moderationQueue,/);
  assert.match(overview, /productTracks,/);
  assert.match(overview, /growthExperiments/);
});

test("plan coverage: README documents the same marketplace constraints", () => {
  const readme = read("README.md");

  assert.match(readme, /18\+/);
  assert.match(readme, /paid chat marketplace MVP/i);
  assert.match(readme, /Hosts must be adult-only and verified before activation/i);
  assert.match(readme, /Payments remain on-platform/i);
  assert.match(readme, /Reports, blocks, and moderation are core product features/i);
});
