import { StyleSheet, View } from 'react-native';
import HomestayCard from '../components/HomestayCard';
import { HOMESTAYS } from '../data/homestays';
import { colors, space } from '../theme';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* TODO 4: add the search box */}
      {/* TODO 3: replace this single card with the list from fetchHomestays() */}
      <HomestayCard homestay={HOMESTAYS[0]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: space.md, gap: space.md, backgroundColor: colors.bg },
});
