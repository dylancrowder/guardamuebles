"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BadgeStatus } from "@/components/ui/badge-status"
import { Modal } from "@/components/ui/modal"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ClientForm } from "@/components/clients/client-form"
import { Checkbox } from "@/components/ui/checkbox"
import {
  ArrowLeft,
  Edit,
  Trash2,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  FileText,
  Download,
  Upload,
  Package,
  History,
  CreditCard,
  Plus,
  ImageIcon,
  Send,
  MessageCircle,
  CheckCircle,
  AlertTriangle,
  X,
  StickyNote,
  Eye,
  RefreshCw,
} from "lucide-react"
import type { Client, ClientFormData, InventoryItem, Payment, MovementHistory } from "@/types"

// Mock data
const mockClient: Client = {
  id: "1",
  nombreCompleto: "María González",
  documento: "25.789.456",
  telefono: "+54 11 4567-8901",
  email: "maria.gonzalez@email.com",
  direccion: "Av. Corrientes 1234, Piso 5, Depto B, CABA",
  fechaIngreso: "2024-01-15",
  montoMensual: 25000,
  pdfInventario: "/inventarios/maria-gonzalez-inventario.pdf",
  pdfFirmado: "/contratos/maria-gonzalez-contrato.pdf",
  estado: "activo",
  deudaTotal: 0,
  proximoVencimiento: "2025-01-05",
  notas: "Cliente puntual. Prefiere comunicación por WhatsApp.",
  createdAt: "2024-01-15",
  updatedAt: "2024-12-01",
}

const mockItems: InventoryItem[] = [
  {
    id: "1",
    clienteId: "1",
    nombre: "Sofá 3 cuerpos",
    descripcion: "Sofá de cuero marrón con patas de madera",
    estado: "bueno",
    fechaIngreso: "2024-01-15",
    observaciones: "Pequeño rayón en el apoyabrazos derecho",
    fotos: [
      { id: "1", itemId: "1", url: "/brown-leather-sofa-front-view.jpg", fechaSubida: "2024-01-15" },
      { id: "2", itemId: "1", url: "/brown-leather-sofa-side-view.jpg", fechaSubida: "2024-01-15" },
    ],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-15",
  },
  {
    id: "2",
    clienteId: "1",
    nombre: "Mesa de comedor",
    descripcion: "Mesa rectangular de madera maciza para 6 personas",
    estado: "excelente",
    fechaIngreso: "2024-01-15",
    fotos: [{ id: "3", itemId: "2", url: "/wooden-dining-table.png", fechaSubida: "2024-01-15" }],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-15",
  },
  {
    id: "3",
    clienteId: "1",
    nombre: "Heladera Samsung",
    descripcion: "Heladera no frost 350L color gris",
    estado: "bueno",
    fechaIngreso: "2024-01-15",
    fotos: [],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-15",
  },
  {
    id: "4",
    clienteId: "1",
    nombre: "Cama matrimonial",
    descripcion: "Sommier con colchón 2 plazas",
    estado: "regular",
    fechaIngreso: "2024-01-15",
    observaciones: "Colchón con leve hundimiento en el centro",
    fotos: [{ id: "4", itemId: "4", url: "/double-bed-mattress.jpg", fechaSubida: "2024-01-15" }],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-15",
  },
]

const mockPayments: Payment[] = [
  {
    id: "1",
    clienteId: "1",
    monto: 25000,
    fechaPago: "2024-12-01",
    fechaVencimiento: "2024-12-05",
    estado: "pagado",
    metodoPago: "Transferencia",
    referencia: "TRF-001234",
    createdAt: "2024-12-01",
  },
  {
    id: "2",
    clienteId: "1",
    monto: 25000,
    fechaPago: "2024-11-03",
    fechaVencimiento: "2024-11-05",
    estado: "pagado",
    metodoPago: "Efectivo",
    createdAt: "2024-11-03",
  },
  {
    id: "3",
    clienteId: "1",
    monto: 25000,
    fechaPago: "2024-10-02",
    fechaVencimiento: "2024-10-05",
    estado: "pagado",
    metodoPago: "Transferencia",
    referencia: "TRF-000987",
    createdAt: "2024-10-02",
  },
  {
    id: "4",
    clienteId: "1",
    monto: 25000,
    fechaPago: "2024-09-04",
    fechaVencimiento: "2024-09-05",
    estado: "pagado",
    metodoPago: "Efectivo",
    createdAt: "2024-09-04",
  },
]

