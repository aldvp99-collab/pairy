import React, { useRef, useState } from 'react';
import {
  NativeSyntheticEvent,
  NativeScrollEvent,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { AppModal } from '../components/AppModal';
import { ComposeModal } from '../components/ComposeModal';
import { Logo, PrimaryButton } from '../components/ui';
import { MainNavigation, MainTab } from '../components/MainNavigation';
import { HOBBIES } from '../constants/hobbies';
import { styles } from '../../assets/styles/screens/HomeScreen.styles';
import {
  DRINK_COSTS,
  INSUFFICIENT_DRINK_NOTICE,
} from '../constants/drinks';
import { useDrinks } from '../context/DrinkContext';

interface HomeScreenProps {
  onProfile: () => void;
  onNavigate: (tab: MainTab) => void;
  onSelectHobbyCategory: (label: string) => void;
  badges?: Partial<Record<MainTab, boolean>>;
}

const candidatePool = [
  { emoji: '🧑🏻‍💻', match: 82, tags: ['러닝', '애니메이션', '맛집탐방'] },
  { emoji: '🧑🏻‍🚀', match: 76, tags: ['게임', '영화', '독서'] },
  { emoji: '🧑🏻‍🍳', match: 88, tags: ['맛집탐방', '와인', '요리'] },
  { emoji: '🧑🏻‍🎤', match: 71, tags: ['음악', '공연', '여행'] },
  { emoji: '🧑🏻‍⚕️', match: 90, tags: ['등산', '요가', '러닝'] },
  { emoji: '🧑🏻‍🏫', match: 79, tags: ['독서', '전시', '카페투어'] },
];

function pickCandidates() {
  return [...candidatePool].sort(() => Math.random() - 0.5).slice(0, 2);
}

export function HomeScreen({
  onProfile,
  onNavigate,
  onSelectHobbyCategory,
  badges,
}: HomeScreenProps) {
  const { spend } = useDrinks();
  const [candidates, setCandidates] = useState(pickCandidates);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pagerWidth, setPagerWidth] = useState(0);
  const pagerRef = useRef<ScrollView>(null);
  const [shareStep, setShareStep] = useState<
    'idle' | 'confirm' | 'compose' | 'done'
  >('idle');
  const [shareMessage, setShareMessage] = useState('');
  const [rerollConfirmOpen, setRerollConfirmOpen] = useState(false);

  const rerollCandidates = () => {
    if (!spend(DRINK_COSTS.newMatchRecommendation, '새로운 이성 추천')) {
      setRerollConfirmOpen(false);
      onNavigate('hideout');
      return;
    }
    setCandidates(pickCandidates());
    setActiveIndex(0);
    pagerRef.current?.scrollTo({ x: 0, animated: false });
  };

  const requestReroll = () => setRerollConfirmOpen(true);

  const handlePagerScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    if (!pagerWidth) return;
    const index = Math.round(event.nativeEvent.contentOffset.x / pagerWidth);
    setActiveIndex(index);
  };

  const shareHobbies = () => setShareStep('confirm');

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
        </View>

        <View style={styles.matchCard}>
          {candidates.length > 1 && (
            <View style={styles.pagerDots}>
              {candidates.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.pagerDot,
                    index === activeIndex && styles.pagerDotActive,
                  ]}
                />
              ))}
            </View>
          )}
          <View
            onLayout={event => setPagerWidth(event.nativeEvent.layout.width)}
          >
            {pagerWidth > 0 && (
              <ScrollView
                ref={pagerRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={handlePagerScrollEnd}
              >
                {candidates.map((person, index) => (
                  <View key={index} style={{ width: pagerWidth }}>
                    <View style={styles.matchVisual}>
                      <View style={styles.personA}>
                        <Text style={styles.personEmoji}>🧑🏻‍🎨</Text>
                      </View>
                      <View style={styles.heart}>
                        <Text style={styles.heartText}>♥</Text>
                      </View>
                      <View style={styles.personB}>
                        <Text style={styles.personEmoji}>{person.emoji}</Text>
                      </View>
                    </View>
                    <Text style={styles.matchTitle}>
                      서로의 취향이 {person.match}% 닮았어요
                    </Text>
                    <InterestTags tags={person.tags} />
                  </View>
                ))}
              </ScrollView>
            )}
          </View>
          <PrimaryButton label="프로필 자세히 보기" onPress={onProfile} />
          <View style={styles.shareAction}>
            <PrimaryButton
              label="취미 공유"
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
          {HOBBIES.map(hobby => (
            <Pressable
              key={hobby.key}
              style={styles.hobbyCard}
              onPress={() => onSelectHobbyCategory(hobby.label)}
            >
              <Text style={styles.hobbyIcon}>{hobby.emoji}</Text>
              <Text style={styles.hobbyLabel}>{hobby.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <Pressable
          style={styles.newCard}
          onPress={requestReroll}
          accessibilityRole="button"
          accessibilityLabel="새로운 이상형 보기"
        >
          <View>
            <Text style={styles.newKicker}>NEW CONNECTION</Text>
            <Text style={styles.newTitle}>
              새로운 이상형 {candidates.length}명이{'\n'}기다리고 있어요
            </Text>
          </View>
          <Text style={styles.newEmoji}>💌</Text>
        </Pressable>
      </ScrollView>

      <MainNavigation activeTab="home" onNavigate={onNavigate} badges={badges} />

      <AppModal
        visible={shareStep === 'confirm'}
        emoji="🥤"
        title="취미를 공유하시겠어요?"
        subtitle={`드링크 ${DRINK_COSTS.hobbyShare}개가 소모됩니다.`}
        actions={[
          {
            label: '확인',
            onPress: () => {
              if (spend(DRINK_COSTS.hobbyShare, '홈 취미 공유')) {
                setShareStep('compose');
              }
            },
          },
          { label: '취소', onPress: () => setShareStep('idle'), secondary: true },
        ]}
        onRequestClose={() => setShareStep('idle')}
      />
      <ComposeModal
        visible={shareStep === 'compose'}
        emoji="🗒️"
        title="어떤 취미를 나누고 싶나요?"
        subtitle="공유할 취미 이야기를 한 줄로 남겨주세요."
        placeholder="예: 요즘 한강 러닝에 빠졌어요!"
        value={shareMessage}
        onChangeText={setShareMessage}
        onSubmit={() => setShareStep('done')}
        onCancel={() => {
          setShareStep('idle');
          setShareMessage('');
        }}
      />
      <AppModal
        visible={shareStep === 'done'}
        emoji="🎉"
        title="취미를 공유했어요!"
        subtitle="보낸 호감에서 공유한 취미를 확인할 수 있어요."
        actions={[
          {
            label: '확인',
            onPress: () => {
              setShareStep('idle');
              setShareMessage('');
            },
          },
        ]}
      />
      <AppModal
        visible={rerollConfirmOpen}
        emoji="🥤"
        title="새로운 이상형을 확인하시겠어요?"
        subtitle={`드링크 ${DRINK_COSTS.newMatchRecommendation}개가 소모됩니다.\n${INSUFFICIENT_DRINK_NOTICE}`}
        actions={[
          {
            label: '확인',
            onPress: () => {
              setRerollConfirmOpen(false);
              rerollCandidates();
            },
          },
          {
            label: '취소',
            onPress: () => setRerollConfirmOpen(false),
            secondary: true,
          },
        ]}
        onRequestClose={() => setRerollConfirmOpen(false)}
      />
    </View>
  );
}

export function InterestTags({
  tags = ['러닝', '애니메이션', '맛집탐방'],
}: {
  tags?: string[];
}) {
  return (
    <View style={styles.tags}>
      {tags.map(item => (
        <View key={item} style={styles.tag}>
          <Text style={styles.tagText}>#{item}</Text>
        </View>
      ))}
    </View>
  );
}
