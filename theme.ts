import { StyleSheet } from 'react-native';

export const colors = {
  bg: '#f5f4ed',
  card: '#ffffff',
  ink: '#202e28',
  mute: '#53615a',
  brand: '#245741',
  forest: '#193c2f',
  leaf: '#e0ecdb',
  line: '#d9dfd4',
  accent: '#b23652',
  overlay: 'rgba(25, 44, 34, 0.55)',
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
  primaryText: { color: colors.card, fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
