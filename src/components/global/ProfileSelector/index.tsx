import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import type { ProfileSelectorProps, ProfileOption } from './types';

const OPTIONS: ProfileOption[] = [
  { label: 'Agricultor', value: 0 },
  { label: 'Pecuário', value: 1 },
  { label: 'Ambos', value: 2 },
];

export function ProfileSelector({ value, onChange, error }: ProfileSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>PERFIL DE ATUAÇÃO</Text>
      <View style={styles.selector}>
        {OPTIONS.map((option) => (
          <TouchableOpacity
            key={option.value}
            onPress={() => onChange(option.value)}
            style={[styles.option, value === option.value && styles.optionActive]}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.optionText,
                value === option.value && styles.optionTextActive,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}
