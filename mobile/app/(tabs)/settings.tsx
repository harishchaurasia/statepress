import React from 'react';
import { View, Text, Switch, Pressable, ScrollView, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import { useTheme } from '../../src/providers/ThemeProvider';
import { useSettingsStore } from '../../src/store/useSettingsStore';
import { useSavedArticlesStore } from '../../src/store/useSavedArticlesStore';

function SettingsRow({
  icon,
  label,
  right,
  onPress,
}: {
  icon: string;
  label: string;
  right?: React.ReactNode;
  onPress?: () => void;
}) {
  const theme = useTheme();
  const Container = onPress ? Pressable : View;

  return (
    <Container
      onPress={onPress}
      style={[styles.row, { borderBottomColor: theme.colors.separator }]}
      accessibilityRole={onPress ? 'button' : 'none'}
    >
      <Ionicons name={icon as any} size={20} color={theme.colors.textSecondary} />
      <Text style={[styles.rowLabel, { color: theme.colors.textPrimary }]}>{label}</Text>
      {right}
      {onPress && !right ? (
        <Ionicons name="chevron-forward" size={18} color={theme.colors.textTertiary} />
      ) : null}
    </Container>
  );
}

export default function SettingsScreen() {
  const theme = useTheme();
  const darkMode = useSettingsStore((s) => s.darkMode);
  const setDarkMode = useSettingsStore((s) => s.setDarkMode);
  const clearSaved = useSavedArticlesStore((s) => s.clearAll);

  const handleClearSaved = () => {
    Alert.alert(
      'Clear saved articles?',
      'This will remove all bookmarked articles. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => clearSaved() },
      ],
    );
  };

  const handleOpenWebsite = async () => {
    await WebBrowser.openBrowserAsync('https://statepress.com');
  };

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.container}
    >
      <Text style={[styles.sectionHeader, { color: theme.colors.textTertiary }]}>APPEARANCE</Text>
      <View style={[styles.section, { backgroundColor: theme.colors.cardBackground }]}>
        <SettingsRow
          icon="moon-outline"
          label="Dark Mode"
          right={
            <Switch
              value={darkMode === 'dark'}
              onValueChange={(val) => setDarkMode(val ? 'dark' : 'light')}
              trackColor={{ true: theme.colors.accent }}
            />
          }
        />
        <SettingsRow
          icon="phone-portrait-outline"
          label="Use System Theme"
          right={
            <Switch
              value={darkMode === 'system'}
              onValueChange={(val) => setDarkMode(val ? 'system' : 'light')}
              trackColor={{ true: theme.colors.accent }}
            />
          }
        />
      </View>

      <Text style={[styles.sectionHeader, { color: theme.colors.textTertiary }]}>
        NOTIFICATIONS
      </Text>
      <View style={[styles.section, { backgroundColor: theme.colors.cardBackground }]}>
        <SettingsRow icon="notifications-outline" label="Notification Preferences" onPress={() => {}} />
      </View>

      <Text style={[styles.sectionHeader, { color: theme.colors.textTertiary }]}>DATA</Text>
      <View style={[styles.section, { backgroundColor: theme.colors.cardBackground }]}>
        <SettingsRow icon="trash-outline" label="Clear Saved Articles" onPress={handleClearSaved} />
      </View>

      <Text style={[styles.sectionHeader, { color: theme.colors.textTertiary }]}>ABOUT</Text>
      <View style={[styles.section, { backgroundColor: theme.colors.cardBackground }]}>
        <SettingsRow icon="globe-outline" label="Visit State Press Website" onPress={handleOpenWebsite} />
        <SettingsRow
          icon="information-circle-outline"
          label="Version"
          right={<Text style={{ color: theme.colors.textTertiary, fontSize: 14 }}>0.1.0</Text>}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 40,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 8,
  },
  section: {
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowLabel: {
    flex: 1,
    fontSize: 15,
  },
});
