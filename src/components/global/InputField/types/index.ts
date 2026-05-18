import type { KeyboardTypeOptions } from 'react-native';

export interface InputFieldProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  inputBackground?: string;
  secureTextEntry?: boolean;
  error?: string;
}
