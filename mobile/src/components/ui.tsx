import React from 'react';
import {
  Pressable,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { styles } from '../../assets/styles/components/ui.styles';

export function Logo({
  compact = false,
  wordmarkOnly = false,
}: {
  compact?: boolean;
  wordmarkOnly?: boolean;
}) {
  if (wordmarkOnly) {
    return (
      <Text style={[styles.logoText, compact && styles.logoTextCompact]}>
        pairy
      </Text>
    );
  }

  return (
    <View style={styles.logoRow}>
      <View style={[styles.logoMark, compact && styles.logoMarkCompact]}>
        <Text style={[styles.logoFace, compact && styles.logoFaceCompact]}>◡</Text>
        <View style={styles.logoLeaf} />
      </View>
      <Text style={[styles.logoText, compact && styles.logoTextCompact]}>pairy</Text>
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
  secondary,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.buttonSecondary,
        disabled && styles.buttonDisabled,
        pressed && !disabled && styles.buttonPressed,
      ]}
    >
      <Text style={[styles.buttonText, secondary && styles.buttonSecondaryText]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function Field({
  label,
  style,
  ...props
}: TextInputProps & { label?: string; style?: ViewStyle }) {
  return (
    <View style={style}>
      {label ? <Text style={styles.fieldLabel}>{label}</Text> : null}
      <TextInput
        placeholderTextColor="#A4B0AD"
        style={styles.input}
        {...props}
      />
    </View>
  );
}

export function ChoiceChip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
        {selected ? '✓  ' : ''}{label}
      </Text>
    </Pressable>
  );
}

export function Progress({ step, total = 4 }: { step: number; total?: number }) {
  return (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width: `${(step / total) * 100}%` }]} />
    </View>
  );
}
