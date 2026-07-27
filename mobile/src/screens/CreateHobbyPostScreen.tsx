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
import * as ImagePicker from 'expo-image-picker';
import { HOBBY_LABELS } from '../constants/hobbies';
import { styles } from '../../assets/styles/screens/CreateHobbyPostScreen.styles';

const hobbies = HOBBY_LABELS;

interface CreateHobbyPostScreenProps {
  onBack: () => void;
  onSubmit: (post: { caption: string; hobby: string; image: string }) => void;
}

export function CreateHobbyPostScreen({
  onBack,
  onSubmit,
}: CreateHobbyPostScreenProps) {
  const [caption, setCaption] = useState('');
  const [hobby, setHobby] = useState('러닝');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const canSubmit = caption.trim().length > 0 && photoUri !== null;

  const selectPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.85,
    });
    const asset = result.assets?.[0];
    if (!result.canceled && asset) setPhotoUri(asset.uri);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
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
          onPress={() =>
            photoUri && onSubmit({ caption: caption.trim(), hobby, image: photoUri })
          }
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
        automaticallyAdjustKeyboardInsets
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          style={styles.photoArea}
          onPress={selectPhoto}
        >
          {photoUri ? (
            <>
              <Image
                source={{
                  uri: photoUri,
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
          onPress={() =>
            photoUri && onSubmit({ caption: caption.trim(), hobby, image: photoUri })
          }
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
