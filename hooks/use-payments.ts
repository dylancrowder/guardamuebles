"use client"

import useSWR from "swr"
import { paymentApi } from "@/lib/api"

export function usePayments(clienteId: string | null, page = 1, limit = 10) {
  const { data, error, isLoading, mutate } = useSWR(
    clienteId ? ["payments", clienteId, page, limit] : null,
    () => paymentApi.getByClient(clienteId!, page, limit),
    { revalidateOnFocus: false },
  )

  return {
    payments: data?.data?.data ?? [],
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

export function useClientDebt(clienteId: string | null) {
  const { data, error, isLoading } = useSWR(
    clienteId ? ["debt", clienteId] : null,
    () => paymentApi.getDebt(clienteId!),
    { revalidateOnFocus: false },
  )

  return {
    debt: data?.data ?? null,
    isLoading,
    isError: error || !data?.success,
  }
}

export function useAllPayments(
  filters?: { estado?: string; fechaDesde?: string; fechaHasta?: string },
  page = 1,
  limit = 20,
) {
  const { data, error, isLoading, mutate } = useSWR(
    ["all-payments", filters, page, limit],
    () => paymentApi.getAll(filters, page, limit),
    { revalidateOnFocus: false },
  )

  return {
    payments: data?.data?.data ?? [],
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

export function useMorosos() {
  const { data, error, isLoading, mutate } = useSWR("morosos", () => paymentApi.getMorosos(), {
    revalidateOnFocus: false,
  })

  return {
    morosos: data?.data ?? [],
    isLoading,
    isError: error || !data?.success,
    mutate,
  }
}
