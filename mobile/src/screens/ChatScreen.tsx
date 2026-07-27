import React, { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  PanResponder,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { MainNavigation, MainTab } from '../components/MainNavigation';
import { ScreenHeader, SegmentTabs } from '../components/ScreenHeader';
import { AppModal } from '../components/AppModal';
import {
  DRINK_COSTS,
  INSUFFICIENT_DRINK_NOTICE,
  MANNER_DEPOSIT_NOTICE,
} from '../constants/drinks';
import { ChatBubbleIcon } from '../../assets/icons';
import { colors } from '../../assets/styles/theme';
import { styles } from '../../assets/styles/screens/ChatScreen.styles';
import { ChatRoomScreen, ChatRoomInfo } from './ChatRoomScreen';
import { CreateGroupChatScreen } from './CreateGroupChatScreen';
import { useDrinks } from '../context/DrinkContext';
import { ReportModal } from '../components/ReportModal';

type ChatMode = 'direct' | 'group' | 'voice';

const initialDirectChats = [
  {
    emoji: '🧑🏻‍🎨',
    name: '윤서',
    message: '저도 그 전시 궁금했어요! 이번 주말은 어때요?',
    time: '오후 8:42',
    unread: 2,
    color: colors.yellow,
  },
  {
    emoji: '🧑🏻‍🍳',
    name: '정우',
    message: '추천해주신 카페 다녀왔는데 정말 좋았어요 ☕',
    time: '어제',
    unread: 0,
    color: colors.mintPale,
  },
  {
    emoji: '🧑🏻‍🚀',
    name: '도윤',
    message: '오늘 저녁 게임 한 판 하실래요?',
    time: '금요일',
    unread: 0,
    color: colors.lavender,
  },
];

const initialGroupRooms = [
  {
    emoji: '⚾',
    title: '야구 중계 같이 봐요!',
    count: '3/10',
    fee: '드링크 5개',
    color: '#EAF2FF',
  },
  {
    emoji: '🎬',
    title: '2분기 애니 실적 토론방',
    count: '1/10',
    fee: '드링크 5개',
    color: colors.lavender,
  },
  {
    emoji: '💘',
    title: '서로 이상형 말하고 소개해주기',
    count: '7/10',
    fee: '드링크 5개',
    color: colors.coralPale,
  },
];

type GroupRoom = (typeof initialGroupRooms)[number];
type DirectChat = (typeof initialDirectChats)[number];

function SwipeableChatRow({
  name,
  onReport,
  onSwipeStateChange,
  children,
}: {
  name: string;
  onReport: (name: string) => void;
  onSwipeStateChange: (swiping: boolean) => void;
  children: React.ReactNode;
}) {
  const translateX = React.useRef(new Animated.Value(0)).current;
  const [actionVisible, setActionVisible] = useState(false);
  const isOpen = React.useRef(false);
  const panResponder = React.useMemo(
    () => {
      const isHorizontalGesture = (dx: number, dy: number) =>
        Math.abs(dx) > 4 && Math.abs(dx) > Math.abs(dy) * 1.25;

      return (
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) =>
          isHorizontalGesture(gesture.dx, gesture.dy) &&
          (gesture.dx < 0 || (isOpen.current && gesture.dx > 0)),
        onMoveShouldSetPanResponderCapture: (_, gesture) =>
          isHorizontalGesture(gesture.dx, gesture.dy) &&
          (gesture.dx < 0 || (isOpen.current && gesture.dx > 0)),
        onPanResponderGrant: () => {
          onSwipeStateChange(true);
          translateX.setOffset(isOpen.current ? -84 : 0);
          translateX.setValue(0);
          setActionVisible(true);
        },
        onPanResponderMove: (_, gesture) => {
          const start = isOpen.current ? -84 : 0;
          const next = Math.max(-84, Math.min(0, start + gesture.dx));
          translateX.setValue(next - start);
        },
        onPanResponderRelease: (_, gesture) => {
          translateX.flattenOffset();
          const shouldReveal = isOpen.current
            ? false
            : gesture.dx < -36 || gesture.vx < -0.35;
          isOpen.current = shouldReveal;
          const animation = shouldReveal
            ? Animated.spring(translateX, {
                toValue: -84,
                speed: 24,
                bounciness: 4,
                useNativeDriver: true,
              })
            : Animated.timing(translateX, {
                toValue: 0,
                duration: 180,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
              });
          animation.start(() => {
            if (!shouldReveal) setActionVisible(false);
            onSwipeStateChange(false);
          });
        },
        onPanResponderTerminationRequest: () => false,
        onPanResponderTerminate: () => {
          translateX.flattenOffset();
          Animated.timing(translateX, {
            toValue: isOpen.current ? -84 : 0,
            duration: 180,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }).start(() => {
            if (!isOpen.current) setActionVisible(false);
            onSwipeStateChange(false);
          });
        },
      })
      );
    },
    [onSwipeStateChange, translateX],
  );

  return (
    <View
      style={{
        overflow: 'hidden',
        borderRadius: 22,
        marginBottom: 10,
        backgroundColor: colors.surface,
      }}
    >
      {actionVisible && (
        <Pressable
        onPress={() => {
          isOpen.current = false;
          translateX.setOffset(0);
          translateX.setValue(0);
          setActionVisible(false);
          onReport(name);
        }}
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: 76,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.coral,
        }}
        accessibilityLabel={`${name}님 신고`}
      >
        <Text style={{ color: colors.white, fontWeight: '900' }}>신고</Text>
      </Pressable>
      )}
      <Animated.View
        style={{ transform: [{ translateX }] }}
        {...panResponder.panHandlers}
      >
        {children}
      </Animated.View>
    </View>
  );
}

