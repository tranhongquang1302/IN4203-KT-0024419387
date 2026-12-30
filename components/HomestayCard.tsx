import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space, ui } from '../theme';
import type { Homestay } from '../types';
import { formatPrice } from '../utils/formatPrice';

interface HomestayCardProps {
  homestay: Homestay;
  favorite: boolean;
  distance?: number;
  onPress: () => void;
  onLongPress: () => void;
}

const tileColors: Record<string, string> = {
  'Cao Lãnh': '#e1eddc',
  'Sa Đéc': '#f4e4dd',
  'Tháp Mười': '#f2e9ce',
  'Lấp Vò': '#e4e8ef',
};

export default function HomestayCard({
  homestay,
  favorite,
  distance,
  onPress,
  onLongPress,
}: HomestayCardProps) {
  const location = distance === undefined
    ? homestay.area
    : `${homestay.area} · ${distance.toFixed(1)} km`;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${homestay.name}, ${location}, ${formatPrice(homestay.price)}${favorite ? ', đã yêu thích' : ''}`}
      accessibilityHint="Chạm để xem chi tiết. Nhấn giữ để đổi trạng thái yêu thích."
      accessibilityActions={[{ name: 'favorite', label: 'Đổi trạng thái yêu thích' }]}
      onAccessibilityAction={(event) => {
        if (event.nativeEvent.actionName === 'favorite') onLongPress();
      }}
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [styles.card, pressed && ui.pressed]}
    >
      <View style={[styles.initialTile, { backgroundColor: tileColors[homestay.area] ?? colors.leaf }]}>
        <Text style={styles.initial}>{homestay.name.charAt(0).toUpperCase()}</Text>
      </View>
      <View style={styles.identity}>
        <Text style={styles.name}>{homestay.name}</Text>
        <Text style={styles.area}>{location}</Text>
      </View>
      <View style={styles.priceArea}>
        <Text style={styles.price}>{formatPrice(homestay.price)}</Text>
        {favorite && <Text style={styles.heart}>♥</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 66,
    paddingVertical: space.sm,
    paddingHorizontal: 12,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
  },
  initialTile: {
    width: 46,
    height: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: { color: colors.forest, fontSize: 24, fontWeight: '700' },
  identity: { flex: 1, gap: 3 },
  name: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  area: { color: colors.mute, fontSize: 13 },
  priceArea: { alignItems: 'flex-end' },
  price: { color: colors.brand, fontSize: 15, fontWeight: '700' },
  heart: { color: colors.accent, fontSize: 15 },
});
