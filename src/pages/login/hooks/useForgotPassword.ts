import { ForgotPasswordFormData } from '../types/loginTypes'
import { useMutation } from '@tanstack/react-query'
import api from '../../../services/api'

export function useForgotPassword() {
  return useMutation({
    mutationFn: (data: ForgotPasswordFormData) => api.post('/forgot-password', data),
  });
}