import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { computeProgress } from '@/utils/general'
import { HeroImageCard } from '@/components/heroImageCard'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CulturaCard } from './components/culturaCard'
import { BrandHeader } from '../../components/brandHeader'
import { useRefresh } from '@/hooks/useRefresh'
import { useCulturas } from './hooks/useCulturas'
import { PageHeader } from '@/components/pageHeader'
import { StatusBar } from 'expo-status-bar'
import { styles } from './styles'
import AgroPottedPlantIcon from '@icons/agro-potted-plant.svg'
import GlobalAddIcon from '@icons/global-add.svg'

const soybeanFieldImg = require('@assets/soybean-field.jpg')

export function Agricultura() {
  const { data: cultures = [], isLoading, isError } = useCulturas();
  const { refreshing, onRefresh } = useRefresh();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const activeCultures = cultures.filter((c) => c.status !== 'colhida');
  const harvestedCultures = cultures.filter((c) => c.status === 'colhida');

  const avgProgress =
    activeCultures.length > 0
      ? Math.round(activeCultures.reduce((sum, c) => sum + computeProgress(c), 0) / activeCultures.length)
      : 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />

      <BrandHeader />

      {(isLoading && !refreshing) ? (
        <View style={styles.centered}>
          <ActivityIndicator color="#1E5631" />
        </View>
      ) : isError ? (
        <View style={styles.centered}>
          <Text style={styles.loadingText}>Falha ao carregar culturas.</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}
        >
          <PageHeader title="Culturas" subtitle="Acompanhe suas culturas e o histórico da safra" />

          <HeroImageCard source={soybeanFieldImg} height={192}>
            <Text style={styles.heroPercent}>{avgProgress}%</Text>
            <Text style={styles.heroLabel}>Eficiência Média da Safra Atual</Text>
          </HeroImageCard>

          <View style={styles.listSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Culturas Ativas</Text>
              <TouchableOpacity onPress={() => navigation.navigate('ListaCulturas')} activeOpacity={0.7}>
                <Text style={styles.verTodos}>Ver Todos →</Text>
              </TouchableOpacity>
            </View>

            {activeCultures.length === 0 ? (
              <View style={styles.emptyState}>
                <AgroPottedPlantIcon width={36} height={36} color="#C0C9BE" />
                <Text style={styles.emptyStateText}>Nenhuma cultura ativa.</Text>
              </View>
            ) : (
              activeCultures.slice(0, 3).map((culture) => (
                <CulturaCard key={culture.id} culture={culture} />
              ))
            )}
          </View>

          <View style={[styles.listSection, { marginTop: 8 }]}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Histórico de Colheitas</Text>
              <TouchableOpacity onPress={() => navigation.navigate('HistoricoColheitas')} activeOpacity={0.7}>
                <Text style={styles.verTodos}>Ver Todos →</Text>
              </TouchableOpacity>
            </View>

            {harvestedCultures.length === 0 ? (
              <View style={styles.emptyState}>
                <AgroPottedPlantIcon width={36} height={36} color="#C0C9BE" />
                <Text style={styles.emptyStateText}>Nenhuma colheita registrada.</Text>
              </View>
            ) : (
              harvestedCultures.slice(0, 3).map((culture) => (
                <CulturaCard key={culture.id} culture={culture} />
              ))
            )}
          </View>
        </ScrollView>
      )}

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