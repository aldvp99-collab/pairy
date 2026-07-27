import React from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { PrimaryButton } from './ui';
import { colors } from '../../assets/styles/theme';
import { styles } from '../../assets/styles/components/ComposeModal.styles';

export function ComposeModal({
  visible,
  emoji,
  title,
  subtitle,
  placeholder,
  value,
  onChangeText,
  onSubmit,
  onCancel,
  submitLabel = '보내기',
  maxLength = 60,
}: {
  visible: boolean;
  emoji: string;
  title: string;
  subtitle?: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
  submitLabel?: string;
  maxLength?: number;
}) {
  const canSubmit = value.trim().length > 0;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Pressable
          style={{ flex: 1 }}
          onPress={onCancel}
        >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
        >
        <Pressable style={styles.card} onPress={event => event.stopPropagation()}>
          <View style={styles.emojiWrap}>
            <Text style={styles.emoji}>{emoji}</Text>
          </View>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={colors.muted}
            maxLength={maxLength}
            multiline
            textAlignVertical="top"
            style={styles.input}
          />
          <Text style={styles.counter}>
            {value.length}/{maxLength}
          </Text>
          <View style={styles.actions}>
            <PrimaryButton
              label={submitLabel}
              onPress={onSubmit}
              disabled={!canSubmit}
            />
            <PrimaryButton label="취소" onPress={onCancel} secondary />
          </View>
        </Pressable>
        </ScrollView>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}
