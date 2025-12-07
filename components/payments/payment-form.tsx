"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { PaymentFormData } from "@/types"
import { Loader2 } from "lucide-react"

const paymentSchema = z.object({
  monto: z.coerce.number().min(1, "El monto debe ser mayor a 0"),
  fechaPago: z.string().min(1, "Seleccione una fecha de pago"),
  metodoPago: z.string().optional(),
  referencia: z.string().optional(),
})

interface PaymentFormProps {
  suggestedAmount?: number
  onSubmit: (data: PaymentFormData) => Promise<void>
  onCancel: () => void
  isLoading?: boolean
}

const paymentMethods = [
  { value: "efectivo", label: "Efectivo" },
  { value: "transferencia", label: "Transferencia Bancaria" },
  { value: "tarjeta_debito", label: "Tarjeta de Débito" },
  { value: "tarjeta_credito", label: "Tarjeta de Crédito" },
  { value: "mercadopago", label: "MercadoPago" },
  { value: "otro", label: "Otro" },
]

export function PaymentForm({ suggestedAmount, onSubmit, onCancel, isLoading }: PaymentFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      monto: suggestedAmount || 0,
      fechaPago: new Date().toISOString().split("T")[0],
      metodoPago: "transferencia",
    },
  })

  const metodoPago = watch("metodoPago")

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="monto">Monto ($)</Label>
        <Input id="monto" type="number" placeholder="25000" {...register("monto")} />
        {errors.monto && <p className="text-xs text-destructive">{errors.monto.message}</p>}
        {suggestedAmount && (
          <Button
            type="button"
            variant="link"
            size="sm"
            className="px-0 h-auto text-xs"
            onClick={() => setValue("monto", suggestedAmount)}
          >
            Usar monto mensual: ${suggestedAmount.toLocaleString()}
          </Button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="fechaPago">Fecha de Pago</Label>
          <Input id="fechaPago" type="date" {...register("fechaPago")} />
          {errors.fechaPago && <p className="text-xs text-destructive">{errors.fechaPago.message}</p>}
        </div>

        <div className="space-y-2">
          <Label>Método de Pago</Label>
          <Select value={metodoPago} onValueChange={(value) => setValue("metodoPago", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccione método" />
            </SelectTrigger>
            <SelectContent>
              {paymentMethods.map((method) => (
                <SelectItem key={method.value} value={method.value}>
                  {method.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="referencia">Referencia / Comprobante (Opcional)</Label>
        <Input id="referencia" placeholder="Ej: TRF-001234" {...register("referencia")} />
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-border">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Registrar Pago
        </Button>
      </div>
    </form>
  )
}
