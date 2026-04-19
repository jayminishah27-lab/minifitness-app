# Mini Fitness App

Full React app — all 5 screens built and ready to deploy.

## Screens included
- **Home** — greeting, streak tracker, featured class, filter + class list, upcoming session
- **Workouts** — full video library with filter pills, video player screen, Apple Health badge
- **Stats** — monthly stats grid, bar chart, lift progress bars, workout log form
- **Compete** — weekly leaderboard, challenges with progress bars, badges grid
- **Community** — live group chat, send messages, milestone notifications

## Quick start (local)

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Deploy to Vercel (free)

1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import your repo
3. Vercel auto-detects Vite/React — click Deploy
4. Live in ~2 minutes at a free .vercel.app URL

## Next phases

### Phase 2 — Supabase backend
- User auth (email/password + Google)
- Real database for workouts, stats, leaderboard
- Realtime community chat via Supabase Realtime
- Video hosting via Cloudflare Stream or Mux

### Phase 3 — Payments + Apple Health
- Stripe subscriptions (£9.99/mo or £99/yr)
- React Native / Expo conversion for iOS App Store
- Apple HealthKit integration for auto-logging
- Push notifications

## Monthly running costs (budget estimate)
- Vercel hosting: FREE (up to ~100k requests/day)
- Supabase: FREE (up to 500 users)
- Cloudflare Stream: ~£5-10/mo
- Domain (if needed): ~£10/yr
- **Total: ~£5-10/month**
