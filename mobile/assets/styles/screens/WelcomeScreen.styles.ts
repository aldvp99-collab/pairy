import { StyleSheet } from 'react-native';

import { colors, shadow } from '../theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 54,
  },
  hero: {
    width: 250,
    height: 250,
    borderRadius: 90,
    backgroundColor: colors.mintPale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 26,
    transform: [{ rotate: '-3deg' }],
  },
  heroEmoji: { fontSize: 92, transform: [{ rotate: '3deg' }] },
  bubble: {
    position: 'absolute',
    top: 16,
    right: -14,
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 13,
    ...shadow,
  },
  bubbleText: { color: colors.mintDark, fontWeight: '800', fontSize: 12 },
  sparkleOne: {
    position: 'absolute',
    top: 70,
    left: 36,
    fontSize: 34,
    color: colors.yellow,
  },
  sparkleTwo: {
    position: 'absolute',
    top: 245,
    right: 42,
    fontSize: 24,
    color: colors.coral,
  },
  tagline: {
    color: colors.ink,
    fontSize: 25,
    fontWeight: '900',
    lineHeight: 35,
    textAlign: 'center',
    letterSpacing: -1,
    marginTop: 22,
  },
  helper: { color: colors.muted, fontSize: 14, marginTop: 12 },
  action: { position: 'absolute', bottom: 28, left: 24, right: 24 },
});
