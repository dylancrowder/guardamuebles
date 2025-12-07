// Client Types
export interface Client {
  id: string
  nombreCompleto: string
  documento: string
  telefono: string
  email: string
  direccion: string
  fechaIngreso: string
  montoMensual: number
  pdfInventario?: string
  pdfFirmado?: string // Added signed PDF field
  estado: "activo" | "inactivo" | "moroso"
  deudaTotal: number
  proximoVencimiento?: string // Added next due date
  notas?: string // Added notes field
  createdAt: string
  updatedAt: string
}

export interface ClientFormData {
  nombreCompleto: string
  documento: string
  telefono: string
  email: string
  direccion: string
  fechaIngreso: string
  montoMensual: number
  notas?: string
}

export interface InventoryItem {
  id: string
  clienteId: string
  nombre: string
  descripcion: string
  estado: "excelente" | "bueno" | "regular" | "deteriorado"
  fechaIngreso: string
  observaciones?: string
  fotos: ItemImage[]
  createdAt: string
  updatedAt: string
}

export interface ItemImage {
  id: string
  itemId: string
  url: string
  fechaSubida: string
  descripcion?: string
}

export interface ItemFormData {
  nombre: string
  descripcion: string
  estado: "excelente" | "bueno" | "regular" | "deteriorado"
  observaciones?: string
}

// Payment Types
export interface Payment {
  id: string
  clienteId: string
  clienteNombre?: string
  monto: number
  fechaPago: string
  fechaVencimiento: string
  estado: "pagado" | "pendiente" | "vencido"
  metodoPago?: string
  referencia?: string
  notas?: string
  createdAt: string
}

export interface PaymentFormData {
  monto: number
  fechaPago: string
  metodoPago?: string
  referencia?: string
  notas?: string
}

// Alert Types
export interface Alert {
  id: string
  clienteId: string
  clienteNombre: string
  tipo: "deuda_mes" | "deuda_acumulada" | "sin_pago"
  mensaje: string
  severidad: "alta" | "media" | "baja"
  fechaCreacion: string
  leida: boolean
}

export interface MovementHistory {
  id: string
  clienteId: string
  accion:
    | "objeto_agregado"
    | "objeto_eliminado"
    | "objeto_editado"
    | "foto_subida"
    | "foto_eliminada"
    | "pdf_cargado"
    | "pago_registrado"
    | "datos_editados"
    | "recordatorio_enviado"
    | "cliente_creado"
    | "deuda_saldada"
  descripcion: string
  usuario: string
  fecha: string
  hora: string
  detalles?: Record<string, unknown>
}

// Statistics Types
export interface DashboardStats {
  totalClientes: number
  clientesActivos: number
  totalObjetos: number
  deudaMes: number
  recaudadoMes: number
  clientesMorosos: number
}

export interface ChartData {
  pagosUltimos6Meses: { mes: string; monto: number }[]
}

// API Response Types
export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Filter Types
export interface ClientFilters {
  search?: string
  estado?: "activo" | "inactivo" | "moroso" | ""
  fechaDesde?: string
  fechaHasta?: string
}

export interface AlertFilters {
  tipo?: "deuda_mes" | "deuda_acumulada" | "sin_pago" | ""
  severidad?: "alta" | "media" | "baja" | ""
  leida?: boolean | ""
}

export interface HistoryFilters {
  accion?: MovementHistory["accion"] | ""
  fechaDesde?: string
  fechaHasta?: string
}

export const ITEM_STATES = [
  { value: "excelente", label: "Excelente" },
  { value: "bueno", label: "Bueno" },
  { value: "regular", label: "Regular" },
  { value: "deteriorado", label: "Deteriorado" },
] as const

export interface ClienteMoroso {
  id: string
  nombreCompleto: string
  email: string
  telefono: string
  deudaTotal: number
  mesesAdeudados: number
  ultimoPago?: string
  fechaVencimiento: string
  recordatorioEnviado: boolean
  fechaRecordatorio?: string
  tipoRecordatorio?: "email" | "whatsapp"
  cantidadRecordatorios: number
}

export interface RegistrarPagoData {
  clienteId: string
  monto: number
  fechaPago: string
  metodoPago: string
  referencia?: string
  notas?: string
}

export interface ClientResumen {
  totalObjetos: number
  totalPagos: number
  totalPagado: number
  ultimoPago?: Payment
  proximoVencimiento: string
}