export function ChatScreen({
  onNavigate,
  badges,
  pendingChatTarget,
  onPendingChatTargetHandled,
}: {
  onNavigate: (tab: MainTab) => void;
  badges?: Partial<Record<MainTab, boolean>>;
  pendingChatTarget?: { name: string; emoji: string } | null;
  onPendingChatTargetHandled?: () => void;
}) {
  const { spend, openDirectChat } = useDrinks();
  const [mode, setMode] = useState<ChatMode>('direct');
  const [selectedRoom, setSelectedRoom] = useState<ChatRoomInfo | null>(null);
  const [creatingGroup, setCreatingGroup] = useState(false);
  const [groupRooms, setGroupRooms] =
    useState<GroupRoom[]>(initialGroupRooms);
  const [directChats, setDirectChats] =
    useState<DirectChat[]>(initialDirectChats);
  const [chatOpenRequest, setChatOpenRequest] = useState<{
    name: string;
    emoji: string;
  } | null>(null);
  const [reportTarget, setReportTarget] = useState<string | null>(null);

  useEffect(() => {
    if (pendingChatTarget) {
      setChatOpenRequest(pendingChatTarget);
      onPendingChatTargetHandled?.();
    }
  }, [pendingChatTarget, onPendingChatTargetHandled]);

  const openChatWith = (person: { name: string; emoji: string }) => {
    setDirectChats(current => {
      if (current.some(chat => chat.name === person.name)) return current;
      return [
        {
          emoji: person.emoji,
          name: person.name,
          message: '대화를 시작해보세요!',
          time: '방금',
          unread: 0,
          color: colors.mintPale,
        },
        ...current,
      ];
    });
    setMode('direct');
    setSelectedRoom({
      title: person.name,
      emoji: person.emoji,
      subtitle: '',
      isGroup: false,
    });
  };

  if (creatingGroup) {
    return (
      <CreateGroupChatScreen
        onBack={() => setCreatingGroup(false)}
        onSubmit={({ title, emoji }) => {
          if (!spend(DRINK_COSTS.groupChatEntry, '단톡방 입장')) return;
          setGroupRooms(current => [
            {
              emoji,
              title,
              count: '1/10',
              fee: '드링크 5개',
              color: colors.mintPale,
            },
            ...current,
          ]);
          setCreatingGroup(false);
          setMode('group');
        }}
      />
    );
  }

  if (selectedRoom) {
    return (
      <ChatRoomScreen
        room={selectedRoom}
        onBack={() => setSelectedRoom(null)}
      />
    );
  }

  return (
    <View style={styles.container}>
      <ScreenHeader
        eyebrow="PAIRY TALK"
        title="대화"
        description="취향이 통하는 사람과 편안한 대화를 시작해요."
        icon={
          <ChatBubbleIcon
            size={32}
            color={colors.mintDark}
            fillColor={colors.mint}
          />
        }
      />
      <SegmentTabs
        value={mode}
        onChange={setMode}
        options={[
          { value: 'direct', label: '채팅방' },
          { value: 'group', label: '단톡방' },
          { value: 'voice', label: '보이스톡' },
        ]}
      />

      {mode === 'direct' && (
        <DirectChats
          chats={directChats}
          onOpenRoom={setSelectedRoom}
          onReport={setReportTarget}
        />
      )}
      {mode === 'group' && (
        <GroupChats
          rooms={groupRooms}
          onOpenRoom={room => {
            if (spend(DRINK_COSTS.groupChatEntry, '단톡방 입장')) {
              setSelectedRoom(room);
            }
          }}
          onCreateRoom={() => setCreatingGroup(true)}
        />
      )}
      {mode === 'voice' && <VoiceTalk />}
      <MainNavigation activeTab="chat" onNavigate={onNavigate} badges={badges} />

      <AppModal
        visible={chatOpenRequest !== null}
        emoji="💬"
        title="대화창을 개설하시겠어요?"
        subtitle={`드링크 ${DRINK_COSTS.directChatOpen}개가 소모됩니다.\n\n${MANNER_DEPOSIT_NOTICE}\n\n${INSUFFICIENT_DRINK_NOTICE}`}
        actions={[
          {
            label: '확인',
            onPress: () => {
              if (
                chatOpenRequest &&
                openDirectChat(chatOpenRequest.name)
              ) {
                openChatWith(chatOpenRequest);
              }
              setChatOpenRequest(null);
            },
          },
          {
            label: '취소',
            onPress: () => setChatOpenRequest(null),
            secondary: true,
          },
        ]}
        onRequestClose={() => setChatOpenRequest(null)}
      />
      <ReportModal
        visible={reportTarget !== null}
        target={`${reportTarget ?? ''}님의 채팅방`}
        onClose={() => setReportTarget(null)}
      />
    </View>
  );
}

