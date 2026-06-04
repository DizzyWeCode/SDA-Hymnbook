import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import { DEFAULT_HYMNAL_ID } from '@hymns';
import * as storage from '@/utils/storage';

export type FontSize = 'small' | 'medium' | 'large';
export type Theme = 'light' | 'dark' | 'system';

interface SettingsContextValue {
  hymnalId: string;
  fontSize: FontSize;
  theme: Theme;
  favorites: number[];
  isLoaded: boolean;
  resolvedTheme: 'light' | 'dark';
  setHymnalId: (id: string) => void;
  setFontSize: (size: FontSize) => void;
  setTheme: (theme: Theme) => void;
  toggleFavorite: (hymnNumber: number) => void;
  isFavorite: (hymnNumber: number) => boolean;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();

  const [hymnalId, setHymnalIdState] = useState(DEFAULT_HYMNAL_ID);
  const [fontSize, setFontSizeState] = useState<FontSize>('medium');
  const [theme, setThemeState] = useState<Theme>('system');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const [savedHymnal, savedFontSize, savedTheme, savedFavorites] =
        await Promise.all([
          storage.loadHymnalId(),
          storage.loadFontSize(),
          storage.loadTheme(),
          storage.loadFavorites(),
        ]);
      if (savedHymnal) setHymnalIdState(savedHymnal);
      if (savedFontSize) setFontSizeState(savedFontSize);
      if (savedTheme) setThemeState(savedTheme);
      setFavorites(savedFavorites);
      setIsLoaded(true);
    })();
  }, []);

  const setHymnalId = useCallback((id: string) => {
    setHymnalIdState(id);
    storage.saveHymnalId(id);
  }, []);

  const setFontSize = useCallback((size: FontSize) => {
    setFontSizeState(size);
    storage.saveFontSize(size);
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    storage.saveTheme(t);
  }, []);

  const toggleFavorite = useCallback((num: number) => {
    setFavorites((prev) => {
      const next = prev.includes(num)
        ? prev.filter((n) => n !== num)
        : [...prev, num];
      storage.saveFavorites(next);
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (num: number) => favorites.includes(num),
    [favorites],
  );

  const resolvedTheme: 'light' | 'dark' =
    theme === 'system'
      ? systemScheme === 'dark'
        ? 'dark'
        : 'light'
      : theme;

  return (
    <SettingsContext.Provider
      value={{
        hymnalId,
        fontSize,
        theme,
        favorites,
        isLoaded,
        resolvedTheme,
        setHymnalId,
        setFontSize,
        setTheme,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
