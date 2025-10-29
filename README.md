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