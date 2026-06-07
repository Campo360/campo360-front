import { AnimalStatus, AnimalType, Category, Tab } from "@/pages/pecuaria/types/pecuariaTypes"
import { SvgComponent } from "@/components/types/svgTypes"
import PecWaterFullIcon from '@icons/pec-water-full.svg'
import PecuariaIcon from '@icons/nav-pecuaria.svg'
import PecEggIcon from '@icons/pec-egg.svg'

export const BREEDS = [
  'Nelore', 'Angus', 'Tabapuã', 'Brahman', 'Hereford', 'Senepol',
  'Limousin', 'Simental', 'Charolês', 'Girolando', 'Holandesa', 'Jersey',
  'Gir Leiteiro', 'Outra',
];

export const POULTRY_BREEDS = [
  'Caipira', 'Frango de Corte', 'Isa Brown', 'Leghorn Branca',
  'Rhode Island Red', 'Plymouth Rock Barrada', 'Sussex', 'Wyandotte',
  'Marans', 'Orpington', 'Araucana', 'Galinha d\'Angola', 'Peru', 'Outra',
];

export const VACCINE_TYPES = [
  'Febre Aftosa',
  'Brucelose',
  'Raiva',
  'Clostridiose',
  'IBR/BVD',
  'Leptospirose',
  'Carbúnculo',
  'Mastite',
  'Outra',
] as const;

export const ANIMAL_TYPES: { key: AnimalType; label: string; Icon: SvgComponent }[] = [
  { key: 'corte', label: 'Gado de Corte', Icon: PecuariaIcon },
  { key: 'leite', label: 'Gado Leiteiro', Icon: PecWaterFullIcon },
  { key: 'galinha', label: 'Aves', Icon: PecEggIcon },
];

export const STATUS_INFO: Record<AnimalStatus | string, { label: string; bg: string; text: string }> = {
  ativo: { label: 'Ativo', bg: '#DCFCE7', text: '#166534' },
  vendido: { label: 'Vendido', bg: '#DBEAFE', text: '#1D4ED8' },
  abatido: { label: 'Abatido', bg: '#F3F4F6', text: '#374151' },
  morto: { label: 'Morto', bg: '#FEE2E2', text: '#B91C1C' },
};

export const STATUS_INFO_BORDER: Record<AnimalStatus, { label: string; bg: string; text: string; border: string }> = {
  ativo: { label: 'Ativo', bg: '#DCFCE7', text: '#166534', border: '#86EFAC' },
  vendido: { label: 'Vendido', bg: '#DBEAFE', text: '#1D4ED8', border: '#93C5FD' },
  abatido: { label: 'Abatido', bg: '#F3F4F6', text: '#374151', border: '#D1D5DB' },
  morto: { label: 'Morto', bg: '#FEE2E2', text: '#B91C1C', border: '#FCA5A5' },
};

export const PECUARIA_TABS: { key: Tab; label: string }[] = [
  { key: 'rebanho', label: 'Rebanho' },
  { key: 'ovos', label: 'Prod. Ovos' },
  { key: 'leite', label: 'Prod. Leite' },
];

export const ANIMAL_STATUS_INFO: Record<AnimalStatus, { label: string; bg: string; text: string; border: string }> = {
  ativo: { label: 'Ativo', bg: '#DCFCE7', text: '#166534', border: '#86EFAC' },
  vendido: { label: 'Vendido', bg: '#DBEAFE', text: '#1D4ED8', border: '#93C5FD' },
  abatido: { label: 'Abatido', bg: '#F3F4F6', text: '#374151', border: '#D1D5DB' },
  morto: { label: 'Morto', bg: '#FEE2E2', text: '#B91C1C', border: '#FCA5A5' },
};

export const CATEGORY_CHIPS: { key: Category; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'corte', label: 'Gado de Corte' },
  { key: 'leite', label: 'Gado de Leite' },
  { key: 'galinha', label: 'Aves' },
];