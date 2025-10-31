# DateHelp.ai API Contracts (G2, G3)

## Health
- GET /health → { status: "ok", uptime: number, version: string }

## Profiles
- POST /profiles
  - Body: { userId, displayName, interests[], budgetRange?, location? }
  - 200: Profile
- GET /profiles/:userId
  - 200: Profile | 404

Profile:
```
{
  "userId": "user-123",
  "displayName": "Alex",
  "interests": ["coffee","museums"],
  "budgetRange": { "min": 10, "max": 50 },
  "location": "Seattle"
}
```

## Plans
- POST /plans
  - Body: { userId, title, summary, steps[], tags[] }
  - 200: { id }
- GET /plans?userId=...
  - 200: DatePlan[]
- GET /plans/:id
  - 200: DatePlan | 404
- POST /plans/:id/refine
  - Body: { title?, summary?, steps?, tags? }
  - 200: DatePlan | 404

DatePlan:
```
{
  "id": "uuid",
  "userId": "user-123",
  "title": "Coffee then museum",
  "summary": "Casual coffee followed by a museum visit",
  "steps": ["Meet at cafe","Walk to museum","Exhibit tour"],
  "tags": ["indoors","budget"],
  "createdAt": "2025-10-29T12:00:00.000Z",
  "updatedAt": "2025-10-29T12:00:00.000Z"
}
```

## AI Generate
- POST /plans/generate
  - Body: { userId, titleHint?, summaryContext?, interests?[] }
  - 200: { title, summary, steps[], tags[] }

## Share (public)
- GET /share/:id
  - 200: { id, title, summary, steps[], tags[] } | 404
  - Note: excludes userId and PII.

## Conversation Guidance (iOS MVP)
- POST /conversation/analyze
  - Body: { userId, messages: [{ speaker: "you"|"them", text }], tone?: { playful?, direct?, polite? } }
  - 200:
    ```
    {
      "suggestions": [{
        "reply": string,
        "rationale": string,
        "nextTurns": string[],
        "category": "question" | "statement" | "pass"
      }],
      "safety": { "toxic": boolean, "pii": boolean }
    }
    ```
  - Notes: client performs OCR + PII redaction; send only redacted text.

- POST /conversation/ask-for-date
  - Body: { context: string, windows: string[], style: "polite"|"direct"|"playful" }
  - 200: { variants: string[] }

Quota/Pricing (MVP): One free analysis total, then subscription at $9.99/mo (client-gated).

## Errors
- 400 { code: "validation_error", message, details? }
- 404 { code: "not_found", message }
- 500 { code: "internal_error", message }

All request/response shapes align with `packages/shared/src/validation/schemas.ts`.
