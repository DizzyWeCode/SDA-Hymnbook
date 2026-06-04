import React from 'react';
import {
  ScrollView,
  ScrollViewProps,
  Text,
  TextProps,
  View,
  ViewProps,
} from 'react-native';
import { useSettings } from '@/context/SettingsContext';
import { Colors } from '@/constants/Colors';

export function useThemeColors() {
  const { resolvedTheme } = useSettings();
  return Colors[resolvedTheme];
}

export function ThemedView({ style, ...props }: ViewProps) {
  const colors = useThemeColors();
  return (
    <View style={[{ backgroundColor: colors.background }, style]} {...props} />
  );
}

export function ThemedSurface({ style, ...props }: ViewProps) {
  const colors = useThemeColors();
  return (
    <View style={[{ backgroundColor: colors.surface }, style]} {...props} />
  );
}

export function ThemedText({ style, ...props }: TextProps) {
  const colors = useThemeColors();
  return (
    <Text style={[{ color: colors.onSurface }, style]} {...props} />
  );
}

export function ThemedScrollView({ style, ...props }: ScrollViewProps) {
  const colors = useThemeColors();
  return (
    <ScrollView
      style={[{ backgroundColor: colors.background }, style]}
      {...props}
    />
  );
}
