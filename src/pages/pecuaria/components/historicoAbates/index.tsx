import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native'
import { useRefresh } from '@/hooks/useRefresh'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { filterByPeriodAnimal } from '@/utils/general'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useState, useMemo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { PeriodFilter } from '../../../../components/types/filterChipsTypes'
import { PERIOD_CHIPS } from '@/constants/global'
import { FilterChips } from '../../../../components/filterChips'
import { useAnimais } from '../../hooks/useAnimais'
import { AbateCard } from './components/abateCard'
import { PageHeader } from '@/components/pageHeader'
import { styles } from './styles'
import GlobalArrowBackIcon from '@icons/global-arrow-back.svg'
import GlobalSearchIcon from '@icons/global-search.svg'
import PecuariaIcon from '@icons/nav-pecuaria.svg'

export function HistoricoAbates() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: allAnimals = [], isLoading, isError } = useAnimais({ status: 'abatido' });
  const { refreshing, onRefresh } = useRefresh();

  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState<PeriodFilter>('all');

  const filtered = useMemo(() => {
    let result = filterByPeriodAnimal(allAnimals, period);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (a) =>
          a.identification.toLowerCase().includes(q) ||
          a.breed.toLowerCase().includes(q)
      );
    }
    return result;
  }, [allAnimals, search, period]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <GlobalArrowBackIcon width={24} height={24} color="#003E1C" />
          </TouchableOpacity>
        </View>

        <PageHeader badge="PECUÁRIA" title={"Histórico de\nAbates"} subtitle="Registro de todos os abates realizados." />

        <View style={styles.filtersSection}>
          <View style={styles.searchBar}>
            <GlobalSearchIcon width={18} height={18} color="#9E9E8D" />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar animal..."
              placeholderTextColor="#ABABAB"
              value={search}
              onChangeText={setSearch}
              autoCapitalize="none"
            />
          </View>

          <FilterChips chips={PERIOD_CHIPS} value={period} onChange={setPeriod} label="Período" scrollable />
        </View>

        <View style={styles.listSection}>
          {isLoading ? (
            <ActivityIndicator color="#1E5631" />
          ) : isError ? (
            <Text style={styles.errorText}>Falha ao carregar histórico.</Text>
          ) : filtered.length === 0 ? (
            <View style={styles.emptyState}>
              <PecuariaIcon width={36} height={36} color="#C0C9BE" />
              <Text style={styles.emptyText}>
                {allAnimals.length === 0
                  ? 'Nenhum abate registrado ainda.'
                  : 'Nenhum abate encontrado para os filtros aplicados.'}
              </Text>
            </View>
          ) : (
            filtered.map((animal) => <AbateCard key={animal.id} animal={animal} />)
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}