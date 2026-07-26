import React, { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { MainNavigation, MainTab } from '../components/MainNavigation';
import { ScreenHeader, SegmentTabs } from '../components/ScreenHeader';
import { HideoutIcon } from '../../assets/icons';
import { styles } from '../../assets/styles/screens/HideoutScreen.styles';
import { SettingsScreen } from './SettingsScreen';
import { SelfieScoreScreen } from './SelfieScoreScreen';
import { VerificationScreen } from './VerificationScreens';
import { MyProfileModal } from './MyProfileModal';
import { SignupData } from './SignupScreen';
import { DrinkDepositScreen } from './DrinkDepositScreen';
import { useDrinks } from '../context/DrinkContext';
import {
  DRINK_PACKS,
  INSUFFICIENT_DRINK_NOTICE,
} from '../constants/drinks';

type HideoutMode =
  | 'home'
  | 'store'
  | 'verify'
  | 'settings'
  | 'selfie'
  | 'workVerify'
  | 'schoolVerify'
  | 'deposit';

type VerificationStatus = 'none' | 'pending' | 'verified';

export function HideoutScreen({
  onNavigate,
  onLogoutComplete,
  onWithdrawComplete,
  badges,
  phoneVerified,
  signupData,
  bio,
  onChangeBio,
  tagline,
  onChangeTagline,
  photoUri,
  onChangePhoto,
}: {
  onNavigate: (tab: MainTab) => void;
  onLogoutComplete: () => void;
  onWithdrawComplete: () => void;
  badges?: Partial<Record<MainTab, boolean>>;
  phoneVerified: boolean;
  signupData: SignupData | null;
  bio: string;
  onChangeBio: (value: string) => void;
  tagline: string;
  onChangeTagline: (value: string) => void;
  photoUri: string | null;
  onChangePhoto: (uri: string) => void;
}) {
  const { balance, lockedDeposit } = useDrinks();
  const [mode, setMode] = useState<HideoutMode>('home');
  const [workStatus, setWorkStatus] = useState<VerificationStatus>('none');
  const [schoolStatus, setSchoolStatus] = useState<VerificationStatus>('none');
  const [myProfileOpen, setMyProfileOpen] = useState(false);

  if (mode === 'settings') {
    return (
      <SettingsScreen
        onBack={() => setMode('home')}
        onLogoutComplete={onLogoutComplete}
        onWithdrawComplete={onWithdrawComplete}
      />
    );
  }

  if (mode === 'selfie') {
    return <SelfieScoreScreen onBack={() => setMode('home')} />;
  }

  if (mode === 'workVerify') {
    return (
      <VerificationScreen
        kind="work"
        onBack={() => setMode('verify')}
        onVerified={() => setWorkStatus('verified')}
        onSubmittedForReview={() => setWorkStatus('pending')}
      />
    );
  }

  if (mode === 'schoolVerify') {
    return (
      <VerificationScreen
        kind="school"
        onBack={() => setMode('verify')}
        onVerified={() => setSchoolStatus('verified')}
        onSubmittedForReview={() => setSchoolStatus('pending')}
      />
    );
  }

  if (mode === 'deposit') {
    return <DrinkDepositScreen onBack={() => setMode('home')} />;
  }

  return (
    <View style={styles.container}>
      <ScreenHeader
        eyebrow="MY HIDEOUT"
        title="아지트"
        description="나만의 공간에서 프로필과 Pairy 활동을 관리해요."
        icon={<HideoutIcon size={34} />}
      />
      <SegmentTabs
        value={mode}
        onChange={setMode}
        options={[
          { value: 'home', label: '내 공간' },
          { value: 'store', label: '스토어' },
          { value: 'verify', label: '인증' },
        ]}
      />

      {mode === 'home' && (
        <HideoutHome
          onOpen={setMode}
          onOpenProfile={() => setMyProfileOpen(true)}
          signupData={signupData}
          photoUri={photoUri}
          balance={balance}
          lockedDeposit={lockedDeposit}
        />
      )}
      {mode === 'store' && <Store />}
      {mode === 'verify' && (
        <Verification
          phoneVerified={phoneVerified}
          workStatus={workStatus}
          schoolStatus={schoolStatus}
          onOpenWork={() => setMode('workVerify')}
          onOpenSchool={() => setMode('schoolVerify')}
        />
      )}
      <MainNavigation activeTab="hideout" onNavigate={onNavigate} badges={badges} />

      <MyProfileModal
        visible={myProfileOpen}
        onClose={() => setMyProfileOpen(false)}
        data={signupData}
        bio={bio}
        onChangeBio={onChangeBio}
        tagline={tagline}
        onChangeTagline={onChangeTagline}
        photoUri={photoUri}
        onChangePhoto={onChangePhoto}
      />
    </View>
  );
}

function HideoutHome({
  onOpen,
  onOpenProfile,
  signupData,
  photoUri,
  balance,
  lockedDeposit,
}: {
  onOpen: (mode: HideoutMode) => void;
  onOpenProfile: () => void;
  signupData: SignupData | null;
  photoUri: string | null;
  balance: number;
  lockedDeposit: number;
}) {
  const name = signupData?.nickname || '하루';
  const age = signupData?.birthYear
    ? new Date().getFullYear() - Number(signupData.birthYear)
    : 27;
  const job = signupData?.job || '디자이너';
  const region = signupData?.region || '서울 성동구';

  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <Pressable
        style={styles.profileCard}
        onPress={onOpenProfile}
        accessibilityRole="button"
        accessibilityLabel="내 프로필 상세 보기"
      >
        <View style={styles.profileAvatar}>
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.profileAvatarImage} />
          ) : (
            <Text style={styles.profileEmoji}>🐰</Text>
          )}
          <View style={styles.editBadge}><Text style={styles.editText}>✎</Text></View>
        </View>
        <View style={styles.profileCopy}>
          <Text style={styles.profileName}>{name}, {age}</Text>
          <Text style={styles.profileMeta}>{job} · {region}</Text>
          <View style={styles.profileProgress}>
            <View style={styles.profileProgressFill} />
          </View>
          <Text style={styles.profilePercent}>프로필 80% 완성</Text>
        </View>
      </Pressable>

      <View style={styles.wallet}>
        <View>
          <Text style={styles.walletLabel}>MY DRINK</Text>
          <Text style={styles.walletValue}>
            {balance.toLocaleString()} <Text style={styles.walletUnit}>개</Text>
          </Text>
        </View>
        <Text style={styles.walletEmoji}>🥤</Text>
        <Pressable style={styles.chargeButton} onPress={() => onOpen('store')}>
          <Text style={styles.chargeText}>충전하기</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>아지트 관리</Text>
      <View style={styles.menuCard}>
        <MenuRow
          emoji="🛍️"
          title="스토어"
          description="대화에 사용할 드링크를 충전해요"
          badge="EVENT"
          onPress={() => onOpen('store')}
        />
        <MenuRow
          emoji="🔐"
          title="매너 보증금"
          description={`잠긴 보증금 ${lockedDeposit.toLocaleString()}개와 이용 내역을 확인해요`}
          onPress={() => onOpen('deposit')}
        />
        <MenuRow
          emoji="🪪"
          title="프로필 인증"
          description="직장·학교 인증으로 신뢰도를 높여요"
          onPress={() => onOpen('verify')}
        />
        <MenuRow
          emoji="📸"
          title="셀카점수"
          description="서로의 좋은 점을 발견하는 프로필 피드백"
          onPress={() => onOpen('selfie')}
        />
        <MenuRow
          emoji="⚙️"
          title="설정"
          description="알림, 공개 범위와 계정을 관리해요"
          onPress={() => onOpen('settings')}
          last
        />
      </View>

      <View style={styles.selfieCard}>
        <View>
          <Text style={styles.selfieEyebrow}>PROFILE FEEDBACK</Text>
          <Text style={styles.selfieTitle}>내 사진의 매력을{'\n'}발견해볼까요?</Text>
          <Text style={styles.selfiePrice}>드링크 9개</Text>
        </View>
        <Text style={styles.selfieEmoji}>✨</Text>
      </View>
    </ScrollView>
  );
}

