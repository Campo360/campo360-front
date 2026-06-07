import type { Coop } from '../types/pecuariaTypes'
import { useQuery } from '@tanstack/react-query'
import api from '../../../services/api'

export function useCoops() {
  return useQuery<Coop[]>({
    queryKey: ['coops'],
    queryFn: () =>
      api.get('/coops', { params: { limit: 100 } }).then((r) => r.data.data),
  });
}

export function useCoop(coopId: number | null) {
  return useQuery<Coop>({
    queryKey: ['coop', coopId],
    queryFn: () => api.get(`/coops/${coopId}`).then((r) => r.data),
    enabled: coopId !== null,
  });
}