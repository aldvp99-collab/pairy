import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { styles } from '../../assets/styles/screens/SelfieScoreScreen.styles';

const selfieLooks = ['😊', '😎', '🙂', '✨', '🌿'];

export function SelfieScoreScreen({ onBack }: { onBack: () => void }) {
  const [photoCount, setPhotoCount] = useState(0);
  const canSubmit = photoCount >= 3 && photoCount <= 5;

  const requestScore = () => {
    Alert.alert(
      '셀카 평가를 요청했어요!',
      '다른 사용자들의 따뜻한 피드백이 모이면 알려드릴게요.',
      [{ text: '확인', onPress: onBack }],
      { cancelable: false },
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={onBack}
          style={styles.backButton}
          accessibilityLabel="아지트로 돌아가기"
        >
          <Text style={styles.backIcon}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>셀카점수</Text>
        <View style={styles.headerSpacer} />
      </View>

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
          {selfieLooks.map((look, index) => {
            const uploaded = index < photoCount;
            const addable = index === photoCount && photoCount < 5;

            return (
              <Pressable
                key={`${look}-${index}`}
                disabled={!uploaded && !addable}
                onPress={() =>
                  uploaded
                    ? setPhotoCount(current => Math.max(0, current - 1))
                    : setPhotoCount(current => Math.min(5, current + 1))
                }
                style={[
                  styles.photoSlot,
                  uploaded && styles.photoUploaded,
                  addable && styles.photoAddable,
                ]}
              >
                {uploaded ? (
                  <>
                    <Text style={styles.selfieEmoji}>{look}</Text>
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
          사진 영역을 누르면 프로토타입용 셀카 미리보기가 추가돼요.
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
            <Text style={styles.feeTitle}>평가 요청 · 드링크 8개</Text>
            <Text style={styles.feeText}>
              요청을 완료하면 보유 드링크에서 차감돼요.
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
    </View>
  );
}
