// ---------------------------------------------------------------------------
// Normalized Article Schema
// ---------------------------------------------------------------------------

export interface ArticleAuthor {
  name: string;
  slug?: string;
  avatarUrl?: string;
}

export const ARTICLE_SECTIONS = [
  'news',
  'opinion',
  'sports',
  'politics',
  'culture',
  'magazine',
  'multimedia',
] as const;

export type ArticleSection = (typeof ARTICLE_SECTIONS)[number];

export interface ArticleHeroImage {
  url: string;
  alt: string;
  caption?: string;
  credit?: string;
  width?: number;
  height?: number;
}

// Discriminated union for structured body content
export type ArticleBodyBlock =
  | ParagraphBlock
  | ImageBlock
  | QuoteBlock
  | HeadingBlock
  | EmbedBlock
  | ListBlock;

export interface ParagraphBlock {
  type: 'paragraph';
  html: string;
}

export interface ImageBlock {
  type: 'image';
  url: string;
  alt: string;
  caption?: string;
  credit?: string;
}

export interface QuoteBlock {
  type: 'quote';
  text: string;
  attribution?: string;
}

export interface HeadingBlock {
  type: 'heading';
  level: 2 | 3 | 4;
  text: string;
}

export interface EmbedBlock {
  type: 'embed';
  provider: string;
  url: string;
  html?: string;
}

export interface ListBlock {
  type: 'list';
  ordered: boolean;
  items: string[];
}

// ---------------------------------------------------------------------------
// Core Article interface
// ---------------------------------------------------------------------------

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt?: string;
  authors: ArticleAuthor[];
  section: ArticleSection;
  publishedAt: string; // ISO 8601
  updatedAt?: string;
  heroImage?: ArticleHeroImage;
  body: ArticleBodyBlock[];
  tags: string[];
  canonicalUrl: string;
}

export type ArticleSummary = Pick<
  Article,
  'id' | 'slug' | 'title' | 'excerpt' | 'authors' | 'section' | 'publishedAt' | 'heroImage' | 'tags'
>;
