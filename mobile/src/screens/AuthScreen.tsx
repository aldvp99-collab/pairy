import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Field, Logo, PrimaryButton } from '../components/ui';
import { colors, shadow } from '../theme';

type AuthMode = 'login' | 'signup';

interface AuthScreenProps {
  onLogin: () => void;
  onSignup: () => void;
}

export function AuthScreen({ onLogin, onSignup }: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>('login');

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Logo compact />

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>WELCOME TO PAIRY</Text>
          <Text style={styles.title}>
            {mode === 'login'
              ? '다시 만나 반가워요!'
              : '새로운 인연을 만나볼까요?'}
          </Text>
          <Text style={styles.subtitle}>
            {mode === 'login'
              ? '오늘도 취향이 맞는 사람을 찾아봐요.'
              : '가입은 간단해요. 취향은 천천히 알려주세요.'}
          </Text>
        </View>

        <View style={styles.segment}>
          {(['login', 'signup'] as const).map(item => (
            <Pressable
              key={item}
              onPress={() => setMode(item)}
              style={[
                styles.segmentItem,
                mode === item && styles.segmentActive,
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  mode === item && styles.segmentTextActive,
                ]}
              >
                {item === 'login' ? '로그인' : '회원가입'}
              </Text>
            </Pressable>
          ))}
        </View>

        {mode === 'login' ? (
          <View style={styles.form}>
            <Field
              label="이메일"
              placeholder="pairy@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Field
              label="비밀번호"
              placeholder="비밀번호를 입력해주세요"
              secureTextEntry
            />
            <PrimaryButton label="로그인" onPress={onLogin} />
            <Text style={styles.forgot}>비밀번호를 잊으셨나요?</Text>
          </View>
        ) : (
          <View style={styles.signupCard}>
            <View style={styles.idIcon}>
              <Text style={styles.idIconText}>ID</Text>
            </View>
            <Text style={styles.cardTitle}>본인 인증 후 시작해요</Text>
            <Text style={styles.cardBody}>
              안전한 커뮤니티를 위해 본인 인증이 필요해요. 인증 정보는
              프로필에 공개되지 않아요.
            </Text>
            <PrimaryButton
              label="본인 인증하고 가입하기"
              onPress={onSignup}
            />
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flexGrow: 1, paddingHorizontal: 24, paddingVertical: 28 },
  intro: { marginTop: 54, marginBottom: 28 },
  eyebrow: {
    color: colors.coral,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  title: {
    color: colors.ink,
    fontSize: 30,
    lineHeight: 40,
    fontWeight: '900',
    letterSpacing: -1.2,
  },
  subtitle: { color: colors.muted, fontSize: 15, lineHeight: 23, marginTop: 10 },
  segment: {
    flexDirection: 'row',
    backgroundColor: colors.mintPale,
    borderRadius: 16,
    padding: 4,
    marginBottom: 26,
  },
  segmentItem: {
    flex: 1,
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
  },
  segmentActive: { backgroundColor: colors.surface, ...shadow },
  segmentText: { color: colors.muted, fontWeight: '700' },
  segmentTextActive: { color: colors.ink },
  form: { gap: 16 },
  forgot: {
    textAlign: 'center',
    color: colors.mintDark,
    fontWeight: '700',
    marginTop: 2,
  },
  signupCard: {
    backgroundColor: colors.surface,
    borderRadius: 28,
    padding: 26,
    alignItems: 'center',
    ...shadow,
  },
  idIcon: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: colors.coralPale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  idIconText: { color: colors.coral, fontSize: 22, fontWeight: '900' },
  cardTitle: { fontSize: 21, fontWeight: '900', color: colors.ink },
  cardBody: {
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 22,
    marginVertical: 12,
    marginBottom: 22,
  },
});
