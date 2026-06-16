import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native'
import { useRefresh } from '@/hooks/useRefresh'
import { filterByPeriodCulture, isHarvestReady } from '@/utils/general'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import type { StatusFilter } from '../../types/agriculturaTypes'
import { useState, useMemo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { PeriodFilter } from '../../../../components/types/filterChipsTypes'
import { SafeAreaView } from 'react-native-safe-area-context'
import { STATUS_CHIPS } from '@/constants/agricultura'
import { PERIOD_CHIPS } from '@/constants/global'
import { CulturaCard } from '../culturaCard'
import { useCulturas } from '../../hooks/useCulturas'
import { FilterChips } from '../../../../components/filterChips'
import { PageHeader } from '@/components/pageHeader'
import { styles } from './styles'
import AgroPottedPlantIcon from '@icons/agro-potted-plant.svg'
import GlobalArrowBackIcon from '@icons/global-arrow-back.svg'
import GlobalSearchIcon from '@icons/global-search.svg'
import GlobalAddIcon from '@icons/global-add.svg'

export function ListaCulturas() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: allCultures = [], isLoading, isError } = useCulturas();
  const { refreshing, onRefresh } = useRefresh();

  const cultures = useMemo(() => allCultures.filter((c) => c.status !== 'colhida'), [allCultures]);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [periodFilter, setPeriodFilter] = useState<PeriodFilter>('all');

  const filtered = useMemo(() => {
    let result = cultures;
    if (statusFilter === 'active') result = result.filter((c) => !isHarvestReady(c));
    if (statusFilter === 'harvest') result = result.filter((c) => isHarvestReady(c));
    result = filterByPeriodCulture(result, periodFilter);
    if (search.trim()) result = result.filter((c) => c.cultureName.toLowerCase().includes(search.toLowerCase()));
    return result;
  }, [cultures, search, statusFilter, periodFilter]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <GlobalArrowBackIcon width={24} height={24} color="#003E1C" />
          </TouchableOpacity>
        </View>

        <PageHeader badge="AGRICULTURA" title="Culturas Ativas" subtitle="Monitore o ciclo de vida e a previsão de colheita." />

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

          <FilterChips chips={STATUS_CHIPS} value={statusFilter} onChange={setStatusFilter} label="Status" scrollable />
          <FilterChips chips={PERIOD_CHIPS} value={periodFilter} onChange={setPeriodFilter} label="Período" scrollable />
        </View>

        <View style={styles.listSection}>
          {isLoading ? (
            <ActivityIndicator color="#1E5631" />
          ) : isError ? (
            <Text style={styles.errorText}>Falha ao carregar culturas.</Text>
          ) : filtered.length === 0 ? (
            <View style={styles.emptyState}>
              <AgroPottedPlantIcon width={36} height={36} color="#C0C9BE" />
              <Text style={styles.emptyText}>
                {allCultures.length === 0 ? 'Nenhuma cultura cadastrada.' : cultures.length === 0 ? 'Nenhuma cultura ativa.' : 'Nenhuma cultura encontrada para os filtros aplicados.'}
              </Text>
            </View>
          ) : (
            filtered.map((culture) => <CulturaCard key={culture.id} culture={culture} />)
          )}
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('RegistrarCultura')}
      >
        <GlobalAddIcon width={28} height={28} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}