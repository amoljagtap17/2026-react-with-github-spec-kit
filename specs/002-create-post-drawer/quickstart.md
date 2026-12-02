# Quickstart: Validating Create Post Drawer

## Prerequisites

- Dependencies already installed; install nothing.
- Feature 001 in place (Home, Posts, Profile pages).
- Do **not** create test posts in the real `db.json` unless you want them; use the temporary server below for
  repeatable checks.

## Run

```powershell
npm run dev      # Vite dev server
npm run lint     # must pass with zero errors
npm run build    # tsc -b + vite build; must pass; note the PostsPage chunk size
```

## Temporary seeded backend (keeps `db.json` untouched)

1. Create a temp db file outside the repo (for example in `$env:TEMP`) with a few posts (some featured, some not, with
   `summary`, no `content`/`category`), `comments: []`, and a `profile`.
2. Start it: `node node_modules\json-server\lib\bin.js <tempfile> --port 3001`
3. Start the app against it: set `VITE_API_URL=http://localhost:3001`, then `npm run dev`.
4. When finished, stop both servers and delete the temp file.

## Scenario A: Happy path (US1, FR-001, FR-006, FR-007, FR-013)

1. Open `/posts`, click **Create new post**: a drawer slides in from the right with empty Title, Content, Category,
   unchecked Featured, and a disabled **Create post** button.
2. Fill all required fields, choose a category, submit: drawer closes, success snackbar appears, the new post is the
   first card in the list (no reload). Open `/posts` again after a full reload: still there.
3. Reopen the drawer: the form is empty. Close it with the X and with Escape without submitting: nothing is added.
4. Go to page 2 of the list (13+ posts), create another post: the list returns to page 1 showing it first.

## Scenario B: Validation and submitting state (US2, FR-004, FR-005, FR-016)

1. Fresh drawer: submit disabled. Fill one field at a time: stays disabled until title, content, and category are all
   set; enabled afterward. Clear any field: disabled again.
2. Enter only spaces in Title or Content: treated as empty, submit stays disabled, inline message shown after leaving
   the field.
3. Type 121 characters in Title (or 5,001 in Content): inline error, submit disabled.
4. Slow the network (dev tools throttling) and submit: button is disabled while pending; click repeatedly: exactly
   one post created.
5. Submit, then immediately close the drawer: the outcome snackbar still appears and a successful post still shows up
   in the list (FR-011).

## Scenario C: Failure and retry (US3, FR-008, SC-005)

1. With the temporary server running and the drawer filled in, stop the temporary server, then submit: error snackbar
   appears, drawer stays open, all values still present, submit enabled again, list unchanged.
2. Restart the temporary server on port 3001, submit again: success snackbar, drawer closes, post appears once.
3. Point `VITE_API_URL` at an unused port (e.g. 3999): the list shows its error state but **Create new post** still
   opens the form, and submitting shows the error snackbar.

## Scenario D: Home page featured posts (US4, FR-012, SC-008)

1. Create one post with **Featured** checked and one without. Open `/`: only the featured one appears, first in the
   list. Both appear on `/posts`.
2. With 6 featured posts already present, create another featured post: Home shows the 6 most recent (new one first).

## Scenario E: Responsive, themes, accessibility (FR-015, SC-007)

1. At 320, 768, 1280, 1920, and 2560 px: drawer is full width on mobile and a 480 px side panel above; no horizontal
   scroll or overlap; Create button and form remain usable.
2. Light and dark themes: drawer, fields, helper text, and both snackbars are readable (contrast AA).
3. Keyboard only: Tab into the drawer (focus starts on Title), reach every field, Close, and Submit; Escape closes;
   focus returns to **Create new post**. Error snackbar is announced by a screen reader while the drawer is open
   (role `alert`).
4. Confirm `/posts/new` now shows the 404 page.

## Recording results

Record steps and observed results for each scenario in the PR description (constitution Principle II), plus the
`PostsPage` chunk size before/after.
