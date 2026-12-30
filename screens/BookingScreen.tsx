import { useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space, ui } from '../theme';
import type { RootStackParamList } from '../types';
import { formatPrice } from '../utils/formatPrice';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

export default function BookingScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const { homestay } = route.params;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [breakfast, setBreakfast] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const nameValid = name.trim().length > 0;
  const phoneValid = /^0[0-9]{9}$/.test(phone);
  const nameError = submitted && !nameValid;
  const phoneError = submitted && !phoneValid;

  function reviewBooking() {
    setSubmitted(true);
    if (!nameValid || !phoneValid) return;
    Keyboard.dismiss();
    setConfirmVisible(true);
  }

  function closeConfirmation() {
    setConfirmVisible(false);
  }

  function confirmBooking() {
    closeConfirmation();
    navigation.popTo('Home', { bookedHomestay: homestay.name });
  }

  return (
    <KeyboardAvoidingView style={ui.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[ui.scrollContent, { paddingBottom: Math.max(insets.bottom, space.lg) }]}
      >
        <View style={styles.stay}>
          <Text accessibilityRole="header" style={styles.title}>{homestay.name}</Text>
          <Text style={styles.rate}>{formatPrice(homestay.price)} / đêm</Text>
        </View>
        <View style={styles.form}>
          <View style={styles.field}>
            <Text style={ui.label}>Họ tên</Text>
            <TextInput
              accessibilityLabel="Họ tên"
              value={name}
              onChangeText={setName}
              placeholder="Nhập họ và tên"
              placeholderTextColor={colors.mute}
              autoCapitalize="words"
              autoComplete="name"
              style={[ui.input, nameError && styles.invalid]}
            />
            {nameError && (
              <Text accessibilityLiveRegion="polite" style={styles.error}>Vui lòng nhập họ tên.</Text>
            )}
          </View>
          <View style={styles.field}>
            <Text style={ui.label}>Số điện thoại</Text>
            <TextInput
              accessibilityLabel="Số điện thoại"
              value={phone}
              onChangeText={setPhone}
              placeholder="Nhập số điện thoại"
              placeholderTextColor={colors.mute}
              keyboardType="phone-pad"
              autoComplete="tel"
              style={[ui.input, phoneError && styles.invalid]}
            />
            {phoneError && (
              <Text accessibilityLiveRegion="polite" style={styles.error}>Số điện thoại phải có 10 chữ số và bắt đầu bằng 0.</Text>
            )}
          </View>
          <View style={styles.switchRow}>
            <Text style={ui.label}>Có ăn sáng</Text>
            <Switch
              accessibilityLabel="Có ăn sáng"
              value={breakfast}
              onValueChange={setBreakfast}
              trackColor={{ false: colors.line, true: colors.brand }}
              thumbColor={breakfast ? colors.onBrand : colors.mute}
            />
          </View>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={reviewBooking}
          style={({ pressed }) => [ui.primary, pressed && ui.pressed]}
        >
          <Text style={ui.primaryText}>Xác nhận thông tin</Text>
        </Pressable>
      </ScrollView>

      <Modal visible={confirmVisible} animationType="fade" transparent onRequestClose={closeConfirmation}>
        <View style={styles.backdrop}>
          <ScrollView contentContainerStyle={styles.dialogScroll}>
            <View accessibilityViewIsModal style={styles.dialog}>
              <Text accessibilityRole="header" style={styles.dialogTitle}>Xác nhận đặt phòng</Text>
              <Text style={styles.dialogStay}>{homestay.name} · {formatPrice(homestay.price)} / đêm</Text>
              <View style={styles.summary}>
                <Text style={ui.body}>Họ tên: <Text style={ui.label}>{name.trim()}</Text></Text>
                <Text style={ui.body}>Số điện thoại: <Text style={ui.label}>{phone}</Text></Text>
                <Text style={ui.body}>Ăn sáng: <Text style={ui.label}>{breakfast ? 'Có' : 'Không'}</Text></Text>
              </View>
              <View style={styles.dialogActions}>
                <Pressable
                  accessibilityRole="button"
                  onPress={closeConfirmation}
                  style={({ pressed }) => [styles.secondary, pressed && ui.pressed]}
                >
                  <Text style={styles.secondaryText}>Huỷ</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={confirmBooking}
                  style={({ pressed }) => [ui.primary, styles.dialogButton, pressed && ui.pressed]}
                >
                  <Text style={ui.primaryText}>Đồng ý</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  stay: { padding: space.md, backgroundColor: colors.tint, borderRadius: radius.card, gap: 4 },
  title: { color: colors.ink, fontSize: 24, fontWeight: '800' },
  rate: { color: colors.brand, fontSize: 15, fontWeight: '600' },
  form: {
    padding: space.md,
    gap: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
  },
  field: { gap: 6 },
  invalid: { borderColor: colors.accent },
  error: { color: colors.accent, fontSize: 13, lineHeight: 18 },
  switchRow: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: space.sm,
  },
  backdrop: { flex: 1, backgroundColor: colors.overlay },
  dialogScroll: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: space.lg },
  dialog: { width: '100%', maxWidth: 420, padding: space.lg, borderRadius: radius.card, backgroundColor: colors.card, gap: space.sm },
  dialogTitle: { color: colors.ink, fontSize: 22, fontWeight: '800' },
  dialogStay: { color: colors.brand, fontSize: 15, fontWeight: '600' },
  summary: { paddingVertical: space.md, gap: 4 },
  dialogActions: { flexDirection: 'row', gap: space.sm },
  dialogButton: { flex: 1 },
  secondary: {
    flex: 1,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    padding: space.sm,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.line,
  },
  secondaryText: { color: colors.brand, fontSize: 16, fontWeight: '700' },
});
