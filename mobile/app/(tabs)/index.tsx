import React from 'react';
import { useRouter } from 'expo-router';
import type { ArticleSummary } from '@statepress/shared';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { ArticleList } from '../../src/components/ArticleList';
import { useArticles } from '../../src/hooks/useArticles';

export default function HomeScreen() {
  const router = useRouter();
  const { data, isLoading, error, refetch, isRefetching } = useArticles();

  const handleArticlePress = (article: ArticleSummary) => {
    router.push(`/(app)/article/${article.slug}`);
  };

  return (
    <ScreenContainer edges={[]}>
      <ArticleList
        articles={data?.data ?? []}
        loading={isLoading}
        error={error?.message ?? null}
        onArticlePress={handleArticlePress}
        onRefresh={refetch}
        refreshing={isRefetching}
      />
    </ScreenContainer>
  );
}
