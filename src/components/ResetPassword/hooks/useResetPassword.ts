import { useMutation } from '@tanstack/react-query';
import api from '../../../services/api';

interface ResetPasswordPayload {
  token: string;
  password: string;
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (data: ResetPasswordPayload) => api.post('/reset-password', data),
  });
}
