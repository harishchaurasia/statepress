import React from 'react';
import { Text, StyleSheet } from 'react-native';
import type { ArticleSection } from '@statepress/shared';
import { useTheme } from '../providers/ThemeProvider';

interface Props {
  section: ArticleSection;
}

const LABELS: Record<ArticleSection, string> = {
  news: 'News',
  opinion: 'Opinion',
  sports: 'Sports',
  politics: 'Politics',
  culture: 'Culture',
  magazine: 'Magazine',
  multimedia: 'Multimedia',
};

export function SectionBadge({ section }: Props) {
  const theme = useTheme();

  return (
    <Text
      style={[
        styles.badge,
        {
          color: theme.colors.sectionLabel,
          fontSize: theme.fontSize.xs,
        },
      ]}
    >
      {LABELS[section] ?? section}
    </Text>
  );
}

const styles = StyleSheet.create({
  badge: {
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
