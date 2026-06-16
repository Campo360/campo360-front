import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native'
import { useRefresh } from '@/hooks/useRefresh'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { filterByPeriodCulture } from '@/utils/general'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useState, useMemo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { PeriodFilter } from '../../../../components/types/filterChipsTypes'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ColheitaCard } from './components/colheitaCard'
import { PERIOD_CHIPS } from '@/constants/global'
import { useCulturas } from '../../hooks/useCulturas'
import { FilterChips } from '../../../../components/filterChips'
import { PageHeader } from '@/components/pageHeader'
import { styles } from './styles'
import GlobalArrowBackIcon from '@icons/global-arrow-back.svg'
import AgroPottedPlantIcon from '@icons/agro-potted-plant.svg'
import GlobalSearchIcon from '@icons/global-search.svg'

export function HistoricoColheitas() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: allCultures = [], isLoading, isError } = useCulturas();
  const { refreshing, onRefresh } = useRefresh();

  const harvested = useMemo(() => allCultures.filter((c) => c.status === 'colhida'), [allCultures]);

  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState<PeriodFilter>('all');

  const filtered = useMemo(() => {
    let result = filterByPeriodCulture(harvested, period);
    if (search.trim()) result = result.filter((c) => c.cultureName.toLowerCase().includes(search.toLowerCase()));
    return result;
  }, [harvested, search, period]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <GlobalArrowBackIcon width={24} height={24} color="#003E1C" />
          </TouchableOpacity>
        </View>

        <PageHeader badge="AGRICULTURA" title={"Histórico de\nColheitas"} subtitle="Registro de todas as colheitas realizadas." />

        <View style={styles.filtersSection}>
          <View style={styles.searchBar}>
            <GlobalSearchIcon width={18} height={18} color="#9E9E8D" />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar cultura..."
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
            <Text style={styles.errorText}>Falha ao carregar colheitas.</Text>
          ) : filtered.length === 0 ? (
            <View style={styles.emptyState}>
              <AgroPottedPlantIcon width={36} height={36} color="#C0C9BE" />
              <Text style={styles.emptyText}>
                {harvested.length === 0
                  ? 'Nenhuma colheita registrada ainda.'
                  : 'Nenhuma colheita encontrada para os filtros aplicados.'}
              </Text>
            </View>
          ) : (
            filtered.map((culture) => <ColheitaCard key={culture.id} culture={culture} />)
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}