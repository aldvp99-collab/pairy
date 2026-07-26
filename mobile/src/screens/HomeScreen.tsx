import React from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { Logo, PrimaryButton } from '../components/ui';
import { MainNavigation, MainTab } from '../components/MainNavigation';
import { styles } from '../../assets/styles/screens/HomeScreen.styles';

interface HomeScreenProps {
  onProfile: () => void;
  onNavigate: (tab: MainTab) => void;
}

const hobbyCategories = [
  { icon: '🎨', label: '애니메이션' },
  { icon: '🎮', label: '게임' },
  { icon: '⚾', label: '야구' },
  { icon: '⚽', label: '축구' },
  { icon: '🎳', label: '볼링' },
  { icon: '🏸', label: '배드민턴' },
  { icon: '🏃', label: '러닝' },
  { icon: '⛰️', label: '등산' },
  { icon: '🎤', label: '음주가무' },
  { icon: '🍜', label: '맛집탐방' },
  { icon: '🐶', label: '애견' },
  { icon: '🏍️', label: '바이크' },
];

export function HomeScreen({ onProfile, onNavigate }: HomeScreenProps) {
  const shareHobbies = () => {
    Alert.alert(
      '취미를 공유하시겠어요?',
      '드링크 10개가 소모됩니다.',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '확인',
          onPress: () => {
            Alert.alert(
              '취미를 공유했어요!',
              '보낸 호감에서 공유한 취미를 확인할 수 있어요.',
              [{ text: '확인' }],
              { cancelable: false },
            );
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Logo compact />
        <Pressable
          style={styles.avatar}
          onPress={() => onNavigate('hideout')}
          accessibilityRole="button"
          accessibilityLabel="아지트로 이동"
        >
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
          <View style={styles.shareAction}>
            <PrimaryButton
              label="취미공유  [드링크 10개]"
              secondary
              onPress={shareHobbies}
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>취미로 발견하기</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={108}
          snapToAlignment="start"
          contentContainerStyle={styles.hobbyRow}
        >
          {hobbyCategories.map(hobby => (
            <Pressable
              key={hobby.label}
              style={styles.hobbyCard}
              onPress={() => onNavigate('hobby')}
            >
              <Text style={styles.hobbyIcon}>{hobby.icon}</Text>
              <Text style={styles.hobbyLabel}>{hobby.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.newCard}>
          <View>
            <Text style={styles.newKicker}>NEW CONNECTION</Text>
            <Text style={styles.newTitle}>
              새로운 이상형 3명이{'\n'}기다리고 있어요
            </Text>
          </View>
          <Text style={styles.newEmoji}>💌</Text>
        </View>
      </ScrollView>

      <MainNavigation activeTab="home" onNavigate={onNavigate} />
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
