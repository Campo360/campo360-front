import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { ProducaoLeiteData } from '../types/pecuariaTypes'
import api from '../../../services/api'

export function useMilkProducoes(animalId: number | null) {
  return useQuery<ProducaoLeiteData[]>({
    queryKey: ['milk-producoes', animalId],
    queryFn: () =>
      api
        .get(`/animals/${animalId}/milk-productions`, { params: { limit: 10 } })
        .then((r) => r.data.data),
    enabled: animalId !== null,
  });
}

export function useAllMilkProducoes() {
  return useQuery<ProducaoLeiteData[]>({
    queryKey: ['milk-producoes-all'],
    queryFn: () =>
      api.get('/milk-productions', { params: { limit: 500 } }).then((r) => r.data.data),
  });
}

export function useCreateMilkProducao(animalId: number | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { litersQuantity: number; productionDate: string; observations?: string }) =>
      api.post(`/animals/${animalId}/milk-productions`, payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['milk-producoes', animalId] });
      queryClient.invalidateQueries({ queryKey: ['milk-producoes-all'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}