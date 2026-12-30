import { StyleSheet } from 'react-native';

export const colors = {
  bg: '#EFF6FB',
  card: '#FFFEFC',
  ink: '#213347',
  mute: '#4A6074',
  brand: '#285786',
  hero: '#173454',
  onBrand: '#FFFFFF',
  tint: '#DDEDF9',
  sand: '#F6E8C7',
  line: '#D0DFEA',
  accent: '#AE3E58',
  overlay: 'rgba(23, 52, 84, 0.55)',
};

export const space = { sm: 8, md: 16, lg: 24 };
export const radius = { card: 16, input: 12, pill: 999 };
export const contentWidth = 560;

export const ui = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  scrollContent: {
    width: '100%',
    maxWidth: contentWidth,
    alignSelf: 'center',
    padding: space.md,
    gap: space.md,
  },
  body: { color: colors.mute, fontSize: 16, lineHeight: 23 },
  label: { color: colors.ink, fontSize: 15, fontWeight: '600' },
  input: {
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    color: colors.ink,
    fontSize: 16,
  },
  primary: {
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderRadius: radius.input,
    backgroundColor: colors.brand,
  },
  primaryText: { color: colors.onBrand, fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
