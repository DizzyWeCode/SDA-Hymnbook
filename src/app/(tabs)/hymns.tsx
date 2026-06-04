import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { memo, useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, type ThemeColors } from '@/constants/Colors';
import { useSettings } from '@/context/SettingsContext';
import { HYMNAL_MAP, HYMNALS } from '@hymns';
import type { Hymn } from '@hymns';

function stripNumber(title: string) {
  return title.replace(/^\d+[\s.\-–]+/, '').trim();
}

const ROW_HEIGHT = 64;

const HymnRow = memo(function HymnRow({
  item,
  colors,
}: {
  item: Hymn;
  colors: ThemeColors;
}) {
  return (
    <TouchableOpacity
      style={[styles.row, { borderBottomColor: colors.outlineVariant }]}
      onPress={() => router.push(`/hymn/${item.number}`)}
      activeOpacity={0.55}
    >
      <View style={styles.numberCol}>
        <Text
          style={[
            styles.number,
            { color: colors.secondary, fontFamily: 'Inter_600SemiBold' },
          ]}
        >
          {String(item.number).padStart(3, '0')}
        </Text>
      </View>
      <Text
        style={[
          styles.title,
          { color: colors.onSurface, fontFamily: 'SourceSerif4_700Bold' },
        ]}
        numberOfLines={2}
      >
        {stripNumber(item.title)}
      </Text>
      <MaterialIcons name="chevron-right" size={18} color={colors.outlineVariant} />
    </TouchableOpacity>
  );
});

