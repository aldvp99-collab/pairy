import React, { useEffect, useState } from 'react';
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
import { ReportModal } from '../components/ReportModal';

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
  profileId?: string;
}

export function ProfileModal({
  visible,
  onClose,
  person,
  profileId,
}: ProfileModalProps) {
  const { unlockedProfileIds, unlockProfile } = useDrinks();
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
  const resolvedProfileId = profileId ?? name;
  const [access, setAccess] = useState<'confirm' | 'granted' | 'insufficient'>(
    'confirm',
  );
  const [reportOpen, setReportOpen] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setAccess(
      unlockedProfileIds.has(resolvedProfileId) ? 'granted' : 'confirm',
    );
  }, [resolvedProfileId, unlockedProfileIds, visible]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        {access !== 'granted' ? (
          <Pressable
            style={styles.accessStandalone}
            onPress={event => event.stopPropagation()}
          >
            <View style={styles.accessCard}>
              <View style={styles.accessIcon}>
                <Text style={styles.accessEmoji}>🥤</Text>
              </View>
              <Text style={styles.accessTitle}>
                {access === 'insufficient'
                  ? '드링크가 부족해요'
                  : `${name}님의 프로필을\n열람하시겠어요?`}
              </Text>
              <Text style={styles.accessBody}>
                {access === 'insufficient'
                  ? INSUFFICIENT_DRINK_NOTICE
                  : `최초 열람 시 드링크 ${DRINK_COSTS.profileView}개가 소모돼요.\n한 번 열람한 프로필은 이후 무료로 볼 수 있어요.`}
              </Text>
              <View style={styles.accessActions}>
                <PrimaryButton
                  label={
                    access === 'insufficient'
                      ? '닫기'
                      : `드링크 ${DRINK_COSTS.profileView}개로 열람하기`
                  }
                  onPress={() => {
                    if (access === 'insufficient') {
                      onClose();
                      return;
                    }
                    const result = unlockProfile(resolvedProfileId, name);
                    setAccess(
                      result === 'insufficient' ? 'insufficient' : 'granted',
                    );
                  }}
                />
                {access !== 'insufficient' && (
                  <PrimaryButton label="취소" secondary onPress={onClose} />
                )}
              </View>
            </View>
          </Pressable>
        ) : (
          <Pressable
            style={styles.modalSheet}
            onPress={event => event.stopPropagation()}
          >
            <SafeAreaView style={styles.container}>
              <View style={styles.header}>
                <Pressable onPress={onClose}>
                  <Text style={styles.close}>×</Text>
                </Pressable>
                <Text style={styles.headerTitle}>프로필</Text>
                <Pressable onPress={() => setReportOpen(true)}>
                  <Text style={styles.headerAction}>신고</Text>
                </Pressable>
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
            <ReportModal
              visible={reportOpen}
              target={`${name}님`}
              onClose={() => setReportOpen(false)}
            />
          </Pressable>
        )}
      </Pressable>
    </Modal>
  );
}
