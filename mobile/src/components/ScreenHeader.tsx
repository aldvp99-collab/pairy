import React, { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { styles } from '../../assets/styles/components/ScreenHeader.styles';
import { colors } from '../../assets/styles/theme';
import { useSwipeBack } from '../context/SwipeBackContext';

interface ScreenHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  emoji?: string;
  icon?: ReactNode;
}

export function ScreenHeader({
  eyebrow,
  title,
  description,
  emoji,
  icon,
}: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.copy}>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
      <View style={styles.emojiWrap}>
        {icon ?? <Text style={styles.emoji}>{emoji}</Text>}
      </View>
    </View>
  );
}

export function BackHeader({
  title,
  onBack,
  backLabel,
  right,
  size = 'default',
}: {
  title: string;
  onBack: () => void;
  backLabel?: string;
  right?: ReactNode;
  size?: 'default' | 'large';
}) {
  useSwipeBack(onBack);
  const s = size === 'large' ? largeBackHeaderStyles : backHeaderStyles;
  return (
    <View style={s.header}>
      <Pressable
        onPress={onBack}
        style={s.backButton}
        accessibilityLabel={backLabel ?? `${title}에서 돌아가기`}
      >
        <Text style={s.backIcon}>‹</Text>
      </Pressable>
      <Text style={s.headerTitle}>{title}</Text>
      {right ?? <View style={s.headerSpacer} />}
    </View>
  );
}

const backHeaderStyles = StyleSheet.create({
  header: {
    minHeight: 60,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 13,
    backgroundColor: colors.mintPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: colors.ink,
    fontSize: 31,
    lineHeight: 32,
    marginTop: -3,
  },
  headerTitle: { color: colors.ink, fontSize: 16, fontWeight: '900' },
  headerSpacer: { width: 36 },
});

const largeBackHeaderStyles = StyleSheet.create({
  header: {
    minHeight: 60,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: colors.mintPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: colors.ink,
    fontSize: 32,
    lineHeight: 34,
    marginTop: -3,
  },
  headerTitle: { color: colors.ink, fontSize: 16, fontWeight: '900' },
  headerSpacer: { width: 38 },
});

export function SegmentTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <View style={styles.segment}>
      {options.map(option => {
        const active = option.value === value;
        return (
          <Text
            key={option.value}
            onPress={() => onChange(option.value)}
            style={[styles.segmentItem, active && styles.segmentItemActive]}
          >
            {option.label}
          </Text>
        );
      })}
    </View>
  );
}
