import {
  View,
  Text,
  TextInput,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
} from 'react-native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useMemo, useState, useCallback } from 'react'
import type { TypeFilter, StatusFilter } from './types/maquinariosTypes'
import { STATUS_CHIPS, TYPE_CHIPS } from '@/constants/maquinario'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { useFocusEffect } from '@react-navigation/native'
import { useQueryClient } from '@tanstack/react-query'
import { MaquinarioCard } from './components/maquinarioCard'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FilterChips } from '@/components/filterChips'
import { BrandHeader } from '@/components/brandHeader'
import { useRefresh } from '@/hooks/useRefresh'
import { useMaquinas } from './hooks/useMaquinas'
import { PageHeader } from '@/components/pageHeader'
import { StatusBar } from 'expo-status-bar'
import { styles } from './styles'
import GlobalSearchIcon from '@icons/global-search.svg'
import MaquinariosIcon from '@icons/nav-maquinarios.svg'
import GlobalAddIcon from '@icons/global-add.svg'

export function Maquinarios() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const { data: machines = [], isLoading, isError } = useMaquinas()
  const queryClient = useQueryClient()
  const { refreshing, onRefresh } = useRefresh()

  useFocusEffect(useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['maquinas'] })
  }, [queryClient]))

  const [typeFilter, setTypeFilter] = useState<TypeFilter>('todos')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todos')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    return machines.filter((m) => {
      const matchesType = typeFilter === 'todos' || m.type === typeFilter
      const matchesStatus = statusFilter === 'todos' || m.status === statusFilter
      const matchesSearch =
        !searchQuery.trim() || m.name.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesType && matchesStatus && matchesSearch
    })
  }, [machines, typeFilter, statusFilter, searchQuery])

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <BrandHeader />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}>
        <PageHeader
          title="Maquinários"
          subtitle="Acompanhe o inventário e o estado da sua frota"
        />

        <View style={styles.searchWrapper}>
          <GlobalSearchIcon width={18} height={18} color="#9E9E8D" />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por nome..."
            placeholderTextColor="#9E9E8D"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
        </View>

        <View style={styles.filtersBlock}>
          <FilterChips
            label="TIPO"
            chips={TYPE_CHIPS}
            value={typeFilter}
            onChange={setTypeFilter}
            scrollable
          />
          <FilterChips
            label="STATUS"
            chips={STATUS_CHIPS}
            value={statusFilter}
            onChange={setStatusFilter}
            scrollable
          />
        </View>

        {isLoading ? (
          <View style={styles.centered}>
            <ActivityIndicator color="#1E5631" size="large" />
          </View>
        ) : isError ? (
          <View style={styles.centered}>
            <Text style={styles.errorText}>Falha ao carregar maquinários.</Text>
          </View>
        ) : filtered.length === 0 ? (
          <View style={styles.emptyState}>
            <MaquinariosIcon width={40} height={40} color="#C0C9BE" />
            <Text style={styles.emptyText}>
              {machines.length === 0
                ? 'Nenhum maquinário cadastrado.'
                : 'Nenhum resultado para os filtros selecionados.'}
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {filtered.map((machine) => (
              <MaquinarioCard
                key={machine.id}
                machine={machine}
                onPress={() => navigation.navigate('DetalhesMaquinario', { machineId: machine.id })}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('CadastrarMaquinario')}
      >
        <GlobalAddIcon width={28} height={28} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  )
}