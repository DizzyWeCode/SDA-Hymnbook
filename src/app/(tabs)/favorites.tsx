import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { useSettings } from '@/context/SettingsContext';
import { HYMNAL_MAP } from '@hymns';
import type { Hymn } from '@hymns';

function stripNumber(title: string) {
  return title.replace(/^\d+[\s.\-–]+/, '').trim();
}

export default function FavoritesScreen() {
  const { hymnalId, favorites, toggleFavorite, resolvedTheme } = useSettings();
  const colors = Colors[resolvedTheme];
  const insets = useSafeAreaInsets();

  const hymnal = HYMNAL_MAP[hymnalId];
  const hymnMap = new Map<number, Hymn>(
    (hymnal?.data ?? []).map((h) => [h.number, h]),
  );

  const bookmarked = favorites
    .map((n) => hymnMap.get(n))
    .filter((h): h is Hymn => h !== undefined);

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
          Bookmarks
        </Text>
        <Text
          style={[
            styles.headerSub,
            { color: colors.onSurfaceVariant, fontFamily: 'Inter_400Regular' },
          ]}
        >
          {hymnal?.displayName ?? '—'}
        </Text>
      </View>

      {bookmarked.length === 0 ? (
        /* Empty State */
        <View style={styles.emptyContainer}>
          <MaterialIcons
            name="bookmark-border"
            size={48}
            color={colors.outlineVariant}
          />
          <Text
            style={[
              styles.emptyTitle,
              { color: colors.onSurface, fontFamily: 'SourceSerif4_400Regular' },
            ]}
          >
            No bookmarks yet
          </Text>
          <Text
            style={[
              styles.emptyBody,
              { color: colors.onSurfaceVariant, fontFamily: 'Inter_400Regular' },
            ]}
          >
            Tap the bookmark icon on any hymn to save it here.
          </Text>
          <TouchableOpacity
            style={[styles.browseBtn, { borderColor: colors.primary }]}
            onPress={() => router.push('/hymns')}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.browseBtnText,
                { color: colors.primary, fontFamily: 'Inter_600SemiBold' },
              ]}
            >
              BROWSE HYMNS
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={bookmarked}
          keyExtractor={(h) => String(h.number)}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.row, { borderBottomColor: colors.outlineVariant }]}
              onPress={() => router.push(`/hymn/${item.number}`)}
              activeOpacity={0.55}
            >
              <Text
                style={[
                  styles.number,
                  { color: colors.secondary, fontFamily: 'Inter_600SemiBold' },
                ]}
              >
                {String(item.number).padStart(3, '0')}
              </Text>
              <Text
                style={[
                  styles.title,
                  { color: colors.onSurface, fontFamily: 'SourceSerif4_700Bold' },
                ]}
                numberOfLines={2}
              >
                {stripNumber(item.title)}
              </Text>
              <TouchableOpacity
                hitSlop={10}
                onPress={() => toggleFavorite(item.number)}
                accessibilityLabel="Remove bookmark"
              >
                <MaterialIcons
                  name="bookmark"
                  size={22}
                  color={colors.secondary}
                />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
          ListFooterComponent={
            <View style={[styles.footer, { borderTopColor: colors.outlineVariant }]}>
              <View
                style={[styles.footerDivider, { backgroundColor: colors.outlineVariant }]}
              />
              <Text
                style={[
                  styles.footerText,
                  { color: colors.onSurfaceVariant, fontFamily: 'SourceSerif4_400Regular' },
                ]}
              >
                Soli Deo Gloria
              </Text>
              <View
                style={[styles.footerDivider, { backgroundColor: colors.outlineVariant }]}
              />
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    gap: 2,
  },
  headerTitle: { fontSize: 24, lineHeight: 30 },
  headerSub: { fontSize: 13 },
  // Empty state
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 12,
  },
  emptyTitle: { fontSize: 20, marginTop: 8, textAlign: 'center' },
  emptyBody: { fontSize: 14, textAlign: 'center', lineHeight: 22 },
  browseBtn: {
    marginTop: 8,
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  browseBtnText: { fontSize: 12, letterSpacing: 1 },
  // List
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    gap: 10,
  },
  number: { fontSize: 13, letterSpacing: 1.4, width: 44 },
  title: { flex: 1, fontSize: 18, lineHeight: 24 },
  // Footer
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderTopWidth: 1,
    gap: 12,
  },
  footerDivider: { flex: 1, height: 1 },
  footerText: { fontSize: 15, fontStyle: 'italic' },
});
