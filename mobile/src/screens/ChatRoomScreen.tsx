import React, { useRef, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { styles } from '../../assets/styles/screens/ChatRoomScreen.styles';
import { AppModal } from '../components/AppModal';
import { ChatProfileScreen } from './ChatProfileScreen';
import { VoiceCallScreen } from './VoiceCallScreen';
import {
  DRINK_COSTS,
  INSUFFICIENT_DRINK_NOTICE,
} from '../constants/drinks';
import { useDrinks } from '../context/DrinkContext';
import { useSwipeBack } from '../context/SwipeBackContext';

export interface ChatRoomInfo {
  title: string;
  emoji: string;
  subtitle: string;
  isGroup: boolean;
}

interface ChatMessage {
  id: number;
  text: string;
  mine: boolean;
  sender?: string;
  time: string;
  call?: { calleeName: string; calleeEmoji: string; duration: number };
  media?: { uri: string; type: 'image' | 'video' };
}

function formatCallDuration(totalSeconds: number) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

const directMessages: ChatMessage[] = [
  {
    id: 1,
    text: '안녕하세요! 프로필에 전시 좋아한다고 적어두셨더라고요.',
    mine: false,
    time: '오후 8:36',
  },
  {
    id: 2,
    text: '반가워요 😊 요즘 보고 싶은 전시가 하나 있어요.',
    mine: true,
    time: '오후 8:39',
  },
  {
    id: 3,
    text: '저도 그 전시 궁금했어요! 이번 주말은 어때요?',
    mine: false,
    time: '오후 8:42',
  },
];

const groupMessages: ChatMessage[] = [
  {
    id: 1,
    sender: '방장 하루',
    text: '어서 오세요! 좋아하는 취미 이야기를 편하게 나눠주세요.',
    mine: false,
    time: '오후 7:10',
  },
  {
    id: 2,
    sender: '민준',
    text: '오늘 경기 보시는 분 계신가요? 벌써 기대돼요!',
    mine: false,
    time: '오후 7:18',
  },
  {
    id: 3,
    text: '저도 같이 볼게요. 응원하는 팀은 다르지만 재밌겠네요 ⚾',
    mine: true,
    time: '오후 7:22',
  },
];

export function ChatRoomScreen({
  room,
  onBack,
}: {
  room: ChatRoomInfo;
  onBack: () => void;
}) {
  useSwipeBack(onBack);
  const { spend, unlockedProfileIds, unlockProfile } = useDrinks();
  const messageScrollRef = useRef<ScrollView>(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(
    room.isGroup ? groupMessages : directMessages,
  );
  const [profileTarget, setProfileTarget] = useState<{
    name: string;
    emoji: string;
  } | null>(null);
  const [pendingProfileTarget, setPendingProfileTarget] = useState<{
    name: string;
    emoji: string;
  } | null>(null);
  const [callTarget, setCallTarget] = useState<{
    name: string;
    emoji: string;
  } | null>(null);
  const [pendingCallTarget, setPendingCallTarget] = useState<{
    name: string;
    emoji: string;
  } | null>(null);
  const [attachMenuOpen, setAttachMenuOpen] = useState(false);

  const sendMessage = () => {
    const trimmed = message.trim();
    if (!trimmed) return;
    setMessages(current => [
      ...current,
      {
        id: Date.now(),
        text: trimmed,
        mine: true,
        time: '방금',
      },
    ]);
    setMessage('');
  };

  const sendMedia = (uri: string, type: 'image' | 'video') => {
    setMessages(current => [
      ...current,
      { id: Date.now(), text: '', mine: true, time: '방금', media: { uri, type } },
    ]);
  };

  const pickFromGallery = async (type: 'image' | 'video') => {
    setAttachMenuOpen(false);
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: type === 'image' ? ['images'] : ['videos'],
      quality: 0.7,
    });
    const asset = result.assets?.[0];
    if (!result.canceled && asset) {
      sendMedia(asset.uri, type);
    }
  };

  const takePhoto = async () => {
    setAttachMenuOpen(false);
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    const asset = result.assets?.[0];
    if (!result.canceled && asset) {
      sendMedia(asset.uri, 'image');
    }
  };

  let content: React.ReactNode;

  if (callTarget) {
    content = (
      <VoiceCallScreen
        name={callTarget.name}
        emoji={callTarget.emoji}
        onEnd={duration => {
          setMessages(current => [
            ...current,
            {
              id: Date.now(),
              text: '',
              mine: true,
              time: '방금',
              call: {
                calleeName: callTarget.name,
                calleeEmoji: callTarget.emoji,
                duration,
              },
            },
          ]);
          setCallTarget(null);
          setProfileTarget(null);
        }}
      />
    );
  } else if (profileTarget) {
    content = (
      <ChatProfileScreen
        name={profileTarget.name}
        emoji={profileTarget.emoji}
        onBack={() => setProfileTarget(null)}
        onStartCall={() => setPendingCallTarget(profileTarget)}
      />
    );
  } else {
    content = (
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <Pressable
            onPress={onBack}
            style={styles.backButton}
            accessibilityLabel="대화 목록으로 돌아가기"
          >
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>
          <View style={styles.headerAvatar}>
            <Text style={styles.headerEmoji}>{room.emoji}</Text>
          </View>
          <View style={styles.headerCopy}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {room.title}
            </Text>
            <Text style={styles.headerSubtitle}>
              {room.isGroup ? '참여자들과 대화 중' : '현재 활동 중'}
            </Text>
          </View>
          <Pressable style={styles.moreButton}>
            <Text style={styles.moreText}>•••</Text>
          </Pressable>
        </View>

        <ScrollView
          ref={messageScrollRef}
          contentContainerStyle={styles.messages}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          onContentSizeChange={() =>
            messageScrollRef.current?.scrollToEnd({ animated: true })
          }
        >
          <View style={styles.dateBadge}>
            <Text style={styles.dateText}>오늘</Text>
          </View>
          {room.isGroup && (
            <View style={styles.roomNotice}>
              <Text style={styles.roomNoticeEmoji}>🌿</Text>
              <Text style={styles.roomNoticeText}>
                서로를 존중하며 취향 이야기를 나눠주세요.
              </Text>
            </View>
          )}
          {messages.map(item => (
            <View
              key={item.id}
              style={[
                styles.messageRow,
                item.mine && styles.messageRowMine,
              ]}
            >
              {!item.mine && (
                <Pressable
                  style={styles.messageAvatar}
                  onPress={() =>
                    setPendingProfileTarget({
                      name: room.isGroup ? item.sender ?? '참여자' : room.title,
                      emoji: room.isGroup ? '🐻' : room.emoji,
                    })
                  }
                  accessibilityLabel={`${room.isGroup ? item.sender ?? '참여자' : room.title} 프로필 보기`}
                >
                  <Text style={styles.messageAvatarEmoji}>
                    {room.isGroup ? '🐻' : room.emoji}
                  </Text>
                </Pressable>
              )}
              <View style={styles.messageContent}>
                {!item.mine && item.sender && (
                  <Text style={styles.sender}>{item.sender}</Text>
                )}
                {item.call ? (
                  <Pressable
                    style={styles.callCard}
                    onPress={() =>
                      setPendingCallTarget({
                        name: item.call!.calleeName,
                        emoji: item.call!.calleeEmoji,
                      })
                    }
                    accessibilityLabel={`${item.call.calleeName}님에게 다시 보이스톡 걸기`}
                  >
                    <View style={styles.callIconWrap}>
                      <Text style={styles.callIcon}>🎙️</Text>
                    </View>
                    <View style={styles.callCopy}>
                      <Text style={styles.callTitle}>
                        {item.call.calleeName}님에게 보이스톡을 걸었어요
                      </Text>
                      <Text style={styles.callDuration}>
                        통화 시간 {formatCallDuration(item.call.duration)}
                      </Text>
                    </View>
                  </Pressable>
                ) : item.media ? (
                  item.media.type === 'image' ? (
                    <Image source={{ uri: item.media.uri }} style={styles.mediaImage} />
                  ) : (
                    <View style={styles.videoCard}>
                      <Text style={styles.videoPlayIcon}>▶</Text>
                      <Text style={styles.videoLabel}>동영상</Text>
                    </View>
                  )
                ) : (
                  <View
                    style={[
                      styles.bubble,
                      item.mine ? styles.bubbleMine : styles.bubbleOther,
                    ]}
                  >
                    <Text
                      style={[
                        styles.messageText,
                        item.mine && styles.messageTextMine,
                      ]}
                    >
                      {item.text}
                    </Text>
                  </View>
                )}
                <Text
                  style={[styles.messageTime, item.mine && styles.messageTimeMine]}
                >
                  {item.time}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {attachMenuOpen && (
          <View style={styles.attachMenu}>
            <Pressable
              style={styles.attachOption}
              onPress={() => pickFromGallery('image')}
              accessibilityLabel="사진 선택"
            >
              <View style={styles.attachOptionIcon}>
                <Text style={styles.attachOptionEmoji}>🖼️</Text>
              </View>
              <Text style={styles.attachOptionLabel}>사진</Text>
            </Pressable>
            <Pressable
              style={styles.attachOption}
              onPress={() => pickFromGallery('video')}
              accessibilityLabel="동영상 선택"
            >
              <View style={styles.attachOptionIcon}>
                <Text style={styles.attachOptionEmoji}>🎬</Text>
              </View>
              <Text style={styles.attachOptionLabel}>동영상</Text>
            </Pressable>
            <Pressable
              style={styles.attachOption}
              onPress={takePhoto}
              accessibilityLabel="카메라로 촬영"
            >
              <View style={styles.attachOptionIcon}>
                <Text style={styles.attachOptionEmoji}>📷</Text>
              </View>
              <Text style={styles.attachOptionLabel}>카메라</Text>
            </Pressable>
            {!room.isGroup && (
              <Pressable
                style={styles.attachOption}
                onPress={() => {
                  setAttachMenuOpen(false);
                  setPendingCallTarget({ name: room.title, emoji: room.emoji });
                }}
                accessibilityLabel="보이스톡 걸기"
              >
                <View style={styles.attachOptionIcon}>
                  <Text style={styles.attachOptionEmoji}>🎙️</Text>
                </View>
                <Text style={styles.attachOptionLabel}>보이스톡</Text>
              </Pressable>
            )}
          </View>
        )}

        <View style={styles.composer}>
          <Pressable
            style={styles.addButton}
            onPress={() => setAttachMenuOpen(current => !current)}
            accessibilityLabel="첨부 메뉴 열기"
          >
            <Text style={styles.addText}>＋</Text>
          </Pressable>
          <View style={styles.inputWrap}>
            <TextInput
              value={message}
              onChangeText={setMessage}
              onFocus={() =>
                setTimeout(
                  () => messageScrollRef.current?.scrollToEnd({ animated: true }),
                  120,
                )
              }
              onSubmitEditing={sendMessage}
              placeholder="메시지를 입력해주세요"
              placeholderTextColor="#9AA8A5"
              style={styles.input}
              returnKeyType="send"
            />
          </View>
          <Pressable
            disabled={!message.trim()}
            onPress={sendMessage}
            style={[
              styles.sendButton,
              !message.trim() && styles.sendButtonDisabled,
            ]}
          >
            <Text style={styles.sendText}>↑</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    );
  }

  return (
    <>
      {content}
      <AppModal
        visible={pendingProfileTarget !== null}
        emoji="👤"
        title={`${pendingProfileTarget?.name ?? ''}님의 프로필을 열람할까요?`}
        subtitle={
          pendingProfileTarget &&
          unlockedProfileIds.has(pendingProfileTarget.name)
            ? '이미 열람한 프로필이에요. 추가 드링크 없이 볼 수 있어요.'
            : `처음 열람할 때 드링크 ${DRINK_COSTS.profileView}개가 소모되며, 이후에는 계속 무료로 볼 수 있어요.`
        }
        actions={[
          {
            label:
              pendingProfileTarget &&
              unlockedProfileIds.has(pendingProfileTarget.name)
                ? '프로필 보기'
                : `드링크 ${DRINK_COSTS.profileView}개로 열람하기`,
            onPress: () => {
              if (!pendingProfileTarget) return;
              const result = unlockProfile(
                pendingProfileTarget.name,
                pendingProfileTarget.name,
              );
              if (result !== 'insufficient') {
                setProfileTarget(pendingProfileTarget);
              }
              setPendingProfileTarget(null);
            },
          },
          {
            label: '취소',
            onPress: () => setPendingProfileTarget(null),
            secondary: true,
          },
        ]}
        onRequestClose={() => setPendingProfileTarget(null)}
      />
      <AppModal
        visible={pendingCallTarget !== null}
        emoji="🎙️"
        title="보이스톡을 시작할까요?"
        subtitle={`같은 취미의 상대와 빠른 대화를 시작하면 드링크 ${DRINK_COSTS.hobbyVoiceTalk}개가 소모됩니다.\n${INSUFFICIENT_DRINK_NOTICE}`}
        actions={[
          {
            label: '확인',
            onPress: () => {
              if (
                pendingCallTarget &&
                spend(DRINK_COSTS.hobbyVoiceTalk, '같은 취미 보이스톡')
              ) {
                setCallTarget(pendingCallTarget);
              }
              setPendingCallTarget(null);
            },
          },
          {
            label: '취소',
            onPress: () => setPendingCallTarget(null),
            secondary: true,
          },
        ]}
        onRequestClose={() => setPendingCallTarget(null)}
      />
    </>
  );
}
