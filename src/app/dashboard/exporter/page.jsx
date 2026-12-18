import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'

import ProductsTable from '@/components/dashboard/ProductsTable'
import QuotesManager from '@/components/dashboard/QuotesManager'
import DashboardStats from '@/components/dashboard/DashboardStats'

export const dynamic = 'force-dynamic'

export default async function ExporterDashboardHomePage() {
  let session = null

  try {
    session = await auth.api.getSession({
      headers: await headers(),
    })
  } catch (error) {
    console.error('Failed to get session on exporter dashboard:', error)
    redirect('/auth/signin')
  }

  // Not logged in
  if (!session?.user) {
    redirect('/auth/signin')
  }

  // Admin and Exporter can access this page
  if (!['admin', 'exporter'].includes(session.user.role)) {
    redirect('/')
  }

  const baseUrl = (
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    ''
  ).replace(/\/$/, '')

  let products = []

  if (baseUrl) {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000)

    try {
      const res = await fetch(`${baseUrl}/api/products`, {
        cache: 'no-store',
        signal: controller.signal,
      })

      if (res.ok) {
        const data = await res.json()
        products = Array.isArray(data)
          ? data
          : Array.isArray(data?.products)
            ? data.products
            : []
      } else {
        console.error('Dashboard products API status:', res.status)
      }
    } catch (error) {
      console.error('Failed to load products on dashboard:', error)
    } finally {
      clearTimeout(timeoutId)
    }
  } else {
    console.error('Missing NEXT_PUBLIC_API_URL on exporter dashboard')
  }

  return (
    <div className='space-y-8 bg-[#F3F6FA] p-4 sm:p-6'>
      {/* Page Heading */}
      <div className='border-b border-[#DCE3EC] pb-5'>
        <h1 className='text-2xl font-bold text-[#0B1F3A]'>
          Exporter Dashboard
        </h1>

        <h2 className='mt-2 text-lg font-semibold text-[#B18420]'>
          Manage All Products
        </h2>

        <p className='mt-1 text-sm text-[#64748B]'>
          View, update and manage your existing products
        </p>
      </div>

      {/* Dashboard Statistics */}
      <DashboardStats />

      {/* Products Management */}
      <ProductsTable initialProducts={products} />

      {/* Quotes Management */}
      <QuotesManager />
    </div>
  )
}
