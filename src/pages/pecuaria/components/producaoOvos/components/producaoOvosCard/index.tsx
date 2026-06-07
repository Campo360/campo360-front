import { formatRelativeProductionDate } from "@/utils/formatters"
import { ProducaoOvosData } from "@/pages/pecuaria/types/pecuariaTypes"
import { Text, View } from "react-native"
import { styles } from "./styles"
import GlobalCalendarIcon from '@icons/global-calendar.svg'

export function ProducaoOvosCard({ item }: { item: ProducaoOvosData }) {
  return (
    <View style={styles.card}>
      <View style={styles.iconBg}>
        <GlobalCalendarIcon width={22} height={22} color="#6F7A6B" />
      </View>

      <View style={styles.info}>
        <Text style={styles.date}>{formatRelativeProductionDate(item.productionDate)}</Text>
        <Text style={styles.subtitle} numberOfLines={1}>{item.lot}</Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.qty}>{item.eggsQuantity} ovos</Text>
        {item.brokenEggs > 0
          ? <Text style={styles.status}>{item.brokenEggs} quebrados</Text>
          : <Text style={styles.status}>CONFIRMADO</Text>
        }
      </View>
    </View>
  );
}
