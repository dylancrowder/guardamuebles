"use client"

import useSWR from "swr"
import { historyApi } from "@/lib/api"
import type { HistoryFilters } from "@/types"

export function useHistory(clienteId: string | null, filters?: HistoryFilters, page = 1, limit = 20) {
  const { data, error, isLoading, mutate } = useSWR(
    clienteId ? ["history", clienteId, filters, page, limit] : null,
    () => historyApi.getByClient(clienteId!, filters, page, limit),
    { revalidateOnFocus: false },
  )

  return {
    history: data?.data?.data ?? [],
    pagination: data?.data
      ? {
          total: data.data.total,
          page: data.data.page,
          limit: data.data.limit,
          totalPages: data.data.totalPages,
        }
      : null,
    isLoading,
    isError: error || !data?.success,
    mutate,
  }
}
