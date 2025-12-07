"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Building, Bell, Shield, Database, Mail, Globe } from "lucide-react"

export default function ConfiguracionPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      {/* Company Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5 text-muted-foreground" />
            Información de la Empresa
          </CardTitle>
          <CardDescription>Datos generales de tu negocio de mudanzas y guardamuebles</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="companyName">Nombre de la Empresa</Label>
              <Input id="companyName" defaultValue="MudaGuard S.A." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cuit">CUIT</Label>
              <Input id="cuit" defaultValue="30-12345678-9" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Dirección</Label>
              <Input id="address" defaultValue="Av. San Martín 1234, CABA" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input id="phone" defaultValue="+54 11 4567-8900" />
            </div>
          </div>
          <div className="flex justify-end">
            <Button>Guardar Cambios</Button>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-muted-foreground" />
            Notificaciones
          </CardTitle>
          <CardDescription>Configura cuándo y cómo recibir alertas</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Alertas de deuda</p>
              <p className="text-sm text-muted-foreground">Notificar cuando un cliente tenga deuda pendiente</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Pagos vencidos</p>
              <p className="text-sm text-muted-foreground">Alertar cuando un pago supere la fecha de vencimiento</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Nuevos clientes</p>
              <p className="text-sm text-muted-foreground">Notificar cuando se registre un nuevo cliente</p>
            </div>
            <Switch />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email de resumen semanal</p>
              <p className="text-sm text-muted-foreground">Recibir un resumen del estado del negocio cada semana</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Alert Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-muted-foreground" />
            Configuración de Alertas
          </CardTitle>
          <CardDescription>Define los umbrales para generar alertas automáticas</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="debtDays">Días sin pago para alerta</Label>
              <Input id="debtDays" type="number" defaultValue="30" />
              <p className="text-xs text-muted-foreground">Generar alerta si no hay pago en X días</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="debtMonths">Meses de deuda para alta prioridad</Label>
              <Input id="debtMonths" type="number" defaultValue="2" />
              <p className="text-xs text-muted-foreground">Marcar como alta prioridad si debe X meses</p>
            </div>
          </div>
          <div className="flex justify-end">
            <Button>Guardar Cambios</Button>
          </div>
        </CardContent>
      </Card>

      {/* API Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5 text-muted-foreground" />
            Conexión API
          </CardTitle>
          <CardDescription>Configura la conexión con el backend</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="apiUrl">URL del Backend</Label>
            <Input id="apiUrl" defaultValue="http://localhost:3001/api" />
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline">Probar Conexión</Button>
            <span className="text-sm text-muted-foreground">Estado: Desconectado (modo demo)</span>
          </div>
        </CardContent>
      </Card>

      {/* Email Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-muted-foreground" />
            Configuración de Email
          </CardTitle>
          <CardDescription>Configura el envío de emails a clientes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="smtpHost">Servidor SMTP</Label>
              <Input id="smtpHost" placeholder="smtp.ejemplo.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="smtpPort">Puerto</Label>
              <Input id="smtpPort" placeholder="587" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="smtpUser">Usuario</Label>
              <Input id="smtpUser" placeholder="noreply@empresa.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="smtpPassword">Contraseña</Label>
              <Input id="smtpPassword" type="password" placeholder="••••••••" />
            </div>
          </div>
          <div className="flex justify-end">
            <Button>Guardar Configuración</Button>
          </div>
        </CardContent>
      </Card>

      {/* Localization */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-muted-foreground" />
            Regionalización
          </CardTitle>
          <CardDescription>Configura el formato de moneda y fechas</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Moneda</Label>
              <Input defaultValue="ARS - Peso Argentino" disabled />
            </div>
            <div className="space-y-2">
              <Label>Formato de Fecha</Label>
              <Input defaultValue="DD/MM/YYYY" disabled />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
