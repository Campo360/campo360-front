import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Animal, AnimalType, AnimalStatus } from '../types/pecuariaTypes'
import api from '../../../services/api'

interface AnimaisFilters {
  type?: AnimalType;
  status?: AnimalStatus;
  limit?: number;
}

export function useAnimais(filters?: AnimaisFilters) {
  return useQuery<Animal[]>({
    queryKey: ['animais', filters],
    queryFn: () =>
      api
        .get('/animals', { params: { limit: 100, ...filters } })
        .then((r) => r.data.data),
  });
}

export function useAnimal(animalId: number) {
  return useQuery<Animal>({
    queryKey: ['animal', animalId],
    queryFn: () => api.get(`/animals/${animalId}`).then((r) => r.data),
  });
}

export function useUpdateAnimal(animalId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      identification?: string;
      breed?: string;
      type?: AnimalType;
      birthDate?: string;
      entryDate?: string;
      lot?: string;
      notes?: string;
    }) => api.put(`/animals/${animalId}`, payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['animal', animalId] });
      queryClient.invalidateQueries({ queryKey: ['animais'] });
    },
  });
}