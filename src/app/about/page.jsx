import React from 'react'
import Link from 'next/link'

export const metadata = {
  title: 'About Us | Abdus ImpeX',
  description:
    'Learn how our B2B sourcing platform connects international importers with verified agricultural and textile exporters from Bangladesh.',
}

const highlights = [
  {
    title: 'Direct Exporter Sourcing',
    description:
      'Connect directly with regional suppliers and manufacturers across Bangladesh without unnecessary middlemen.',
  },
  {
    title: 'Agricultural & Textile Focus',
    description:
      'Source export-ready agricultural commodities and textile products with transparent MOQs and unit pricing.',
  },
  {
    title: 'Streamlined Quote Inquiries',
    description:
      'Inspect product specifications, compare sourcing origins, and initiate quote requests quickly.',
  },
]

const workflowSteps = [
  {
    step: '01',
    title: 'Browse Verified Listings',
    detail:
      'Explore available products by category, unit price, minimum order quantity (MOQ), and sourcing origin.',
  },
  {
    step: '02',
    title: 'Review Full Specifications',
    detail:
      'Open any product details page to check availability status, descriptions, and trade requirements.',
  },
  {
    step: '03',
    title: 'Request a Quote',
    detail:
      'Reach out with your target volume and destination requirements to discuss terms directly.',
  },
]

export default function AboutPage() {
  return (
    <main className='mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 lg:px-8'>
      {/* Hero Section */}
      <section className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10'>
        <span className='inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-700 uppercase'>
          About Our Platform
        </span>
        <h1 className='mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl'>
          Connecting Global Importers with Reliable Bangladeshi Exporters
        </h1>
        <p className='mt-4 max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg'>
          We built this B2B sourcing hub to make discovering, evaluating, and
          sourcing quality agricultural and textile products from Bangladesh
          clearer and faster for international buyers. Every listing is
          structured around practical trade details—unit pricing, minimum order
          quantities, sourcing locations, and current availability.
        </p>

        <div className='mt-7 flex flex-wrap gap-3'>
          <Link
            href='/products'
            className='rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700'
          >
            Explore Product Catalog
          </Link>
          <Link
            href='/inquiries/new'
            className='rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50'
          >
            Submit a Sourcing Inquiry
          </Link>
        </div>
      </section>

      {/* Core Value Props */}
      <section className='grid grid-cols-1 gap-6 md:grid-cols-3'>
        {highlights.map((item) => (
          <div
            key={item.title}
            className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'
          >
            <h2 className='text-lg font-bold text-gray-900'>{item.title}</h2>
            <p className='mt-2 text-sm leading-relaxed text-gray-600'>
              {item.description}
            </p>
          </div>
        ))}
      </section>

      {/* How It Works */}
      <section className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8'>
        <h2 className='text-2xl font-bold text-gray-900'>
          How Importers Source Through Us
        </h2>
        <div className='mt-6 grid grid-cols-1 gap-6 md:grid-cols-3'>
          {workflowSteps.map((item) => (
            <div key={item.step} className='rounded-xl bg-gray-50 p-5'>
              <span className='text-sm font-extrabold text-blue-600'>
                STEP {item.step}
              </span>
              <h3 className='mt-1 text-base font-bold text-gray-900'>
                {item.title}
              </h3>
              <p className='mt-1.5 text-sm leading-relaxed text-gray-600'>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
