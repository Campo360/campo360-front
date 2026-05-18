import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from './styles';
import type { GradientButtonProps } from './types';

export function GradientButton({ text, onPress, style, disabled }: GradientButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.wrapper, style, disabled && { opacity: 0.6 }]}
      activeOpacity={0.85}
      disabled={disabled}
    >
      <LinearGradient
        colors={['#006E1C', '#4CAF50']}
        start={{ x: 0.15, y: 0 }}
        end={{ x: 0.85, y: 1 }}
        style={styles.gradient}
      >
        <Text style={styles.text}>{text}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}
