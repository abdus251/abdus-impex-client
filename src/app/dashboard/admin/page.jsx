import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'

import StatsGrid from '@/components/dashboard/StatsGrid'
import { adminStats } from '@/data/dashboardStats'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  // Get current session
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  // Not logged in
  if (!session?.user) {
    redirect('/auth/login')
  }

  // Role-based access control
  if (session.user.role !== 'admin') {
    if (session.user.role === 'exporter') {
      redirect('/dashboard/exporter')
    }

    redirect('/')
  }

  return (
    <div className='space-y-8 p-6'>
      <StatsGrid title='Admin Overview' stats={adminStats} />
    </div>
  )
}
