import { useMutation, useQueryClient } from '@tanstack/react-query'
import { CreateMaquinaPayload } from '../types/maquinariosTypes'
import api from '@/services/api'

export function useCreateMaquina() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateMaquinaPayload) =>
      api.post('/machines', payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['maquinas'] })
    },
  })
}