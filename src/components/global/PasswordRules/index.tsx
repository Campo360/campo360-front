import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';
import type { PasswordRulesProps, Rule } from './types';

const RULES: Rule[] = [
  { label: 'Mínimo 8 caracteres',          test: (p) => p.length >= 8 },
  { label: 'Uma letra maiúscula (A-Z)',     test: (p) => /[A-Z]/.test(p) },
  { label: 'Uma letra minúscula (a-z)',     test: (p) => /[a-z]/.test(p) },
  { label: 'Um número (0-9)',               test: (p) => /[0-9]/.test(p) },
  { label: 'Um caractere especial (!@#...)', test: (p) => /[^A-Za-z0-9]/.test(p) },
];

export function PasswordRules({ password = '' }: PasswordRulesProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Requisitos da senha</Text>
      {RULES.map((rule) => {
        const met = password.length > 0 && rule.test(password);
        return (
          <View key={rule.label} style={styles.row}>
            <View style={[styles.dot, met ? styles.dotMet : styles.dotUnmet]}>
              <Ionicons
                name={met ? 'checkmark' : 'remove'}
                size={11}
                color="#FFFFFF"
              />
            </View>
            <Text style={[styles.ruleText, met ? styles.ruleTextMet : styles.ruleTextUnmet]}>
              {rule.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
