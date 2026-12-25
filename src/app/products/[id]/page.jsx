import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

async function getProductById(id) {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'

  try {
    const res = await fetch(`${baseUrl}/api/products/${id}`, {
      cache: 'no-store',
    })

    if (!res.ok) return null

    const data = await res.json()

    return data.product || data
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

  const isAvailable = String(product.status || '').toLowerCase() === 'available'

  const quoteHref = `/request-quote?productId=${encodeURIComponent(
    product._id,
  )}&product=${encodeURIComponent(product.title || '')}`

  return (
    <main className='mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8'>
      {/* Breadcrumb / Back Navigation */}
      <div className='flex flex-wrap items-center gap-2 text-sm'>
        <Link href='/' className='text-gray-500 transition hover:text-blue-700'>
          Home
        </Link>

        <span className='text-gray-400'>/</span>

        <Link
          href='/products'
          className='text-gray-500 transition hover:text-blue-700'
        >
          Products
        </Link>

        <span className='text-gray-400'>/</span>

        <span className='font-semibold text-gray-900'>{product.title}</span>
      </div>

      <article className='overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
        {/* Product Main Information */}
        <div className='grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:gap-12'>
          {/* Product Image */}
          <div className='relative'>
            <div className='relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100'>
              <Image
                src={imageSrc || '/images/placeholder.png'}
                alt={product.title || 'Export product'}
                fill
                sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                className='object-cover'
              />
            </div>

            {product.category && (
              <span className='absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold capitalize text-blue-800 shadow-sm'>
                {product.category}
              </span>
            )}
          </div>

          {/* Product Information */}
          <div className='flex flex-col justify-center'>
            <div className='flex flex-wrap items-center gap-3'>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  isAvailable
                    ? 'bg-green-100 text-green-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {isAvailable ? 'Available' : 'On Request'}
              </span>

              <span className='text-xs font-medium uppercase tracking-wider text-gray-400'>
                Export Quality Product
              </span>
            </div>

            <h1 className='mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl'>
              {product.title || 'Untitled Product'}
            </h1>

            <p className='mt-5 text-base leading-7 text-gray-600'>
              {product.description ||
                'Contact us for detailed product specifications and export information.'}
            </p>

            {/* Price on Request */}
            <div className='mt-7 rounded-2xl border border-blue-100 bg-blue-50 p-5'>
              <p className='text-xs font-semibold uppercase tracking-wider text-blue-700'>
                Export Price
              </p>

              <p className='mt-2 text-2xl font-bold text-gray-900'>
                Request for Price
              </p>

              <p className='mt-2 text-sm leading-6 text-gray-600'>
                Price depends on order quantity, product specifications,
                destination and shipping terms.
              </p>
            </div>

            {/* MOQ */}
            <div className='mt-5 rounded-xl border border-gray-200 p-4'>
              <p className='text-xs font-medium text-gray-500'>
                Minimum Order Quantity (MOQ)
              </p>

              <p className='mt-1 text-xl font-bold text-gray-900'>
                {product.minOrderQuantity
                  ? `${product.minOrderQuantity} ${product.unit || 'Units'}`
                  : 'Contact for MOQ'}
              </p>
            </div>

            {/* CTA */}
            <div className='mt-7'>
              <Link
                href={quoteHref}
                className='flex w-full items-center justify-center rounded-xl bg-blue-800 px-6 py-4 text-center text-base font-bold text-white shadow-sm transition hover:bg-blue-900'
              >
                Request a Quote
              </Link>

              <p className='mt-3 text-center text-xs text-gray-500'>
                Get a customized export quotation from our team.
              </p>
            </div>
          </div>
        </div>

        {/* Trade Specifications */}
        <div className='border-t border-gray-200 bg-slate-50 p-5 sm:p-8'>
          <h2 className='text-xl font-bold text-gray-900'>
            Product Specifications
          </h2>

          <p className='mt-2 text-sm text-gray-500'>
            Important information for international buyers.
          </p>

          <div className='mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
            <div className='rounded-xl border border-gray-200 bg-white p-5'>
              <p className='text-xs font-semibold uppercase tracking-wider text-gray-500'>
                Product Origin
              </p>
              <p className='mt-2 text-base font-bold text-gray-900'>
                {product.sourcingLocation || 'Bangladesh'}
              </p>
            </div>

            <div className='rounded-xl border border-gray-200 bg-white p-5'>
              <p className='text-xs font-semibold uppercase tracking-wider text-gray-500'>
                Category
              </p>
              <p className='mt-2 text-base font-bold capitalize text-gray-900'>
                {product.category || 'General'}
              </p>
            </div>

            <div className='rounded-xl border border-gray-200 bg-white p-5'>
              <p className='text-xs font-semibold uppercase tracking-wider text-gray-500'>
                Minimum Order
              </p>
              <p className='mt-2 text-base font-bold text-gray-900'>
                {product.minOrderQuantity
                  ? `${product.minOrderQuantity} ${product.unit || 'Units'}`
                  : 'Contact for MOQ'}
              </p>
            </div>

            <div className='rounded-xl border border-gray-200 bg-white p-5'>
              <p className='text-xs font-semibold uppercase tracking-wider text-gray-500'>
                Listed Date
              </p>
              <p className='mt-2 text-base font-bold text-gray-900'>
                {formattedDate || 'Not available'}
              </p>
            </div>
          </div>
        </div>

        {/* Export Inquiry Section */}
        <div className='border-t border-gray-200 p-6 sm:p-8'>
          <div className='flex flex-col justify-between gap-5 md:flex-row md:items-center'>
            <div>
              <h2 className='text-xl font-bold text-gray-900'>
                Interested in This Product?
              </h2>

              <p className='mt-2 max-w-2xl text-sm leading-6 text-gray-600'>
                Send us your required quantity, destination country and product
                specifications. We will prepare a customized quotation for you.
              </p>
            </div>

            <Link
              href={quoteHref}
              className='inline-flex shrink-0 items-center justify-center rounded-xl bg-blue-800 px-6 py-3 font-semibold text-white transition hover:bg-blue-900'
            >
              Request Export Quotation
            </Link>
          </div>
        </div>
      </article>

      {/* Back to Catalogue */}
      <div>
        <Link
          href='/products'
          className='inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900'
        >
          ← Back to All Products
        </Link>
      </div>
    </main>
  )
}
