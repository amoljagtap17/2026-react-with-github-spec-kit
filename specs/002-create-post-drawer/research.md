# Research: Create Post Drawer

No `NEEDS CLARIFICATION` items remained after the spec; this records the design decisions and the one backend behavior
that was verified empirically.

## D1. Backend create behavior (verified)

- **Decision**: Create with `POST /posts` and a JSON body; use the `201` response body as the created post.
- **Evidence**: On a throwaway json-server (port 3002, temp db outside the repo, since removed) `POST /posts` returned
  `201 Created` with the body plus a generated string `id`; CORS allows `POST` and the `content-type` header; the new
  post sorted first in `GET /posts?_sort=-publishedAt` and appeared in `GET /posts?featured=true`; malformed input
  returns `500` (a usable failure path). json-server does no validation, so the app validates.
- **Rationale**: Matches the existing client and requires no backend change; `db.json` is only changed by real user
  actions, never by verification.
- **Alternatives**: Client-generated ids (unnecessary, server generates one); PUT/PATCH (not creation).

## D2. Where the mutation and form live

- **Decision**: `CreatePostDrawer` is always mounted by `PostsPage` and owns `useForm`, the `useCreatePost` mutation,
  and the snackbar. Only the Drawer's content mounts/unmounts. `PostsPage` owns `open` and `page`.
- **Rationale**: FR-011 requires a save to finish and be reported even if the drawer is closed mid-save; FR-008
  requires values to survive a failed save. A mounted owner satisfies both without a global store. Form is reset when
  the drawer's exit transition ends (`onExited`) so reopening shows an empty form (FR-010) without a visual flash.
- **Alternatives**: Form inside drawer content (loses state/snackbar on close); global Zustand store (more code, not
  needed for single-page UI state).

## D3. Form and validation

- **Decision**: `react-hook-form` with `zodResolver`, mode `onTouched`. Schema: title `trim().min(1).max(120)`,
  content `trim().min(1).max(5000)`, category one of the 3 values (initial value empty, so it fails until chosen),
  featured boolean (default `false`). Submit `disabled` = `!formState.isValid || isSubmitting || mutation pending`.
  Inline helper text shows the Zod message once a field has been touched (FR-016).
- **Rationale**: Constitution Principle I and III mandate react-hook-form + Zod and disabled-while-pending. `trim()`
  makes whitespace-only input count as empty (FR-004) and stores trimmed text.
- **Caveat**: Do not use `watch()` (flagged as incompatible with React Compiler by the installed
  `eslint-plugin-react-hooks`); read `formState` or use `Controller`/`useWatch` if a live value is needed.
- **Alternatives**: Hand-rolled controlled state (duplicates validation); `mode: "onChange"` (shows errors before the
  user leaves a field).

## D4. Snackbars

- **Decision**: One reusable `NoticeSnackbar` using MUI `Snackbar` + `Alert` (`severity` success or error), bottom
  center, auto-hide 4 s (success) and 6 s (error), dismissible, rendered inside MUI `Portal`. A new notice replaces the
  current one.
- **Rationale**: When a MUI modal Drawer is open, MUI marks the other children of `<body>` (including `#root`) as
  `aria-hidden`; a snackbar rendered inside `#root` would not be announced. A portal to `<body>` avoids this, so the
  error message is announced while the drawer is still open. Snackbar z-index is above Drawer, so it is visible.
- **Alternatives**: Inline `Alert` inside the drawer (spec explicitly asks for snackbars); global notification store
  (overkill).

## D5. Refreshing lists after create

- **Decision**: On success, `invalidateQueries({ queryKey: ["posts"] })` (prefix match covers `["posts","page",n]` and
  `["posts","featured"]`), then `PostsPage` sets `page` to 1 and closes the drawer. No optimistic insert.
- **Rationale**: Newest-first sort means a new post belongs on page 1 (spec edge case). Waiting for the server result
  prevents phantom or duplicate posts on failure (US3 #4) and still meets the 2 s goal. Invalidation also marks the
  Home page's featured query stale so it refetches on next visit (FR-012, SC-008) with the existing 6-item cap.
- **Alternatives**: Optimistic update (needs rollback and id reconciliation); manual `setQueryData` per page (fragile
  with pagination).

## D6. Post model changes

- **Decision**: `summary` becomes optional; add optional `content` and `category` (read as a string, labelled via
  lookup with raw-value fallback). `PostCard` shows `summary ?? content` (already line-clamped to 3 lines, giving the
  "short excerpt" of the spec) and appends the category label to the meta line. Creation date is stored as an ISO
  timestamp in `publishedAt` (sorts correctly alongside existing date-only values).
- **Rationale**: Existing seeded posts and new posts must both parse; a strict category enum on read would make one
  unknown value break the whole list.
- **Alternatives**: Separate `excerpt` field written on create (redundant data).

## D7. Drawer layout and accessibility

- **Decision**: MUI `Drawer` (`anchor="right"`, temporary). Paper width `100%` below `sm`, `480px` from `sm` up;
  header with title and a close `IconButton` (aria-label); form fields stacked with a sticky-style action row at the
  bottom; title field `autoFocus`. The MUI modal traps focus and restores it to the "Create new post" button on close.
- **Rationale**: Meets FR-001, FR-010, FR-015 using only theme-based components; works from 320 px to 2560 px.
- **Alternatives**: Router-driven drawer route (conflicts with the clarified "no URL state" approach and adds routing
  complexity).

## D8. Placeholder route removal

- **Decision**: Delete `NewPostPage` and the `posts/new` route; the button becomes an `onClick` button. Direct visits to
  `/posts/new` fall through to the 404 page.
- **Rationale**: FR-017; keeping dead code violates Principle I.

## D9. Performance

- **Decision**: No extra lazy boundary; the new code ships in the existing lazy `/posts` route chunk. Record the
  `PostsPage` chunk size before/after in the PR (baseline 13.74 kB, 5.06 kB gzip).
- **Rationale**: Initial bundle does not grow (Principle IV); react-hook-form is small, Zod is already shared.
