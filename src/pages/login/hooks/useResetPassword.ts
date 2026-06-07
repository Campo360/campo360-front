import { ResetPasswordPayload } from '@/pages/login/types/loginTypes'
import { useMutation } from '@tanstack/react-query'
import api from '../../../services/api'

export function useResetPassword() {
  return useMutation({
    mutationFn: (data: ResetPasswordPayload) => api.post('/reset-password', data),
  });
}