import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, CommonActions } from '@react-navigation/native';

import { AuthContext } from '../../context/AuthContext/AuthContext';
import { useCulturas } from './hooks/useCulturas';
import { useHarvestCultura } from './hooks/useHarvestCultura';
import { styles } from './styles';
import type { Culture } from './types';
import MaquinariosIcon from '../../../assets/icons/nav-maquinarios.svg';
import AgroEcoIcon from '../../../assets/icons/agro-eco.svg';
import AgroNutritionIcon from '../../../assets/icons/agro-nutrition.svg';
import AgroPottedPlantIcon from '../../../assets/icons/agro-potted-plant.svg';
const soybeanFieldImg = require('../../../assets/soybean-field.jpg');

import type { CultureType } from './types';
type SvgComponent = React.ComponentType<{ width: number; height: number; color: string }>;
const CULTURE_TYPE_ICON: Record<CultureType, SvgComponent> = {
  graos: AgroPottedPlantIcon,
  hortalicas: AgroEcoIcon,
  fruticultura: AgroNutritionIcon,
};

type StatusInfo = {
  label: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  borderColor: string;
  progressColor: string;
  percentColor: string;
};

function computeProgress(culture: Culture): number {
  if (culture.status === 'colhida') return 100;
  if (!culture.plantingDate || !culture.estimatedHarvestDate) return 0;
  const planting = new Date(culture.plantingDate);
  const harvest = new Date(culture.estimatedHarvestDate);
  const today = new Date();
  const totalMs = harvest.getTime() - planting.getTime();
  const elapsedMs = today.getTime() - planting.getTime();
  return Math.min(Math.max(Math.round((elapsedMs / totalMs) * 100), 0), 100);
}

const MONTHS = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];

