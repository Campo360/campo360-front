import { useMutation } from '@tanstack/react-query';
import api from '../../../services/api';
import type { RegisterFormData } from '../types';

type RegisterPayload = Omit<RegisterFormData, 'confirm_password'>;

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterPayload) => api.post('/users', data),
  });
}
