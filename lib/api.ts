import type {
  Client,
  ClientFormData,
  InventoryItem,
  ItemFormData,
  Payment,
  PaymentFormData,
  Alert,
  MovementHistory,
  DashboardStats,
  ChartData,
  ApiResponse,
  PaginatedResponse,
  ClientFilters,
  AlertFilters,
  HistoryFilters,
  ClienteMoroso,
  RegistrarPagoData,
} from "@/types"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint}`

  try {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return { data, success: true }
  } catch (error) {
    console.error("API Error:", error)
    return {
      data: null as T,
      success: false,
      message: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

// Client API
export const clientApi = {
  getAll: (filters?: ClientFilters, page = 1, limit = 10) => {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) })
    if (filters?.search) params.append("search", filters.search)
    if (filters?.estado) params.append("estado", filters.estado)
    if (filters?.fechaDesde) params.append("fechaDesde", filters.fechaDesde)
    if (filters?.fechaHasta) params.append("fechaHasta", filters.fechaHasta)
    return fetchApi<PaginatedResponse<Client>>(`/clientes?${params}`)
  },

  getById: (id: string) => fetchApi<Client>(`/clientes/${id}`),

  create: (data: ClientFormData) =>
    fetchApi<Client>("/clientes", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<ClientFormData>) =>
    fetchApi<Client>(`/clientes/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id: string) => fetchApi<void>(`/clientes/${id}`, { method: "DELETE" }),

  uploadPdf: (id: string, file: File) => {
    const formData = new FormData()
    formData.append("pdf", file)
    return fetchApi<{ url: string }>(`/clientes/${id}/pdf`, {
      method: "POST",
      headers: {},
      body: formData,
    })
  },
}

// Inventory API
export const inventoryApi = {
  getByClient: (clienteId: string, page = 1, limit = 20) =>
    fetchApi<PaginatedResponse<InventoryItem>>(`/clientes/${clienteId}/items?page=${page}&limit=${limit}`),

  getById: (id: string) => fetchApi<InventoryItem>(`/items/${id}`),

  create: (clienteId: string, data: ItemFormData) =>
    fetchApi<InventoryItem>(`/clientes/${clienteId}/items`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<ItemFormData>) =>
    fetchApi<InventoryItem>(`/items/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id: string) => fetchApi<void>(`/items/${id}`, { method: "DELETE" }),

  uploadPhoto: (itemId: string, file: File, descripcion?: string) => {
    const formData = new FormData()
    formData.append("photo", file)
    if (descripcion) formData.append("descripcion", descripcion)
    return fetchApi<{ url: string }>(`/items/${itemId}/photos`, {
      method: "POST",
      headers: {},
      body: formData,
    })
  },

  deletePhoto: (photoId: string) => fetchApi<void>(`/photos/${photoId}`, { method: "DELETE" }),
}

// Payment API
export const paymentApi = {
  getByClient: (clienteId: string, page = 1, limit = 10) =>
    fetchApi<PaginatedResponse<Payment>>(`/clientes/${clienteId}/pagos?page=${page}&limit=${limit}`),

  getAll: (filters?: { estado?: string; fechaDesde?: string; fechaHasta?: string }, page = 1, limit = 20) => {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) })
    if (filters?.estado) params.append("estado", filters.estado)
    if (filters?.fechaDesde) params.append("fechaDesde", filters.fechaDesde)
    if (filters?.fechaHasta) params.append("fechaHasta", filters.fechaHasta)
    return fetchApi<PaginatedResponse<Payment>>(`/pagos?${params}`)
  },

  create: (clienteId: string, data: PaymentFormData) =>
    fetchApi<Payment>(`/clientes/${clienteId}/pagos`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getDebt: (clienteId: string) =>
    fetchApi<{ deudaTotal: number; mesesPendientes: number }>(`/clientes/${clienteId}/deuda`),

  getMorosos: () => fetchApi<ClienteMoroso[]>("/pagos/morosos"),

  marcarRecordatorio: (clienteId: string, tipo: "email" | "whatsapp") =>
    fetchApi<void>(`/clientes/${clienteId}/recordatorio`, {
      method: "POST",
      body: JSON.stringify({ tipo }),
    }),

  registrarPago: (data: RegistrarPagoData) =>
    fetchApi<Payment>("/pagos/registrar", {
      method: "POST",
      body: JSON.stringify(data),
    }),
}

// Alert API
export const alertApi = {
  getAll: (filters?: AlertFilters, page = 1, limit = 20) => {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) })
    if (filters?.tipo) params.append("tipo", filters.tipo)
    if (filters?.severidad) params.append("severidad", filters.severidad)
    if (filters?.leida !== undefined && filters.leida !== "") params.append("leida", String(filters.leida))
    return fetchApi<PaginatedResponse<Alert>>(`/alertas?${params}`)
  },

  markAsRead: (id: string) => fetchApi<Alert>(`/alertas/${id}/leer`, { method: "PUT" }),

  getUnreadCount: () => fetchApi<{ count: number }>("/alertas/no-leidas/count"),
}

// History API
export const historyApi = {
  getByClient: (clienteId: string, filters?: HistoryFilters, page = 1, limit = 20) => {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) })
    if (filters?.accion) params.append("accion", filters.accion)
    if (filters?.fechaDesde) params.append("fechaDesde", filters.fechaDesde)
    if (filters?.fechaHasta) params.append("fechaHasta", filters.fechaHasta)
    return fetchApi<PaginatedResponse<MovementHistory>>(`/clientes/${clienteId}/historial?${params}`)
  },
}

// Statistics API
export const statsApi = {
  getDashboard: () => fetchApi<DashboardStats>("/estadisticas/dashboard"),
  getCharts: () => fetchApi<ChartData>("/estadisticas/graficos"),
}
