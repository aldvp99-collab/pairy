import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { styles } from '../../assets/styles/screens/VoiceCallScreen.styles';

export function VoiceCallScreen({
  name,
  emoji,
  onEnd,
}: {
  name: string;
  emoji: string;
  onEnd: (duration: number) => void;
}) {
  const [connected, setConnected] = useState(false);
  const [seconds, setSeconds] = useState(0);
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
    const interval = setInterval(() => setSeconds(current => current + 1), 1000);
    return () => clearInterval(interval);
  }, [connected]);

  const formattedTime = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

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
        {connected && <Text style={styles.timer}>{formattedTime}</Text>}
      </View>

      <View style={styles.avatarWrap}>
        <Animated.View style={[styles.ripple, rippleStyle(ripple1)]} />
        <Animated.View style={[styles.ripple, rippleStyle(ripple2)]} />
        <View style={styles.avatar}>
          <Text style={styles.avatarEmoji}>{emoji}</Text>
        </View>
      </View>

      <View style={styles.callControls}>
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
    </View>
  );
}
