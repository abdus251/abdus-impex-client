// import Link from 'next/link'

// const CATEGORY_TABS = [
//   { label: 'All Products', value: '', href: '/products' },
//   {
//     label: 'Garments',
//     value: 'garments',
//     href: '/products?category=garments',
//   },
//   {
//     label: 'Jute',
//     value: 'jute',
//     href: '/products?category=jute',
//   },
//   {
//     label: 'Agriculture',
//     value: 'agriculture',
//     href: '/products?category=agriculture',
//   },
//   {
//     label: 'Dry Fruits & Spices',
//     value: 'dryfruit',
//     href: '/products?category=dryfruit',
//   },
// ]

// async function getProducts(category) {
//   const baseUrl =
//     process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'

//   const queryString = category
//     ? `?category=${encodeURIComponent(category)}`
//     : ''

//   try {
//     const res = await fetch(`${baseUrl}/api/products${queryString}`, {
//       cache: 'no-store',
//     })

//     if (!res.ok) {
//       console.error('Products API Error:', res.status)
//       return []
//     }

//     const data = await res.json()

//     return Array.isArray(data)
//       ? data
//       : Array.isArray(data.products)
//         ? data.products
//         : []
//   } catch (error) {
//     console.error('Failed to fetch products:', error)
//     return []
//   }
// }

// export default async function ProductsPage({ searchParams }) {
//   const resolvedParams = await searchParams

//   const requestedCategory = (resolvedParams?.category || '').toLowerCase()
//   const requestedProductId = resolvedParams?.productId || ''

//   const activeCategory = CATEGORY_TABS.some(
//     (tab) => tab.value === requestedCategory,
//   )
//     ? requestedCategory
//     : ''

//   const products = await getProducts(activeCategory)

//   const currentTab =
//     CATEGORY_TABS.find((tab) => tab.value === activeCategory) ||
//     CATEGORY_TABS[0]

//   return (
//     <main className='mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8'>
//       {/* Page Header */}
//       <section className='border-b border-[#DCE3EC] pb-6'>
//         <div className='flex flex-col justify-between gap-5 md:flex-row md:items-end'>
//           <div>
//             <span className='inline-block rounded-full border border-[#D4A63C]/30 bg-[#F3F6FA] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]'>
//               Abdus ImpeX · Export Catalogue
//             </span>

//             <h1 className='mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl'>
//               {currentTab.label}
//             </h1>

//             <p className='mt-2 max-w-2xl text-sm leading-6 text-[#526174] sm:text-base'>
//               Explore our export products and sourcing opportunities. Contact us
//               for product specifications, current prices and customized export
//               quotations.
//             </p>
//           </div>

//           <div className='rounded-xl border border-[#DCE3EC] bg-[#F3F6FA] px-5 py-3'>
//             <p className='text-xs font-medium text-[#64748B]'>
//               Available Catalogue
//             </p>

//             <p className='mt-1 text-2xl font-bold text-[#0B1F3A]'>
//               {products.length}
//               <span className='ml-2 text-sm font-medium text-[#64748B]'>
//                 Products
//               </span>
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Category Filter */}
//       <section>
//         <div className='mb-3 flex flex-wrap items-center justify-between gap-2'>
//           <h2 className='text-sm font-bold text-[#0B1F3A]'>
//             Browse Categories
//           </h2>

//           <span className='text-xs text-[#64748B]'>
//             Select a category to explore
//           </span>
//         </div>

//         <div className='flex flex-wrap gap-2'>
//           {CATEGORY_TABS.map((tab) => {
//             const isActive = tab.value === activeCategory

//             return (
//               <Link
//                 key={tab.value || 'all'}
//                 href={tab.href}
//                 className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
//                   isActive
//                     ? 'border border-[#D4A63C] bg-[#0B1F3A] text-white shadow-sm'
//                     : 'border border-[#DCE3EC] bg-white text-[#263548] hover:border-[#D4A63C] hover:bg-[#F3F6FA] hover:text-[#0B1F3A]'
//                 }`}
//               >
//                 {tab.label}
//               </Link>
//             )
//           })}
//         </div>
//       </section>

