export interface ThemeColors {
  background:           string;
  surface:              string;
  primary:              string;
  onPrimary:            string;
  secondary:            string;
  onSurface:            string;
  onSurfaceVariant:     string;
  outline:              string;
  outlineVariant:       string;
  surfaceContainerLow:  string;
  surfaceContainer:     string;
  surfaceContainerHigh: string;
  stanzaHighlight:      string;
}

export const Colors: Record<'light' | 'dark', ThemeColors> = {
  light: {
    background:           '#f9f9ff',
    surface:              '#ffffff',
    primary:              '#030813',
    onPrimary:            '#ffffff',
    secondary:            '#b22b1d',
    onSurface:            '#111c2c',
    onSurfaceVariant:     '#45474c',
    outline:              '#76777c',
    outlineVariant:       '#c6c6cc',
    surfaceContainerLow:  '#f0f3ff',
    surfaceContainer:     '#e7eeff',
    surfaceContainerHigh: '#dee8ff',
    stanzaHighlight:      '#fe624e',
  },
  dark: {
    background:           '#111c2c',
    surface:              '#1a202c',
    primary:              '#c1c6d7',
    onPrimary:            '#030813',
    secondary:            '#fe624e',
    onSurface:            '#dde2f3',
    onSurfaceVariant:     '#b0b4ba',
    outline:              '#76777c',
    outlineVariant:       '#45474c',
    surfaceContainerLow:  '#1a202c',
    surfaceContainer:     '#263142',
    surfaceContainerHigh: '#2e3a4e',
    stanzaHighlight:      '#fe624e',
  },
};
