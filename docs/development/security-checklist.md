# Security & Privacy Checklist (G4)

- [x] Validate inputs at API boundaries (zod schemas)
- [ ] Typed errors; no error detail leakage
- [x] Minimal PII storage; avoid storing raw prompts (images never uploaded; redaction applied client-side)
- [x] Redact secrets/PII in logs
- [ ] HTTPS in staging/prod; HSTS
- [ ] AuthN/Z on non-public routes (future work)
- [x] Secrets via env; no secrets in repo
- [ ] Dependency scan & updates
- [x] Rate limiting & CORS configured appropriately
- [ ] Backups and access control for DB (when enabled)
