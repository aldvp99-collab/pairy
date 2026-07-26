import React from 'react';
import { Modal, Text, View } from 'react-native';
import { PrimaryButton } from './ui';
import { styles } from '../../assets/styles/components/AppModal.styles';

export interface AppModalAction {
  label: string;
  onPress: () => void;
  secondary?: boolean;
}

export function AppModal({
  visible,
  emoji,
  title,
  subtitle,
  actions,
  onRequestClose,
}: {
  visible: boolean;
  emoji: string;
  title: string;
  subtitle?: string;
  actions: AppModalAction[];
  onRequestClose?: () => void;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onRequestClose ?? actions[0]?.onPress}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.emojiWrap}>
            <Text style={styles.emoji}>{emoji}</Text>
          </View>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          <View style={styles.actions}>
            {actions.map(action => (
              <PrimaryButton
                key={action.label}
                label={action.label}
                onPress={action.onPress}
                secondary={action.secondary}
              />
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}
