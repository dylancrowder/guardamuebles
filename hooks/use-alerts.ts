"use client"

import useSWR from "swr"
import { alertApi } from "@/lib/api"
import type { AlertFilters } from "@/types"

export function useAlerts(filters?: AlertFilters, page = 1, limit = 20) {
  const { data, error, isLoading, mutate } = useSWR(
    ["alerts", filters, page, limit],
    () => alertApi.getAll(filters, page, limit),
    { revalidateOnFocus: false },
  )

  return {
    alerts: data?.data?.data ?? [],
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

export function useUnreadAlertCount() {
  const { data, error, isLoading, mutate } = useSWR("unread-alerts-count", () => alertApi.getUnreadCount(), {
    refreshInterval: 30000,
  })

  return {
    count: data?.data?.count ?? 0,
    isLoading,
    isError: error || !data?.success,
    mutate,
  }
}
