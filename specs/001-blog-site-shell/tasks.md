---
description: "Task list for Blog Site Shell"
---

# Tasks: Blog Site Shell

**Input**: Design documents from `/specs/001-blog-site-shell/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/json-server-api.md, quickstart.md

**Tests**: Not requested. No test runner is installed (constitution Principle II); verification is lint, build, and the manual scenarios in quickstart.md.

**Organization**: Grouped by user story. **No new npm packages may be installed** (Principle V). Do not add manual `memo`/`useMemo`/`useCallback` (React Compiler is enabled). Use `import type` for types and no enums (`verbatimModuleSyntax`, `erasableSyntaxOnly`). Do not modify `db.json`.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: US1 landing page, US2 navigation, US3 posts, US4 profile

## Phase 1: Setup

- [x] T001 Add the script `"server": "json-server db.json --port 3000"` to `package.json` (package already in node_modules; do not install anything). The existing `"server": "json-server db.json"` script already serves on the default port 3000, so no change was needed.
- [x] T002 [P] Delete starter files `src/App.tsx`, `src/App.css`, `src/assets/react.svg`, `src/assets/vite.svg`, `src/assets/hero.png` and replace `src/index.css` with a minimal global reset (box-sizing, `margin: 0`, no fixed widths); remove any remaining imports of these files
- [x] T003 [P] Update `index.html` title and meta description for the blog; keep `public/favicon.svg`
- [x] T004 [P] Add a "Backend and configuration" section to `README.md`: run `npm run server`, optional `VITE_API_URL` (default `http://localhost:3000`)

---

## Phase 2: Foundational (blocks all user stories)

**Purpose**: Theme, data client, shared state components, base layout, router, providers.

- [x] T005 [P] Create `src/theme/theme.ts`: MUI `createTheme({ cssVariables: true, colorSchemes: { light, dark } })` with indigo-to-pink accent, Roboto (import only weights 400/500/700 from `@fontsource/roboto`), rounded shape, fluid heading sizes via `clamp`, WCAG AA contrast in both schemes, `MuiCard` hover-lift and `prefers-reduced-motion` handling
- [x] T006 [P] Create `src/lib/apiClient.ts`: axios instance with `baseURL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'` per [contracts/json-server-api.md](./contracts/json-server-api.md)
- [x] T007 [P] Create `src/app/queryClient.ts`: shared TanStack `QueryClient` (retry 1, sensible `staleTime`)
- [x] T008 [P] Create `src/components/common/LoadingState.tsx`: MUI `Skeleton` placeholders with a `variant` prop (`cards` | `profile`) that reserve space to avoid layout shift
- [x] T009 [P] Create `src/components/common/ErrorState.tsx`: message plus "Retry" button (`onRetry` prop), `role="alert"`
- [x] T010 [P] Create `src/components/common/EmptyState.tsx`: icon (per-icon import from `@mui/icons-material/...`), title, message, optional action
- [x] T011 [P] Create `src/components/common/PageHeading.tsx`: consistent page title/subtitle block using theme typography
- [x] T012 [P] Create `src/components/layout/Footer.tsx`: semantic `footer` with copyright and brand, theme colors only
- [x] T013 [P] Create `src/components/layout/Header.tsx`: sticky glass `AppBar` with brand link to `/` only (navigation and toggle added in US2)
- [x] T014 Create `src/components/layout/AppLayout.tsx`: `Header`, `Container maxWidth="xl"` main with react-router `Outlet`, `Footer`; footer pinned to bottom on short pages (depends on T012, T013)
- [x] T015 Create `src/app/router.tsx`: `createBrowserRouter` with one layout route using `AppLayout` and no children yet; child routes (lazy) are added by each story (depends on T014)
- [x] T016 Rewrite `src/main.tsx`: `QueryClientProvider`, `ThemeProvider` + `CssBaseline`, `RouterProvider`, `StrictMode` (depends on T005, T007, T015)

**Checkpoint**: `npm run build` passes and the app renders the empty layout.

---

## Phase 3: User Story 1 - Discover featured posts on the landing page (P1) 🎯 MVP

**Goal**: Landing page with header, footer, and up to 6 featured posts with loading/empty/error states.

**Independent Test**: quickstart Scenario A step 1 and Scenario C step 3 (6-post cap).

