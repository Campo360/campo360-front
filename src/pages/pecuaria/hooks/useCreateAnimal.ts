import { useMutation, useQueryClient } from "@tanstack/react-query"
import { AnimalType } from "../types/pecuariaTypes"
import api from "@/services/api"

export function useCreateAnimal() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: {
      identification: string;
      breed: string;
      type: AnimalType;
      birthDate: string;
      status: 'ativo';
      entryDate?: string;
      lot?: string;
      notes?: string;
    }) => api.post('/animals', payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['animais'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}