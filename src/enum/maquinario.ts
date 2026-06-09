import { MaquinaType } from "@/pages/maquinarios/types/maquinariosTypes"

export const TYPE_LABEL: Record<MaquinaType, string> = {
  trator: 'TRATOR',
  colheitadeira: 'COLHEITADEIRA',
  pulverizador: 'PULVERIZADOR',
}

export const ACTIVITY_LABEL: Record<string, string> = {
  aracao: 'Aração',
  plantio: 'Plantio',
  colheita: 'Colheita',
  outro: 'Outro',
}