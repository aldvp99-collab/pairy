import React, { useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, Text, View } from 'react-native';
import { MainNavigation, MainTab } from '../components/MainNavigation';
import { ScreenHeader, SegmentTabs } from '../components/ScreenHeader';
import { AppModal } from '../components/AppModal';
import { ComposeModal } from '../components/ComposeModal';
import { HeartIcon } from '../../assets/icons';
import { colors } from '../../assets/styles/theme';
import { styles } from '../../assets/styles/screens/LikesScreen.styles';
import { ProfileModal } from './ProfileModal';
import { DRINK_COSTS } from '../constants/drinks';
import { useDrinks } from '../context/DrinkContext';

type LikeMode = 'received' | 'sent';

interface LikePerson {
  emoji: string;
  name: string;
  age: number;
  meta: string;
  match: number;
  tags: string[];
  message: string;
  replied?: boolean;
}

const initialReceived: LikePerson[] = [
  {
    emoji: '🧑🏻‍🍳',
    name: '정우',
    age: 30,
    meta: '바리스타 · 4.2km',
    match: 91,
    tags: ['맛집탐방', '러닝'],
    message: '같이 새로운 카페를 찾아보고 싶어요.',
  },
  {
    emoji: '🧑🏻‍🚀',
    name: '도윤',
    age: 29,
    meta: '개발자 · 7.8km',
    match: 84,
    tags: ['게임', '영화'],
    message: '좋아하는 게임 이야기가 궁금해요!',
  },
];

const sent: LikePerson[] = [
  {
    emoji: '🧑🏻‍🎨',
    name: '윤서',
    age: 28,
    meta: '일러스트레이터 · 8.9km',
    match: 82,
    tags: ['러닝', '전시'],
    message: '답장이 왔어요! 지금 대화를 시작해보세요.',
    replied: true,
  },
  {
    emoji: '🧑🏻‍🔬',
    name: '서연',
    age: 27,
    meta: '연구원 · 11.3km',
    match: 78,
    tags: ['영화', '독서'],
    message: '어제 좋아요를 보냈어요.',
  },
];

