import React, { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { styles } from '../../assets/styles/screens/SelfieScoreScreen.styles';
import { AppModal } from '../components/AppModal';
import {
  DRINK_COSTS,
  INSUFFICIENT_DRINK_NOTICE,
} from '../constants/drinks';
import { BackHeader } from '../components/ScreenHeader';
import { useDrinks } from '../context/DrinkContext';

const MAX_PHOTOS = 5;

export function SelfieScoreScreen({ onBack }: { onBack: () => void }) {
  const { spend } = useDrinks();
  const [photos, setPhotos] = useState<string[]>([]);
  const [scoreRequested, setScoreRequested] = useState(false);
  const photoCount = photos.length;
  const canSubmit = photoCount >= 3 && photoCount <= MAX_PHOTOS;

  const requestScore = () => {
    if (spend(DRINK_COSTS.selfieScoreRequest, '셀카 점수 요청')) {
      setScoreRequested(true);
    }
  };

  const addPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });
    const asset = result.assets?.[0];
    if (!result.canceled && asset) {
      setPhotos(current => [...current, asset.uri]);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(current => current.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <BackHeader
        title="셀카점수"
        onBack={onBack}
        backLabel="아지트로 돌아가기"
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Text style={styles.heroEmoji}>📸</Text>
          </View>
          <Text style={styles.heroEyebrow}>PROFILE FEEDBACK</Text>
          <Text style={styles.heroTitle}>나만의 매력을 발견해보세요</Text>
          <Text style={styles.heroText}>
            서로의 좋은 점을 발견하는 따뜻한 피드백이에요.{'\n'}
            다양한 분위기의 셀카를 3~5장 올려주세요.
          </Text>
        </View>

        <View style={styles.uploadTitleRow}>
          <Text style={styles.sectionTitle}>셀카 업로드</Text>
          <Text style={styles.photoCount}>{photoCount}/5장</Text>
        </View>
        <Text style={styles.sectionDescription}>
          얼굴이 잘 보이는 밝은 사진을 선택하면 더 정확한 평가를 받을 수 있어요.
        </Text>

        <View style={styles.photoGrid}>
          {Array.from({ length: MAX_PHOTOS }, (_, index) => {
            const uploaded = index < photoCount;
            const addable = index === photoCount && photoCount < MAX_PHOTOS;

            return (
              <Pressable
                key={index}
                disabled={!uploaded && !addable}
                onPress={() => (uploaded ? removePhoto(index) : addPhoto())}
                style={[
                  styles.photoSlot,
                  uploaded && styles.photoUploaded,
                  addable && styles.photoAddable,
                ]}
              >
                {uploaded ? (
                  <>
                    <Image
                      source={{ uri: photos[index] }}
                      style={styles.selfiePhotoImage}
                    />
                    <View style={styles.removeBadge}>
                      <Text style={styles.removeText}>×</Text>
                    </View>
                    <Text style={styles.photoNumber}>{index + 1}</Text>
                  </>
                ) : addable ? (
                  <View style={styles.photoAddContent}>
                    <Text style={styles.addIcon}>＋</Text>
                    <Text style={styles.addText}>사진 추가</Text>
                  </View>
                ) : (
                  <Text style={styles.emptyNumber}>{index + 1}</Text>
                )}
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.prototypeHint}>
          사진을 누르면 삭제할 수 있어요.
        </Text>

        <Text style={styles.sectionTitle}>이렇게 평가받아요</Text>
        <View style={styles.scorePreview}>
          {[
            ['자연스러움', 88],
            ['친근한 인상', 92],
            ['프로필 매력도', 85],
          ].map(([label, score]) => (
            <View key={String(label)} style={styles.scoreItem}>
              <View style={styles.scoreCircle}>
                <Text style={styles.scoreValue}>{score}</Text>
              </View>
              <Text style={styles.scoreLabel}>{label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.guideCard}>
          <Text style={styles.guideTitle}>안심하고 참여하세요</Text>
          <Text style={styles.guideText}>
            • 사진은 평가가 끝나면 자동으로 비공개 처리돼요.{'\n'}
            • 무례하거나 부적절한 평가는 즉시 신고할 수 있어요.{'\n'}
            • 가장 마음에 드는 피드백을 선택하면 상대에게 드링크가 전달돼요.
          </Text>
        </View>

        <View style={styles.feeCard}>
          <Text style={styles.feeEmoji}>🥤</Text>
          <View style={styles.feeCopy}>
            <Text style={styles.feeTitle}>
              평가 요청 · 드링크 {DRINK_COSTS.selfieScoreRequest}개
            </Text>
            <Text style={styles.feeText}>
              요청을 완료하면 보유 드링크에서 차감돼요.{' '}
              {INSUFFICIENT_DRINK_NOTICE}
            </Text>
          </View>
        </View>

        <Pressable
          disabled={!canSubmit}
          onPress={requestScore}
          style={[
            styles.submitButton,
            !canSubmit && styles.submitButtonDisabled,
          ]}
        >
          <Text style={styles.submitText}>
            {canSubmit
              ? '셀카 평가 요청하기'
              : `${Math.max(0, 3 - photoCount)}장 더 추가해주세요`}
          </Text>
        </Pressable>
      </ScrollView>

      <AppModal
        visible={scoreRequested}
        emoji="📸"
        title="셀카 평가를 요청했어요!"
        subtitle="다른 사용자들의 따뜻한 피드백이 모이면 알려드릴게요."
        actions={[
          {
            label: '확인',
            onPress: () => {
              setScoreRequested(false);
              onBack();
            },
          },
        ]}
      />
    </View>
  );
}
