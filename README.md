# The State Press — Mobile App & Backend

A production-quality React Native news app for The State Press at Arizona State University, backed by a Node.js content normalization API.

## Repository structure

```
/mobile    Expo React Native app (TypeScript, Expo Router)
/server    Express backend API (TypeScript, future SQLite persistence)
/shared    Shared TypeScript types consumed by mobile and server
/tools     Optional Python utilities for scraping/parsing
/docs      Architecture and API documentation
```

## Prerequisites

- **Node.js** >= 18
- **npm** >= 9 (ships with Node 18+)
- **Expo CLI** — installed globally or via `npx expo`
- **iOS Simulator** (macOS) or **Android Emulator** for mobile testing
- **Python 3.10+** (only if using `/tools`)

## Quick start

### 1. Install dependencies

From the repo root:

```bash
npm install
```

This installs all workspaces (`shared`, `server`, `mobile`) via npm workspaces.

### 2. Build shared types

```bash
npm run build:shared
```

### 3. Start the backend

```bash
npm run dev:server
```

The server starts at `http://localhost:4000`. Test it:

```bash
curl http://localhost:4000/health
curl http://localhost:4000/api/v1/articles
curl http://localhost:4000/api/v1/articles/asu-launches-new-sustainability-initiative
```

### 4. Start the mobile app

```bash
npm run dev:mobile
```

This launches the Expo dev server. Press `i` for iOS Simulator or `a` for Android Emulator, or scan the QR code with Expo Go on a physical device.

### 5. Configure the API URL (optional)

By default the mobile app points to `http://localhost:4000`. To use a different backend URL, create `mobile/.env`:

```
EXPO_PUBLIC_API_URL=http://your-machine-ip:4000
```

## API overview

All endpoints are versioned under `/api/v1`.

| Method | Path                       | Description                              |
|--------|----------------------------|------------------------------------------|
| GET    | `/health`                  | Health check                             |
| GET    | `/api/v1/articles`         | List articles (paginated, filterable)    |
| GET    | `/api/v1/articles/:idOrSlug` | Get a single article by ID or slug     |

Query params for `/api/v1/articles`:

- `limit` — page size (1–100, default 20)
- `cursor` — article ID for cursor-based pagination
- `section` — filter by section (`news`, `opinion`, `sports`, `politics`, `culture`, `magazine`, `multimedia`)

See [docs/API.md](docs/API.md) for full details.

## Development workflow

1. Shared types live in `/shared/src` and are imported as `@statepress/shared`.
2. After changing shared types, rebuild with `npm run build:shared`.
3. The server uses `ts-node-dev` for hot-reload during development.
4. The mobile app uses Expo's fast refresh.

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full architecture overview.

## License

Private — The State Press, Arizona State University.
