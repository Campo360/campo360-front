import { useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../../services/api'

export function useDeleteAnimal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (animalId: number) =>
      api.delete(`/animals/${animalId}`).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['animais'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}