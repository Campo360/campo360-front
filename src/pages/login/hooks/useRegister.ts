import { RegisterPayload } from '@/pages/login/types/loginTypes'
import { useMutation } from '@tanstack/react-query'
import api from '../../../services/api'

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterPayload) => api.post('/users', data),
  });
}