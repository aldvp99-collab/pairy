import React, { useEffect, useRef } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { styles } from '../../assets/styles/screens/ChatProfileScreen.styles';
import { BackHeader } from '../components/ScreenHeader';
import { DRINK_COSTS } from '../constants/drinks';
import { useDrinks } from '../context/DrinkContext';

export function ChatProfileScreen({
  name,
  emoji,
  onBack,
  onStartCall,
}: {
  name: string;
  emoji: string;
  onBack: () => void;
  onStartCall: () => void;
}) {
  const { spend } = useDrinks();
  const charged = useRef(false);

  useEffect(() => {
    if (!charged.current) {
      charged.current = true;
      spend(DRINK_COSTS.profileView, '프로필 보기');
    }
  }, [spend]);

  return (
    <View style={styles.container}>
      <BackHeader title="프로필" onBack={onBack} size="large" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <View style={styles.avatar}><Text style={styles.avatarEmoji}>{emoji}</Text></View>
          <View style={styles.onlineBadge}><View style={styles.onlineDot} /><Text style={styles.onlineText}>활동 중</Text></View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.location}>서울 성동구 · 3.2km</Text>
          <Text style={styles.location}>
            프로필 열람 · 드링크 {DRINK_COSTS.profileView}개
          </Text>
          <Text style={styles.bio}>전시와 맛집 탐방을 좋아해요. 편안하게 취미 이야기 나눠요 🌿</Text>
        </View>
        <View style={styles.hobbyCard}>
          <Text style={styles.sectionTitle}>좋아하는 취미</Text>
          <View style={styles.chips}>
            {['전시', '맛집탐방', '러닝', '사진'].map(item => (
              <View key={item} style={styles.chip}><Text style={styles.chipText}>#{item}</Text></View>
            ))}
          </View>
        </View>

        <Text style={styles.quoteSectionTitle}>{name}님의 한마디</Text>
        <View style={styles.quoteCard}>
          <Text style={styles.quoteText}>
            “취미 이야기 나누는 걸 좋아해요!”
          </Text>
        </View>

        <View style={styles.voiceCard}>
          <View style={styles.voiceIcon}><Text style={styles.voiceEmoji}>🎙️</Text></View>
          <View style={styles.voiceCopy}>
            <Text style={styles.voiceTitle}>{name}님과 보이스톡</Text>
            <Text style={styles.voiceDescription}>
              목소리로 취미 이야기를 나눠보세요.
            </Text>
          </View>
        </View>
        <Pressable onPress={onStartCall} style={styles.callButton}>
          <Text style={styles.callButtonText}>보이스톡</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
