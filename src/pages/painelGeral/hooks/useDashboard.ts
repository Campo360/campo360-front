import type { DashboardSummary } from '../types/painelGeralTypes'
import { useQuery } from '@tanstack/react-query'
import api from '../../../services/api'

export function useDashboard() {
  return useQuery<DashboardSummary>({
    queryKey: ['dashboard'],
    queryFn: () => api.get('/dashboard/resumo').then((r) => r.data),
  });
}