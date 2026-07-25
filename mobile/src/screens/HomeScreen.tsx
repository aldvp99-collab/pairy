import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Logo, PrimaryButton } from '../components/ui';
import { colors, shadow } from '../theme';

export function HomeScreen({ onProfile }: { onProfile: () => void }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Logo compact />
        <Pressable style={styles.avatar}>
          <Text style={styles.avatarEmoji}>🐰</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.greeting}>
          <View>
            <Text style={styles.eyebrow}>SATURDAY, 25 JULY</Text>
            <Text style={styles.title}>오늘의 새로운 인연</Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>3</Text>
          </View>
        </View>

        <View style={styles.matchCard}>
          <View style={styles.matchVisual}>
            <View style={styles.personA}>
              <Text style={styles.personEmoji}>🧑🏻‍🎨</Text>
            </View>
            <View style={styles.heart}>
              <Text style={styles.heartText}>♥</Text>
            </View>
            <View style={styles.personB}>
              <Text style={styles.personEmoji}>🧑🏻‍💻</Text>
            </View>
          </View>
          <Text style={styles.matchTitle}>서로의 취향이 82% 닮았어요</Text>
          <InterestTags />
          <PrimaryButton label="프로필 자세히 보기" onPress={onProfile} />
        </View>

        <Text style={styles.sectionTitle}>취미로 발견하기</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hobbyRow}
        >
          {[['🏃', '러닝'], ['🎮', '게임'], ['🍜', '맛집'], ['🎬', '영화']].map(
            ([icon, label]) => (
              <View key={label} style={styles.hobbyCard}>
                <Text style={styles.hobbyIcon}>{icon}</Text>
                <Text style={styles.hobbyLabel}>{label}</Text>
              </View>
            ),
          )}
        </ScrollView>

        <View style={styles.newCard}>
          <View>
            <Text style={styles.newKicker}>NEW CONNECTION</Text>
            <Text style={styles.newTitle}>
              새로운 이상 3명이{'\n'}기다리고 있어요
            </Text>
          </View>
          <Text style={styles.newEmoji}>💌</Text>
        </View>
      </ScrollView>

      <BottomNavigation />
    </View>
  );
}

export function InterestTags() {
  return (
    <View style={styles.tags}>
      {['러닝', '애니메이션', '맛집탐방'].map(item => (
        <View key={item} style={styles.tag}>
          <Text style={styles.tagText}>#{item}</Text>
        </View>
      ))}
    </View>
  );
}

function BottomNavigation() {
  return (
    <View style={styles.navigation}>
      {[['⌂', '홈'], ['♧', '취미'], ['♡', '호감'], ['◌', '대화'], ['☺', '마이']].map(
        ([icon, label], index) => (
          <View key={label} style={styles.navItem}>
            <Text style={[styles.navIcon, index === 0 && styles.navActive]}>
              {icon}
            </Text>
            <Text style={[styles.navLabel, index === 0 && styles.navActive]}>
              {label}
            </Text>
          </View>
        ),
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 12,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 24 },
  scroll: { padding: 22, paddingBottom: 120 },
  greeting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  eyebrow: {
    color: colors.coral,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  title: {
    color: colors.ink,
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: -1,
  },
  countBadge: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: colors.coralPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: { color: colors.coral, fontWeight: '900', fontSize: 18 },
  matchCard: {
    backgroundColor: colors.surface,
    borderRadius: 30,
    padding: 20,
    marginTop: 18,
    ...shadow,
  },
  matchVisual: {
    height: 190,
    borderRadius: 24,
    backgroundColor: colors.mintPale,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  personA: {
    width: 90,
    height: 90,
    borderRadius: 34,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-6deg' }],
  },
  personB: {
    width: 90,
    height: 90,
    borderRadius: 34,
    backgroundColor: colors.lavender,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '6deg' }],
  },
  personEmoji: { fontSize: 50 },
  heart: {
    width: 42,
    height: 42,
    borderRadius: 21,
    zIndex: 2,
    marginHorizontal: -5,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  heartText: { color: colors.white, fontSize: 20 },
  matchTitle: {
    color: colors.ink,
    fontWeight: '900',
    fontSize: 19,
    textAlign: 'center',
    marginTop: 20,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginVertical: 16,
  },
  tag: {
    backgroundColor: colors.coralPale,
    paddingVertical: 8,
    paddingHorizontal: 11,
    borderRadius: 12,
  },
  tagText: { color: colors.coral, fontSize: 12, fontWeight: '800' },
  sectionTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 28,
    marginBottom: 14,
  },
  hobbyRow: { gap: 12, paddingRight: 20 },
  hobbyCard: {
    width: 96,
    height: 108,
    backgroundColor: colors.surface,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.line,
  },
  hobbyIcon: { fontSize: 34, marginBottom: 8 },
  hobbyLabel: { color: colors.ink, fontWeight: '800' },
  newCard: {
    marginTop: 26,
    borderRadius: 26,
    padding: 22,
    backgroundColor: colors.coral,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  newKicker: {
    color: '#FFD6D1',
    fontWeight: '900',
    fontSize: 10,
    letterSpacing: 1,
  },
  newTitle: {
    color: colors.white,
    fontWeight: '900',
    fontSize: 18,
    lineHeight: 26,
    marginTop: 8,
  },
  newEmoji: { fontSize: 46 },
  navigation: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 82,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: colors.line,
    paddingTop: 10,
  },
  navItem: { flex: 1, alignItems: 'center' },
  navIcon: { color: colors.muted, fontSize: 24 },
  navLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 3,
  },
  navActive: { color: colors.coral },
});
