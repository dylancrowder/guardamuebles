"use client"

import type { MovementHistory } from "@/types"
import { Package, Trash2, Edit, ImageIcon, FileText, CreditCard, User, HistoryIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface HistoryEntryProps {
  entry: MovementHistory
}

const actionConfig: Record<
  MovementHistory["accion"],
  { icon: typeof Package; bgColor: string; iconColor: string; label: string }
> = {
  objeto_agregado: {
    icon: Package,
    bgColor: "bg-success/10",
    iconColor: "text-success",
    label: "Objeto agregado",
  },
  objeto_eliminado: {
    icon: Trash2,
    bgColor: "bg-destructive/10",
    iconColor: "text-destructive",
    label: "Objeto eliminado",
  },
  objeto_editado: {
    icon: Edit,
    bgColor: "bg-primary/10",
    iconColor: "text-primary",
    label: "Objeto editado",
  },
  foto_subida: {
    icon: ImageIcon,
    bgColor: "bg-warning/10",
    iconColor: "text-warning",
    label: "Foto subida",
  },
  pdf_cargado: {
    icon: FileText,
    bgColor: "bg-primary/10",
    iconColor: "text-primary",
    label: "PDF cargado",
  },
  pago_registrado: {
    icon: CreditCard,
    bgColor: "bg-success/10",
    iconColor: "text-success",
    label: "Pago registrado",
  },
  datos_editados: {
    icon: User,
    bgColor: "bg-muted",
    iconColor: "text-muted-foreground",
    label: "Datos editados",
  },
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export function HistoryEntry({ entry }: HistoryEntryProps) {
  const config = actionConfig[entry.accion] || {
    icon: HistoryIcon,
    bgColor: "bg-muted",
    iconColor: "text-muted-foreground",
    label: "Acción",
  }
  const Icon = config.icon

  return (
    <div className="flex items-start gap-4 py-4">
      <div className={cn("flex h-9 w-9 items-center justify-center rounded-full flex-shrink-0", config.bgColor)}>
        <Icon className={cn("h-4 w-4", config.iconColor)} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-medium text-foreground">{entry.descripcion}</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {config.label} por {entry.usuario}
            </p>
          </div>
          <span className="text-xs text-muted-foreground flex-shrink-0">
            {formatDate(entry.fecha)} {entry.hora}
          </span>
        </div>
      </div>
    </div>
  )
}
