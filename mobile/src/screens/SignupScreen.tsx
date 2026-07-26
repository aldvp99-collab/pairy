import React, { ReactNode, useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { ChoiceChip, Field, PrimaryButton, Progress } from '../components/ui';
import { HOBBY_LABELS } from '../constants/hobbies';
import { KOREAN_REGIONS } from '../constants/koreanRegions';
import { KOREAN_SCHOOLS } from '../constants/koreanSchools';
import { styles } from '../../assets/styles/screens/SignupScreen.styles';

const jobs = [
  '학생', '사무직', '프리랜서', '자영업', '회사원', '연구직', 'IT', '금융직',
];
const personalityStyles = [
  '섹시한', '터프한', '귀여운', '지적인', '패션에 민감한', '유머있는',
  '듬직한', '다정한',
];
const mbtiTypes = [
  'ISTJ', 'ISFJ', 'INFJ', 'INTJ', 'ISTP', 'ISFP', 'INFP', 'INTP',
  'ESTP', 'ESFP', 'ENFP', 'ENTP', 'ESTJ', 'ESFJ', 'ENFJ', 'ENTJ',
];
const years = Array.from({ length: 50 }, (_, index) => String(2007 - index));
const months = Array.from({ length: 12 }, (_, index) =>
  String(index + 1).padStart(2, '0'),
);

export interface SignupData {
  nickname: string;
  gender: string;
  birthYear: string;
  birthMonth: string;
  birthDay: string;
  region: string;
  job: string;
  height: string;
  drinking: string;
  mbti: string;
  education: string;
  hobbies: string[];
  moods: string[];
}

interface SignupScreenProps {
  step: number;
  onBack: () => void;
  onNext: (data: SignupData) => void;
}

interface StepContent {
  kicker: string;
  title: string;
  subtitle: string;
  body: ReactNode;
}

export function SignupScreen({ step, onBack, onNext }: SignupScreenProps) {
  const [nickname, setNickname] = useState('');
  const [gender, setGender] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [birthMonth, setBirthMonth] = useState('');
  const [birthDay, setBirthDay] = useState('');
  const [birthMenu, setBirthMenu] = useState<'year' | 'month' | 'day' | null>(null);
  const [regionQuery, setRegionQuery] = useState('');
  const [region, setRegion] = useState('');
  const [job, setJob] = useState('');
  const [height, setHeight] = useState('');
  const [drinking, setDrinking] = useState('');
  const [mbti, setMbti] = useState('');
  const [education, setEducation] = useState('');
  const [hobbies, setHobbies] = useState<string[]>([]);
  const [moods, setMoods] = useState<string[]>([]);

  const nicknameTrimmed = nickname.trim();
  const nicknameHasBrokenJamo = /[ㄱ-ㅎㅏ-ㅣ]/.test(nicknameTrimmed);
  const nicknameError = nicknameHasBrokenJamo
    ? '올바른 닉네임을 입력해주세요.'
    : undefined;

  const maxDay = birthYear && birthMonth
    ? new Date(Number(birthYear), Number(birthMonth), 0).getDate()
    : 31;
  const days = Array.from({ length: maxDay }, (_, index) =>
    String(index + 1).padStart(2, '0'),
  );
  const regionResults = useMemo(() => {
    const rawQuery = regionQuery.trim().replace(/\s/g, '');
    const queryAliases: Record<string, string> = {
      서울시: '서울',
      부산시: '부산',
      대구시: '대구',
      인천시: '인천',
      광주시: '광주',
      대전시: '대전',
      울산시: '울산',
      경기도: '경기',
      강원도: '강원',
      충청도: '충청',
      충청북도: '충북',
      충청남도: '충남',
      전라도: '전라',
      전라북도: '전북',
      전라남도: '전남',
      경상도: '경상',
      경상북도: '경북',
      경상남도: '경남',
      제주도: '제주',
    };
    const query = queryAliases[rawQuery] ?? rawQuery;
    if (!query || region === regionQuery) return [];
    return KOREAN_REGIONS.filter(item => {
      const compact = item.replace(/\s/g, '');
      const broadProvinceMatch =
        rawQuery === '전라도' &&
        (compact.startsWith('전라') || compact.startsWith('전북'));
      const shorthand = compact
        .replace('특별자치도', '')
        .replace('특별자치시', '')
        .replace('특별시', '')
        .replace('광역시', '')
        .replace('경기도', '경기')
        .replace('충청북도', '충북')
        .replace('충청남도', '충남')
        .replace('전북특별자치도', '전북')
        .replace('전라남도', '전남')
        .replace('경상북도', '경북')
        .replace('경상남도', '경남');
      return broadProvinceMatch || compact.includes(query) || shorthand.includes(query);
    }).slice(0, 12);
  }, [region, regionQuery]);

  const schoolResults = useMemo(() => {
    const query = education.trim().replace(/\s/g, '');
    if (!query) return [];
    const matches = KOREAN_SCHOOLS.filter(item =>
      item.replace(/\s/g, '').includes(query),
    ).sort((a, b) => a.length - b.length);
    if (matches.length === 1 && matches[0]?.replace(/\s/g, '') === query) {
      return [];
    }
    return matches.slice(0, 8);
  }, [education]);

  const selectOne = (
    items: string[],
    value: string,
    onChange: (next: string) => void,
  ) => (
    <View style={styles.grid}>
      {items.map(item => (
        <ChoiceChip
          key={item}
          label={item}
          selected={value === item}
          onPress={() => onChange(item)}
        />
      ))}
    </View>
  );

  const selectMany = (
    items: string[],
    values: string[],
    onChange: (next: string[]) => void,
    max = 4,
  ) => (
    <View style={styles.grid}>
      {items.map(item => (
        <ChoiceChip
          key={item}
          label={item}
          selected={values.includes(item)}
          onPress={() =>
            onChange(
              values.includes(item)
                ? values.filter(value => value !== item)
                : values.length < max
                  ? [...values, item]
                  : values,
            )
          }
        />
      ))}
    </View>
  );

  const steps: StepContent[] = [
    {
      kicker: '기본 정보',
      title: '서로를 알아가기 위한\n첫 단추예요',
      subtitle: '닉네임, 성별과 생년월일을 모두 알려주세요.',
      body: (
        <View style={styles.form}>
          <Field
            label="닉네임"
            placeholder="멋진 닉네임을 입력해주세요"
            value={nickname}
            onChangeText={setNickname}
            maxLength={12}
            error={nicknameError}
          />
          <Text style={styles.fieldTitle}>성별</Text>
          {selectOne(['여성', '남성'], gender, setGender)}
          <Text style={styles.fieldTitle}>생년월일</Text>
          <View style={styles.birthRow}>
            <BirthDropdown
              label="년도"
              value={birthYear}
              options={years}
              open={birthMenu === 'year'}
              onToggle={() => setBirthMenu(birthMenu === 'year' ? null : 'year')}
              onSelect={value => {
                setBirthYear(value);
                setBirthDay('');
                setBirthMenu(null);
              }}
            />
            <BirthDropdown
              label="월"
              value={birthMonth}
              options={months}
              open={birthMenu === 'month'}
              onToggle={() => setBirthMenu(birthMenu === 'month' ? null : 'month')}
              onSelect={value => {
                setBirthMonth(value);
                setBirthDay('');
                setBirthMenu(null);
              }}
            />
            <BirthDropdown
              label="일"
              value={birthDay}
              options={days}
              open={birthMenu === 'day'}
              onToggle={() => setBirthMenu(birthMenu === 'day' ? null : 'day')}
              onSelect={value => {
                setBirthDay(value);
                setBirthMenu(null);
              }}
            />
          </View>
        </View>
      ),
    },
    {
      kicker: '나의 일상',
      title: '어떤 하루를\n보내고 있나요?',
      subtitle: '활동 지역과 직업은 편안한 대화의 시작이 돼요.',
      body: (
        <View style={styles.form}>
          <View>
            <Field
              label="주로 활동하는 지역"
              placeholder="예: 서울, 전주, 경상남도"
              value={regionQuery}
              onChangeText={value => {
                setRegionQuery(value);
                setRegion('');
              }}
            />
            {regionResults.length > 0 && (
              <View style={styles.regionResults}>
                {regionResults.map(item => (
                  <Pressable
                    key={item}
                    style={styles.regionResult}
                    onPress={() => {
                      setRegion(item);
                      setRegionQuery(item);
                    }}
                  >
                    <Text style={styles.regionPin}>⌖</Text>
                    <Text style={styles.regionResultText}>{item}</Text>
                  </Pressable>
                ))}
              </View>
            )}
            {region ? <Text style={styles.selectedHint}>✓ {region} 선택됨</Text> : null}
          </View>
          <Text style={styles.fieldTitle}>직업</Text>
          {selectOne(jobs, job, setJob)}
          <Field
            label="키 (선택)"
            placeholder="예: 168 cm"
            value={height}
            onChangeText={setHeight}
            keyboardType="number-pad"
          />
        </View>
      ),
    },
    {
      kicker: '조금 더 가까이',
      title: '당신을 표현하는\n몇 가지를 알려주세요',
      subtitle: '음주 성향과 MBTI를 선택해주세요.',
      body: (
        <View style={styles.form}>
          <Text style={styles.fieldTitle}>음주</Text>
          {selectOne(['안 해요', '가끔', '종종', '자주'], drinking, setDrinking)}
          <Text style={styles.fieldTitle}>MBTI</Text>
          {selectOne(mbtiTypes, mbti, setMbti)}
          <View>
            <Field
              label="학교 또는 최종 학력 (선택)"
              placeholder="학교명을 입력해주세요 (예: 서울대학교)"
              value={education}
              onChangeText={setEducation}
            />
            {schoolResults.length > 0 && (
              <View style={styles.regionResults}>
                {schoolResults.map(item => (
                  <Pressable
                    key={item}
                    style={styles.regionResult}
                    onPress={() => setEducation(item)}
                  >
                    <Text style={styles.regionPin}>🎓</Text>
                    <Text style={styles.regionResultText}>{item}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </View>
        </View>
      ),
    },
    {
      kicker: '취향 발견',
      title: '좋아하는 것에서\n인연이 시작돼요',
      subtitle: '취미와 선호 스타일을 각각 1~4개 골라주세요.',
      body: (
        <View style={styles.form}>
          <Text style={styles.fieldTitle}>나의 취미</Text>
          {selectMany(HOBBY_LABELS, hobbies, setHobbies)}
          <Text style={styles.fieldTitle}>선호하는 분위기</Text>
          {selectMany(personalityStyles, moods, setMoods)}
        </View>
      ),
    },
  ];

  const stepValid = [
    nicknameTrimmed.length >= 2 &&
      !nicknameHasBrokenJamo &&
      !!gender &&
      !!birthYear &&
      !!birthMonth &&
      !!birthDay,
    !!region && !!job,
    !!drinking && !!mbti,
    hobbies.length > 0 && moods.length > 0,
  ][step - 1] ?? false;
  const content = steps[step - 1];
  if (!content) return null;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.back}>
          <Text style={styles.backText}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>프로필 만들기</Text>
        <Text style={styles.stepText}>{step}/4</Text>
      </View>
      <View style={styles.progress}><Progress step={step} /></View>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.eyebrow}>{content.kicker}</Text>
        <Text style={styles.title}>{content.title}</Text>
        <Text style={styles.subtitle}>{content.subtitle}</Text>
        <View style={styles.body}>{content.body}</View>
      </ScrollView>
      <View style={styles.sticky}>
        <PrimaryButton
          label={step === 4 ? 'Pairy 시작하기' : '다음'}
          onPress={() =>
            onNext({
              nickname,
              gender,
              birthYear,
              birthMonth,
              birthDay,
              region,
              job,
              height,
              drinking,
              mbti,
              education,
              hobbies,
              moods,
            })
          }
          disabled={!stepValid}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

function BirthDropdown({
  label,
  value,
  options,
  open,
  onToggle,
  onSelect,
}: {
  label: string;
  value: string;
  options: string[];
  open: boolean;
  onToggle: () => void;
  onSelect: (value: string) => void;
}) {
  return (
    <View style={styles.birthColumn}>
      <Pressable style={styles.birthSelect} onPress={onToggle}>
        <Text style={value ? styles.birthValue : styles.birthPlaceholder}>
          {value || label}
        </Text>
        <Text style={styles.birthChevron}>{open ? '⌃' : '⌄'}</Text>
      </Pressable>
      {open && (
        <ScrollView style={styles.birthOptions} nestedScrollEnabled>
          {options.map(option => (
            <Pressable
              key={option}
              style={styles.birthOption}
              onPress={() => onSelect(option)}
            >
              <Text style={styles.birthOptionText}>{option}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
