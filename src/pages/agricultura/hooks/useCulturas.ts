import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Culture } from '../types/agriculturaTypes'
import api from '../../../services/api'

export function useCulturas() {
  return useQuery<Culture[]>({
    queryKey: ['culturas'],
    queryFn: () => api.get('/cultures', { params: { limit: 100 } }).then((r) => r.data.data),
  });
}

export function useCultura(id: number) {
  return useQuery({
    queryKey: ['cultura', id],
    queryFn: () => api.get(`/cultures/${id}`).then((r) => r.data),
  });
}

export function useUpdateCultura(id: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: object) => api.put(`/cultures/${id}`, payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['culturas'] });
      queryClient.invalidateQueries({ queryKey: ['cultura', id] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useDeleteCultura(id: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => api.delete(`/cultures/${id}`).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['culturas'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}