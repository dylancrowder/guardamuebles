"use client"

import useSWR from "swr"
import { clientApi } from "@/lib/api"
import type { ClientFilters } from "@/types"

export function useClients(filters?: ClientFilters, page = 1, limit = 10) {
  const { data, error, isLoading, mutate } = useSWR(
    ["clients", filters, page, limit],
    () => clientApi.getAll(filters, page, limit),
    { revalidateOnFocus: false },
  )

  return {
    clients: data?.data?.data ?? [],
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

export function useClient(id: string | null) {
  const { data, error, isLoading, mutate } = useSWR(id ? ["client", id] : null, () => clientApi.getById(id!), {
    revalidateOnFocus: false,
  })

  return {
    client: data?.data ?? null,
    isLoading,
    isError: error || !data?.success,
    mutate,
  }
}
