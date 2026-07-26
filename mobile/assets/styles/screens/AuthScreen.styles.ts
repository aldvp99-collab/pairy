import { StyleSheet } from 'react-native';

import { colors, shadow } from '../theme';

export const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flexGrow: 1, paddingHorizontal: 24, paddingVertical: 28 },
  intro: { marginTop: 54, marginBottom: 28 },
  eyebrow: {
    color: colors.coral,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  title: {
    color: colors.ink,
    fontSize: 30,
    lineHeight: 40,
    fontWeight: '900',
    letterSpacing: -1.2,
  },
  welcomeTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
  },
  subtitle: { color: colors.muted, fontSize: 15, lineHeight: 23, marginTop: 10 },
  segment: {
    flexDirection: 'row',
    backgroundColor: colors.mintPale,
    borderRadius: 16,
    padding: 4,
    marginBottom: 26,
  },
  segmentItem: {
    flex: 1,
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
  },
  segmentActive: { backgroundColor: colors.surface, ...shadow },
  segmentText: { color: colors.muted, fontWeight: '700' },
  segmentTextActive: { color: colors.ink },
  form: { gap: 16 },
  forgot: {
    textAlign: 'center',
    color: colors.mintDark,
    fontWeight: '700',
    marginTop: 2,
  },
  signupCard: {
    backgroundColor: colors.surface,
    borderRadius: 28,
    padding: 26,
    alignItems: 'center',
    ...shadow,
  },
  idIcon: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: colors.coralPale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  idIconText: { color: colors.coral, fontSize: 22, fontWeight: '900' },
  cardTitle: { fontSize: 21, fontWeight: '900', color: colors.ink },
  cardBody: {
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 22,
    marginVertical: 12,
    marginBottom: 22,
  },
});
