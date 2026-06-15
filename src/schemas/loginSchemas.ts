import * as yup from 'yup'

export const loginSchema = yup.object({
  email: yup.string().email('E-mail inválido').required('E-mail obrigatório'),
  password: yup.string().required('Senha obrigatória'),
});

const passwordSchema = yup
  .string()
  .required('Senha obrigatória')
  .min(12, 'Mínimo 12 caracteres')
  .matches(/[A-Z]/, 'Deve ter ao menos uma letra maiúscula')
  .matches(/[a-z]/, 'Deve ter ao menos uma letra minúscula')
  .matches(/[0-9]/, 'Deve ter ao menos um número')
  .matches(/[^A-Za-z0-9]/, 'Deve ter ao menos um caractere especial');

export const registerSchema = yup.object({
  full_name: yup.string().required('Nome obrigatório'),
  email: yup.string().email('E-mail inválido').required('E-mail obrigatório'),
  password: passwordSchema,
  confirm_password: yup
    .string()
    .oneOf([yup.ref('password')], 'As senhas devem ser iguais')
    .required('Confirmação obrigatória'),
  profile_type: yup.number().nullable().required('Selecione seu perfil'),
});

export const resetPasswordSchema = yup.object({
  password: passwordSchema,
  confirm_password: yup
    .string()
    .oneOf([yup.ref('password')], 'As senhas devem ser iguais')
    .required('Confirmação obrigatória'),
});

export const forgotPasswordSchema = yup.object({
  email: yup.string().email('E-mail inválido').required('E-mail obrigatório'),
});

export const farmLocationSchema = yup.object({
  city: yup.string().trim().required('Cidade obrigatória'),
  state: yup.string().trim().required('Estado obrigatório'),
  latitude: yup.number().required(),
  longitude: yup.number().required(),
});