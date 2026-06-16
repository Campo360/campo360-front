import { useQueryClient } from '@tanstack/react-query'
import { useState, useCallback } from 'react'

export function useRefresh() {
  const queryClient = useQueryClient()
  const [refreshing, setRefreshing] = useState(false)

  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    await queryClient.refetchQueries({ type: 'active' })
    setRefreshing(false)
  }, [queryClient])

  return { refreshing, onRefresh }
}
