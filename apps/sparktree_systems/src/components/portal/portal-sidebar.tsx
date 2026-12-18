'use client'

import { usePathname } from 'next/navigation'
import { AdminSidebar } from './admin-sidebar'
import { ClientSidebar } from './client-sidebar'

export function PortalSidebar({ isStaff = false }: { isStaff?: boolean }) {
  const pathname = usePathname()

  if (isStaff && pathname.startsWith('/portal/admin')) {
    return <AdminSidebar />
  }

  return <ClientSidebar isStaff={isStaff} />
}
