import { Text, TouchableOpacity, View } from "react-native"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { RootStackParamList } from "@/components/tabBar/types/tabBarTypes"
import { STATUS_INFO_BORDER } from "@/constants/pecuaria"
import { useNavigation } from "@react-navigation/native"
import { typeLabelFor } from "@/utils/formatters"
import { Animal } from "@/pages/pecuaria/types/pecuariaTypes"
import { styles } from "./styles"
import PecChevronRightIcon from '@icons/pec-chevron-right.svg'
import PecuariaIcon from '@icons/nav-pecuaria.svg'

export function AnimalCard({ animal }: { animal: Animal }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const status = STATUS_INFO_BORDER[animal.status];

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('DetalhesAnimal', { animalId: animal.id })}
    >
      <View style={styles.cardLeft}>
        <View style={styles.cardIconBg}>
          <PecuariaIcon width={22} height={22} color="#003E1C" />
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.cardId}>{animal.identification}</Text>
          <Text style={styles.cardBreed}>{animal.breed} — {typeLabelFor(animal.type)}</Text>
          <View style={[styles.statusBadge, { backgroundColor: status.bg, borderColor: status.border }]}>
            <Text style={[styles.statusBadgeText, { color: status.text }]}>{status.label}</Text>
          </View>
        </View>
      </View>
      <PecChevronRightIcon width={18} height={18} color="#9E9E8D" />
    </TouchableOpacity>
  );
}