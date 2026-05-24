import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../../services/api';

export interface CreateCulturaPayload {
  cultureName: string;
  area: number;
  plantingDate: string;
  harvestDays: number;
  status: 'ativa';
  cultureType: 'graos' | 'hortalicas' | 'fruticultura';
}

export function useCreateCultura() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateCulturaPayload) =>
      api.post('/cultures', payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['culturas'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}
