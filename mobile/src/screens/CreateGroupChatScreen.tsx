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
import { styles } from '../../assets/styles/screens/CreateGroupChatScreen.styles';

const roomThemes = [
  { emoji: '🎨', label: '애니메이션' },
  { emoji: '🎮', label: '게임' },
  { emoji: '⚾', label: '야구' },
  { emoji: '⚽', label: '축구' },
  { emoji: '🎳', label: '볼링' },
  { emoji: '🏸', label: '배드민턴' },
  { emoji: '🏃', label: '러닝' },
  { emoji: '⛰️', label: '등산' },
  { emoji: '🎤', label: '음주가무' },
  { emoji: '🍜', label: '맛집탐방' },
  { emoji: '🐶', label: '애견' },
  { emoji: '🏍️', label: '바이크' },
];

const capacities = [6, 8, 10, 12];

interface CreateGroupChatScreenProps {
  onBack: () => void;
  onSubmit: (room: { title: string; emoji: string }) => void;
}

export function CreateGroupChatScreen({
  onBack,
  onSubmit,
}: CreateGroupChatScreenProps) {
  const [title, setTitle] = useState('');
  const [theme, setTheme] = useState(roomThemes[0]);
  const [capacity, setCapacity] = useState(10);
  const canSubmit = title.trim().length >= 2 && theme !== undefined;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Pressable
          onPress={onBack}
          style={styles.backButton}
          accessibilityLabel="단톡방 목록으로 돌아가기"
        >
          <Text style={styles.backIcon}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>새 단톡방</Text>
        <Text style={styles.step}>1/1</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Text style={styles.heroEmoji}>{theme?.emoji ?? '💬'}</Text>
          </View>
          <Text style={styles.heroTitle}>어떤 이야기를 나눌까요?</Text>
          <Text style={styles.heroText}>
            관심사가 같은 사람들과 편안하게 이야기할 방을 만들어보세요.
          </Text>
        </View>

        <Text style={styles.label}>단톡방 이름</Text>
        <View style={styles.inputCard}>
          <TextInput
            value={title}
            onChangeText={setTitle}
            maxLength={30}
            placeholder="예: 오늘 야구 같이 봐요!"
            placeholderTextColor="#9AA8A5"
            style={styles.input}
          />
          <Text style={styles.inputCount}>{title.length}/30</Text>
        </View>

        <Text style={styles.label}>대화 주제</Text>
        <View style={styles.themeGrid}>
          {roomThemes.map(item => {
            const selected = theme?.label === item.label;
            return (
              <Pressable
                key={item.label}
                onPress={() => setTheme(item)}
                style={[
                  styles.themeCard,
                  selected && styles.themeCardSelected,
                ]}
              >
                <Text style={styles.themeEmoji}>{item.emoji}</Text>
                <Text
                  style={[
                    styles.themeLabel,
                    selected && styles.themeLabelSelected,
                  ]}
                >
                  {item.label}
                </Text>
                {selected && (
                  <View style={styles.check}>
                    <Text style={styles.checkText}>✓</Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.label}>참여 정원</Text>
        <View style={styles.capacityRow}>
          {capacities.map(item => {
            const selected = capacity === item;
            return (
              <Pressable
                key={item}
                onPress={() => setCapacity(item)}
                style={[
                  styles.capacity,
                  selected && styles.capacitySelected,
                ]}
              >
                <Text
                  style={[
                    styles.capacityText,
                    selected && styles.capacityTextSelected,
                  ]}
                >
                  {item}명
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.feeCard}>
          <Text style={styles.feeEmoji}>🥤</Text>
          <View style={styles.feeCopy}>
            <Text style={styles.feeTitle}>입장비 드링크 5개</Text>
            <Text style={styles.feeText}>
              개설자와 참여자 모두 입장 시 드링크 5개가 사용돼요.
            </Text>
          </View>
        </View>

        <View style={styles.guide}>
          <Text style={styles.guideTitle}>단톡방 운영 가이드</Text>
          <Text style={styles.guideText}>
            • 방장은 대화 주제와 분위기를 관리할 수 있어요.{'\n'}
            • 신고가 누적된 방은 운영이 제한될 수 있어요.{'\n'}
            • 서로를 존중하는 편안한 대화를 나눠주세요.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomAction}>
        <Pressable
          disabled={!canSubmit}
          onPress={() =>
            theme && onSubmit({ title: title.trim(), emoji: theme.emoji })
          }
          style={[
            styles.submitButton,
            !canSubmit && styles.submitButtonDisabled,
          ]}
        >
          <Text style={styles.submitText}>단톡방 만들기</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
