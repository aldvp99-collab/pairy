import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../assets/styles/theme';
import { BackHeader } from '../components/ScreenHeader';
import { DRINK_COSTS } from '../constants/drinks';
import { useDrinks } from '../context/DrinkContext';

export function DrinkDepositScreen({ onBack }: { onBack: () => void }) {
  const { balance, lockedDeposit, transactions, settleDeposit } = useDrinks();
  const hasDeposit = lockedDeposit >= DRINK_COSTS.mannerDeposit;

  return (
    <View style={styles.container}>
      <BackHeader title="매너 보증금" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.summary}>
          <Text style={styles.emoji}>🔐</Text>
          <Text style={styles.label}>잠긴 매너 보증금</Text>
          <Text style={styles.amount}>{lockedDeposit.toLocaleString()}개</Text>
          <Text style={styles.balance}>사용 가능 {balance.toLocaleString()}개</Text>
        </View>

        <View style={styles.guide}>
          <Text style={styles.title}>보증금은 이렇게 처리돼요</Text>
          <Text style={styles.body}>
            대화창 개설 비용 25개 중 5개가 매너 보증금으로 잠겨요.{'\n\n'}
            3성구를 달성하고 잠수·무성의 없이 대화가 끝나면 보증금은
            소멸해요.{'\n\n'}
            상대방의 잠수·무성의가 확인되면 상대방의 보증금 5개가 피해
            사용자에게 위로금으로 지급되고 대화창 개설 비용도 환불돼요.
          </Text>
        </View>

        {hasDeposit && (
          <View style={styles.testCard}>
            <Text style={styles.title}>테스트용 처리</Text>
            <Text style={styles.body}>
              백엔드 심사 연동 전까지 아래 버튼으로 보증금 결과를 확인할 수 있어요.
            </Text>
            <Pressable
              style={styles.primaryButton}
              onPress={() => settleDeposit('completed')}
            >
              <Text style={styles.primaryText}>정상 대화 완료 처리</Text>
            </Pressable>
            <Pressable
              style={styles.secondaryButton}
              onPress={() => settleDeposit('compensated')}
            >
              <Text style={styles.secondaryText}>피해 위로금 지급 테스트</Text>
            </Pressable>
          </View>
        )}

        <Text style={styles.sectionTitle}>최근 드링크 내역</Text>
        {transactions.length === 0 ? (
          <Text style={styles.empty}>아직 드링크 이용 내역이 없어요.</Text>
        ) : (
          transactions.map(item => (
            <View key={item.id} style={styles.transaction}>
              <View>
                <Text style={styles.transactionTitle}>{item.title}</Text>
                <Text style={styles.transactionTime}>{item.createdAt}</Text>
              </View>
              <Text
                style={[
                  styles.transactionAmount,
                  item.amount > 0 && styles.positive,
                ]}
              >
                {item.amount > 0 ? '+' : ''}
                {item.amount.toLocaleString()}개
              </Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 20, paddingBottom: 48, gap: 16 },
  summary: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 24,
    backgroundColor: colors.ink,
  },
  emoji: { fontSize: 36 },
  label: { marginTop: 10, color: '#B8C6C3', fontSize: 13, fontWeight: '700' },
  amount: { marginTop: 4, color: colors.white, fontSize: 32, fontWeight: '900' },
  balance: { marginTop: 8, color: colors.mint, fontSize: 13, fontWeight: '800' },
  guide: { padding: 18, borderRadius: 20, backgroundColor: colors.surface },
  testCard: { padding: 18, borderRadius: 20, backgroundColor: colors.mintPale },
  title: { color: colors.ink, fontSize: 16, fontWeight: '900', marginBottom: 8 },
  body: { color: colors.muted, fontSize: 13, lineHeight: 20 },
  primaryButton: {
    marginTop: 16,
    padding: 13,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: colors.ink,
  },
  primaryText: { color: colors.white, fontWeight: '800' },
  secondaryButton: {
    marginTop: 8,
    padding: 13,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  secondaryText: { color: colors.ink, fontWeight: '800' },
  sectionTitle: { color: colors.ink, fontSize: 16, fontWeight: '900' },
  empty: { color: colors.muted, textAlign: 'center', paddingVertical: 24 },
  transaction: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.surface,
  },
  transactionTitle: { color: colors.ink, fontWeight: '800' },
  transactionTime: { color: colors.muted, fontSize: 12, marginTop: 4 },
  transactionAmount: { color: colors.coral, fontWeight: '900' },
  positive: { color: colors.mintDark },
});
