import React, { ReactNode, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ChoiceChip, Field, PrimaryButton, Progress } from '../components/ui';
import { colors } from '../theme';

const hobbyGroups = [
  ['애니메이션', '게임', '야구', '축구'],
  ['볼링', '배드민턴', '러닝', '등산'],
  ['음주가무', '맛집탐방', '애견', '바이크'],
];
const jobs = [
  '학생', '사무직', '프리랜서', '자영업',
  '회사원', '연구직', 'IT', '금융직',
];
const personalityStyles = [
  '섹시한', '터프한', '귀여운', '지적인',
  '패션에 민감한', '유머있는', '듬직한', '다정한',
];

interface SignupScreenProps {
  step: number;
  onBack: () => void;
  onNext: () => void;
}

interface StepContent {
  kicker: string;
  title: string;
  subtitle: string;
  body: ReactNode;
}

export function SignupScreen({ step, onBack, onNext }: SignupScreenProps) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (value: string, max = 99) => {
    setSelected(current => {
      if (current.includes(value)) {
        return current.filter(item => item !== value);
      }
      return current.length < max ? [...current, value] : current;
    });
  };

  const chips = (items: string[], max = 1) => (
    <View style={styles.grid}>
      {items.map(item => (
        <ChoiceChip
          key={item}
          label={item}
          selected={selected.includes(item)}
          onPress={() => toggle(item, max)}
        />
      ))}
    </View>
  );

  const steps: StepContent[] = [
    {
      kicker: '기본 정보',
      title: '서로를 알아가기 위한\n첫 단추예요',
      subtitle: '기본 정보는 언제든 프로필에서 수정할 수 있어요.',
      body: (
        <View style={styles.form}>
          <Field label="닉네임" placeholder="멋진 닉네임을 입력해주세요" />
          <Text style={styles.fieldTitle}>성별</Text>
          {chips(['여성', '남성'])}
          <Text style={styles.fieldTitle}>출생 연도</Text>
          {chips(['1999', '2000', '2001', '2002'])}
        </View>
      ),
    },
    {
      kicker: '나의 일상',
      title: '어떤 하루를\n보내고 있나요?',
      subtitle: '편안한 대화를 시작할 수 있도록 알려주세요.',
      body: (
        <View style={styles.form}>
          <Field
            label="주로 활동하는 지역"
            placeholder="지역을 검색해주세요"
          />
          <Text style={styles.fieldTitle}>직업</Text>
          {chips(jobs)}
          <Field
            label="키 (선택)"
            placeholder="예: 168 cm"
            keyboardType="number-pad"
          />
        </View>
      ),
    },
    {
      kicker: '조금 더 가까이',
      title: '당신을 표현하는\n몇 가지를 알려주세요',
      subtitle: '부담스러운 질문은 건너뛰어도 괜찮아요.',
      body: (
        <View style={styles.form}>
          <Text style={styles.fieldTitle}>음주</Text>
          {chips(['안 해요', '가끔', '종종', '자주'])}
          <Text style={styles.fieldTitle}>MBTI</Text>
          {chips(['ENFP', 'ISFJ', 'INTJ', 'ESFP'])}
          <Field
            label="학교 또는 최종 학력 (선택)"
            placeholder="직접 입력해주세요"
          />
        </View>
      ),
    },
    {
      kicker: '취향 발견',
      title: '좋아하는 것에서\n인연이 시작돼요',
      subtitle: '취미와 선호 스타일을 각각 최대 4개 골라주세요.',
      body: (
        <View style={styles.form}>
          <Text style={styles.fieldTitle}>나의 취미</Text>
          {hobbyGroups.map((group, index) => (
            <React.Fragment key={index}>{chips(group, 4)}</React.Fragment>
          ))}
          <Text style={styles.fieldTitle}>선호하는 분위기</Text>
          {chips(personalityStyles, 8)}
        </View>
      ),
    },
  ];

  const content = steps[step - 1];
  if (!content) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.back}>
          <Text style={styles.backText}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>프로필 만들기</Text>
        <Text style={styles.stepText}>{step}/4</Text>
      </View>

      <View style={styles.progress}>
        <Progress step={step} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.eyebrow}>{content.kicker}</Text>
        <Text style={styles.title}>{content.title}</Text>
        <Text style={styles.subtitle}>{content.subtitle}</Text>
        <View style={styles.body}>{content.body}</View>
      </ScrollView>

      <View style={styles.sticky}>
        <PrimaryButton
          label={step === 4 ? 'Pairy 시작하기' : '다음'}
          onPress={onNext}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  back: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 32,
    color: colors.ink,
    lineHeight: 34,
    marginTop: -3,
  },
  headerTitle: { color: colors.ink, fontWeight: '800', fontSize: 16 },
  stepText: {
    width: 38,
    textAlign: 'right',
    color: colors.muted,
    fontWeight: '700',
  },
  progress: { paddingHorizontal: 24 },
  scroll: { padding: 24, paddingBottom: 140 },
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
  body: { marginTop: 34 },
  form: { gap: 16 },
  fieldTitle: { color: colors.ink, fontSize: 14, fontWeight: '800', marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  sticky: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 18,
    paddingBottom: 22,
    backgroundColor: 'rgba(247,251,248,0.96)',
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
});

