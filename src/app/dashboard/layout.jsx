import React from 'react'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar'

export const dynamic = 'force-dynamic'

export default async function DashboardLayout({ children }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user) {
    redirect('/auth/signin')
  }

  const role = session.user.role

  if (!['admin', 'exporter', 'importer'].includes(role)) {
    redirect('/')
  }

  return (
    <div className='flex min-h-screen'>
      <DashboardSidebar role={role} />
      <div className='min-w-0 flex-1'>{children}</div>
    </div>
  )
}
