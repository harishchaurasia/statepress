import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Platform } from 'react-native';
import { useTheme } from '../../src/providers/ThemeProvider';

type TabIconName = React.ComponentProps<typeof Ionicons>['name'];

export default function TabsLayout() {
  const theme = useTheme();

  const tabBarStyle = {
    backgroundColor: theme.colors.headerBackground,
    borderTopColor: theme.colors.separator,
    borderTopWidth: 0.5,
    ...(Platform.OS === 'ios' ? { position: 'absolute' as const } : {}),
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.textTertiary,
        tabBarStyle,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        headerStyle: { backgroundColor: theme.colors.headerBackground },
        headerTintColor: theme.colors.headerText,
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name={'home-outline' as TabIconName} size={size} color={color} />
          ),
          headerTitle: 'THE STATE PRESS',
          headerTitleStyle: {
            fontWeight: '800',
            letterSpacing: 2,
            fontSize: 16,
            color: theme.colors.accent,
          },
        }}
      />
      <Tabs.Screen
        name="sections"
        options={{
          title: 'Sections',
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name={'grid-outline' as TabIconName} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          headerShown: false,
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name={'search-outline' as TabIconName} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: 'Saved',
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name={'bookmark-outline' as TabIconName} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name={'settings-outline' as TabIconName} size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
