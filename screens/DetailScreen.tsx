import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space, ui } from '../theme';
import type { RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';
import { formatPrice } from '../utils/formatPrice';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const { homestay } = route.params;
  const distance = distanceKm(SCHOOL, homestay).toFixed(1);

  return (
    <ScrollView
      style={ui.screen}
      contentContainerStyle={[ui.scrollContent, { paddingBottom: Math.max(insets.bottom, space.lg) }]}
    >
      <View style={styles.hero}>
        <Text style={styles.area}>{homestay.area}</Text>
        <Text accessibilityRole="header" style={styles.name}>{homestay.name}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(homestay.price)}</Text>
          <Text style={styles.unit}>/ đêm</Text>
        </View>
      </View>

      <View style={styles.info}>
        <Text accessibilityRole="header" style={ui.label}>Giới thiệu</Text>
        <Text style={ui.body}>{homestay.desc}</Text>
        <View style={styles.distanceRow}>
          <Text style={styles.distanceLabel}>Cách Đại học Đồng Tháp</Text>
          <Text style={styles.distance}>{distance} km</Text>
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.navigate('Booking', { homestay })}
        style={({ pressed }) => [ui.primary, pressed && ui.pressed]}
      >
        <Text style={ui.primaryText}>Đặt phòng</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { padding: space.lg, gap: space.sm, borderRadius: radius.card, backgroundColor: colors.hero },
  area: { fontSize: 15, color: colors.tint, fontWeight: '600' },
  name: { color: colors.onBrand, fontSize: 34, fontWeight: '800' },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', gap: 6 },
  price: { color: colors.onBrand, fontSize: 22, fontWeight: '700' },
  unit: { color: colors.tint, fontSize: 15 },
  info: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.line,
    padding: space.md,
    gap: space.sm,
  },
  distanceRow: {
    marginTop: space.sm,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.sm,
  },
  distanceLabel: { color: colors.mute, fontSize: 14 },
  distance: { color: colors.brand, fontSize: 18, fontWeight: '700' },
});
