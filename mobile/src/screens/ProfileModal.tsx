import React, { useEffect, useRef } from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { PrimaryButton } from '../components/ui';
import { InterestTags } from './HomeScreen';
import { styles } from '../../assets/styles/screens/ProfileModal.styles';
import {
  DRINK_COSTS,
  INSUFFICIENT_DRINK_NOTICE,
} from '../constants/drinks';
import { useDrinks } from '../context/DrinkContext';

export interface ProfilePerson {
  name: string;
  age?: number;
  emoji: string;
  meta: string;
  bio: string;
  tagsLabel?: string;
  tags: string[];
  matchPercent?: number;
  commonInterestsText?: string;
  quote: string;
}

const DEFAULT_PERSON: ProfilePerson = {
  name: '윤서',
  age: 28,
  emoji: '🧑🏻‍🎨',
  meta: '일러스트레이터 · 8.9km',
  bio: '좋아하는 것을 오래 좋아하는 사람이에요.\n주말엔 전시를 보고 새로운 카페를 찾아요.',
  tagsLabel: '함께 좋아하는 것',
  tags: ['러닝', '애니메이션', '맛집탐방'],
  matchPercent: 82,
  commonInterestsText: '공통 관심사 3개',
  quote: '같이 한강을 달리고 맛있는 브런치 먹어요!',
};

interface ProfileModalProps {
  visible: boolean;
  onClose: () => void;
  person?: ProfilePerson;
}

export function ProfileModal({ visible, onClose, person }: ProfileModalProps) {
  const { spend } = useDrinks();
  const wasVisible = useRef(false);

  useEffect(() => {
    if (visible && !wasVisible.current) {
      spend(DRINK_COSTS.profileView, '프로필 보기');
    }
    wasVisible.current = visible;
  }, [spend, visible]);
  const {
    name,
    age,
    emoji,
    meta,
    bio,
    tagsLabel = '함께 좋아하는 것',
    tags,
    matchPercent,
    commonInterestsText,
    quote,
  } = person ?? DEFAULT_PERSON;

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
            <Text style={styles.profileEmoji}>{emoji}</Text>
            <View style={styles.onlineDot} />
          </View>
          <Text style={styles.profileName}>
            {name}
            {age ? `, ${age}` : ''}
          </Text>
          <Text style={styles.profileMeta}>{meta}</Text>
          <Text style={styles.profileMeta}>
            프로필 열람에 드링크 {DRINK_COSTS.profileView}개가 사용돼요.{' '}
            {INSUFFICIENT_DRINK_NOTICE}
          </Text>

          <Text style={styles.sectionTitle}>{name}님 소개</Text>
          <Text style={styles.profileBio}>{bio}</Text>

          {matchPercent !== undefined && (
            <View style={styles.scoreCard}>
              <Text style={styles.scoreValue}>{matchPercent}%</Text>
              <View>
                <Text style={styles.scoreTitle}>취향이 잘 맞아요</Text>
                <Text style={styles.scoreBody}>{commonInterestsText}</Text>
              </View>
            </View>
          )}

          <Text style={styles.sectionTitle}>{tagsLabel}</Text>
          <InterestTags tags={tags} />

          <Text style={styles.sectionTitle}>{name}님의 한마디</Text>
          <View style={styles.quote}>
            <Text style={styles.quoteText}>“{quote}”</Text>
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
