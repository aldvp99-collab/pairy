import React from 'react';
import { Pressable, Text, View } from 'react-native';
import {
  ChatBubbleIcon,
  CloverIcon,
  HeartIcon,
  HideoutIcon,
  HomeIcon,
} from '../../assets/icons';
import { colors } from '../../assets/styles/theme';
import { styles } from '../../assets/styles/components/MainNavigation.styles';

export type MainTab = 'home' | 'hobby' | 'likes' | 'chat' | 'hideout';

const tabs: { key: MainTab; label: string }[] = [
  { key: 'home', label: '홈' },
  { key: 'hobby', label: '취미' },
  { key: 'likes', label: '호감' },
  { key: 'chat', label: '대화' },
  { key: 'hideout', label: '아지트' },
];

interface MainNavigationProps {
  activeTab: MainTab;
  onNavigate: (tab: MainTab) => void;
  badges?: Partial<Record<MainTab, boolean>>;
}

export function MainNavigation({
  activeTab,
  onNavigate,
  badges,
}: MainNavigationProps) {
  return (
    <View style={styles.container}>
      {tabs.map(tab => {
        const active = tab.key === activeTab;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onNavigate(tab.key)}
            style={styles.item}
          >
            <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
              {badges?.[tab.key] && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>N</Text>
                </View>
              )}
              {tab.key === 'home' && <HomeIcon size={24} />}
              {tab.key === 'likes' && (
                <HeartIcon
                  size={24}
                  color={colors.coral}
                  filled
                />
              )}
              {tab.key === 'hobby' && (
                <View style={styles.hobbyIconOffset}>
                  <CloverIcon
                    size={23}
                    color={colors.mintDark}
                  />
                </View>
              )}
              {tab.key === 'chat' && (
                <ChatBubbleIcon
                  size={24}
                  color={colors.mintDark}
                />
              )}
              {tab.key === 'hideout' && <HideoutIcon size={24} />}
            </View>
            <Text style={[styles.label, active && styles.active]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
