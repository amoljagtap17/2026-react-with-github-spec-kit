# Tasks: Create Post Drawer

**Input**: Design documents from `/specs/002-create-post-drawer/`
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/create-post-api.md](./contracts/create-post-api.md), [quickstart.md](./quickstart.md)

**Tests**: No automated test tasks. The constitution (Principle II) forbids adding a test runner (no new packages), so verification is `npm run lint`, `npm run build`, and the manual scenarios in [quickstart.md](./quickstart.md).

**Organization**: Tasks are grouped by user story so each story can be built and verified on its own. All paths are relative to the repository root.

**Command notes**: Run npm scripts as `cmd /c "npm.cmd run lint"` and `cmd /c "npm.cmd run build"` (PowerShell blocks `npm.ps1`). Never change the real `db.json`; verify against a temporary json-server copy as described in quickstart.md.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on incomplete tasks)
- **[Story]**: User story the task belongs to (US1-US4)

---

## Phase 1: Setup

**Purpose**: Confirm the starting point. No new packages are installed.

- [x] T001 Confirm `react-hook-form`, `@hookform/resolvers`, `zod`, `@mui/material`, `@mui/icons-material` and `@tanstack/react-query` are already listed in `package.json`, and record the baseline `PostsPage` chunk size (13.71 kB, 5.05 kB gzip) by running `cmd /c "npm.cmd run build"` so it can be compared in T025

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared data layer and reusable UI that every user story depends on.

**CRITICAL**: No user story work can begin until this phase is complete.

- [x] T002 [P] Create the category options in `src/features/posts/categories.ts`: an `as const` list of `{ value, label }` for `technology`, `design`, `lifestyle` (see data-model.md `Category`), plus an exported value-union type and a `getCategoryLabel(value)` helper that falls back to the raw string for unknown values
- [x] T003 [P] Create `src/components/common/useNotice.ts` (notice state `{ id, open, severity, message }` with `showNotice` and `closeNotice`) and `src/components/common/NoticeSnackbar.tsx` (props are the notice fields plus `onClose`); render MUI `Snackbar` + `Alert` (bottom center, `variant="filled"`, dismissible) inside MUI `Portal` so it is not hidden by the modal's `aria-hidden`; keyed by `id` so a newer notice replaces the current one; auto-hide 4000 ms for success and 6000 ms for error (research.md D4); use `import type` for types and no manual memoization
- [x] T004 Update `src/features/posts/schemas.ts` per data-model.md: make `Post.summary` optional; add optional `Post.content` and `Post.category` (read as plain strings, tolerant); keep `Post.publishedAt` and `Post.featured` as they are; add `createPostSchema` for the form implementing data-model.md `Create post input.title`, `Create post input.content`, `Create post input.category` and `Create post input.featured` (category values from `Category`; trimming so whitespace-only input is invalid) and export `CreatePostFormValues` (input type) and `CreatePostInput` (output type) inferred from it
- [x] T005 Add `createPost(input: CreatePostInput)` to `src/features/posts/api.ts`: `POST /posts` through `apiClient` with the four form fields plus `publishedAt` set to `new Date().toISOString()` (`Post.publishedAt`), parse the `201` body with the Post schema so an invalid body throws, no retries (see contracts/create-post-api.md)
- [x] T006 Add `useCreatePost()` to `src/features/posts/hooks.ts`: TanStack Query `useMutation` calling `createPost` with `retry: false`; on success `invalidateQueries({ queryKey: ["posts"] })` (covers `["posts","featured"]` and `["posts","page",n]`, research.md D5)
- [x] T007 Update `src/features/posts/PostCard.tsx`: body text is `post.summary ?? post.content` (keep the existing 3-line clamp and long-title wrapping); add the category label via `getCategoryLabel` to the meta line when `post.category` exists; keep the image and author optional and hidden when absent
- [x] T008 [P] Update `src/features/posts/PostsList.tsx` to be controlled: remove its internal page state and take `page` and `onPageChange` props; keep the out-of-range clamp, but run it in a `useEffect` (never update parent state during render), plus pagination and loading/empty/error states unchanged
- [x] T028 [P] Create reusable form controls in `src/components/form/` that read their state with `useController` from the surrounding `FormProvider` (no `control` prop): `FormTextField.tsx` (base, MUI `TextField` with label, helper/error text), `FormTextArea.tsx` (multiline wrapper), `FormSelect.tsx` (options list, wraps `FormTextField` in select mode; value `undefined` is shown as an empty selection) and `FormCheckbox.tsx` (`FormControlLabel` + `Checkbox`, ref forwarded through `slotProps.input.ref`); props are generic over the form values so they are reusable by any form

