import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { lightTheme, darkTheme, type Theme } from '../theme/theme';
import { useSettingsStore } from '../store/useSettingsStore';

const ThemeContext = createContext<Theme>(lightTheme);

export function useTheme(): Theme {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const darkModePref = useSettingsStore((s) => s.darkMode);

  const theme = useMemo(() => {
    if (darkModePref === 'system') {
      return systemScheme === 'dark' ? darkTheme : lightTheme;
    }
    return darkModePref === 'dark' ? darkTheme : lightTheme;
  }, [darkModePref, systemScheme]);

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}
