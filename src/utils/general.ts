import { formatShortDate, parseLocalDate, parseProductionDate } from "./formatters"
import { Culture, StatusInfo } from "@/pages/agricultura/types/agriculturaTypes"
import { Animal, Vaccine } from "@/pages/pecuaria/types/pecuariaTypes"
import { DailyForecast } from "@/pages/clima/types/climaTypes"
import { PeriodFilter } from "@/components/types/filterChipsTypes"
import { MONTHS } from "@/constants/global"

export function filterByPeriodCulture(cultures: Culture[], period: PeriodFilter): Culture[] {
  if (period === 'all') return cultures;
  const now = new Date();
  return cultures.filter((c) => {
    if (!c.estimatedHarvestDate) return false;
    const date = parseProductionDate(c.estimatedHarvestDate);
    if (isNaN(date.getTime())) return false;
    if (period === 'month') return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    if (period === '3months') { const limit = new Date(now); limit.setMonth(limit.getMonth() + 3); return date <= limit && date >= now; }
    if (period === 'year') return date.getFullYear() === now.getFullYear();
    return true;
  });
}

export function filterByPeriodAnimal(animals: Animal[], period: PeriodFilter): Animal[] {
  if (period === 'all') return animals;
  const now = new Date();
  return animals.filter((a) => {
    if (!a.slaughterDate) return false;
    const date = parseProductionDate(a.slaughterDate);
    if (isNaN(date.getTime())) return false;
    if (period === 'month') return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    if (period === '3months') { const limit = new Date(now); limit.setMonth(limit.getMonth() - 3); return date >= limit; }
    if (period === 'year') return date.getFullYear() === now.getFullYear();
    return true;
  });
}

export function filterByPeriodProducao<T extends { productionDate: string }>(items: T[], period: PeriodFilter): T[] {
  if (period === 'all') return items;
  const now = new Date();
  return items.filter((item) => {
    if (!item.productionDate) return false;
    const date = parseProductionDate(item.productionDate);
    if (isNaN(date.getTime())) return false;
    if (period === 'month') return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    if (period === '3months') { const limit = new Date(now); limit.setMonth(limit.getMonth() - 3); return date >= limit; }
    if (period === 'year') return date.getFullYear() === now.getFullYear();
    return true;
  });
}

export function filterByPeriodVaccines(vaccines: Vaccine[], period: PeriodFilter): Vaccine[] {
  if (period === 'all') return vaccines;
  const now = new Date();
  return vaccines.filter((v) => {
    const date = parseProductionDate(v.applicationDate);
    if (isNaN(date.getTime())) return false;
    if (period === 'month') return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    if (period === '3months') { const limit = new Date(now); limit.setMonth(limit.getMonth() - 3); return date >= limit; }
    if (period === 'year') return date.getFullYear() === now.getFullYear();
    return true;
  });
}

