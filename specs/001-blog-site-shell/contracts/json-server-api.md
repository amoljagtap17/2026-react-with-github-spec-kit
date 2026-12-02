# Contract: Backend (json-server) API consumed by the site

Base URL: `VITE_API_URL`, default `http://localhost:3000`. Read-only for this feature. No authentication.

## GET /posts?_page={n}&_per_page=10&_sort=-publishedAt

Paginated posts for the Posts page.

Response `200`:

```json
{
  "first": 1,
  "prev": null,
  "next": 2,
  "last": 2,
  "pages": 2,
  "items": 14,
  "data": [{ "id": "1", "title": "...", "summary": "...", "featured": false }]
}
```

## GET /posts?featured=true&_page=1&_per_page=6&_sort=-publishedAt

Up to 6 featured posts for the landing page. Same response shape; the site uses `data`.

## GET /profile

Singleton profile. Response `200`: `{ "name": "...", "avatarUrl": "...", "bio": "..." }`, or `{}` when no details exist.

## Failure handling

- Network error or non-2xx: the view shows an error message with Retry.
- Empty `data` array or empty profile object: the view shows its empty/placeholder state.
- Response failing Zod validation: treated as an error.

## Not in scope

`POST /posts` (post creation), `/comments`, and post detail endpoints.
