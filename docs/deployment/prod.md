# Production Deployment (G4, G5)

Follows docs/plan.yml and PLAN.md. No scope change; no ADR required.

## Requirements
- HTTPS + HSTS at the edge
- Secrets via env (no secrets in repo)
- Monitoring/alerts: API latency/error rate; AI costs if enabled

## Envs
- API:
```
PORT=3000
HOST=0.0.0.0
NODE_ENV=production
USE_DB=true
DATABASE_URL=postgresql://user:pass@host:5432/datehelp
```
- Web:
```
NEXT_PUBLIC_API_URL=https://api.<prod-domain>
```

## Steps
1. CI green on main (typecheck/tests/build).
2. Vercel (API): Project → Root Directory `apps/api` → Install `npm ci` → Build `npm run build` → Env `OPENAI_API_KEY` (and `OPENAI_MODEL` optional).
3. Smoke check API `/health` and conversation endpoints.
4. Vercel (Web): Project → Root Directory `apps/web` → Install `npm ci` → Build `npm run build`.
5. Enable alerts and dashboards.

## Vercel Monorepo Notes
- API routes are wired by `apps/api/vercel.json` to `apps/api/api/index.ts`.
- Images are not uploaded; only redacted text hits the API.

## Rollback
- Redeploy previous artifact; retain DB backups.
