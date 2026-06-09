import { RootStackParamList } from "@/components/tabBar/types/tabBarTypes"
import { RouteProp } from "@react-navigation/native"

export type MaquinaType = 'trator' | 'colheitadeira' | 'pulverizador'
export type MaquinaStatus = 'ativo' | 'manutencao'

export interface Maquina {
  id: number
  name: string
  type: MaquinaType
  status: MaquinaStatus
  manufacturer: string | null
  year: number | null
  serialNumber: string
  hoursOfUse: number | null
  acquisitionDate: string | null
  nextMaintenanceDate: string | null
  notes: string | null
  fuelConsumption: number | null
  efficiency: number | null
  imagePath: string | null
  image_url: string | null
}

export type MaintenanceType = 'preventiva' | 'corretiva'

export interface MachineMaintenance {
  id: number
  machineId: number
  type: MaintenanceType
  service: string
  scheduledDate: string
  technician: string | null
  notes: string | null
  createdAt: string
}

export interface MachineUsage {
  id: number
  machineId: number
  usageDate: string
  durationHours: number
  activity: string
  operator: string | null
  notes: string | null
  createdAt: string
}

export type TypeFilter = 'todos' | MaquinaType
export type StatusFilter = 'todos' | MaquinaStatus

export interface MaquinarioCardProps {
  machine: Maquina
  onPress?: () => void
}

export type AgendarManutencaoRoute = RouteProp<RootStackParamList, 'AgendarManutencao'>;
export type EditarManutencaoRoute = RouteProp<RootStackParamList, 'EditarManutencao'>;
export type EditarMaquinarioRoute = RouteProp<RootStackParamList, 'EditarMaquinario'>;
export type DetalhesMaquinarioRoute = RouteProp<RootStackParamList, 'DetalhesMaquinario'>;
export type RegistrarUsoRoute = RouteProp<RootStackParamList, 'RegistrarUso'>;
export type EditarUsoRoute = RouteProp<RootStackParamList, 'EditarUso'>;

export interface CreateMaintenancePayload {
  type: MaintenanceType
  service: string
  scheduledDate: string
  technician?: string
  notes?: string
}

export interface CreateMaquinaPayload {
  name: string
  type: MaquinaType
  year?: number | null
  serialNumber: string
  hoursOfUse?: number | null
  acquisitionDate?: string | null
  nextMaintenanceDate?: string | null
  notes?: string | null
  fuelConsumption?: number | null
  efficiency?: number | null
  status?: MaquinaStatus
}

export interface UpdateMaintenancePayload {
  type?: MaintenanceType
  service?: string
  scheduledDate?: string
  technician?: string
  notes?: string
}