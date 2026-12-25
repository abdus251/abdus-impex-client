import { getCompanyProducts } from '@/lib/api/products'
import Link from 'next/link'
import React from 'react'

const ExporterProducts = async () => {
  const companyId = '64a7e3f8c1b0d9e5f8a1b2c3'
  const products = await getCompanyProducts(companyId, 'available')
  const productList = Array.isArray(products) ? products : []

  return (
    <div className='p-6 max-w-7xl mx-auto'>
      {/* Header Section */}
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900'>
            Export Products ({productList.length})
          </h1>
          <p className='text-sm text-gray-500 mt-1'>
            Manage available products for international buyers
          </p>
        </div>
        <Link
          href='/dashboard/exporter/products/new'
          className='inline-flex items-center justify-center px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition'
        >
          + Add New Product
        </Link>
      </div>

      {/* Empty State */}
      {productList.length === 0 ? (
        <div className='rounded-xl border border-dashed border-gray-300 p-12 text-center bg-gray-50'>
          <p className='text-base font-medium text-gray-700'>
            No available products found for this company.
          </p>
          <p className='text-sm text-gray-500 mt-1'>
            Click &ldquo;Add New Product&rdquo; above to insert your first item.
          </p>
        </div>
      ) : (
        /* Responsive Product Grid */
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {productList.map((product) => (
            <div
              key={product._id}
              className='group rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition overflow-hidden flex flex-col'
            >
              {/* Product Image */}
              <div className='relative h-48 w-full bg-gray-100 overflow-hidden'>
                <Image
                  src={product.image || '/images/placeholder.png'}
                  alt={product.title || 'Export Product'}
                  fill
                  sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                  className='object-cover group-hover:scale-105 transition duration-300'
                />
                <span className='absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-gray-800 shadow-xs'>
                  {product.category || 'General'}
                </span>
                <span className='absolute top-3 right-3 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800 capitalize'>
                  {product.status || 'available'}
                </span>
              </div>

              {/* Card Body */}
              <div className='p-4 flex-1 flex flex-col justify-between'>
                <div>
                  <h2 className='text-lg font-semibold text-gray-900 line-clamp-1'>
                    {product.title}
                  </h2>
                  <p className='text-sm text-gray-600 mt-1 line-clamp-2'>
                    {product.description}
                  </p>
                </div>

                {/* Pricing & Sourcing Details */}
                <div className='mt-4 pt-3 border-t border-gray-100 space-y-1.5 text-sm'>
                  <div className='flex items-center justify-between'>
                    <span className='text-gray-500'>Price:</span>
                    <span className='font-bold text-gray-900'>
                      ${product.pricePerUnit} / {product.unit || 'Unit'}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-gray-500'>Min. Order:</span>
                    <span className='font-medium text-gray-800'>
                      {product.minOrderQuantity} {product.unit || 'Units'}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='text-gray-500'>Sourcing:</span>
                    <span className='font-medium text-gray-800'>
                      {product.sourcingLocation || 'Bangladesh'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ExporterProducts
