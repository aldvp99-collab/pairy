import { StyleSheet } from 'react-native';
import { colors, shadow } from '../theme';

export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(23, 42, 43, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  card: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: colors.surface,
    borderRadius: 28,
    paddingHorizontal: 26,
    paddingVertical: 30,
    alignItems: 'center',
    ...shadow,
  },
  emojiWrap: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: colors.mintPale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  emoji: { fontSize: 46 },
  title: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 24,
  },
  actions: { width: '100%', gap: 10 },
});