export function formatHarvestDate(estimatedHarvestDate: string | null): string {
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

export function getHarvestInfo(estimatedHarvestDate: string | null): { label: string; isOverdue: boolean; isToday: boolean } {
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

export function getHarvestLabel(estimatedHarvestDate: string | null): string {
  if (!estimatedHarvestDate) return 'Data a definir';
  const harvest = parseLocalDate(estimatedHarvestDate);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const diff = Math.ceil((harvest.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const label = `${harvest.getDate()} ${MONTHS[harvest.getMonth()]}`;
  if (diff < 0) return `Colheita prevista: ${label}`;
  if (diff === 0) return 'Colheita prevista: Hoje';
  if (diff === 1) return 'Colheita prevista: Amanhã';
  return `Colheita prevista: ${label}`;
}

export function isHarvestReady(culture: Culture): boolean {
  if (!culture.estimatedHarvestDate) return false;
  const harvest = parseLocalDate(culture.estimatedHarvestDate);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return harvest <= today;
}

export function getStatusInfo(culture: Culture, progress: number) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const isOverdue = (() => {
    if (!culture.estimatedHarvestDate) return false;
    const harvest = parseLocalDate(culture.estimatedHarvestDate);
    return harvest < today && culture.status !== 'colhida';
  })();
  const isToday = (() => {
    if (!culture.estimatedHarvestDate) return false;
    const harvest = parseLocalDate(culture.estimatedHarvestDate);
    return harvest.toDateString() === today.toDateString();
  })();

  if (culture.status === 'colhida') return { isOverdue, isToday, label: 'Colheita Realizada', badgeBg: '#DBEAFE', badgeText: '#1D4ED8', badgeBorder: '#93C5FD', borderColor: '#3B82F6', progressColor: '#3B82F6', percentColor: '#1D4ED8' };
  if (isOverdue) return { isOverdue, isToday, label: 'Colheita em Atraso', badgeBg: '#FFEBEE', badgeText: '#C62828', badgeBorder: '#EF9A9A', borderColor: '#D32F2F', progressColor: '#D32F2F', percentColor: '#D32F2F' };
  if (isToday || culture.status === 'em_colheita') return { isOverdue, isToday, label: 'Pronta para Colheita', badgeBg: '#91F78E', badgeText: '#00731E', badgeBorder: '#006E1C', borderColor: '#006E1C', progressColor: '#003E1C', percentColor: '#003E1C' };
  if (progress < 15) return { isOverdue, isToday, label: 'Plantio Recente', badgeBg: '#E5E3D4', badgeText: '#414941', badgeBorder: '#C0C9BE', borderColor: '#C0C9BE', progressColor: '#C0C9BE', percentColor: '#717970' };
  return { isOverdue, isToday, label: 'Em Crescimento', badgeBg: '#91F78E', badgeText: '#00731E', badgeBorder: '#003E1C', borderColor: '#003E1C', progressColor: '#1E5631', percentColor: '#003E1C' };
}

export function computeProgress(culture: Culture): number {
  if (culture.status === 'colhida') return 100;
  if (!culture.plantingDate || !culture.estimatedHarvestDate) return 0;
  const planting = parseLocalDate(culture.plantingDate);
  const harvest = parseLocalDate(culture.estimatedHarvestDate);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const totalMs = harvest.getTime() - planting.getTime();
  if (totalMs <= 0) return 100;
  const elapsedMs = today.getTime() - planting.getTime();
  return Math.min(Math.max(Math.round((elapsedMs / totalMs) * 100), 0), 100);
}

export function getCultureStatusInfo(culture: Culture, progress: number, isOverdue: boolean, isToday: boolean): StatusInfo {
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

export function weatherCircleBg(code: number): string {
  if (code === 0) return '#C8E6C9';
  if (code <= 3) return '#388E3C';
  if (code <= 48) return '#ECEFF1';
  if (code <= 82) return '#FFEBEE';
  if (code <= 86) return '#E3F2FD';
  return '#FFEBEE';
}

export function weatherIconColor(code: number): string {
  if (code === 0) return '#1B5E20';
  if (code <= 3) return '#FFFFFF';
  if (code <= 48) return '#546E7A';
  if (code <= 82) return '#7B1818';
  if (code <= 86) return '#0D47A1';
  return '#7B1818';
}

export function getAlert(daily: DailyForecast[]): string | null {
  if (!daily.length) return null;
  const tomorrow = daily[0];
  const dayAfter = daily[1];

  if (tomorrow.weatherCode >= 95) {
    return 'Tempestade prevista para amanhã. Recolha equipamentos e proteja os animais.';
  }
  if (tomorrow.precipitationSum > 15) {
    return 'Chuvas intensas previstas para amanhã. Evite aplicação de defensivos.';
  }
  if (dayAfter && dayAfter.precipitationSum > 20) {
    return 'Chuvas intensas nos próximos dias. Planeje suas atividades com antecedência.';
  }
  return null;
}

export function getInitials(fullName: string | null): string {
  if (!fullName) return '?'
  const parts = fullName.trim().split(' ').filter(Boolean)
  if (parts.length === 1) return parts[0][0].toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}