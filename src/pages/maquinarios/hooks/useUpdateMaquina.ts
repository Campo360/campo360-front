import { useMutation, useQueryClient } from '@tanstack/react-query'
import { CreateMaquinaPayload } from '../types/maquinariosTypes'
import api from '@/services/api'

export function useUpdateMaquina(machineId: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: Partial<CreateMaquinaPayload>) =>
      api.put(`/machines/${machineId}`, payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['maquina', machineId] })
      queryClient.invalidateQueries({ queryKey: ['maquinas'] })
    },
  })
}
