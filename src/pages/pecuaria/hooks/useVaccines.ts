import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Vaccine } from '../types/pecuariaTypes'
import api from '../../../services/api'

export function useVaccines(animalId: number | null) {
  return useQuery<Vaccine[]>({
    queryKey: ['vaccines', animalId],
    queryFn: () =>
      api.get(`/animals/${animalId}/vaccines`).then((r) => r.data),
    enabled: animalId !== null,
  });
}

export function useUpdateVaccine(vaccineId: number, animalId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: {
      vaccineType?: string;
      applicationDate?: string;
      nextDoseDate?: string;
      responsible?: string;
      observations?: string;
    }) => api.put(`/vaccines/${vaccineId}`, payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vaccines', animalId] });
    },
  });
}

export function useCreateVaccine(animalId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: {
      vaccineType: string;
      applicationDate: string;
      nextDoseDate?: string;
      responsible?: string;
      observations?: string;
    }) => api.post(`/animals/${animalId}/vaccines`, payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vaccines', animalId] });
    },
  });
}