function DirectChats({
  chats,
  onOpenRoom,
  onReport,
}: {
  chats: DirectChat[];
  onOpenRoom: (room: ChatRoomInfo) => void;
  onReport: (name: string) => void;
}) {
  const [swiping, setSwiping] = useState(false);

  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
      scrollEnabled={!swiping}
    >
      <View style={styles.search}>
        <Text style={styles.searchIcon}>⌕</Text>
        <Text style={styles.searchText}>대화 상대를 검색해보세요</Text>
      </View>
      {chats.map(chat => (
        <SwipeableChatRow
          key={chat.name}
          name={chat.name}
          onReport={onReport}
          onSwipeStateChange={setSwiping}
        >
          <Pressable
            style={styles.chatRow}
            onPress={() =>
              onOpenRoom({
                title: chat.name,
                emoji: chat.emoji,
                subtitle: chat.message,
                isGroup: false,
              })
            }
          >
            <View style={[styles.avatar, { backgroundColor: chat.color }]}>
              <Text style={styles.avatarEmoji}>{chat.emoji}</Text>
              <View style={styles.online} />
            </View>
            <View style={styles.chatCopy}>
              <View style={styles.chatTitleRow}>
                <Text style={styles.chatName}>{chat.name}</Text>
                <Text style={styles.chatTime}>{chat.time}</Text>
              </View>
              <Text style={styles.chatMessage} numberOfLines={1}>
                {chat.message}
              </Text>
            </View>
            {chat.unread > 0 && (
              <View style={styles.unread}>
                <Text style={styles.unreadText}>{chat.unread}</Text>
              </View>
            )}
          </Pressable>
        </SwipeableChatRow>
      ))}
      <View style={styles.safety}>
        <Text style={styles.safetyEmoji}>🛟</Text>
        <View style={styles.safetyCopy}>
          <Text style={styles.safetyTitle}>Pairy가 대화를 지켜드려요</Text>
          <Text style={styles.safetyText}>
            채팅방을 왼쪽으로 밀어 상대방을 신고할 수 있어요.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

function GroupChats({
  rooms,
  onOpenRoom,
  onCreateRoom,
}: {
  rooms: GroupRoom[];
  onOpenRoom: (room: ChatRoomInfo) => void;
  onCreateRoom: () => void;
}) {
  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.groupIntro}>
        <View>
          <Text style={styles.groupIntroTitle}>지금 대화가 활발해요</Text>
          <Text style={styles.groupIntroText}>관심 있는 주제에 가볍게 참여해보세요.</Text>
        </View>
        <Text style={styles.groupIntroEmoji}>🔥</Text>
      </View>
      {rooms.map(room => (
        <Pressable
          key={room.title}
          style={styles.room}
          onPress={() =>
            onOpenRoom({
              title: room.title,
              emoji: room.emoji,
              subtitle: `참여 ${room.count} · 입장비 ${room.fee}`,
              isGroup: true,
            })
          }
        >
          <View style={[styles.roomIcon, { backgroundColor: room.color }]}>
            <Text style={styles.roomEmoji}>{room.emoji}</Text>
          </View>
          <View style={styles.roomCopy}>
            <Text style={styles.roomTitle}>{room.title}</Text>
            <Text style={styles.roomMeta}>
              참여 {room.count} · 입장비 {room.fee}
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      ))}
      <Pressable
        style={styles.createRoom}
        onPress={onCreateRoom}
        accessibilityRole="button"
        accessibilityLabel="새 단톡방 만들기"
      >
        <Text style={styles.createRoomText}>＋ 새 단톡방 만들기</Text>
      </Pressable>
    </ScrollView>
  );
}

