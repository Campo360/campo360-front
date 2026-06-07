import { Text, TouchableOpacity, View } from "react-native"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { RootStackParamList } from "@/components/tabBar/types/tabBarTypes"
import { ANIMAL_STATUS_INFO } from "@/constants/pecuaria"
import { formatShortDate } from "@/utils/formatters"
import { useNavigation } from "@react-navigation/native"
import { Animal } from "@/pages/pecuaria/types/pecuariaTypes"
import { styles } from "./styles"
import PecChevronRightIcon from '@icons/pec-chevron-right.svg'
import PecuariaIcon from '@icons/nav-pecuaria.svg'

export function AnimalCard({
  animal,
  slaughtered = false
}: { animal: Animal; slaughtered?: boolean }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const status = ANIMAL_STATUS_INFO[animal.status];
  const typeLabel = animal.type === 'corte' ? 'Gado de Corte' : animal.type === 'leite' ? 'Gado de Leite' : 'Aves';

  return (
    <TouchableOpacity
      style={[styles.card, slaughtered && styles.cardSlaughtered]}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('DetalhesAnimal', { animalId: animal.id })}
    >
      <View style={styles.cardLeft}>
        <View style={[styles.cardIconBg, slaughtered && styles.cardIconBgSlaughtered]}>
          <PecuariaIcon width={22} height={22} color={slaughtered ? '#6F7A6B' : '#003E1C'} />
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.cardId}>{animal.identification}</Text>
          {slaughtered && animal.slaughterDate ? (
            <Text style={styles.cardBreed}>Abatido em {formatShortDate(animal.slaughterDate)}</Text>
          ) : (
            <Text style={styles.cardBreed}>{animal.breed} — {typeLabel}</Text>
          )}
          <View style={[styles.badge, { backgroundColor: status.bg, borderColor: status.border }]}>
            <Text style={[styles.badgeText, { color: status.text }]}>{status.label}</Text>
          </View>
        </View>
      </View>
      <PecChevronRightIcon width={18} height={18} color="#9E9E8D" />
    </TouchableOpacity>
  );
}