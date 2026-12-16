# Crowd Management System (Angular)

## Run locally
    npm install
    npm start          # http://localhost:4200
Sign in with test@test.com / 1234567890.

## Preview without the API
Set `USE_MOCK = true` in `src/app/core/config.ts` (sign-in still calls the real API; to skip it too, temporarily remove `authGuard` in app.routes.ts).

## Align with Swagger
All request bodies and response parsing live in `src/app/core/analytics.service.ts` (and `auth.service.ts` for login).
Socket events: `alert`, `live_occupancy` in `core/socket.service.ts`.

## Deploy
    npm run build      # output in dist/crowd-dashboard/browser
Upload that folder to Netlify/Vercel/Firebase. Add a rewrite of all paths to /index.html for SPA routing.
