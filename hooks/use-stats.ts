"use client"

import useSWR from "swr"
import { statsApi } from "@/lib/api"

export function useDashboardStats() {
  const { data, error, isLoading, mutate } = useSWR("dashboard-stats", () => statsApi.getDashboard(), {
    revalidateOnFocus: false,
  })

  return {
    stats: data?.data ?? null,
    isLoading,
    isError: error || !data?.success,
    mutate,
  }
}

export function useChartData() {
  const { data, error, isLoading } = useSWR("chart-data", () => statsApi.getCharts(), { revalidateOnFocus: false })

  return {
    charts: data?.data ?? null,
    isLoading,
    isError: error || !data?.success,
  }
}
