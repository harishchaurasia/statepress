import React from 'react';
import { Stack } from 'expo-router';
import { useTheme } from '../../src/providers/ThemeProvider';

export default function AppGroupLayout() {
  const theme = useTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.headerBackground },
        headerTintColor: theme.colors.accent,
        headerTitleStyle: { fontWeight: '600', color: theme.colors.headerText },
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    />
  );
}
