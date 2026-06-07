import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/services/api"

export function useCreateWeight(animalId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { weight: number; weighingDate: string; notes?: string }) =>
      api.post(`/animals/${animalId}/weights`, payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['weights', animalId] });
      queryClient.invalidateQueries({ queryKey: ['animal', animalId] });
    },
  });
}