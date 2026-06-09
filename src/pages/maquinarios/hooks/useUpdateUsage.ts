import { useMutation, useQueryClient } from '@tanstack/react-query'
import api from '@/services/api'

interface UpdateUsagePayload {
  usageDate?: string
  durationHours?: number
  activity?: string
  operator?: string
  notes?: string
}

export function useUpdateUsage(machineId: number, usageId: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: UpdateUsagePayload) =>
      api.put(`/machines/${machineId}/usages/${usageId}`, payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usages', machineId] })
    },
  })
}
