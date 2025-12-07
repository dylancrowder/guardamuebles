"use client"

import { StatCard } from "@/components/ui/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Package, DollarSign, AlertTriangle, TrendingUp, Calendar, Clock } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock data for demonstration
const mockStats = {
  totalClientes: 156,
  totalObjetos: 2847,
  recaudadoMes: 128500,
  deudaMorosos: 245800,
  clientesMorosos: 14,
}

const mockPaymentData = [
  { mes: "Jul", monto: 95000 },
  { mes: "Ago", monto: 102000 },
  { mes: "Sep", monto: 118000 },
  { mes: "Oct", monto: 115000 },
  { mes: "Nov", monto: 125000 },
  { mes: "Dic", monto: 128500 },
]

const mockRecentActivity = [
  { action: "Pago recibido", client: "Carlos Rodríguez", detail: "$15,000", time: "Hace 5 minutos", type: "payment" },
  { action: "Nuevo cliente registrado", client: "María González", detail: "", time: "Hace 15 minutos", type: "client" },
  {
    action: "Recordatorio enviado",
    client: "Juan Pérez",
    detail: "WhatsApp",
    time: "Hace 30 minutos",
    type: "reminder",
  },
  {
    action: "Inventario actualizado",
    client: "Ana Martínez",
    detail: "+3 objetos",
    time: "Hace 1 hora",
    type: "inventory",
  },
  { action: "Pago recibido", client: "Laura Sánchez", detail: "$22,500", time: "Hace 2 horas", type: "payment" },
  { action: "Cliente marcado moroso", client: "Pedro López", detail: "2 meses", time: "Hace 3 horas", type: "alert" },
]

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
  }).format(value)
}

function getActivityIcon(type: string) {
  switch (type) {
    case "payment":
      return <DollarSign className="h-4 w-4 text-green-500" />
    case "client":
      return <Users className="h-4 w-4 text-blue-500" />
    case "reminder":
      return <Clock className="h-4 w-4 text-yellow-500" />
    case "inventory":
      return <Package className="h-4 w-4 text-purple-500" />
    case "alert":
      return <AlertTriangle className="h-4 w-4 text-red-500" />
    default:
      return <Clock className="h-4 w-4 text-muted-foreground" />
  }
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stats Grid - Simplified */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard title="Total Clientes" value={mockStats.totalClientes} icon={Users} variant="primary" />
        <StatCard
          title="Total Objetos"
          value={mockStats.totalObjetos.toLocaleString()}
          icon={Package}
          variant="default"
        />
        <StatCard
          title="Ganancia del Mes"
          value={formatCurrency(mockStats.recaudadoMes)}
          icon={TrendingUp}
          variant="success"
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Deuda Morosos"
          value={formatCurrency(mockStats.deudaMorosos)}
          icon={DollarSign}
          variant="warning"
        />
        <StatCard
          title="Clientes Morosos"
          value={mockStats.clientesMorosos}
          icon={AlertTriangle}
          variant="destructive"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Payment History Chart - Ganancias por mes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              Ganancias por Mes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockPaymentData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="mes" className="text-xs fill-muted-foreground" />
                  <YAxis
                    className="text-xs fill-muted-foreground"
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="rounded-lg border border-border bg-card p-3 shadow-md">
                            <p className="text-sm font-medium">{payload[0].payload.mes}</p>
                            <p className="text-sm text-muted-foreground">
                              {formatCurrency(payload[0].value as number)}
                            </p>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                  <Bar dataKey="monto" fill="hsl(142, 76%, 36%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-muted-foreground" />
              Actividad Reciente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-80 overflow-y-auto">
              {mockRecentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 py-2 border-b border-border last:border-0">
                  <div className="mt-0.5">{getActivityIcon(activity.type)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground truncate">{activity.client}</p>
                  </div>
                  <div className="text-right">
                    {activity.detail && <p className="text-sm font-medium text-foreground">{activity.detail}</p>}
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
