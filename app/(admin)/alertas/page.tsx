"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { AlertCard } from "@/components/alerts/alert-card"
import { AlertTriangle, AlertCircle, Info, CheckCircle2, Filter } from "lucide-react"
import type { Alert, AlertFilters } from "@/types"
import { alertApi } from "@/lib/api"

// Mock data
const mockAlerts: Alert[] = [
  {
    id: "1",
    clienteId: "2",
    clienteNombre: "Carlos Rodríguez",
    tipo: "deuda_acumulada",
    mensaje: "El cliente tiene una deuda acumulada de $36.000 correspondiente a 2 meses sin pagar.",
    severidad: "alta",
    fechaCreacion: "2024-12-07",
    leida: false,
  },
  {
    id: "2",
    clienteId: "4",
    clienteNombre: "Juan Pérez",
    tipo: "deuda_mes",
    mensaje: "El cliente tiene pendiente el pago del mes de diciembre por $20.000.",
    severidad: "media",
    fechaCreacion: "2024-12-06",
    leida: false,
  },
  {
    id: "3",
    clienteId: "6",
    clienteNombre: "Roberto Díaz",
    tipo: "sin_pago",
    mensaje: "El cliente no ha realizado ningún pago en los últimos 45 días.",
    severidad: "alta",
    fechaCreacion: "2024-12-05",
    leida: false,
  },
  {
    id: "4",
    clienteId: "7",
    clienteNombre: "Sofía Mendez",
    tipo: "deuda_mes",
    mensaje: "El cliente tiene pendiente el pago del mes de diciembre por $22.000.",
    severidad: "media",
    fechaCreacion: "2024-12-05",
    leida: true,
  },
  {
    id: "5",
    clienteId: "8",
    clienteNombre: "Fernando López",
    tipo: "sin_pago",
    mensaje: "El cliente no ha realizado ningún pago en los últimos 30 días.",
    severidad: "baja",
    fechaCreacion: "2024-12-04",
    leida: true,
  },
]

export default function AlertasPage() {
  const router = useRouter()
  const [filters, setFilters] = useState<AlertFilters>({})
  const [alerts, setAlerts] = useState(mockAlerts)

  // Filter alerts
  const filteredAlerts = alerts.filter((alert) => {
    if (filters.tipo && alert.tipo !== filters.tipo) return false
    if (filters.severidad && alert.severidad !== filters.severidad) return false
    if (filters.leida !== undefined && filters.leida !== "" && alert.leida !== filters.leida) return false
    return true
  })

  // Stats
  const totalAlerts = alerts.length
  const unreadAlerts = alerts.filter((a) => !a.leida).length
  const highSeverityAlerts = alerts.filter((a) => a.severidad === "alta" && !a.leida).length

  const handleMarkRead = async (alertId: string) => {
    try {
      await alertApi.markAsRead(alertId)
      setAlerts(alerts.map((a) => (a.id === alertId ? { ...a, leida: true } : a)))
    } catch (error) {
      console.error("Error marking alert as read:", error)
    }
  }

  const handleMarkAllRead = () => {
    setAlerts(alerts.map((a) => ({ ...a, leida: true })))
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <AlertCircle className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalAlerts}</p>
              <p className="text-sm text-muted-foreground">Alertas totales</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Info className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{unreadAlerts}</p>
              <p className="text-sm text-muted-foreground">Sin leer</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <div>
              <p className="text-2xl font-bold">{highSeverityAlerts}</p>
              <p className="text-sm text-muted-foreground">Alta prioridad</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalAlerts - unreadAlerts}</p>
              <p className="text-sm text-muted-foreground">Resueltas</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Filtros:</span>
          </div>

          <Select
            value={filters.tipo || "all"}
            onValueChange={(value) => setFilters({ ...filters, tipo: value === "all" ? "" : (value as Alert["tipo"]) })}
          >
            <SelectTrigger className="w-44">
              <SelectValue placeholder="Tipo de alerta" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los tipos</SelectItem>
              <SelectItem value="deuda_mes">Deuda del mes</SelectItem>
              <SelectItem value="deuda_acumulada">Deuda acumulada</SelectItem>
              <SelectItem value="sin_pago">Sin pago</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.severidad || "all"}
            onValueChange={(value) =>
              setFilters({ ...filters, severidad: value === "all" ? "" : (value as Alert["severidad"]) })
            }
          >
            <SelectTrigger className="w-36">
              <SelectValue placeholder="Severidad" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="alta">Alta</SelectItem>
              <SelectItem value="media">Media</SelectItem>
              <SelectItem value="baja">Baja</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.leida === undefined || filters.leida === "" ? "all" : String(filters.leida)}
            onValueChange={(value) =>
              setFilters({ ...filters, leida: value === "all" ? "" : value === "true" ? true : false })
            }
          >
            <SelectTrigger className="w-36">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="false">Sin leer</SelectItem>
              <SelectItem value="true">Leídas</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {unreadAlerts > 0 && (
          <Button variant="outline" onClick={handleMarkAllRead}>
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Marcar todas como leídas
          </Button>
        )}
      </div>

      {/* Alerts list */}
      <div className="space-y-3">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => (
            <AlertCard
              key={alert.id}
              alert={alert}
              onView={() => router.push(`/clientes/${alert.clienteId}`)}
              onMarkRead={() => handleMarkRead(alert.id)}
            />
          ))
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <CheckCircle2 className="h-12 w-12 text-success mb-4" />
              <p className="text-lg font-medium text-foreground">No hay alertas</p>
              <p className="text-sm text-muted-foreground">
                {Object.values(filters).some((v) => v)
                  ? "No hay alertas con los filtros seleccionados"
                  : "Todo está al día"}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
