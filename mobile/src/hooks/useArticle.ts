import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';

export function useArticle(slug: string) {
  return useQuery({
    queryKey: ['article', slug],
    queryFn: () => api.getArticle(slug),
    enabled: !!slug,
  });
}
