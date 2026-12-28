'use client'

import { useEffect, useState } from 'react'
import { Loader2, UserPlus, Users } from 'lucide-react'
import {
  PortalBadge,
  PortalCard,
  PortalEmptyState,
  PortalPageHeader,
} from '@/components/portal/ui'
import { PortalListSkeleton } from '@/components/portal/portal-skeleton'
import {
  createPortalAdminUser,
  formatPortalDate,
  getPortalAdminClients,
  getPortalAdminUsers,
} from '@/lib/portal/client'
import type { PortalAdminClient, PortalAdminUser } from '@/lib/portal/types'

const fieldClass =
  'mt-1.5 h-11 w-full rounded-xl border border-border bg-card px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15'

const roleLabels: Record<string, string> = {
  cliente: 'Cliente del portal',
  admin: 'Administrador',
  superadmin: 'Superadministrador',
}

const emptyForm = {
  name: '',
  email: '',
  password: '',
  roleKey: 'cliente' as 'cliente' | 'admin' | 'superadmin',
  clientId: '',
  phone: '',
  company: '',
}

export default function PortalAdminUsersPage() {
  const [users, setUsers] = useState<PortalAdminUser[] | null>(null)
  const [clients, setClients] = useState<PortalAdminClient[]>([])
  const [error, setError] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')

  function load() {
    getPortalAdminUsers()
      .then(setUsers)
      .catch((err: Error) => setError(err.message))
  }

  useEffect(() => {
    load()
    getPortalAdminClients()
      .then(setClients)
      .catch(() => setClients([]))
  }, [])

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setFormError('')
    setFormSuccess('')
    setSaving(true)

    try {
      await createPortalAdminUser({
        name: form.name,
        email: form.email,
        password: form.password,
        roleKey: form.roleKey,
        clientId: form.clientId || null,
        phone: form.phone || null,
        company: form.company || null,
      })
      setForm(emptyForm)
      setFormOpen(false)
      setFormSuccess('Usuario creado correctamente.')
      load()
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'No se pudo crear el usuario.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <PortalPageHeader
        title="Usuarios del portal"
        description="Cuentas con acceso al portal de clientes y al panel de administración."
        action={
          <button
            type="button"
            onClick={() => {
              setFormOpen((prev) => !prev)
              setFormError('')
              setFormSuccess('')
            }}
            className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 sm:w-auto"
          >
            <UserPlus className="size-4" />
            {formOpen ? 'Cancelar' : 'Nuevo usuario'}
          </button>
        }
      />

      {formOpen ? (
        <PortalCard>
          <h2 className="text-base font-bold text-foreground">Crear cuenta de portal</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Las cuentas con rol &quot;Cliente del portal&quot; solo ven la información de su
            ficha de cliente.
          </p>
          <form onSubmit={onSubmit} className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="au-name" className="text-sm font-medium text-foreground">
                Nombre completo
              </label>
              <input
                id="au-name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Nombre y apellido"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="au-email" className="text-sm font-medium text-foreground">
                Correo electrónico
              </label>
              <input
                id="au-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="correo@empresa.com"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="au-password" className="text-sm font-medium text-foreground">
                Contraseña inicial
              </label>
              <input
                id="au-password"
                type="password"
                required
                minLength={8}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Mínimo 8 caracteres"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="au-role" className="text-sm font-medium text-foreground">
                Rol
              </label>
              <select
                id="au-role"
                value={form.roleKey}
                onChange={(e) =>
                  setForm({
                    ...form,
                    roleKey: e.target.value as typeof form.roleKey,
                  })
                }
                className={fieldClass}
              >
                <option value="cliente">Cliente del portal</option>
                <option value="admin">Administrador</option>
                <option value="superadmin">Superadministrador</option>
              </select>
            </div>
            <div>
              <label htmlFor="au-client" className="text-sm font-medium text-foreground">
                Cliente vinculado
              </label>
              <select
                id="au-client"
                value={form.clientId}
                onChange={(e) => setForm({ ...form, clientId: e.target.value })}
                className={fieldClass}
              >
                <option value="">Sin vincular</option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.company?.trim() || client.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="au-phone" className="text-sm font-medium text-foreground">
                Teléfono
              </label>
              <input
                id="au-phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+51 999 000 000"
                className={fieldClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="au-company" className="text-sm font-medium text-foreground">
                Empresa
              </label>
              <input
                id="au-company"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Se usa la empresa del cliente si se vincula uno"
                className={fieldClass}
              />
            </div>
            {formError ? (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2">
                {formError}
              </p>
            ) : null}
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50 sm:w-auto"
              >
                {saving ? <Loader2 className="size-4 animate-spin" /> : <UserPlus className="size-4" />}
                Crear usuario
              </button>
            </div>
          </form>
        </PortalCard>
      ) : null}

      {formSuccess && !formOpen ? (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          {formSuccess}
        </p>
      ) : null}

      {error ? (
        <PortalEmptyState title="No se pudieron cargar los usuarios" description={error} />
      ) : users === null ? (
        <PortalListSkeleton />
      ) : users.length === 0 ? (
        <PortalEmptyState
          title="Aún no hay usuarios"
          description="Crea la primera cuenta de acceso al portal."
        />
      ) : (
        <ul className="space-y-3">
          {users.map((user) => (
            <li
              key={user.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Users className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-foreground">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                    {user.company ? ` · ${user.company}` : ''}
                    {user.clientName ? ` · Cliente: ${user.clientName}` : ''}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    Creada {formatPortalDate(user.createdAt)}
                    {user.lastLoginAt ? ` · Último acceso ${formatPortalDate(user.lastLoginAt)}` : ' · Sin accesos'}
                  </p>
                </div>
              </div>
              <PortalBadge
                label={roleLabels[user.role] ?? user.roleName}
                tone={
                  user.role === 'superadmin'
                    ? 'bg-violet-100 text-violet-800'
                    : user.role === 'admin'
                      ? 'bg-slate-100 text-slate-800'
                      : 'bg-slate-200 text-slate-700'
                }
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
