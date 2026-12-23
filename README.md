# BACII Score Calculator

A separate Next.js App Router and TypeScript version of the BACII score calculator. The existing Vite project remains in `../bacii_score_tracking`.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The science calculator is at `/` and the social studies calculator is at `/social`.

Set `SITE_URL` to the public HTTPS origin before a production build. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used when `SITE_URL` is not set. Local development falls back to `http://localhost:3000`.

## Production

```bash
npm run build
npm start
```

The calculator UI is in `src/components/ScoreCalculator.tsx`; subject photos are in `public/subjects/`.
