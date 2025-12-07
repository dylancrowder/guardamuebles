"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { BadgeStatus } from "@/components/ui/badge-status"
import type { Client } from "@/types"
import { User, Phone, Mail, MapPin, Calendar, DollarSign } from "lucide-react"

interface ClientCardProps {
  client: Client
  onClick?: () => void
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
  }).format(value)
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

const statusVariants: Record<string, "success" | "warning" | "destructive"> = {
  activo: "success",
  inactivo: "warning",
  moroso: "destructive",
}

const statusLabels: Record<string, string> = {
  activo: "Activo",
  inactivo: "Inactivo",
  moroso: "Moroso",
}

export function ClientCard({ client, onClick }: ClientCardProps) {
  return (
    <Card className="cursor-pointer transition-all hover:shadow-md hover:border-primary/30" onClick={onClick}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{client.nombreCompleto}</h3>
              <p className="text-sm text-muted-foreground">{client.documento}</p>
            </div>
          </div>
          <BadgeStatus status={statusLabels[client.estado]} variant={statusVariants[client.estado]} />
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="grid gap-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span>{client.telefono}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-4 w-4" />
            <span className="truncate">{client.email}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="truncate">{client.direccion}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border mt-3">
          <div className="flex items-center gap-1 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Ingreso:</span>
            <span className="font-medium">{formatDate(client.fechaIngreso)}</span>
          </div>
          <div className="flex items-center gap-1 text-sm">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{formatCurrency(client.montoMensual)}/mes</span>
          </div>
        </div>

        {client.deudaTotal > 0 && (
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <span className="text-sm text-muted-foreground">Deuda total:</span>
            <span className="text-sm font-semibold text-destructive">{formatCurrency(client.deudaTotal)}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
