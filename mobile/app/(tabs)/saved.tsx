import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import type { ArticleSummary } from '@statepress/shared';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { ArticleList } from '../../src/components/ArticleList';
import { useSavedArticlesStore } from '../../src/store/useSavedArticlesStore';
import { useTheme } from '../../src/providers/ThemeProvider';

export default function SavedScreen() {
  const router = useRouter();
  const theme = useTheme();
  const saved = useSavedArticlesStore((s) => s.saved);
  const savedList = useMemo(() => Object.values(saved), [saved]);

  const handleArticlePress = (article: ArticleSummary) => {
    router.push(`/(app)/article/${article.slug}`);
  };

  if (savedList.length === 0) {
    return (
      <ScreenContainer edges={[]}>
        <View style={styles.empty}>
          <Ionicons name="bookmark-outline" size={48} color={theme.colors.textTertiary} />
          <Text style={[styles.emptyTitle, { color: theme.colors.textPrimary }]}>
            No saved articles yet
          </Text>
          <Text style={[styles.emptyMessage, { color: theme.colors.textSecondary }]}>
            Bookmark articles to read them later, even offline.
          </Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={[]}>
      <ArticleList articles={savedList} onArticlePress={handleArticlePress} showFeatured={false} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  emptyMessage: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
