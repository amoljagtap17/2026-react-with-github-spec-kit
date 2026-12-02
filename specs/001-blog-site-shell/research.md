# Research: Blog Site Shell

No `NEEDS CLARIFICATION` items remained after `/speckit-clarify`; the decisions below resolve the technical choices.

## 1. Theming and light/dark toggle

- **Decision**: MUI `createTheme({ cssVariables: true, colorSchemes: { light, dark } })` with `useColorScheme` in a header
  toggle; `ThemeProvider` + `CssBaseline` at the root.
- **Rationale**: MUI persists the mode in `localStorage` and defaults to the system preference, which satisfies FR-015
  with no extra state library and avoids a flash of wrong theme.
- **Alternatives**: Zustand store + manual `localStorage` (more code, flash risk); CSS `prefers-color-scheme` only (no toggle).

## 2. Routing

- **Decision**: `createBrowserRouter` + `RouterProvider` from `react-router`; one layout route (header, `Outlet`, footer);
  pages loaded with the route `lazy` option; `NavLink` for active state; `*` route for 404; `errorElement` for crashes.
- **Rationale**: Meets code-splitting (Principle IV) and a single route structure (Principle III).
- **Alternatives**: `React.lazy` + `Suspense` (equivalent, more boilerplate); framework mode (not installed/needed).

## 3. Data fetching

- **Decision**: One axios instance (`baseURL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'`); TanStack Query
  hooks; Zod schemas parse every response.
- **Rationale**: Configurable address (FR-014), caching, retry, and typed boundaries per constitution.
- **Alternatives**: `fetch` (no shared layer); no validation (violates Principle I).

## 4. json-server pagination and filtering (v1.0.0-beta.15)

- **Decision**: Paginated list: `GET /posts?_page=N&_per_page=10&_sort=-publishedAt`. Featured:
  `GET /posts?featured=true&_page=1&_per_page=6&_sort=-publishedAt`. Both return `{ first, prev, next, last, pages, items,
data }`; use `data` and `pages`. Profile: `GET /profile` (singleton object, `{}` when empty).
- **Rationale**: v1 uses `_page`/`_per_page` (not `_limit`); the same wrapper shape serves both requests.
- **Alternatives**: Client-side slicing (fetches everything; poor scaling). `_limit` (v0 syntax, unsupported).

## 5. Pagination state

- **Decision**: Page number in component state (not URL), per clarification; `placeholderData: keepPreviousData` for smooth
  page changes; clamp to `pages` if the current page becomes out of range.
- **Rationale**: Matches the clarified behavior and edge case; avoids layout flicker.

## 6. Responsive design

- **Decision**: MUI breakpoints (xs 0, sm 600, md 900, lg 1200, xl 1536). Container `maxWidth="xl"`, fluid type via `clamp`,
  card grid 1 / 2 / 3 / 4 columns at xs / sm / md / xl (3 at lg); navigation collapses to a menu below `md`. On monitors
  > = 1920 px content stays capped and centered to preserve line length.
- **Rationale**: Covers mobile, tablet, laptop, monitor as requested with no horizontal scrolling (SC-003).

## 7. Visual style ("sleek, stands out")

- **Decision**: Gradient accent (indigo to pink), glass sticky AppBar, large hero typography, rounded cards with hover
  lift, soft shadows, gradient fallback for posts without images; respects `prefers-reduced-motion`.
- **Rationale**: Distinctive look using theme tokens only (Principle III). Roboto imported per-weight (400/500/700).

## 8. Empty backend data

- **Decision**: `db.json` stays empty; every section implements loading (Skeleton), empty, and error-with-retry states.
  Pagination and the 6-post cap are verified with a temporary seeded json-server on port 3001 (temp file outside the repo).
- **Rationale**: User chose not to seed; keeps repo data untouched.

## 9. Compiler and tooling

- **Decision**: Rely on the existing React Compiler preset; no manual memoization. Add npm script
  `"server": "json-server db.json --port 3000"` (package already present, not in `package.json`; no install).
- **Rationale**: Constitution Principles IV and V.
