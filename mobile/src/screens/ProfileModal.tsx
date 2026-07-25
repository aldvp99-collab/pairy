import React from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { PrimaryButton } from '../components/ui';
import { InterestTags } from './HomeScreen';
import { styles } from '../../assets/styles/screens/ProfileModal.styles';

interface ProfileModalProps {
  visible: boolean;
  onClose: () => void;
}

export function ProfileModal({ visible, onClose }: ProfileModalProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Pressable onPress={onClose}>
            <Text style={styles.close}>×</Text>
          </Pressable>
          <Text style={styles.headerTitle}>프로필</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.profileHero}>
            <Text style={styles.profileEmoji}>🧑🏻‍🎨</Text>
            <View style={styles.onlineDot} />
          </View>
          <Text style={styles.profileName}>윤서, 28</Text>
          <Text style={styles.profileMeta}>일러스트레이터 · 8.9km</Text>
          <Text style={styles.profileBio}>
            좋아하는 것을 오래 좋아하는 사람이에요.{'\n'}
            주말엔 전시를 보고 새로운 카페를 찾아요.
          </Text>

          <View style={styles.scoreCard}>
            <Text style={styles.scoreValue}>82%</Text>
            <View>
              <Text style={styles.scoreTitle}>취향이 잘 맞아요</Text>
              <Text style={styles.scoreBody}>공통 관심사 3개</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>함께 좋아하는 것</Text>
          <InterestTags />

          <Text style={styles.sectionTitle}>윤서의 한마디</Text>
          <View style={styles.quote}>
            <Text style={styles.quoteText}>
              “같이 한강을 달리고 맛있는 브런치 먹어요!”
            </Text>
          </View>
        </ScrollView>

        <View style={styles.actions}>
          <PrimaryButton label="다음에 볼게요" secondary onPress={onClose} />
          <View style={styles.primaryAction}>
            <PrimaryButton label="좋아요 보내기  ♥" onPress={onClose} />
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}
