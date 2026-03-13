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

export function ArticleCard({ article, onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.colors.cardBackground,
          borderBottomColor: theme.colors.separator,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Read article: ${article.title}`}
    >
      <View style={styles.content}>
        <View style={styles.textContent}>
          <View style={styles.meta}>
            <SectionBadge section={article.section} />
            <Text style={[styles.time, { color: theme.colors.textTertiary }]}>
              {formatRelativeDate(article.publishedAt)}
            </Text>
          </View>

          <Text
            style={[
              styles.title,
              {
                color: theme.colors.textPrimary,
                fontSize: theme.fontSize.lg,
              },
            ]}
            numberOfLines={3}
          >
            {article.title}
          </Text>

          {article.excerpt ? (
            <Text
              style={[styles.excerpt, { color: theme.colors.textSecondary }]}
              numberOfLines={2}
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
            <BookmarkButton article={article} size={18} />
          </View>
        </View>

        {article.heroImage ? (
          <Image
            source={{ uri: article.heroImage.url }}
            style={[styles.thumbnail, { backgroundColor: theme.colors.surface }]}
            accessibilityLabel={article.heroImage.alt}
          />
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  content: {
    flexDirection: 'row',
    gap: 12,
  },
  textContent: {
    flex: 1,
    gap: 6,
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
    fontWeight: '700',
    lineHeight: 22,
  },
  excerpt: {
    fontSize: 13,
    lineHeight: 18,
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
  thumbnail: {
    width: 96,
    height: 96,
    borderRadius: 8,
  },
});
