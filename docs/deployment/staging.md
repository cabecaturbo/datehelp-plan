# Staging Deployment (G5)

This follows docs/plan.yml and PLAN.md. No scope change; no ADR required.

## Prereqs
- API env:
```
PORT=3000
HOST=0.0.0.0
NODE_ENV=production
USE_DB=false
# Or enable DB:
# USE_DB=true
# DATABASE_URL=postgresql://user:pass@host:5432/datehelp
```
- Web env:
```
NEXT_PUBLIC_API_URL=https://<staging-api-host>
```

## Steps
1. Build and test locally (CI runs the same):
```
(cd apps/api && npm ci || npm i --no-audit --no-fund && npx prisma generate && npm run typecheck && npm test)
(cd apps/web && npm ci || npm i --no-audit --no-fund && npm run typecheck && npm run build)
```
2. Deploy API to staging (platform-specific). Ensure port/host envs are set.
3. Verify:
   - GET /health returns ok
   - POST /plans/generate → POST /plans → GET /share/:id works
   - Profile save and feedback submit OK
4. Deploy Web to staging with NEXT_PUBLIC_API_URL set to API endpoint.
5. Run e2e smoke against staging URL (optional gate).

## Rollback
- Keep previous version available; redeploy prior artifact.
