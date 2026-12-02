# Quickstart: Validating the Blog Site Shell

## Prerequisites

- Dependencies already installed (`node_modules` present); install nothing.
- json-server serving `db.json` on port 3000 (`npm run server`; it may already be running).

## Run

```powershell
npm run dev      # Vite dev server
npm run lint     # must pass with zero errors
npm run build    # tsc -b + vite build; must pass
```

Optional: set `VITE_API_URL` to point at another json-server (see [contract](./contracts/json-server-api.md)).

## Scenario A: Empty backend (real `db.json`)

1. Open `/`: header, empty-state in featured section, footer. (US1, FR-004)
2. Open `/posts`: empty state plus "Create new post" button. (US3 #5)
3. Open `/profile`: placeholder message. (US4 #2)
4. Click "Create new post": placeholder "coming soon" page. (FR-007)
5. Open `/unknown`: 404 inside the same layout with a Home link. (FR-010)

## Scenario B: Error state

Restart the dev server with `VITE_API_URL=http://localhost:3999` (an unused port; leave the real json-server running) and reload each page: error message and Retry appear. Restart with the default URL and click Retry: content/empty state appears.

## Scenario C: Seeded data (temporary server, `db.json` untouched)

1. Create a temp db file outside the repo with 14+ posts (more than 6 featured, one without image, one with a very long title) and a profile.
2. Run `npx json-server <tempfile> --port 3001`, then `VITE_API_URL=http://localhost:3001 npm run dev`.
3. Home shows at most 6 featured posts. Posts page shows 10, then 4 on page 2; Previous disabled on page 1, Next disabled on page 2; refresh returns to page 1.
4. Long title wraps/clamps; missing image shows the gradient fallback; profile shows name, avatar, bio.
5. Stop the temporary server and delete the temp file.

## Scenario D: Responsive, theme, accessibility

1. At 320, 768, 1280, 1920, and 2560 px widths: no horizontal scroll; menu collapses below 900 px; grid columns scale 1/2/3/4.
2. Toggle light/dark; reload: choice persists; first visit follows the system setting.
3. Keyboard only: reach nav, theme toggle, pagination, and Create button with visible focus; active nav item is indicated.
4. Check contrast in both themes and LCP <= 2.5 s on the landing page (browser dev tools).
