import { DefaultTheme } from 'react-native-paper';

export const colors = {
  primary: '#1A4FA3',
  accent: '#E5A800',
  text: '#2A2A2A',
  background: '#F5F7FA',
  surface: '#FFFFFF',
  error: '#FF5252',
  success: '#4CAF50',
  warning: '#FF9800',
  disabled: '#BDBDBD',
  placeholder: '#9E9E9E'
};

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    accent: colors.accent,
    background: colors.background,
    surface: colors.surface,
    text: colors.text,
    error: colors.error
  }
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text
  },
  h3: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text
  },
  body: {
    fontSize: 16,
    color: colors.text
  },
  caption: {
    fontSize: 14,
    color: colors.placeholder
  }
};