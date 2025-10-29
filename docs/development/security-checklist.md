# Security & Privacy Checklist (G4)

- [ ] Validate inputs at API boundaries (zod schemas)
- [ ] Typed errors; no error detail leakage
- [ ] Minimal PII storage; avoid storing raw prompts
- [ ] Redact secrets/PII in logs
- [ ] HTTPS in staging/prod; HSTS
- [ ] AuthN/Z on non-public routes (future work)
- [ ] Secrets via env; no secrets in repo
- [ ] Dependency scan & updates
- [ ] Rate limiting & CORS configured appropriately
- [ ] Backups and access control for DB (when enabled)
