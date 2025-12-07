"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  DollarSign,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Send,
  User,
  Calendar,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Mock data for morosos
const mockMorosos = [
  {
    id: "1",
    nombreCompleto: "Juan Pérez",
    email: "juan.perez@email.com",
    telefono: "+54 9 11 1234-5678",
    deudaTotal: 45000,
    mesesAdeudados: 2,
    ultimoPago: "2024-10-15",
    fechaVencimiento: "2024-12-01",
    recordatorioEnviado: false,
    fechaRecordatorio: null,
    tipoRecordatorio: null,
  },
  {
    id: "2",
    nombreCompleto: "María González",
    email: "maria.gonzalez@email.com",
    telefono: "+54 9 11 2345-6789",
    deudaTotal: 67500,
    mesesAdeudados: 3,
    ultimoPago: "2024-09-20",
    fechaVencimiento: "2024-11-01",
    recordatorioEnviado: true,
    fechaRecordatorio: "2024-12-05",
    tipoRecordatorio: "whatsapp",
  },
  {
    id: "3",
    nombreCompleto: "Carlos Rodríguez",
    email: "carlos.rodriguez@email.com",
    telefono: "+54 9 11 3456-7890",
    deudaTotal: 22500,
    mesesAdeudados: 1,
    ultimoPago: "2024-11-10",
    fechaVencimiento: "2024-12-01",
    recordatorioEnviado: true,
    fechaRecordatorio: "2024-12-03",
    tipoRecordatorio: "email",
  },
]

// Mock data for payment history
const mockPaymentHistory = [
  {
    id: "p1",
    clienteId: "c1",
    clienteNombre: "Ana Martínez",
    monto: 22500,
    fechaPago: "2024-12-06",
    metodoPago: "Transferencia",
    referencia: "TRF-001234",
    estado: "pagado",
  },
  {
    id: "p2",
    clienteId: "c2",
    clienteNombre: "Pedro López",
    monto: 15000,
    fechaPago: "2024-12-05",
    metodoPago: "Efectivo",
    referencia: "",
    estado: "pagado",
  },
  {
    id: "p3",
    clienteId: "c3",
    clienteNombre: "Laura Sánchez",
    monto: 30000,
    fechaPago: "2024-12-04",
    metodoPago: "Mercado Pago",
    referencia: "MP-98765",
    estado: "pagado",
  },
  {
    id: "p4",
    clienteId: "c4",
    clienteNombre: "Roberto Gómez",
    monto: 22500,
    fechaPago: "2024-12-03",
    metodoPago: "Transferencia",
    referencia: "TRF-001233",
    estado: "pagado",
  },
]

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
    month: "2-digit",
    year: "numeric",
  })
}