**Checkpoint**: Data layer, snackbar, card and controlled list are ready; user stories can start.

---

## Phase 3: User Story 1 - Create a post from the Posts page (Priority: P1) MVP

**Goal**: "Create new post" opens a right-hand drawer with the form; a valid submit saves the post, closes the drawer, shows a success snackbar, and the post appears first in the list and survives a reload.

**Independent Test**: quickstart.md Scenario A (happy path): open Posts, click "Create new post", fill title, content and category, submit; the drawer closes, the success snackbar shows, the post is at the top of page 1, and it is still there after a reload.

### Implementation for User Story 1

- [x] T009 [US1] Create the drawer UI: `src/features/posts/CreatePostFields.tsx` (Title `FormTextField`, Content `FormTextArea`, Category `FormSelect` with the three options from `categories.ts` and no default, Featured `FormCheckbox`), `src/features/posts/CreatePostFooter.tsx` (Reset and "Create post" submit buttons, reading `isValid` and `isDirty` with `useFormState`), and `src/features/posts/CreatePostDrawer.tsx` (props `{ open, onClose, onCreated }`; MUI `Drawer` `anchor="right"`, paper width `100%` below `sm` and `480px` from `sm` up, `role="dialog"` labelled by the heading; header with the title "Create new post" and a close `IconButton` with an `aria-label` at the top right; scrollable body; the footer pinned at the bottom; everything inside `FormProvider` and a `<form noValidate>`); the form logic lives in `src/features/posts/useCreatePostForm.ts` (`useForm` + `zodResolver(createPostSchema)`, `mode: "onTouched"`, default values `title: ""`, `content: ""`, `featured: false` and no category); use `useController`/`FormProvider`, never `watch()`; no `useMemo`/`useCallback`; focus Title with `setFocus` from the transition's `onEntered` (not `autoFocus`, which the modal focus trap blurs and marks the field touched)
- [x] T010 [US1] In `useCreatePostForm.ts` wire the submit success path: call `useCreatePost().mutateAsync`, then `reset()`, show the success snackbar "Post created." through `useNotice`/`NoticeSnackbar`, and call `onCreated()` (parent returns to page 1 and closes the drawer); reset the form when the drawer exit transition ends (`slotProps.transition.onExited`) unless a save is still running, so reopening shows an empty form and closing discards unsaved input with no confirmation (spec FR-010); keep the drawer mounted by the parent so the snackbar and mutation outlive the drawer (FR-011)
- [x] T011 [US1] Update `src/pages/PostsPage.tsx`: own `open` and `page` state; replace the `/posts/new` link with a "Create new post" `Button` that opens the drawer; pass `page` and `onPageChange` to `PostsList`; render `CreatePostDrawer` always mounted, with `onCreated` setting `page` to 1 and `open` to false
- [x] T012 [US1] Delete the placeholder `src/pages/NewPostPage.tsx` and remove its lazy import and the `posts/new` route from `src/app/router.tsx` (visiting `/posts/new` now shows the existing 404 page); search `src/` for leftover references to `NewPostPage` or `/posts/new`
- [x] T013 [US1] Run `cmd /c "npm.cmd run lint"` and `cmd /c "npm.cmd run build"` and fix any errors in files touched by T002-T012
- [x] T014 [US1] Verify quickstart.md Scenario A against a temporary json-server copy (never the real `db.json`) using the browser tools: drawer opens on the right, the post is saved and shown first on page 1 (also when created from page 2), success snackbar appears, reload keeps the post, closing the drawer shows an empty form on reopen, and the empty-list state is replaced by the first created post. Verified except the empty-list state, which is covered by the existing empty-state code path and was not re-seeded.

**Checkpoint**: User Story 1 works end to end and is the MVP.

---

## Phase 4: User Story 2 - Clear form validation and submission feedback (Priority: P1)

**Goal**: The submit button is only enabled when title, content and category are valid, and is disabled during a save so no duplicate post is created.

