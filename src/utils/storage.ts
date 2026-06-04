import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  HYMNAL:    '@hymnal_id',
  FONT_SIZE: '@font_size',
  THEME:     '@theme',
  FAVORITES: '@favorites',
} as const;

export async function saveHymnalId(id: string): Promise<void> {
  await AsyncStorage.setItem(KEYS.HYMNAL, id);
}

export async function loadHymnalId(): Promise<string | null> {
  return AsyncStorage.getItem(KEYS.HYMNAL);
}

export async function saveFontSize(size: 'small' | 'medium' | 'large'): Promise<void> {
  await AsyncStorage.setItem(KEYS.FONT_SIZE, size);
}

export async function loadFontSize(): Promise<'small' | 'medium' | 'large' | null> {
  const val = await AsyncStorage.getItem(KEYS.FONT_SIZE);
  if (val === 'small' || val === 'medium' || val === 'large') return val;
  return null;
}

export async function saveTheme(theme: 'light' | 'dark' | 'system'): Promise<void> {
  await AsyncStorage.setItem(KEYS.THEME, theme);
}

export async function loadTheme(): Promise<'light' | 'dark' | 'system' | null> {
  const val = await AsyncStorage.getItem(KEYS.THEME);
  if (val === 'light' || val === 'dark' || val === 'system') return val;
  return null;
}

export async function saveFavorites(favorites: number[]): Promise<void> {
  await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(favorites));
}

export async function loadFavorites(): Promise<number[]> {
  const val = await AsyncStorage.getItem(KEYS.FAVORITES);
  if (!val) return [];
  try {
    const parsed = JSON.parse(val);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
