import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { HeartIcon } from '../../assets/icons';
import { colors } from '../../assets/styles/theme';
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
  error,
  ...props
}: TextInputProps & { label?: string; style?: ViewStyle; error?: string }) {
  return (
    <View style={style}>
      {label ? <Text style={styles.fieldLabel}>{label}</Text> : null}
      <TextInput
        placeholderTextColor="#A4B0AD"
        style={[styles.input, error && styles.inputError]}
        {...props}
      />
      {error ? <Text style={styles.fieldError}>{error}</Text> : null}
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

export function AnimatedHeartButton({
  liked,
  onToggle,
  size = 24,
  color = colors.ink,
  accessibilityLabel,
}: {
  liked: boolean;
  onToggle: () => void;
  size?: number;
  color?: string;
  accessibilityLabel?: string;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    onToggle();
    scale.setValue(1);
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1.4,
        speed: 40,
        bounciness: 14,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        speed: 22,
        bounciness: 8,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Pressable
      onPress={handlePress}
      accessibilityLabel={accessibilityLabel ?? (liked ? '좋아요 취소' : '좋아요')}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <HeartIcon size={size} color={liked ? colors.coral : color} filled={liked} />
      </Animated.View>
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
