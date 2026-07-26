import { StyleSheet } from 'react-native';
import { commonStyles } from '../common';
import { colors, shadow } from '../theme';

export const styles = StyleSheet.create({
  container: commonStyles.screen,
  scroll: { padding: 22, paddingBottom: 40 },
  hero: { alignItems: 'center', paddingVertical: 24 },
  avatar: {
    width: 112, height: 112, borderRadius: 40, backgroundColor: colors.yellow,
    alignItems: 'center', justifyContent: 'center', ...shadow,
  },
  avatarEmoji: { fontSize: 67 },
  onlineBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 14,
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12,
    backgroundColor: colors.mintPale,
  },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.mintDark },
  onlineText: { color: colors.mintDark, fontSize: 10, fontWeight: '800' },
  name: { color: colors.ink, fontSize: 24, fontWeight: '900', marginTop: 12 },
  location: { color: colors.muted, fontSize: 11, marginTop: 5 },
  bio: {
    color: colors.muted, fontSize: 13, lineHeight: 21, textAlign: 'center',
    marginTop: 15, paddingHorizontal: 18,
  },
  hobbyCard: {
    borderRadius: 22, backgroundColor: colors.surface, padding: 18,
    marginTop: 6, ...shadow,
  },
  sectionTitle: { color: colors.ink, fontSize: 14, fontWeight: '900' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 13 },
  chip: { backgroundColor: colors.mintPale, borderRadius: 13, paddingVertical: 8, paddingHorizontal: 11 },
  chipText: { color: colors.mintDark, fontSize: 11, fontWeight: '800' },
  quoteSectionTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 20,
    marginBottom: 10,
  },
  quoteCard: {
    borderRadius: 22,
    backgroundColor: colors.surface,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.line,
  },
  quoteText: {
    color: colors.ink,
    lineHeight: 21,
    fontWeight: '700',
    textAlign: 'center',
  },
  voiceCard: {
    borderRadius: 22, backgroundColor: colors.coralPale, padding: 17,
    flexDirection: 'row', alignItems: 'center', marginTop: 14,
  },
  voiceIcon: {
    width: 48, height: 48, borderRadius: 17, backgroundColor: colors.surface,
    alignItems: 'center', justifyContent: 'center',
  },
  voiceEmoji: { fontSize: 25 },
  voiceCopy: { flex: 1, marginLeft: 12 },
  voiceTitle: { color: colors.ink, fontSize: 13, fontWeight: '900' },
  voiceDescription: { color: colors.muted, fontSize: 10, marginTop: 5 },
  callButton: {
    minHeight: 56, borderRadius: 18, backgroundColor: colors.coral,
    alignItems: 'center', justifyContent: 'center', marginTop: 14, ...shadow,
  },
  callButtonText: { color: colors.white, fontSize: 16, fontWeight: '900' },
});
