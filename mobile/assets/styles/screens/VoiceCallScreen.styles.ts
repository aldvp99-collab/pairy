import { StyleSheet } from 'react-native';
import { colors } from '../theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 70,
    paddingHorizontal: 30,
  },
  top: { alignItems: 'center' },
  status: { color: '#9FB3B0', fontSize: 13, fontWeight: '700', letterSpacing: 1 },
  name: { color: colors.white, fontSize: 26, fontWeight: '900', marginTop: 10 },
  timer: { color: '#9FB3B0', fontSize: 15, marginTop: 8, fontWeight: '700' },
  avatarWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 220,
    height: 220,
  },
  ripple: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.mint,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.mintPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 74 },
  callControls: { alignItems: 'center', gap: 10 },
  extendButton: {
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 18,
    paddingVertical: 11,
    marginBottom: 8,
  },
  extendText: { color: colors.white, fontSize: 13, fontWeight: '800' },
  extensionStatus: {
    color: colors.mint,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  endButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  endIcon: {
    color: colors.white,
    fontSize: 30,
    transform: [{ rotate: '135deg' }],
  },
  endLabel: { color: '#9FB3B0', fontSize: 12, fontWeight: '700' },
});
