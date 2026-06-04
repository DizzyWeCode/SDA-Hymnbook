import { MaterialIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Directions, GestureDetector, Gesture } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, type ThemeColors } from '@/constants/Colors';
import { useSettings } from '@/context/SettingsContext';
import { parseHymnMarkdown } from '@/utils/parser';
import { SDAH_SHEETS } from '@/utils/sdahSheets';
import { HYMNAL_MAP, HYMNALS } from '@hymns';
import type { Hymn } from '@hymns';
import type { HymnSection } from '@/utils/parser';
import ZoomableSheet from '@/components/ZoomableSheet';

const FONT_SCALE: Record<string, number> = {
  small:  0.88,
  medium: 1,
  large:  1.18,
};

function StanzaBlock({
  section,
  isActive,
  onPress,
  colors,
  scale,
}: {
  section: Extract<HymnSection, { type: 'stanza' }>;
  isActive: boolean;
  onPress: () => void;
  colors: ThemeColors;
  scale: number;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.stanza,
        isActive && {
          borderLeftWidth: 2,
          borderLeftColor: colors.stanzaHighlight,
          paddingLeft: 14,
          marginLeft: -16,
        },
      ]}
    >
      <Text
        style={[
          styles.stanzaNum,
          { color: colors.outline, fontFamily: 'Inter_600SemiBold' },
        ]}
      >
        {section.number}
      </Text>
      {section.lines.map((line, i) => (
        <Text
          key={i}
          style={[
            styles.lyricLine,
            {
              color: colors.onSurface,
              fontFamily: 'SourceSerif4_400Regular',
              fontSize: 20 * scale,
              lineHeight: 32 * scale,
            },
          ]}
        >
          {line}
        </Text>
      ))}
    </TouchableOpacity>
  );
}

function ChorusBlock({
  section,
  colors,
  scale,
}: {
  section: Extract<HymnSection, { type: 'chorus' }>;
  colors: ThemeColors;
  scale: number;
}) {
  return (
    <View
      style={[
        styles.chorus,
        { borderLeftColor: colors.secondary },
      ]}
    >
      <Text
        style={[
          styles.chorusLabel,
          { color: colors.secondary, fontFamily: 'Inter_600SemiBold' },
        ]}
      >
        {section.label.toUpperCase()}
      </Text>
      {section.lines.map((line, i) => (
        <Text
          key={i}
          style={[
            styles.lyricLine,
            {
              color: colors.onSurface,
              fontFamily: 'SourceSerif4_600SemiBold',
              fontSize: 20 * scale,
              lineHeight: 32 * scale,
            },
          ]}
        >
          {line}
        </Text>
      ))}
    </View>
  );
}

