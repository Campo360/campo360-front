import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native'
import { useRefresh } from '@/hooks/useRefresh'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { filterByPeriodProducao } from '@/utils/general'
import { useAllMilkProducoes } from '../../hooks/useMilkProducoes'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useState, useMemo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { PeriodFilter } from '@/components/types/filterChipsTypes'
import { PERIOD_CHIPS } from '@/constants/global'
import { FilterChips } from '@/components/filterChips'
import { useAnimais } from '../../hooks/useAnimais'
import { LeiteCard } from '../producaoLeite/components/leiteCard'
import { PageHeader } from '@/components/pageHeader'
import { styles } from './styles'
import GlobalArrowBackIcon from '@icons/global-arrow-back.svg'
import GlobalSearchIcon from '@icons/global-search.svg'
import PecGoutIcon from '@icons/pec-gout.svg'

export function HistoricoProducaoLeite() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: producoes = [], isLoading, isError } = useAllMilkProducoes();
  const { refreshing, onRefresh } = useRefresh();
  const { data: animals = [] } = useAnimais({ type: 'leite' });
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState<PeriodFilter>('all');

  const animalMap = useMemo(
    () => Object.fromEntries(animals.map((a) => [a.id, `${a.identification} — ${a.breed}`])),
    [animals]
  );

  const filtered = useMemo(() => {
    let result = filterByPeriodProducao(producoes, period);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((p) => (animalMap[p.animalId] ?? '').toLowerCase().includes(q));
    }
    return result;
  }, [producoes, search, period, animalMap]);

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

        <PageHeader badge="PECUÁRIA / LEITEIRO" title={"Produção\nde Leite"} subtitle="Histórico completo de produções registradas." />

        <View style={styles.filtersSection}>
          <View style={styles.searchBar}>
            <GlobalSearchIcon width={18} height={18} color="#9E9E8D" />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar por animal..."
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
              <PecGoutIcon width={36} height={36} color="#C0C9BE" />
              <Text style={styles.emptyText}>
                {producoes.length === 0
                  ? 'Nenhuma produção registrada ainda.'
                  : 'Nenhuma produção encontrada para os filtros aplicados.'}
              </Text>
            </View>
          ) : (
            filtered.map((p) => (
              <LeiteCard key={p.id} item={p} animalLabel={animalMap[p.animalId]} />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}