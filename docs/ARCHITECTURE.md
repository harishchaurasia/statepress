# Architecture

## Overview

The State Press app follows a clean separation between the mobile client and the backend API. The backend acts as a **content normalization layer** — it ingests articles from the State Press website/CMS, normalizes them into a strict schema, deduplicates, persists, and exposes a clean JSON API. The mobile app consumes only the normalized API and never depends directly on raw website HTML.

## System diagram

```
┌─────────────┐         ┌─────────────┐         ┌──────────────┐
│  State Press │  poll/  │   Backend   │  JSON   │  Mobile App  │
│  Website/CMS │──────→│   (Express)  │◄──────→│  (Expo / RN)  │
└─────────────┘  ingest  │             │   API   └──────────────┘
                         │  ┌───────┐  │
                         │  │SQLite │  │
                         │  └───────┘  │
                         │             │
                         │  Firebase   │──push──→ User Devices
                         └─────────────┘
```

## Data flow

1. **Content Ingestion** — A scheduled poller in the backend fetches new content from the State Press site, parses it, and normalizes it into the `Article` schema defined in `@statepress/shared`.
2. **Deduplication** — Articles are deduped by `canonicalUrl` and `slug` before being persisted.
3. **Persistence** — Articles are stored in SQLite (MVP) with the schema structured for a seamless PostgreSQL migration later.
4. **API** — The Express server exposes RESTful endpoints under `/api/v1` for listing and retrieving articles.
5. **Push Notifications** — When new articles are persisted, the backend uses Firebase Admin SDK to send push notifications to devices that have opted in.
6. **Mobile Consumption** — The React Native app uses TanStack Query to fetch and cache articles from the API. Zustand + MMKV handle local state (bookmarks, preferences).

## Key design decisions

- **Shared types package** (`@statepress/shared`) — Ensures the backend API responses and mobile API client use identical TypeScript types, preventing drift.
- **Cursor-based pagination** — More resilient than offset pagination for feeds where new content appears frequently.
- **Structured body blocks** — Article body is a discriminated union of block types (`paragraph`, `image`, `quote`, `heading`, `embed`, `list`), allowing the mobile app to render content with native components rather than a web view.
- **Theme system** — Design tokens and light/dark theme objects are defined centrally, making branding changes straightforward.
- **MMKV for persistence** — Faster than AsyncStorage for key-value storage; used for Zustand persistence (bookmarks) and future offline caching.

## Directory layout

```
/
├── shared/src/         Shared TypeScript types and API contracts
│   ├── article.ts      Normalized Article schema
│   ├── api.ts          Request/response types for all endpoints
│   └── index.ts        Barrel export
├── server/src/         Express backend
│   ├── config/         Environment configuration
│   ├── routes/         Route handlers
│   ├── services/       Business logic (article service, future poller)
│   ├── models/         Database models (future SQLite integration)
│   └── utils/          Error handling, helpers
├── mobile/
│   ├── app/            Expo Router screens and layouts
│   └── src/
│       ├── api/        API client and mock data
│       ├── components/ Reusable UI components
│       ├── hooks/      Custom hooks
│       ├── providers/  Context providers (theme, query client)
│       ├── store/      Zustand stores
│       ├── theme/      Design tokens and theme definitions
│       └── utils/      Utility functions
├── tools/              Python scraping/parsing utilities
└── docs/               Documentation
```
