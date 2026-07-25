import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { colors, shadow } from '../theme';

export function Logo({ compact = false }: { compact?: boolean }) {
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

const styles = StyleSheet.create({
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoMark: {
    width: 48, height: 48, borderRadius: 18, backgroundColor: colors.coral,
    alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-4deg' }],
  },
  logoMarkCompact: { width: 34, height: 34, borderRadius: 12 },
  logoFace: { color: colors.white, fontSize: 28, fontWeight: '900', marginTop: -5 },
  logoFaceCompact: { fontSize: 20 },
  logoLeaf: {
    position: 'absolute', width: 12, height: 7, backgroundColor: colors.mintDark,
    borderTopLeftRadius: 12, borderBottomRightRadius: 12, top: -3, right: 4,
  },
  logoText: { color: colors.ink, fontSize: 34, fontWeight: '900', letterSpacing: -2 },
  logoTextCompact: { fontSize: 25 },
  button: {
    minHeight: 56, borderRadius: 18, backgroundColor: colors.coral,
    justifyContent: 'center', alignItems: 'center', paddingHorizontal: 22,
    ...shadow,
  },
  buttonSecondary: {
    backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.line,
    shadowOpacity: 0,
  },
  buttonDisabled: { backgroundColor: '#D8E1DE', shadowOpacity: 0 },
  buttonPressed: { transform: [{ scale: 0.985 }], opacity: 0.92 },
  buttonText: { color: colors.white, fontWeight: '800', fontSize: 17 },
  buttonSecondaryText: { color: colors.ink },
  fieldLabel: { color: colors.ink, fontSize: 13, fontWeight: '700', marginBottom: 8 },
  input: {
    minHeight: 56, borderWidth: 1.5, borderColor: colors.line, borderRadius: 17,
    paddingHorizontal: 18, color: colors.ink, fontSize: 16, backgroundColor: colors.surface,
  },
  chip: {
    minHeight: 48, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1.5,
    borderColor: colors.line, backgroundColor: colors.surface,
    alignItems: 'center', justifyContent: 'center',
  },
  chipSelected: { backgroundColor: colors.mintPale, borderColor: colors.mintDark },
  chipText: { color: colors.muted, fontSize: 15, fontWeight: '700' },
  chipTextSelected: { color: colors.mintDark },
  progressTrack: {
    height: 6, borderRadius: 3, backgroundColor: colors.line, overflow: 'hidden',
  },
  progressFill: { height: 6, borderRadius: 3, backgroundColor: colors.coral },
});

