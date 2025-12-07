"use client"

import useSWR from "swr"
import { inventoryApi } from "@/lib/api"

export function useInventory(clienteId: string | null, page = 1, limit = 20) {
  const { data, error, isLoading, mutate } = useSWR(
    clienteId ? ["inventory", clienteId, page, limit] : null,
    () => inventoryApi.getByClient(clienteId!, page, limit),
    { revalidateOnFocus: false },
  )

  return {
    items: data?.data?.data ?? [],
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

export function useInventoryItem(id: string | null) {
  const { data, error, isLoading, mutate } = useSWR(
    id ? ["inventory-item", id] : null,
    () => inventoryApi.getById(id!),
    { revalidateOnFocus: false },
  )

  return {
    item: data?.data ?? null,
    isLoading,
    isError: error || !data?.success,
    mutate,
  }
}
