import type {
  GetArticlesParams,
  GetArticlesResponse,
  GetArticleResponse,
  GetSectionsResponse,
  SearchArticlesParams,
  SearchArticlesResponse,
} from '@statepress/shared';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    const message = body?.error?.message ?? `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}

function toQueryString(params: Record<string, string | number | undefined>): string {
  const entries = Object.entries(params).filter(
    (pair): pair is [string, string | number] => pair[1] !== undefined,
  );
  if (entries.length === 0) return '';
  return '?' + new URLSearchParams(entries.map(([k, v]) => [k, String(v)])).toString();
}

export const api = {
  getArticles(params: GetArticlesParams = {}): Promise<GetArticlesResponse> {
    const qs = toQueryString(params as Record<string, string | number | undefined>);
    return request(`/api/v1/articles${qs}`);
  },

  getArticle(idOrSlug: string): Promise<GetArticleResponse> {
    return request(`/api/v1/articles/${encodeURIComponent(idOrSlug)}`);
  },

  getSections(): Promise<GetSectionsResponse> {
    return request('/api/v1/sections');
  },

  searchArticles(params: SearchArticlesParams): Promise<SearchArticlesResponse> {
    const qs = toQueryString(params as Record<string, string | number | undefined>);
    return request(`/api/v1/articles/search${qs}`);
  },
};
