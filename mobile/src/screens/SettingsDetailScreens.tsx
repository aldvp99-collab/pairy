import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { EyeIcon } from '../../assets/icons';
import { styles } from '../../assets/styles/screens/SettingsDetailScreens.styles';
import { colors } from '../../assets/styles/theme';
import { AppModal } from '../components/AppModal';
import { BackHeader } from '../components/ScreenHeader';
import {
  getPasswordRules,
  isValidPassword,
} from '../utils/passwordValidation';

const DetailHeader = BackHeader;

export function SupportScreen({ onBack }: { onBack: () => void }) {
  const [emailInquiryOpen, setEmailInquiryOpen] = useState(false);

  if (emailInquiryOpen) {
    return <EmailInquiryScreen onBack={() => setEmailInquiryOpen(false)} />;
  }

  return (
    <View style={styles.container}>
      <DetailHeader title="고객센터" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <View style={styles.heroIcon}><Text style={styles.heroEmoji}>💌</Text></View>
          <Text style={styles.heroTitle}>무엇을 도와드릴까요?</Text>
          <Text style={styles.heroText}>
            Pairy를 이용하며 궁금하거나 불편한 점을 알려주세요.{'\n'}
            확인 후 순서대로 답변드릴게요.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>이메일 문의</Text>
        <Pressable
          style={styles.emailCard}
          onPress={() => setEmailInquiryOpen(true)}
          accessibilityLabel="이메일 문의 작성"
        >
          <View style={styles.rowIcon}><Text style={styles.rowEmoji}>✉️</Text></View>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>al.dvp99@gmail.com</Text>
            <Text style={styles.rowDescription}>
              위 이메일로 문의 내용을 보내주세요.
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
        <Text style={styles.responseHint}>
          운영시간: 평일 오전 10시–오후 6시 · 답변까지 1~2일 소요될 수 있어요.
        </Text>

        <Text style={styles.sectionTitle}>자주 묻는 질문</Text>
        <View style={styles.listCard}>
          {[
            [
              '드링크는 어디에 사용하나요?',
              '새로운 이성 추천, 단톡방 입장, 보이스톡, 셀카 점수 요청, 프로필 열람과 대화창 개설에 사용해요. 드링크가 부족하면 충전 후 이용할 수 있어요.',
            ],
            [
              '매너 보증금은 무엇인가요?',
              '대화창 개설 비용 25개 중 5개를 잠시 보관하는 제도예요. 정상적으로 대화가 끝나면 소멸하며, 상대방의 잠수·무성의로 환불되면 상대방에게서 5개를 차감해 피해 사용자에게 위로금으로 지급해요.',
            ],
            ['프로필 정보는 수정할 수 있나요?', '아지트의 프로필 수정 메뉴에서 언제든 변경할 수 있어요.'],
            ['불편한 사용자를 신고하고 싶어요', '프로필이나 대화 화면의 더보기 메뉴에서 신고할 수 있어요.'],
          ].map(([title, description], index, items) => (
            <View
              key={title}
              style={[
                styles.faqRow,
                index < items.length - 1 && styles.divider,
              ]}
            >
              <Text style={styles.faqQuestion}>Q. {title}</Text>
              <Text style={styles.faqAnswer}>{description}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function EmailInquiryScreen({ onBack }: { onBack: () => void }) {
  const [category, setCategory] = useState('이용 문의');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const canSubmit =
    email.includes('@') &&
    subject.trim().length >= 2 &&
    body.trim().length >= 10;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <DetailHeader title="이메일 문의" onBack={onBack} />
      <ScrollView
        contentContainerStyle={styles.inquiryScroll}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <View style={styles.inquiryHero}>
          <Text style={styles.inquiryEmoji}>✉️</Text>
          <Text style={styles.inquiryTitle}>Pairy 고객센터에 문의하기</Text>
          <Text style={styles.inquiryDescription}>
            문의 내용을 자세히 남겨주시면 확인 후 이메일로 답변드릴게요.
          </Text>
        </View>

        <Text style={styles.inquiryLabel}>문의 유형</Text>
        <View style={styles.inquiryCategories}>
          {['이용 문의', '결제·드링크', '신고·안전', '기타'].map(item => (
            <Pressable
              key={item}
              onPress={() => setCategory(item)}
              style={[
                styles.inquiryCategory,
                category === item && styles.inquiryCategoryActive,
              ]}
            >
              <Text
                style={[
                  styles.inquiryCategoryText,
                  category === item && styles.inquiryCategoryTextActive,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.inquiryLabel}>답변받을 이메일</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="example@email.com"
          placeholderTextColor={colors.muted}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.inquiryInput}
        />

        <Text style={styles.inquiryLabel}>제목</Text>
        <TextInput
          value={subject}
          onChangeText={setSubject}
          placeholder="문의 제목을 입력해주세요"
          placeholderTextColor={colors.muted}
          maxLength={60}
          style={styles.inquiryInput}
        />

        <Text style={styles.inquiryLabel}>문의 내용</Text>
        <TextInput
          value={body}
          onChangeText={setBody}
          placeholder="문의 내용을 10자 이상 자세히 작성해주세요."
          placeholderTextColor={colors.muted}
          multiline
          maxLength={1000}
          textAlignVertical="top"
          style={styles.inquiryBodyInput}
        />
        <Text style={styles.inquiryCounter}>{body.length}/1000</Text>

        <View style={styles.inquiryNotice}>
          <Text style={styles.inquiryNoticeText}>
            접수된 문의는 영업일 기준 1~2일 이내에 답변드려요.
          </Text>
        </View>

        <Pressable
          disabled={!canSubmit}
          onPress={() => setSubmitted(true)}
          style={[
            styles.inquirySubmit,
            !canSubmit && styles.inquirySubmitDisabled,
          ]}
        >
          <Text style={styles.inquirySubmitText}>문의 보내기</Text>
        </Pressable>
      </ScrollView>

      <AppModal
        visible={submitted}
        emoji="📨"
        title="문의가 접수됐어요"
        subtitle={`작성해주신 이메일로 영업일 기준 1~2일 이내에 답변드릴게요.\n문의 유형: ${category}`}
        actions={[
          {
            label: '확인',
            onPress: () => {
              setSubmitted(false);
              onBack();
            },
          },
        ]}
        onRequestClose={() => setSubmitted(false)}
      />
    </KeyboardAvoidingView>
  );
}

const notices = [
  {
    badge: 'UPDATE',
    title: 'Pairy 0.2.0 업데이트 안내',
    date: '2026.07.26',
    body: '취미그램 사진 피드와 단톡방 생성 기능이 새롭게 추가됐어요.',
  },
  {
    badge: 'FIX',
    title: '채팅 알림 및 화면 안정성 개선',
    date: '2026.07.24',
    body: '일부 기기에서 메시지 알림이 늦게 표시되던 현상을 수정했어요.',
  },
  {
    badge: 'EVENT',
    title: '여름 취미 공유 이벤트 개최',
    date: '2026.07.20',
    body: '취미그램에 여름 취미를 공유하면 추첨을 통해 드링크를 드려요.',
  },
  {
    badge: 'NOTICE',
    title: '안전한 커뮤니티 이용 안내',
    date: '2026.07.15',
    body: '서로의 취향과 경계를 존중하는 따뜻한 대화를 부탁드려요.',
  },
];

export function NoticesScreen({ onBack }: { onBack: () => void }) {
  return (
    <View style={styles.container}>
      <DetailHeader title="공지사항" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.noticeHero}>
          <View>
            <Text style={styles.noticeEyebrow}>PAIRY NEWS</Text>
            <Text style={styles.noticeHeroTitle}>새로운 Pairy 소식</Text>
            <Text style={styles.noticeHeroText}>
              업데이트와 이벤트를 가장 먼저 확인하세요.
            </Text>
          </View>
          <Text style={styles.noticeHeroEmoji}>📢</Text>
        </View>
        {notices.map(notice => (
          <Pressable key={notice.title} style={styles.noticeCard}>
            <View style={styles.noticeTop}>
              <Text style={styles.noticeBadge}>{notice.badge}</Text>
              <Text style={styles.noticeDate}>{notice.date}</Text>
            </View>
            <Text style={styles.noticeTitle}>{notice.title}</Text>
            <Text style={styles.noticeBody}>{notice.body}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

interface BlockedUser {
  id: number;
  emoji: string;
  name: string;
  blockedAt: string;
}

const initialBlockedUsers: BlockedUser[] = [
  { id: 1, emoji: '🦊', name: '여름밤', blockedAt: '2026.07.18' },
  { id: 2, emoji: '🐼', name: '달빛산책', blockedAt: '2026.06.29' },
];

export function BlockedUsersScreen({ onBack }: { onBack: () => void }) {
  const [users, setUsers] = useState(initialBlockedUsers);
  const [unblockTarget, setUnblockTarget] = useState<BlockedUser | null>(null);

  const unblock = (user: BlockedUser) => setUnblockTarget(user);

  return (
    <View style={styles.container}>
      <DetailHeader title="차단한 사용자" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.pageDescription}>
          차단한 사용자는 내 프로필을 볼 수 없고 대화를 요청할 수 없어요.
        </Text>
        {users.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyEmoji}>🌿</Text>
            <Text style={styles.emptyTitle}>차단한 사용자가 없어요</Text>
            <Text style={styles.emptyText}>편안한 Pairy 활동을 이어가세요.</Text>
          </View>
        ) : (
          <View style={styles.listCard}>
            {users.map((user, index) => (
              <View
                key={user.id}
                style={[
                  styles.blockedRow,
                  index < users.length - 1 && styles.divider,
                ]}
              >
                <View style={styles.blockedAvatar}>
                  <Text style={styles.blockedEmoji}>{user.emoji}</Text>
                </View>
                <View style={styles.rowCopy}>
                  <Text style={styles.rowTitle}>{user.name}</Text>
                  <Text style={styles.rowDescription}>
                    {user.blockedAt} 차단
                  </Text>
                </View>
                <Pressable
                  onPress={() => unblock(user)}
                  style={styles.unblockButton}
                >
                  <Text style={styles.unblockText}>차단 해제</Text>
                </Pressable>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <AppModal
        visible={unblockTarget !== null}
        emoji="🔓"
        title="차단을 해제하시겠어요?"
        subtitle={
          unblockTarget
            ? `${unblockTarget.name}님이 다시 내 프로필을 보고 대화를 요청할 수 있어요.`
            : undefined
        }
        actions={[
          {
            label: '확인',
            onPress: () => {
              if (unblockTarget) {
                setUsers(current =>
                  current.filter(item => item.id !== unblockTarget.id),
                );
              }
              setUnblockTarget(null);
            },
          },
          { label: '취소', onPress: () => setUnblockTarget(null), secondary: true },
        ]}
        onRequestClose={() => setUnblockTarget(null)}
      />
    </View>
  );
}

export function PrivacyManagementScreen({
  onBack,
}: {
  onBack: () => void;
}) {
  const [analytics, setAnalytics] = useState(true);
  const [personalization, setPersonalization] = useState(true);
  const [activityHistory, setActivityHistory] = useState(false);
  const [downloadRequested, setDownloadRequested] = useState(false);
  const [deleteHistoryConfirmOpen, setDeleteHistoryConfirmOpen] =
    useState(false);

  return (
    <View style={styles.container}>
      <DetailHeader title="개인정보 관리" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.privacySummary}>
          <Text style={styles.privacyEmoji}>🔐</Text>
          <View style={styles.privacyCopy}>
            <Text style={styles.privacyTitle}>내 정보는 안전하게 관리돼요</Text>
            <Text style={styles.privacyText}>
              Pairy가 보관 중인 데이터와 사용 범위를 확인하고 직접 관리하세요.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>보관 중인 데이터</Text>
        <View style={styles.dataGrid}>
          {[
            ['👤', '프로필', '사진 5장 · 취미 8개'],
            ['💬', '대화', '개인 3개 · 단톡 2개'],
            ['♡', '호감', '받은 2개 · 보낸 2개'],
            ['📍', '위치', '서울 성동구 · 대략적 위치'],
          ].map(([emoji, title, value]) => (
            <View key={title} style={styles.dataCard}>
              <Text style={styles.dataEmoji}>{emoji}</Text>
              <Text style={styles.dataTitle}>{title}</Text>
              <Text style={styles.dataValue}>{value}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>데이터 사용 설정</Text>
        <View style={styles.listCard}>
          <PrivacyToggle
            title="서비스 이용 분석"
            description="오류 개선을 위해 익명화된 사용 정보를 활용해요."
            value={analytics}
            onChange={setAnalytics}
          />
          <PrivacyToggle
            title="맞춤 인연 추천"
            description="취미와 활동 정보를 더 잘 맞는 추천에 활용해요."
            value={personalization}
            onChange={setPersonalization}
          />
          <PrivacyToggle
            title="활동 기록 보관"
            description="최근 검색과 열람 기록을 기기에 보관해요."
            value={activityHistory}
            onChange={setActivityHistory}
            last
          />
        </View>

        <Text style={styles.sectionTitle}>내 데이터 관리</Text>
        <Pressable
          style={styles.manageButton}
          onPress={() => setDownloadRequested(true)}
        >
          <Text style={styles.manageButtonIcon}>⇩</Text>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>내 데이터 다운로드</Text>
            <Text style={styles.rowDescription}>보관 중인 내 정보 사본을 요청해요.</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
        <Pressable
          style={styles.manageButton}
          onPress={() => setDeleteHistoryConfirmOpen(true)}
        >
          <Text style={styles.manageButtonIcon}>⌫</Text>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>활동 기록 삭제</Text>
            <Text style={styles.rowDescription}>검색과 프로필 열람 기록을 정리해요.</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      </ScrollView>

      <AppModal
        visible={downloadRequested}
        emoji="⇩"
        title="데이터 다운로드 요청"
        subtitle="준비가 완료되면 가입 이메일로 다운로드 링크를 보내드릴게요."
        actions={[{ label: '확인', onPress: () => setDownloadRequested(false) }]}
      />
      <AppModal
        visible={deleteHistoryConfirmOpen}
        emoji="⌫"
        title="활동 기록을 삭제할까요?"
        subtitle="검색 및 열람 기록이 삭제되며 복구할 수 없어요."
        actions={[
          { label: '삭제', onPress: () => setDeleteHistoryConfirmOpen(false) },
          {
            label: '취소',
            onPress: () => setDeleteHistoryConfirmOpen(false),
            secondary: true,
          },
        ]}
        onRequestClose={() => setDeleteHistoryConfirmOpen(false)}
      />
    </View>
  );
}

function PrivacyToggle({
  title,
  description,
  value,
  onChange,
  last,
}: {
  title: string;
  description: string;
  value: boolean;
  onChange: (value: boolean) => void;
  last?: boolean;
}) {
  return (
    <View style={[styles.toggleRow, !last && styles.divider]}>
      <View style={styles.rowCopy}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.rowDescription}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: colors.line, true: colors.mint }}
        thumbColor={value ? colors.mintDark : colors.white}
      />
    </View>
  );
}

export function ChangePasswordScreen({ onBack }: { onBack: () => void }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { validLength, hasLetter, hasNumber, hasSpecial } =
    getPasswordRules(newPassword);
  const matches =
    confirmPassword.length > 0 && newPassword === confirmPassword;
  const canChange =
    currentPassword.length > 0 && isValidPassword(newPassword) && matches;

  const [changedModalOpen, setChangedModalOpen] = useState(false);
  const complete = () => setChangedModalOpen(true);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <DetailHeader title="비밀번호 변경" onBack={onBack} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentInsetAdjustmentBehavior="automatic"
      >
        <View style={styles.passwordHero}>
          <Text style={styles.passwordHeroEmoji}>🔑</Text>
          <Text style={styles.passwordHeroTitle}>안전한 비밀번호를 사용하세요</Text>
          <Text style={styles.passwordHeroText}>
            영문, 숫자, 특수문자를 포함해 8~64자로 설정해주세요.
          </Text>
        </View>

        <PasswordField
          label="현재 비밀번호"
          placeholder="현재 비밀번호를 입력해주세요"
          value={currentPassword}
          onChangeText={setCurrentPassword}
          visible={showCurrent}
          onToggleVisible={() => setShowCurrent(current => !current)}
        />
        <PasswordField
          label="새 비밀번호"
          placeholder="새 비밀번호를 입력해주세요"
          value={newPassword}
          onChangeText={setNewPassword}
          visible={showNew}
          onToggleVisible={() => setShowNew(current => !current)}
          maxLength={64}
        />
        <View style={styles.rules}>
          <Rule label="8~64자" valid={validLength} />
          <Rule label="영문 포함" valid={hasLetter} />
          <Rule label="숫자 포함" valid={hasNumber} />
          <Rule label="특수문자 포함" valid={hasSpecial} />
        </View>
        <PasswordField
          label="새 비밀번호 확인"
          placeholder="새 비밀번호를 한 번 더 입력해주세요"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          visible={showConfirm}
          onToggleVisible={() => setShowConfirm(current => !current)}
          maxLength={64}
          message={
            confirmPassword.length === 0
              ? undefined
              : matches
                ? '비밀번호가 일치해요.'
                : '비밀번호가 일치하지 않아요.'
          }
          valid={matches}
        />

        <Pressable
          disabled={!canChange}
          onPress={complete}
          style={[
            styles.passwordButton,
            !canChange && styles.passwordButtonDisabled,
          ]}
        >
          <Text style={styles.passwordButtonText}>비밀번호 변경하기</Text>
        </Pressable>
      </ScrollView>

      <AppModal
        visible={changedModalOpen}
        emoji="🔑"
        title="비밀번호가 변경됐어요"
        subtitle="다음 로그인부터 새로운 비밀번호를 사용해주세요."
        actions={[
          {
            label: '확인',
            onPress: () => {
              setChangedModalOpen(false);
              onBack();
            },
          },
        ]}
      />
    </KeyboardAvoidingView>
  );
}

function PasswordField({
  label,
  placeholder,
  value,
  onChangeText,
  visible,
  onToggleVisible,
  message,
  valid,
  maxLength,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  visible: boolean;
  onToggleVisible: () => void;
  message?: string;
  valid?: boolean;
  maxLength?: number;
}) {
  return (
    <View style={styles.passwordField}>
      <Text style={styles.passwordLabel}>{label}</Text>
      <View
        style={[
          styles.passwordInputWrap,
          message && (valid ? styles.inputValid : styles.inputInvalid),
        ]}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9AA8A5"
          secureTextEntry={!visible}
          autoCapitalize="none"
          maxLength={maxLength}
          style={styles.passwordInput}
        />
        <Pressable
          onPress={onToggleVisible}
          accessibilityLabel={visible ? '비밀번호 숨기기' : '비밀번호 표시'}
          style={styles.eyeButton}
        >
          <EyeIcon visible={visible} />
        </Pressable>
      </View>
      {message && (
        <Text style={valid ? styles.validMessage : styles.invalidMessage}>
          {message}
        </Text>
      )}
    </View>
  );
}

function Rule({ label, valid }: { label: string; valid: boolean }) {
  return (
    <View style={[styles.rule, valid && styles.ruleValid]}>
      <Text style={[styles.ruleText, valid && styles.ruleTextValid]}>
        {valid ? '✓' : '○'} {label}
      </Text>
    </View>
  );
}

const termsSections = [
  {
    title: '1. 운영 주체',
    body: '법인 또는 개인사업자 상호, 대표자, 사업자 주소, 고객센터 연락처, 개인정보 보호책임자와 통신판매업 신고 필요 여부를 출시 전에 확정합니다.',
  },
  {
    title: '2. 연령과 본인인증',
    body: '가입 연령은 만 18세 이상을 기준으로 검토하며, 생년월일 입력 또는 본인·성인 인증 방식과 CI·DI 보관 여부 및 기간을 확정합니다.',
  },
  {
    title: '3. 실제 수집정보',
    body: '필수·선택 정보를 구분하고 민감정보, 위치, 채팅·신고자료, 분석 이벤트, IP, 광고식별자와 푸시토큰의 처리 여부 및 기간을 확인합니다.',
  },
  {
    title: '4. 외부 사업자',
    body: '클라우드, Firebase, 소셜 로그인, 이메일·SMS, 본인인증과 결제 사업자를 확정하고 처리위탁 및 국외 이전 내용을 공개합니다.',
  },
  {
    title: '5. 위치정보',
    body: '활동지역 직접 입력과 GPS 기반 위치정보를 구분하고, 주변추천 제공 시 관련 신고·약관·동의 의무와 거리 범위화 등 보호조치를 검토합니다.',
  },
  {
    title: '6. 앱 기능과 약관 일치',
    body: '신고·차단, 운영자의 신고 메시지 열람, 콘텐츠 제재와 이의제기, 계정 삭제, 개인정보 권리행사, 사진 검수와 자동 추천 기준이 실제 기능과 일치해야 합니다.',
  },
  {
    title: '7. 유료서비스',
    body: '상품 가격, 드링크 등 유료 재화, 청약철회와 환불 기준을 작성하고 App Store·Google Play 정책 및 소비자보호법과 법정 보존기록을 확인합니다.',
  },
  {
    title: '8. 보안과 운영',
    body: '비밀번호 단방향 암호화, 전송 암호화, 접근통제, 관리자 MFA, 환경 분리, 접근기록, 유출 대응과 정기 취약점 검사를 적용합니다.',
  },
  {
    title: '9. 공개 및 동의',
    body: '가입 화면에서 약관과 처리방침을 각각 열람하도록 하고 필수·선택·마케팅·민감정보·위치·국외 이전 동의를 구분하며 버전과 동의 시각을 기록합니다.',
  },
  {
    title: '10. 최종 검토',
    body: '실제 데이터 흐름과 문서를 대조하고 최신 작성지침, 앱스토어 개인정보 라벨과 Google Play 데이터 보안 양식에 맞춰 전문가 검토를 진행합니다.',
  },
];

const privacySections = [
  ['1. 개인정보의 처리 목적', '회원가입·계정 관리, 프로필과 매칭, 채팅과 커뮤니티, 안전 확보, 고객지원, 결제, 서비스 개선, 법적 의무 및 별도 동의한 마케팅을 위해 필요한 범위에서 처리합니다.'],
  ['2. 처리 항목 및 보유기간', '이메일·소셜 식별자, 연령 확인, 프로필, 취미, 활동지역, 선택 프로필, 호감·매칭 기록, 기기·접속·오류 기록 등을 목적 달성 또는 회원 탈퇴 시까지 처리하며 법정 보존 대상은 해당 기간 동안 분리 보관합니다.'],
  ['3. 개인정보 수집 방법', '앱 직접 입력과 업로드, 소셜 로그인, 본인확인·결제 사업자, 서비스 이용 중 자동 생성, 고객센터와 신고·권리행사 과정에서 수집합니다.'],
  ['4. 만 18세 미만 이용 제한', 'Pairy는 만 18세 미만을 대상으로 하지 않으며 미성년자 정보가 확인되면 계정을 제한하고 법령에 따라 삭제합니다.'],
  ['5. 제3자 제공', '원칙적으로 제3자에게 제공하지 않으며 별도 동의, 법적 의무, 급박한 생명·신체·재산 보호 또는 적법한 기관 요청이 있는 경우에 한해 처리합니다.'],
  ['6. 개인정보 처리업무 위탁', '클라우드, 푸시·오류 분석, 인증, 알림과 결제 업무를 외부 사업자에게 위탁할 수 있으며 계약으로 목적 외 처리 금지와 보호조치를 관리합니다.'],
  ['7. 국외 이전', '해외 클라우드·로그인·분석 서비스를 이용하는 경우 이전받는 자, 국가, 항목, 목적, 방법, 기간, 거부 방법과 법적 근거를 확정해 공개합니다.'],
  ['8. 개인정보의 파기', '목적 달성 또는 기간 종료 시 안전하게 파기하고 법령상 보존 정보는 분리 보관하며 백업 데이터도 운영 주기에 따라 순차 삭제합니다.'],
  ['9. 정보주체의 권리', '회원은 열람, 정정·삭제, 처리정지, 동의 철회, 탈퇴, 전송요구 및 자동화된 결정에 관한 법령상 권리를 행사할 수 있습니다.'],
  ['10. 자동화된 추천', '프로필, 취미, 선호조건, 대략적 지역과 활동정보로 인연과 콘텐츠 순서를 추천할 수 있으며 회원은 제공 범위에서 추천 조건을 변경할 수 있습니다.'],
  ['11. 위치정보', '초기에는 시·도 또는 시·군·구 수준의 활동지역을 원칙으로 하며 GPS 기능 도입 시 별도 법적 검토와 동의, 정확한 위치 비공개 및 거리 범위화를 적용합니다.'],
  ['12. 행태정보와 광고', '현재 제3자 맞춤형 광고를 제공하지 않는 것을 전제로 하며 향후 도입 시 수집 항목·방법·목적·기간·통제 수단을 사전에 공개합니다.'],
  ['13. 앱 접근권한', '카메라, 사진·미디어, 알림, 마이크와 위치 권한을 기능에 필요한 경우 선택으로 요청하며 거부해도 기본 서비스는 이용할 수 있습니다.'],
  ['14. 안전성 확보조치', '내부관리계획, 최소 권한, 접근기록, 암호화, 비밀번호 단방향 암호화, 보안 업데이트, 환경 분리, 반출 통제와 침해 대응을 적용합니다.'],
  ['15. 보호책임자와 문의', '개인정보 보호책임자, 담당부서, 이메일, 전화번호와 사업자 주소는 출시 전 실제 정보로 확정하여 공개해야 합니다.'],
  ['16. 권익침해 구제', '개인정보침해 신고센터 118, 개인정보분쟁조정위원회 1833-6972, 경찰청 182, 대검찰청 1301 등을 통해 상담과 구제를 요청할 수 있습니다.'],
  ['17. 처리방침 변경', '중요한 변경은 원칙적으로 시행일 30일 전, 그 밖의 변경은 7일 전부터 알리고 별도 동의가 필요한 변경은 다시 동의를 받습니다.'],
].map(([title, body]) => ({ title, body }));

export function LegalDocumentScreen({
  type,
  onBack,
}: {
  type: 'terms' | 'privacy';
  onBack: () => void;
}) {
  const privacy = type === 'privacy';
  const sections = privacy ? privacySections : termsSections;

  return (
    <View style={styles.container}>
      <DetailHeader
        title={privacy ? '개인정보 처리방침' : '서비스 이용약관'}
        onBack={onBack}
      />
      <ScrollView contentContainerStyle={styles.legalScroll}>
        <View style={styles.legalHero}>
          <Text style={styles.legalEyebrow}>
            {privacy ? 'PRIVACY POLICY · v0.1' : 'LAUNCH LEGAL CHECKLIST'}
          </Text>
          <Text style={styles.legalTitle}>
            {privacy ? 'Pairy 개인정보 처리방침' : 'Pairy 서비스 법률문서'}
          </Text>
          <Text style={styles.legalMeta}>
            시행 예정일: 미정 · 최종 업데이트: 2026.07.26
          </Text>
        </View>
        <View style={styles.draftNotice}>
          <Text style={styles.draftIcon}>⚠️</Text>
          <Text style={styles.draftText}>
            {privacy
              ? '현재 문서는 v0.1 초안입니다. 운영자명, 문의처, 위탁 사업자와 보유기간 등 대괄호 항목은 출시 전 실제 정보로 확정해야 합니다.'
              : '연결된 문서는 정식 이용약관이 아니라 출시 전 법률문서 체크리스트입니다. 실제 서비스 이용약관은 운영 주체와 기능을 확정한 뒤 별도로 작성·검토해야 합니다.'}
          </Text>
        </View>
        {sections.map(section => (
          <View key={section.title} style={styles.legalSection}>
            <Text style={styles.legalSectionTitle}>{section.title}</Text>
            <Text style={styles.legalSectionBody}>{section.body}</Text>
          </View>
        ))}
        <View style={styles.legalContact}>
          <Text style={styles.legalContactTitle}>문의 및 권리행사</Text>
          <Text style={styles.legalContactBody}>
            Pairy 앱 → 설정 → 고객센터{'\n'}
            이메일: al.dvp99@gmail.com
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
