PNG icon generation and deployment guide

1) PNG icons
- Some platforms prefer PNG icons for PWA install. You can create 192x192 and 512x512 PNGs from the existing SVGs.
- Local conversion (requires ImageMagick):
  - convert public/icon-192.svg -resize 192x192 public/icon-192.png
  - convert public/icon-512.svg -resize 512x512 public/icon-512.png
- Or use an online SVG-to-PNG converter and place images at public/icon-192.png and public/icon-512.png
- After placing PNGs, update public/manifest.json to reference the PNGs (or keep both svg/png entries).

2) Mapbox geocoding
- To use Mapbox (recommended for reliability), create a Mapbox account and get an access token.
- Set environment variable NEXT_PUBLIC_MAPBOX_TOKEN (or MAPBOX_TOKEN) in Vercel or local .env.
- The API endpoint /api/geocode will use Mapbox when the token exists, else fallback to Nominatim.

3) Supabase migration (optional)
- To move from file DB to Supabase:
  - Create a Supabase project, get URL and service role key.
  - Replace API handlers to use @supabase/supabase-js client with SERVICE_KEY for server routes.
  - Update README with DB migration steps and data import (data/db.json -> Supabase tables).

4) Vercel deployment
- Connect repository to Vercel, set framework to Next.js, and add env vars (NEXT_PUBLIC_MAPBOX_TOKEN if used).
- Build command: npm run build
- Ensure public/sw.js is served (Next will copy from public). For next-pwa advanced usage, enable plugin in next.config.js and install next-pwa.

5) Next steps I can do for you
- Generate PNG icons automatically (requires ImageMagick installed on host) — I can attempt conversion here if ImageMagick is available.
- Integrate Supabase client and migrate local DB to Supabase.
- Connect and deploy to Vercel (requires Vercel token or manual connection by you).