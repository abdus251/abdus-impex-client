import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'

import StatsGrid from '@/components/dashboard/StatsGrid'
import { importerStats } from '@/data/dashboardStats'
import ImporterDashboardStats from '@/components/dashboard/ImporterDashboardStats'

export const dynamic = 'force-dynamic'

export default async function ImporterDashboard() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  // Login check
  if (!session?.user) {
    redirect('/auth/signin')
  }

  // Only Importer can access
  if (session.user.role !== 'importer') {
    if (session.user.role === 'admin') {
      redirect('/dashboard/admin')
    }

    if (session.user.role === 'exporter') {
      redirect('/dashboard/exporter')
    }

    redirect('/')
  }

  return (
    <div className='space-y-8 p-4 sm:p-6'>
      <div>
        <h1 className='text-2xl font-bold text-gray-900'>Importer Dashboard</h1>

        <h2 className='mt-1 text-lg font-semibold text-green-700'>
          Buyer Overview
        </h2>

        <p className='mt-1 text-sm text-gray-500'>
          Browse products and manage your quotation requests.
        </p>
      </div>

      <ImporterDashboardStats />
      {/* Importer-specific sections will be added here */}
    </div>
  )
}
