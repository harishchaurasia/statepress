import { Router } from 'express';
import { z } from 'zod';
import { ARTICLE_SECTIONS } from '@statepress/shared';
import type { ArticleSection, GetArticleResponse } from '@statepress/shared';
import { listArticles, getArticleByIdOrSlug, searchArticles } from '../services/articleService';
import { AppError } from '../utils/errorHandler';

const router = Router();

const listQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional(),
  cursor: z.string().optional(),
  section: z
    .string()
    .refine((v): v is ArticleSection => (ARTICLE_SECTIONS as readonly string[]).includes(v))
    .optional(),
});

const searchQuerySchema = z.object({
  q: z.string().min(1),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  cursor: z.string().optional(),
});

router.get('/search', (req, res) => {
  const parsed = searchQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    throw new AppError(400, 'INVALID_PARAMS', parsed.error.message);
  }

  const result = searchArticles(parsed.data);
  res.json(result);
});

router.get('/', (req, res) => {
  const parsed = listQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    throw new AppError(400, 'INVALID_PARAMS', parsed.error.message);
  }

  const result = listArticles(parsed.data);
  res.json(result);
});

router.get('/:idOrSlug', (req, res) => {
  const article = getArticleByIdOrSlug(req.params.idOrSlug);
  if (!article) {
    throw new AppError(404, 'ARTICLE_NOT_FOUND', 'Article not found');
  }

  const body: GetArticleResponse = { article };
  res.json(body);
});

export default router;
