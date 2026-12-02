# Implementation Plan: Blog Site Shell

**Branch**: `001-blog-site-shell` | **Date**: 2026-12-02 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-blog-site-shell/spec.md`

## Summary

Replace the Vite starter in `src/` with a sleek, responsive blog shell: shared header (Home, Posts, Profile, theme
toggle) and footer; a landing page with up to 6 featured posts; a paginated Posts page (10 per page) with a "Create new
post" button leading to a placeholder; a Profile page; and a 404 page. Light/dark appearance with a persisted toggle.
All data comes from the dummy json-server on `http://localhost:3000` (configurable). Built only with already-installed
packages; the React Compiler already enabled in `vite.config.ts` handles memoization.

## Technical Context

**Language/Version**: TypeScript ~6.0 (strict, `erasableSyntaxOnly`, `verbatimModuleSyntax`), React 19 with React Compiler

**Primary Dependencies** (all already installed, none added): `@mui/material` 9 + Emotion, `@mui/icons-material`,
`@fontsource/roboto`, `react-router` 8, `@tanstack/react-query` 5, `axios`, `zod` 4, Vite 8

**Storage**: json-server `1.0.0-beta.15` serving `db.json` (`posts`, `comments`, `profile`) on port 3000; theme choice
persisted by MUI in `localStorage`

**Testing**: No test runner installed (constitution Principle II). Verification = `npm run lint`, `npm run build`, and
recorded manual scenarios in [quickstart.md](./quickstart.md)

**Target Platform**: Modern evergreen browsers on mobile, tablet, laptop, and large monitors (320 px to 2560 px)

**Project Type**: Single-page web application (frontend only)

**Performance Goals**: LCP <= 2.5 s, interaction response <= 200 ms, page change <= 1 s, no layout shift from
late-loading content (skeletons reserve space)

**Constraints**: No new npm packages; no authentication; no manual `memo`/`useMemo`/`useCallback`; `db.json` stays
untouched (empty) so all sections must handle loading, empty, and error states

**Scale/Scope**: 5 routes (Home, Posts, New Post placeholder, Profile, 404), ~25 source files

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design._

| Principle                    | Gate                                                                                                 | Status |
| ---------------------------- | ---------------------------------------------------------------------------------------------------- | ------ |
| I. Code Quality              | Strict TS, no `any`; Zod validates API boundary; TanStack Query for server state; lint + build pass  | PASS   |
| II. Testing Standards        | No test runner added; acceptance scenarios verified manually and recorded (quickstart)               | PASS   |
| III. UX Consistency          | MUI theme only; shared Loading/Error/Empty components; WCAG 2.1 AA; responsive; single router layout | PASS   |
| IV. Performance              | Lazy routes; Query caching; per-icon imports; specific font weights; paginated server-side           | PASS   |
| V. Simplicity & Dependencies | Zero new packages; json-server only gets an npm script                                               | PASS   |

Post-design re-check: PASS. No violations, so no Complexity Tracking entries. Zustand is installed but intentionally
unused: MUI `useColorScheme` already persists the theme, and page state is local (spec clarification: not in URL).

## Project Structure

### Documentation (this feature)

```text
specs/001-blog-site-shell/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── json-server-api.md
├── checklists/requirements.md
└── tasks.md             # created later by /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── main.tsx                     # providers + RouterProvider
├── index.css                    # minimal global reset
├── app/
│   ├── router.tsx               # createBrowserRouter, lazy routes, errorElement
│   └── queryClient.ts
├── theme/theme.ts               # light/dark color schemes, typography, overrides
├── lib/apiClient.ts             # axios instance (VITE_API_URL)
├── components/
│   ├── layout/                  # AppLayout, Header, NavLinks, ThemeToggle, Footer
│   └── common/                  # LoadingState, ErrorState, EmptyState, PageHeading
├── features/
│   ├── posts/                   # schemas, api, hooks, PostCard, FeaturedPosts, PostsList
│   └── profile/                 # schemas, api, hooks, ProfileCard
└── pages/                       # HomePage, PostsPage, NewPostPage, ProfilePage, NotFoundPage
```

**Structure Decision**: Single frontend project with feature folders. Starter files (`App.tsx`, `App.css`, unused
assets) are removed. Also touched: `package.json` (`server` script), `README.md` (`VITE_API_URL` note).
