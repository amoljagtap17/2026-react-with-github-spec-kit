# Implementation Plan: Create Post Drawer

**Branch**: `002-create-post-drawer` (no git branch created; repo is on `master`) | **Date**: 2026-12-02 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-create-post-drawer/spec.md`

## Summary

On the Posts page, "Create new post" opens a right-hand MUI `Drawer` containing a validated form (title, content,
category select with 3 options, featured checkbox, submit). Submitting saves the post to the json-server backend with
`POST /posts`; on success the drawer closes, a success snackbar shows, and the post lists refresh so the new post appears
first on the Posts page and (when featured) on the Home page. On failure an error snackbar shows and the drawer stays
open with all values kept. The submit button is disabled while required fields are blank or a save is in progress. The
old `/posts/new` placeholder page is removed. Built only with already-installed packages (`react-hook-form`,
`@hookform/resolvers`, `zod`, MUI, TanStack Query).

## Technical Context

**Language/Version**: TypeScript ~6.0 (strict, `erasableSyntaxOnly`, `verbatimModuleSyntax`), React 19 with React Compiler

**Primary Dependencies** (all already installed, none added): `@mui/material` 9 (Drawer, TextField, Checkbox,
Snackbar, Alert), `@mui/icons-material`, `react-hook-form` 7, `@hookform/resolvers` 7, `zod` 4,
`@tanstack/react-query` 5, `axios`, `react-router` 8

**Storage**: json-server `1.0.0-beta.15` on port 3000; `POST /posts` appends to `db.json` (see
[contracts/create-post-api.md](./contracts/create-post-api.md)). Verified on a throwaway server: `201` with generated
string `id`.

**Testing**: No test runner (constitution Principle II). Verification = `npm run lint`, `npm run build`, and recorded
manual scenarios in [quickstart.md](./quickstart.md)

**Target Platform**: Modern evergreen browsers, 320 px to 2560 px

**Project Type**: Single-page web application (frontend only)

**Performance Goals**: Drawer opens and field input respond <= 200 ms; new post visible in list <= 2 s after a
successful save; no layout shift; no growth of the initial bundle

**Constraints**: No new npm packages; no authentication; no manual `memo`/`useMemo`/`useCallback`; avoid `watch()` from
react-hook-form (React Compiler incompatibility); the user's real `db.json` must not be modified by automated
verification (use a temporary server)

**Scale/Scope**: 1 new feature component group (~4 new files), ~5 edited files, 1 file deleted

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design._

| Principle                    | Gate                                                                                                                                                                                             | Status |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| I. Code Quality              | Strict TS, no `any`; Zod schema validates form input and API response; react-hook-form + Zod for the form; TanStack Query mutation; lint + build pass                                            | PASS   |
| II. Testing Standards        | No test runner added; every acceptance scenario (incl. validation, error, retry, in-flight close) verified manually and recorded                                                                 | PASS   |
| III. UX Consistency          | MUI components + theme only; inline Zod messages; submit disabled while pending; consistent "Create new post" wording; keyboard, focus return, WCAG AA, responsive (full-width drawer on mobile) | PASS   |
| IV. Performance              | Code lives in the already lazy `/posts` chunk (initial bundle unchanged); single `["posts"]` cache invalidation; per-icon imports; no manual memoization                                         | PASS   |
| V. Simplicity & Dependencies | Zero new packages; no optimistic updates, no global store; drawer/snackbar state kept local to the Posts page                                                                                    | PASS   |

Post-design re-check: PASS. No violations, so no Complexity Tracking entries. Principle I lists Zustand for client
state; the drawer-open flag, current page, and snackbar notice are transient, single-page UI state, so local
`useState` is the simpler fit (same reasoning as feature 001). Superseded: feature 001's placeholder
`/posts/new` page (001 FR-007) is replaced by this drawer.

## Project Structure

### Documentation (this feature)

```text
specs/002-create-post-drawer/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── create-post-api.md
├── checklists/requirements.md
└── tasks.md             # created later by /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── app/router.tsx                         # EDIT: remove /posts/new route
├── components/common/
│   └── NoticeSnackbar.tsx                 # NEW: success/error snackbar (Portal, Alert, auto-hide)
├── features/posts/
│   ├── categories.ts                      # NEW: the 3 category options (value + label)
│   ├── schemas.ts                         # EDIT: summary optional; add content, category; createPostSchema
│   ├── api.ts                             # EDIT: add createPost()
│   ├── hooks.ts                           # EDIT: add useCreatePost() (invalidates ["posts"])
│   ├── CreatePostDrawer.tsx               # NEW: Drawer + form + submit/error handling + snackbar
│   ├── PostCard.tsx                       # EDIT: body = summary ?? content; show category label
│   └── PostsList.tsx                      # EDIT: controlled `page` / `onPageChange` props
└── pages/
    ├── PostsPage.tsx                      # EDIT: button opens drawer; owns `open` and `page`
    └── NewPostPage.tsx                    # DELETE: placeholder superseded
```

**Structure Decision**: Extend the existing `features/posts` folder; no new top-level folders. `PostsPage` owns `open`
and `page` state so a successful save can both close the drawer and return the list to page 1. `CreatePostDrawer`
stays mounted (the Drawer content is what mounts/unmounts), so the form state and the in-flight mutation survive the
drawer closing (FR-011).
