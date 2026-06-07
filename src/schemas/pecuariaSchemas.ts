import { number, object, string } from "yup"

export const registerVaccineSchema = object({
  vaccineType: string().required('Tipo de vacina obrigatório'),
  applicationDate: string()
    .required('Data de aplicação obrigatória')
    .length(10, 'Data incompleta')
    .test('valid-date', 'Data inválida', (value) => {
      if (!value || value.length !== 10) return false;
      const [d, m, y] = value.split('/').map(Number);
      if (!d || !m || !y) return false;
      const date = new Date(y, m - 1, d);
      return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
    }),
});

export const registerWeightSchema = object({
  weight: number()
    .typeError('Informe o peso')
    .required('Peso obrigatório')
    .min(1, 'Peso deve ser maior que 0'),
  weighingDate: string()
    .required('Data obrigatória')
    .length(10, 'Data incompleta')
    .test('valid-date', 'Data inválida', (value) => {
      if (!value || value.length !== 10) return false;
      const [d, m, y] = value.split('/').map(Number);
      if (!d || !m || !y) return false;
      const date = new Date(y, m - 1, d);
      return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
    }),
});