//       {/* Product Count */}
//       <div className='flex items-center justify-between border-b border-[#DCE3EC] pb-3'>
//         <h2 className='text-lg font-bold text-[#0B1F3A]'>{currentTab.label}</h2>

//         <span className='text-sm text-[#64748B]'>
//           {products.length} results
//         </span>
//       </div>

//       {/* Product Grid */}
//       {products.length === 0 ? (
//         <div className='rounded-2xl border border-[#DCE3EC] bg-white px-6 py-16 text-center shadow-sm'>
//           <h2 className='text-xl font-bold text-[#0B1F3A]'>
//             No Products Found
//           </h2>

//           <p className='mt-2 text-sm text-[#64748B]'>
//             No products are currently available in this category. Please explore
//             our full catalogue.
//           </p>

//           <Link
//             href='/products'
//             className='mt-6 inline-flex rounded-xl bg-[#D4A63C] px-5 py-3 text-sm font-bold text-[#0B1F3A] transition hover:bg-[#E5BC62]'
//           >
//             View All Products
//           </Link>
//         </div>
//       ) : (
//         <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
//           {products.map((product) => {
//             const imageSrc =
//               product.image ||
//               'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/demo1.jpg'

//             const productId = product._id

//             const quoteHref = `/request-quote?product=${encodeURIComponent(
//               product.title || '',
//             )}`

//             const isAvailable =
//               String(product.status || '').toLowerCase() === 'available'

//             return (
//               <article
//                 key={productId}
//                 className='group flex flex-col overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg'
//               >
//                 {/* Product Image */}
//                 <div className='relative h-full w-full `aspect-[4/3]` overflow-hidden bg-[#F3F6FA]'>
//                   <img
//                     src={imageSrc}
//                     alt={product.title || 'Export product'}
//                     loading='lazy'
//                     className='h-full w-full object-cover transition duration-500 group-hover:scale-105'
//                   />

//                   {product.category && (
//                     <span className='absolute left-3 top-3 rounded-full border border-[#D4A63C]/40 bg-[#0B1F3A]/95 px-3 py-1 text-xs font-semibold capitalize text-white shadow-sm'>
//                       {product.category}
//                     </span>
//                   )}

//                   <span
//                     className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
//                       isAvailable
//                         ? 'bg-green-100 text-green-700'
//                         : 'bg-amber-100 text-amber-700'
//                     }`}
//                   >
//                     {isAvailable ? 'Available' : 'On Request'}
//                   </span>
//                 </div>

//                 {/* Product Information */}
//                 <div className='flex flex-1 flex-col p-5'>
//                   <div>
//                     <h3 className='text-lg font-bold text-[#0B1F3A] transition group-hover:text-[#B18420]'>
//                       {product.title || 'Untitled Product'}
//                     </h3>

//                     <p className='mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-[#526174]'>
//                       {product.description ||
//                         'Contact us for product specifications and export details.'}
//                     </p>
//                   </div>

//                   {/* Product Specifications */}
//                   <div className='mt-5 grid grid-cols-2 gap-4 rounded-xl border border-[#DCE3EC] bg-[#F3F6FA] p-4'>
//                     <div>
//                       <p className='text-xs text-[#64748B]'>Minimum Order</p>

//                       <p className='mt-1 text-sm font-bold text-[#0B1F3A]'>
//                         {product.minOrderQuantity
//                           ? `${product.minOrderQuantity} ${product.unit || 'Units'}`
//                           : 'Contact for MOQ'}
//                       </p>
//                     </div>

//                     <div>
//                       <p className='text-xs text-[#64748B]'>Product Origin</p>

//                       <p className='mt-1 text-sm font-bold text-[#0B1F3A]'>
//                         {product.sourcingLocation || 'Bangladesh'}
//                       </p>
//                     </div>

//                     <div className='col-span-2 border-t border-[#DCE3EC] pt-3'>
//                       <p className='text-xs text-[#64748B]'>Export Price</p>

