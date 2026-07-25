import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { styles } from '../../assets/styles/screens/ChatRoomScreen.styles';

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
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(
    room.isGroup ? groupMessages : directMessages,
  );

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

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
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
        contentContainerStyle={styles.messages}
        showsVerticalScrollIndicator={false}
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
              <View style={styles.messageAvatar}>
                <Text style={styles.messageAvatarEmoji}>
                  {room.isGroup ? '🐻' : room.emoji}
                </Text>
              </View>
            )}
            <View style={styles.messageContent}>
              {!item.mine && item.sender && (
                <Text style={styles.sender}>{item.sender}</Text>
              )}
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
              <Text
                style={[styles.messageTime, item.mine && styles.messageTimeMine]}
              >
                {item.time}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.composer}>
        <Pressable style={styles.addButton}>
          <Text style={styles.addText}>＋</Text>
        </Pressable>
        <View style={styles.inputWrap}>
          <TextInput
            value={message}
            onChangeText={setMessage}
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

