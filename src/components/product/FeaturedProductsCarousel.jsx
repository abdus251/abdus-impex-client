'use client'

import Image from 'next/image'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

function useVisibleCount() {
  const [visibleCount, setVisibleCount] = useState(1)

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(3)
      } else if (window.innerWidth >= 768) {
        setVisibleCount(2)
      } else {
        setVisibleCount(1)
      }
    }

    updateCount()
    window.addEventListener('resize', updateCount)

    return () => window.removeEventListener('resize', updateCount)
  }, [])

  return visibleCount
}

export default function FeaturedProductsCarousel({ products = [] }) {
  const safeProducts = Array.isArray(products) ? products : []
  const items = safeProducts.slice(0, 6)

  const visibleCount = useVisibleCount()
  const [startIndex, setStartIndex] = useState(0)

  const totalPages = Math.max(1, Math.ceil(items.length / visibleCount))

  useEffect(() => {
    setStartIndex(0)
  }, [products, visibleCount])

  useEffect(() => {
    if (items.length <= visibleCount) return

    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % items.length)
    }, 4500)

    return () => clearInterval(timer)
  }, [items.length, visibleCount])

  if (items.length === 0) return null

  const visibleItems = Array.from(
    { length: Math.min(visibleCount, items.length) },
    (_, offset) => items[(startIndex + offset) % items.length],
  )

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + items.length) % items.length)
  }

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % items.length)
  }

  const activePage = Math.floor(startIndex / visibleCount) % totalPages

  return (
    <section className='relative rounded-2xl border border-[#DCE3EC] bg-white p-4 shadow-sm sm:p-5'>
      <div className='relative'>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
          {visibleItems.map((product, idx) => {
            const imageSrc =
              product.image ||
              'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/demo1.jpg'

            return (
              <div
                key={product._id || idx}
                className='group relative aspect-[16/14] w-full overflow-hidden rounded-xl border border-[#DCE3EC] bg-[#F3F6FA]'
              >
                <Link
                  href={`/products/${product._id}`}
                  className='relative block h-full w-full'
                >
                  <Image
                    src={imageSrc || '/images/placeholder.png'}
                    alt={product.title || 'Featured Product'}
                    fill
                    sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                    className='object-cover transition-transform duration-500 group-hover:scale-105'
                  />
                </Link>

                <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071B35]/90 via-[#071B35]/15 to-transparent' />

                {product.category && (
                  <span className='absolute top-3 left-3 rounded-full border border-[#D4A63C]/50 bg-[#0B1F3A]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#F5D98B]'>
                    {product.category}
                  </span>
                )}

                <Link
                  href={`/products/${product._id}`}
                  className='absolute right-3 bottom-3 left-3 truncate text-sm font-semibold text-white transition-colors hover:text-[#F5D98B] sm:text-base'
                >
                  {product.title || 'Featured Product'}
                </Link>
              </div>
            )
          })}
        </div>

        {/* Navigation Arrows */}
        {items.length > visibleCount && (
          <>
            <button
              type='button'
              onClick={handlePrev}
              aria-label='Previous products'
              className='absolute top-1/2 left-2.5 -translate-y-1/2 cursor-pointer rounded-full border border-[#DCE3EC] bg-white/95 p-2 text-[#0B1F3A] shadow-md transition hover:border-[#D4A63C] hover:bg-[#D4A63C] hover:text-[#0B1F3A]'
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type='button'
              onClick={handleNext}
              aria-label='Next products'
              className='absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-full border border-[#DCE3EC] bg-white/95 p-2 text-[#0B1F3A] shadow-md transition hover:border-[#D4A63C] hover:bg-[#D4A63C] hover:text-[#0B1F3A]'
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className='mt-4 flex items-center justify-center gap-1.5'>
          {Array.from({ length: totalPages }).map((_, pageIdx) => (
            <button
              key={pageIdx}
              type='button'
              aria-label={`Go to group ${pageIdx + 1}`}
              onClick={() => setStartIndex(pageIdx * visibleCount)}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                pageIdx === activePage
                  ? 'w-7 bg-[#D4A63C]'
                  : 'w-2.5 bg-[#CBD5E1] hover:bg-[#0B1F3A]'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  )
}
