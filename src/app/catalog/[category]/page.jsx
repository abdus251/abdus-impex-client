import Image from 'next/image'
import { notFound } from 'next/navigation'
import CatalogPrintActions from '@/components/CatalogPrintActions'

const CATEGORY_META = {
  all: {
    title: 'Complete Export Collection',
    subtitle: 'All Categories · Catalog',
    apiCategory: '',
    backHref: '/products',
    backLabel: 'Back to All Products',
    intro:
      'Abdus ImpeX exports verified Bangladeshi products across garments, jute, agriculture, and dry fruits/spices with custom OEM packaging and buyer support.',
  },
  jute: {
    title: 'Jute & Handicrafts Collection',
    subtitle: 'Jute Products · Catalog',
    apiCategory: 'jute',
    backHref: '/products?category=jute',
    backLabel: 'Back to Jute Products',
    intro:
      'Abdus ImpeX supplies eco-friendly, export-grade Bangladeshi jute products directly from verified mills and artisan clusters in Narayanganj and Dhaka.',
  },
  garments: {
    title: 'Apparel & Garments Collection',
    subtitle: 'Garments & Stocklot · Catalog',
    apiCategory: 'garments',
    backHref: '/products?category=garments',
    backLabel: 'Back to Garments',
    intro:
      'Sourcing export-ready knit, woven, stocklot garments, recycled cotton fiber, and accessories from compliant factories in Bangladesh.',
  },
  agriculture: {
    title: 'Agricultural Products Collection',
    subtitle: 'Agro Sourcing · Catalog',
    apiCategory: 'agriculture',
    backHref: '/products?category=agriculture',
    backLabel: 'Back to Agriculture',
    intro:
      'Direct sourcing of seasonal agro commodities and export-grade produce with inspection and phytosanitary documentation support.',
  },
  dryfruit: {
    title: 'Dry Fruits & Spices Collection',
    subtitle: 'Dry Fruits & Spices · Catalog',
    apiCategory: 'dryfruit',
    backHref: '/products?category=dryfruit',
    backLabel: 'Back to Dry Fruits & Spices',
    intro:
      'Curated dry fruits, nuts, and aromatic spices packed for wholesale distribution and international trade.',
  },
}

async function getCatalogProducts(apiCategory) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || ''
  if (!baseUrl) {
    console.error('Missing NEXT_PUBLIC_API_URL environment variable')
    return []
  }

  const query = apiCategory
    ? `?category=${encodeURIComponent(apiCategory)}`
    : ''

  try {
    const res = await fetch(`${baseUrl}/api/products${query}`, {
      cache: 'no-store',
    })

    if (!res.ok) {
      console.error('Catalog API error:', res.status)
      return []
    }

    const data = await res.json()
    return Array.isArray(data)
      ? data
      : Array.isArray(data.products)
        ? data.products
        : []
  } catch (error) {
    console.error('Failed to load catalog products:', error)
    return []
  }
}

