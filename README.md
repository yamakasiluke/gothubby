# Gothubby MVP Scaffold

This workspace contains a lean `Next.js` scaffold for an `18+` paid chat marketplace MVP.

## Included

- App Router dashboard landing page
- API routes for overview, host listing, session creation, and reporting
- Prisma schema and real Postgres service wiring for the core marketplace entities
- Seed script for local development data

## Setup

1. Install dependencies with `npm install`
2. Copy `.env.example` to `.env`
3. Run `npm run prisma:generate`
4. Create the database if it does not exist yet
5. Run `npx prisma db push`
6. Run `npm run prisma:seed`
7. Run the app with `npm run dev`

Example `DATABASE_URL`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/gothubby?schema=public"
```

If the database is missing, create it with:

```bash
createdb postgresql://postgres:postgres@localhost:5432/gothubby
```

## Notes

- The repo currently uses `prisma db push` as the working schema application flow.
- A full `prisma/migrations` history has not been checked in yet.
- `package-lock.json` is included so installs stay reproducible.

## Key constraints

- Hosts must be adult-only and verified before activation
- Payments remain on-platform
- Reports, blocks, and moderation are core product features
- Dashboard stats and growth sections are still static, but hosts, sessions, orders, and reports now come from Postgres through Prisma
