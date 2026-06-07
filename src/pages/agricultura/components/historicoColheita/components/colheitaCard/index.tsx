import { CULTURE_TYPE_ICON } from "@/constants/agricultura"
import { formatFullDate } from "@/utils/formatters"
import { Text, View } from "react-native"
import { Culture } from "@/pages/agricultura/types/agriculturaTypes"
import { styles } from "./styles"
import AgroPottedPlantIcon from '@icons/agro-potted-plant.svg'

export function ColheitaCard({ culture }: { culture: Culture }) {
  const Icon = culture.cultureType ? CULTURE_TYPE_ICON[culture.cultureType] : AgroPottedPlantIcon;
  return (
    <View style={styles.harvestCard}>
      <View style={styles.harvestIconBg}>
        <Icon width={22} height={22} color="#1D4ED8" />
      </View>
      <View style={styles.harvestInfo}>
        <Text style={styles.harvestName}>{culture.cultureName}</Text>
        <Text style={styles.harvestDateLabel}>
          Colheita realizada:{' '}
          <Text style={styles.harvestDateValue}>
            {culture.harvestDate ? formatFullDate(culture.harvestDate) : '—'}
          </Text>
        </Text>
      </View>
    </View>
  );
}