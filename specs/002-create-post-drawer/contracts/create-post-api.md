# Contract: Create post (json-server) and UI behavior

Base URL: `VITE_API_URL`, default `http://localhost:3000`. No authentication. Reads are unchanged from
[feature 001's contract](../../001-blog-site-shell/contracts/json-server-api.md).

## POST /posts

Creates a post. Behavior verified against json-server `1.0.0-beta.15`.

Request headers: `Content-Type: application/json`

Request body:

```json
{
  "title": "My first post",
  "content": "Full body text...",
  "category": "design",
  "featured": true,
  "publishedAt": "2026-12-02T16:40:00.000Z"
}
```

Response `201 Created`: the stored post including the generated string `id`:

```json
{
  "title": "My first post",
  "content": "Full body text...",
  "category": "design",
  "featured": true,
  "publishedAt": "2026-12-02T16:40:00.000Z",
  "id": "es-FnHPQ9mM"
}
```

The app parses the response with the Post schema; a response that fails validation is treated as an error.

## Failure handling

| Situation                          | Result in the UI                                                                         |
| ---------------------------------- | ---------------------------------------------------------------------------------------- |
| Network error / server unreachable | Error snackbar; drawer stays open; values kept; submit enabled again                     |
| Non-2xx (e.g. `500`)               | Same as above                                                                            |
| `201` but invalid response body    | Same as above (no list refresh)                                                          |
| `201` and valid body               | Success snackbar; drawer closes; `["posts"]` queries invalidated; list returns to page 1 |

No retries are made automatically for the create call (a retry could create duplicates); the user retries manually.

## Existing reads affected

- `GET /posts?_page={n}&_per_page=10&_sort=-publishedAt`: now also returns posts that have `content`/`category` and no
  `summary`; new posts sort first.
- `GET /posts?featured=true&_page=1&_per_page=6&_sort=-publishedAt`: includes newly created featured posts (cap 6).

## UI contract: Create new post drawer

| Element                  | Behavior                                                                                        |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| "Create new post" button | Posts page header; opens the drawer; receives focus again when the drawer closes                |
| Drawer                   | Slides from the right; full width below 600 px, 480 px wide above; close icon button with label |
| Title                    | Single-line text field, required, max 120, label "Title"                                        |
| Content                  | Multi-line text area, required, max 5,000, label "Content"                                      |
| Category                 | Select with exactly Technology, Design, Lifestyle; required; no default                         |
| Featured                 | Checkbox, unchecked by default, label "Featured"                                                |
| Submit button            | Label "Create post"; disabled while a required field is blank or a save is in progress          |
| Success snackbar         | "Post created." success style, auto-hides after 4 s, dismissible                                |
| Error snackbar           | "Couldn't create the post. Please try again." error style, auto-hides after 6 s, dismissible    |

## Not in scope

Edit/delete, image upload, author entry, drafts, comments, authentication.
