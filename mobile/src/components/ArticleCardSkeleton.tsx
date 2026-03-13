import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { useTheme } from '../providers/ThemeProvider';

function Shimmer({ width, height, borderRadius = 4 }: { width: number | string; height: number; borderRadius?: number }) {
  const theme = useTheme();
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.7, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={{
        width: width as any,
        height,
        borderRadius,
        backgroundColor: theme.colors.surface,
        opacity,
      }}
    />
  );
}

export function ArticleCardSkeleton() {
  return (
    <View style={styles.card}>
      <View style={styles.textContent}>
        <Shimmer width={80} height={10} />
        <Shimmer width="100%" height={18} />
        <Shimmer width="85%" height={18} />
        <Shimmer width="70%" height={14} />
        <Shimmer width={120} height={12} />
      </View>
      <Shimmer width={96} height={96} borderRadius={8} />
    </View>
  );
}

export function FeaturedArticleCardSkeleton() {
  return (
    <View style={styles.featuredCard}>
      <Shimmer width="100%" height={200} borderRadius={0} />
      <View style={styles.featuredContent}>
        <Shimmer width={80} height={10} />
        <Shimmer width="100%" height={22} />
        <Shimmer width="90%" height={22} />
        <Shimmer width="80%" height={14} />
        <Shimmer width={120} height={12} />
      </View>
    </View>
  );
}

export function SkeletonList() {
  return (
    <View style={styles.list}>
      <FeaturedArticleCardSkeleton />
      <ArticleCardSkeleton />
      <ArticleCardSkeleton />
      <ArticleCardSkeleton />
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  card: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
  },
  textContent: {
    flex: 1,
    gap: 8,
  },
  featuredCard: {
    marginBottom: 8,
  },
  featuredContent: {
    padding: 16,
    gap: 8,
  },
});
