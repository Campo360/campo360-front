import type { LoginFormData } from '../types/loginTypes'
import { useMutation } from '@tanstack/react-query'
import api from '../../../services/api'

export function useLogin() {
  return useMutation({
    mutationFn: (data: LoginFormData) => api.post('/login', data),
  });
}