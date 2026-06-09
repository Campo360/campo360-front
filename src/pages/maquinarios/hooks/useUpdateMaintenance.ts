import { useMutation, useQueryClient } from '@tanstack/react-query'
import { UpdateMaintenancePayload } from '../types/maquinariosTypes'
import api from '@/services/api'

export function useUpdateMaintenance(machineId: number, maintenanceId: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: UpdateMaintenancePayload) =>
      api.put(`/machines/${machineId}/maintenances/${maintenanceId}`, payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['maintenances', machineId] })
    },
  })
}
