import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ArticleSummary } from '@statepress/shared';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { ArticleList } from '../../src/components/ArticleList';
import { useSearchArticles } from '../../src/hooks/useSearchArticles';
import { useTheme } from '../../src/providers/ThemeProvider';

function useDebounce(value: string, delay: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export default function SearchScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  const { data, isLoading, error } = useSearchArticles(debouncedQuery);

  const handleArticlePress = (article: ArticleSummary) => {
    router.push(`/(app)/article/${article.slug}`);
  };

  const showResults = debouncedQuery.trim().length >= 2;

  return (
    <ScreenContainer edges={[]}>
      <View
        style={[
          styles.searchHeader,
          { paddingTop: insets.top + 8, backgroundColor: theme.colors.headerBackground },
        ]}
      >
        <View
          style={[
            styles.searchBar,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
          ]}
        >
          <Ionicons name="search" size={18} color={theme.colors.textTertiary} />
          <TextInput
            style={[styles.searchInput, { color: theme.colors.textPrimary }]}
            placeholder="Search articles..."
            placeholderTextColor={theme.colors.textTertiary}
            value={query}
            onChangeText={setQuery}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
          {query.length > 0 ? (
            <Ionicons
              name="close-circle"
              size={18}
              color={theme.colors.textTertiary}
              onPress={() => setQuery('')}
            />
          ) : null}
        </View>
      </View>

      {!showResults ? (
        <View style={styles.prompt}>
          <Ionicons name="search-outline" size={48} color={theme.colors.textTertiary} />
          <Text style={[styles.promptText, { color: theme.colors.textSecondary }]}>
            Search for articles by title, topic, or tag.
          </Text>
        </View>
      ) : (
        <ArticleList
          articles={data?.data ?? []}
          loading={isLoading}
          error={error?.message ?? null}
          onArticlePress={handleArticlePress}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  searchHeader: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    padding: 0,
  },
  prompt: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    gap: 12,
  },
  promptText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
