import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';

export function useSearchArticles(query: string) {
  return useQuery({
    queryKey: ['search', query],
    queryFn: () => api.searchArticles({ q: query }),
    enabled: query.trim().length >= 2,
  });
}
