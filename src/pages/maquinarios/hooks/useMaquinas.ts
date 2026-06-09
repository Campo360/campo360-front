import type { Maquina } from '../types/maquinariosTypes'
import { useQuery } from '@tanstack/react-query'
import api from '@/services/api'

export function useMaquinas() {
  return useQuery<Maquina[]>({
    queryKey: ['maquinas'],
    queryFn: () => api.get('/machines').then((r) => r.data.data),
  })
}