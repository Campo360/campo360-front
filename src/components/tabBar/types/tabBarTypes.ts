export type ProfileType = 0 | 1 | 2;

export interface ScreenConfig {
  name: string;
  component: React.ComponentType<any>;
}

export type PermissionsMap = Record<ProfileType, string[]>;

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  EmailSent: undefined;
  FarmLocation: undefined;
  ResetPassword: { token: string };
  Home: undefined;
  RegistrarCultura: undefined;
  CadastrarAnimal: undefined;
  DetalhesAnimal: { animalId: number };
  RegistrarPeso: { animalId: number; identification: string; lastWeight?: number; breed: string; type: string; status: string };
  RegistrarVacina: { animalId: number; identification: string; breed: string; type: string; status: string; lastVaccineType?: string; lastVaccineDate?: string };
  HistoricoVacinacao: { animalId: number; identification: string };
  Agenda: undefined;
  EditarAnimal: { animalId: number };
  ListaAnimais: undefined;
  ListaCulturas: undefined;
  HistoricoColheitas: undefined;
  HistoricoAbates: undefined;
  HistoricoProducaoOvos: undefined;
  HistoricoProducaoLeite: undefined;
  EditarCultura: { cultureId: number };
};

export interface TabIconProps {
  name: string;
  focused: boolean;
}