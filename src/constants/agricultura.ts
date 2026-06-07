import { CultureType, StatusFilter } from "@/pages/agricultura/types/agriculturaTypes"
import { SvgComponent } from "@/components/types/svgTypes"
import AgroPottedPlantIcon from '@icons/agro-potted-plant.svg'
import AgroNutritionIcon from '@icons/agro-nutrition.svg'
import AgroEcoIcon from '@icons/agro-eco.svg'

export const CULTURE_TYPE_ICON: Record<CultureType, SvgComponent> = {
  graos: AgroPottedPlantIcon,
  hortalicas: AgroEcoIcon,
  fruticultura: AgroNutritionIcon,
};

export const CULTURE_TYPES = ['Grãos', 'Hortaliças', 'Fruticultura'] as const;

export const STATUS_CHIPS: { key: StatusFilter; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'active', label: 'Ativo' },
  { key: 'harvest', label: 'Em Colheita' },
];