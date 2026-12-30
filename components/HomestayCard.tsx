import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import type { Homestay } from '../types';

interface HomestayCardProps {
  homestay: Homestay;
}

// TODO 2: lay the card out as a row
// TODO 8: show the heart on marked cards
export default function HomestayCard({ homestay }: HomestayCardProps) {
  return (
    <View style={styles.card}>
      <Text>{homestay.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: space.md, borderRadius: radius.card, backgroundColor: colors.card },
});
