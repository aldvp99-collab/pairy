import React from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { colors } from '../../assets/styles/theme';
import { PrimaryButton } from '../components/ui';
import { InterestTags } from './HomeScreen';
import { SignupData } from './SignupScreen';
import { styles } from '../../assets/styles/screens/ProfileModal.styles';

const BIO_MAX_LENGTH = 150;
const TAGLINE_MAX_LENGTH = 40;

export function MyProfileModal({
  visible,
  onClose,
  data,
  bio,
  onChangeBio,
  tagline,
  onChangeTagline,
  photoUri,
  onChangePhoto,
}: {
  visible: boolean;
  onClose: () => void;
  data: SignupData | null;
  bio: string;
  onChangeBio: (value: string) => void;
  tagline: string;
  onChangeTagline: (value: string) => void;
  photoUri: string | null;
  onChangePhoto: (uri: string) => void;
}) {
  const pickPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });
    const asset = result.assets?.[0];
    if (!result.canceled && asset) {
      onChangePhoto(asset.uri);
    }
  };

  const name = data?.nickname || '하루';
  const age = data?.birthYear
    ? new Date().getFullYear() - Number(data.birthYear)
    : 27;
  const job = data?.job || '디자이너';
  const region = data?.region || '서울 성동구';
  const hobbies = data?.hobbies?.length
    ? data.hobbies
    : ['러닝', '애니메이션', '맛집탐방'];
  const moods = data?.moods ?? [];
  const detailLine = [
    data?.education,
    data?.mbti,
    data?.height ? `${data.height}cm` : null,
    data?.drinking ? `음주 ${data.drinking}` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
        <View style={styles.header}>
          <Pressable onPress={onClose}>
            <Text style={styles.close}>×</Text>
          </Pressable>
          <Text style={styles.headerTitle}>내 프로필</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <Pressable
            style={styles.profileHero}
            onPress={pickPhoto}
            accessibilityLabel="프로필 사진 변경"
          >
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.profileHeroImage} />
            ) : (
              <Text style={styles.profileEmoji}>🐰</Text>
            )}
            <View style={styles.onlineDot} />
            <View style={styles.photoEditBadge}>
              <Text style={styles.photoEditIcon}>📷</Text>
            </View>
          </Pressable>
          <Text style={styles.profileName}>
            {name}, {age}
          </Text>
          <Text style={styles.profileMeta}>
            {job} · {region}
          </Text>
          {detailLine ? <Text style={styles.profileBio}>{detailLine}</Text> : null}

          <Text style={styles.sectionTitle}>나의 취미</Text>
          <InterestTags tags={hobbies} />

          {moods.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>선호하는 분위기</Text>
              <InterestTags tags={moods} />
            </>
          )}

          <Text style={styles.sectionTitle}>나의 소개</Text>
          <TextInput
            value={bio}
            onChangeText={onChangeBio}
            placeholder="나를 소개하는 짧은 글을 남겨보세요."
            placeholderTextColor={colors.muted}
            multiline
            maxLength={BIO_MAX_LENGTH}
            textAlignVertical="top"
            style={styles.bioInput}
          />
          <Text style={styles.bioCounter}>
            {bio.length}/{BIO_MAX_LENGTH}
          </Text>

          <Text style={styles.sectionTitle}>나의 한마디</Text>
          <View style={styles.quote}>
            <TextInput
              value={tagline}
              onChangeText={onChangeTagline}
              placeholder="나를 표현하는 한마디를 남겨보세요."
              placeholderTextColor={colors.muted}
              maxLength={TAGLINE_MAX_LENGTH}
              style={styles.quoteInput}
            />
          </View>
        </ScrollView>

        <View style={styles.actions}>
          <View style={styles.primaryAction}>
            <PrimaryButton label="닫기" onPress={onClose} />
          </View>
        </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}
