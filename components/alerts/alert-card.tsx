"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Alert } from "@/types"
import { AlertTriangle, AlertCircle, Info, Eye, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface AlertCardProps {
  alert: Alert
  onView: () => void
  onMarkRead: () => void
}

const severityConfig = {
  alta: {
    icon: AlertTriangle,
    bgColor: "bg-destructive/10",
    borderColor: "border-destructive/30",
    iconColor: "text-destructive",
    label: "Alta",
  },
  media: {
    icon: AlertCircle,
    bgColor: "bg-warning/10",
    borderColor: "border-warning/30",
    iconColor: "text-warning",
    label: "Media",
  },
  baja: {
    icon: Info,
    bgColor: "bg-primary/10",
    borderColor: "border-primary/30",
    iconColor: "text-primary",
    label: "Baja",
  },
}

const tipoLabels: Record<string, string> = {
  deuda_mes: "Deuda del mes",
  deuda_acumulada: "Deuda acumulada",
  sin_pago: "Sin pago reciente",
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export function AlertCard({ alert, onView, onMarkRead }: AlertCardProps) {
  const config = severityConfig[alert.severidad]
  const Icon = config.icon

  return (
    <Card className={cn("transition-all", alert.leida ? "opacity-60" : config.borderColor, "border")}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className={cn("flex h-10 w-10 items-center justify-center rounded-full flex-shrink-0", config.bgColor)}>
            <Icon className={cn("h-5 w-5", config.iconColor)} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-foreground">{alert.clienteNombre}</p>
                <p className="text-sm text-muted-foreground">{tipoLabels[alert.tipo]}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span
                  className={cn(
                    "text-xs px-2 py-0.5 rounded-full font-medium",
                    alert.severidad === "alta" && "bg-destructive/15 text-destructive",
                    alert.severidad === "media" && "bg-warning/15 text-warning-foreground",
                    alert.severidad === "baja" && "bg-primary/15 text-primary",
                  )}
                >
                  {config.label}
                </span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mt-2">{alert.mensaje}</p>

            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
              <span className="text-xs text-muted-foreground">{formatDate(alert.fechaCreacion)}</span>
              <div className="flex items-center gap-2">
                {!alert.leida && (
                  <Button variant="ghost" size="sm" onClick={onMarkRead}>
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Marcar leída
                  </Button>
                )}
                <Button variant="outline" size="sm" onClick={onView}>
                  <Eye className="h-4 w-4 mr-1" />
                  Ver cliente
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
