import { useQuery } from '@tanstack/react-query';
import type { GetArticlesParams } from '@statepress/shared';
import { api } from '../api/client';

export function useArticles(params: GetArticlesParams = {}) {
  return useQuery({
    queryKey: ['articles', params],
    queryFn: () => api.getArticles(params),
  });
}
