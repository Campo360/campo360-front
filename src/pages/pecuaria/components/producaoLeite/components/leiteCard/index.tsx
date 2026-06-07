import { formatRelativeProductionDate } from "@/utils/formatters"
import { ProducaoLeiteData } from "@/pages/pecuaria/types/pecuariaTypes"
import { Text, View } from "react-native"
import { styles } from "./styles"
import GlobalCalendarIcon from '@icons/global-calendar.svg'

export function LeiteCard({ item, animalLabel }: { item: ProducaoLeiteData; animalLabel?: string }) {
  return (
    <View style={styles.card}>
      <View style={styles.iconBg}>
        <GlobalCalendarIcon width={22} height={22} color="#6F7A6B" />
      </View>

      <View style={styles.info}>
        <Text style={styles.date}>{formatRelativeProductionDate(item.productionDate)}</Text>
        {animalLabel && (
          <Text style={styles.subtitle} numberOfLines={1}>{animalLabel}</Text>
        )}
      </View>

      <View style={styles.right}>
        <Text style={styles.qty}>{Number(item.litersQuantity).toFixed(1)} L</Text>
        <Text style={styles.status}>CONFIRMADO</Text>
      </View>
    </View>
  );
}
