import { RootStackParamList } from "@/components/tabBar/types/tabBarTypes"
import { RouteProp } from "@react-navigation/native"

export type AnimalType = 'corte' | 'leite' | 'galinha';
export type AnimalStatus = 'ativo' | 'vendido' | 'abatido' | 'morto';
export type CoopStatus = 'ativo' | 'inativo';

export interface Animal {
  id: number;
  identification: string;
  type: AnimalType;
  breed: string;
  status: AnimalStatus;
  birthDate: string | null;
  entryDate: Date | null;
  estimatedAgeMonths: number | null;
  lot: string | null;
  notes: string | null;
  imagePath: string | null;
  image_url: string | null;
  slaughterDate: string | null;
}

export interface Weight {
  id: number;
  animalId: number;
  weighingDate: string;
  weight: number;
  notes: string | null;
}

export interface Coop {
  id: number;
  name: string;
  birdsQuantity: number;
  status: CoopStatus;
}

export interface ProducaoOvosData {
  id: number;
  lot: string;
  productionDate: string;
  eggsQuantity: number;
  brokenEggs: number;
}

export interface ProducaoLeiteData {
  id: number;
  animalId: number;
  productionDate: string;
  litersQuantity: number;
  observations: string | null;
}

export interface Vaccine {
  id: number;
  animalId: number;
  vaccineType: string;
  applicationDate: string;
  nextDoseDate: string | null;
  responsible: string | null;
  observations: string | null;
}

export type CreateEditAnimalFormData = {
  identification: string;
  breed: string;
  birthDate: string;
  entryDate?: string;
  initialWeight?: string;
  lot: string;
  notes?: string;
};

export type DetalhesAnimalRoute = RouteProp<{ DetalhesAnimal: { animalId: number } }, 'DetalhesAnimal'>;
export type EditarAnimalRoute = RouteProp<RootStackParamList, 'EditarAnimal'>;
export type HistoricoVacinacaoRoute = RouteProp<RootStackParamList, 'HistoricoVacinacao'>;
export type EditarPesoRoute = RouteProp<RootStackParamList, 'EditarPeso'>;
export type EditarVacinaRoute = RouteProp<RootStackParamList, 'EditarVacina'>;

export type Tab = 'rebanho' | 'ovos' | 'leite';

export type Category = 'all' | 'corte' | 'leite' | 'galinha';

export type RegisterWeightFormData = {
  weight: number;
  weighingDate: string;
}

export type RegisterVaccineFormData = {
  vaccineType: string;
  applicationDate: string;
};

export type RegistrarVacinaRoute = RouteProp<
  {
    RegistrarVacina: {
      animalId: number;
      identification: string;
      breed: string;
      type: string;
      status: string;
      lastVaccineType?: string;
      lastVaccineDate?: string;
    };
  },
  'RegistrarVacina'
>;

export type RegistrarPesoRoute = RouteProp<
  {
    RegistrarPeso: {
      animalId: number;
      identification: string;
      lastWeight?: number;
      breed: string;
      type: string;
      status: string;
    };
  },
  'RegistrarPeso'
>;