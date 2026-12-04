import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

async function getProductById(id) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

  try {
    const res = await fetch(`${baseUrl}/api/products/${id}`, {
      cache: 'no-store',
    })

    if (!res.ok) return null
    return await res.json()
  } catch (error) {
    console.error('Failed to load product details:', error)
    return null
  }
}

export default async function ProductDetailsPage({ params }) {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    notFound()
  }

  const imageSrc =
    product.image ||
    'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/demo1.jpg'

  const formattedDate = product.createdAt
    ? new Date(product.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null

  return (
    <div className='mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8'>
      {/* Back navigation */}
      <div>
        <Link
          href='/products'
          className='inline-flex items-center gap-2 text-base font-medium text-blue-600 transition hover:text-blue-800'
        >
          ← Back to All Products
        </Link>
      </div>

      <article className='space-y-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10'>
        {/* Large Showcase Image */}
        <div className='relative h-72 w-full overflow-hidden rounded-2xl bg-gray-100 sm:h-96 lg:h-[480px]'>
          <img
            src={imageSrc}
            alt={product.title || 'Product image'}
            className='block h-full w-full object-cover'
          />
          {product.category && (
            <span className='absolute top-4 left-4 rounded-full bg-white/95 px-4 py-1.5 text-sm font-semibold text-blue-700 shadow-xs backdrop-blur-xs'>
              {product.category}
            </span>
          )}
        </div>

        {/* Large Title, Status & Price */}
        <div className='flex flex-col justify-between gap-6 border-b border-gray-100 pb-8 md:flex-row md:items-center'>
          <div className='space-y-2'>
            <div className='flex flex-wrap items-center gap-3'>
              <h1 className='text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl'>
                {product.title}
              </h1>
              {product.status && (
                <span className='rounded-full bg-green-50 px-3.5 py-1 text-sm font-semibold capitalize text-green-700'>
                  {product.status}
                </span>
              )}
            </div>
          </div>

          <div className='rounded-2xl bg-gray-50 px-6 py-4'>
            <p className='text-xs font-semibold uppercase tracking-wider text-gray-500'>
              Unit Price
            </p>
            <p className='mt-1 text-3xl font-extrabold text-gray-900 sm:text-4xl'>
              ${product.pricePerUnit}
              <span className='text-lg font-medium text-gray-500'>
                {' '}
                / {product.unit || 'unit'}
              </span>
            </p>
          </div>
        </div>

        {/* Large Description */}
        <div className='space-y-3'>
          <h2 className='text-xl font-bold text-gray-900 sm:text-2xl'>
            Product Description
          </h2>
          <p className='text-base leading-relaxed text-gray-700 sm:text-lg'>
            {product.description || 'No description provided.'}
          </p>
        </div>

        {/* Large Trade Specifications */}
        <div className='grid grid-cols-1 gap-6 rounded-2xl bg-gray-50 p-6 sm:grid-cols-2 lg:grid-cols-4'>
          <div>
            <span className='block text-xs font-semibold uppercase tracking-wider text-gray-500'>
              Minimum Order (MOQ)
            </span>
            <span className='mt-1.5 block text-lg font-bold text-gray-900 sm:text-xl'>
              {product.minOrderQuantity
                ? `${product.minOrderQuantity} ${product.unit || 'units'}`
                : 'Not specified'}
            </span>
          </div>

          <div>
            <span className='block text-xs font-semibold uppercase tracking-wider text-gray-500'>
              Sourcing Location
            </span>
            <span className='mt-1.5 block text-lg font-bold text-gray-900 sm:text-xl'>
              {product.sourcingLocation || 'Bangladesh'}
            </span>
          </div>

          <div>
            <span className='block text-xs font-semibold uppercase tracking-wider text-gray-500'>
              Category
            </span>
            <span className='mt-1.5 block text-lg font-bold text-gray-900 sm:text-xl'>
              {product.category || 'General'}
            </span>
          </div>

          {formattedDate && (
            <div>
              <span className='block text-xs font-semibold uppercase tracking-wider text-gray-500'>
                Listed Date
              </span>
              <span className='mt-1.5 block text-lg font-bold text-gray-900 sm:text-xl'>
                {formattedDate}
              </span>
            </div>
          )}
        </div>

        {/* Large CTA Button */}
        <div className='pt-2'>
          <Link
            href={`/inquiries/new?productId=${product._id}`}
            className='block w-full rounded-2xl bg-blue-600 px-6 py-4 text-center text-base font-semibold text-white shadow-xs transition hover:bg-blue-700 sm:text-lg'
          >
            Request Quote / Contact Exporter
          </Link>
        </div>
      </article>
    </div>
  )
}
