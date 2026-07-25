import { StyleSheet } from 'react-native';
import { commonStyles } from '../common';
import { colors } from '../theme';

export const styles = StyleSheet.create({
  container: commonStyles.screen,
  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  back: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 32,
    color: colors.ink,
    lineHeight: 34,
    marginTop: -3,
  },
  headerTitle: { color: colors.ink, fontWeight: '800', fontSize: 16 },
  stepText: {
    width: 38,
    textAlign: 'right',
    color: colors.muted,
    fontWeight: '700',
  },
  progress: { paddingHorizontal: 24 },
  scroll: { padding: 24, paddingBottom: 140 },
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
  subtitle: { color: colors.muted, fontSize: 15, lineHeight: 23, marginTop: 10 },
  body: { marginTop: 34 },
  form: { gap: 16 },
  fieldTitle: { color: colors.ink, fontSize: 14, fontWeight: '800', marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  sticky: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 18,
    paddingBottom: 22,
    backgroundColor: 'rgba(247,251,248,0.96)',
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
});
