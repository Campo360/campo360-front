import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native'
import { useRefresh } from '@/hooks/useRefresh'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { filterByPeriodProducao } from '@/utils/general'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useAllEggProducoes } from '../../hooks/useEggProducoes'
import { useState, useMemo } from 'react'
import { ProducaoOvosCard } from '../producaoOvos/components/producaoOvosCard'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { PeriodFilter } from '@/components/types/filterChipsTypes'
import { PERIOD_CHIPS } from '@/constants/global'
import { FilterChips } from '@/components/filterChips'
import { PageHeader } from '@/components/pageHeader'
import { styles } from './styles'
import GlobalArrowBackIcon from '@icons/global-arrow-back.svg'
import GlobalSearchIcon from '@icons/global-search.svg'
import PecEggIcon from '@icons/pec-egg.svg'

export function HistoricoProducaoOvos() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: producoes = [], isLoading, isError } = useAllEggProducoes();
  const { refreshing, onRefresh } = useRefresh();
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState<PeriodFilter>('all');

  const filtered = useMemo(() => {
    let result = filterByPeriodProducao(producoes, period);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.lot.toLowerCase().includes(q));
    }
    return result;
  }, [producoes, search, period]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}
      >
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <GlobalArrowBackIcon width={24} height={24} color="#003E1C" />
          </TouchableOpacity>
        </View>

        <PageHeader badge="PECUÁRIA / AVICULTURA" title={"Produção\nde Ovos"} subtitle="Histórico completo de coletas registradas." />

        <View style={styles.filtersSection}>
          <View style={styles.searchBar}>
            <GlobalSearchIcon width={18} height={18} color="#9E9E8D" />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar por lote..."
              placeholderTextColor="#ABABAB"
              value={search}
              onChangeText={setSearch}
              autoCapitalize="none"
            />
          </View>
          <FilterChips chips={PERIOD_CHIPS} value={period} onChange={setPeriod} scrollable />
        </View>

        <View style={styles.listSection}>
          {isLoading ? (
            <ActivityIndicator color="#1E5631" />
          ) : isError ? (
            <Text style={styles.errorText}>Falha ao carregar histórico.</Text>
          ) : filtered.length === 0 ? (
            <View style={styles.emptyState}>
              <PecEggIcon width={36} height={36} color="#C0C9BE" />
              <Text style={styles.emptyText}>
                {producoes.length === 0
                  ? 'Nenhuma produção registrada ainda.'
                  : 'Nenhuma produção encontrada para os filtros aplicados.'}
              </Text>
            </View>
          ) : (
            filtered.map((p) => <ProducaoOvosCard key={p.id} item={p} />)
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}