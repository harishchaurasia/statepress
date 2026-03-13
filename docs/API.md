# API Reference

Base URL: `http://localhost:4000` (development)

All endpoints are versioned under `/api/v1`.

---

## Health check

```
GET /health
```

**Response** `200`

```json
{
  "status": "ok",
  "timestamp": "2026-03-12T08:00:00.000Z"
}
```

---

## List articles

```
GET /api/v1/articles
```

Returns a paginated list of article summaries.

### Query parameters

| Param     | Type   | Default | Description                                    |
|-----------|--------|---------|------------------------------------------------|
| `limit`   | number | 20      | Page size (1–100)                              |
| `cursor`  | string | —       | Article ID to paginate after                   |
| `section` | string | —       | Filter by section key (e.g. `news`, `sports`)  |

### Response `200`

```json
{
  "data": [
    {
      "id": "1",
      "slug": "asu-launches-new-sustainability-initiative",
      "title": "ASU Launches New Sustainability Initiative",
      "excerpt": "Arizona State University announced...",
      "authors": [{ "name": "Maria Gonzalez", "slug": "maria-gonzalez" }],
      "section": "news",
      "publishedAt": "2026-03-12T08:00:00Z",
      "heroImage": {
        "url": "https://...",
        "alt": "ASU campus aerial view"
      },
      "tags": ["sustainability", "campus", "energy"]
    }
  ],
  "nextCursor": "1",
  "hasMore": true
}
```

### Error responses

- `400` — Invalid query parameters

```json
{
  "error": {
    "code": "INVALID_PARAMS",
    "message": "Validation error details..."
  }
}
```

---

## Get article by ID or slug

```
GET /api/v1/articles/:idOrSlug
```

Returns a full article including body content.

### Path parameters

| Param       | Type   | Description                 |
|-------------|--------|-----------------------------|
| `idOrSlug`  | string | Article ID or URL-safe slug |

### Response `200`

```json
{
  "article": {
    "id": "1",
    "slug": "asu-launches-new-sustainability-initiative",
    "title": "ASU Launches New Sustainability Initiative",
    "subtitle": "University aims for carbon neutrality by 2030",
    "excerpt": "...",
    "authors": [...],
    "section": "news",
    "publishedAt": "2026-03-12T08:00:00Z",
    "heroImage": { ... },
    "body": [
      { "type": "paragraph", "html": "<p>...</p>" },
      { "type": "quote", "text": "...", "attribution": "..." }
    ],
    "tags": ["sustainability", "campus", "energy"],
    "canonicalUrl": "https://statepress.com/article/..."
  }
}
```

### Error responses

- `404` — Article not found

```json
{
  "error": {
    "code": "ARTICLE_NOT_FOUND",
    "message": "Article not found"
  }
}
```

---

## Sections (planned)

```
GET /api/v1/sections
```

Returns available section metadata.

### Available sections

| Key          | Label       |
|--------------|-------------|
| `news`       | News        |
| `opinion`    | Opinion     |
| `sports`     | Sports      |
| `politics`   | Politics    |
| `culture`    | Culture     |
| `magazine`   | Magazine    |
| `multimedia` | Multimedia  |

---

## Error format

All error responses follow a consistent shape:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable description"
  }
}
```

Standard codes:
- `INVALID_PARAMS` — Request validation failed
- `ARTICLE_NOT_FOUND` — Article does not exist
- `NOT_FOUND` — Route does not exist
- `INTERNAL_ERROR` — Unexpected server error
