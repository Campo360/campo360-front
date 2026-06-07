import { PageHeaderProps } from '../types/pageHeaderTypes'
import { View, Text } from 'react-native'
import { styles } from './styles'

export function PageHeader({ badge, title, subtitle }: PageHeaderProps) {
  return (
    <View style={styles.titleSection}>
      {badge && <Text style={styles.badge}>{badge}</Text>}
      <Text style={styles.pageTitle}>{title}</Text>
      <Text style={styles.pageSubtitle}>{subtitle}</Text>
    </View>
  );
}

