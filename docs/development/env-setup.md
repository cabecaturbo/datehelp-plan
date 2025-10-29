# Environment Setup

Create local env files (not committed) with the following variables.

## apps/api (.env)
- DATABASE_URL=postgres://user:pass@localhost:5432/datehelp
- OPENAI_API_KEY=your_key
- JWT_SECRET=change_me
- NODE_ENV=development

## apps/web (.env.local)
- NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
- NEXT_PUBLIC_APP_NAME=DateHelp.ai

## apps/reddit-bot (.env)
- REDDIT_CLIENT_ID=...
- REDDIT_CLIENT_SECRET=...
- REDDIT_USERNAME=...
- REDDIT_PASSWORD=...
- USER_AGENT=datehelp-bot/0.1
- API_BASE_URL=http://localhost:3000

## apps/ios (Config.xcconfig)
- API_BASE_URL = http://localhost:3000
- APP_NAME = DateHelp.ai

> Do not commit real secrets. Use example values here to share with the team.
