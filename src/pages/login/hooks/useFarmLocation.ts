import type { FarmLocationFormData } from '../types/loginTypes'
import { useMutation } from '@tanstack/react-query'
import api from '../../../services/api'

export function useFarmLocation() {
  return useMutation({
    mutationFn: (data: FarmLocationFormData) => api.patch('/profile/location', data),
  });
}