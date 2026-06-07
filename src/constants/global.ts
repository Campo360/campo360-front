import { PeriodFilter } from "@/components/types/filterChipsTypes"

export const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

export const PERIOD_CHIPS: { key: PeriodFilter; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'month', label: 'Este mês' },
  { key: '3months', label: '3 meses' },
  { key: 'year', label: 'Este ano' },
];