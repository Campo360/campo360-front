import type { CreateMaintenancePayload, MachineMaintenance } from '../types/maquinariosTypes'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from '@/services/api'

export function useMaintenances(machineId: number) {
  return useQuery<MachineMaintenance[]>({
    queryKey: ['maintenances', machineId],
    queryFn: () => api.get(`/machines/${machineId}/maintenances`).then((r) => r.data),
  })
}

export function useCreateMaintenance(machineId: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateMaintenancePayload) =>
      api.post(`/machines/${machineId}/maintenances`, payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['maintenances', machineId] })
    },
  })
}