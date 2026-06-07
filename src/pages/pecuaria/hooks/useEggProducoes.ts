import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { ProducaoOvosData } from '../types/pecuariaTypes'
import api from '../../../services/api'

export function useEggProducoes(lot: string | null) {
  return useQuery<ProducaoOvosData[]>({
    queryKey: ['egg-producoes', lot],
    queryFn: () =>
      api
        .get('/egg-productions', { params: { lot, limit: 10 } })
        .then((r) => r.data.data),
    enabled: lot !== null,
  });
}

export function useAllEggProducoes() {
  return useQuery<ProducaoOvosData[]>({
    queryKey: ['egg-producoes-all'],
    queryFn: () =>
      api.get('/egg-productions', { params: { limit: 500 } }).then((r) => r.data.data),
  });
}

export function useCreateEggProducao(lot: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { eggsQuantity: number; productionDate: string; brokenEggs?: number }) =>
      api.post('/egg-productions', { lot, ...payload }).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['egg-producoes', lot] });
      queryClient.invalidateQueries({ queryKey: ['egg-producoes-all'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}
