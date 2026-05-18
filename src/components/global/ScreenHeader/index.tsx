import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../../styles/colors';
import { styles } from './styles';
import type { ScreenHeaderProps } from './types';

export function ScreenHeader({ title = 'Campo360', onBack }: ScreenHeaderProps) {
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={onBack || (() => navigation.goBack())}
        style={styles.side}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="arrow-back" size={16} color={colors.text.dark} />
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>

      <View style={styles.side} />
    </View>
  );
}
