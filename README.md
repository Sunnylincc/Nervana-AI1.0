# Nervana-AI

A personalized brain health and wellness dashboard powered by medical records, evidence-based guidelines, and actionable coaching

## Features
- Email/password authentication
- Dashboard cards for water, sleep, exercise, and score
- Daily log input form
- Score calculation (0-100)
- Rule-based recommendations
- 7-day progress chart

## Local setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
3. Fill the values in `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. In Supabase SQL editor, run:
   ```sql
   -- file: supabase/schema.sql
   ```
5. Start dev server:
   ```bash
   npm run dev
   ```

## Cloudflare deployment (GitHub direct)
This app uses server-side rendering and authenticated server components, so deploy it as:

- **Target**: Cloudflare Workers + OpenNext
- **Not recommended**: Cloudflare Pages static export

### Required Cloudflare project settings
- **Framework preset**: None / custom
- **Build command**: `npm run cf:build`
- **Deploy command**: `npm run cf:deploy` (for CLI deploys)
- **Node.js version**: `20`
- **OpenNext config**: `open-next.config.ts` must exist in repo root (already included)
- **Temporary compatibility flag**: build scripts include `--dangerouslyUseUnsupportedNextVersion` so Cloudflare OpenNext builds do not fail on Next.js `14.x` end-of-support checks.

### Environment variables (set in Cloudflare dashboard)
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### CI non-interactive safety
If `open-next.config.ts` is missing in CI, build scripts auto-create a minimal file before running OpenNext to avoid interactive prompts.
- `/dashboard` is explicitly forced dynamic (`force-dynamic`) so Next.js does not pre-render it at build time (it depends on request cookies + Supabase auth).

### Validate before deploy
Run fail-fast validation locally:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co \
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY \
npm run validate:deploy
```

## Notes
- No EMR integration.
- No complex AI; recommendations are deterministic rules.
- Do not commit real Supabase secrets.
