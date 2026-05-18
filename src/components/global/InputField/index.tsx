import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { colors } from '../../../styles/colors';
import { styles } from './styles';
import type { InputFieldProps } from './types';

export function InputField({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  autoCapitalize = 'none',
  inputBackground,
  secureTextEntry = false,
  error,
}: InputFieldProps) {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        style={[
          styles.input,
          { backgroundColor: inputBackground || colors.background.input },
          error ? styles.inputError : null,
        ]}
        placeholder={placeholder}
        placeholderTextColor={colors.text.placeholder}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        secureTextEntry={secureTextEntry}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}
