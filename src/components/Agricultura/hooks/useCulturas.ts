import { useQuery } from '@tanstack/react-query';
import api from '../../../services/api';
import type { Culture } from '../types';

export function useCulturas() {
  return useQuery<Culture[]>({
    queryKey: ['culturas'],
    queryFn: () => api.get('/cultures', { params: { limit: 100 } }).then((r) => r.data.data),
  });
}
