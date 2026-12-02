# Data Model: Blog Site Shell

Validated with Zod at the API boundary; types are inferred from the schemas.

## Post

| Field         | Type             | Required | Notes                                                |
| ------------- | ---------------- | -------- | ---------------------------------------------------- |
| `id`          | string or number | yes      | json-server identifier                               |
| `title`       | string           | yes      | long titles wrap/clamp in cards                      |
| `summary`     | string           | yes      | clamped to a few lines in cards                      |
| `imageUrl`    | string (URL)     | no       | gradient fallback when missing                       |
| `author`      | string           | no       | omitted from the card when absent                    |
| `publishedAt` | ISO date string  | no       | formatted for display; used for sorting              |
| `featured`    | boolean          | no       | defaults to `false`; featured list filters on `true` |

## Profile

Singleton object at `/profile`. All fields optional; an empty object means "details unavailable" (placeholder shown).

| Field       | Type         | Notes                  |
| ----------- | ------------ | ---------------------- |
| `name`      | string       | display name           |
| `avatarUrl` | string (URL) | initials/icon fallback |
| `bio`       | string       | short biography        |

## Paginated response (json-server v1)

`{ first, prev, next, last, pages, items, data }` where `data` is the `Post[]` for the page, `pages` is the total page
count, and `prev`/`next` are `null` at the edges (drives disabled controls).

## UI state (not persisted by the app)

- **Posts page number**: component state, starts at 1, clamped to `[1, pages]`.
- **Appearance mode** (`light` | `dark` | `system`): managed and persisted by MUI in `localStorage`.

## State transitions per async view

`loading` -> (`success` with data | `empty` | `error`); `error` -> retry -> `loading`.
