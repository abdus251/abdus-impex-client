'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

function useVisibleCount() {
  const [visibleCount, setVisibleCount] = useState(1)

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(3) // lg and up
      } else if (window.innerWidth >= 768) {
        setVisibleCount(2) // md
      } else {
        setVisibleCount(1) // sm / mobile
      }
    }

    updateCount()
    window.addEventListener('resize', updateCount)
    return () => window.removeEventListener('resize', updateCount)
  }, [])

  return visibleCount
}

export default function FeaturedProductsCarousel({ products = [] }) {
  const items = products.slice(0, 6)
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
    <section className='relative rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-xs backdrop-blur-xs sm:p-5'>
      <div className='relative'>
        {/* Responsive Grid: 1 col (sm), 2 cols (md), 3 cols (lg) */}
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
          {visibleItems.map((product, idx) => {
            const imageSrc =
              product.image ||
              'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/demo1.jpg'

            return (
              <div
                key={product._id || idx}
                className='group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200/70 bg-slate-100'
              >
                <Link
                  href={`/products/${product._id}`}
                  className='block h-full w-full'
                >
                  <img
                    src={imageSrc}
                    alt={product.title || 'Featured Product'}
                    className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                  />
                </Link>

                <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent' />

                {product.category && (
                  <span className='absolute top-3 left-3 rounded-full bg-blue-600/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white'>
                    {product.category}
                  </span>
                )}

                <Link
                  href={`/products/${product._id}`}
                  className='absolute right-3 bottom-3 left-3 truncate text-sm font-semibold text-white hover:underline sm:text-base'
                >
                  {product.title || 'Featured Product'}
                </Link>
              </div>
            )
          })}
        </div>

        {/* Prev / Next Arrows */}
        {items.length > visibleCount && (
          <>
            <button
              type='button'
              onClick={handlePrev}
              aria-label='Previous products'
              className='absolute top-1/2 left-2.5 -translate-y-1/2 rounded-full border border-slate-200 bg-white/90 p-2 text-slate-800 shadow-xs transition hover:bg-white cursor-pointer'
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type='button'
              onClick={handleNext}
              aria-label='Next products'
              className='absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full border border-slate-200 bg-white/90 p-2 text-slate-800 shadow-xs transition hover:bg-white cursor-pointer'
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {/* Pagination Dots */}
      {totalPages > 1 && (
        <div className='mt-4 flex items-center justify-center gap-1.5'>
          {Array.from({ length: totalPages }).map((_, pageIdx) => (
            <button
              key={pageIdx}
              type='button'
              aria-label={`Go to group ${pageIdx + 1}`}
              onClick={() => setStartIndex(pageIdx * visibleCount)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                pageIdx === activePage
                  ? 'w-7 bg-blue-600'
                  : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  )
}
