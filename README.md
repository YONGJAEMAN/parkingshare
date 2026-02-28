ParkingShare — Mobile PWA Prototype (Auckland CBD Pilot)

Overview
This is a mobile-first Next.js prototype for the ParkingShare pilot. It supports host registration, spot listings, booking flow (local JSON DB), simple geocoding via OpenStreetMap, and PWA basics (manifest + service worker).

Quick start (local)
1. cd parkingshare
2. Install dependencies
   npm install
3. Run dev server
   npm run dev
4. Open http://localhost:3001 (or the port shown by Next) on a mobile device or simulator

APIs
- GET/POST /api/hosts
- GET/POST /api/spots
- GET/POST /api/bookings
- GET /api/geocode?q=ADDRESS (uses Nominatim OpenStreetMap)

Notes
- Data persistence: a simple file DB at data/db.json (suitable for local testing). For production, migrate to Supabase/Postgres.
- Map: OpenStreetMap iframe used for demo. Replace with Mapbox/Leaflet for interactive maps.
- Payments: not integrated yet. Stripe integration planned in later phase.

PWA
- manifest.json and sw.js are included. The service worker uses a simple cache strategy suitable for prototype. For production, consider next-pwa or Workbox for advanced caching.

Vercel deployment
- vercel.json provided; connect this repository to Vercel and set build command "npm run build". The project uses next-pwa; ensure environment supports building.

Next recommended steps
1. (A) Add PNG icons (192/512) for wider PWA compatibility — already created an SVG.
2. (B) Service worker improvements (workbox/next-pwa) — next-pwa is added to package.json for production builds.
3. (C) Geocoding stability: switch to Mapbox/OpenCage if you need quotas/reliability.
4. (D) DB upgrade: migrate to Supabase/Postgres and enable authentication.

Contact
pilot@parkingshare.example
