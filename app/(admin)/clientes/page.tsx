"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { DataTable } from "@/components/ui/data-table"
import { BadgeStatus } from "@/components/ui/badge-status"
import { ClientForm } from "@/components/clients/client-form"
import { ClientFiltersComponent } from "@/components/clients/client-filters"
import { Plus, Eye, Edit, Trash2 } from "lucide-react"
import type { Client, ClientFilters, ClientFormData } from "@/types"
import { clientApi } from "@/lib/api"

// Mock data for demonstration
const mockClients: Client[] = [
  {
    id: "1",
    nombreCompleto: "María González",
    documento: "25.789.456",
    telefono: "+54 11 4567-8901",
    email: "maria.gonzalez@email.com",
    direccion: "Av. Corrientes 1234, CABA",
    fechaIngreso: "2024-01-15",
    montoMensual: 25000,
    estado: "activo",
    deudaTotal: 0,
    createdAt: "2024-01-15",
    updatedAt: "2024-12-01",
  },
  {
    id: "2",
    nombreCompleto: "Carlos Rodríguez",
    documento: "30.123.456",
    telefono: "+54 11 2345-6789",
    email: "carlos.rodriguez@email.com",
    direccion: "Av. Santa Fe 5678, CABA",
    fechaIngreso: "2024-03-20",
    montoMensual: 18000,
    estado: "moroso",
    deudaTotal: 36000,
    createdAt: "2024-03-20",
    updatedAt: "2024-12-01",
  },
  {
    id: "3",
    nombreCompleto: "Ana Martínez",
    documento: "28.456.789",
    telefono: "+54 11 9876-5432",
    email: "ana.martinez@email.com",
    direccion: "Calle Florida 910, CABA",
    fechaIngreso: "2024-06-10",
    montoMensual: 32000,
    estado: "activo",
    deudaTotal: 0,
    createdAt: "2024-06-10",
    updatedAt: "2024-12-01",
  },
  {
    id: "4",
    nombreCompleto: "Juan Pérez",
    documento: "22.111.222",
    telefono: "+54 11 1111-2222",
    email: "juan.perez@email.com",
    direccion: "Av. Rivadavia 4567, CABA",
    fechaIngreso: "2024-02-28",
    montoMensual: 20000,
    estado: "activo",
    deudaTotal: 20000,
    createdAt: "2024-02-28",
    updatedAt: "2024-12-01",
  },
  {
    id: "5",
    nombreCompleto: "Laura Sánchez",
    documento: "35.999.888",
    telefono: "+54 11 3333-4444",
    email: "laura.sanchez@email.com",
    direccion: "Av. Belgrano 2345, CABA",
    fechaIngreso: "2024-08-05",
    montoMensual: 28000,
    estado: "inactivo",
    deudaTotal: 0,
    createdAt: "2024-08-05",
    updatedAt: "2024-12-01",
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

export default function ClientesPage() {
  const router = useRouter()
  const [filters, setFilters] = useState<ClientFilters>({})
  const [page, setPage] = useState(1)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingClient, setEditingClient] = useState<Client | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Filter clients based on current filters
  const filteredClients = mockClients.filter((client) => {
    if (filters.search) {
      const search = filters.search.toLowerCase()
      if (
        !client.nombreCompleto.toLowerCase().includes(search) &&
        !client.documento.toLowerCase().includes(search) &&
        !client.email.toLowerCase().includes(search)
      ) {
        return false
      }
    }
    if (filters.estado && client.estado !== filters.estado) {
      return false
    }
    return true
  })

  const columns = [
    {
      key: "nombreCompleto",
      header: "Cliente",
      render: (client: Client) => (
        <div>
          <p className="font-medium text-foreground">{client.nombreCompleto}</p>
          <p className="text-sm text-muted-foreground">{client.documento}</p>
        </div>
      ),
    },
    {
      key: "contacto",
      header: "Contacto",
      render: (client: Client) => (
        <div className="text-sm">
          <p>{client.telefono}</p>
          <p className="text-muted-foreground">{client.email}</p>
        </div>
      ),
    },
    {
      key: "fechaIngreso",
      header: "Fecha Ingreso",
      render: (client: Client) => <span className="text-sm">{formatDate(client.fechaIngreso)}</span>,
    },
    {
      key: "montoMensual",
      header: "Monto Mensual",
      render: (client: Client) => <span className="font-medium">{formatCurrency(client.montoMensual)}</span>,
    },
    {
      key: "deudaTotal",
      header: "Deuda",
      render: (client: Client) => (
        <span className={client.deudaTotal > 0 ? "font-medium text-destructive" : "text-muted-foreground"}>
          {client.deudaTotal > 0 ? formatCurrency(client.deudaTotal) : "-"}
        </span>
      ),
    },
    {
      key: "estado",
      header: "Estado",
      render: (client: Client) => (
        <BadgeStatus status={statusLabels[client.estado]} variant={statusVariants[client.estado]} />
      ),
    },
    {
      key: "acciones",
      header: "Acciones",
      render: (client: Client) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation()
              router.push(`/clientes/${client.id}`)
            }}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation()
              setEditingClient(client)
            }}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive"
            onClick={(e) => {
              e.stopPropagation()
              // Handle delete
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
      className: "w-32",
    },
  ]

  const handleCreateClient = async (data: ClientFormData) => {
    setIsLoading(true)
    try {
      await clientApi.create(data)
      setIsCreateModalOpen(false)
      // Refresh data
    } catch (error) {
      console.error("Error creating client:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateClient = async (data: ClientFormData) => {
    if (!editingClient) return
    setIsLoading(true)
    try {
      await clientApi.update(editingClient.id, data)
      setEditingClient(null)
      // Refresh data
    } catch (error) {
      console.error("Error updating client:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Gestión de Clientes</h2>
          <p className="text-sm text-muted-foreground">{filteredClients.length} clientes en total</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Cliente
        </Button>
      </div>

      {/* Filters */}
      <ClientFiltersComponent filters={filters} onFiltersChange={setFilters} />

      {/* Table */}
      <DataTable
        columns={columns}
        data={filteredClients}
        onRowClick={(client) => router.push(`/clientes/${client.id}`)}
        pagination={{
          page,
          totalPages: Math.ceil(filteredClients.length / 10),
          onPageChange: setPage,
        }}
        emptyMessage="No se encontraron clientes"
      />

      {/* Create Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Nuevo Cliente"
        description="Complete los datos para registrar un nuevo cliente"
        size="lg"
      >
        <ClientForm onSubmit={handleCreateClient} onCancel={() => setIsCreateModalOpen(false)} isLoading={isLoading} />
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={!!editingClient}
        onClose={() => setEditingClient(null)}
        title="Editar Cliente"
        description="Modifique los datos del cliente"
        size="lg"
      >
        {editingClient && (
          <ClientForm
            initialData={editingClient}
            onSubmit={handleUpdateClient}
            onCancel={() => setEditingClient(null)}
            isLoading={isLoading}
          />
        )}
      </Modal>
    </div>
  )
}
