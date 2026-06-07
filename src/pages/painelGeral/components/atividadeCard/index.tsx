import { AtividadeCardProps } from "../../types/painelGeralTypes"
import { Text, View } from "react-native"
import { styles } from "./styles"

export function AtividadeCard({
  title,
  subtitle,
  timeLabel
}: AtividadeCardProps) {
  return (
    <View style={styles.activityCard}>
      <View style={styles.activityInfo}>
        <Text style={styles.activityTitle} numberOfLines={2}>{title}</Text>
        <Text style={styles.activityLocation}>{subtitle}</Text>
      </View>
      <View style={styles.activityTimeBadge}>
        <Text style={styles.activityTimeText}>{timeLabel}</Text>
      </View>
    </View>
  );
}