function formatShortDate(date: Date): string {
  return `${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

function parseLocalDate(isoString: string): Date {
  const [y, m, d] = isoString.split('T')[0].split('-').map(Number);
  return new Date(y, m - 1, d);
}

function getHarvestInfo(estimatedHarvestDate: string | null): { label: string; isOverdue: boolean; isToday: boolean } {
  if (!estimatedHarvestDate) return { label: 'Data a definir', isOverdue: false, isToday: false };
  const harvest = parseLocalDate(estimatedHarvestDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.ceil((harvest.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0) return { label: `Colheita prevista: ${formatShortDate(harvest)}`, isOverdue: true, isToday: false };
  if (diff === 0) return { label: 'Colheita prevista: Hoje', isOverdue: false, isToday: true };
  if (diff === 1) return { label: 'Colheita prevista: Amanhã', isOverdue: false, isToday: false };
  return { label: `Colheita prevista: ${formatShortDate(harvest)}`, isOverdue: false, isToday: false };
}

function getStatusInfo(culture: Culture, progress: number, isOverdue: boolean, isToday: boolean): StatusInfo {
  if (culture.status === 'colhida') {
    return {
      label: 'Colheita Realizada',
      badgeBg: '#DBEAFE',
      badgeText: '#1D4ED8',
      badgeBorder: '#93C5FD',
      borderColor: '#3B82F6',
      progressColor: '#3B82F6',
      percentColor: '#1D4ED8',
    };
  }
  if (isOverdue) {
    return {
      label: 'Colheita em Atraso',
      badgeBg: '#FFEBEE',
      badgeText: '#C62828',
      badgeBorder: '#EF9A9A',
      borderColor: '#D32F2F',
      progressColor: '#D32F2F',
      percentColor: '#D32F2F',
    };
  }
  if (isToday || culture.status === 'em_colheita') {
    return {
      label: 'Pronta para Colheita',
      badgeBg: '#91F78E',
      badgeText: '#00731E',
      badgeBorder: '#006E1C',
      borderColor: '#006E1C',
      progressColor: '#003E1C',
      percentColor: '#003E1C',
    };
  }
  if (progress < 15) {
    return {
      label: 'Plantio Recente',
      badgeBg: '#E5E3D4',
      badgeText: '#414941',
      badgeBorder: '#C0C9BE',
      borderColor: '#C0C9BE',
      progressColor: '#C0C9BE',
      percentColor: '#717970',
    };
  }
  return {
    label: 'Em Crescimento',
    badgeBg: '#91F78E',
    badgeText: '#00731E',
    badgeBorder: '#003E1C',
    borderColor: '#003E1C',
    progressColor: '#1E5631',
    percentColor: '#003E1C',
  };
}

function CultureCard({ culture }: { culture: Culture }) {
  const [confirming, setConfirming] = useState(false);
  const { mutate: harvest, isPending } = useHarvestCultura();

  const progress = computeProgress(culture);
  const { label: harvestLabel, isOverdue, isToday } = getHarvestInfo(culture.estimatedHarvestDate);
  const status = getStatusInfo(culture, progress, isOverdue, isToday);
  const IconComponent = culture.cultureType ? CULTURE_TYPE_ICON[culture.cultureType] : AgroPottedPlantIcon;

  const isColhida = culture.status === 'colhida';
  const showHarvestButton = (isToday || isOverdue) && !isColhida;

  function formatHarvestDateDisplay(dateStr: string): string {
    const [y, m, d] = dateStr.split('-').map(Number);
    return `${d} ${MONTHS[m - 1]} ${y}`;
  }

  return (
    <View style={[styles.cultureCard, { borderLeftColor: status.borderColor }]}>
      <View style={styles.cultureCardTop}>
        <View style={[styles.cultureIconBg, isColhida && { backgroundColor: '#DBEAFE' }]}>
          <IconComponent width={24} height={24} color={isColhida ? '#1D4ED8' : '#003E1C'} />
        </View>
        <View style={styles.cultureInfo}>
          <Text style={styles.cultureName}>{culture.cultureName}</Text>
          <View style={[styles.cultureBadge, { backgroundColor: status.badgeBg, borderColor: status.badgeBorder }]}>
            <Text style={[styles.cultureBadgeText, { color: status.badgeText }]}>{status.label}</Text>
          </View>
        </View>
      </View>

      {isColhida ? (
        <>
          <View style={styles.cultureBottom}>
            <Text style={[styles.harvestDate, { color: '#1D4ED8' }]}>
              {culture.harvestDate ? `Colheita realizada: ${formatHarvestDateDisplay(culture.harvestDate)}` : 'Colheita realizada'}
            </Text>
            <Text style={[styles.culturePercent, { color: '#1D4ED8' }]}>100%</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '100%', backgroundColor: '#3B82F6' }]} />
          </View>
        </>
      ) : showHarvestButton ? (
        <>
          <View style={styles.cultureBottom}>
            <Text style={[styles.harvestDate, isOverdue && { color: '#D32F2F' }]}>{harvestLabel}</Text>
          </View>
          {confirming ? (
            <View style={styles.harvestConfirm}>
              <Text style={styles.harvestConfirmText}>Deseja mesmo registrar essa colheita?</Text>
              <TouchableOpacity
                style={styles.harvestConfirmButton}
                onPress={() => harvest(culture.id, { onSuccess: () => setConfirming(false) })}
                disabled={isPending}
                activeOpacity={0.85}
              >
                {isPending ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.harvestConfirmButtonText}>Registrar</Text>
                )}
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.harvestButton}
              onPress={() => setConfirming(true)}
              activeOpacity={0.8}
            >
              <Text style={styles.harvestButtonText}>Registrar Colheita</Text>
            </TouchableOpacity>
          )}
        </>
      ) : (
        <>
          <View style={styles.cultureBottom}>
            <Text style={[styles.harvestDate, isOverdue && { color: '#D32F2F' }]}>{harvestLabel}</Text>
            <Text style={[styles.culturePercent, { color: status.percentColor }]}>{progress}%</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progress}%` as any, backgroundColor: status.progressColor }]} />
          </View>
        </>
      )}
    </View>
  );
}

export function Agricultura() {
  const { logout } = useContext(AuthContext);
  const { data: cultures = [], isLoading, isError } = useCulturas();
  const navigation = useNavigation();

  async function handleLogout() {
    await logout();
    navigation.getParent()?.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: 'Authentication' }] })
    );
  }

  const avgProgress =
    cultures.length > 0
      ? Math.round(cultures.reduce((sum, c) => sum + computeProgress(c), 0) / cultures.length)
      : 0;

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
          <Text style={styles.loadingText}>Falha ao carregar culturas.</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.titleSection}>
            <Text style={styles.pageTitle}>Culturas Ativas</Text>
            <Text style={styles.pageSubtitle}>Monitore o ciclo de vida e a previsão de colheita</Text>
          </View>

          <ImageBackground
            source={soybeanFieldImg}
            style={styles.heroCard}
            imageStyle={styles.heroBgImage}
            resizeMode="cover"
          >
            <Text style={styles.heroPercent}>{avgProgress}%</Text>
            <Text style={styles.heroLabel}>Eficiência Média da Safra Atual</Text>
          </ImageBackground>

          <View style={styles.listSection}>
            <Text style={styles.sectionTitle}>Culturas Ativas</Text>

            {cultures.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>Nenhuma cultura cadastrada.</Text>
              </View>
            ) : (
              cultures.map((culture) => (
                <CultureCard key={culture.id} culture={culture} />
              ))
            )}
          </View>
        </ScrollView>
      )}

      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('RegistrarCultura' as never)}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
