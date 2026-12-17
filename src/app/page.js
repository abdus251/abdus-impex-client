import {
  About,
  FeaturedProducts,
  GlobalMarket,
  Hero,
  ProductCategories,
  RequestQuote,
  Services,
  WhyChooseUs,
} from '@/components/HomeSections'

async function getProducts() {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'

  try {
    const res = await fetch(`${baseUrl}/api/products`, {
      cache: 'no-store',
    })

    if (!res.ok) {
      console.error('Homepage Products API Error:', res.status)
      return []
    }

    const data = await res.json()

    return Array.isArray(data)
      ? data
      : Array.isArray(data.products)
        ? data.products
        : []
  } catch (error) {
    console.error('Homepage products fetch failed:', error)
    return []
  }
}

export default async function Home() {
  const products = await getProducts()

  return (
    <div className='w-full'>
      <main className='w-full min-h-screen bg-white'>
        <Hero />

        <ProductCategories />

        <FeaturedProducts products={products} />

        <About />

        <Services />

        <WhyChooseUs />

        <GlobalMarket />

        <RequestQuote />
      </main>
    </div>
  )
}
