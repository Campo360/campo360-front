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

function SummaryCard({ icon, badge, badgeType, value, label }: SummaryCardProps) {
  const isGreen = badgeType === 'green';
  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.cardIconBg}>
          <Ionicons name={icon as any} size={22} color="#8FCAFB" />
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

function formatHarvestDate(plantingDate: string | null, harvestDays: number | null): string {
  if (!plantingDate || !harvestDays) return 'A definir';
  const planting = new Date(plantingDate);
  planting.setDate(planting.getDate() + harvestDays);
  const today = new Date();
  const diff = Math.ceil((planting.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diff <= 0) return 'Em colheita';
  if (diff === 1) return 'AMANHÃ';
  return `Em ${diff} dias`;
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
          <Ionicons name="leaf" size={22} color="#003E1C" />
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
                icon="leaf-outline"
                badge="Ativas"
                badgeType="green"
                value={String(summary?.cultures?.active ?? 0)}
                label="Culturas"
              />
            )}
            {showPecuaria && (
              <SummaryCard
                icon="paw-outline"
                badge="Total"
                badgeType="neutral"
                value={String(summary?.animals?.active ?? 0)}
                label="Animais"
              />
            )}
            {showPecuaria && (
              <SummaryCard
                icon="egg-outline"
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
                  timeLabel={formatHarvestDate(culture.plantingDate, culture.harvestDays)}
                />
              ))
            )}
          </View>

          <View style={styles.editorial}>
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
