import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { styles } from '../../assets/styles/screens/VerificationScreens.styles';
import { BackHeader } from '../components/ScreenHeader';
import { AppModal } from '../components/AppModal';
import { Field, PrimaryButton } from '../components/ui';
import { useResendCooldown } from '../hooks/useResendCooldown';

type VerificationKind = 'work' | 'school';
type VerificationMethod = 'email' | 'document';

const copy = {
  work: {
    title: '직장 인증',
    heroEmoji: '🏢',
    heroTitle: '회사 이메일이나 서류로\n직장을 인증해요',
    emailLabel: '회사 이메일',
    emailPlaceholder: '예: name@company.com',
    docLabel: '재직서류 또는 사원증',
    docHint: '재직증명서, 사원증 사진을 첨부해주세요.',
  },
  school: {
    title: '학교 인증',
    heroEmoji: '🎓',
    heroTitle: '학교 이메일이나 학생증으로\n학교를 인증해요',
    emailLabel: '학교 이메일',
    emailPlaceholder: '예: name@university.ac.kr',
    docLabel: '학생증',
    docHint: '학생증 또는 재학증명서 사진을 첨부해주세요.',
  },
};

export function VerificationScreen({
  kind,
  onBack,
  onVerified,
  onSubmittedForReview,
}: {
  kind: VerificationKind;
  onBack: () => void;
  onVerified: () => void;
  onSubmittedForReview: () => void;
}) {
  const text = copy[kind];
  const [method, setMethod] = useState<VerificationMethod>('email');

  const [email, setEmail] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState('');

  const [documentUri, setDocumentUri] = useState<string | null>(null);

  const [resultModal, setResultModal] = useState<'none' | 'instant' | 'pending'>(
    'none',
  );

  const { cooldown, start: startCooldown } = useResendCooldown();

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const canSendCode = emailValid && cooldown === 0;
  const canVerifyEmail = codeSent && code.length === 6;
  const canSubmitDocument = documentUri !== null;

  const handleSendCode = () => {
    setCodeSent(true);
    startCooldown();
  };

  const pickDocument = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    const asset = result.assets?.[0];
    if (!result.canceled && asset) {
      setDocumentUri(asset.uri);
    }
  };

  const closeResultModal = () => {
    const wasInstant = resultModal === 'instant';
    setResultModal('none');
    onBack();
    if (wasInstant) {
      onVerified();
    } else {
      onSubmittedForReview();
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <BackHeader title={text.title} onBack={onBack} />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <Text style={styles.heroEmoji}>{text.heroEmoji}</Text>
          <Text style={styles.heroTitle}>{text.heroTitle}</Text>
          <Text style={styles.heroText}>
            인증 정보는 다른 사용자에게 공개되지 않으며, 인증 배지만 프로필에 표시돼요.
          </Text>
        </View>

        <View style={styles.segment}>
          {(['email', 'document'] as const).map(item => (
            <Pressable
              key={item}
              onPress={() => setMethod(item)}
              style={[styles.segmentItem, method === item && styles.segmentActive]}
            >
              <Text
                style={[
                  styles.segmentText,
                  method === item && styles.segmentTextActive,
                ]}
              >
                {item === 'email' ? '이메일 인증' : text.docLabel}
              </Text>
            </Pressable>
          ))}
        </View>

        {method === 'email' ? (
          <>
            <Field
              label={text.emailLabel}
              placeholder={text.emailPlaceholder}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              style={{ marginTop: 20 }}
            />
            <View style={{ marginTop: 12 }}>
              <PrimaryButton
                label={
                  !codeSent
                    ? '인증번호 받기'
                    : cooldown > 0
                      ? `인증번호 다시 받기 (${cooldown}초)`
                      : '인증번호 다시 받기'
                }
                onPress={handleSendCode}
                disabled={!canSendCode}
                secondary
              />
            </View>
            {codeSent && (
              <>
                <Field
                  label="인증번호"
                  placeholder="6자리 인증번호"
                  keyboardType="number-pad"
                  maxLength={6}
                  value={code}
                  onChangeText={setCode}
                  style={{ marginTop: 16 }}
                />
                <Text style={styles.verificationHint}>
                  인증번호를 발송했어요. 3분 안에 입력해주세요.
                </Text>
              </>
            )}
            <Text style={styles.hint}>
              {text.emailLabel}로 인증하면 바로 완료돼요.
            </Text>
            <Pressable
              disabled={!canVerifyEmail}
              onPress={() => setResultModal('instant')}
              style={[
                styles.submitButton,
                !canVerifyEmail && styles.submitButtonDisabled,
              ]}
            >
              <Text style={styles.submitButtonText}>인증 완료하기</Text>
            </Pressable>
          </>
        ) : (
          <>
            <View style={styles.docCard}>
              {documentUri ? (
                <Image source={{ uri: documentUri }} style={styles.docPreview} />
              ) : (
                <>
                  <Text style={styles.docIcon}>📎</Text>
                  <Text style={styles.docTitle}>{text.docLabel} 첨부</Text>
                  <Text style={styles.docHint}>{text.docHint}</Text>
                </>
              )}
              <Pressable onPress={pickDocument} style={styles.docButton}>
                <Text style={styles.docButtonText}>
                  {documentUri ? '사진 다시 선택' : '앨범에서 선택'}
                </Text>
              </Pressable>
            </View>
            <View style={styles.pendingNotice}>
              <Text style={styles.pendingEmoji}>⏳</Text>
              <Text style={styles.pendingText}>
                {text.docLabel}은 관리자 확인 후 승인되어 시간이 걸려요. 보통
                1~2 영업일 내 심사가 완료돼요.
              </Text>
            </View>
            <Pressable
              disabled={!canSubmitDocument}
              onPress={() => setResultModal('pending')}
              style={[
                styles.submitButton,
                !canSubmitDocument && styles.submitButtonDisabled,
              ]}
            >
              <Text style={styles.submitButtonText}>제출하기</Text>
            </Pressable>
          </>
        )}
      </ScrollView>

      <AppModal
        visible={resultModal === 'instant'}
        emoji="✅"
        title="인증이 완료됐어요!"
        subtitle={`${text.emailLabel} 인증으로 ${text.title}이 바로 완료됐어요.`}
        actions={[{ label: '확인', onPress: closeResultModal }]}
      />
      <AppModal
        visible={resultModal === 'pending'}
        emoji="⏳"
        title="제출이 완료됐어요"
        subtitle="관리자 확인 후 승인되면 알려드릴게요. 보통 1~2 영업일이 걸려요."
        actions={[{ label: '확인', onPress: closeResultModal }]}
      />
    </KeyboardAvoidingView>
  );
}
