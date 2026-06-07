import { useMutation, useQueryClient } from '@tanstack/react-query'
import { CreateCulturaPayload } from '../types/agriculturaTypes'
import api from '../../../services/api'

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
