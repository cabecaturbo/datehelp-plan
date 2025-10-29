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

## Errors
- 400 { code: "validation_error", message, details? }
- 404 { code: "not_found", message }
- 500 { code: "internal_error", message }

All request/response shapes align with `packages/shared/src/validation/schemas.ts`.
