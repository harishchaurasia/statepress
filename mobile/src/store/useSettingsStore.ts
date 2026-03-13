import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { asyncZustandStorage } from '../utils/storage';

export type ThemePreference = 'system' | 'light' | 'dark';

interface SettingsState {
  darkMode: ThemePreference;
  setDarkMode: (mode: ThemePreference) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      darkMode: 'system',
      setDarkMode: (mode) => set({ darkMode: mode }),
    }),
    {
      name: 'settings',
      storage: createJSONStorage(() => asyncZustandStorage),
    },
  ),
);
