import React, { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { styles } from '../../assets/styles/components/ScreenHeader.styles';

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