//                       <p className='mt-1 text-sm font-bold text-[#B18420]'>
//                         Request for Price
//                       </p>
//                     </div>
//                   </div>

//                   {/* Action Buttons */}
//                   <div className='mt-auto grid grid-cols-2 gap-3 pt-5'>
//                     <Link
//                       href={`/products/${productId}`}
//                       className='flex items-center justify-center rounded-xl border border-[#0B1F3A] px-3 py-2.5 text-center text-sm font-semibold text-[#0B1F3A] transition hover:bg-[#F3F6FA]'
//                     >
//                       View Details
//                     </Link>

//                     <Link
//                       href={quoteHref}
//                       className='flex items-center justify-center rounded-xl bg-[#D4A63C] px-3 py-2.5 text-center text-sm font-bold text-[#0B1F3A] transition hover:bg-[#E5BC62]'
//                     >
//                       Request a Quote
//                     </Link>
//                   </div>
//                 </div>
//               </article>
//             )
//           })}
//         </div>
//       )}

//       {/* Bottom Information */}
//       <section className='rounded-2xl border border-[#D4A63C]/30 bg-[#0B1F3A] px-6 py-10 text-center sm:px-10'>
//         <h2 className='text-2xl font-bold text-white'>
//           Looking for a Specific Product?
//         </h2>

//         <p className='mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#DCE3EC]'>
//           Tell us your product requirements, quantity and destination country.
//           Our team will assist you with a customized export quotation.
//         </p>

//         <Link
//           href='/request-quote'
//           className='mt-6 inline-flex rounded-xl bg-[#D4A63C] px-6 py-3 text-sm font-bold text-[#0B1F3A] transition hover:bg-[#E5BC62]'
//         >
//           Submit Your Inquiry
//         </Link>
//       </section>
//     </main>
//   )
// }

import Link from 'next/link'

const CATEGORY_TABS = [
  { label: 'All Products', value: '', href: '/products' },
  { label: 'Garments', value: 'garments', href: '/products?category=garments' },
  { label: 'Jute', value: 'jute', href: '/products?category=jute' },
  {
    label: 'Agriculture',
    value: 'agriculture',
    href: '/products?category=agriculture',
  },
  {
    label: 'Dry Fruits & Spices',
    value: 'dryfruit',
    href: '/products?category=dryfruit',
  },
]

function formatLabel(slug = '') {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

async function getProducts(filters) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || ''
  if (!baseUrl) {
    console.error('Missing NEXT_PUBLIC_API_URL environment variable')
    return []
  }

  const params = new URLSearchParams()
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value)
  })

  const queryString = params.toString() ? `?${params.toString()}` : ''

  try {
    const res = await fetch(`${baseUrl}/api/products${queryString}`, {
      cache: 'no-store',
    })

    if (!res.ok) {
      console.error('Products API Error:', res.status)
      return []
    }

    const data = await res.json()

    return Array.isArray(data)
      ? data
      : Array.isArray(data.products)
        ? data.products
        : []
  } catch (error) {
    console.error('Failed to fetch products:', error)
    return []
  }
}

