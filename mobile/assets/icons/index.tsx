import React from 'react';
import { Image, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { styles } from '../styles/components/AppIcon.styles';
import { colors } from '../styles/theme';

interface IconProps {
  color?: string;
  size?: number;
  fillColor?: string;
}

export function HeartIcon({
  color = colors.ink,
  size = 28,
  filled = false,
}: IconProps & { filled?: boolean }) {
  return (
    <View style={[styles.frame, { width: size, height: size }]}>
      <Text
        style={[
          styles.heart,
          {
            color,
            fontSize: size + 2,
            lineHeight: size + 2,
          },
        ]}
      >
        {filled ? '♥' : '♡'}
      </Text>
    </View>
  );
}

export function HomeIcon({ size = 28 }: IconProps) {
  return (
    <View style={[styles.frame, { width: size, height: size }]}>
      <Text style={[styles.homeSparkle, { fontSize: size * 0.9 }]}>✦</Text>
      <View style={styles.homeAccent} />
    </View>
  );
}

export function ChatBubbleIcon({
  color = colors.mintDark,
  size = 28,
  fillColor = colors.mint,
}: IconProps) {
  const outlined = fillColor === 'transparent';

  return (
    <View style={[styles.frame, { width: size, height: size }]}>
      <Ionicons
        name={outlined ? 'chatbubble-outline' : 'chatbubble'}
        size={size * 0.86}
        color={outlined ? color : fillColor}
        style={
          outlined
            ? [styles.outlineBoost, { textShadowColor: color }]
            : undefined
        }
      />
    </View>
  );
}

export function CloverIcon({
  color = colors.ink,
  size = 28,
}: IconProps) {
  return (
    <View style={[styles.frame, { width: size, height: size }]}>
      <View
        style={[
          styles.cloverCanvas,
          { width: size * 0.78, height: size * 0.78 },
        ]}
      >
        <View style={[styles.cloverLeaf, styles.cloverLeafTopLeft, { backgroundColor: color }]} />
        <View style={[styles.cloverLeaf, styles.cloverLeafTopRight, { backgroundColor: color }]} />
        <View style={[styles.cloverLeaf, styles.cloverLeafBottomLeft, { backgroundColor: color }]} />
        <View style={[styles.cloverLeaf, styles.cloverLeafBottomRight, { backgroundColor: color }]} />
        <View style={[styles.cloverStem, { backgroundColor: color }]} />
      </View>
    </View>
  );
}

export function ShareIcon({
  color = colors.ink,
  size = 28,
}: IconProps) {
  return (
    <View style={[styles.frame, { width: size, height: size }]}>
      <View style={styles.shareCanvas}>
        <View style={[styles.shareLineTop, { backgroundColor: color }]} />
        <View style={[styles.shareLineBottom, { backgroundColor: color }]} />
        <View style={[styles.shareNodeLeft, { backgroundColor: color }]} />
        <View style={[styles.shareNodeTop, { backgroundColor: color }]} />
        <View style={[styles.shareNodeBottom, { backgroundColor: color }]} />
      </View>
    </View>
  );
}

export function HideoutIcon({ size = 28 }: IconProps) {
  return (
    <View style={[styles.frame, { width: size, height: size }]}>
      <View
        style={[
          styles.hideoutRoof,
          { width: size * 0.58, height: size * 0.58 },
        ]}
      />
      <View
        style={[
          styles.hideoutBody,
          { width: size * 0.68, height: size * 0.5 },
        ]}
      >
        <View style={styles.hideoutDoor} />
        <View style={styles.hideoutWindow} />
      </View>
    </View>
  );
}

export function EyeIcon({
  visible,
  color = colors.muted,
  size = 22,
}: IconProps & { visible: boolean }) {
  return (
    <View style={[styles.frame, { width: size, height: size }]}>
      <Ionicons
        name={visible ? 'eye-outline' : 'eye-off-outline'}
        size={size}
        color={color}
      />
    </View>
  );
}

export function SocialProviderIcon({
  provider,
  size = 24,
}: {
  provider: 'kakao' | 'line' | 'apple' | 'google';
  size?: number;
}) {
  if (provider === 'google') {
    return (
      <View style={[styles.frame, { width: size, height: size }]}>
        <Image
          source={require('./google-signin.png')}
          style={{ width: size, height: size }}
          resizeMode="contain"
        />
      </View>
    );
  }

  if (provider === 'kakao') {
    return (
      <View
        style={[
          styles.socialAssetViewport,
          { width: size, height: size },
        ]}
      >
        <Image
          source={require('./kakao-login.png')}
          style={{ width: size * (300 / 45), height: size }}
          resizeMode="contain"
        />
      </View>
    );
  }

  return (
    <View style={[styles.frame, { width: size, height: size }]}>
      <Image
        source={
          provider === 'line'
            ? require('./line-login.png')
            : require('./apple-signin.png')
        }
        style={{ width: size, height: size }}
        resizeMode="contain"
      />
    </View>
  );
}