export default function HymnsScreen() {
  const { hymnalId, setHymnalId, resolvedTheme } = useSettings();
  const colors = Colors[resolvedTheme];
  const insets = useSafeAreaInsets();

  const [search, setSearch] = useState('');
  const [pickerVisible, setPickerVisible] = useState(false);
  const [keypadVisible, setKeypadVisible] = useState(false);
  const [keyInput, setKeyInput] = useState('');

  const hymnal = HYMNAL_MAP[hymnalId];
  const hymns = hymnal?.data ?? [];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return hymns;
    return hymns.filter((h) => {
      const clean = stripNumber(h.title).toLowerCase();
      return clean.includes(q) || String(h.number) === q.replace(/^0+/, '');
    });
  }, [hymns, search]);

  const handleKey = useCallback((key: string) => {
    if (key === 'del') {
      setKeyInput((p) => p.slice(0, -1));
    } else if (key === 'go') {
      const num = parseInt(keyInput, 10);
      if (hymns.find((h) => h.number === num)) {
        setKeypadVisible(false);
        setKeyInput('');
        router.push(`/hymn/${num}`);
      }
    } else if (keyInput.length < 4) {
      setKeyInput((p) => p + key);
    }
  }, [keyInput, hymns]);

  const renderItem = useCallback(
    ({ item }: { item: Hymn }) => <HymnRow item={item} colors={colors} />,
    [colors],
  );

  const keyExtractor = useCallback((item: Hymn) => String(item.number), []);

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
          Hymnal
        </Text>
        <TouchableOpacity
          style={styles.langBtn}
          onPress={() => setPickerVisible(true)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.langBtnText,
              { color: colors.secondary, fontFamily: 'Inter_600SemiBold' },
            ]}
          >
            {hymnal?.displayName ?? '—'}
          </Text>
          <MaterialIcons name="expand-more" size={18} color={colors.secondary} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View
        style={[styles.searchWrap, { backgroundColor: colors.background }]}
      >
        <View style={[styles.searchBox, { borderColor: colors.outline }]}>
          <MaterialIcons name="search" size={20} color={colors.outline} />
          <TextInput
            style={[
              styles.searchInput,
              { color: colors.onSurface, fontFamily: 'Inter_400Regular' },
            ]}
            placeholder="Search by number or title…"
            placeholderTextColor={colors.onSurfaceVariant}
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')} hitSlop={8}>
              <MaterialIcons name="close" size={16} color={colors.outline} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews
        maxToRenderPerBatch={20}
        initialNumToRender={20}
        windowSize={10}
        getItemLayout={(_, index) => ({ length: ROW_HEIGHT, offset: ROW_HEIGHT * index, index })}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text
              style={[
                styles.emptyText,
                { color: colors.onSurfaceVariant, fontFamily: 'Inter_400Regular' },
              ]}
            >
              No hymns found
            </Text>
          </View>
        }
      />

      {/* Floating keypad FAB */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary, bottom: insets.bottom + 68 }]}
        onPress={() => { setKeyInput(''); setKeypadVisible(true); }}
        activeOpacity={0.85}
        accessibilityLabel="Jump to hymn number"
      >
        <MaterialIcons name="dialpad" size={22} color={colors.onPrimary} />
      </TouchableOpacity>

      {/* Keypad Modal */}
      <Modal
        visible={keypadVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setKeypadVisible(false)}
      >
        <Pressable style={styles.keypadOverlay} onPress={() => setKeypadVisible(false)}>
          <Pressable
            style={[styles.keypadCard, { backgroundColor: colors.surface, borderColor: colors.outlineVariant }]}
          >
            {/* Display */}
            <View style={[styles.keypadDisplay, { borderColor: colors.outlineVariant }]}>
              <Text style={[styles.keypadDisplayText, { color: keyInput ? colors.primary : colors.onSurfaceVariant, fontFamily: 'Inter_700Bold' }]}>
                {keyInput || '—'}
              </Text>
            </View>
            {/* Keys */}
            {[['7','8','9'],['4','5','6'],['1','2','3'],['del','0','go']].map((row, r) => (
              <View key={r} style={styles.keypadRow}>
                {row.map((k) => {
                  const isGo = k === 'go';
                  const isDel = k === 'del';
                  const isGoDisabled = isGo && !hymns.find((h) => h.number === parseInt(keyInput, 10));
                  return (
                    <TouchableOpacity
                      key={k}
                      style={[
                        styles.keypadKey,
                        { borderColor: colors.outlineVariant },
                        isGo && { backgroundColor: isGoDisabled ? colors.surfaceContainerHigh : colors.secondary },
                      ]}
                      onPress={() => handleKey(k)}
                      activeOpacity={0.6}
                      disabled={isGo && isGoDisabled}
                    >
                      {isDel ? (
                        <MaterialIcons name="backspace" size={20} color={colors.onSurface} />
                      ) : isGo ? (
                        <MaterialIcons name="arrow-forward" size={20} color={isGoDisabled ? colors.onSurfaceVariant : '#fff'} />
                      ) : (
                        <Text style={[styles.keypadKeyText, { color: colors.onSurface, fontFamily: 'Inter_600SemiBold' }]}>{k}</Text>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
          </Pressable>
        </Pressable>
      </Modal>

      {/* Language Picker Modal */}
      <Modal
        visible={pickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setPickerVisible(false)}
        >
          <View
            style={[
              styles.modalSheet,
              {
                backgroundColor: colors.surface,
                borderColor: colors.outlineVariant,
              },
            ]}
          >
            <Text
              style={[
                styles.modalTitle,
                { color: colors.primary, fontFamily: 'Inter_700Bold' },
              ]}
            >
              SELECT HYMNAL
            </Text>
            <FlatList
              data={HYMNALS}
              keyExtractor={(h) => h.id}
              renderItem={({ item }) => {
                const isActive = item.id === hymnalId;
                return (
                  <TouchableOpacity
                    style={[
                      styles.modalRow,
                      { borderBottomColor: colors.outlineVariant },
                      isActive && { backgroundColor: colors.surfaceContainerLow },
                    ]}
                    onPress={() => {
                      setHymnalId(item.id);
                      setPickerVisible(false);
                    }}
                    activeOpacity={0.6}
                  >
                    <View style={styles.modalRowText}>
                      <Text
                        style={[
                          styles.modalLang,
                          {
                            color: isActive ? colors.secondary : colors.onSurface,
                            fontFamily: isActive
                              ? 'Inter_600SemiBold'
                              : 'Inter_400Regular',
                          },
                        ]}
                      >
                        {item.displayName}
                      </Text>
                      {item.incomplete && (
                        <Text
                          style={[
                            styles.modalIncomplete,
                            { color: colors.onSurfaceVariant, fontFamily: 'Inter_400Regular' },
                          ]}
                        >
                          {' '}(Incomplete)
                        </Text>
                      )}
                    </View>
                    <Text
                      style={[
                        styles.modalEnglish,
                        { color: colors.onSurfaceVariant, fontFamily: 'Inter_400Regular' },
                      ]}
                    >
                      {item.englishName}
                    </Text>
                    {isActive && (
                      <MaterialIcons
                        name="check"
                        size={18}
                        color={colors.secondary}
                      />
                    )}
                  </TouchableOpacity>
                );
              }}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 24, lineHeight: 30 },
  langBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  langBtnText: { fontSize: 13, letterSpacing: 0.4 },
  searchWrap: { paddingHorizontal: 20, paddingVertical: 12 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 12,
    height: 48,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 16, lineHeight: 20 },
  list: { flex: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: ROW_HEIGHT,
    borderBottomWidth: 1,
    gap: 10,
  },
  numberCol: { width: 44 },
  number: { fontSize: 13, letterSpacing: 1.4, lineHeight: 20 },
  title: { flex: 1, fontSize: 18, lineHeight: 24 },
  empty: { padding: 48, alignItems: 'center' },
  emptyText: { fontSize: 15 },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderWidth: 1,
    maxHeight: '70%',
    paddingTop: 20,
  },
  modalTitle: {
    fontSize: 11,
    letterSpacing: 1.2,
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  modalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  modalRowText: { flex: 1, flexDirection: 'row', alignItems: 'baseline' },
  modalLang: { fontSize: 16 },
  modalIncomplete: { fontSize: 13 },
  modalEnglish: { fontSize: 12, marginRight: 8 },
  // FAB
  fab: {
    position: 'absolute',
    right: 20,
    width: 52,
    height: 52,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Keypad
  keypadOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  keypadCard: {
    width: 280,
    borderWidth: 1,
    borderRadius: 4,
    padding: 16,
    gap: 10,
  },
  keypadDisplay: {
    borderWidth: 1,
    borderRadius: 4,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 4,
  },
  keypadDisplayText: { fontSize: 36, lineHeight: 42 },
  keypadRow: { flexDirection: 'row', gap: 10 },
  keypadKey: {
    flex: 1,
    height: 56,
    borderWidth: 1,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keypadKeyText: { fontSize: 20 },
});
