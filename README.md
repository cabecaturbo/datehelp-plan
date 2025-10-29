# datehelp.ai
Dating App Helper

See the project plan in [docs/PLAN.md](docs/PLAN.md) and machine-readable guardrails in [docs/plan.yml](docs/plan.yml).

## Development

Prereqs: Node 20+, local env files (see `docs/development/env-setup.md`).

- Start dev (installs deps first):
  - Windows PowerShell: `./ops/scripts/dev.ps1 -Install`
  - Next runs on a dev port; API runs via ts-node.

- API only:
  - `cd apps/api && npm ci && npm run dev`

- Web only:
  - `cd apps/web && npm ci && npm run dev`

CI runs typecheck, build, and API tests on pushes/PRs to `main`.

## Staging on Vercel

API (`apps/api`)
- Node Functions via `apps/api/vercel.json`.
- Env: `NODE_ENV=production`, `USE_DB=false` (no DB) or add `DATABASE_URL` and set `USE_DB=true`.
- Build: postinstall runs `node scripts/copy-shared.cjs && npm run build` to emit `dist/`.
- Handler: `apps/api/api/index.ts` imports the compiled server `../dist/server.js`.
- Health: `GET /health` → `{ status: "ok", uptime, version }`.

Web (`apps/web`)
- Env: `NEXT_PUBLIC_API_URL=https://<api-project>.vercel.app`.
- Deploy as Next.js app.

Smoke flow
1. `/profile` → save
2. `/plans/generate` → generate → save
3. Plan detail → submit feedback
4. Share link opens public plan page

## Consumer MVP (iOS) — Conversation Guidance
Import screenshots → OCR on device → redact → 3 suggestions + rationale + “Ask for date” variants.
Contracts live in `packages/shared/src/validation/schemas.ts`. See `docs/design/adr/0001-conversation-guidance-pivot.md`.

### iOS quick run (Simulator)
- Open `apps/ios/DateHelpAI.xcodeproj` in Xcode 15+
- Set env var `API_URL` in the scheme to your API (e.g., http://localhost:3000)
- Run the `DateHelpAI` target → tap “Try Now” → add a few messages → “Get guidance”

### TestFlight checklist
- App Store Connect: create app, bundle id
- Add In-App Purchase (monthly) but keep UI stubbed until server receipts wired
- Upload build, invite testers, share demo script
