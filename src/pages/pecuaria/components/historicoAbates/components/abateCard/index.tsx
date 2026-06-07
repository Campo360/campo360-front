import { formatFullDate } from "@/utils/formatters"
import { Text, View } from "react-native"
import { Animal } from "@/pages/pecuaria/types/pecuariaTypes"
import { styles } from "./styles"
import PecuariaIcon from '@icons/nav-pecuaria.svg'

export function AbateCard({ animal }: { animal: Animal }) {
  const typeLabel = animal.type === 'corte' ? 'Gado de Corte' : animal.type === 'leite' ? 'Gado de Leite' : 'Aves';
  return (
    <View style={styles.slaughterCard}>
      <View style={styles.slaughterIconBg}>
        <PecuariaIcon width={22} height={22} color="#6F7A6B" />
      </View>
      <View style={styles.slaughterInfo}>
        <Text style={styles.slaughterName}>{animal.identification}</Text>
        <Text style={styles.slaughterBreed}>{animal.breed} — {typeLabel}</Text>
        <Text style={styles.slaughterDateLabel}>
          Abatido em:{' '}
          <Text style={styles.slaughterDateValue}>
            {animal.slaughterDate ? formatFullDate(animal.slaughterDate) : '—'}
          </Text>
        </Text>
      </View>
    </View>
  );
}