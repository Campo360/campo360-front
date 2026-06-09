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
  CadastrarMaquinario: undefined;
  DetalhesMaquinario: { machineId: number };
  AgendarManutencao: { machineId: number; machineName: string; machineType: string };
  RegistrarUso: { machineId: number; machineName: string; machineType: string; hoursOfUse: number | null };
  EditarMaquinario: { machineId: number };
  EditarUso: { usage: { id: number; usageDate: string; durationHours: number; activity: string; operator: string | null; notes: string | null }; machineId: number };
  EditarManutencao: { maintenance: { id: number; type: string; service: string; scheduledDate: string; technician: string | null; notes: string | null }; machineId: number };
  EditarVacina: { vaccine: { id: number; vaccineType: string; applicationDate: string; nextDoseDate: string | null; responsible: string | null; observations: string | null }; animalId: number };
  EditarPeso: { weight: { id: number; weighingDate: string; weight: number; notes: string | null }; animalId: number; identification: string };
  EditarPerfil: undefined;
  TermosDeUso: undefined;
  PoliticaPrivacidade: undefined;
};

export interface TabIconProps {
  name: string;
  focused: boolean;
}