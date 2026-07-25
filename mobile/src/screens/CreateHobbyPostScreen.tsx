import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Image,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { styles } from '../../assets/styles/screens/CreateHobbyPostScreen.styles';

const hobbies = [
  '애니메이션',
  '게임',
  '야구',
  '축구',
  '볼링',
  '배드민턴',
  '러닝',
  '등산',
  '음주가무',
  '맛집탐방',
  '애견',
  '바이크',
];

interface CreateHobbyPostScreenProps {
  onBack: () => void;
  onSubmit: (post: { caption: string; hobby: string }) => void;
}

export function CreateHobbyPostScreen({
  onBack,
  onSubmit,
}: CreateHobbyPostScreenProps) {
  const [caption, setCaption] = useState('');
  const [hobby, setHobby] = useState('러닝');
  const [photoSelected, setPhotoSelected] = useState(false);
  const canSubmit = caption.trim().length > 0 && photoSelected;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="취미그램으로 돌아가기"
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>새 취미그램</Text>
        <Pressable
          disabled={!canSubmit}
          onPress={() => onSubmit({ caption: caption.trim(), hobby })}
        >
          <Text
            style={[
              styles.submitHeaderText,
              !canSubmit && styles.submitHeaderTextDisabled,
            ]}
          >
            등록
          </Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          style={styles.photoArea}
          onPress={() => setPhotoSelected(true)}
        >
          {photoSelected ? (
            <>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85',
                }}
                style={styles.photoPreview}
              />
              <View style={styles.changePhotoButton}>
                <Text style={styles.changePhotoText}>사진 변경</Text>
              </View>
            </>
          ) : (
            <>
              <View style={styles.cameraIcon}>
                <Text style={styles.cameraEmoji}>📷</Text>
              </View>
              <Text style={styles.photoTitle}>취미 사진 추가</Text>
              <Text style={styles.photoHint}>
                사진을 선택하면 이곳에서 미리 볼 수 있어요.
              </Text>
              <View style={styles.photoButton}>
                <Text style={styles.photoButtonText}>앨범에서 선택</Text>
              </View>
            </>
          )}
        </Pressable>

        <Text style={styles.label}>이야기</Text>
        <View style={styles.captionCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>🐰</Text>
          </View>
          <TextInput
            multiline
            maxLength={300}
            value={caption}
            onChangeText={setCaption}
            placeholder="사진 속 취미 이야기를 들려주세요."
            placeholderTextColor="#9AA8A5"
            style={styles.captionInput}
            textAlignVertical="top"
          />
        </View>
        <Text style={styles.count}>{caption.length}/300</Text>

        <Text style={styles.label}>취미 카테고리</Text>
        <View style={styles.hobbyGrid}>
          {hobbies.map(item => {
            const selected = item === hobby;
            return (
              <Pressable
                key={item}
                onPress={() => setHobby(item)}
                style={[styles.hobbyChip, selected && styles.hobbyChipSelected]}
              >
                <Text
                  style={[
                    styles.hobbyChipText,
                    selected && styles.hobbyChipTextSelected,
                  ]}
                >
                  {selected ? '✓ ' : ''}{item}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.guide}>
          <Text style={styles.guideEmoji}>🌿</Text>
          <Text style={styles.guideText}>
            서로의 취미를 존중하는 따뜻한 이야기를 나눠주세요.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomAction}>
        <Pressable
          disabled={!canSubmit}
          onPress={() => onSubmit({ caption: caption.trim(), hobby })}
          style={[
            styles.submitButton,
            !canSubmit && styles.submitButtonDisabled,
          ]}
        >
          <Text style={styles.submitButtonText}>취미그램 등록하기</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