- [x] T017 [P] [US1] Create `src/features/posts/schemas.ts`: Zod schemas and inferred types for the Post (data-model.md `Post.id`, `Post.title`, `Post.summary`, `Post.imageUrl`, `Post.author`, `Post.publishedAt`, `Post.featured`) and the paginated response (data-model.md "Paginated response (json-server v1)": `data`, `pages`, `prev`, `next`)
- [x] T018 [US1] Create `src/features/posts/api.ts` with `getFeaturedPosts()` calling `GET /posts?featured=true&_page=1&_per_page=6&_sort=-publishedAt`, parsing with the T017 schema and returning `data` (depends on T006, T017)
- [x] T019 [US1] Create `src/features/posts/hooks.ts` with `useFeaturedPosts()` using TanStack Query (depends on T018)
- [x] T020 [P] [US1] Create `src/features/posts/PostCard.tsx`: MUI card showing title and summary (line-clamped), `Post.imageUrl` with theme-gradient fallback when absent, `Post.author` and `Post.publishedAt` (formatted) only when present; `featured` is not shown (depends on T017)
- [x] T021 [US1] Create `src/features/posts/FeaturedPosts.tsx`: responsive grid (1 / 2 / 3 / 4 columns at xs / sm / md / xl; 3 at lg), shows `LoadingState`, `EmptyState`, `ErrorState` with retry (depends on T008, T009, T010, T019, T020)
- [x] T022 [US1] Create `src/pages/HomePage.tsx`: striking hero (gradient headline, short tagline) plus `FeaturedPosts` (depends on T011, T021)
- [x] T023 [US1] Register the lazy index route `/` for `HomePage` in `src/app/router.tsx` (depends on T022)

**Checkpoint**: US1 works independently against an empty and a seeded backend.

---

## Phase 4: User Story 2 - Navigate between pages from any screen (P1)

**Goal**: Header navigation with active state, mobile menu, theme toggle, and a 404 page.

**Independent Test**: quickstart Scenario A step 5 and Scenario D steps 1-3.

- [x] T024 [P] [US2] Create `src/components/layout/NavLinks.tsx`: exactly Home (`/`), Posts (`/posts`), Profile (`/profile`) using `NavLink` with a visible active style and `aria-current`
- [x] T025 [P] [US2] Create `src/components/layout/ThemeToggle.tsx`: `IconButton` using MUI `useColorScheme` (light/dark icons imported individually) with an accessible label; follows the system setting on first visit
- [x] T026 [US2] Update `src/components/layout/Header.tsx`: inline `NavLinks` at `md` and up, hamburger `IconButton` with `Menu`/`Drawer` below `md` (closes on navigation), `ThemeToggle` always visible; header contains only the three links plus the toggle (depends on T013, T024, T025)
- [x] T027 [P] [US2] Create `src/pages/NotFoundPage.tsx`: friendly message and a "Back to Home" link
- [x] T028 [US2] In `src/app/router.tsx` add the `*` route (lazy `NotFoundPage`) inside the layout and an `errorElement` on the layout route using `ErrorState` (depends on T015, T027)

**Checkpoint**: Navigation, theme toggle persistence, and 404 work; `/posts` and `/profile` links resolve once US3/US4 routes exist.

---

## Phase 5: User Story 3 - Browse paginated posts and start a new post (P2)

**Goal**: Posts page with 10 per page, pagination controls, and a "Create new post" button leading to a placeholder.

**Independent Test**: quickstart Scenario A steps 2 and 4, Scenario C step 3.

- [x] T029 [US3] Add `getPostsPage(page)` to `src/features/posts/api.ts` calling `GET /posts?_page={page}&_per_page=10&_sort=-publishedAt` and returning `data` and `pages` (depends on T018)
- [x] T030 [US3] Add `usePostsPage(page)` to `src/features/posts/hooks.ts` with `placeholderData: keepPreviousData` (depends on T019, T029)
- [x] T031 [US3] Create `src/features/posts/PostsList.tsx`: card grid (reuse `PostCard`), MUI `Pagination` with centered, wrapping layout on small screens, prev/next disabled at the edges, current page indicated, page kept in component state (NOT in the URL), page clamped to `pages` when out of range, loading/empty/error states (depends on T020, T030)
- [x] T032 [P] [US3] Create `src/pages/NewPostPage.tsx`: clear "coming soon" placeholder with a link back to Posts
- [x] T033 [US3] Create `src/pages/PostsPage.tsx`: `PageHeading`, prominent "Create new post" button linking to `/posts/new` (visible also when no posts exist), and `PostsList` (depends on T011, T031)
- [x] T034 [US3] Register lazy routes `/posts` and `/posts/new` in `src/app/router.tsx` (depends on T032, T033)

