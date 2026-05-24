import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../../services/api';

export function useHarvestCultura() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      api.patch(`/cultures/${id}/harvest`).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['culturas'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}
