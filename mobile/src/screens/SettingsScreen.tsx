import React, { useState } from 'react';
import { Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { styles } from '../../assets/styles/screens/SettingsScreen.styles';
import { colors } from '../../assets/styles/theme';
import { AppModal } from '../components/AppModal';
import { BackHeader } from '../components/ScreenHeader';
import { WithdrawalScreen } from './WithdrawalScreen';
import {
  BlockedUsersScreen,
  ChangePasswordScreen,
  LegalDocumentScreen,
  NoticesScreen,
  PrivacyManagementScreen,
  SupportScreen,
} from './SettingsDetailScreens';

type SettingsPage =
  | 'main'
  | 'blocked'
  | 'privacy'
  | 'password'
  | 'support'
  | 'notices'
  | 'terms'
  | 'privacyPolicy';

interface ToggleSettings {
  push: boolean;
  likes: boolean;
  messages: boolean;
  marketing: boolean;
  profileVisible: boolean;
  distanceVisible: boolean;
  location: boolean;
}

export function SettingsScreen({
  onBack,
  onLogoutComplete,
  onWithdrawComplete,
}: {
  onBack: () => void;
  onLogoutComplete: () => void;
  onWithdrawComplete: () => void;
}) {
  const [withdrawalOpen, setWithdrawalOpen] = useState(false);
  const [page, setPage] = useState<SettingsPage>('main');
  const [settings, setSettings] = useState<ToggleSettings>({
    push: true,
    likes: true,
    messages: true,
    marketing: false,
    profileVisible: true,
    distanceVisible: true,
    location: true,
  });

  const toggle = (key: keyof ToggleSettings) => {
    setSettings(current => ({ ...current, [key]: !current[key] }));
  };

  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const requestLogout = () => setLogoutConfirmOpen(true);

  if (withdrawalOpen) {
    return (
      <WithdrawalScreen
        onBack={() => setWithdrawalOpen(false)}
        onComplete={onWithdrawComplete}
      />
    );
  }

  if (page === 'blocked') {
    return <BlockedUsersScreen onBack={() => setPage('main')} />;
  }
  if (page === 'privacy') {
    return <PrivacyManagementScreen onBack={() => setPage('main')} />;
  }
  if (page === 'password') {
    return <ChangePasswordScreen onBack={() => setPage('main')} />;
  }
  if (page === 'support') {
    return <SupportScreen onBack={() => setPage('main')} />;
  }
  if (page === 'notices') {
    return <NoticesScreen onBack={() => setPage('main')} />;
  }
  if (page === 'terms') {
    return (
      <LegalDocumentScreen
        type="terms"
        onBack={() => setPage('main')}
      />
    );
  }
  if (page === 'privacyPolicy') {
    return (
      <LegalDocumentScreen
        type="privacy"
        onBack={() => setPage('main')}
      />
    );
  }

  return (
    <View style={styles.container}>
      <BackHeader
        title="설정"
        onBack={onBack}
        backLabel="아지트로 돌아가기"
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.accountCard}>
          <View style={styles.accountIcon}>
            <Text style={styles.accountEmoji}>🐰</Text>
          </View>
          <View style={styles.accountCopy}>
            <Text style={styles.accountName}>하루</Text>
            <Text style={styles.accountEmail}>haru@pairy.app</Text>
          </View>
          <Text style={styles.accountBadge}>본인 인증</Text>
        </View>

        <SettingSection title="알림">
          <ToggleRow
            title="푸시 알림"
            description="Pairy의 모든 알림을 받아요"
            value={settings.push}
            onToggle={() => toggle('push')}
          />
          <ToggleRow
            title="호감 알림"
            description="새로운 호감을 받으면 알려드려요"
            value={settings.likes}
            onToggle={() => toggle('likes')}
            disabled={!settings.push}
          />
          <ToggleRow
            title="대화 알림"
            description="새 메시지와 단톡방 소식을 받아요"
            value={settings.messages}
            onToggle={() => toggle('messages')}
            disabled={!settings.push}
          />
          <ToggleRow
            title="이벤트 및 혜택"
            description="드링크 이벤트와 새로운 소식을 받아요"
            value={settings.marketing}
            onToggle={() => toggle('marketing')}
            last
          />
        </SettingSection>

        <SettingSection title="공개 범위">
          <ToggleRow
            title="프로필 노출"
            description="새로운 인연에게 내 프로필을 보여줘요"
            value={settings.profileVisible}
            onToggle={() => toggle('profileVisible')}
          />
          <ToggleRow
            title="거리 표시"
            description="프로필에 대략적인 거리를 표시해요"
            value={settings.distanceVisible}
            onToggle={() => toggle('distanceVisible')}
          />
          <ToggleRow
            title="위치 정보 사용"
            description="가까운 취미 메이트를 찾는 데 사용해요"
            value={settings.location}
            onToggle={() => toggle('location')}
            last
          />
        </SettingSection>

        <SettingSection title="안전 및 개인정보">
          <MenuSettingRow
            icon="🛡️"
            title="차단한 사용자"
            description="차단 목록을 확인하고 관리해요"
            onPress={() => setPage('blocked')}
          />
          <MenuSettingRow
            icon="🔒"
            title="개인정보 관리"
            description="내 정보 열람과 다운로드를 요청해요"
            onPress={() => setPage('privacy')}
          />
          <MenuSettingRow
            icon="🔑"
            title="비밀번호 변경"
            description="계정 비밀번호를 새로 설정해요"
            onPress={() => setPage('password')}
            last
          />
        </SettingSection>

        <SettingSection title="지원 및 정보">
          <MenuSettingRow
            icon="💬"
            title="고객센터"
            onPress={() => setPage('support')}
          />
          <MenuSettingRow
            icon="📢"
            title="공지사항"
            onPress={() => setPage('notices')}
          />
          <MenuSettingRow
            icon="📄"
            title="서비스 이용약관"
            onPress={() => setPage('terms')}
          />
          <MenuSettingRow
            icon="🧾"
            title="개인정보 처리방침"
            onPress={() => setPage('privacyPolicy')}
          />
          <MenuSettingRow
            icon="📱"
            title="앱 버전"
            value="0.1.0"
            last
          />
        </SettingSection>

        <Pressable style={styles.logoutButton} onPress={requestLogout}>
          <Text style={styles.logoutText}>로그아웃</Text>
        </Pressable>
        <Pressable
          style={styles.withdrawButton}
          onPress={() => setWithdrawalOpen(true)}
          accessibilityRole="button"
          accessibilityLabel="계정 탈퇴 페이지 열기"
        >
          <Text style={styles.withdrawText}>계정 탈퇴</Text>
        </Pressable>
        <Text style={styles.footer}>Pairy · 취향으로 이어지는 우리</Text>
      </ScrollView>

      <AppModal
        visible={logoutConfirmOpen}
        emoji="👋"
        title="로그아웃하시겠습니까?"
        subtitle="언제든 다시 로그인해 Pairy를 이용할 수 있어요."
        actions={[
          {
            label: '확인',
            onPress: () => {
              setLogoutConfirmOpen(false);
              onLogoutComplete();
            },
          },
          {
            label: '취소',
            onPress: () => setLogoutConfirmOpen(false),
            secondary: true,
          },
        ]}
        onRequestClose={() => setLogoutConfirmOpen(false)}
      />
    </View>
  );
}

function SettingSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.sectionWrap}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.section}>{children}</View>
    </View>
  );
}

function ToggleRow({
  title,
  description,
  value,
  onToggle,
  disabled,
  last,
}: {
  title: string;
  description: string;
  value: boolean;
  onToggle: () => void;
  disabled?: boolean;
  last?: boolean;
}) {
  return (
    <View
      style={[
        styles.settingRow,
        !last && styles.settingDivider,
        disabled && styles.settingDisabled,
      ]}
    >
      <View style={styles.settingCopy}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingDescription}>{description}</Text>
      </View>
      <Switch
        value={disabled ? false : value}
        onValueChange={onToggle}
        disabled={disabled}
        trackColor={{ false: colors.line, true: colors.mint }}
        thumbColor={value && !disabled ? colors.mintDark : colors.white}
        ios_backgroundColor={colors.line}
      />
    </View>
  );
}

function MenuSettingRow({
  icon,
  title,
  description,
  value,
  onPress,
  last,
}: {
  icon: string;
  title: string;
  description?: string;
  value?: string;
  onPress?: () => void;
  last?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title} 열기`}
      style={[styles.settingRow, !last && styles.settingDivider]}
    >
      <View style={styles.menuIcon}>
        <Text style={styles.menuEmoji}>{icon}</Text>
      </View>
      <View style={styles.settingCopy}>
        <Text style={styles.settingTitle}>{title}</Text>
        {description && (
          <Text style={styles.settingDescription}>{description}</Text>
        )}
      </View>
      {value ? (
        <Text style={styles.menuValue}>{value}</Text>
      ) : (
        <Text style={styles.chevron}>›</Text>
      )}
    </Pressable>
  );
}
