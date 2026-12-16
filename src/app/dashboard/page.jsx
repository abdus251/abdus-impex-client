import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  // Not logged in
  if (!session?.user) {
    redirect('/auth/signin')
  }

  const role = session.user.role

  // Admin
  if (role === 'admin') {
    redirect('/dashboard/admin')
  }

  // Exporter
  if (role === 'exporter') {
    redirect('/dashboard/exporter')
  }

  // Importer or unknown role
  redirect('/')
}
