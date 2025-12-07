import { z } from "zod"

export const clientSchema = z.object({
  nombreCompleto: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  documento: z.string().min(5, "El documento debe tener al menos 5 caracteres"),
  telefono: z.string().min(8, "El teléfono debe tener al menos 8 caracteres"),
  email: z.string().email("Ingrese un email válido"),
  direccion: z.string().min(5, "La dirección debe tener al menos 5 caracteres"),
  fechaIngreso: z.string().min(1, "Seleccione una fecha de ingreso"),
  montoMensual: z.coerce.number().min(1, "El monto debe ser mayor a 0"),
})

export const itemSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  descripcion: z.string().min(5, "La descripción debe tener al menos 5 caracteres"),
  categoria: z.string().min(1, "Seleccione una categoría"),
  estado: z.enum(["excelente", "bueno", "regular", "deteriorado"]),
  observaciones: z.string().optional(),
})

export const paymentSchema = z.object({
  monto: z.coerce.number().min(1, "El monto debe ser mayor a 0"),
  fechaPago: z.string().min(1, "Seleccione una fecha de pago"),
  metodoPago: z.string().optional(),
  referencia: z.string().optional(),
})

export type ClientFormData = z.infer<typeof clientSchema>
export type ItemFormData = z.infer<typeof itemSchema>
export type PaymentFormData = z.infer<typeof paymentSchema>