export default async function ProductsPage({ searchParams }) {
  const resolvedParams = await searchParams

  const requestedCategory = String(resolvedParams?.category || '').toLowerCase()
  const activeCategory = CATEGORY_TABS.some(
    (tab) => tab.value === requestedCategory,
  )
    ? requestedCategory
    : ''

  const filters = {
    category: activeCategory,
    audience: String(resolvedParams?.audience || '').toLowerCase(),
    gender: String(resolvedParams?.gender || '').toLowerCase(),
    type: String(resolvedParams?.type || '').toLowerCase(),
    style: String(resolvedParams?.style || '').toLowerCase(),
  }

  const products = await getProducts(filters)

  const currentTab =
    CATEGORY_TABS.find((tab) => tab.value === activeCategory) ||
    CATEGORY_TABS[0]

  const activeFilterChips = [
    filters.audience && {
      key: 'Audience',
      value: formatLabel(filters.audience),
    },
    filters.gender && { key: 'Section', value: formatLabel(filters.gender) },
    filters.type && { key: 'Type', value: formatLabel(filters.type) },
    filters.style && { key: 'Style', value: formatLabel(filters.style) },
  ].filter(Boolean)

  const hasSubFilters = activeFilterChips.length > 0

  return (
    <main className='mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8'>
      {/* Page Header */}
      <section className='border-b border-[#DCE3EC] pb-6'>
        <div className='flex flex-col justify-between gap-5 md:flex-row md:items-end'>
          <div>
            <span className='inline-block rounded-full border border-[#D4A63C]/30 bg-[#F3F6FA] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]'>
              Abdus ImpeX · Export Catalogue
            </span>

            <h1 className='mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl'>
              {hasSubFilters && filters.type
                ? `${formatLabel(filters.type)}`
                : currentTab.label}
            </h1>

            <p className='mt-2 max-w-2xl text-sm leading-6 text-[#526174] sm:text-base'>
              Explore our export products and sourcing opportunities. Contact us
              for product specifications, current prices and customized export
              quotations.
            </p>
          </div>

          <div className='rounded-xl border border-[#DCE3EC] bg-[#F3F6FA] px-5 py-3'>
            <p className='text-xs font-medium text-[#64748B]'>
              Available Catalogue
            </p>

            <p className='mt-1 text-2xl font-bold text-[#0B1F3A]'>
              {products.length}
              <span className='ml-2 text-sm font-medium text-[#64748B]'>
                Products
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className='space-y-4'>
        <div className='flex flex-wrap items-center justify-between gap-2'>
          <h2 className='text-sm font-bold text-[#0B1F3A]'>
            Browse Categories
          </h2>

          <span className='text-xs text-[#64748B]'>
            Select a category to explore
          </span>
        </div>

        <div className='flex flex-wrap gap-2'>
          {CATEGORY_TABS.map((tab) => {
            const isActive = tab.value === activeCategory

            return (
              <Link
                key={tab.value || 'all'}
                href={tab.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'border border-[#D4A63C] bg-[#0B1F3A] text-white shadow-sm'
                    : 'border border-[#DCE3EC] bg-white text-[#263548] hover:border-[#D4A63C] hover:bg-[#F3F6FA] hover:text-[#0B1F3A]'
                }`}
              >
                {tab.label}
              </Link>
            )
          })}
        </div>

        {/* Active Sub-filters from Navbar Mega Menu */}
        {hasSubFilters && (
          <div className='flex flex-wrap items-center gap-2 rounded-xl border border-[#DCE3EC] bg-[#F3F6FA] px-4 py-3'>
            <span className='text-xs font-semibold text-[#526174]'>
              Active Filters:
            </span>
            {activeFilterChips.map((chip) => (
              <span
                key={chip.key}
                className='rounded-full border border-[#D4A63C]/40 bg-white px-3 py-1 text-xs font-semibold text-[#0B1F3A]'
              >
                {chip.key}: {chip.value}
              </span>
            ))}
            <Link
              href={
                activeCategory
                  ? `/products?category=${activeCategory}`
                  : '/products'
              }
              className='ml-auto text-xs font-semibold text-[#B18420] hover:underline'
            >
              Clear sub-filters
            </Link>
          </div>
        )}
      </section>

      {/* Product Count */}
      <div className='flex items-center justify-between border-b border-[#DCE3EC] pb-3'>
        <h2 className='text-lg font-bold text-[#0B1F3A]'>{currentTab.label}</h2>
        <span className='text-sm text-[#64748B]'>
          {products.length} results
        </span>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className='rounded-2xl border border-[#DCE3EC] bg-white px-6 py-16 text-center shadow-sm'>
          <h2 className='text-xl font-bold text-[#0B1F3A]'>
            No Products Found
          </h2>

          <p className='mt-2 text-sm text-[#64748B]'>
            No products are currently available for this filter. Please explore
            our full catalogue.
          </p>

          <Link
            href='/products'
            className='mt-6 inline-flex rounded-xl bg-[#D4A63C] px-5 py-3 text-sm font-bold text-[#0B1F3A] transition hover:bg-[#E5BC62]'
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

            const productId = product._id
            const quoteHref = `/request-quote?product=${encodeURIComponent(
              product.title || '',
            )}`

            const isAvailable =
              String(product.status || '').toLowerCase() === 'available'

            return (
              <article
                key={productId}
                className='group flex flex-col overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg'
              >
                {/* Product Image */}
                <div className='relative aspect-[4/3] w-full overflow-hidden bg-[#F3F6FA]'>
                  <img
                    src={imageSrc}
                    alt={product.title || 'Export product'}
                    loading='lazy'
                    className='h-full w-full object-cover transition duration-500 group-hover:scale-105'
                  />

                  {product.category && (
                    <span className='absolute top-3 left-3 rounded-full border border-[#D4A63C]/40 bg-[#0B1F3A]/95 px-3 py-1 text-xs font-semibold capitalize text-white shadow-sm'>
                      {product.category}
                    </span>
                  )}

                  <span
                    className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold ${
                      isAvailable
                        ? 'bg-green-100 text-green-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {isAvailable ? 'Available' : 'On Request'}
                  </span>
                </div>

                {/* Product Information */}
                <div className='flex flex-1 flex-col p-5'>
                  <div>
                    <h3 className='text-lg font-bold text-[#0B1F3A] transition group-hover:text-[#B18420]'>
                      {product.title || 'Untitled Product'}
                    </h3>

                    <p className='mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-[#526174]'>
                      {product.description ||
                        'Contact us for product specifications and export details.'}
                    </p>
                  </div>

                  {/* Product Specifications */}
                  <div className='mt-5 grid grid-cols-2 gap-4 rounded-xl border border-[#DCE3EC] bg-[#F3F6FA] p-4'>
                    <div>
                      <p className='text-xs text-[#64748B]'>Minimum Order</p>
                      <p className='mt-1 text-sm font-bold text-[#0B1F3A]'>
                        {product.minOrderQuantity
                          ? `${product.minOrderQuantity} ${product.unit || 'Units'}`
                          : 'Contact for MOQ'}
                      </p>
                    </div>

                    <div>
                      <p className='text-xs text-[#64748B]'>Product Origin</p>
                      <p className='mt-1 text-sm font-bold text-[#0B1F3A]'>
                        {product.sourcingLocation || 'Bangladesh'}
                      </p>
                    </div>

                    <div className='col-span-2 border-t border-[#DCE3EC] pt-3'>
                      <p className='text-xs text-[#64748B]'>Export Price</p>
                      <p className='mt-1 text-sm font-bold text-[#B18420]'>
                        Request for Price
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className='mt-auto grid grid-cols-2 gap-3 pt-5'>
                    <Link
                      href={`/products/${productId}`}
                      className='flex items-center justify-center rounded-xl border border-[#0B1F3A] px-3 py-2.5 text-center text-sm font-semibold text-[#0B1F3A] transition hover:bg-[#F3F6FA]'
                    >
                      View Details
                    </Link>

                    <Link
                      href={quoteHref}
                      className='flex items-center justify-center rounded-xl bg-[#D4A63C] px-3 py-2.5 text-center text-sm font-bold text-[#0B1F3A] transition hover:bg-[#E5BC62]'
                    >
                      Request a Quote
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {/* Bottom Information */}
      <section className='rounded-2xl border border-[#D4A63C]/30 bg-[#0B1F3A] px-6 py-10 text-center sm:px-10'>
        <h2 className='text-2xl font-bold text-white'>
          Looking for a Specific Product?
        </h2>

        <p className='mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#DCE3EC]'>
          Tell us your product requirements, quantity and destination country.
          Our team will assist you with a customized export quotation.
        </p>

        <Link
          href='/request-quote'
          className='mt-6 inline-flex rounded-xl bg-[#D4A63C] px-6 py-3 text-sm font-bold text-[#0B1F3A] transition hover:bg-[#E5BC62]'
        >
          Submit Your Inquiry
        </Link>
      </section>
    </main>
  )
}
