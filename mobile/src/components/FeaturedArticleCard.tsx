import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import type { ArticleSummary } from '@statepress/shared';
import { useTheme } from '../providers/ThemeProvider';
import { SectionBadge } from './SectionBadge';
import { formatRelativeDate } from '../utils/date';
import { BookmarkButton } from './BookmarkButton';

interface Props {
  article: ArticleSummary;
  onPress: () => void;
}

export function FeaturedArticleCard({ article, onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.colors.cardBackground,
          borderBottomColor: theme.colors.separator,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Featured article: ${article.title}`}
    >
      {article.heroImage ? (
        <Image
          source={{ uri: article.heroImage.url }}
          style={[styles.hero, { backgroundColor: theme.colors.surface }]}
          accessibilityLabel={article.heroImage.alt}
        />
      ) : null}
      <View style={styles.content}>
        <View style={styles.meta}>
          <SectionBadge section={article.section} />
          <Text style={[styles.time, { color: theme.colors.textTertiary }]}>
            {formatRelativeDate(article.publishedAt)}
          </Text>
        </View>
        <Text
          style={[styles.title, { color: theme.colors.textPrimary }]}
          numberOfLines={3}
        >
          {article.title}
        </Text>
        {article.excerpt ? (
          <Text
            style={[styles.excerpt, { color: theme.colors.textSecondary }]}
            numberOfLines={3}
          >
            {article.excerpt}
          </Text>
        ) : null}
        <View style={styles.footer}>
          <Text
            style={[styles.authors, { color: theme.colors.textTertiary }]}
            numberOfLines={1}
          >
            {article.authors.map((a) => a.name).join(', ')}
          </Text>
          <BookmarkButton article={article} size={20} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  hero: {
    width: '100%',
    height: 200,
  },
  content: {
    padding: 16,
    gap: 8,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  time: {
    fontSize: 11,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
  },
  excerpt: {
    fontSize: 14,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  authors: {
    fontSize: 12,
    flex: 1,
  },
});