export default function HymnViewer() {
  const { number, sheet: sheetParam, hymnal: hymnalParam } = useLocalSearchParams<{
    number: string;
    sheet?: string;
    hymnal?: string;
  }>();
  const { hymnalId, fontSize, isFavorite, toggleFavorite, resolvedTheme } =
    useSettings();
  const effectiveHymnalId = (hymnalParam as string | undefined) || hymnalId;
  const colors = Colors[resolvedTheme];
  const insets = useSafeAreaInsets();
  const scale = FONT_SCALE[fontSize] ?? 1;

  const hymnal = HYMNAL_MAP[effectiveHymnalId];
  const hymns = hymnal?.data ?? [];
  const hymn: Hymn | undefined = hymns.find(
    (h) => h.number === parseInt(number ?? '0', 10),
  );

  const currentIndex = hymns.findIndex(
    (h) => h.number === parseInt(number ?? '0', 10),
  );
  const prevHymn = currentIndex > 0 ? hymns[currentIndex - 1] : null;
  const nextHymn =
    currentIndex < hymns.length - 1 ? hymns[currentIndex + 1] : null;

  const sections = useMemo(
    () => (hymn ? parseHymnMarkdown(hymn.markdown) : []),
    [hymn],
  );

  const [activeStanza, setActiveStanza] = useState<number | null>(null);
  const [showSheet, setShowSheet] = useState(sheetParam === 'true');

  const sheetPages = effectiveHymnalId === 'sdah' && hymn ? (SDAH_SHEETS[hymn.number] ?? null) : null;

  const favorited = isFavorite(hymn?.number ?? -1);
  const title = hymn
    ? hymn.title.replace(/^\d+[\s.\-–]+/, '').trim()
    : 'Hymn Not Found';

  const availableHymnals = useMemo(() => {
    const ORDER: Record<string, number> = { english: 0, chichewa: 1 };
    return HYMNALS.filter(
      (h) =>
        h.id !== 'sdah' &&
        h.data.some((hy) => hy.number === parseInt(number ?? '0', 10)),
    ).sort((a, b) => (ORDER[a.id] ?? 99) - (ORDER[b.id] ?? 99));
  }, [number]);

  const navigateToHymn = useCallback(
    (targetNumber: number, targetHymnalId?: string, keepSheet?: boolean) => {
      const tid = targetHymnalId ?? effectiveHymnalId;
      const targetHasSheet = tid === 'sdah' && SDAH_SHEETS[targetNumber] != null;
      const shouldSheet = keepSheet && targetHasSheet;
      router.replace({
        pathname: '/hymn/[number]',
        params: {
          number: targetNumber,
          ...(tid !== hymnalId ? { hymnal: tid } : {}),
          ...(shouldSheet ? { sheet: 'true' } : {}),
        },
      });
    },
    [effectiveHymnalId, hymnalId, showSheet],
  );

  const navigatePrev = useCallback(() => {
    if (prevHymn) navigateToHymn(prevHymn.number, undefined, showSheet);
  }, [prevHymn, showSheet, navigateToHymn]);

  const navigateNext = useCallback(() => {
    if (nextHymn) navigateToHymn(nextHymn.number, undefined, showSheet);
  }, [nextHymn, showSheet, navigateToHymn]);

  const swipeGesture = Gesture.Race(
    Gesture.Fling()
      .direction(Directions.RIGHT)
      .enabled(!showSheet)
      .onEnd(() => navigatePrev()),
    Gesture.Fling()
      .direction(Directions.LEFT)
      .enabled(!showSheet)
      .onEnd(() => navigateNext()),
  );

  if (!hymn) {
    return (
      <View
        style={[
          styles.container,
          styles.centered,
          { backgroundColor: colors.background },
        ]}
      >
        <Text
          style={[
            styles.notFound,
            { color: colors.onSurfaceVariant, fontFamily: 'Inter_400Regular' },
          ]}
        >
          Hymn #{number} not found in {hymnal?.displayName ?? 'this hymnal'}.
        </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={[styles.backLink, { color: colors.secondary }]}>
            &lt;- Go back
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <GestureDetector gesture={swipeGesture}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Fixed Header */}
        <View
          style={[
            styles.header,
            {
              paddingTop: insets.top + 4,
              backgroundColor: colors.background,
              borderBottomColor: colors.outlineVariant,
            },
          ]}
        >
          <TouchableOpacity
            style={styles.headerBtn}
            onPress={() => router.back()}
            hitSlop={8}
          >
            <MaterialIcons name="close" size={24} color={colors.primary} />
          </TouchableOpacity>

          <View style={styles.headerInfo}>
            <Text
              style={[
                styles.headerNumber,
                { color: colors.secondary, fontFamily: 'Inter_600SemiBold' },
              ]}
            >
              HYMN {hymn.number}
            </Text>
            <Text
              style={[
                styles.headerTitle,
                { color: colors.primary, fontFamily: 'SourceSerif4_700Bold' },
              ]}
              numberOfLines={1}
            >
              {title}
            </Text>
          </View>

          <View style={styles.headerActions}>
            {sheetPages && (
              <TouchableOpacity
                style={styles.headerBtn}
                onPress={() => setShowSheet((v) => !v)}
                hitSlop={8}
                accessibilityLabel={showSheet ? 'Show lyrics' : 'Show sheet music'}
              >
                <MaterialIcons
                  name={showSheet ? 'lyrics' : 'music-note'}
                  size={24}
                  color={showSheet ? colors.secondary : colors.onSurfaceVariant}
                />
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={styles.headerBtn}
              onPress={() => toggleFavorite(hymn.number)}
              hitSlop={8}
              accessibilityLabel={favorited ? 'Remove bookmark' : 'Add bookmark'}
            >
              <MaterialIcons
                name={favorited ? 'bookmark' : 'bookmark-border'}
                size={24}
                color={favorited ? colors.secondary : colors.onSurfaceVariant}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Language switcher row */}
        {availableHymnals.length > 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={[styles.langRow, { borderBottomColor: colors.outlineVariant }]}
            contentContainerStyle={styles.langRowContent}
          >
            {availableHymnals.map((h) => {
              const isActive = h.id === effectiveHymnalId;
              return (
                <TouchableOpacity
                  key={h.id}
                  onPress={() => navigateToHymn(parseInt(number ?? '0', 10), h.id, showSheet)}
                  style={[
                    styles.langChip,
                    isActive && { borderBottomColor: colors.secondary, borderBottomWidth: 2 },
                  ]}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.langChipText,
                      {
                        fontFamily: isActive ? 'Inter_600SemiBold' : 'Inter_400Regular',
                        color: isActive ? colors.secondary : colors.onSurfaceVariant,
                      },
                    ]}
                  >
                    {h.displayName}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}

        {/* Sheet Music */}
        {showSheet && sheetPages ? (
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={[
              styles.sheetContent,
              { paddingBottom: insets.bottom + 100 },
            ]}
            showsVerticalScrollIndicator={false}
          >
            {sheetPages.map((src, i) => (
              <ZoomableSheet key={i} source={src} resetKey={hymn.number} />
            ))}
            <View style={[styles.metaFooter, { borderTopColor: colors.outlineVariant }]}>
              <Text style={[styles.metaText, { color: colors.onSurfaceVariant, fontFamily: 'Inter_400Regular' }]}>
                {hymnal?.displayName} · Hymn {hymn.number}
                {sheetPages.length > 1 ? ` · ${sheetPages.length} pages` : ''}
              </Text>
            </View>
          </ScrollView>
        ) : (
          /* Lyrics */
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={[
              styles.scrollContent,
              { paddingBottom: insets.bottom + 100 },
            ]}
            showsVerticalScrollIndicator={false}
          >
            {sections.map((section, idx) => {
              if (section.type === 'stanza') {
                return (
                  <StanzaBlock
                    key={idx}
                    section={section}
                    isActive={activeStanza === section.number}
                    onPress={() =>
                      setActiveStanza(
                        activeStanza === section.number ? null : section.number,
                      )
                    }
                    colors={colors}
                    scale={scale}
                  />
                );
              }
              return (
                <ChorusBlock key={idx} section={section} colors={colors} scale={scale} />
              );
            })}

            {/* Amen */}
            <View style={styles.amen}>
              <Text
                style={[
                  styles.amenText,
                  {
                    color: colors.secondary,
                    fontFamily: 'SourceSerif4_600SemiBold',
                    fontSize: 20 * scale,
                  },
                ]}
              >
                Amen.
              </Text>
            </View>

            {/* Metadata footer */}
            <View
              style={[styles.metaFooter, { borderTopColor: colors.outlineVariant }]}
            >
              <Text
                style={[
                  styles.metaText,
                  { color: colors.onSurfaceVariant, fontFamily: 'Inter_400Regular' },
                ]}
              >
                {hymnal?.displayName} · Hymn {hymn.number}
              </Text>
            </View>
          </ScrollView>
        )}

      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { justifyContent: 'center', alignItems: 'center', gap: 12, padding: 32 },
  notFound: { fontSize: 16, textAlign: 'center' },
  backLink: { fontSize: 15 },
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    gap: 8,
  },
  headerBtn: { padding: 8 },
  headerInfo: { flex: 1 },
  headerNumber: { fontSize: 11, letterSpacing: 1.6 },
  headerTitle: { fontSize: 20, lineHeight: 26 },
  headerActions: { flexDirection: 'row' },
  // Scroll
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 24 },
  // Stanza
  stanza: { marginBottom: 28, paddingLeft: 0 },
  stanzaNum: { fontSize: 12, letterSpacing: 1.2, marginBottom: 6 },
  lyricLine: { marginBottom: 2 },
  // Chorus
  chorus: {
    marginBottom: 28,
    paddingLeft: 16,
    marginLeft: 0,
    borderLeftWidth: 2,
  },
  chorusLabel: { fontSize: 11, letterSpacing: 1.4, marginBottom: 6 },
  // Amen
  amen: { alignItems: 'center', marginTop: 8, marginBottom: 32 },
  amenText: {},
  // Footer
  metaFooter: { borderTopWidth: 1, paddingTop: 16, gap: 4 },
  metaText: { fontSize: 12 },
  // Sheet music
  sheetContent: { paddingHorizontal: 12, paddingTop: 16, gap: 12 },
  // Language switcher
  langRow: { borderBottomWidth: 1, maxHeight: 44 },
  langRowContent: { paddingHorizontal: 12, gap: 0, alignItems: 'center' },
  langChip: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  langChipText: { fontSize: 13, letterSpacing: 0.2 },
});
