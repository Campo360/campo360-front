import { number, object, string } from "yup"

export const createEditCulturaSchema = object({
  cultureName: string().required('Nome obrigatório').min(2, 'Mínimo 2 caracteres'),
  plantingDate: string().required('Data de plantio obrigatória'),
  area: number().typeError('Informe a área').required('Área obrigatória').min(0.01, 'Área deve ser maior que 0'),
  harvestDays: number().typeError('Informe os dias').required('Dias obrigatório').min(1, 'Mínimo 1 dia'),
});