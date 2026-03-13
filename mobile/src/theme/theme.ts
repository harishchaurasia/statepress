import { palette, spacing, fontSize, fontWeight, lineHeight, radius } from './tokens';

export interface Theme {
  dark: boolean;
  colors: {
    background: string;
    surface: string;
    surfaceElevated: string;
    textPrimary: string;
    textSecondary: string;
    textTertiary: string;
    accent: string;
    accentText: string;
    border: string;
    separator: string;
    error: string;
    cardBackground: string;
    headerBackground: string;
    headerText: string;
    sectionLabel: string;
  };
  spacing: typeof spacing;
  fontSize: typeof fontSize;
  fontWeight: typeof fontWeight;
  lineHeight: typeof lineHeight;
  radius: typeof radius;
}

export const lightTheme: Theme = {
  dark: false,
  colors: {
    background: palette.white,
    surface: palette.gray50,
    surfaceElevated: palette.white,
    textPrimary: palette.gray900,
    textSecondary: palette.gray700,
    textTertiary: palette.gray500,
    accent: palette.maroon,
    accentText: palette.white,
    border: palette.gray300,
    separator: palette.gray200,
    error: palette.red,
    cardBackground: palette.white,
    headerBackground: palette.white,
    headerText: palette.gray900,
    sectionLabel: palette.maroon,
  },
  spacing,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
};

export const darkTheme: Theme = {
  dark: true,
  colors: {
    background: palette.black,
    surface: palette.gray900,
    surfaceElevated: palette.gray800,
    textPrimary: palette.gray100,
    textSecondary: palette.gray400,
    textTertiary: palette.gray600,
    accent: palette.gold,
    accentText: palette.black,
    border: palette.gray700,
    separator: palette.gray800,
    error: palette.red,
    cardBackground: palette.gray900,
    headerBackground: palette.black,
    headerText: palette.gray100,
    sectionLabel: palette.gold,
  },
  spacing,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
};
