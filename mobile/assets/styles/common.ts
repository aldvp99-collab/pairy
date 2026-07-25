import { ViewStyle } from 'react-native';
import { colors } from './theme';

/**
 * 여러 화면에서 반복되는 원시 스타일 값입니다.
 * 화면 전용 스타일 파일의 StyleSheet.create 안에서 재사용합니다.
 */
export const commonStyles = {
  screen: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingBottom: 120,
  },
  surfaceCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
} satisfies Record<string, ViewStyle>;
