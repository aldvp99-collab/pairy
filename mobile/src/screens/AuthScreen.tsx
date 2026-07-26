import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { Field, Logo, PrimaryButton } from '../components/ui';
import { styles } from '../../assets/styles/screens/AuthScreen.styles';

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
          {mode === 'login' ? (
            <View style={styles.welcomeTitle}>
              <Text style={styles.title}>어서오세요</Text>
              <Logo compact wordmarkOnly />
              <Text style={styles.title}>에!</Text>
            </View>
          ) : (
            <Text style={styles.title}>새로운 인연을 만나볼까요?</Text>
          )}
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
