export type CultureStatus = 'ativa' | 'em_colheita' | 'colhida';
export type CultureType = 'graos' | 'hortalicas' | 'fruticultura';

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
}
