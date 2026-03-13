import React, { useState } from 'react';
import { View, ScrollView, Pressable, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ARTICLE_SECTIONS, type ArticleSection, type ArticleSummary } from '@statepress/shared';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { ArticleList } from '../../src/components/ArticleList';
import { useArticles } from '../../src/hooks/useArticles';
import { useTheme } from '../../src/providers/ThemeProvider';

const SECTION_LABELS: Record<ArticleSection, string> = {
  news: 'News',
  opinion: 'Opinion',
  sports: 'Sports',
  politics: 'Politics',
  culture: 'Culture',
  magazine: 'Magazine',
  multimedia: 'Multimedia',
};

export default function SectionsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [activeSection, setActiveSection] = useState<ArticleSection>('news');

  const { data, isLoading, error, refetch, isRefetching } = useArticles({
    section: activeSection,
  });

  const handleArticlePress = (article: ArticleSummary) => {
    router.push(`/(app)/article/${article.slug}`);
  };

  return (
    <ScreenContainer edges={[]}>
      <View style={[styles.pillContainer, { borderBottomColor: theme.colors.separator }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillScroll}
        >
          {ARTICLE_SECTIONS.map((section) => {
            const isActive = section === activeSection;
            return (
              <Pressable
                key={section}
                onPress={() => setActiveSection(section)}
                style={[
                  styles.pill,
                  {
                    backgroundColor: isActive ? theme.colors.accent : theme.colors.surface,
                    borderColor: isActive ? theme.colors.accent : theme.colors.border,
                  },
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
              >
                <Text
                  style={[
                    styles.pillText,
                    { color: isActive ? theme.colors.accentText : theme.colors.textSecondary },
                  ]}
                >
                  {SECTION_LABELS[section]}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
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

const styles = StyleSheet.create({
  pillContainer: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  pillScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
