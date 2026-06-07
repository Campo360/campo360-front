import { CultureTypeLabel } from "@/pages/agricultura/types/agriculturaTypes"

export const CULTURE_TYPE_MAP: Record<CultureTypeLabel, 'graos' | 'hortalicas' | 'fruticultura'> = {
  'Grãos': 'graos',
  'Hortaliças': 'hortalicas',
  'Fruticultura': 'fruticultura',
};

export const CULTURE_TYPE_REVERSE: Record<string, CultureTypeLabel> = {
  graos: 'Grãos',
  hortalicas: 'Hortaliças',
  fruticultura: 'Fruticultura',
};