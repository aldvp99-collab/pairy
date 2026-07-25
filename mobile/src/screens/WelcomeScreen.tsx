import React from 'react';
import { Text, View } from 'react-native';
import { Logo, PrimaryButton } from '../components/ui';
import { styles } from '../../assets/styles/screens/WelcomeScreen.styles';

export function WelcomeScreen({ onNext }: { onNext: () => void }) {
  return (
    <View style={styles.container}>
      <Text style={styles.sparkleOne}>✦</Text>
      <Text style={styles.sparkleTwo}>✦</Text>

      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🤝</Text>
        <View style={styles.bubble}>
          <Text style={styles.bubbleText}>취향으로 이어지는 우리</Text>
        </View>
      </View>

      <Logo />
      <Text style={styles.tagline}>
        좋아하는 것에서 시작하는{'\n'}가장 자연스러운 만남
      </Text>
      <Text style={styles.helper}>
        가볍게 둘러보고, 마음이 닿으면 인사해요.
      </Text>

      <View style={styles.action}>
        <PrimaryButton label="Pairy 시작하기" onPress={onNext} />
      </View>
    </View>
  );
}
