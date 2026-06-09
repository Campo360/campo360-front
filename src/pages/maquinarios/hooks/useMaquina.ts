import type { Maquina } from '../types/maquinariosTypes'
import { useQuery } from '@tanstack/react-query'
import api from '@/services/api'

export function useMaquina(id: number) {
  return useQuery<Maquina>({
    queryKey: ['maquina', id],
    queryFn: () => api.get(`/machines/${id}`).then((r) => r.data),
  })
}