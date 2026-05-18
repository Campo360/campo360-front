import { useMutation } from '@tanstack/react-query';
import api from '../../../services/api';
import type { FarmLocationFormData } from '../types';

export function useFarmLocation() {
  return useMutation({
    mutationFn: (data: FarmLocationFormData) => api.patch('/profile/location', data),
  });
}
