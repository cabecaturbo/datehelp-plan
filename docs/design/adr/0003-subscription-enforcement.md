# ADR 0003: Subscription Enforcement Posture for MVP
Date: 2025-10-31
Status: Proposed

## Context
- We need to enforce the $9.99/month subscription after the single free analysis.
- Non-goal NG2 cautions against complex subscription systems during MVP.
- iOS provides StoreKit 2 for in-app subscriptions and local entitlement checks.

## Decision
- MVP enforcement is client-only:
  - Use StoreKit 2 on-device for purchase/restore and entitlement checks.
  - Maintain a local counter for exactly one free analysis, then gate with the paywall.
  - The API will not enforce entitlements or track quotas server-side in MVP.
- Plan to reassess for v1 based on abuse/needs; if needed, add server validation via signed receipts or a lightweight entitlement token.

## Consequences
### Positive
- Minimal engineering overhead; faster time-to-market.
- No additional PII or server storage for entitlements.

### Negative / Trade-offs
- Client-only can be bypassed by advanced users.
- Limited server-side analytics on entitlement state.

### Mitigations
- Monitor client events (non-PII) for conversion and suspicious patterns.
- Add server-side verification in a later iteration if abuse or fraud becomes material.

## Links
- Related ADR: ADR-0002 Pricing and Quota
- Goals/constraints: `docs/plan.yml`, `docs/PLAN.md`
- Apple StoreKit 2 documentation (internal reference)


