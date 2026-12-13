# Banupriya Krishnan — Digital Business Card

Static Next.js (App Router) site. Exports to `out/` and can be hosted free on Vercel or Netlify.

## Edit content
All text, phone, email, links and the site URL live in **`lib/siteConfig.ts`**.
After deploying, set `SITE_URL` to your real domain. The QR code, canonical URL, Open Graph tags and Share link all read from it.

## Commands
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export -> out/
npm start        # preview out/ locally
```

## Deploy
- **Vercel:** import the folder or repo. No settings needed (`vercel.json` sets PNG headers for the OG images).
- **Netlify:** `netlify.toml` builds with `npm run build` and publishes `out/`. `public/_headers` sets image content types.

## Performance notes
The page ships **no framework JavaScript**. `npm run build` runs `scripts/strip-runtime.mjs` after
`next build`, which removes Next.js/React runtime scripts from the exported HTML (nothing on the page
needs hydration). Save Contact and Share are powered by a ~2 KB inline script (`lib/cardScript.ts`,
inlined by `components/CardScript.tsx`). If you ever add a React client component (`'use client'`)
that needs state, remove the strip step from the `build` script.
