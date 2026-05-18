import { useMutation } from '@tanstack/react-query';
import api from '../../../services/api';
import type { LoginFormData } from '../types';

export function useLogin() {
  return useMutation({
    mutationFn: (data: LoginFormData) => api.post('/login', data),
  });
}
