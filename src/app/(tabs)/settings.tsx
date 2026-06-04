import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, type ThemeColors } from '@/constants/Colors';
import { useSettings } from '@/context/SettingsContext';
import { HYMNALS } from '@hymns';
import type { FontSize, Theme } from '@/context/SettingsContext';

const FONT_SIZES: { label: string; value: FontSize }[] = [
  { label: 'A', value: 'small' },
  { label: 'A', value: 'medium' },
  { label: 'A', value: 'large' },
];

function SectionLabel({
  label,
  colors,
}: {
  label: string;
  colors: ThemeColors;
}) {
  return (
    <Text
      style={[
        styles.sectionLabel,
        { color: colors.onSurfaceVariant, fontFamily: 'Inter_700Bold' },
      ]}
    >
      {label}
    </Text>
  );
}

export default function SettingsScreen() {
  const { hymnalId, fontSize, theme, resolvedTheme, setHymnalId, setFontSize, setTheme } =
    useSettings();
  const colors = Colors[resolvedTheme];
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 8,
            borderBottomColor: colors.outlineVariant,
            backgroundColor: colors.background,
          },
        ]}
      >
        <Text
          style={[
            styles.headerTitle,
            { color: colors.primary, fontFamily: 'SourceSerif4_700Bold' },
          ]}
        >
          Settings
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Font Size */}
        <View style={styles.section}>
          <SectionLabel label="TEXT SIZE" colors={colors} />
          <View
            style={[
              styles.segmentRow,
              { borderColor: colors.outlineVariant, backgroundColor: colors.surface },
            ]}
          >
            {FONT_SIZES.map(({ label, value }, idx) => {
              const isActive = fontSize === value;
              const fontSize_ = idx === 0 ? 14 : idx === 1 ? 18 : 22;
              return (
                <TouchableOpacity
                  key={value}
                  style={[
                    styles.segment,
                    isActive && { backgroundColor: colors.primary },
                    idx < FONT_SIZES.length - 1 && {
                      borderRightWidth: 1,
                      borderRightColor: colors.outlineVariant,
                    },
                  ]}
                  onPress={() => setFontSize(value)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.segmentText,
                      {
                        fontSize: fontSize_,
                        color: isActive ? colors.onPrimary : colors.onSurface,
                        fontFamily: 'SourceSerif4_400Regular',
                      },
                    ]}
                  >
                    {label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Theme */}
        <View style={[styles.section, { borderTopColor: colors.outlineVariant }]}>
          <SectionLabel label="APPEARANCE" colors={colors} />
          <View
            style={[
              styles.row,
              { borderColor: colors.outlineVariant, backgroundColor: colors.surface },
            ]}
          >
            <Text
              style={[
                styles.rowLabel,
                { color: colors.onSurface, fontFamily: 'Inter_400Regular' },
              ]}
            >
              Dark Mode
            </Text>
            <Switch
              value={resolvedTheme === 'dark'}
              onValueChange={(v) => setTheme(v ? 'dark' : 'light')}
              trackColor={{ true: colors.secondary, false: colors.outlineVariant }}
              thumbColor={colors.surface}
            />
          </View>
          <View
            style={[
              styles.row,
              {
                borderColor: colors.outlineVariant,
                borderTopWidth: 1,
                backgroundColor: colors.surface,
              },
            ]}
          >
            <Text
              style={[
                styles.rowLabel,
                { color: colors.onSurface, fontFamily: 'Inter_400Regular' },
              ]}
            >
              Follow System Theme
            </Text>
            <Switch
              value={theme === 'system'}
              onValueChange={(v) => setTheme(v ? 'system' : resolvedTheme)}
              trackColor={{ true: colors.secondary, false: colors.outlineVariant }}
              thumbColor={colors.surface}
            />
          </View>
        </View>

        {/* Hymnal Selection */}
        <View style={[styles.section, { borderTopColor: colors.outlineVariant }]}>
          <SectionLabel label="ACTIVE HYMNAL" colors={colors} />
          <View
            style={[
              styles.hymnalList,
              { borderColor: colors.outlineVariant, backgroundColor: colors.surface },
            ]}
          >
            {HYMNALS.map((h, idx) => {
              const isActive = h.id === hymnalId;
              return (
                <TouchableOpacity
                  key={h.id}
                  style={[
                    styles.hymnalRow,
                    idx > 0 && { borderTopWidth: 1, borderTopColor: colors.outlineVariant },
                    isActive && { backgroundColor: colors.surfaceContainerLow },
                  ]}
                  onPress={() => setHymnalId(h.id)}
                  activeOpacity={0.6}
                >
                  <View style={styles.hymnalRowInner}>
                    <Text
                      style={[
                        styles.hymnalName,
                        {
                          color: isActive ? colors.secondary : colors.onSurface,
                          fontFamily: isActive ? 'Inter_600SemiBold' : 'Inter_400Regular',
                        },
                      ]}
                    >
                      {h.displayName}
                    </Text>
                    {h.incomplete && (
                      <Text
                        style={[
                          styles.incompleteTag,
                          { color: colors.onSurfaceVariant, fontFamily: 'Inter_400Regular' },
                        ]}
                      >
                        {' '}(Incomplete)
                      </Text>
                    )}
                  </View>
                  <Text
                    style={[
                      styles.hymnalCount,
                      { color: colors.onSurfaceVariant, fontFamily: 'Inter_400Regular' },
                    ]}
                  >
                    {h.data.length} hymns
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* About */}
        <View style={[styles.section, { borderTopColor: colors.outlineVariant }]}>
          <SectionLabel label="ABOUT" colors={colors} />
          <View
            style={[
              styles.aboutCard,
              { borderColor: colors.outlineVariant, backgroundColor: colors.surface },
            ]}
          >
            <Text
              style={[
                styles.aboutTitle,
                { color: colors.primary, fontFamily: 'SourceSerif4_700Bold' },
              ]}
            >
              Minimalist Hymnal
            </Text>
            <Text
              style={[
                styles.aboutBody,
                { color: colors.onSurfaceVariant, fontFamily: 'Inter_400Regular' },
              ]}
            >
              A scholarly, reverent hymn reader for congregants, choir members, and clergy.
              Designed in the Minimalist-Traditional tradition — clear typography, quiet
              interface, sacred text foremost.
            </Text>
            <Text
              style={[
                styles.aboutMeta,
                { color: colors.outlineVariant, fontFamily: 'Inter_400Regular' },
              ]}
            >
              22 hymnals · 6 000+ hymns · Offline
            </Text>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 24, lineHeight: 30 },
  section: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 8,
    borderTopWidth: 0,
  },
  sectionLabel: { fontSize: 11, letterSpacing: 1.1, marginBottom: 10 },
  // Segment (font size)
  segmentRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 4,
    overflow: 'hidden',
  },
  segment: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  segmentText: { lineHeight: 28 },
  // Row (theme toggles)
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderRadius: 4,
    borderBottomWidth: 0,
  },
  rowLabel: { flex: 1, fontSize: 15 },
  // Hymnal list
  hymnalList: {
    borderWidth: 1,
    borderRadius: 4,
    overflow: 'hidden',
  },
  hymnalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  hymnalRowInner: { flex: 1, flexDirection: 'row', alignItems: 'baseline' },
  hymnalName: { fontSize: 15 },
  incompleteTag: { fontSize: 12 },
  hymnalCount: { fontSize: 12 },
  // About
  aboutCard: {
    borderWidth: 1,
    borderRadius: 4,
    padding: 16,
    gap: 8,
  },
  aboutTitle: { fontSize: 18 },
  aboutBody: { fontSize: 14, lineHeight: 22 },
  aboutMeta: { fontSize: 12, marginTop: 4 },
});
