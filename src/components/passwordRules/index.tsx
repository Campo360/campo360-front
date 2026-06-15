import type { PasswordRulesProps, Rule } from '../types/globalTypes'
import { View, Text } from 'react-native'
import { styles } from './styles'
import GlobalRemoveIcon from '@icons/global-remove.svg'
import SelectCheckIcon from '@icons/select-check.svg'

const RULES: Rule[] = [
  { label: 'Mínimo 12 caracteres', test: (p) => p.length >= 12 },
  { label: 'Uma letra maiúscula (A-Z)', test: (p) => /[A-Z]/.test(p) },
  { label: 'Uma letra minúscula (a-z)', test: (p) => /[a-z]/.test(p) },
  { label: 'Um número (0-9)', test: (p) => /[0-9]/.test(p) },
  { label: 'Um caractere especial (!@#...)', test: (p) => /[^A-Za-z0-9]/.test(p) },
];

export function PasswordRules({
  password = ''
}: PasswordRulesProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Requisitos da senha</Text>
      {RULES.map((rule) => {
        const met = password.length > 0 && rule.test(password);
        return (
          <View key={rule.label} style={styles.row}>
            <View style={[styles.dot, met ? styles.dotMet : styles.dotUnmet]}>
              {met
                ? <SelectCheckIcon width={11} height={11} color="#FFFFFF" />
                : <GlobalRemoveIcon width={11} height={11} color="#FFFFFF" />
              }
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