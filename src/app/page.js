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

export default function Home() {
  return (
    <div className='flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black'>
      <main className='w-full min-h-screen bg-white'>
        <Hero />
        <ProductCategories />
        <About />
        <Services />
        <FeaturedProducts />
        <WhyChooseUs />
        <GlobalMarket />
        <RequestQuote />
      </main>
    </div>
  )
}
