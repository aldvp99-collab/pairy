import { StyleSheet } from 'react-native';

import { colors, shadow } from '../theme';

export const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 84,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 8,
    paddingHorizontal: 8,
    ...shadow,
  },
  item: { flex: 1, alignItems: 'center' },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: { backgroundColor: colors.coralPale },
  hobbyIconOffset: { transform: [{ translateY: -1 }] },
  icon: { color: colors.muted, fontSize: 23, lineHeight: 25 },
  label: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
  active: { color: colors.coral, fontWeight: '900' },
});
