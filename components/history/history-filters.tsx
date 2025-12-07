"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import type { HistoryFilters, MovementHistory } from "@/types"

interface HistoryFiltersProps {
  filters: HistoryFilters
  onFiltersChange: (filters: HistoryFilters) => void
}

const actionOptions: { value: MovementHistory["accion"]; label: string }[] = [
  { value: "objeto_agregado", label: "Objeto agregado" },
  { value: "objeto_eliminado", label: "Objeto eliminado" },
  { value: "objeto_editado", label: "Objeto editado" },
  { value: "foto_subida", label: "Foto subida" },
  { value: "pdf_cargado", label: "PDF cargado" },
  { value: "pago_registrado", label: "Pago registrado" },
  { value: "datos_editados", label: "Datos editados" },
]

export function HistoryFiltersComponent({ filters, onFiltersChange }: HistoryFiltersProps) {
  const hasFilters = filters.accion || filters.fechaDesde || filters.fechaHasta

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Select
        value={filters.accion || "all"}
        onValueChange={(value) =>
          onFiltersChange({
            ...filters,
            accion: value === "all" ? "" : (value as MovementHistory["accion"]),
          })
        }
      >
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Tipo de acción" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas las acciones</SelectItem>
          {actionOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Input
        type="date"
        placeholder="Desde"
        value={filters.fechaDesde || ""}
        onChange={(e) => onFiltersChange({ ...filters, fechaDesde: e.target.value })}
        className="w-40"
      />

      <Input
        type="date"
        placeholder="Hasta"
        value={filters.fechaHasta || ""}
        onChange={(e) => onFiltersChange({ ...filters, fechaHasta: e.target.value })}
        className="w-40"
      />

      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={() => onFiltersChange({})}>
          <X className="h-4 w-4 mr-1" />
          Limpiar
        </Button>
      )}
    </div>
  )
}