function MenuRow({
  emoji,
  title,
  description,
  badge,
  onPress,
  last,
}: {
  emoji: string;
  title: string;
  description: string;
  badge?: string;
  onPress?: () => void;
  last?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={4}
      accessibilityRole="button"
      accessibilityLabel={`${title} 열기`}
      style={({ pressed }) => [
        styles.menuRow,
        !last && styles.menuDivider,
        pressed && styles.menuRowPressed,
      ]}
    >
      <View style={styles.menuIcon}><Text style={styles.menuEmoji}>{emoji}</Text></View>
      <View style={styles.menuCopy}>
        <View style={styles.menuTitleRow}>
          <Text style={styles.menuTitle}>{title}</Text>
          {badge && <Text style={styles.menuBadge}>{badge}</Text>}
        </View>
        <Text style={styles.menuDescription}>{description}</Text>
      </View>
      <Text style={styles.menuChevron}>›</Text>
    </Pressable>
  );
}

function Store() {
  const { balance, charge } = useDrinks();
  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.storeHero}>
        <View>
          <Text style={styles.storeEyebrow}>PAIRY DRINK STORE</Text>
          <Text style={styles.storeTitle}>좋은 대화에 필요한{'\n'}작은 한 잔</Text>
          <Text style={styles.storeBody}>
            보유 드링크 {balance.toLocaleString()}개
          </Text>
        </View>
        <Text style={styles.storeEmoji}>🥤</Text>
      </View>
      <Text style={styles.sectionTitle}>드링크 충전</Text>
      {DRINK_PACKS.map((pack, index) => (
        <Pressable
          key={pack.price}
          style={styles.pack}
          onPress={() => charge(pack.total, `${pack.total.toLocaleString()}개 충전`)}
        >
          <View style={[styles.packIcon, index === 1 && styles.packIconPopular]}>
            <Text style={styles.packEmoji}>⚡</Text>
          </View>
          <View style={styles.packCopy}>
            <View style={styles.packTitleRow}>
              <Text style={styles.packDrinks}>{pack.total.toLocaleString()}개</Text>
              {pack.bonus > 0 && (
                <Text style={styles.bonus}>보너스 +{pack.bonus}개</Text>
              )}
            </View>
            <Text style={styles.packDetail}>
              {pack.base.toLocaleString()}개 + 보너스 {pack.bonus.toLocaleString()}개
            </Text>
          </View>
          <Text style={styles.packPrice}>{pack.price}</Text>
        </Pressable>
      ))}
      <Text style={styles.policy}>
        구매한 드링크는 Pairy 서비스 안에서만 사용할 수 있어요.{'\n'}
        {INSUFFICIENT_DRINK_NOTICE}
      </Text>
    </ScrollView>
  );
}

