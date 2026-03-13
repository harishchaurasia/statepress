# Mobile App — Technical Notes

## Navigation (Expo Router)

The app uses file-based routing via Expo Router v4:

- `app/_layout.tsx` — Root layout. Wraps the app in providers (SafeArea, GestureHandler, QueryClient, Theme).
- `app/index.tsx` — Home feed screen.
- `app/(app)/_layout.tsx` — Nested group layout for article detail and future sub-screens.
- `app/(app)/article/[slug].tsx` — Article detail screen, resolved by slug.

## State management

| Concern               | Solution                                |
|------------------------|-----------------------------------------|
| Server state (articles)| TanStack Query (fetch, cache, revalidate)|
| UI theme               | React Context (`ThemeProvider`)          |
| Bookmarks              | Zustand + MMKV persistence              |
| Future notification prefs | Zustand + MMKV                       |

## Theming

Design tokens are defined in `src/theme/tokens.ts`:

- **Palette**: ASU maroon (`#8C1D40`), gold (`#FFC627`), neutral grays, pure black/white.
- **Spacing scale**: `xs` (4) through `xxxl` (48).
- **Typography scale**: `xs` (11) through `headline` (28).
- **Border radii**: `sm` (4) through `full` (9999).

Light and dark theme objects in `src/theme/theme.ts` map these tokens to semantic color roles (`background`, `textPrimary`, `accent`, etc.).

The `ThemeProvider` automatically follows the system color scheme via `useColorScheme()`.

## Components

- `ScreenContainer` — Safe-area-aware layout wrapper with background color.
- `ArticleCard` — Feed card displaying title, excerpt, section badge, timestamp, hero thumbnail, and bookmark toggle.
- `ArticleList` — FlatList wrapper with loading, error, and empty states.
- `SectionBadge` — Uppercase section label in accent color.
- `BookmarkButton` — Toggle button wired to the Zustand saved articles store.

## API client

`src/api/client.ts` provides a typed API client using `fetch`. Base URL is configured via the `EXPO_PUBLIC_API_URL` environment variable (defaults to `http://localhost:4000`).

During the initial development phase, mock data in `src/api/mockData.ts` is used directly in screens. The API client is ready for integration once the backend is live.

## Offline strategy (planned)

- TanStack Query with MMKV-backed persistent cache for recently viewed articles.
- Saved/bookmarked articles stored in Zustand with MMKV, available fully offline.
