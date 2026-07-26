import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { MainNavigation, MainTab } from '../components/MainNavigation';
import { ScreenHeader, SegmentTabs } from '../components/ScreenHeader';
import { HideoutIcon } from '../../assets/icons';
import { styles } from '../../assets/styles/screens/HideoutScreen.styles';
import { SettingsScreen } from './SettingsScreen';
import { SelfieScoreScreen } from './SelfieScoreScreen';

type HideoutMode = 'home' | 'store' | 'verify' | 'settings' | 'selfie';

const drinkPacks = [
  { drinks: '30잔', price: '4,900원', bonus: '' },
  { drinks: '65잔', price: '9,900원', bonus: '+5' },
  { drinks: '110잔', price: '14,900원', bonus: '+10' },
];

export function HideoutScreen({
  onNavigate,
  onLogoutComplete,
  onWithdrawComplete,
}: {
  onNavigate: (tab: MainTab) => void;
  onLogoutComplete: () => void;
  onWithdrawComplete: () => void;
}) {
  const [mode, setMode] = useState<HideoutMode>('home');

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
        <HideoutHome onOpen={setMode} />
      )}
      {mode === 'store' && <Store />}
      {mode === 'verify' && <Verification />}
      <MainNavigation activeTab="hideout" onNavigate={onNavigate} />
    </View>
  );
}

function HideoutHome({
  onOpen,
}: {
  onOpen: (mode: HideoutMode) => void;
}) {
  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileEmoji}>🐰</Text>
          <View style={styles.editBadge}><Text style={styles.editText}>✎</Text></View>
        </View>
        <View style={styles.profileCopy}>
          <Text style={styles.profileName}>하루, 27</Text>
          <Text style={styles.profileMeta}>디자이너 · 서울 성동구</Text>
          <View style={styles.profileProgress}>
            <View style={styles.profileProgressFill} />
          </View>
          <Text style={styles.profilePercent}>프로필 80% 완성</Text>
        </View>
      </View>

      <View style={styles.wallet}>
        <View>
          <Text style={styles.walletLabel}>MY DRINK</Text>
          <Text style={styles.walletValue}>24 <Text style={styles.walletUnit}>잔</Text></Text>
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
          <Text style={styles.selfiePrice}>드링크 8잔</Text>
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
  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.storeHero}>
        <View>
          <Text style={styles.storeEyebrow}>PAIRY DRINK STORE</Text>
          <Text style={styles.storeTitle}>좋은 대화에 필요한{'\n'}작은 한 잔</Text>
          <Text style={styles.storeBody}>보유 드링크 24잔</Text>
        </View>
        <Text style={styles.storeEmoji}>🥤</Text>
      </View>
      <Text style={styles.sectionTitle}>드링크 충전</Text>
      {drinkPacks.map((pack, index) => (
        <Pressable key={pack.drinks} style={styles.pack}>
          <View style={[styles.packIcon, index === 1 && styles.packIconPopular]}>
            <Text style={styles.packEmoji}>⚡</Text>
          </View>
          <View style={styles.packCopy}>
            <View style={styles.packTitleRow}>
              <Text style={styles.packDrinks}>{pack.drinks}</Text>
              {pack.bonus && <Text style={styles.bonus}>보너스 {pack.bonus}</Text>}
            </View>
            <Text style={styles.packDetail}>대화와 호감 보내기에 사용할 수 있어요</Text>
          </View>
          <Text style={styles.packPrice}>{pack.price}</Text>
        </Pressable>
      ))}
      <Text style={styles.policy}>
        구매한 드링크는 Pairy 서비스 안에서만 사용할 수 있어요.
      </Text>
    </ScrollView>
  );
}

function Verification() {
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
      {[
        ['🏢', '직장 인증', '회사 이메일 또는 재직 서류'],
        ['🎓', '학교 인증', '학교 이메일 또는 학생증'],
        ['📱', '휴대폰 인증', '본인 명의 휴대폰으로 인증'],
      ].map(([emoji, title, description], index) => (
        <Pressable key={title} style={styles.verifyRow}>
          <View style={styles.verifyRowIcon}>
            <Text style={styles.verifyRowEmoji}>{emoji}</Text>
          </View>
          <View style={styles.verifyRowCopy}>
            <Text style={styles.verifyRowTitle}>{title}</Text>
            <Text style={styles.verifyRowBody}>{description}</Text>
          </View>
          <Text style={[styles.verifyStatus, index === 2 && styles.verified]}>
            {index === 2 ? '완료' : '인증하기'}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