const mockHistory: MovementHistory[] = [
  {
    id: "1",
    clienteId: "1",
    accion: "pago_registrado",
    descripcion: "Pago de $25.000 registrado - Método: Transferencia",
    usuario: "Admin",
    fecha: "2024-12-01",
    hora: "14:30",
  },
  {
    id: "2",
    clienteId: "1",
    accion: "foto_subida",
    descripcion: "Nueva foto agregada al objeto 'Sofá 3 cuerpos'",
    usuario: "Admin",
    fecha: "2024-11-28",
    hora: "10:15",
  },
  {
    id: "3",
    clienteId: "1",
    accion: "objeto_editado",
    descripcion: "Observaciones actualizadas en 'Sofá 3 cuerpos': Agregado detalle de rayón",
    usuario: "Admin",
    fecha: "2024-11-25",
    hora: "16:45",
  },
  {
    id: "4",
    clienteId: "1",
    accion: "objeto_agregado",
    descripcion: "Nuevo objeto agregado: 'Cama matrimonial'",
    usuario: "Admin",
    fecha: "2024-11-20",
    hora: "09:00",
  },
  {
    id: "5",
    clienteId: "1",
    accion: "pdf_cargado",
    descripcion: "Contrato firmado cargado al sistema",
    usuario: "Admin",
    fecha: "2024-01-15",
    hora: "11:30",
  },
  {
    id: "6",
    clienteId: "1",
    accion: "cliente_creado",
    descripcion: "Cliente registrado en el sistema",
    usuario: "Admin",
    fecha: "2024-01-15",
    hora: "10:00",
  },
]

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

const itemStateVariants: Record<string, "success" | "info" | "warning" | "destructive"> = {
  excelente: "success",
  bueno: "info",
  regular: "warning",
  deteriorado: "destructive",
}

const paymentStatusVariants: Record<string, "success" | "warning" | "destructive"> = {
  pagado: "success",
  pendiente: "warning",
  vencido: "destructive",
}

