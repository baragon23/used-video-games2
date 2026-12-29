# Catalog and search indexing

The canonical origin is https://www.usedvideo.games. Change `origin` in `lib/catalog.ts` if the production hostname changes. Serve this app with a Next.js server supporting Proxy and server rendering.

## Routes and refreshes

- The home page, console pages, populated letter pages, robots.txt and XML sitemaps are generated at build time. Rebuild after catalog changes.
- Game pages render on demand. A shared Next.js data cache groups requests into 15-minute UTC windows per title and platform. No catalog-wide eBay requests run during the build. Monitor API usage because even one visit per title can exhaust a daily allowance.
- eBay uses server variables `EBAY_CLIENT_ID` and `EBAY_CLIENT_SECRET`.
- Each comparison samples up to 100 fixed-price eBay US results. Title and platform checks remove likely mismatches. These are heuristics and can miss listings or include incorrect ones. Only used listings with known USD shipping enter the used average. The page shows the observation time, sample size and separate totals by condition. The legacy API endpoint remains available but the page does not call it.

## Maintaining URLs

Use stable platform slugs and game IDs. A second game with the same slug receives an ID suffix. Preserve the order of colliding records to keep those URLs stable. The Switch 2 index currently uses its featured list only. When a dedicated catalog becomes available, change its ID in `lib/platforms.tsx` and remove the special case in `lib/catalog.ts`.

## Verification

Run `npm run lint`, `npm run build`, then `node test/seo.mjs` and `node test/prices.mjs` using Node 24. The SEO check starts a temporary local production server with mocked eBay responses on port 34987 and checks sitemap coverage, redirects, metadata and 404 responses.

After deployment, submit https://www.usedvideo.games/sitemap.xml in Search Console. Inspect one console, letter and game URL and monitor indexing and API usage.

