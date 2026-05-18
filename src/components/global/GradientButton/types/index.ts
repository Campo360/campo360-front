import type { StyleProp, ViewStyle } from 'react-native';

export interface GradientButtonProps {
  text: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}