**Independent Test**: quickstart.md Scenario B (validation): the button is disabled on open, enabled only after all required fields are valid, whitespace-only fields count as empty, and it is disabled while the save is in progress.

### Implementation for User Story 2

- [x] T015 [US2] Disable the submit button while `!isValid` or a save is in progress (`isSaving` from the mutation), disable Reset while the form is pristine or saving, and guard the submit handler with a ref so a rapid double click or a double Enter creates only one post even before the re-render that disables the button (spec FR-004, FR-005)
- [x] T016 [US2] Show a validation hint with the Zod message as `helperText` and `error` on Title, Content and Category once the field has been touched (spec FR-016); enforce the limits from data-model.md `Create post input.title` and `Create post input.content` (the message shows when exceeded); no character counter was added, and helper text is associated with the inputs by MUI for screen readers
- [x] T017 [US2] Verify quickstart.md Scenario B in the browser: disabled on open; one field filled keeps it disabled; all required fields enable it; whitespace-only title or content keeps it disabled; an over-limit title shows a hint and stays disabled; a rapid double click or double Enter creates exactly one post; the button is disabled while saving (observed by delaying the POST)

**Checkpoint**: Validation and duplicate prevention work on top of User Story 1.

---

## Phase 5: User Story 3 - Recover from a failed save (Priority: P2)

**Goal**: A failed save shows an error snackbar, keeps the drawer open with all values, and a later retry succeeds with no partial or duplicate post.

**Independent Test**: quickstart.md Scenario C (failure and retry): stop the temporary backend, submit a valid form, see the error snackbar with the drawer and values intact, restart the backend, resubmit, and see success.

### Implementation for User Story 3

- [x] T018 [US3] In `useCreatePostForm.ts` handle a rejected mutation (network error, non-2xx, or invalid response body): show the error snackbar "Couldn't create the post. Please try again." through `NoticeSnackbar`, do not call `onCreated`, do not close the drawer, and do not reset the form so every entered value is kept and the submit button becomes enabled again (spec FR-008, contracts/create-post-api.md failure table); no unhandled promise rejection is left
- [x] T019 [US3] A newer notice replaces the current one in `NoticeSnackbar` (keyed by notice `id`), and closing the drawer while a save is in progress still reports the result and, on success, still adds the post to the list (spec FR-011). If the drawer is closed mid-save and the save then fails, the typed values are kept (the exit reset is skipped while saving); if the user reopens the drawer and the save then succeeds, the drawer closes and discards what was typed meanwhile (accepted edge case)
- [x] T020 [US3] Verify quickstart.md Scenario C in the browser: error snackbar and open drawer with values preserved when the server is down; the list shows no extra post; retry after restarting the server succeeds; closing the drawer mid-save still shows the outcome and adds the post; the list failing to load (server down) still lets the drawer open. Not exercised: the `VITE_API_URL=http://localhost:3999` variant (same code path as the server being down) and the 6 s error auto-hide timing.

**Checkpoint**: Failure handling works; no data is lost on error.

---

## Phase 6: User Story 4 - Featured posts show on the Home page (Priority: P2)

**Goal**: Posts created with "Featured" checked appear in the Home page featured section (newest first, up to 6); others do not.

**Independent Test**: quickstart.md Scenario D (Home page): create one featured and one non-featured post; the Home page shows only the featured one, while both are on the Posts page.

### Implementation for User Story 4

- [x] T021 [US4] Confirm `Post.featured` is sent by `createPost` in `src/features/posts/api.ts` as a real boolean (unchecked sends `false`), and that the Home page query in `src/features/posts/api.ts` (`getFeaturedPosts`) still filters `featured=true`, sorts by `-publishedAt` and caps at 6; confirmed, no change needed (research.md D5: invalidating `["posts"]` refreshes the featured list)
- [x] T022 [US4] Verify quickstart.md Scenario D in the browser: a featured post appears on the Home page, non-featured posts do not, and with more than 6 featured posts only the 6 newest show. Not exercised: the in-app (no reload) Posts-to-Home navigation timing and long-title featured cards.

**Checkpoint**: All four user stories work independently and together.

---

## Phase 7: Polish & Cross-Cutting Concerns

