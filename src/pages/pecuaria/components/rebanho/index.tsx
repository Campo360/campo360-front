import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useNavigation } from '@react-navigation/native'
import { AnimalCard } from './components/animalCard'
import { useAnimais } from '../../hooks/useAnimais'
import { styles } from './styles'
import PecuariaIcon from '@icons/nav-pecuaria.svg'

export function Rebanho() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: animals = [], isLoading, isError } = useAnimais();

  const activeAnimals = animals.filter((a) => a.status !== 'abatido');
  const slaughteredAnimals = animals.filter((a) => a.status === 'abatido');

  const totalAnimais = activeAnimals.length;
  const totalAtivos = animals.filter((a) => a.status === 'ativo').length;

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color="#1E5631" />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Falha ao carregar animais.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionLabel}>PECUÁRIA / REBANHO</Text>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>TOTAL ANIMAIS</Text>
            <View style={styles.summaryValueRow}>
              <Text style={styles.summaryValue}>{totalAnimais}</Text>
              <Text style={styles.summaryUnit}>un</Text>
            </View>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>ATIVOS</Text>
            <View style={styles.summaryValueRow}>
              <Text style={[styles.summaryValue, styles.summaryValueGreen]}>{totalAtivos}</Text>
              <Text style={[styles.summaryUnit, styles.summaryUnitGreen]}>atv</Text>
            </View>
          </View>
        </View>

        <View style={styles.listSection}>
          <View style={styles.listSectionHeader}>
            <Text style={styles.sectionTitle}>Lista de Animais</Text>
            <TouchableOpacity onPress={() => navigation.navigate('ListaAnimais')}>
              <Text style={styles.verTodosLink}>Ver Todos →</Text>
            </TouchableOpacity>
          </View>

          {activeAnimals.length === 0 ? (
            <View style={styles.emptyState}>
              <PecuariaIcon width={40} height={40} color="#C0C9BE" />
              <Text style={styles.emptyText}>Nenhum animal cadastrado.</Text>
            </View>
          ) : (
            activeAnimals.slice(0, 3).map((animal) => <AnimalCard key={animal.id} animal={animal} />)
          )}
        </View>

        <View style={styles.listSection}>
          <View style={styles.listSectionHeader}>
            <Text style={styles.sectionTitle}>Histórico de Abates</Text>
            {slaughteredAnimals.length > 0 && (
              <TouchableOpacity onPress={() => navigation.navigate('HistoricoAbates')}>
                <Text style={styles.verTodosLink}>Ver Todos →</Text>
              </TouchableOpacity>
            )}
          </View>

          {slaughteredAnimals.length === 0 ? (
            <View style={styles.emptyState}>
              <PecuariaIcon width={40} height={40} color="#C0C9BE" />
              <Text style={styles.emptyText}>Nenhum abate registrado.</Text>
            </View>
          ) : (
            slaughteredAnimals.slice(0, 3).map((animal) => (
              <AnimalCard key={animal.id} animal={animal} slaughtered />
            ))
          )}
        </View>
      </ScrollView>

    </View>
  );
}