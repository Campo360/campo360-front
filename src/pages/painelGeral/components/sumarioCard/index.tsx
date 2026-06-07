import { SumarioCardProps } from "../../types/painelGeralTypes"
import { Text, View } from "react-native"
import { styles } from "./styles"

export function SumarioCard({
  icon,
  badge,
  badgeType,
  value,
  label
}: SumarioCardProps) {
  const isGreen = badgeType === 'green';
  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.cardIconBg}>
          {icon}
        </View>
        <View style={[styles.cardBadge, isGreen ? styles.cardBadgeGreen : styles.cardBadgeNeutral]}>
          <Text style={[styles.cardBadgeText, isGreen ? styles.cardBadgeTextGreen : styles.cardBadgeTextNeutral]}>
            {badge}
          </Text>
        </View>
      </View>
      <View>
        <Text style={styles.cardValue}>{value}</Text>
        <Text style={styles.cardLabel}>{label}</Text>
      </View>
    </View>
  );
}