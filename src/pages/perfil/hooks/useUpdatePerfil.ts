import { UpdateLocationPayload, UpdateUserPayload } from '../types/perfilTypes'
import { useMutation } from '@tanstack/react-query'
import api from '@/services/api'

export function useUpdateUser(userId: number) {
  return useMutation({
    mutationFn: (payload: UpdateUserPayload) =>
      api.put(`/users/${userId}`, payload),
  })
}

export function useUpdateLocation() {
  return useMutation({
    mutationFn: (payload: UpdateLocationPayload) =>
      api.patch('/profile/location', payload),
  })
}