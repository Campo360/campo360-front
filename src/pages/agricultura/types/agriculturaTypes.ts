import { createEditCulturaSchema } from "@/schemas/agriculturaSchemas"
import { RootStackParamList } from "@/components/tabBar/types/tabBarTypes"
import { CULTURE_TYPES } from "@/constants/agricultura"
import { RouteProp } from "@react-navigation/native"
import * as yup from 'yup'

export type CultureStatus = 'ativa' | 'em_colheita' | 'colhida';
export type CultureType = 'graos' | 'hortalicas' | 'fruticultura';
export type StatusFilter = 'all' | 'active' | 'harvest';

export interface Culture {
  id: number;
  cultureName: string;
  area: number;
  plantingDate: string | null;
  harvestDays: number | null;
  estimatedHarvestDate: string | null;
  status: CultureStatus;
  cultureType: CultureType | null;
  harvestDate: string | null;
};

export type StatusInfo = {
  label: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  borderColor: string;
  progressColor: string;
  percentColor: string;
};

export type EditarCulturaRoute = RouteProp<RootStackParamList, 'EditarCultura'>;
export type CultureTypeLabel = (typeof CULTURE_TYPES)[number];

export type CreateEditCulturaFormData = yup.InferType<typeof createEditCulturaSchema>;

export interface CreateCulturaPayload {
  cultureName: string;
  area: number;
  plantingDate: string;
  harvestDays: number;
  status: 'ativa';
  cultureType: 'graos' | 'hortalicas' | 'fruticultura';
}