export default function PagosPage() {
  const { toast } = useToast()
  const [morosos, setMorosos] = useState(mockMorosos)
  const [payments, setPayments] = useState(mockPaymentHistory)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedMoroso, setSelectedMoroso] = useState<(typeof mockMorosos)[0] | null>(null)
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false)
  const [isReminderDialogOpen, setIsReminderDialogOpen] = useState(false)
  const [paymentForm, setPaymentForm] = useState({
    monto: "",
    metodoPago: "",
    referencia: "",
    notas: "",
  })

  const filteredMorosos = morosos.filter(
    (m) =>
      m.nombreCompleto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalDeudaMorosos = morosos.reduce((acc, m) => acc + m.deudaTotal, 0)

  const handleSendReminder = (tipo: "email" | "whatsapp") => {
    if (!selectedMoroso) return

    const mensaje = `Estimado/a ${selectedMoroso.nombreCompleto}, le recordamos que tiene un saldo pendiente de ${formatCurrency(selectedMoroso.deudaTotal)} correspondiente a ${selectedMoroso.mesesAdeudados} mes(es) de almacenamiento. Por favor, regularice su situación a la brevedad. Gracias.`

    if (tipo === "whatsapp") {
      const phone = selectedMoroso.telefono.replace(/\D/g, "")
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(mensaje)}`, "_blank")
    } else {
      const subject = encodeURIComponent("Recordatorio de Pago Pendiente - MudaGuard")
      window.open(`mailto:${selectedMoroso.email}?subject=${subject}&body=${encodeURIComponent(mensaje)}`, "_blank")
    }

    // Mark reminder as sent
    setMorosos((prev) =>
      prev.map((m) =>
        m.id === selectedMoroso.id
          ? {
              ...m,
              recordatorioEnviado: true,
              fechaRecordatorio: new Date().toISOString().split("T")[0],
              tipoRecordatorio: tipo,
            }
          : m,
      ),
    )

    toast({
      title: "Recordatorio registrado",
      description: `Se ha enviado un recordatorio por ${tipo === "whatsapp" ? "WhatsApp" : "Email"} a ${selectedMoroso.nombreCompleto}`,
    })

    setIsReminderDialogOpen(false)
    setSelectedMoroso(null)
  }

  const handleRegisterPayment = () => {
    if (!selectedMoroso || !paymentForm.monto || !paymentForm.metodoPago) {
      toast({
        title: "Error",
        description: "Complete todos los campos requeridos",
        variant: "destructive",
      })
      return
    }

    const montoNumerico = Number.parseFloat(paymentForm.monto)
    const newPayment = {
      id: `p${Date.now()}`,
      clienteId: selectedMoroso.id,
      clienteNombre: selectedMoroso.nombreCompleto,
      monto: montoNumerico,
      fechaPago: new Date().toISOString().split("T")[0],
      metodoPago: paymentForm.metodoPago,
      referencia: paymentForm.referencia,
      estado: "pagado" as const,
    }

    // Add to payment history
    setPayments((prev) => [newPayment, ...prev])

    // Update or remove from morosos
    const nuevaDeuda = selectedMoroso.deudaTotal - montoNumerico
    if (nuevaDeuda <= 0) {
      // Remove from morosos if debt is cleared
      setMorosos((prev) => prev.filter((m) => m.id !== selectedMoroso.id))
      toast({
        title: "Pago completo registrado",
        description: `${selectedMoroso.nombreCompleto} ha saldado su deuda y fue removido de morosos`,
      })
    } else {
      // Update debt amount
      setMorosos((prev) =>
        prev.map((m) =>
          m.id === selectedMoroso.id
            ? {
                ...m,
                deudaTotal: nuevaDeuda,
                mesesAdeudados: Math.ceil(nuevaDeuda / 22500), // Assuming monthly rate
              }
            : m,
        ),
      )
      toast({
        title: "Pago parcial registrado",
        description: `Pago de ${formatCurrency(montoNumerico)} registrado. Deuda restante: ${formatCurrency(nuevaDeuda)}`,
      })
    }

    setIsPaymentDialogOpen(false)
    setSelectedMoroso(null)
    setPaymentForm({ monto: "", metodoPago: "", referencia: "", notas: "" })
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Morosos</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{morosos.length}</div>
            <p className="text-xs text-muted-foreground">clientes con deuda pendiente</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Deuda Total</CardTitle>
            <DollarSign className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalDeudaMorosos)}</div>
            <p className="text-xs text-muted-foreground">monto total adeudado</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pagos del Mes</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{payments.length}</div>
            <p className="text-xs text-muted-foreground">pagos registrados</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Morosos and History */}
      <Tabs defaultValue="morosos" className="space-y-4">
        <TabsList>
          <TabsTrigger value="morosos" className="gap-2">
            <AlertTriangle className="h-4 w-4" />
            Clientes Morosos ({morosos.length})
          </TabsTrigger>
          <TabsTrigger value="historial" className="gap-2">
            <CreditCard className="h-4 w-4" />
            Historial de Pagos
          </TabsTrigger>
        </TabsList>

        {/* Morosos Tab */}
        <TabsContent value="morosos" className="space-y-4">
          {/* Search */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar moroso..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {/* Morosos List */}
          <div className="grid gap-4">
            {filteredMorosos.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <CheckCircle2 className="h-12 w-12 text-green-500 mb-4" />
                  <h3 className="text-lg font-semibold">Sin clientes morosos</h3>
                  <p className="text-muted-foreground text-center">Todos los clientes están al día con sus pagos</p>
                </CardContent>
              </Card>
            ) : (
              filteredMorosos.map((moroso) => (
                <Card key={moroso.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 p-4">
                      {/* Client Info */}
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="font-semibold">{moroso.nombreCompleto}</span>
                          {moroso.recordatorioEnviado && (
                            <Badge variant="outline" className="text-xs">
                              {moroso.tipoRecordatorio === "whatsapp" ? (
                                <MessageCircle className="h-3 w-3 mr-1" />
                              ) : (
                                <Mail className="h-3 w-3 mr-1" />
                              )}
                              Recordatorio enviado {moroso.fechaRecordatorio && formatDate(moroso.fechaRecordatorio)}
                            </Badge>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {moroso.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {moroso.telefono}
                          </span>
                        </div>
                      </div>

                      {/* Debt Info */}
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-xl font-bold text-destructive">{formatCurrency(moroso.deudaTotal)}</span>
                        <span className="text-sm text-muted-foreground">
                          {moroso.mesesAdeudados} mes{moroso.mesesAdeudados > 1 ? "es" : ""} adeudado
                          {moroso.mesesAdeudados > 1 ? "s" : ""}
                        </span>
                        {moroso.ultimoPago && (
                          <span className="text-xs text-muted-foreground">
                            Último pago: {formatDate(moroso.ultimoPago)}
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 md:flex-col">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2 bg-transparent"
                          onClick={() => {
                            setSelectedMoroso(moroso)
                            setIsReminderDialogOpen(true)
                          }}
                        >
                          <Send className="h-4 w-4" />
                          Enviar Recordatorio
                        </Button>
                        <Button
                          size="sm"
                          className="gap-2"
                          onClick={() => {
                            setSelectedMoroso(moroso)
                            setPaymentForm({
                              monto: moroso.deudaTotal.toString(),
                              metodoPago: "",
                              referencia: "",
                              notas: "",
                            })
                            setIsPaymentDialogOpen(true)
                          }}
                        >
                          <DollarSign className="h-4 w-4" />
                          Registrar Pago
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* Payment History Tab */}
        <TabsContent value="historial" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Pagos</CardTitle>
              <CardDescription>Registro completo de todos los pagos recibidos</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Monto</TableHead>
                    <TableHead>Método</TableHead>
                    <TableHead>Referencia</TableHead>
                    <TableHead>Estado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          {formatDate(payment.fechaPago)}
                        </div>
                      </TableCell>
                      <TableCell>{payment.clienteNombre}</TableCell>
                      <TableCell className="font-semibold text-green-600">{formatCurrency(payment.monto)}</TableCell>
                      <TableCell>{payment.metodoPago}</TableCell>
                      <TableCell className="text-muted-foreground">{payment.referencia || "-"}</TableCell>
                      <TableCell>
                        <Badge variant="default" className="bg-green-500">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Pagado
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Reminder Dialog */}
      <Dialog open={isReminderDialogOpen} onOpenChange={setIsReminderDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enviar Recordatorio de Pago</DialogTitle>
            <DialogDescription>
              Selecciona el medio por el cual deseas enviar el recordatorio a{" "}
              <strong>{selectedMoroso?.nombreCompleto}</strong>
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="rounded-lg border p-4 bg-muted/50">
              <p className="text-sm text-muted-foreground mb-2">Mensaje predeterminado:</p>
              <p className="text-sm">
                Estimado/a {selectedMoroso?.nombreCompleto}, le recordamos que tiene un saldo pendiente de{" "}
                <strong>{selectedMoroso && formatCurrency(selectedMoroso.deudaTotal)}</strong> correspondiente a{" "}
                {selectedMoroso?.mesesAdeudados} mes(es) de almacenamiento. Por favor, regularice su situación a la
                brevedad. Gracias.
              </p>
            </div>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" className="gap-2 bg-transparent" onClick={() => handleSendReminder("email")}>
              <Mail className="h-4 w-4" />
              Enviar por Email
            </Button>
            <Button className="gap-2" onClick={() => handleSendReminder("whatsapp")}>
              <MessageCircle className="h-4 w-4" />
              Enviar por WhatsApp
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Payment Registration Dialog */}
      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar Pago</DialogTitle>
            <DialogDescription>
              Registrar pago para <strong>{selectedMoroso?.nombreCompleto}</strong>
              <br />
              Deuda actual: <strong>{selectedMoroso && formatCurrency(selectedMoroso.deudaTotal)}</strong>
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="monto">Monto *</Label>
              <Input
                id="monto"
                type="number"
                placeholder="Ingrese el monto"
                value={paymentForm.monto}
                onChange={(e) => setPaymentForm({ ...paymentForm, monto: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="metodoPago">Método de Pago *</Label>
              <Select
                value={paymentForm.metodoPago}
                onValueChange={(value) => setPaymentForm({ ...paymentForm, metodoPago: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccione método" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Efectivo">Efectivo</SelectItem>
                  <SelectItem value="Transferencia">Transferencia Bancaria</SelectItem>
                  <SelectItem value="Mercado Pago">Mercado Pago</SelectItem>
                  <SelectItem value="Tarjeta de Débito">Tarjeta de Débito</SelectItem>
                  <SelectItem value="Tarjeta de Crédito">Tarjeta de Crédito</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="referencia">Referencia / Comprobante</Label>
              <Input
                id="referencia"
                placeholder="Ej: TRF-123456"
                value={paymentForm.referencia}
                onChange={(e) => setPaymentForm({ ...paymentForm, referencia: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notas">Notas</Label>
              <Textarea
                id="notas"
                placeholder="Notas adicionales..."
                value={paymentForm.notas}
                onChange={(e) => setPaymentForm({ ...paymentForm, notas: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPaymentDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleRegisterPayment} className="gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Registrar Pago
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
