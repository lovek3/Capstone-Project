# Habit Tracker API (Express + MongoDB)

## Setup
1) Copy `.env.example` to `.env` and fill values.
2) Install deps:
```bash
npm install
```
3) Run dev server:
```bash
npm run dev
```

## Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET  /api/auth/me

- GET  /api/habits
- POST /api/habits
- PATCH /api/habits/:id
- DELETE /api/habits/:id

- POST /api/checkins/toggle
- GET  /api/analytics/summary
- GET  /api/analytics/habit/:habitId

- GET  /api/quote/today