function statusLabel(status: VerificationStatus) {
  if (status === 'verified') return '완료';
  if (status === 'pending') return '심사 중';
  return '인증하기';
}

function Verification({
  phoneVerified,
  workStatus,
  schoolStatus,
  onOpenWork,
  onOpenSchool,
}: {
  phoneVerified: boolean;
  workStatus: VerificationStatus;
  schoolStatus: VerificationStatus;
  onOpenWork: () => void;
  onOpenSchool: () => void;
}) {
  const items: {
    emoji: string;
    title: string;
    description: string;
    status: VerificationStatus;
    onPress?: () => void;
  }[] = [
    {
      emoji: '🏢',
      title: '직장 인증',
      description: '회사 이메일 또는 재직 서류',
      status: workStatus,
      onPress: onOpenWork,
    },
    {
      emoji: '🎓',
      title: '학교 인증',
      description: '학교 이메일 또는 학생증',
      status: schoolStatus,
      onPress: onOpenSchool,
    },
    {
      emoji: '📱',
      title: '휴대폰 인증',
      description: '본인 명의 휴대폰으로 인증',
      status: phoneVerified ? 'verified' : 'none',
    },
  ];

  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.verifyHero}>
        <Text style={styles.verifyEmoji}>🛡️</Text>
        <Text style={styles.verifyTitle}>신뢰를 더하는 프로필 인증</Text>
        <Text style={styles.verifyBody}>
          인증 정보는 다른 사용자에게 상세하게 공개되지 않으며,
          인증 배지만 프로필에 표시돼요.
        </Text>
        <View style={styles.reward}>
          <Text style={styles.rewardText}>인증 완료 시 드링크 10잔 증정</Text>
        </View>
      </View>
      <Text style={styles.sectionTitle}>인증할 항목</Text>
      {items.map(item => (
        <Pressable
          key={item.title}
          style={styles.verifyRow}
          onPress={item.onPress}
          disabled={!item.onPress}
        >
          <View style={styles.verifyRowIcon}>
            <Text style={styles.verifyRowEmoji}>{item.emoji}</Text>
          </View>
          <View style={styles.verifyRowCopy}>
            <Text style={styles.verifyRowTitle}>{item.title}</Text>
            <Text style={styles.verifyRowBody}>{item.description}</Text>
          </View>
          <Text
            style={[
              styles.verifyStatus,
              item.status === 'verified' && styles.verified,
            ]}
          >
            {statusLabel(item.status)}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
