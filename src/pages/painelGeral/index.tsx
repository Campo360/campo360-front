import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '@/components/tabBar/types/tabBarTypes'
import { formatHarvestDate } from '@/utils/formatters'
import { HeroImageCard } from '@/components/heroImageCard'
import { AtividadeCard } from './components/atividadeCard'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRefresh } from '@/hooks/useRefresh'
import { useDashboard } from './hooks/useDashboard'
import type { Culture } from './types/painelGeralTypes'
import { AuthContext } from '../../context/AuthContext/AuthContext'
import { SumarioCard } from './components/sumarioCard'
import { BrandHeader } from '../../components/brandHeader'
import { useContext } from 'react'
import { StatusBar } from 'expo-status-bar'
import { styles } from './styles'
import AgriculturaIcon from '@icons/nav-agricultura.svg'
import PecuariaIcon from '@icons/nav-pecuaria.svg'
import EggIcon from '@icons/pec-egg.svg'

const fieldAreaImg = require('@assets/field-area.jpg');

export function PainelGeral() {
  const { auth } = useContext(AuthContext);
  const { data: summary, isLoading, isError } = useDashboard();
  const { refreshing, onRefresh } = useRefresh();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const profileType = auth?.user?.profileType;
  const showAgricultura = profileType === 0 || profileType === 2;
  const showPecuaria = profileType === 1 || profileType === 2;

  const nextHarvests: Culture[] = summary?.cultures?.nextHarvests ?? [];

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
          <Text style={styles.loadingText}>Falha ao carregar dados.</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}
        >
          <View style={styles.hero}>
            <Text style={styles.heroTitle}>Painel Geral</Text>
            <Text style={styles.heroSubtitle}>
              Visão consolidada da sua propriedade hoje
            </Text>
          </View>

          <View style={styles.sectionCards}>
            {showAgricultura && (
              <SumarioCard
                icon={<AgriculturaIcon width={26} height={26} color="#A8D4B5" />}
                badge="Ativas"
                badgeType="green"
                value={String(summary?.cultures?.active ?? 0)}
                label="Culturas"
              />
            )}
            {showPecuaria && (
              <SumarioCard
                icon={<PecuariaIcon width={26} height={26} color="#A8D4B5" />}
                badge="Total"
                badgeType="neutral"
                value={String(summary?.animals?.active ?? 0)}
                label="Animais"
              />
            )}
            {showPecuaria && (
              <SumarioCard
                icon={<EggIcon width={24} height={24} color="#A8D4B5" />}
                badge="Hoje"
                badgeType="green"
                value={(summary?.eggs?.today ?? 0).toLocaleString('pt-BR')}
                label="Ovos Colhidos"
              />
            )}
          </View>

          <View style={styles.sectionActivities}>
            <View style={styles.activitiesHeader}>
              <Text style={styles.activitiesTitle}>{'Atividades\nPendentes'}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Agenda')}>
                <Text style={styles.activitiesLink}>Ver Agenda →</Text>
              </TouchableOpacity>
            </View>

            {nextHarvests.length === 0 ? (
              <View style={styles.emptyActivities}>
                <Text style={styles.emptyActivitiesText}>Nenhuma atividade pendente.</Text>
              </View>
            ) : (
              nextHarvests.slice(0, 3).map((culture) => (
                <AtividadeCard
                  key={culture.id}
                  title={`Colheita prevista: ${culture.cultureName}`}
                  subtitle={`${culture.area} ha plantados`}
                  timeLabel={formatHarvestDate(culture.estimatedHarvestDate)}
                />
              ))
            )}
          </View>

          <HeroImageCard source={fieldAreaImg} height={200} gap={12} style={{ marginTop: 32 }}>
            <View style={styles.editorialBadge}>
              <Text style={styles.editorialBadgeText}>Relatório Mensal</Text>
            </View>
            <Text style={styles.editorialTitle}>
              Acompanhe sua{'\n'}produtividade{'\n'}em tempo real.
            </Text>
          </HeroImageCard>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}