function VoiceTalk() {
  const { spend } = useDrinks();
  const [matching, setMatching] = useState(false);
  const [target, setTarget] = useState<'male' | 'female' | 'all'>('all');

  const targets = [
    { key: 'male' as const, emoji: '🧑🏻', label: '남성' },
    { key: 'female' as const, emoji: '👩🏻', label: '여성' },
    { key: 'all' as const, emoji: '🫶', label: '모두' },
  ];

  return (
    <ScrollView
      contentContainerStyle={styles.voiceScroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.voiceCard}>
        <Text style={styles.voiceEyebrow}>빠른 만남 · 같은 이상형 보이스톡</Text>
        <Text style={styles.voiceTitle}>
          {matching ? '취향이 닮은 사람을\n찾고 있어요' : '누구와 이야기할까요?'}
        </Text>
        <View style={styles.voicePeople}>
          {targets.map(item => (
            <Pressable
              key={item.key}
              accessibilityRole="radio"
              accessibilityState={{ selected: target === item.key }}
              onPress={() => setTarget(item.key)}
              style={[
                styles.voicePerson,
                target === item.key && styles.voicePersonActive,
              ]}
            >
              <Text style={styles.voicePersonEmoji}>{item.emoji}</Text>
              <Text style={styles.voicePersonLabel}>{item.label}</Text>
              {target === item.key && (
                <View style={styles.voiceCheck}>
                  <Text style={styles.voiceCheckText}>✓</Text>
                </View>
              )}
            </Pressable>
          ))}
        </View>
        <Pressable
          onPress={() => {
            if (matching) {
              setMatching(false);
              return;
            }
            if (spend(DRINK_COSTS.quickVoiceMatch, '빠른 만남 보이스 매칭')) {
              setMatching(true);
            }
          }}
          style={[styles.goButton, matching && styles.goButtonMatching]}
        >
          <Text style={styles.goButtonText}>{matching ? '•••' : 'GO'}</Text>
        </Pressable>
        <Text style={styles.voiceHint}>
          {matching
            ? '잠시만 기다려주세요. 곧 연결할게요.'
            : `같은 이상형의 이성을 빠르게 찾아드려요 · 드링크 ${DRINK_COSTS.quickVoiceMatch}개`}
        </Text>
      </View>
    </ScrollView>
  );
}