**Checkpoint**: US3 works independently, including empty state.

---

## Phase 6: User Story 4 - View the user profile (P3)

**Goal**: Profile page with a placeholder when details are unavailable.

**Independent Test**: quickstart Scenario A step 3 and Scenario C step 4.

- [x] T035 [P] [US4] Create `src/features/profile/schemas.ts`: Zod schema and type for Profile with all fields optional (data-model.md `Profile.name`, `Profile.avatarUrl`, `Profile.bio`)
- [x] T036 [US4] Create `src/features/profile/api.ts` with `getProfile()` calling `GET /profile` and parsing with the T035 schema (depends on T006, T035)
- [x] T037 [US4] Create `src/features/profile/hooks.ts` with `useProfile()` (depends on T036)
- [x] T038 [P] [US4] Create `src/features/profile/ProfileCard.tsx`: `Profile.avatarUrl` (initials/icon fallback), `Profile.name`, `Profile.bio`; renders `EmptyState`-style placeholder when the profile object is empty (depends on T010, T035)
- [x] T039 [US4] Create `src/pages/ProfilePage.tsx`: `PageHeading` plus `ProfileCard` with `LoadingState` (`profile` variant), `ErrorState` with retry (depends on T008, T009, T037, T038)
- [x] T040 [US4] Register lazy route `/profile` in `src/app/router.tsx` (depends on T039)

**Checkpoint**: All four stories work.

---

## Phase 7: Polish and Cross-Cutting

- [x] T041 [P] Responsive tuning across `src/components/layout/*`, `src/features/**` and `src/pages/*`: no horizontal scroll or overlap from 320 px to 2560 px; content capped and centered on monitors; long titles wrap/clamp; touch targets >= 44 px on mobile
- [x] T042 [P] Accessibility pass: landmarks (`header`, `main`, `nav`, `footer`), accessible names, visible focus rings, heading order, contrast in both themes, skip-to-content link in `AppLayout.tsx`
- [x] T043 Confirm `package.json` dependencies are unchanged (no new packages) and no `any`, commented-out code, or unused files remain
- [x] T044 Run `npm run lint` and `npm run build`; fix all errors
- [x] T045 Run quickstart Scenarios A and B against the real server on port 3000 (empty data); for the error state point `VITE_API_URL` at an unused port such as 3999 instead of stopping the server, and record results in the PR description
- [x] T046 Run quickstart Scenario C with a temporary seeded json-server on port 3001 (temp file outside the repo, deleted afterward) and record results
- [x] T047 Run quickstart Scenario D (widths 320/768/1280/1920/2560, theme persistence, keyboard) and check landing-page LCP <= 2.5 s; record results

---

## Dependencies and Execution Order

- Phase 1 has no dependencies; Phase 2 follows and blocks all stories.
- US1 (Phase 3) and US2 (Phase 4) are both P1; after Phase 2 they can proceed in parallel, with the only shared file being `src/app/router.tsx` and `Header.tsx` (apply router edits sequentially).
- US3 depends on Phase 2 and on US1's `api.ts`/`hooks.ts`/`PostCard.tsx` (T018, T019, T020).
- US4 depends only on Phase 2.
- Polish depends on all stories.

## Parallel Examples

- Phase 2: T005 to T013 touch different files and can run together.
- US1: T017 and T020 in parallel, then T018 to T019 sequentially.
- US2: T024, T025, T027 in parallel.
- US4 can be built alongside US3 (separate feature folder and page).

## Implementation Strategy

- **MVP**: Phases 1 to 3 (US1) deliver a presentable landing page; add US2 next so the site is navigable.
- Deliver US3 then US4 incrementally, verifying each checkpoint with the quickstart scenarios.
- Finish with Phase 7 before merging.
