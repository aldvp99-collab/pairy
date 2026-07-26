import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { styles } from '../../assets/styles/screens/WithdrawalScreen.styles';
import { AppModal } from '../components/AppModal';
import { BackHeader } from '../components/ScreenHeader';

const reasons = [
  '원하는 인연을 만나기 어려워요',
  '앱을 자주 사용하지 않아요',
  '알림이나 기능이 불편해요',
  '개인정보가 걱정돼요',
  '새 계정으로 다시 시작하고 싶어요',
  '기타',
];

export function WithdrawalScreen({
  onBack,
  onComplete,
}: {
  onBack: () => void;
  onComplete: () => void;
}) {
  const [reason, setReason] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [withdrawStep, setWithdrawStep] = useState<'idle' | 'confirm' | 'done'>(
    'idle',
  );
  const canWithdraw = reason !== null && confirmed;

  const requestWithdrawal = () => setWithdrawStep('confirm');

  return (
    <View style={styles.container}>
      <BackHeader
        title="계정 탈퇴"
        onBack={onBack}
        backLabel="설정으로 돌아가기"
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.warningHero}>
          <View style={styles.warningIcon}>
            <Text style={styles.warningEmoji}>🥺</Text>
          </View>
          <Text style={styles.warningTitle}>정말 Pairy를 떠나시나요?</Text>
          <Text style={styles.warningText}>
            탈퇴 전에 아래 내용을 꼭 확인해주세요.{'\n'}
            소중한 인연과 기록은 복구할 수 없어요.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>탈퇴하면 사라지는 정보</Text>
        <View style={styles.infoCard}>
          <InfoRow
            emoji="👤"
            title="프로필과 인증 정보"
            description="사진, 소개, 취미와 인증 배지가 삭제돼요."
          />
          <InfoRow
            emoji="💬"
            title="대화와 호감 기록"
            description="개인 대화, 단톡방과 주고받은 호감이 사라져요."
          />
          <InfoRow
            emoji="🥤"
            title="보유 중인 드링크"
            description="남은 드링크는 환불되거나 복구되지 않아요."
            last
          />
        </View>

        <View style={styles.holdCard}>
          <Text style={styles.holdEmoji}>⏸️</Text>
          <View style={styles.holdCopy}>
            <Text style={styles.holdTitle}>잠시 쉬어가는 건 어떨까요?</Text>
            <Text style={styles.holdText}>
              프로필 노출과 알림은 설정에서 언제든 끌 수 있어요.
            </Text>
          </View>
          <Pressable onPress={onBack} style={styles.holdButton}>
            <Text style={styles.holdButtonText}>설정 보기</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>떠나는 이유를 알려주세요</Text>
        <Text style={styles.sectionDescription}>
          보내주신 의견은 더 좋은 Pairy를 만드는 데 활용할게요.
        </Text>
        <View style={styles.reasonCard}>
          {reasons.map((item, index) => {
            const selected = reason === item;
            return (
              <Pressable
                key={item}
                onPress={() => setReason(item)}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                style={[
                  styles.reasonRow,
                  index < reasons.length - 1 && styles.reasonDivider,
                ]}
              >
                <View
                  style={[
                    styles.radio,
                    selected && styles.radioSelected,
                  ]}
                >
                  {selected && <View style={styles.radioDot} />}
                </View>
                <Text
                  style={[
                    styles.reasonText,
                    selected && styles.reasonTextSelected,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          onPress={() => setConfirmed(current => !current)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: confirmed }}
          style={styles.confirmRow}
        >
          <View style={[styles.checkbox, confirmed && styles.checkboxChecked]}>
            {confirmed && <Text style={styles.checkText}>✓</Text>}
          </View>
          <Text style={styles.confirmText}>
            모든 정보가 삭제되며 복구할 수 없음을 확인했습니다.
          </Text>
        </Pressable>

        <Pressable
          disabled={!canWithdraw}
          onPress={requestWithdrawal}
          style={[
            styles.withdrawButton,
            !canWithdraw && styles.withdrawButtonDisabled,
          ]}
        >
          <Text style={styles.withdrawText}>계정 탈퇴하기</Text>
        </Pressable>
        <Pressable onPress={onBack} style={styles.stayButton}>
          <Text style={styles.stayText}>Pairy 계속 이용하기</Text>
        </Pressable>
      </ScrollView>

      <AppModal
        visible={withdrawStep === 'confirm'}
        emoji="🥺"
        title="정말 탈퇴하시겠어요?"
        subtitle="탈퇴하면 프로필과 모든 활동 기록이 삭제되며 복구할 수 없어요."
        actions={[
          { label: '탈퇴하기', onPress: () => setWithdrawStep('done') },
          {
            label: '계속 이용하기',
            onPress: () => setWithdrawStep('idle'),
            secondary: true,
          },
        ]}
        onRequestClose={() => setWithdrawStep('idle')}
      />
      <AppModal
        visible={withdrawStep === 'done'}
        emoji="👋"
        title="이용해주셔서 감사합니다"
        subtitle={'그동안 Pairy를 이용해주셔서 고마웠어요.\n언젠가 다시 만나요!'}
        actions={[{ label: '확인', onPress: onComplete }]}
      />
    </View>
  );
}

function InfoRow({
  emoji,
  title,
  description,
  last,
}: {
  emoji: string;
  title: string;
  description: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.infoRow, !last && styles.infoDivider]}>
      <View style={styles.infoIcon}>
        <Text style={styles.infoEmoji}>{emoji}</Text>
      </View>
      <View style={styles.infoCopy}>
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={styles.infoDescription}>{description}</Text>
      </View>
    </View>
  );
}
