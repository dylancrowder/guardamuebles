"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Client, ClientFormData } from "@/types"
import { Loader2 } from "lucide-react"

const clientSchema = z.object({
  nombreCompleto: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  documento: z.string().min(5, "El documento debe tener al menos 5 caracteres"),
  telefono: z.string().min(8, "El teléfono debe tener al menos 8 caracteres"),
  email: z.string().email("Ingrese un email válido"),
  direccion: z.string().min(5, "La dirección debe tener al menos 5 caracteres"),
  fechaIngreso: z.string().min(1, "Seleccione una fecha de ingreso"),
  montoMensual: z.coerce.number().min(1, "El monto debe ser mayor a 0"),
})

interface ClientFormProps {
  initialData?: Client
  onSubmit: (data: ClientFormData) => Promise<void>
  onCancel: () => void
  isLoading?: boolean
}

export function ClientForm({ initialData, onSubmit, onCancel, isLoading }: ClientFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
    defaultValues: initialData
      ? {
          nombreCompleto: initialData.nombreCompleto,
          documento: initialData.documento,
          telefono: initialData.telefono,
          email: initialData.email,
          direccion: initialData.direccion,
          fechaIngreso: initialData.fechaIngreso.split("T")[0],
          montoMensual: initialData.montoMensual,
        }
      : {
          fechaIngreso: new Date().toISOString().split("T")[0],
        },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="nombreCompleto">Nombre Completo</Label>
          <Input id="nombreCompleto" placeholder="Juan Pérez" {...register("nombreCompleto")} />
          {errors.nombreCompleto && <p className="text-xs text-destructive">{errors.nombreCompleto.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="documento">Documento (DNI/Pasaporte)</Label>
          <Input id="documento" placeholder="12345678" {...register("documento")} />
          {errors.documento && <p className="text-xs text-destructive">{errors.documento.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="telefono">Teléfono</Label>
          <Input id="telefono" placeholder="+54 11 1234-5678" {...register("telefono")} />
          {errors.telefono && <p className="text-xs text-destructive">{errors.telefono.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="juan@ejemplo.com" {...register("email")} />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="direccion">Dirección</Label>
          <Input id="direccion" placeholder="Av. Corrientes 1234, CABA" {...register("direccion")} />
          {errors.direccion && <p className="text-xs text-destructive">{errors.direccion.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="fechaIngreso">Fecha de Ingreso</Label>
          <Input id="fechaIngreso" type="date" {...register("fechaIngreso")} />
          {errors.fechaIngreso && <p className="text-xs text-destructive">{errors.fechaIngreso.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="montoMensual">Monto Mensual ($)</Label>
          <Input id="montoMensual" type="number" placeholder="15000" {...register("montoMensual")} />
          {errors.montoMensual && <p className="text-xs text-destructive">{errors.montoMensual.message}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-border">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {initialData ? "Guardar Cambios" : "Crear Cliente"}
        </Button>
      </div>
    </form>
  )
}
