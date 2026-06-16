import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native'
import { useRefresh } from '@/hooks/useRefresh'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { filterByPeriodCulture } from '@/utils/general'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { formatHarvestDate } from '@/utils/formatters'
import { useState, useMemo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { PeriodFilter } from '@/components/types/filterChipsTypes'
import { SafeAreaView } from 'react-native-safe-area-context'
import { PERIOD_CHIPS } from '@/constants/global'
import { useCulturas } from '../../../agricultura/hooks/useCulturas'
import { FilterChips } from '../../../../components/filterChips'
import { PageHeader } from '@/components/pageHeader'
import { styles } from './styles'
import GlobalArrowBackIcon from '@icons/global-arrow-back.svg'
import GlobalSearchIcon from '@icons/global-search.svg'

export function Agenda() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: cultures = [], isLoading, isError } = useCulturas();
  const { refreshing, onRefresh } = useRefresh();

  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState<PeriodFilter>('all');

  const filtered = useMemo(() => {
    let result = filterByPeriodCulture(cultures, period);
    if (search.trim()) {
      result = result.filter((c) =>
        c.cultureName.toLowerCase().includes(search.toLowerCase())
      );
    }
    return result;
  }, [cultures, search, period]);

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

        <PageHeader badge="ATIVIDADES" title="Agenda" subtitle="Verifique aqui a sua agenda completa." />

        <View style={styles.filtersSection}>
          <View style={styles.searchBar}>
            <GlobalSearchIcon width={18} height={18} color="#9E9E8D" />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar atividade..."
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
            <Text style={styles.errorText}>Falha ao carregar atividades.</Text>
          ) : filtered.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                {cultures.length === 0
                  ? 'Nenhuma atividade cadastrada.'
                  : 'Nenhuma atividade encontrada para os filtros aplicados.'}
              </Text>
            </View>
          ) : (
            filtered.map((culture) => (
              <View key={culture.id} style={styles.activityCard}>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>
                    Colheita prevista: {culture.cultureName}
                  </Text>
                  <Text style={styles.activitySubtitle}>
                    {culture.area} ha plantados
                  </Text>
                </View>
                <View style={styles.activityDateBadge}>
                  <Text style={styles.activityDateText}>
                    {formatHarvestDate(culture.estimatedHarvestDate)}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}