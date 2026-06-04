import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from 'expo-router/build/react-navigation/bottom-tabs';
import { Colors } from '@/constants/Colors';
import { useSettings } from '@/context/SettingsContext';

type TabConfig = {
  name: string;
  label: string;
  icon: keyof typeof MaterialIcons.glyphMap;
};

const TABS: TabConfig[] = [
  { name: 'hymns',     label: 'Hymns',     icon: 'menu-book' },
  { name: 'favorites', label: 'Bookmarks', icon: 'bookmark' },
  { name: 'settings',  label: 'Settings',  icon: 'settings' },
];

function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { resolvedTheme } = useSettings();
  const colors = Colors[resolvedTheme];

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.background,
          borderTopColor: colors.outlineVariant,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      {TABS.map((tab, index) => {
        const isFocused = state.index === index;
        const color = isFocused ? colors.secondary : colors.onSurfaceVariant;

        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tab}
            onPress={() => {
              const event = navigation.emit({
                type: 'tabPress',
                target: state.routes[index]?.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(state.routes[index]!.name);
              }
            }}
            activeOpacity={0.7}
            accessibilityRole="tab"
            accessibilityState={{ selected: isFocused }}
            accessibilityLabel={tab.label}
          >
            {isFocused && (
              <View
                style={[styles.overline, { backgroundColor: colors.secondary }]}
              />
            )}
            <MaterialIcons name={tab.icon} size={22} color={color} />
            <Text style={[styles.label, { color, fontFamily: 'Inter_700Bold' }]}>
              {tab.label.toUpperCase()}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    minHeight: 60,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 6,
    paddingBottom: 4,
    gap: 2,
  },
  overline: {
    position: 'absolute',
    top: 0,
    left: 12,
    right: 12,
    height: 2,
  },
  label: {
    fontSize: 9,
    letterSpacing: 0.6,
  },
});

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="hymns" />
      <Tabs.Screen name="favorites" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}
