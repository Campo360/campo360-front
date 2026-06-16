import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native'
import { useRefresh } from '@/hooks/useRefresh'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useState, useMemo } from 'react'
import { CATEGORY_CHIPS } from '@/constants/pecuaria'
import type { Category } from '../../types/pecuariaTypes'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '../../../../components/screenHeader'
import { typeLabelFor } from '@/utils/formatters'
import { FilterChips } from '../../../../components/filterChips'
import { useAnimais } from '../../hooks/useAnimais'
import { AnimalCard } from './components/animalCard'
import { PageHeader } from '@/components/pageHeader'
import { styles } from './styles'
import GlobalSearchIcon from '@icons/global-search.svg'
import GlobalAddIcon from '@icons/global-add.svg'
import PecuariaIcon from '@icons/nav-pecuaria.svg'

export function ListaAnimais() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: animals = [], isLoading, isError } = useAnimais();
  const { refreshing, onRefresh } = useRefresh();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category>('all');

  const filtered = useMemo(() => {
    let result = animals.filter((a) => a.status !== 'abatido');
    if (category !== 'all') {
      result = result.filter((a) => a.type === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (a) =>
          a.identification.toLowerCase().includes(q) ||
          a.breed.toLowerCase().includes(q) ||
          typeLabelFor(a.type).toLowerCase().includes(q)
      );
    }
    return result;
  }, [animals, search, category]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}
      >
        <ScreenHeader />

        <PageHeader badge="PECUÁRIA" title="Lista de Animais" subtitle="Encontre aqui as informações dos animais ativos da sua fazenda." />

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

          <FilterChips chips={CATEGORY_CHIPS} value={category} onChange={setCategory} scrollable />
        </View>

        <View style={styles.listSection}>
          {isLoading ? (
            <ActivityIndicator color="#1E5631" />
          ) : isError ? (
            <Text style={styles.errorText}>Falha ao carregar animais.</Text>
          ) : filtered.length === 0 ? (
            <View style={styles.emptyState}>
              <PecuariaIcon width={36} height={36} color="#C0C9BE" />
              <Text style={styles.emptyText}>
                {animals.length === 0
                  ? 'Nenhum animal cadastrado.'
                  : 'Nenhum animal encontrado para os filtros aplicados.'}
              </Text>
            </View>
          ) : (
            filtered.map((animal) => <AnimalCard key={animal.id} animal={animal} />)
          )}
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CadastrarAnimal')}
        activeOpacity={0.85}
      >
        <GlobalAddIcon width={28} height={28} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}