export default async function DynamicCatalogPage({ params }) {
  const { category } = await params
  const slug = String(category || '').toLowerCase()
  const meta = CATEGORY_META[slug]

  if (!meta) {
    notFound()
  }

  const products = await getCatalogProducts(meta.apiCategory)

  return (
    <div className='min-h-screen bg-[#F3F6FA] py-8 print:bg-white print:py-0'>
      <CatalogPrintActions
        backHref={meta.backHref}
        backLabel={meta.backLabel}
      />

      <main className='mx-auto max-w-5xl bg-white p-6 shadow-lg sm:p-10 print:max-w-none print:p-6 print:shadow-none'>
        {/* Header */}
        <header className='flex flex-col items-start justify-between gap-6 border-b-4 border-[#0B1F3A] pb-6 sm:flex-row sm:items-center'>
          <div>
            <Image
              src='/images/abdus-impex-logo.png'
              alt='Abdus ImpeX'
              width={240}
              height={70}
              priority
              className='h-14 w-auto object-contain'
            />
            <p className='mt-2 text-xs font-semibold tracking-widest text-slate-500 uppercase'>
              Global Sourcing & Export from Bangladesh
            </p>
          </div>

          <div className='sm:text-right'>
            <span className='inline-block rounded bg-[#0B1F3A] px-3 py-1 text-xs font-bold tracking-wider text-[#D4A63C] uppercase'>
              Export Catalog 2026–2027
            </span>
            <h1 className='mt-2 text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl'>
              {meta.title}
            </h1>
            <p className='mt-1 text-xs font-medium text-slate-500'>
              {meta.subtitle} · {products.length} Items
            </p>
          </div>
        </header>

        {/* Intro */}
        <section className='mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700'>
          {meta.intro}
        </section>

        {/* Products */}
        {products.length === 0 ? (
          <section className='mt-8 rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-600'>
            No products found for <strong>{meta.title}</strong> right now.
            Contact <strong>info@abdusimpex.com</strong> for current stock
            sheets.
          </section>
        ) : (
          <section className='mt-8 grid grid-cols-1 gap-6 md:grid-cols-2'>
            {products.map((product) => {
              const imgSrc =
                product.image ||
                'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/demo1.jpg'

              return (
                <article
                  key={product._id || product.sku || product.title}
                  className='break-inside-avoid overflow-hidden rounded-xl border border-slate-200 bg-white'
                >
                  {/* Product Image */}
                  <div className='relative aspect-[4/3] w-full overflow-hidden bg-slate-100 print:h-auto print:aspect-auto print:max-h-64 print:bg-white'>
                    <Image
                      src={imgSrc}
                      width={800}
                      height={600}
                      alt={product.title || 'Export product'}
                      loading='lazy'
                      className='h-full w-full object-cover print:max-h-64 print:w-full print:object-contain'
                    />

                    {product.sku && (
                      <span className='absolute top-3 left-3 rounded bg-[#0B1F3A]/90 px-2.5 py-1 text-[11px] font-semibold text-white'>
                        SKU: {product.sku}
                      </span>
                    )}
                  </div>

                  <div className='p-4'>
                    <p className='text-xs font-semibold tracking-wider text-[#D4A63C] uppercase'>
                      {product.category || slug}
                    </p>
                    <h2 className='mt-1 text-lg font-bold text-[#0B1F3A]'>
                      {product.title || 'Untitled Product'}
                    </h2>

                    {product.description && (
                      <p className='mt-2 line-clamp-2 text-xs leading-5 text-slate-600'>
                        {product.description}
                      </p>
                    )}

                    <dl className='mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-700'>
                      <div className='flex justify-between gap-2'>
                        <dt className='font-semibold text-slate-500'>MOQ:</dt>
                        <dd className='text-right font-bold text-[#0B1F3A]'>
                          {product.minOrderQuantity
                            ? `${product.minOrderQuantity} ${product.unit || 'Units'}`
                            : 'Contact for MOQ'}
                        </dd>
                      </div>
                      <div className='flex justify-between gap-2'>
                        <dt className='font-semibold text-slate-500'>
                          Origin:
                        </dt>
                        <dd className='text-right'>
                          {product.sourcingLocation || 'Bangladesh'}
                        </dd>
                      </div>
                      <div className='flex justify-between gap-2'>
                        <dt className='font-semibold text-slate-500'>Price:</dt>
                        <dd className='text-right font-semibold text-[#B18420]'>
                          Request for Price
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              )
            })}
          </section>
        )}

        {/* Footer */}
        <footer className='mt-10 break-inside-avoid border-t-2 border-[#0B1F3A] pt-5'>
          <div className='grid grid-cols-1 gap-4 text-xs text-slate-600 sm:grid-cols-2'>
            <div>
              <h3 className='font-bold text-[#0B1F3A] uppercase'>
                Trade & Payment Terms
              </h3>
              <ul className='mt-1.5 space-y-1'>
                <li>• Incoterms: FOB Chattogram / CIF / Air Freight</li>
                <li>• Payment: Irrevocable L/C at sight, T/T Advance</li>
                <li>• Sampling: 5–7 business days (courier charges apply)</li>
              </ul>
            </div>

            <div className='sm:text-right'>
              <h3 className='font-bold text-[#0B1F3A] uppercase'>
                Contact for Quotation
              </h3>
              <p className='mt-1.5'>info@abdusimpex.com</p>
              <p className='mt-1'>www.abdusimpex.com</p>
              <p className='mt-1 font-semibold text-[#0B1F3A]'>
                WhatsApp: +880 1913-475179
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
