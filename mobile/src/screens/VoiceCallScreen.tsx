import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { styles } from '../../assets/styles/screens/VoiceCallScreen.styles';
import { AppModal } from '../components/AppModal';
import {
  DRINK_COSTS,
  INSUFFICIENT_DRINK_NOTICE,
} from '../constants/drinks';
import { useDrinks } from '../context/DrinkContext';

const INITIAL_CALL_SECONDS = 10 * 60;
const EXTENSION_SECONDS = 5 * 60;
const MAX_CALL_SECONDS = 30 * 60;

export function VoiceCallScreen({
  name,
  emoji,
  onEnd,
}: {
  name: string;
  emoji: string;
  onEnd: (duration: number) => void;
}) {
  const { spend } = useDrinks();
  const [connected, setConnected] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [allowedSeconds, setAllowedSeconds] = useState(INITIAL_CALL_SECONDS);
  const [extensionOpen, setExtensionOpen] = useState(false);
  const [extensionCount, setExtensionCount] = useState(0);
  const promptedAtLimit = useRef<number | null>(null);
  const ripple1 = useRef(new Animated.Value(0)).current;
  const ripple2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = (value: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(value, {
            toValue: 1,
            duration: 1800,
            useNativeDriver: true,
          }),
        ]),
      );
    const anim1 = loop(ripple1, 0);
    const anim2 = loop(ripple2, 900);
    ripple1.setValue(0);
    ripple2.setValue(0);
    anim1.start();
    anim2.start();
    return () => {
      anim1.stop();
      anim2.stop();
    };
  }, [ripple1, ripple2]);

  useEffect(() => {
    const connectTimer = setTimeout(() => setConnected(true), 2600);
    return () => clearTimeout(connectTimer);
  }, []);

  useEffect(() => {
    if (!connected) return;
    const interval = setInterval(
      () =>
        setSeconds(current => {
          const next = current + 1;
          if (next >= allowedSeconds) {
            onEnd(allowedSeconds);
            return allowedSeconds;
          }
          return next;
        }),
      1000,
    );
    return () => clearInterval(interval);
  }, [allowedSeconds, connected, onEnd]);

  useEffect(() => {
    const remaining = allowedSeconds - seconds;
    if (
      connected &&
      remaining <= EXTENSION_SECONDS &&
      remaining > 0 &&
      allowedSeconds < MAX_CALL_SECONDS &&
      promptedAtLimit.current !== allowedSeconds
    ) {
      promptedAtLimit.current = allowedSeconds;
      setExtensionOpen(true);
    }
  }, [allowedSeconds, connected, seconds]);

  const formattedTime = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  const remainingSeconds = Math.max(0, allowedSeconds - seconds);
  const formattedRemaining = `${String(Math.floor(remainingSeconds / 60)).padStart(2, '0')}:${String(remainingSeconds % 60).padStart(2, '0')}`;
  const canExtend = allowedSeconds < MAX_CALL_SECONDS;

  const rippleStyle = (value: Animated.Value) => ({
    opacity: value.interpolate({
      inputRange: [0, 0.6, 1],
      outputRange: [0.35, 0.12, 0],
    }),
    transform: [
      {
        scale: value.interpolate({ inputRange: [0, 1], outputRange: [1, 1.9] }),
      },
    ],
  });

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.status}>{connected ? '통화 중' : '연결 중...'}</Text>
        <Text style={styles.name}>{name}</Text>
        {connected && (
          <>
            <Text style={styles.timer}>통화 {formattedTime}</Text>
            <Text style={styles.timer}>남은 시간 {formattedRemaining}</Text>
          </>
        )}
      </View>

      <View style={styles.avatarWrap}>
        <Animated.View style={[styles.ripple, rippleStyle(ripple1)]} />
        <Animated.View style={[styles.ripple, rippleStyle(ripple2)]} />
        <View style={styles.avatar}>
          <Text style={styles.avatarEmoji}>{emoji}</Text>
        </View>
      </View>

      <View style={styles.callControls}>
        {connected && canExtend && (
          <Pressable
            onPress={() => setExtensionOpen(true)}
            style={styles.extendButton}
            accessibilityRole="button"
            accessibilityLabel="보이스톡 5분 연장"
          >
            <Text style={styles.extendText}>
              5분 연장 · 드링크 {DRINK_COSTS.voiceTalkExtension}개
            </Text>
          </Pressable>
        )}
        {extensionCount > 0 && (
          <Text style={styles.extensionStatus}>
            통화 시간이 {extensionCount * 5}분 연장됐어요
          </Text>
        )}
        <Pressable
          onPress={() => onEnd(seconds)}
          style={styles.endButton}
          accessibilityRole="button"
          accessibilityLabel="통화 종료"
        >
          <Text style={styles.endIcon}>☎</Text>
        </Pressable>
        <Text style={styles.endLabel}>통화 종료</Text>
      </View>
      <AppModal
        visible={extensionOpen}
        emoji="⏱️"
        title="보이스톡을 5분 연장할까요?"
        subtitle={`드링크 ${DRINK_COSTS.voiceTalkExtension}개가 소모됩니다.\n${INSUFFICIENT_DRINK_NOTICE}`}
        actions={[
          {
            label: '5분 연장하기',
            onPress: () => {
              if (
                spend(DRINK_COSTS.voiceTalkExtension, '보이스톡 5분 연장')
              ) {
                setAllowedSeconds(current =>
                  Math.min(MAX_CALL_SECONDS, current + EXTENSION_SECONDS),
                );
                setExtensionCount(current => current + 1);
                setExtensionOpen(false);
              }
            },
          },
          {
            label: '취소',
            onPress: () => setExtensionOpen(false),
            secondary: true,
          },
        ]}
        onRequestClose={() => setExtensionOpen(false)}
      />
    </View>
  );
}
