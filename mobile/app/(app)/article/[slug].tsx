import React from 'react';
import {
  ScrollView,
  View,
  Text,
  Image,
  Share,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/providers/ThemeProvider';
import { useArticle } from '../../../src/hooks/useArticle';
import { SectionBadge } from '../../../src/components/SectionBadge';
import { BookmarkButton } from '../../../src/components/BookmarkButton';
import { formatFullDate } from '../../../src/utils/date';
import type { Article, ArticleBodyBlock } from '@statepress/shared';

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

function BodyBlockRenderer({ block }: { block: ArticleBodyBlock }) {
  const theme = useTheme();

  switch (block.type) {
    case 'paragraph':
      return (
        <Text style={[styles.bodyText, { color: theme.colors.textPrimary }]}>
          {stripHtml(block.html)}
        </Text>
      );

    case 'quote':
      return (
        <View style={[styles.quote, { borderLeftColor: theme.colors.accent }]}>
          <Text style={[styles.quoteText, { color: theme.colors.textPrimary }]}>
            &ldquo;{block.text}&rdquo;
          </Text>
          {block.attribution ? (
            <Text style={[styles.quoteAttribution, { color: theme.colors.textSecondary }]}>
              — {block.attribution}
            </Text>
          ) : null}
        </View>
      );

    case 'heading':
      return (
        <Text
          style={[
            styles.heading,
            { color: theme.colors.textPrimary, fontSize: block.level === 2 ? 22 : 18 },
          ]}
        >
          {block.text}
        </Text>
      );

    case 'image':
      return (
        <View style={styles.imageBlock}>
          <Image
            source={{ uri: block.url }}
            style={[styles.bodyImage, { backgroundColor: theme.colors.surface }]}
            accessibilityLabel={block.alt}
          />
          {block.caption ? (
            <Text style={[styles.imageCaption, { color: theme.colors.textTertiary }]}>
              {block.caption}
            </Text>
          ) : null}
        </View>
      );

    default:
      return null;
  }
}

function ArticleContent({ article }: { article: Article }) {
  const theme = useTheme();

  const summary = {
    id: article.id,
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    authors: article.authors,
    section: article.section,
    publishedAt: article.publishedAt,
    heroImage: article.heroImage,
    tags: article.tags,
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${article.title}\n${article.canonicalUrl}`,
        url: article.canonicalUrl,
      });
    } catch {
      // user cancelled
    }
  };

  const handleOpenOnWeb = async () => {
    await WebBrowser.openBrowserAsync(article.canonicalUrl);
  };

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <Stack.Screen
        options={{
          title: '',
          headerRight: () => (
            <View style={styles.headerActions}>
              <BookmarkButton article={summary} size={22} />
              <Pressable onPress={handleShare} hitSlop={12} accessibilityLabel="Share article">
                <Ionicons name="share-outline" size={22} color={theme.colors.accent} />
              </Pressable>
              <Pressable onPress={handleOpenOnWeb} hitSlop={12} accessibilityLabel="Open on web">
                <Ionicons name="globe-outline" size={22} color={theme.colors.accent} />
              </Pressable>
            </View>
          ),
        }}
      />

      {article.heroImage ? (
        <Image
          source={{ uri: article.heroImage.url }}
          style={[styles.hero, { backgroundColor: theme.colors.surface }]}
          accessibilityLabel={article.heroImage.alt}
        />
      ) : null}

      <View style={styles.articleContent}>
        <SectionBadge section={article.section} />

        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>{article.title}</Text>

        {article.subtitle ? (
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
            {article.subtitle}
          </Text>
        ) : null}

        <View
          style={[
            styles.byline,
            {
              borderTopColor: theme.colors.separator,
              borderBottomColor: theme.colors.separator,
            },
          ]}
        >
          <Text style={[styles.authorNames, { color: theme.colors.textPrimary }]}>
            {article.authors.map((a) => a.name).join(', ')}
          </Text>
          <Text style={[styles.publishDate, { color: theme.colors.textTertiary }]}>
            {formatFullDate(article.publishedAt)}
          </Text>
        </View>

        {article.body.map((block, i) => (
          <BodyBlockRenderer key={i} block={block} />
        ))}

        {article.tags.length > 0 ? (
          <View style={styles.tags}>
            {article.tags.map((tag) => (
              <View key={tag} style={[styles.tag, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.tagText, { color: theme.colors.textSecondary }]}>{tag}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

export default function ArticleDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const theme = useTheme();
  const { data, isLoading, error } = useArticle(slug ?? '');

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <Stack.Screen options={{ title: '' }} />
        <ActivityIndicator size="large" color={theme.colors.accent} />
      </View>
    );
  }

  if (error || !data?.article) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <Stack.Screen options={{ title: 'Article' }} />
        <Text style={[styles.notFoundTitle, { color: theme.colors.textPrimary }]}>
          Article not found
        </Text>
        <Text style={{ color: theme.colors.textSecondary }}>
          {error?.message ?? 'This article may have been removed or the link is invalid.'}
        </Text>
      </View>
    );
  }

  return <ArticleContent article={data.article} />;
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 60,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  notFoundTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  hero: {
    width: '100%',
    height: 220,
  },
  articleContent: {
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 32,
    marginTop: 4,
  },
  subtitle: {
    fontSize: 17,
    lineHeight: 24,
  },
  byline: {
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 2,
  },
  authorNames: {
    fontSize: 14,
    fontWeight: '600',
  },
  publishDate: {
    fontSize: 13,
  },
  bodyText: {
    fontSize: 16,
    lineHeight: 26,
  },
  quote: {
    borderLeftWidth: 3,
    paddingLeft: 16,
    marginVertical: 8,
  },
  quoteText: {
    fontSize: 17,
    fontStyle: 'italic',
    lineHeight: 26,
  },
  quoteAttribution: {
    fontSize: 13,
    marginTop: 4,
  },
  heading: {
    fontWeight: '700',
    lineHeight: 28,
    marginTop: 12,
  },
  imageBlock: {
    marginVertical: 8,
    gap: 6,
  },
  bodyImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
  imageCaption: {
    fontSize: 12,
    textAlign: 'center',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 12,
  },
});
