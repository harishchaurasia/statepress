import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { ArticleSummary } from '@statepress/shared';
import { useSavedArticlesStore } from '../store/useSavedArticlesStore';
import { useTheme } from '../providers/ThemeProvider';

interface Props {
  article: ArticleSummary;
  size?: number;
}

export function BookmarkButton({ article, size = 20 }: Props) {
  const theme = useTheme();
  const isSaved = useSavedArticlesStore((s) => s.isSaved(article.id));
  const toggleSaved = useSavedArticlesStore((s) => s.toggleSaved);

  return (
    <Pressable
      onPress={() => toggleSaved(article)}
      hitSlop={12}
      accessibilityRole="button"
      accessibilityLabel={isSaved ? 'Remove bookmark' : 'Bookmark article'}
      style={styles.button}
    >
      <Ionicons
        name={isSaved ? 'bookmark' : 'bookmark-outline'}
        size={size}
        color={isSaved ? theme.colors.accent : theme.colors.textTertiary}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 4,
  },
});
