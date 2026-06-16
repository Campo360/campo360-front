import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native'
import { useRefresh } from '@/hooks/useRefresh'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { HistoricoVacinacaoRoute } from '../../types/pecuariaTypes'
import { useNavigation, useRoute } from '@react-navigation/native'
import { filterByPeriodVaccines } from '@/utils/general'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useState, useMemo } from 'react'
import { formatFullDate } from '@/utils/formatters'
import { PeriodFilter } from '../../../../components/types/filterChipsTypes'
import { SafeAreaView } from 'react-native-safe-area-context'
import { PERIOD_CHIPS } from '@/constants/global'
import { useVaccines } from '../../hooks/useVaccines'
import { FilterChips } from '../../../../components/filterChips'
import { PageHeader } from '@/components/pageHeader'
import { styles } from './styles'
import GlobalArrowBackIcon from '@icons/global-arrow-back.svg'
import GlobalSearchIcon from '@icons/global-search.svg'
import PecVaccinesIcon from '@icons/pec-vaccines.svg'
import GlobalEditIcon from '@icons/global-edit.svg'

export function HistoricoVacinacao() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<HistoricoVacinacaoRoute>();
  const { animalId, identification } = route.params;

  const { data: vaccines = [], isLoading, isError } = useVaccines(animalId);
  const { refreshing, onRefresh } = useRefresh();
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState<PeriodFilter>('all');

  const filtered = useMemo(() => {
    let result = filterByPeriodVaccines(vaccines, period);
    if (search.trim()) {
      result = result.filter((v) =>
        v.vaccineType.toLowerCase().includes(search.toLowerCase())
      );
    }
    return result;
  }, [vaccines, search, period]);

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

        <PageHeader badge="PECUÁRIA" title={"Histórico de\nVacinação"} subtitle="Verifique aqui o histórico completo de vacinação do seu animal." />

        <View style={styles.filtersSection}>
          <View style={styles.searchBar}>
            <GlobalSearchIcon width={18} height={18} color="#9E9E8D" />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar vacina..."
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
            <Text style={styles.errorText}>Falha ao carregar vacinas.</Text>
          ) : filtered.length === 0 ? (
            <View style={styles.emptyState}>
              <PecVaccinesIcon width={36} height={36} color="#C0C9BE" />
              <Text style={styles.emptyText}>
                {vaccines.length === 0
                  ? `Nenhuma vacina registrada para ${identification}.`
                  : 'Nenhuma vacina encontrada para os filtros aplicados.'}
              </Text>
            </View>
          ) : (
            filtered.map((v) => (
              <View key={v.id} style={styles.vaccineCard}>
                <View style={styles.vaccineIconBg}>
                  <PecVaccinesIcon width={20} height={20} color="#6F7A6B" />
                </View>
                <View style={styles.vaccineInfo}>
                  <Text style={styles.vaccineName}>{v.vaccineType}</Text>
                  {v.nextDoseDate && (
                    <Text style={styles.vaccineNext}>
                      Próxima: {formatFullDate(v.nextDoseDate)}
                    </Text>
                  )}
                </View>
                <Text style={styles.vaccineDate}>{formatFullDate(v.applicationDate)}</Text>
                <TouchableOpacity
                  style={styles.editCardButton}
                  onPress={() => navigation.navigate('EditarVacina', { vaccine: v, animalId })}
                  activeOpacity={0.6}
                >
                  <GlobalEditIcon width={16} height={16} color="#9E9E8D" />
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}