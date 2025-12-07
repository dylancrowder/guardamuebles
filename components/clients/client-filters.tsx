"use client"

import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search, X } from "lucide-react"
import type { ClientFilters } from "@/types"

interface ClientFiltersProps {
  filters: ClientFilters
  onFiltersChange: (filters: ClientFilters) => void
}

export function ClientFiltersComponent({ filters, onFiltersChange }: ClientFiltersProps) {
  const handleClear = () => {
    onFiltersChange({})
  }

  const hasFilters = filters.search || filters.estado || filters.fechaDesde || filters.fechaHasta

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative flex-1 min-w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar por nombre, documento o email..."
          value={filters.search || ""}
          onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
          className="pl-9"
        />
      </div>

      <Select
        value={filters.estado || "all"}
        onValueChange={(value) =>
          onFiltersChange({ ...filters, estado: value === "all" ? "" : (value as ClientFilters["estado"]) })
        }
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Estado" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos</SelectItem>
          <SelectItem value="activo">Activo</SelectItem>
          <SelectItem value="inactivo">Inactivo</SelectItem>
          <SelectItem value="moroso">Moroso</SelectItem>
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
        <Button variant="ghost" size="sm" onClick={handleClear}>
          <X className="h-4 w-4 mr-1" />
          Limpiar
        </Button>
      )}
    </div>
  )
}
