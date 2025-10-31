# DateHelp.ai — Project Plan

## 1. Vision
- Problem: Help users craft, plan, and iterate great date ideas using AI.
- Target users: Singles/couples planning dates.
- Success metrics (KPIs): weekly active users, session-to-plan conversion, plan satisfaction, retention.

## 2. Goals (Authoritative)
- G1: Ship MVP across `apps/web` + `apps/api` with core planning flow.
- G2: Shared types/utilities live in `packages/shared`.
- G3: iOS client consumes the same API; no platform-only business logic.
- G4: Privacy-first data handling, minimal PII storage.
- G5: Tests gate merges; e2e covers core flows.

## 3. Non-Goals (For now)
- NG1: Real-time collaboration.
- NG2: Complex paid subscriptions.
- NG3: Multi-tenant admin beyond basic moderation.

## 4. Scope: MVP → v1
- MVP:
  - User can create a profile, input constraints (budget, time, interests).
  - AI suggests date plans; user can refine and save.
  - Shareable link.
  - iOS conversation guidance MVP (pivot captured in ADR-0001):
    - Import dating-app screenshots → on-device OCR → review text.
    - Redact names/handles/phones locally; send only redacted text to API.
    - Receive 3 guided suggestions (reply + rationale + next two turns).
    - “Ask for date” action returns polite/direct variants with time windows.
    - Free: 1 analysis total; Pro: $9.99/mo (StoreKit 2 client-gated; MVP).
    - No raw images stored on server by default.
  - Web UI covers profile, generate, refine, save, list, share.
  - API contracts documented in `docs/api/contracts.md` for iOS.
- v1:
  - Ratings/feedback loop to improve suggestions.
  - Basic admin moderation.
  - Tone sliders; history; analytics; improved redaction.
  - Optional RAG with vetted dating tips; model fine-tuning once data accrues.

## 4.1 API Contracts (iOS Conversation MVP)
- POST /conversation/analyze
  - Request: { userId, messages: [{speaker: "you"|"them", text}], tone?: {playful, direct, polite} }
  - Response: { suggestions: [{reply, rationale, nextTurns[]}], safety: {toxic, pii} }

- POST /conversation/ask-for-date
  - Request: { context, windows: string[], style: "polite"|"direct"|"playful" }
  - Response: { variants: string[] }

## 5. Architecture Overview
- Monorepo: `apps/`, `packages/`, `docs/`, `tests/`.
- Services:
  - `apps/api`: Node/Express (or Fastify), Prisma + Postgres, auth.
  - `apps/web`: Next.js app, SSR where sensible.
  - `apps/ios`: SwiftUI client, thin; all business logic via API.
- Shared:
  - `packages/shared`: types, validation, error contracts.
  - `packages/ai-client`, `packages/ai-service`: LLM orchestration contracts.
  - `packages/image-processing`, `packages/reddit-client`: non-MVP.

## 6. Data Model (High-level)
- Entities: User, Profile, DatePlan, Feedback, Session/Auth.
- Relationships:
  - User 1—* DatePlan
  - DatePlan 1—* Feedback
- PII minimization: store minimal profile data; redact prompts; encrypt secrets.

## 7. Definition of Done
- Unit tests added/updated and passing.
- Contract tests for API endpoints.
- E2E smoke for core flows.
- Lint/typecheck clean.
- Docs updated (this plan + relevant ADR if decision changed).
- Security checklist run for auth/PII changes.

## 7.1 Current MVP Status
- API: profiles, plans (create/list/get/refine), share, generate (stub AI)
- Web: profile page, generate/refine/save, list, detail, share
- CI: typecheck/tests/build; extend to e2e next
- Docs: API contracts added; security checklist present

## 8. Coding Standards
- Types: strict TS everywhere.
- Error handling: typed errors; no `any`.
- Input validation at boundaries (API + client forms).
- Feature folders in `apps/web/app/` and `apps/api/src/` by domain.

## 9. Testing Strategy
- Unit: utils, services, hooks.
- Contract: API responses typed via `packages/shared`.
- E2E: core flows (create plan, refine, save, share).

## 10. Milestones
- M1 (MVP): Core plan generation + save/share (2–3 weeks).
- M2: Feedback loop + admin basics (1–2 weeks).

## 11. Risks & Mitigations
- Model drift/quality → offline eval set + prompt regression tests.
- Scope creep → enforce Non-Goals + ADRs.
- PII risk → data redaction + secrets scanning.

## 12. Operational Readiness
- Envs: dev, staging, prod.
- Deploy: CI → staging → manual promote to prod.
- Monitoring: API latency/error rate, prompt costs.

## 13. Ownership
- Product: @owner
- Tech lead: tbd
- Area owners (update as team grows):
  - API: person
  - Web: person
  - Shared packages: person

## 14. Change Control
- Significant decisions use ADRs in `docs/design/adr/`.
- Update `docs/plan.yml` on any goal/scope/constraint change.
- Link PRs to the relevant section or ADR.


