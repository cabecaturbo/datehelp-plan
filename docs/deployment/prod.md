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
1. CI green on main (typecheck/tests/e2e/build).
2. Deploy API with envs and DB; run prisma generate/migrate.
3. Smoke check /health, core flows, share.
4. Deploy Web pointing to API URL; re-verify.
5. Enable alerts and dashboards.

## Rollback
- Redeploy previous artifact; retain DB backups.