export function LikesScreen({
  onNavigate,
  badges,
  onRequestChat,
}: {
  onNavigate: (tab: MainTab) => void;
  badges?: Partial<Record<MainTab, boolean>>;
  onRequestChat: (person: { name: string; emoji: string }) => void;
}) {
  const { spend } = useDrinks();
  const [mode, setMode] = useState<LikeMode>('received');
  const [received, setReceived] = useState<LikePerson[]>(initialReceived);
  const [likeSendTarget, setLikeSendTarget] = useState<LikePerson | null>(null);
  const [likeSendStep, setLikeSendStep] = useState<
    'confirm' | 'compose' | 'done' | null
  >(null);
  const [likeMessage, setLikeMessage] = useState('');
  const [profileTarget, setProfileTarget] = useState<LikePerson | null>(null);
  const slideAnims = useRef(new Map<string, Animated.Value>()).current;

  const people = mode === 'received' ? received : sent;

  const getSlideAnim = (key: string) => {
    if (!slideAnims.has(key)) {
      slideAnims.set(key, new Animated.Value(0));
    }
    return slideAnims.get(key)!;
  };

  const dismissReceived = (name: string) => {
    Animated.timing(getSlideAnim(name), {
      toValue: 1,
      duration: 260,
      useNativeDriver: true,
    }).start(() => {
      setReceived(current => current.filter(person => person.name !== name));
    });
  };

  const requestSendLike = (person: LikePerson) => {
    setLikeSendTarget(person);
    setLikeSendStep('confirm');
  };

  const resetLikeSend = () => {
    setLikeSendStep(null);
    setLikeSendTarget(null);
    setLikeMessage('');
  };

  return (
    <View style={styles.container}>
      <ScreenHeader
        eyebrow="HEART SIGNAL"
        title="호감"
        description="나에게 도착한 마음과 내가 보낸 마음을 확인해요."
        icon={<HeartIcon size={32} color={colors.coral} filled />}
      />
      <SegmentTabs
        value={mode}
        onChange={setMode}
        options={[
          { value: 'received', label: `받은 호감 ${received.length}` },
          { value: 'sent', label: `보낸 호감 ${sent.length}` },
        ]}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.notice}>
          <Text style={styles.noticeEmoji}>{mode === 'received' ? '💌' : '🕊️'}</Text>
          <View style={styles.noticeCopy}>
            <Text style={styles.noticeTitle}>
              {mode === 'received'
                ? '새로운 마음이 도착했어요'
                : '진심은 천천히 기다려주세요'}
            </Text>
            <Text style={styles.noticeText}>
              {mode === 'received'
                ? '프로필을 살펴보고 편안하게 답해보세요.'
                : '상대가 답하면 바로 알려드릴게요.'}
            </Text>
          </View>
        </View>

        {people.map(person => (
          <Animated.View
            key={person.name}
            style={[
              styles.personCard,
              mode === 'received' && {
                transform: [
                  {
                    translateX: getSlideAnim(person.name).interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, 500],
                    }),
                  },
                ],
                opacity: getSlideAnim(person.name).interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 0],
                }),
              },
            ]}
          >
            <View style={styles.personTop}>
              <View style={styles.avatar}>
                <Text style={styles.avatarEmoji}>{person.emoji}</Text>
                <View style={styles.online} />
              </View>
              <View style={styles.personCopy}>
                <Text style={styles.name}>{person.name}, {person.age}</Text>
                <Text style={styles.meta}>{person.meta}</Text>
                <View style={styles.tags}>
                  {person.tags.map(tag => (
                    <Text key={tag} style={styles.tag}>#{tag}</Text>
                  ))}
                </View>
                {mode === 'sent' && person.replied && (
                  <View style={styles.repliedBadge}>
                    <Text style={styles.repliedBadgeText}>답장 도착</Text>
                  </View>
                )}
              </View>
              <View style={styles.match}>
                <Text style={styles.matchValue}>{person.match}%</Text>
                <Text style={styles.matchLabel}>취향</Text>
              </View>
            </View>
            <View style={styles.message}>
              <Text style={styles.messageText}>“{person.message}”</Text>
            </View>
            <View style={styles.actions}>
              {mode === 'received' ? (
                <>
                  <Pressable
                    style={styles.secondaryButton}
                    onPress={() => dismissReceived(person.name)}
                  >
                    <Text style={styles.secondaryText}>다음에 볼게요</Text>
                  </Pressable>
                  <Pressable
                    style={styles.primaryButton}
                    onPress={() => requestSendLike(person)}
                  >
                    <Text style={styles.primaryText}>호감 보내기 ♥</Text>
                  </Pressable>
                </>
              ) : (
                <>
                  <Pressable
                    style={styles.secondaryButton}
                    onPress={() => setProfileTarget(person)}
                  >
                    <Text style={styles.secondaryText}>프로필 보기</Text>
                  </Pressable>
                  {person.replied ? (
                    <Pressable
                      style={styles.primaryButton}
                      onPress={() =>
                        onRequestChat({ name: person.name, emoji: person.emoji })
                      }
                    >
                      <Text style={styles.primaryText}>대화하기</Text>
                    </Pressable>
                  ) : (
                    <Pressable style={styles.waitingButton} disabled>
                      <Text style={styles.waitingText}>답장 기다리는 중</Text>
                    </Pressable>
                  )}
                </>
              )}
            </View>
          </Animated.View>
        ))}
      </ScrollView>

      <MainNavigation activeTab="likes" onNavigate={onNavigate} badges={badges} />

      <AppModal
        visible={likeSendStep === 'confirm'}
        emoji="💌"
        title="호감을 보내시겠어요?"
        subtitle={`드링크 ${DRINK_COSTS.likeSend}개가 소모됩니다.`}
        actions={[
          {
            label: '확인',
            onPress: () => {
              if (spend(DRINK_COSTS.likeSend, '받은 호감에 호감 보내기')) {
                setLikeSendStep('compose');
              }
            },
          },
          { label: '취소', onPress: resetLikeSend, secondary: true },
        ]}
        onRequestClose={resetLikeSend}
      />
      <ComposeModal
        visible={likeSendStep === 'compose'}
        emoji="💌"
        title={`${likeSendTarget?.name ?? ''}님에게 마음을 전해보세요`}
        subtitle="따뜻한 한마디를 함께 보내보세요."
        placeholder="예: 취향이 잘 맞을 것 같아요!"
        value={likeMessage}
        onChangeText={setLikeMessage}
        onSubmit={() => setLikeSendStep('done')}
        onCancel={resetLikeSend}
      />
      <AppModal
        visible={likeSendStep === 'done'}
        emoji="🎉"
        title="호감을 보냈어요!"
        subtitle={`${likeSendTarget?.name ?? ''}님에게 마음이 잘 전달됐어요.`}
        actions={[
          {
            label: '확인',
            onPress: () => {
              const name = likeSendTarget?.name;
              resetLikeSend();
              if (name) dismissReceived(name);
            },
          },
        ]}
      />
      <ProfileModal
        visible={profileTarget !== null}
        onClose={() => setProfileTarget(null)}
        person={
          profileTarget
            ? {
                name: profileTarget.name,
                age: profileTarget.age,
                emoji: profileTarget.emoji,
                meta: profileTarget.meta,
                bio: profileTarget.message,
                tags: profileTarget.tags,
                matchPercent: profileTarget.match,
                commonInterestsText: `공통 관심사 ${profileTarget.tags.length}개`,
                quote: profileTarget.message,
              }
            : undefined
        }
      />
    </View>
  );
}
