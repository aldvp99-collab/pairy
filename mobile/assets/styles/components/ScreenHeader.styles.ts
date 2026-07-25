import { StyleSheet } from 'react-native';

import { colors } from '../theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 20,
  },
  copy: { flex: 1, paddingRight: 12 },
  eyebrow: {
    color: colors.coral,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 7,
  },
  title: {
    color: colors.ink,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },
  description: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 7,
  },
  emojiWrap: {
    width: 62,
    height: 62,
    borderRadius: 22,
    backgroundColor: colors.mintPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 32 },
  segment: {
    marginHorizontal: 22,
    marginBottom: 18,
    padding: 4,
    borderRadius: 16,
    backgroundColor: colors.mintPale,
    flexDirection: 'row',
  },
  segmentItem: {
    flex: 1,
    minHeight: 42,
    borderRadius: 13,
    textAlign: 'center',
    textAlignVertical: 'center',
    paddingTop: 12,
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700',
  },
  segmentItemActive: {
    color: colors.ink,
    backgroundColor: colors.surface,
    fontWeight: '900',
    overflow: 'hidden',
  },
});
