import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Weight } from '../types/pecuariaTypes'
import api from '../../../services/api'

export function useWeights(animalId: number | null) {
  return useQuery<Weight[]>({
    queryKey: ['weights', animalId],
    queryFn: () =>
      api.get(`/animals/${animalId}/weights`).then((r) => r.data),
    enabled: animalId !== null,
  });
}

export function useUpdateWeight(weightId: number, animalId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { weighingDate?: string; weight?: number; notes?: string }) =>
      api.put(`/animals/${animalId}/weights/${weightId}`, payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['weights', animalId] });
    },
  });
}