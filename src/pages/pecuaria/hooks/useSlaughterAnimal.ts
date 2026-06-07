import { useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../../services/api'

export function useSlaughterAnimal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (animalId: number) =>
      api.patch(`/animals/${animalId}/slaughter`).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['animais'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}