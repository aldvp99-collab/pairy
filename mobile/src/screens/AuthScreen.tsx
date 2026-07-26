import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import { AppModal } from '../components/AppModal';
import { Field, Logo, PrimaryButton } from '../components/ui';
import { EyeIcon, SocialProviderIcon } from '../../assets/icons';
import { styles } from '../../assets/styles/screens/AuthScreen.styles';
import { useResendCooldown } from '../hooks/useResendCooldown';
import {
  getPasswordRules,
  isValidPassword,
} from '../utils/passwordValidation';

type AuthMode = 'login' | 'signup';
type SignupView = 'methods' | 'pairy';
type AuthPage = 'main' | 'phoneVerification' | 'recovery';
type RecoveryMode = 'id' | 'password';
type SocialProvider = 'kakao' | 'line' | 'apple' | 'google';

const SOCIAL_PROVIDERS: {
  key: SocialProvider;
  name: string;
  style: ViewStyle;
}[] = [
  { key: 'kakao', name: '카카오', style: styles.social_kakao },
  { key: 'line', name: 'LINE', style: styles.social_line },
  { key: 'apple', name: 'Apple', style: styles.social_apple },
  { key: 'google', name: 'Google', style: styles.social_google },
];

interface AuthScreenProps {
  onLogin: () => void;
  onSignup: () => void;
}

