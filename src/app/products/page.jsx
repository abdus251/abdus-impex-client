import React from 'react'
import Link from 'next/link'
import FeaturedProductsCarousel from '@/components/product/FeaturedProductsCarousel'

const CATEGORY_TABS = [
  { label: 'All Products', value: '', href: '/products' },
  {
    label: 'Garments Item',
    value: 'garments',
    href: '/products?category=garments',
  },
  { label: 'Jute Item', value: 'jute', href: '/products?category=jute' },
  {
    label: 'Agriculture Item',
    value: 'agriculture',
    href: '/products?category=agriculture',
  },
  {
    label: 'Dry Fruits Item',
    value: 'dryfruit',
    href: '/products?category=dryfruit',
  },
]

async function getProducts(category) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
  const queryString = category
    ? `?category=${encodeURIComponent(category)}`
    : ''

  try {
    const res = await fetch(`${baseUrl}/api/products${queryString}`, {
      cache: 'no-store',
    })
    if (!res.ok) return []
    return await res.json()
  } catch (error) {
    console.error('Failed to fetch products:', error)
    return []
  }
}

export default async function ProductsPage({ searchParams }) {
  const resolvedParams = await searchParams
  const activeCategory = (resolvedParams?.category || '').toLowerCase()
  const products = await getProducts(activeCategory)

  const currentTab =
    CATEGORY_TABS.find((tab) => tab.value === activeCategory) ||
    CATEGORY_TABS[0]

  return (
    <main className='mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8'>
      {/* Header */}
      <div className='flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 md:flex-row md:items-end'>
        <div>
          <span className='inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-700 uppercase'>
            Export Catalog
          </span>
          <h1 className='mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl'>
            {currentTab.label}
          </h1>
          <p className='mt-1 text-sm text-gray-600 sm:text-base'>
            Showing {products.length}{' '}
            {products.length === 1 ? 'product' : 'products'} available for
            sourcing.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className='flex flex-wrap gap-2'>
          {CATEGORY_TABS.map((tab) => {
            const isActive = tab.value === activeCategory
            return (
              <Link
                key={tab.label}
                href={tab.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-blue-800 text-white shadow-xs'
                    : 'border border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:text-blue-700'
                }`}
              >
                {tab.label}
              </Link>
            )
          })}
        </div>
      </div>
      <div className='pb-'>
        <FeaturedProductsCarousel products={products} />
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className='rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-sm'>
          <h2 className='text-lg font-bold text-gray-900'>
            No products found in {currentTab.label}
          </h2>
          <p className='mt-1 text-sm text-gray-600'>
            Try viewing all products or check another category.
          </p>
          <Link
            href='/products'
            className='mt-5 inline-block rounded-xl bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900'
          >
            View All Products
          </Link>
        </div>
      ) : (
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {products.map((product) => {
            const imageSrc =
              product.image ||
              'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/demo1.jpg'

            return (
              <article
                key={product._id}
                className='flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md'
              >
                <div>
                  <div className='relative aspect-[4/3] w-full overflow-hidden bg-gray-100'>
                    <img
                      src={imageSrc}
                      alt={product.title || 'Product'}
                      className='h-full w-full object-cover'
                    />
                    {product.category && (
                      <span className='absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-blue-700 shadow-xs'>
                        {product.category}
                      </span>
                    )}
                  </div>

                  <div className='space-y-2 p-5'>
                    <h2 className='text-lg font-bold text-gray-900'>
                      {product.title}
                    </h2>
                    <p className='line-clamp-2 text-sm text-gray-600'>
                      {product.description || 'Export quality product.'}
                    </p>
                  </div>
                </div>

                <div className='flex items-center justify-between border-t border-gray-100 px-5 py-4'>
                  <div>
                    <span className='block text-xs text-gray-500'>
                      Unit Price
                    </span>
                    <span className='text-lg font-bold text-gray-900'>
                      ${product.pricePerUnit}
                      <span className='text-xs font-normal text-gray-500'>
                        {' '}
                        / {product.unit || 'unit'}
                      </span>
                    </span>
                  </div>

                  <Link
                    href={`/products/${product._id}`}
                    className='rounded-xl bg-blue-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-900'
                  >
                    View Details
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </main>
  )
}

// import React from 'react'
// import ProductsGrid from '@/components/products/ProductsGrid'

// const SharedProductsCardsPage = async () => {
//   const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

//   let products = []
//   try {
//     const res = await fetch(`${baseUrl}/api/products`, {
//       cache: 'no-store',
//     })
//     if (res.ok) {
//       const data = await res.json()
//       products = Array.isArray(data) ? data : []
//     }
//   } catch (error) {
//     console.error('Failed to load products:', error)
//   }

//   return (
//     <div className='space-y-6 p-4 sm:p-6'>
//       <div>
//         <h1 className='text-2xl font-bold text-gray-900'>Exporter Products</h1>
//         <p className='mt-1 text-sm text-gray-500'>
//           Browse available products and click View Details for full
//           specifications
//         </p>

//         <ProductsGrid products={products} />
//       </div>
//     </div>
//   )
// }

// export default SharedProductsCardsPage