const historyIcons: Record<string, typeof Package> = {
  objeto_agregado: Plus,
  objeto_eliminado: Trash2,
  objeto_editado: Edit,
  foto_subida: ImageIcon,
  foto_eliminada: X,
  pdf_cargado: FileText,
  pago_registrado: DollarSign,
  datos_editados: Edit,
  recordatorio_enviado: Send,
  cliente_creado: User,
  deuda_saldada: CheckCircle,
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

export default function ClientDetailPage() {
  const params = useParams()
  const id = params.id as string
  const router = useRouter()
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isAddItemModalOpen, setIsAddItemModalOpen] = useState(false)
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null)
  const [isEditItemModalOpen, setIsEditItemModalOpen] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSendContractModalOpen, setIsSendContractModalOpen] = useState(false)
  const [isPriceAdjustModalOpen, setIsPriceAdjustModalOpen] = useState(false)
  const [adjustPriceOnAdd, setAdjustPriceOnAdd] = useState(false)
  const [newItemPriceIncrease, setNewItemPriceIncrease] = useState(0)
  const [reminderSent, setReminderSent] = useState<{ type: string; date: string } | null>(null)
  const contractInputRef = useRef<HTMLInputElement>(null)
  const inventoryInputRef = useRef<HTMLInputElement>(null)

  const client = mockClient
  const totalPagado = mockPayments.filter((p) => p.estado === "pagado").reduce((acc, p) => acc + p.monto, 0)

  const handleUpdateClient = async (data: ClientFormData) => {
    setIsLoading(true)
    try {
      // await clientApi.update(id, data)
      setIsEditModalOpen(false)
    } catch (error) {
      console.error("Error updating client:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePdfUpload = async (type: "contrato" | "inventario", file: File) => {
    setIsLoading(true)
    try {
      // API call to upload PDF
      // await clientApi.uploadPdf(id, type, file)
      console.log(`Uploading ${type} PDF:`, file.name)
      // This would register in history: "Nuevo contrato firmado cargado" or "PDF de inventario actualizado"
    } catch (error) {
      console.error("Error uploading PDF:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownloadPdf = (pdfUrl: string, filename: string) => {
    // In production, this would be a proper download from your API
    const link = document.createElement("a")
    link.href = pdfUrl
    link.download = filename
    link.click()
  }

  const handleSendContract = (type: "email" | "whatsapp") => {
    const mensaje = `Estimado/a ${client.nombreCompleto}, adjuntamos el contrato de almacenamiento para su revisión. Por favor, confirme la recepción del mismo. Gracias por confiar en nuestros servicios.`
    const contractUrl = client.pdfFirmado || ""

    if (type === "whatsapp") {
      const phone = client.telefono.replace(/[^0-9]/g, "")
      // WhatsApp doesn't support direct file attachments via URL, so we include a message with instructions
      const fullMessage = `${mensaje}\n\nPuede descargar su contrato desde: ${window.location.origin}${contractUrl}`
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(fullMessage)}`, "_blank")
    } else {
      const subject = "Contrato de Almacenamiento - MudaGuard"
      const body = `${mensaje}\n\nAdjuntamos el contrato para su revisión.\n\nSaludos cordiales,\nEquipo MudaGuard`
      window.open(
        `mailto:${client.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
        "_blank",
      )
    }

    setIsSendContractModalOpen(false)
    // Register in history that contract was sent
  }

  const handleSendReminder = (type: "email" | "whatsapp") => {
    const mensaje = `Estimado/a ${client.nombreCompleto}, le recordamos que su pago mensual de ${formatCurrency(client.montoMensual)} se encuentra pendiente. Por favor, regularice su situación a la brevedad. Gracias.`

    if (type === "whatsapp") {
      const phone = client.telefono.replace(/[^0-9]/g, "")
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(mensaje)}`, "_blank")
    } else {
      window.open(
        `mailto:${client.email}?subject=Recordatorio de pago - MudaGuard&body=${encodeURIComponent(mensaje)}`,
        "_blank",
      )
    }
    setReminderSent({ type, date: new Date().toISOString() })
    // API call to register reminder in history
  }

  const handleAddItem = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      // API call to add item
      // If adjustPriceOnAdd is true, also update the monthly price
      if (adjustPriceOnAdd && newItemPriceIncrease > 0) {
        // await clientApi.updateMonthlyPrice(id, client.montoMensual + newItemPriceIncrease)
        console.log("Price increased by:", newItemPriceIncrease)
      }
      setIsAddItemModalOpen(false)
      setAdjustPriceOnAdd(false)
      setNewItemPriceIncrease(0)
    } catch (error) {
      console.error("Error adding item:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRemoveItem = async (item: InventoryItem, adjustPrice: boolean, priceDecrease: number) => {
    setIsLoading(true)
    try {
      // API call to remove item
      if (adjustPrice && priceDecrease > 0) {
        // await clientApi.updateMonthlyPrice(id, client.montoMensual - priceDecrease)
        console.log("Price decreased by:", priceDecrease)
      }
      // Register in history: "Objeto eliminado: {nombre}" and if price changed: "Monto mensual ajustado"
    } catch (error) {
      console.error("Error removing item:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePriceAdjustment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newPrice = Number(formData.get("newPrice"))
    const reason = formData.get("reason") as string

    setIsLoading(true)
    try {
      // await clientApi.updateMonthlyPrice(id, newPrice)
      console.log("Price adjusted to:", newPrice, "Reason:", reason)
      // Register in history: "Monto mensual ajustado de $X a $Y - Motivo: {reason}"
      setIsPriceAdjustModalOpen(false)
    } catch (error) {
      console.error("Error adjusting price:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegisterPayment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      // API call to register payment
      setIsPaymentModalOpen(false)
    } catch (error) {
      console.error("Error registering payment:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-xl font-semibold text-foreground">{client.nombreCompleto}</h2>
            <p className="text-sm text-muted-foreground">Cliente desde {formatDate(client.fechaIngreso)}</p>
          </div>
          <BadgeStatus status={statusLabels[client.estado]} variant={statusVariants[client.estado]} size="md" />
          {reminderSent && (
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
              Recordatorio enviado ({reminderSent.type}) - {formatDate(reminderSent.date)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {client.estado === "moroso" && (
            <div className="flex items-center gap-1">
              <Button variant="outline" size="sm" onClick={() => handleSendReminder("whatsapp")}>
                <MessageCircle className="h-4 w-4 mr-1" />
                WhatsApp
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleSendReminder("email")}>
                <Mail className="h-4 w-4 mr-1" />
                Email
              </Button>
            </div>
          )}
          <Button variant="outline" onClick={() => setIsEditModalOpen(true)}>
            <Edit className="h-4 w-4 mr-2" />
            Editar
          </Button>
          <Button variant="destructive">
            <Trash2 className="h-4 w-4 mr-2" />
            Eliminar
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Objetos Almacenados</p>
                <p className="text-2xl font-bold">{mockItems.length}</p>
              </div>
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card
          className="cursor-pointer hover:bg-muted/50 transition-colors"
          onClick={() => setIsPriceAdjustModalOpen(true)}
        >
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monto Mensual</p>
                <p className="text-2xl font-bold">{formatCurrency(client.montoMensual)}</p>
              </div>
              <div className="flex flex-col items-center">
                <DollarSign className="h-8 w-8 text-muted-foreground" />
                <span className="text-xs text-primary">Ajustar</span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Pagado</p>
                <p className="text-2xl font-bold text-green-500">{formatCurrency(totalPagado)}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Deuda Actual</p>
                <p className={`text-2xl font-bold ${client.deudaTotal > 0 ? "text-destructive" : "text-green-500"}`}>
                  {client.deudaTotal > 0 ? formatCurrency(client.deudaTotal) : "Sin deuda"}
                </p>
              </div>
              {client.deudaTotal > 0 ? (
                <AlertTriangle className="h-8 w-8 text-destructive" />
              ) : (
                <CheckCircle className="h-8 w-8 text-green-500" />
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Client Info */}
        <div className="space-y-6">
          {/* Personal Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <User className="h-4 w-4" />
                Información Personal
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{client.documento}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <a href={`tel:${client.telefono}`} className="text-sm text-primary hover:underline">
                  {client.telefono}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a href={`mailto:${client.email}`} className="text-sm text-primary hover:underline">
                  {client.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <span className="text-sm">{client.direccion}</span>
              </div>
            </CardContent>
          </Card>

          {/* Service Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Información del Servicio
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Fecha de ingreso</span>
                <span className="text-sm font-medium">{formatDate(client.fechaIngreso)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Próximo vencimiento</span>
                <span className="text-sm font-medium">
                  {client.proximoVencimiento ? formatDate(client.proximoVencimiento) : "-"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Último pago</span>
                <span className="text-sm font-medium">
                  {mockPayments[0] ? formatDate(mockPayments[0].fechaPago) : "-"}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          {client.notas && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <StickyNote className="h-4 w-4" />
                  Notas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{client.notas}</p>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Documentos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Hidden file inputs */}
              <input
                type="file"
                ref={contractInputRef}
                accept=".pdf"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handlePdfUpload("contrato", file)
                }}
              />
              <input
                type="file"
                ref={inventoryInputRef}
                accept=".pdf"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handlePdfUpload("inventario", file)
                }}
              />

              {/* Signed Contract */}
              <div className="p-3 bg-muted/50 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Contrato Firmado</p>
                      <p className="text-xs text-muted-foreground">
                        {client.pdfFirmado ? "Subido el " + formatDate(client.fechaIngreso) : "No cargado"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {client.pdfFirmado && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs h-7 bg-transparent"
                        onClick={() => handleDownloadPdf(client.pdfFirmado!, `contrato-${client.nombreCompleto}.pdf`)}
                      >
                        <Download className="h-3 w-3 mr-1" />
                        Descargar
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs h-7 bg-transparent"
                        onClick={() => window.open(client.pdfFirmado!, "_blank")}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        Ver
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs h-7 bg-transparent"
                        onClick={() => setIsSendContractModalOpen(true)}
                      >
                        <Send className="h-3 w-3 mr-1" />
                        Enviar
                      </Button>
                    </>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs h-7 bg-transparent"
                    onClick={() => contractInputRef.current?.click()}
                  >
                    {client.pdfFirmado ? (
                      <>
                        <RefreshCw className="h-3 w-3 mr-1" />
                        Reemplazar
                      </>
                    ) : (
                      <>
                        <Upload className="h-3 w-3 mr-1" />
                        Subir
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Inventory PDF */}
              <div className="p-3 bg-muted/50 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-orange-500" />
                    <div>
                      <p className="text-sm font-medium">Inventario Inicial</p>
                      <p className="text-xs text-muted-foreground">
                        {client.pdfInventario ? "Subido el " + formatDate(client.fechaIngreso) : "No cargado"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {client.pdfInventario && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs h-7 bg-transparent"
                        onClick={() =>
                          handleDownloadPdf(client.pdfInventario!, `inventario-${client.nombreCompleto}.pdf`)
                        }
                      >
                        <Download className="h-3 w-3 mr-1" />
                        Descargar
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs h-7 bg-transparent"
                        onClick={() => window.open(client.pdfInventario!, "_blank")}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        Ver
                      </Button>
                    </>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs h-7 bg-transparent"
                    onClick={() => inventoryInputRef.current?.click()}
                  >
                    {client.pdfInventario ? (
                      <>
                        <RefreshCw className="h-3 w-3 mr-1" />
                        Reemplazar
                      </>
                    ) : (
                      <>
                        <Upload className="h-3 w-3 mr-1" />
                        Subir
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Tabs */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="inventario" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="inventario" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Objetos ({mockItems.length})
              </TabsTrigger>
              <TabsTrigger value="pagos" className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Pagos ({mockPayments.length})
              </TabsTrigger>
              <TabsTrigger value="historial" className="flex items-center gap-2">
                <History className="h-4 w-4" />
                Movimientos
              </TabsTrigger>
            </TabsList>

            {/* Inventory Tab */}
            <TabsContent value="inventario" className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {mockItems.length} objetos almacenados - {mockItems.reduce((acc, item) => acc + item.fotos.length, 0)}{" "}
                  fotos
                </p>
                <Button onClick={() => setIsAddItemModalOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Objeto
                </Button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {mockItems.map((item) => (
                  <Card key={item.id} className="overflow-hidden">
                    <div className="aspect-video bg-muted relative">
                      {item.fotos.length > 0 ? (
                        <>
                          <img
                            src={item.fotos[0].url || "/placeholder.svg"}
                            alt={item.nombre}
                            className="w-full h-full object-cover cursor-pointer"
                            onClick={() => setSelectedPhoto(item.fotos[0].url)}
                          />
                          {item.fotos.length > 1 && (
                            <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                              +{item.fotos.length - 1} fotos
                            </span>
                          )}
                        </>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="h-12 w-12 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium">{item.nombre}</h4>
                        <BadgeStatus
                          status={item.estado.charAt(0).toUpperCase() + item.estado.slice(1)}
                          variant={itemStateVariants[item.estado]}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{item.descripcion}</p>
                      {item.observaciones && <p className="text-xs text-orange-500 mb-2">Obs: {item.observaciones}</p>}
                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <span className="text-xs text-muted-foreground">Ingreso: {formatDate(item.fechaIngreso)}</span>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => {
                              setSelectedItem(item)
                              setIsPhotoModalOpen(true)
                            }}
                          >
                            <ImageIcon className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => {
                              setSelectedItem(item)
                              setIsEditItemModalOpen(true)
                            }}
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-destructive"
                            onClick={() => {
                              setSelectedItem(item)
                              // Show confirm dialog with price adjustment option
                            }}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Payments Tab */}
            <TabsContent value="pagos" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{mockPayments.length} pagos registrados</p>
                  {client.deudaTotal > 0 && (
                    <p className="text-sm text-destructive font-medium">
                      Deuda pendiente: {formatCurrency(client.deudaTotal)}
                    </p>
                  )}
                </div>
                <Button onClick={() => setIsPaymentModalOpen(true)}>
                  <CreditCard className="h-4 w-4 mr-2" />
                  Registrar Pago
                </Button>
              </div>

              <Card>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {mockPayments.map((payment) => (
                      <div key={payment.id} className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-4">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-full ${
                              payment.estado === "pagado" ? "bg-green-500/10" : "bg-destructive/10"
                            }`}
                          >
                            <DollarSign
                              className={`h-5 w-5 ${payment.estado === "pagado" ? "text-green-500" : "text-destructive"}`}
                            />
                          </div>
                          <div>
                            <p className="font-medium">{formatCurrency(payment.monto)}</p>
                            <p className="text-sm text-muted-foreground">
                              {payment.metodoPago}
                              {payment.referencia && ` - Ref: ${payment.referencia}`}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <BadgeStatus
                            status={payment.estado.charAt(0).toUpperCase() + payment.estado.slice(1)}
                            variant={paymentStatusVariants[payment.estado]}
                          />
                          <p className="text-sm text-muted-foreground mt-1">{formatDate(payment.fechaPago)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* History Tab */}
            <TabsContent value="historial" className="space-y-4">
              <p className="text-sm text-muted-foreground">{mockHistory.length} movimientos registrados</p>

              <Card>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {mockHistory.map((entry) => {
                      const Icon = historyIcons[entry.accion] || History
                      return (
                        <div key={entry.id} className="flex items-start gap-4 p-4">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                            <Icon className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{entry.descripcion}</p>
                            <p className="text-xs text-muted-foreground">
                              {entry.usuario} - {formatDate(entry.fecha)} a las {entry.hora}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Edit Client Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Editar Cliente"
        description="Modifique los datos del cliente"
        size="lg"
      >
        <ClientForm
          initialData={client}
          onSubmit={handleUpdateClient}
          onCancel={() => setIsEditModalOpen(false)}
          isLoading={isLoading}
        />
      </Modal>

      <Modal
        isOpen={isAddItemModalOpen}
        onClose={() => {
          setIsAddItemModalOpen(false)
          setAdjustPriceOnAdd(false)
          setNewItemPriceIncrease(0)
        }}
        title="Agregar Objeto"
        description="Complete los datos del nuevo objeto a almacenar"
      >
        <form onSubmit={handleAddItem} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nombre">Nombre del objeto *</Label>
            <Input id="nombre" placeholder="Ej: Sofá 3 cuerpos" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción *</Label>
            <Textarea id="descripcion" placeholder="Descripción detallada del objeto" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="estado">Estado *</Label>
            <Select required>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="excelente">Excelente</SelectItem>
                <SelectItem value="bueno">Bueno</SelectItem>
                <SelectItem value="regular">Regular</SelectItem>
                <SelectItem value="deteriorado">Deteriorado</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="observaciones">Observaciones</Label>
            <Textarea id="observaciones" placeholder="Notas adicionales, daños previos, etc." />
          </div>
          <div className="space-y-2">
            <Label>Fotos</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <ImageIcon className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Arrastra fotos aquí o haz clic para seleccionar</p>
              <Input type="file" accept="image/*" multiple className="hidden" id="fotos" />
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-2 bg-transparent"
                onClick={() => document.getElementById("fotos")?.click()}
              >
                Seleccionar Fotos
              </Button>
            </div>
          </div>

          <div className="p-3 bg-muted/50 rounded-lg space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="adjustPrice"
                checked={adjustPriceOnAdd}
                onCheckedChange={(checked) => setAdjustPriceOnAdd(checked as boolean)}
              />
              <Label htmlFor="adjustPrice" className="text-sm font-medium cursor-pointer">
                Ajustar monto mensual por este objeto
              </Label>
            </div>
            {adjustPriceOnAdd && (
              <div className="space-y-2">
                <Label htmlFor="priceIncrease">Incremento mensual</Label>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">+$</span>
                  <Input
                    id="priceIncrease"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={newItemPriceIncrease || ""}
                    onChange={(e) => setNewItemPriceIncrease(Number(e.target.value))}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Nuevo monto: {formatCurrency(client.montoMensual + newItemPriceIncrease)}
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsAddItemModalOpen(false)
                setAdjustPriceOnAdd(false)
                setNewItemPriceIncrease(0)
              }}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Guardando..." : "Agregar Objeto"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Register Payment Modal */}
      <Modal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        title="Registrar Pago"
        description={`Registrar pago para ${client.nombreCompleto}`}
      >
        <form onSubmit={handleRegisterPayment} className="space-y-4">
          <div className="p-3 bg-muted rounded-lg">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Monto mensual:</span>
              <span className="font-medium">{formatCurrency(client.montoMensual)}</span>
            </div>
            {client.deudaTotal > 0 && (
              <div className="flex justify-between text-sm mt-1">
                <span className="text-muted-foreground">Deuda actual:</span>
                <span className="font-medium text-destructive">{formatCurrency(client.deudaTotal)}</span>
              </div>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="monto">Monto a pagar *</Label>
            <Input
              id="monto"
              type="number"
              placeholder="0"
              defaultValue={client.deudaTotal > 0 ? client.deudaTotal : client.montoMensual}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fechaPago">Fecha de pago *</Label>
            <Input id="fechaPago" type="date" defaultValue={new Date().toISOString().split("T")[0]} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="metodoPago">Método de pago *</Label>
            <Select required>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar método" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="efectivo">Efectivo</SelectItem>
                <SelectItem value="transferencia">Transferencia</SelectItem>
                <SelectItem value="mercadopago">MercadoPago</SelectItem>
                <SelectItem value="tarjeta">Tarjeta</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="referencia">Número de referencia</Label>
            <Input id="referencia" placeholder="Ej: TRF-001234" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="notasPago">Notas</Label>
            <Textarea id="notasPago" placeholder="Notas adicionales sobre el pago" />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setIsPaymentModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Registrando..." : "Registrar Pago"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Photo Gallery Modal */}
      <Modal
        isOpen={isPhotoModalOpen}
        onClose={() => {
          setIsPhotoModalOpen(false)
          setSelectedItem(null)
        }}
        title={selectedItem ? `Fotos de ${selectedItem.nombre}` : "Fotos"}
        size="lg"
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Agregar Foto
              </Button>
            </div>
            {selectedItem.fotos.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {selectedItem.fotos.map((foto) => (
                  <div key={foto.id} className="relative group">
                    <img
                      src={foto.url || "/placeholder.svg"}
                      alt={selectedItem.nombre}
                      className="w-full aspect-video object-cover rounded-lg cursor-pointer"
                      onClick={() => setSelectedPhoto(foto.url)}
                    />
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="icon" variant="destructive" className="h-7 w-7">
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Subida: {formatDate(foto.fechaSubida)}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <ImageIcon className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">No hay fotos para este objeto</p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Edit Item Modal */}
      <Modal
        isOpen={isEditItemModalOpen}
        onClose={() => {
          setIsEditItemModalOpen(false)
          setSelectedItem(null)
        }}
        title="Editar Objeto"
        description="Modifique los datos del objeto"
      >
        {selectedItem && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              setIsEditItemModalOpen(false)
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="edit-nombre">Nombre del objeto *</Label>
              <Input id="edit-nombre" defaultValue={selectedItem.nombre} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-descripcion">Descripción *</Label>
              <Textarea id="edit-descripcion" defaultValue={selectedItem.descripcion} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-estado">Estado *</Label>
              <Select defaultValue={selectedItem.estado}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excelente">Excelente</SelectItem>
                  <SelectItem value="bueno">Bueno</SelectItem>
                  <SelectItem value="regular">Regular</SelectItem>
                  <SelectItem value="deteriorado">Deteriorado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-observaciones">Observaciones</Label>
              <Textarea id="edit-observaciones" defaultValue={selectedItem.observaciones || ""} />
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsEditItemModalOpen(false)
                  setSelectedItem(null)
                }}
              >
                Cancelar
              </Button>
              <Button type="submit">Guardar Cambios</Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Full Photo View Modal */}
      <Modal isOpen={!!selectedPhoto} onClose={() => setSelectedPhoto(null)} title="" size="lg">
        {selectedPhoto && (
          <img src={selectedPhoto || "/placeholder.svg"} alt="Foto ampliada" className="w-full h-auto rounded-lg" />
        )}
      </Modal>

      <Modal
        isOpen={isSendContractModalOpen}
        onClose={() => setIsSendContractModalOpen(false)}
        title="Enviar Contrato"
        description={`Enviar contrato a ${client.nombreCompleto}`}
      >
        <div className="space-y-4">
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">
              Se enviará el contrato firmado al cliente por el medio seleccionado.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="flex flex-col items-center py-6 gap-2 bg-transparent"
              onClick={() => handleSendContract("whatsapp")}
            >
              <MessageCircle className="h-8 w-8 text-green-500" />
              <span>WhatsApp</span>
              <span className="text-xs text-muted-foreground">{client.telefono}</span>
            </Button>
            <Button
              variant="outline"
              className="flex flex-col items-center py-6 gap-2 bg-transparent"
              onClick={() => handleSendContract("email")}
            >
              <Mail className="h-8 w-8 text-primary" />
              <span>Email</span>
              <span className="text-xs text-muted-foreground truncate max-w-full">{client.email}</span>
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isPriceAdjustModalOpen}
        onClose={() => setIsPriceAdjustModalOpen(false)}
        title="Ajustar Monto Mensual"
        description="Modifique el monto mensual del cliente"
      >
        <form onSubmit={handlePriceAdjustment} className="space-y-4">
          <div className="p-3 bg-muted/50 rounded-lg">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Monto actual:</span>
              <span className="font-medium">{formatCurrency(client.montoMensual)}</span>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="newPrice">Nuevo monto mensual *</Label>
            <Input
              id="newPrice"
              name="newPrice"
              type="number"
              min="0"
              placeholder="0"
              defaultValue={client.montoMensual}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reason">Motivo del ajuste *</Label>
            <Select name="reason" required>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar motivo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="objeto_agregado">Objeto agregado</SelectItem>
                <SelectItem value="objeto_retirado">Objeto retirado</SelectItem>
                <SelectItem value="renegociacion">Renegociación de tarifa</SelectItem>
                <SelectItem value="descuento">Descuento aplicado</SelectItem>
                <SelectItem value="ajuste_inflacion">Ajuste por inflación</SelectItem>
                <SelectItem value="otro">Otro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="adjustNotes">Notas adicionales</Label>
            <Textarea id="adjustNotes" name="adjustNotes" placeholder="Detalles del ajuste..." />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setIsPriceAdjustModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Guardando..." : "Guardar Ajuste"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