export function AuthScreen({ onLogin, onSignup }: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [page, setPage] = useState<AuthPage>('main');
  const [signupView, setSignupView] = useState<SignupView>('methods');
  const [loginId, setLoginId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginPasswordVisible, setLoginPasswordVisible] = useState(false);
  const [pairyId, setPairyId] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [phone, setPhone] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);

  const passwordsMatch =
    password.length > 0 && password === passwordConfirm;
  const passwordRules = getPasswordRules(password);
  const canCreatePairyAccount =
    pairyId.trim().length >= 4 &&
    isValidPassword(password) &&
    passwordsMatch;
  const canLogin = loginId.trim().length > 0 && loginPassword.length > 0;

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setPage('main');
    setSignupView('methods');
  };

  const continueWithSocial = () => {
    if (mode === 'login') {
      onLogin();
      return;
    }
    setPage('phoneVerification');
  };

  if (page === 'phoneVerification') {
    return (
      <PhoneVerificationPage
        phone={phone}
        code={verificationCode}
        codeSent={codeSent}
        onPhoneChange={setPhone}
        onCodeChange={setVerificationCode}
        onSendCode={() => setCodeSent(true)}
        onBack={() => setPage('main')}
        onComplete={onSignup}
      />
    );
  }

  if (page === 'recovery') {
    return <AccountRecoveryPage onBack={() => setPage('main')} />;
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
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
              ? '편한 방법으로 로그인하고 취향이 맞는 사람을 만나봐요.'
              : '사용할 계정을 고른 뒤 취향을 알려주세요.'}
          </Text>
        </View>

        <View style={styles.segment}>
          {(['login', 'signup'] as const).map(item => (
            <Pressable
              key={item}
              onPress={() => changeMode(item)}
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
              label="아이디 또는 이메일"
              placeholder="pairy@example.com"
              value={loginId}
              onChangeText={setLoginId}
              autoCapitalize="none"
            />
            <PasswordField
              label="비밀번호"
              placeholder="비밀번호를 입력해주세요"
              value={loginPassword}
              onChangeText={setLoginPassword}
              visible={loginPasswordVisible}
              onToggleVisible={() =>
                setLoginPasswordVisible(current => !current)
              }
            />
            <PrimaryButton
              label="Pairy 로그인"
              onPress={onLogin}
              disabled={!canLogin}
            />
            <Pressable onPress={() => setPage('recovery')}>
              <Text style={styles.forgot}>아이디 · 비밀번호를 잊으셨나요?</Text>
            </Pressable>
            <Divider label="또는 간편 로그인" />
            <SocialButtons
              action="로그인"
              onContinue={continueWithSocial}
            />
          </View>
        ) : signupView === 'methods' ? (
          <View style={styles.signupMethods}>
            <View style={styles.verificationNotice}>
              <View style={styles.idIcon}>
                <Text style={styles.idIconText}>ID</Text>
              </View>
              <View style={styles.verificationCopy}>
                <Text style={styles.cardTitle}>본인 인증 후 시작해요</Text>
                <Text style={styles.noticeBody}>
                  안전한 만남을 위해 가입 과정에서 한 번 인증해요.
                </Text>
              </View>
            </View>

            <SocialButtons
              action="가입"
              onContinue={continueWithSocial}
            />
            <Divider label="또는" />
            <Pressable
              onPress={() => setSignupView('pairy')}
              style={({ pressed }) => [
                styles.pairyAccountButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <View style={styles.pairyMark}>
                <Text style={styles.pairyMarkText}>P</Text>
              </View>
              <Text style={styles.pairyAccountText}>
                Pairy 전용 아이디 만들기
              </Text>
            </Pressable>
            <Text style={styles.signupFootnote}>
              어떤 방법을 선택해도 본인 인증 후 취향 설정이 이어져요.
            </Text>
          </View>
        ) : (
          <View style={styles.pairyForm}>
            <Pressable
              onPress={() => setSignupView('methods')}
              style={styles.methodBack}
            >
              <Text style={styles.methodBackText}>‹ 가입 방법 다시 선택</Text>
            </Pressable>
            <Text style={styles.pairyFormTitle}>Pairy 계정 만들기</Text>
            <Text style={styles.pairyFormBody}>
              로그인에 사용할 아이디와 비밀번호를 입력해주세요.
            </Text>
            <Field
              label="아이디 또는 이메일"
              placeholder="4자 이상 입력해주세요"
              value={pairyId}
              onChangeText={setPairyId}
              autoCapitalize="none"
            />
            <PasswordField
              label="비밀번호"
              placeholder="8자 이상 입력해주세요"
              value={password}
              onChangeText={setPassword}
              visible={passwordVisible}
              onToggleVisible={() => setPasswordVisible(current => !current)}
            />
            <View style={styles.passwordRules}>
              <PasswordRule
                label="8~64자"
                valid={passwordRules.validLength}
              />
              <PasswordRule label="영문 포함" valid={passwordRules.hasLetter} />
              <PasswordRule label="숫자 포함" valid={passwordRules.hasNumber} />
              <PasswordRule
                label="특수문자 포함"
                valid={passwordRules.hasSpecial}
              />
            </View>
            <PasswordField
              label="비밀번호 확인"
              placeholder="한 번 더 입력해주세요"
              value={passwordConfirm}
              onChangeText={setPasswordConfirm}
              visible={confirmVisible}
              onToggleVisible={() => setConfirmVisible(current => !current)}
            />
            {passwordConfirm.length > 0 ? (
              <Text
                style={[
                  styles.passwordGuide,
                  passwordsMatch
                    ? styles.passwordMatch
                    : styles.passwordMismatch,
                ]}
              >
                {passwordsMatch
                  ? '비밀번호가 일치해요.'
                  : '비밀번호가 일치하지 않아요.'}
              </Text>
            ) : (
              <Text style={styles.passwordGuide}>
                비밀번호는 8자 이상으로 만들어주세요.
              </Text>
            )}
            <PrimaryButton
              label="본인 인증 후 가입 계속하기"
              onPress={() => setPage('phoneVerification')}
              disabled={!canCreatePairyAccount}
            />
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <View style={styles.dividerRow}>
      <View style={styles.dividerLine} />
      <Text style={styles.dividerText}>{label}</Text>
      <View style={styles.dividerLine} />
    </View>
  );
}

function SocialButtons({
  action,
  onContinue,
}: {
  action: '로그인' | '가입';
  onContinue: (provider: SocialProvider) => void;
}) {
  return (
    <View style={styles.socialList}>
      {SOCIAL_PROVIDERS.map(provider => (
        <Pressable
          key={provider.key}
          onPress={() => onContinue(provider.key)}
          style={({ pressed }) => [
            styles.socialButton,
            provider.style,
            pressed && styles.buttonPressed,
          ]}
        >
          <View style={styles.socialMark}>
            <SocialProviderIcon
              provider={provider.key}
              size={
                provider.key === 'apple'
                  ? 52
                  : provider.key === 'kakao'
                    ? 36
                    : provider.key === 'line'
                      ? 32
                      : 24
              }
            />
          </View>
          <Text
            style={[
              styles.socialText,
              (provider.key === 'line' || provider.key === 'apple') &&
                styles.socialTextLight,
            ]}
          >
            {provider.name}로 {action}
          </Text>
          <View style={styles.socialSpacer} />
        </Pressable>
      ))}
    </View>
  );
}

function PasswordField({
  label,
  placeholder,
  value,
  visible,
  onChangeText,
  onToggleVisible,
}: {
  label: string;
  placeholder: string;
  value: string;
  visible: boolean;
  onChangeText: (value: string) => void;
  onToggleVisible: () => void;
}) {
  return (
    <View>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.passwordInputWrap}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#A4B0AD"
          secureTextEntry={!visible}
          autoCapitalize="none"
          maxLength={64}
          style={styles.passwordInput}
        />
        <Pressable
          onPress={onToggleVisible}
          style={styles.eyeButton}
          accessibilityLabel={visible ? '비밀번호 숨기기' : '비밀번호 표시'}
        >
          <EyeIcon visible={visible} />
        </Pressable>
      </View>
    </View>
  );
}

function PasswordRule({ label, valid }: { label: string; valid: boolean }) {
  return (
    <View style={[styles.passwordRule, valid && styles.passwordRuleValid]}>
      <Text
        style={[
          styles.passwordRuleText,
          valid && styles.passwordRuleTextValid,
        ]}
      >
        {valid ? '✓' : '○'} {label}
      </Text>
    </View>
  );
}

function PhoneVerificationPage({
  phone,
  code,
  codeSent,
  onPhoneChange,
  onCodeChange,
  onSendCode,
  onBack,
  onComplete,
}: {
  phone: string;
  code: string;
  codeSent: boolean;
  onPhoneChange: (value: string) => void;
  onCodeChange: (value: string) => void;
  onSendCode: () => void;
  onBack: () => void;
  onComplete: () => void;
}) {
  const normalizedPhone = phone.replace(/\D/g, '');
  const { cooldown, start } = useResendCooldown();
  const canSend = normalizedPhone.length >= 10 && cooldown === 0;
  const canVerify = codeSent && code.length === 6;

  const handleSendCode = () => {
    onSendCode();
    start();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.subpage}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable onPress={onBack} style={styles.subpageBack}>
          <Text style={styles.subpageBackText}>‹</Text>
        </Pressable>
        <Text style={styles.subpageEyebrow}>본인 인증</Text>
        <Text style={styles.subpageTitle}>휴대폰 번호를{'\n'}인증해주세요</Text>
        <Text style={styles.subpageBody}>
          안전한 커뮤니티 운영을 위해 본인 명의 휴대폰 인증이 필요해요.
        </Text>
        <View style={styles.subpageForm}>
          <Field
            label="휴대폰 번호"
            placeholder="'-' 없이 숫자만 입력해주세요"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={onPhoneChange}
          />
          <PrimaryButton
            label={
              !codeSent
                ? '인증번호 받기'
                : cooldown > 0
                  ? `인증번호 다시 받기 (${cooldown}초)`
                  : '인증번호 다시 받기'
            }
            onPress={handleSendCode}
            disabled={!canSend}
            secondary
          />
          {codeSent && (
            <>
              <Field
                label="인증번호"
                placeholder="6자리 인증번호"
                keyboardType="number-pad"
                maxLength={6}
                value={code}
                onChangeText={onCodeChange}
              />
              <Text style={styles.verificationHint}>
                인증번호를 발송했어요. 3분 안에 입력해주세요.
              </Text>
            </>
          )}
          <PrimaryButton
            label="인증하고 취향 설정하기"
            onPress={onComplete}
            disabled={!canVerify}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function AccountRecoveryPage({ onBack }: { onBack: () => void }) {
  const [recoveryMode, setRecoveryMode] = useState<RecoveryMode>('id');
  const [accountId, setAccountId] = useState('');
  const [recoveryPhone, setRecoveryPhone] = useState('');
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState('');
  const phoneValid = recoveryPhone.replace(/\D/g, '').length >= 10;
  const canFind =
    phoneValid &&
    code.length === 6 &&
    (recoveryMode === 'id' || accountId.trim().length >= 4);
  const [recoveryResultOpen, setRecoveryResultOpen] = useState(false);
  const completeRecovery = () => setRecoveryResultOpen(true);
  const { cooldown, start, reset } = useResendCooldown();
  const canSendRecoveryCode = phoneValid && cooldown === 0;
  const handleSendRecoveryCode = () => {
    setSent(true);
    start();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.subpage}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable onPress={onBack} style={styles.subpageBack}>
          <Text style={styles.subpageBackText}>‹</Text>
        </Pressable>
        <Text style={styles.subpageEyebrow}>계정 찾기</Text>
        <Text style={styles.subpageTitle}>다시 만날 수 있도록{'\n'}도와드릴게요</Text>
        <View style={styles.recoverySegment}>
          {(['id', 'password'] as const).map(item => (
            <Pressable
              key={item}
              onPress={() => {
                setRecoveryMode(item);
                setSent(false);
                setCode('');
                reset();
              }}
              style={[
                styles.recoverySegmentItem,
                recoveryMode === item && styles.recoverySegmentActive,
              ]}
            >
              <Text
                style={[
                  styles.recoverySegmentText,
                  recoveryMode === item && styles.recoverySegmentTextActive,
                ]}
              >
                {item === 'id' ? '아이디 찾기' : '비밀번호 찾기'}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.subpageBody}>
          {recoveryMode === 'id'
            ? '본인 명의 휴대폰을 인증하면 가입한 아이디를 확인할 수 있어요.'
            : '아이디와 본인 명의 휴대폰 번호를 확인한 뒤 비밀번호를 재설정해요.'}
        </Text>
        <View style={styles.subpageForm}>
          {recoveryMode === 'password' && (
            <Field
              label="아이디"
              placeholder="가입한 아이디를 입력해주세요"
              value={accountId}
              onChangeText={setAccountId}
              autoCapitalize="none"
            />
          )}
          <Field
            label="휴대폰 번호"
            placeholder="'-' 없이 숫자만 입력해주세요"
            keyboardType="phone-pad"
            value={recoveryPhone}
            onChangeText={setRecoveryPhone}
          />
          <PrimaryButton
            label={
              !sent
                ? '인증번호 받기'
                : cooldown > 0
                  ? `인증번호 다시 받기 (${cooldown}초)`
                  : '인증번호 다시 받기'
            }
            onPress={handleSendRecoveryCode}
            disabled={!canSendRecoveryCode}
            secondary
          />
          {sent && (
            <Field
              label="인증번호"
              placeholder="6자리 인증번호"
              keyboardType="number-pad"
              maxLength={6}
              value={code}
              onChangeText={setCode}
            />
          )}
          <PrimaryButton
            label={recoveryMode === 'id' ? '아이디 찾기' : '비밀번호 재설정'}
            onPress={completeRecovery}
            disabled={!canFind}
          />
        </View>
      </ScrollView>

      <AppModal
        visible={recoveryResultOpen}
        emoji={recoveryMode === 'id' ? '🪪' : '🔐'}
        title={
          recoveryMode === 'id'
            ? '아이디를 찾았어요'
            : '본인 인증이 완료됐어요'
        }
        subtitle={
          recoveryMode === 'id'
            ? '회원님의 Pairy 아이디는 pairy_user예요.'
            : '확인된 휴대폰 번호로 비밀번호 재설정 안내를 보내드렸어요.'
        }
        actions={[
          {
            label: recoveryMode === 'id' ? '로그인하러 가기' : '확인',
            onPress: () => {
              setRecoveryResultOpen(false);
              onBack();
            },
          },
        ]}
      />
    </KeyboardAvoidingView>
  );
}
