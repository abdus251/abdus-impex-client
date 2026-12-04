import React from 'react'
import ProductsTable from '@/components/dashboard/ProductsTable'
import GalleryManager from '@/components/GalleryManager'
import QuotesManager from '@/components/dashboard/QuotesManager'
import FeaturedProductsCarousel from '@/components/product/FeaturedProductsCarousel'

export const dynamic = 'force-dynamic'
const ExporterDashboardHomePage = async () => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

  let products = []
  try {
    const res = await fetch(`${baseUrl}/api/products`, {
      cache: 'no-store',
    })
    if (res.ok) {
      const data = await res.json()
      products = Array.isArray(data) ? data : []
    }
  } catch (error) {
    console.error('Failed to load products on dashboard:', error)
  }

  return (
    <div className='space-y-8 p-4 sm:p-6'>
      <div>
        <h1 className='text-2xl font-bold text-gray-900'>Exporter Dashboard</h1>
        <h2 className='mt-1 text-lg font-semibold text-blue-700'>
          Manage All Products
        </h2>
        <p className='mt-1 text-sm text-gray-500'>
          View, update and manage your existing products
        </p>
      </div>
      <ProductsTable initialProducts={products} />
      <QuotesManager />
      <GalleryManager />
    </div>
  )
}

export default ExporterDashboardHomePage
