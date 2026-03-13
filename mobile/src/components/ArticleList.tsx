import React from 'react';
import { FlatList, Text, View, StyleSheet } from 'react-native';
import type { ArticleSummary } from '@statepress/shared';
import { ArticleCard } from './ArticleCard';
import { FeaturedArticleCard } from './FeaturedArticleCard';
import { SkeletonList } from './ArticleCardSkeleton';
import { useTheme } from '../providers/ThemeProvider';

interface Props {
  articles: ArticleSummary[];
  loading?: boolean;
  error?: string | null;
  onArticlePress: (article: ArticleSummary) => void;
  onRefresh?: () => void;
  refreshing?: boolean;
  showFeatured?: boolean;
  ListHeaderComponent?: React.ComponentType | React.ReactElement | null;
}

export function ArticleList({
  articles,
  loading = false,
  error = null,
  onArticlePress,
  onRefresh,
  refreshing = false,
  showFeatured = true,
  ListHeaderComponent,
}: Props) {
  const theme = useTheme();

  if (loading && articles.length === 0) {
    return <SkeletonList />;
  }

  if (error && articles.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={[styles.stateTitle, { color: theme.colors.textPrimary }]}>
          Something went wrong
        </Text>
        <Text style={[styles.stateMessage, { color: theme.colors.textSecondary }]}>{error}</Text>
      </View>
    );
  }

  if (!loading && articles.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={[styles.stateTitle, { color: theme.colors.textPrimary }]}>
          No articles yet
        </Text>
        <Text style={[styles.stateMessage, { color: theme.colors.textSecondary }]}>
          Check back soon for the latest from State Press.
        </Text>
      </View>
    );
  }

  const featured = showFeatured ? articles[0] : null;
  const rest = showFeatured ? articles.slice(1) : articles;

  return (
    <FlatList
      data={rest}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ArticleCard article={item} onPress={() => onArticlePress(item)} />
      )}
      ListHeaderComponent={
        <>
          {ListHeaderComponent}
          {featured ? (
            <FeaturedArticleCard
              article={featured}
              onPress={() => onArticlePress(featured)}
            />
          ) : null}
        </>
      }
      onRefresh={onRefresh}
      refreshing={refreshing}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flexGrow: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  stateTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 8,
  },
  stateMessage: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
