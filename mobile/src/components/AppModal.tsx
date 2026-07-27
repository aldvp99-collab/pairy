import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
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
  const closeAction =
    onRequestClose ??
    actions.find(action => action.secondary)?.onPress ??
    actions.at(-1)?.onPress ??
    actions[0]?.onPress;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={closeAction}
    >
      <Pressable style={styles.backdrop} onPress={closeAction}>
        <Pressable style={styles.card} onPress={event => event.stopPropagation()}>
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
        </Pressable>
      </Pressable>
    </Modal>
  );
}