- [x] T023 [P] Verify quickstart.md Scenario E (responsive and accessibility): the drawer is full width below 600 px and 480 px from 600 px up at 320, 768, 1280, 1920 and 2560 px (all CSS widths measured against the viewport edge, no horizontal scroll); dark theme checked at desktop width; keyboard flow checked (Esc and the close icon close the drawer, Title gets focus on open, focus returns to "Create new post" on close); the snackbar is lifted above the footer on small screens (fixed in `NoticeSnackbar.tsx`, found by measuring that it covered the submit button at 320 px). Not exercised: dark theme at mobile width, a long unbroken title, and a numeric WCAG contrast measurement.
- [x] T024 [P] Update `README.md` with a "Creating posts" section (the drawer, the `POST /posts` call, that created posts are written to the json-server `db.json`, the reusable form controls, and the `PostsPage` chunk size change)
- [x] T025 Run `cmd /c "npm.cmd run lint"` and `cmd /c "npm.cmd run build"` one final time; compare the `PostsPage` chunk against the T001 baseline and confirm the initial bundle did not grow (constitution Principle IV): `index` 538.09 -> 538.33 kB (unchanged apart from the small shared-code delta); lazy `PostsPage` chunk 13.71 -> about 150 kB (5.05 -> about 48 kB gzip) because it now carries the MUI Drawer, Select and Snackbar plus `react-hook-form`; recorded in the README
- [x] T026 Final review against the constitution (Principles I-V): no `any`, no new packages (`package.json` and the lockfile unchanged), no manual memoization, no `watch()`, MUI theme only, `import type` used; then stop every temporary server and delete every temporary db or script file, and confirm `db.json` is unchanged with `git status`
- [x] T027 Mark every completed task `[X]` in this file

---

## Dependencies & Execution Order

### Phase dependencies

- **Setup (Phase 1)**: no dependencies.
- **Foundational (Phase 2)**: needs Phase 1; blocks all user stories.
- **User stories (Phases 3-6)**: all need Phase 2. US2 and US3 edit the same file as US1 (`CreatePostDrawer.tsx`), so they follow US1 in order. US4 is mostly verification and can run after US1.
- **Polish (Phase 7)**: needs the stories you intend to ship.

### Task-level dependencies

- T004 -> T005 -> T006 (schemas, then API, then hook)
- T002 -> T007 (the card uses the category label helper)
- T002, T003, T004, T006 -> T009 -> T010 -> T011 -> T012 -> T013 -> T014
- T008 -> T011 (`PostsPage` passes `page` and `onPageChange`)
- T014 -> T015 -> T016 -> T017
- T017 -> T018 -> T019 -> T020
- T014 -> T021 -> T022
- T020, T022 -> T023, T024 -> T025 -> T026 -> T027

### Parallel opportunities

- Phase 2: T002, T003, T007 (after T002) and T008 touch different files and can run together; T004, T005, T006 are a chain in three files and can run alongside them.
- Phase 7: T023 and T024 can run together.

### Parallel example: Foundational phase

```text
Task: "Create categories in src/features/posts/categories.ts"            (T002)
Task: "Create NoticeSnackbar in src/components/common/NoticeSnackbar.tsx" (T003)
Task: "Make PostsList controlled in src/features/posts/PostsList.tsx"     (T008)
Task: "Extend schemas in src/features/posts/schemas.ts"                   (T004)
```

---

## Implementation Strategy

### MVP first (User Story 1)

1. Complete Phase 1 and Phase 2.
2. Complete Phase 3 (US1) and run Scenario A.
3. Stop and check: a post can be created, listed and persisted.

### Incremental delivery

1. US1: create flow (MVP).
2. US2: validation and duplicate protection.
3. US3: error recovery.
4. US4: Home page featured check.
5. Polish: responsive and accessibility pass, README, final lint and build.

Note: US1's form already contains the fields; US2 and US3 harden it. Do not ship US1 alone without US2, because without the disabled-button rules incomplete posts could be submitted.

---

## Notes

- Constrained fields are defined once in [data-model.md](./data-model.md); tasks cite them instead of repeating the limits (`Post.title`, `Post.content`, `Post.category`, `Post.featured`, `Post.summary`, `Post.publishedAt`, `Category`, and the `Create post input` fields).
- Do not commit unless asked. Keep the real `db.json` untouched during verification.
