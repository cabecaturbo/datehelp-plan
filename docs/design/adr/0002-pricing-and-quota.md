# ADR 0002: Pricing and Quota for Conversation Guidance MVP
Date: 2025-10-31
Status: Proposed

## Context
- Current plan in `docs/PLAN.md` lists "Free: 2 analyses/day; Pro: $9.99/mo" as part of the iOS conversation guidance MVP.
- Product direction from stakeholder updates prefers a simpler, clearer gate: one free analysis total, then require subscription.
- Guardrails:
  - Goals advanced: G1 (ship MVP), G2 (shared types unchanged), G3 (iOS uses API), G4 (privacy-first), G5 (tests gate merges).
  - Non-goals: NG2 (avoid complex paid subscriptions) — we must keep enforcement simple for MVP.
  - Constraints: typed errors, input validation, strict TS, docs updated.

## Decision
- Change quota to: One free analysis total per user/device, then subscribe at $9.99/month to continue.
- Enforcement for MVP will be client-only (StoreKit 2 on iOS with local free-usage counter). The API will not hard-enforce entitlement in MVP.
- Update documentation to reflect the new quota and pricing everywhere applicable (`docs/PLAN.md`, `docs/plan.yml`, and API contracts note).

## Consequences
### Positive
- Simpler user messaging and onboarding: one free try, then subscribe.
- Reduced engineering/time-to-market by avoiding server-side entitlement checks in MVP (aligns with NG2).
- Limits support surface area; avoids storing additional PII.

### Negative / Trade-offs
- Potential risk of client-only gating being bypassed by advanced users; acceptable for MVP.
- Server-side metrics on quota usage may be less precise without entitlement verification.
- Future server verification work may require a migration path (tokens/receipts) if abuse becomes material.

### Mitigations
- Instrument client events (non-PII) to monitor free-to-paid conversion and suspected abuse signals.
- Add server verification in a subsequent iteration if needed (see companion ADR-0003 for posture).

## Links
- Goals/constraints: `docs/plan.yml`, `docs/PLAN.md`
- Companion ADR: ADR-0003 Subscription Enforcement (client-only for MVP)
- Security checklist: `docs/development/security-checklist.md`


