import React, { useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, CommonActions } from '@react-navigation/native';

import { AuthContext } from '../../context/AuthContext/AuthContext';
import { useDashboard } from './hooks/useDashboard';
import { styles } from './styles';
import type { SummaryCardProps, ActivityCardProps, Culture } from './types';
import MaquinariosIcon from '../../../assets/icons/nav-maquinarios.svg';
import PecuariaIcon from '../../../assets/icons/nav-pecuaria.svg';
import EggIcon from '../../../assets/icons/egg.svg';
import FieldAreaSvg from '../../../assets/field-area.svg';

function SummaryCard({ icon, badge, badgeType, value, label }: SummaryCardProps) {
  const isGreen = badgeType === 'green';
  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.cardIconBg}>
          {icon}
        </View>
        <View style={[styles.cardBadge, isGreen ? styles.cardBadgeGreen : styles.cardBadgeNeutral]}>
          <Text style={[styles.cardBadgeText, isGreen ? styles.cardBadgeTextGreen : styles.cardBadgeTextNeutral]}>
            {badge}
          </Text>
        </View>
      </View>
      <View>
        <Text style={styles.cardValue}>{value}</Text>
        <Text style={styles.cardLabel}>{label}</Text>
      </View>
    </View>
  );
}

function ActivityCard({ title, subtitle, timeLabel }: ActivityCardProps) {
  return (
    <View style={styles.activityCard}>
      <View style={styles.activityInfo}>
        <Text style={styles.activityTitle} numberOfLines={2}>{title}</Text>
        <Text style={styles.activityLocation}>{subtitle}</Text>
      </View>
      <View style={styles.activityTimeBadge}>
        <Text style={styles.activityTimeText}>{timeLabel}</Text>
      </View>
    </View>
  );
}

const MONTHS = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];

function parseLocalDate(isoString: string): Date {
  const [y, m, d] = isoString.split('T')[0].split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatHarvestDate(estimatedHarvestDate: string | null): string {
  if (!estimatedHarvestDate) return 'A definir';
  const harvest = parseLocalDate(estimatedHarvestDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.ceil((harvest.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0) return 'Em colheita';
  if (diff === 0) return 'HOJE';
  if (diff === 1) return 'AMANHÃ';
  return `${harvest.getDate()} ${MONTHS[harvest.getMonth()]} ${harvest.getFullYear()}`;
}

export function PainelGeral() {
  const { logout, auth } = useContext(AuthContext);
  const { data: summary, isLoading, isError } = useDashboard();
  const navigation = useNavigation();

  async function handleLogout() {
    await logout();
    navigation.getParent()?.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: 'Authentication' }] })
    );
  }
  const profileType = auth?.user?.profileType;
  const showAgricultura = profileType === 0 || profileType === 2;
  const showPecuaria = profileType === 1 || profileType === 2;

  const nextHarvests: Culture[] = summary?.cultures?.nextHarvests ?? [];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <View style={styles.headerBrand}>
          <MaquinariosIcon width={22} height={22} color="#003E1C" />
          <Text style={styles.headerTitle}>Campo360</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color="#003E1C" />
        </TouchableOpacity>
      </View>

      {isLoading ? (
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
        >
          <View style={styles.hero}>
            <Text style={styles.heroTitle}>Painel Geral</Text>
            <Text style={styles.heroSubtitle}>
              Visão consolidada da sua propriedade hoje
            </Text>
          </View>

          <View style={styles.sectionCards}>
            {showAgricultura && (
              <SummaryCard
                icon={<MaquinariosIcon width={30} height={30} color="#A8D4B5" />}
                badge="Ativas"
                badgeType="green"
                value={String(summary?.cultures?.active ?? 0)}
                label="Culturas"
              />
            )}
            {showPecuaria && (
              <SummaryCard
                icon={<PecuariaIcon width={28} height={28} color="#A8D4B5" />}
                badge="Total"
                badgeType="neutral"
                value={String(summary?.animals?.active ?? 0)}
                label="Animais"
              />
            )}
            {showPecuaria && (
              <SummaryCard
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
              <TouchableOpacity>
                <Text style={styles.activitiesLink}>Ver Agenda →</Text>
              </TouchableOpacity>
            </View>

            {nextHarvests.length === 0 ? (
              <View style={styles.emptyActivities}>
                <Text style={styles.emptyActivitiesText}>Nenhuma atividade pendente.</Text>
              </View>
            ) : (
              nextHarvests.map((culture) => (
                <ActivityCard
                  key={culture.id}
                  title={`Colheita prevista: ${culture.cultureName}`}
                  subtitle={`${culture.area} ha plantados`}
                  timeLabel={formatHarvestDate(culture.estimatedHarvestDate)}
                />
              ))
            )}
          </View>

          <View style={styles.editorial}>
            <FieldAreaSvg
              width="100%"
              height="100%"
              style={styles.editorialBg}
              preserveAspectRatio="xMidYMid slice"
            />
            <View style={styles.editorialBadge}>
              <Text style={styles.editorialBadgeText}>Relatório Mensal</Text>
            </View>
            <Text style={styles.editorialTitle}>
              Acompanhe sua{'\n'}produtividade{'\n'}em tempo real.
            </Text>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
