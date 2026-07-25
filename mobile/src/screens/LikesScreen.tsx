import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { MainNavigation, MainTab } from '../components/MainNavigation';
import { ScreenHeader, SegmentTabs } from '../components/ScreenHeader';
import { HeartIcon } from '../../assets/icons';
import { colors } from '../../assets/styles/theme';
import { styles } from '../../assets/styles/screens/LikesScreen.styles';

type LikeMode = 'received' | 'sent';

const received = [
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

const sent = [
  {
    emoji: '🧑🏻‍🎨',
    name: '윤서',
    age: 28,
    meta: '일러스트레이터 · 8.9km',
    match: 82,
    tags: ['러닝', '전시'],
    message: '답장을 기다리고 있어요.',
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
}: {
  onNavigate: (tab: MainTab) => void;
}) {
  const [mode, setMode] = useState<LikeMode>('received');
  const people = mode === 'received' ? received : sent;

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
          <View key={person.name} style={styles.personCard}>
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
                  <Pressable style={styles.secondaryButton}>
                    <Text style={styles.secondaryText}>다음에 볼게요</Text>
                  </Pressable>
                  <Pressable style={styles.primaryButton}>
                    <Text style={styles.primaryText}>호감 보내기 ♥</Text>
                  </Pressable>
                </>
              ) : (
                <>
                  <Pressable style={styles.secondaryButton}>
                    <Text style={styles.secondaryText}>프로필 보기</Text>
                  </Pressable>
                  <Pressable style={styles.waitingButton}>
                    <Text style={styles.waitingText}>답장 기다리는 중</Text>
                  </Pressable>
                </>
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      <MainNavigation activeTab="likes" onNavigate={onNavigate} />
    </View>
  );
}
