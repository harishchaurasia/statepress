import type { Article, ArticleSummary, ArticleSection } from './article';

// ---------------------------------------------------------------------------
// Pagination
// ---------------------------------------------------------------------------

export const DEFAULT_PAGE_SIZE = 20;

export interface PaginationParams {
  limit?: number;
  cursor?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  nextCursor: string | null;
  hasMore: boolean;
}

// ---------------------------------------------------------------------------
// Articles
// ---------------------------------------------------------------------------

export interface GetArticlesParams extends PaginationParams {
  section?: ArticleSection;
}

export type GetArticlesResponse = PaginatedResponse<ArticleSummary>;

export interface GetArticleResponse {
  article: Article;
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------

export interface SectionMeta {
  key: ArticleSection;
  label: string;
  description?: string;
}

export interface GetSectionsResponse {
  sections: SectionMeta[];
}

// ---------------------------------------------------------------------------
// Search
// ---------------------------------------------------------------------------

export interface SearchArticlesParams extends PaginationParams {
  q: string;
}

export type SearchArticlesResponse = PaginatedResponse<ArticleSummary>;

// ---------------------------------------------------------------------------
// Standard API error shape
// ---------------------------------------------------------------------------

export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
  };
}
