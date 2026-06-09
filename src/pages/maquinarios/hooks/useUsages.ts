import { MachineUsage } from '../types/maquinariosTypes'
import { useQuery } from '@tanstack/react-query'
import api from '@/services/api'

export function useUsages(machineId: number) {
  return useQuery<MachineUsage[]>({
    queryKey: ['usages', machineId],
    queryFn: () => api.get(`/machines/${machineId}/usages`).then((r) => r.data),
  })
}
