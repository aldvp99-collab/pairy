import React from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PrimaryButton } from '../components/ui';
import { colors } from '../theme';
import { InterestTags } from './HomeScreen';

interface ProfileModalProps {
  visible: boolean;
  onClose: () => void;
}

export function ProfileModal({ visible, onClose }: ProfileModalProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Pressable onPress={onClose}>
            <Text style={styles.close}>×</Text>
          </Pressable>
          <Text style={styles.headerTitle}>프로필</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.profileHero}>
            <Text style={styles.profileEmoji}>🧑🏻‍🎨</Text>
            <View style={styles.onlineDot} />
          </View>
          <Text style={styles.profileName}>윤서, 28</Text>
          <Text style={styles.profileMeta}>일러스트레이터 · 8.9km</Text>
          <Text style={styles.profileBio}>
            좋아하는 것을 오래 좋아하는 사람이에요.{'\n'}
            주말엔 전시를 보고 새로운 카페를 찾아요.
          </Text>

          <View style={styles.scoreCard}>
            <Text style={styles.scoreValue}>82%</Text>
            <View>
              <Text style={styles.scoreTitle}>취향이 잘 맞아요</Text>
              <Text style={styles.scoreBody}>공통 관심사 3개</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>함께 좋아하는 것</Text>
          <InterestTags />

          <Text style={styles.sectionTitle}>윤서의 한마디</Text>
          <View style={styles.quote}>
            <Text style={styles.quoteText}>
              “같이 한강을 달리고 맛있는 브런치 먹어요!”
            </Text>
          </View>
        </ScrollView>

        <View style={styles.actions}>
          <PrimaryButton label="다음에 볼게요" secondary onPress={onClose} />
          <View style={styles.primaryAction}>
            <PrimaryButton label="좋아요 보내기  ♥" onPress={onClose} />
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    height: 58,
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  close: { width: 32, fontSize: 30, color: colors.ink },
  headerTitle: { color: colors.ink, fontWeight: '800', fontSize: 16 },
  headerSpacer: { width: 32 },
  scroll: { alignItems: 'center', padding: 24, paddingBottom: 120 },
  profileHero: {
    width: 176,
    height: 176,
    borderRadius: 58,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  profileEmoji: { fontSize: 100 },
  onlineDot: {
    position: 'absolute',
    right: 7,
    bottom: 12,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.mintDark,
    borderWidth: 4,
    borderColor: colors.background,
  },
  profileName: {
    color: colors.ink,
    fontSize: 28,
    fontWeight: '900',
    marginTop: 8,
  },
  profileMeta: { color: colors.muted, marginTop: 6, fontWeight: '600' },
  profileBio: {
    color: colors.ink,
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 18,
  },
  scoreCard: {
    alignSelf: 'stretch',
    backgroundColor: colors.mintPale,
    borderRadius: 22,
    padding: 18,
    marginTop: 26,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  scoreValue: { color: colors.mintDark, fontSize: 27, fontWeight: '900' },
  scoreTitle: { color: colors.ink, fontWeight: '900' },
  scoreBody: { color: colors.muted, fontSize: 12, marginTop: 4 },
  sectionTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 28,
    marginBottom: 14,
  },
  quote: {
    alignSelf: 'stretch',
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.line,
  },
  quoteText: {
    color: colors.ink,
    lineHeight: 23,
    textAlign: 'center',
    fontWeight: '700',
  },
  actions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderColor: colors.line,
    flexDirection: 'row',
    gap: 10,
  },
  primaryAction: { flex: 1 },
});
