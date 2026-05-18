import { useMutation } from '@tanstack/react-query';
import api from '../../../services/api';
import type { ForgotPasswordFormData } from '../types';

export function useForgotPassword() {
  return useMutation({
    mutationFn: (data: ForgotPasswordFormData) => api.post('/forgot-password', data),
  });
}
