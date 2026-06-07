import type { Weight } from '../types/pecuariaTypes'
import { useQuery } from '@tanstack/react-query'
import api from '../../../services/api'

export function useWeights(animalId: number | null) {
  return useQuery<Weight[]>({
    queryKey: ['weights', animalId],
    queryFn: () =>
      api.get(`/animals/${animalId}/weights`).then((r) => r.data),
    enabled: animalId !== null,
  });
}