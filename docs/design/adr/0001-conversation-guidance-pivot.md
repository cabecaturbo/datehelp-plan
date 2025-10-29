# ADR 0001 — Product lens: Conversation Guidance Toward a Date

Status: Accepted
Date: 2025-10-29

Context
- Original vision (PLAN.md): help users craft, plan, and iterate great date ideas with AI.
- Clarified product: an iOS app where users import dating‑app conversation screenshots and receive guided, high‑quality replies that progress toward an in‑person date.
- Guardrails: follow docs/plan.yml goals (G1–G5), keep non_goals out, and maintain privacy‑first PII handling (no raw images server‑side by default; redaction first).

Decision
- Pivot MVP lens from “plan generator” to “conversation guidance,” while preserving the monorepo and shared contracts approach.
- iOS is the consumer surface; API centralizes business logic. Client performs OCR + redaction; server accepts redacted text only.
- Add endpoints: POST /conversation/analyze and POST /conversation/ask-for-date.

Consequences
- `packages/shared` gains DTOs/schemas for conversation requests/responses.
- PLAN.md reflects iOS MVP scope and contracts; e2e remains part of DoD.
- Future: RAG over vetted dating tips and eventual fine‑tuning once enough labeled outcomes accrue.
