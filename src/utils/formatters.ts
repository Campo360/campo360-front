import { AnimalType } from "@/pages/pecuaria/types/pecuariaTypes"
import { MONTHS } from "@/constants/global"

export function parseLocalDate(iso: string): Date {
  const [y, m, d] = iso.split('T')[0].split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function parseProductionDate(raw: string): Date {
  const datePart = raw.split('T')[0].split(' ')[0];
  const [y, m, d] = datePart.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function formatRelativeProductionDate(raw: string): string {
  const d = parseProductionDate(raw);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return 'Hoje';
  if (d.toDateString() === yesterday.toDateString()) return 'Ontem';
  return `${d.getDate()} de ${MONTHS[d.getMonth()]}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatHarvestDate(date: string | null): string {
  if (!date) return 'A definir';
  const d = parseLocalDate(date);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatShortDate(date: Date | string): string {
  const d = typeof date === 'string' ? parseLocalDate(date) : date;
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export function formatRelativeDate(iso: string): string {
  const d = parseLocalDate(iso);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return 'Hoje';
  if (d.toDateString() === yesterday.toDateString()) return 'Ontem';
  return `${d.getDate()} de ${MONTHS[d.getMonth()]}`;
}

export function formatHarvestDateDisplay(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function maskDate(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

export function parseDateBR(value: string): string {
  const [day, month, year] = value.split('/');
  if (!day || !month || !year) return value;
  const fullYear = year.length === 2 ? `20${year}` : year;
  return `${fullYear}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}

export function isoToBR(iso: string | Date | null): string {
  if (!iso) return '';
  const date = iso instanceof Date
    ? `${iso.getFullYear()}-${String(iso.getMonth() + 1).padStart(2, '0')}-${String(iso.getDate()).padStart(2, '0')}`
    : iso.split('T')[0];
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
}

export function formatFullDate(iso: string): string {
  const d = parseLocalDate(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatMonth(iso: string): string {
  const d = new Date(iso);
  return MONTHS[d.getMonth()];
}

export function dayOfWeek(dateStr: string): string {
  const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const [y, m, d] = dateStr.split('-').map(Number);
  return days[new Date(y, m - 1, d).getDay()];
}

export function calcAge(birthDate: string | null): string {
  if (!birthDate) return '—';
  const birth = new Date(birthDate);
  const now = new Date();
  const years = Math.floor((now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
  if (years >= 1) return `${years} ano${years > 1 ? 's' : ''}`;
  const months = Math.floor((now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24 * 30.44));
  return `${months} ${months !== 1 ? 'meses' : 'mês'}`;
}

export function typeLabelFor(type: AnimalType): string {
  if (type === 'corte') return 'Gado de Corte';
  if (type === 'leite') return 'Gado de Leite';
  return 'Aves';
}

export function formatMonthYear(iso: string): string {
  const d = parseLocalDate(iso);
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatDaysUntilMaintenance(iso: string): string {
  const d = parseLocalDate(iso);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.round((d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'Em revisão';
  return `Revisão ${diffDays}d`;
}

export function weatherCondition(code: number): string {
  if (code === 0) return 'Céu limpo';
  if (code <= 2) return 'Parcialmente nublado';
  if (code === 3) return 'Nublado';
  if (code <= 48) return 'Névoa';
  if (code <= 55) return 'Garoa';
  if (code <= 67) return 'Chuva';
  if (code <= 77) return 'Neve';
  if (code <= 82) return 'Pancadas de chuva';
  if (code <= 86) return 'Neve moderada';
  return 'Tempestade';
}