import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import HomestayCard from '../components/HomestayCard';
import { fetchHomestays } from '../services/api';
import { colors, contentWidth, radius, space, ui } from '../theme';
import type { Homestay, RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [query, setQuery] = useState('');
  const [nearestFirst, setNearestFirst] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    let active = true;
    fetchHomestays()
      .then((data) => {
        if (active) setHomestays(data);
      })
      .catch(() => {
        if (active) setHasError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const search = query.trim().toLocaleLowerCase('vi-VN');
  const results = homestays
    .filter((homestay) => homestay.name.toLocaleLowerCase('vi-VN').includes(search))
    .map((homestay) => ({ homestay, distance: distanceKm(SCHOOL, homestay) }));

  if (nearestFirst) {
    results.sort((first, second) => first.distance - second.distance);
  }

  function toggleFavorite(id: string) {
    setFavorites((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const bookedHomestay = route.params?.bookedHomestay;

  return (
    <View style={ui.screen}>
      {bookedHomestay && (
        <View style={styles.notice}>
          <View style={styles.noticeCopy} accessibilityRole="alert" accessibilityLiveRegion="polite">
            <Text style={styles.noticeTitle}>Đặt phòng thành công</Text>
            <Text style={styles.noticeName}>{bookedHomestay}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Đóng thông báo"
            hitSlop={4}
            onPress={() => navigation.setParams({ bookedHomestay: undefined })}
            style={styles.iconButton}
          >
            <Text style={styles.clear}>×</Text>
          </Pressable>
        </View>
      )}

      <FlatList
        style={styles.list}
        contentContainerStyle={[styles.listContent, { paddingBottom: Math.max(insets.bottom, space.lg) }]}
        data={results}
        keyExtractor={({ homestay }) => homestay.id}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.hero}>
              <Text accessibilityRole="header" style={styles.heroTitle}>Homestay quanh Trường</Text>
              <Text style={styles.heroBody}>Tìm chỗ ở gần Đại học Đồng Tháp</Text>
            </View>
            <View style={styles.searchRow}>
              <View style={styles.searchIcon} accessible={false}>
                <View style={styles.searchCircle} />
                <View style={styles.searchHandle} />
              </View>
              <TextInput
                accessibilityLabel="Tìm theo tên"
                value={query}
                onChangeText={setQuery}
                placeholder="Tìm theo tên"
                placeholderTextColor={colors.mute}
                returnKeyType="search"
                style={styles.searchInput}
              />
              {query.length > 0 && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Xóa tìm kiếm"
                  onPress={() => setQuery('')}
                  style={styles.iconButton}
                >
                  <Text style={styles.clear}>×</Text>
                </Pressable>
              )}
            </View>
            <View style={styles.toolbar}>
              <Text accessibilityRole="header" style={styles.resultsTitle}>
                {loading || hasError ? 'Danh sách' : `${results.length} homestay`}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: nearestFirst }}
                onPress={() => setNearestFirst((selected) => !selected)}
                style={({ pressed }) => [styles.sort, nearestFirst && styles.sortActive, pressed && ui.pressed]}
              >
                <Text style={styles.sortText}>{nearestFirst ? '✓' : '↕'}  Gần Trường nhất</Text>
              </Pressable>
            </View>
          </View>
        }
        renderItem={({ item: { homestay, distance } }) => (
          <HomestayCard
            homestay={homestay}
            favorite={favorites.has(homestay.id)}
            distance={nearestFirst ? distance : undefined}
            onPress={() => navigation.navigate('Detail', { homestay })}
            onLongPress={() => toggleFavorite(homestay.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            {loading
              ? <ActivityIndicator accessibilityLabel="Đang tải homestay" color={colors.brand} size="large" />
              : <Text accessibilityLiveRegion="polite" style={ui.body}>{hasError ? 'Không tải được danh sách' : 'Không tìm thấy'}</Text>}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  list: { flex: 1 },
  listContent: { width: '100%', maxWidth: contentWidth, alignSelf: 'center', paddingHorizontal: space.md, gap: space.sm },
  header: { gap: 12 },
  hero: { backgroundColor: colors.forest, padding: 18, borderRadius: radius.card, gap: 5 },
  heroTitle: { color: colors.card, fontSize: 24, fontWeight: '800' },
  heroBody: { color: colors.leaf, fontSize: 14, lineHeight: 20 },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.input,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    minHeight: 48,
    paddingLeft: 14,
    gap: 9,
  },
  searchIcon: { width: 17, height: 17 },
  searchCircle: { width: 13, height: 13, borderWidth: 1.7, borderColor: colors.mute, borderRadius: 8 },
  searchHandle: {
    position: 'absolute',
    top: 12,
    left: 10,
    width: 7,
    height: 2,
    borderRadius: 1,
    backgroundColor: colors.mute,
    transform: [{ rotate: '45deg' }],
  },
  searchInput: { color: colors.ink, flex: 1, fontSize: 16, minHeight: 46, paddingVertical: 8, paddingRight: 8 },
  iconButton: { minWidth: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  clear: { color: colors.brand, fontSize: 24, lineHeight: 27 },
  toolbar: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between', gap: space.sm },
  resultsTitle: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  sort: {
    minHeight: 44,
    paddingHorizontal: 12,
    paddingVertical: 7,
    justifyContent: 'center',
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  sortActive: { backgroundColor: colors.leaf, borderColor: colors.brand },
  sortText: { color: colors.brand, fontSize: 13, fontWeight: '600' },
  empty: { alignItems: 'center', paddingVertical: 42 },
  notice: {
    width: '92%',
    maxWidth: contentWidth - 2 * space.md,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: space.sm,
    borderRadius: radius.input,
    paddingLeft: 14,
    backgroundColor: colors.leaf,
  },
  noticeCopy: { flex: 1, paddingVertical: space.sm, gap: 2 },
  noticeTitle: { color: colors.forest, fontSize: 15, fontWeight: '700' },
  noticeName: { color: colors.mute, fontSize: 14 },
});
