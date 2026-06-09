import { MaintenanceType, MaquinaStatus, MaquinaType, StatusFilter, TypeFilter } from "@/pages/maquinarios/types/maquinariosTypes"

export const TYPE_CHIPS: { key: TypeFilter; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'trator', label: 'Tratores' },
  { key: 'colheitadeira', label: 'Colheitadeiras' },
  { key: 'pulverizador', label: 'Pulverizadores' },
];

export const STATUS_CHIPS: { key: StatusFilter; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'ativo', label: 'Em Operação' },
  { key: 'manutencao', label: 'Em Manutenção' },
];

export const STATUS_INFO: Record<MaquinaStatus, { label: string; bg: string; text: string; border: string }> = {
  ativo: {
    label: 'EM OPERAÇÃO',
    bg: '#E8F5E9',
    text: '#2E7D32',
    border: '#C8E6C9',
  },
  manutencao: {
    label: 'EM MANUTENÇÃO',
    bg: '#FFEBEE',
    text: '#C62828',
    border: '#FFCDD2',
  },
};

export const SERVICES = [
  'Troca de óleo e filtros',
  'Troca de filtro de ar',
  'Lubrificação geral',
  'Calibração e ajustes',
  'Revisão preventiva',
  'Reparo hidráulico',
  'Reparo elétrico',
  'Troca de peças',
  'Revisão geral',
  'Troca de correia',
];

export const TIPOS_MANUTENCAO: { key: MaintenanceType; label: string }[] = [
  { key: 'preventiva', label: 'Preventiva' },
  { key: 'corretiva', label: 'Corretiva' },
];

export const TIPOS_MAQUINARIOS: { key: MaquinaType; label: string }[] = [
  { key: 'trator', label: 'Trator' },
  { key: 'colheitadeira', label: 'Colheitadeira' },
  { key: 'pulverizador', label: 'Pulverizador' },
];

export const ACTIVITIES = [
  { key: 'aracao', label: 'Aração' },
  { key: 'plantio', label: 'Plantio' },
  { key: 'colheita', label: 'Colheita' },
  { key: 'outro', label: 'Outro' },
];