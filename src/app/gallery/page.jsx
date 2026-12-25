'use client'

import Image from 'next/image'
import React, { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { Xmark } from '@gravity-ui/icons'

const GALLERY_ITEMS = [
  {
    id: '1',
    type: 'photo',
    category: 'agriculture',
    title: 'Raw Peanuts Grading & Moisture Check',
    location: 'Panchagarh Sourcing Hub, Bangladesh',
    date: '2026',
    src: 'https://images.unsplash.com/photo-1567892737950-30c4db37cd89?auto=format&fit=crop&w=1200&q=80',
    caption:
      'Export-grade raw groundnuts sorted and tested before bulk PP bagging.',
  },
  {
    id: '2',
    type: 'photo',
    category: 'jute',
    title: 'Golden Jute Fiber & Hessian Sack Production',
    location: 'Narayanganj Jute Cluster, Bangladesh',
    date: '2026',
    src: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=1200&q=80',
    caption:
      'Eco-friendly biodegradable jute sacks and raw fiber bales ready for container loading.',
  },
  {
    id: '3',
    type: 'video',
    category: 'garments',
    title: 'RMG Quality Control & Finishing Line',
    location: 'Dhaka / Narayanganj Export Zone',
    date: '2026',
    thumbnail:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4',
    isYouTube: true,
    caption:
      'Walkthrough of stitching inspection, AQL measurement checks, and carton packing.',
  },
  {
    id: '4',
    type: 'photo',
    category: 'dryfruit',
    title: 'Premium Dehydrated Fruits & Spices Packaging',
    location: 'Dhaka Processing Facility',
    date: '2026',
    src: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80',
    caption:
      'Hygienic vacuum-sealed and food-grade bulk packaging for international buyers.',
  },
  {
    id: '5',
    type: 'video',
    category: 'agriculture',
    title: 'Bulk Commodity Warehouse & Container Stuffing',
    location: 'Chittagong Port Corridor',
    date: '2026',
    thumbnail:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4',
    isYouTube: true,
    caption:
      'FOB Chittagong container loading, fumigation verification, and export documentation.',
  },
  {
    id: '6',
    type: 'photo',
    category: 'garments',
    title: 'Knitwear & Woven Apparel Export Lots',
    location: 'Narayanganj, Bangladesh',
    date: '2026',
    src: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80',
    caption:
      'Custom OEM/ODM knit T-shirts, polo shirts, and denim ready for global dispatch.',
  },
]

const CATEGORIES = [
  { key: 'all', label: 'All Categories' },
  { key: 'garments', label: 'Garments Item' },
  { key: 'jute', label: 'Jute Item' },
  { key: 'agriculture', label: 'Agriculture Item' },
  { key: 'dryfruit', label: 'Dry Fruits Item' },
]

export default function GalleryPage() {
  const [items, setItems] = useState(GALLERY_ITEMS)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [mediaFilter, setMediaFilter] = useState('all')
  const [activeItem, setActiveItem] = useState(null)

  useEffect(() => {
    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'

    fetch(`${baseUrl}/api/gallery`)
      .then((res) => (res.ok ? res.json() : []))
      .then((dbItems) => {
        if (Array.isArray(dbItems) && dbItems.length > 0) {
          setItems(dbItems)
        }
      })
      .catch(() => {})
  }, [])

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory

      const matchesType = mediaFilter === 'all' || item.type === mediaFilter

      return matchesCategory && matchesType
    })
  }, [items, selectedCategory, mediaFilter])

  return (
    <main className='mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8'>
      {/* Header Section */}
      <section className='rounded-2xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-10'>
        <span className='inline-block rounded-full border border-[#D4A63C]/30 bg-[#F3F6FA] px-3 py-1 text-xs font-semibold tracking-wide text-[#0B1F3A] uppercase'>
          Sourcing &amp; Operations Showcase
        </span>

        <h1 className='mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl'>
          Photo &amp; Video Gallery
        </h1>

        <p className='mt-2 max-w-3xl text-sm leading-relaxed text-[#526174] sm:text-base'>
          Explore real-world glimpses of our field sourcing hubs, processing
          facilities, quality inspections, and export packaging across
          Bangladesh.
        </p>

        {/* Filter Controls */}
        <div className='mt-6 flex flex-col justify-between gap-4 border-t border-[#DCE3EC] pt-5 md:flex-row md:items-center'>
          {/* Category Pills */}
          <div className='flex flex-wrap gap-2'>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type='button'
                onClick={() => setSelectedCategory(cat.key)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  selectedCategory === cat.key
                    ? 'border-[#D4A63C] bg-[#0B1F3A] text-white shadow-sm'
                    : 'border-[#DCE3EC] bg-white text-[#263548] hover:border-[#D4A63C] hover:bg-[#F3F6FA]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Media Type Toggle */}
          <div className='inline-flex self-start rounded-xl border border-[#DCE3EC] bg-[#F3F6FA] p-1'>
            {[
              { key: 'all', label: 'All Media' },
              { key: 'photo', label: 'Photos' },
              { key: 'video', label: 'Videos' },
            ].map((tab) => (
              <button
                key={tab.key}
                type='button'
                onClick={() => setMediaFilter(tab.key)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  mediaFilter === tab.key
                    ? 'bg-[#0B1F3A] text-white shadow-sm'
                    : 'text-[#526174] hover:text-[#0B1F3A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className='rounded-2xl border border-dashed border-[#DCE3EC] bg-white py-16 text-center text-sm text-[#64748B]'>
          No photos or videos match this filter yet.
        </div>
      ) : (
        <section className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {filteredItems.map((item, index) => {
            const itemKey = item._id || item.id || `gallery-item-${index}`

            const coverImage =
              item.src ||
              item.thumbnail ||
              'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800'

            return (
              <article
                key={itemKey}
                onClick={() => setActiveItem(item)}
                className='group cursor-pointer overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#D4A63C] hover:shadow-md'
              >
                <div className='relative aspect-16/10 w-full overflow-hidden bg-[#F3F6FA]'>
                  <Image
                    src={coverImage}
                    alt={item.title}
                    fill
                    sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                    className='object-cover transition duration-300 group-hover:scale-105'
                  />

                  {/* Type Badge */}
                  <span
                    className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase shadow-sm ${
                      item.type === 'video'
                        ? 'bg-red-600 text-white'
                        : 'border border-[#D4A63C]/40 bg-white/95 text-[#0B1F3A]'
                    }`}
                  >
                    {item.type === 'video' ? '▶ Video' : '📷 Photo'}
                  </span>

                  {/* Video Play Overlay */}
                  {item.type === 'video' && (
                    <div className='absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/35'>
                      <div className='flex h-14 w-14 items-center justify-center rounded-full border border-[#D4A63C] bg-white/95 text-[#0B1F3A] shadow-lg transition group-hover:scale-110'>
                        <span className='ml-1 text-xl font-bold'>▶</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Gallery Information */}
                <div className='p-5'>
                  <div className='flex items-center justify-between gap-2 text-xs font-semibold text-[#B18420] uppercase'>
                    <span>{item.category}</span>
                    <span className='text-[#94A3B8]'>{item.date}</span>
                  </div>

                  <h2 className='mt-1.5 text-base font-bold text-[#0B1F3A] transition group-hover:text-[#B18420]'>
                    {item.title}
                  </h2>

                  <p className='mt-1 text-xs font-medium text-[#64748B]'>
                    📍 {item.location}
                  </p>

                  <p className='mt-2 line-clamp-2 text-sm text-[#526174]'>
                    {item.caption}
                  </p>
                </div>
              </article>
            )
          })}
        </section>
      )}

      {/* Bottom CTA */}
      <section className='flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D4A63C]/30 bg-[#0B1F3A] p-6 sm:flex-row sm:items-center sm:p-8'>
        <div>
          <h2 className='text-lg font-bold text-white'>
            Want Live Video Inspection or Product Samples?
          </h2>

          <p className='mt-1 text-sm text-[#DCE3EC]'>
            We provide live WhatsApp video calls from our warehouse and ship
            pre-order samples worldwide.
          </p>
        </div>

        <div className='flex flex-wrap gap-3'>
          <Link
            href='/request-quote'
            className='rounded-xl bg-[#D4A63C] px-5 py-2.5 text-sm font-bold text-[#0B1F3A] transition hover:bg-[#E5BC62]'
          >
            Request a Quote
          </Link>

          <a
            href={`https://wa.me/8801913475179?text=${encodeURIComponent(
              'Hello Abdus ImpeX, I viewed your gallery and would like to request a live video inspection or sample.',
            )}`}
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20'
          >
            💬 WhatsApp Video Call
          </a>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs'
          role='dialog'
          aria-modal='true'
          aria-labelledby='gallery-modal-title'
          onClick={() => setActiveItem(null)}
        >
          <div
            className='relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D4A63C]/30 bg-white shadow-2xl'
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className='flex items-start justify-between gap-4 border-b border-[#DCE3EC] px-6 py-4'>
              <div>
                <span className='text-xs font-semibold tracking-wider text-[#B18420] uppercase'>
                  {activeItem.category} &bull; {activeItem.location}
                </span>

                <h3
                  id='gallery-modal-title'
                  className='mt-0.5 text-lg font-bold text-[#0B1F3A]'
                >
                  {activeItem.title}
                </h3>
              </div>

              <button
                type='button'
                onClick={() => setActiveItem(null)}
                aria-label='Close gallery preview'
                className='rounded-lg p-1.5 text-[#64748B] transition hover:bg-[#F3F6FA] hover:text-[#0B1F3A]'
              >
                <Xmark className='h-5 w-5' />
              </button>
            </div>

            {/* Media Player / Image Viewer */}
            <div className='bg-black'>
              {activeItem.type === 'video' ? (
                activeItem.isYouTube ? (
                  <div className='aspect-video w-full'>
                    <iframe
                      src={`${activeItem.videoUrl}?autoplay=1`}
                      title={activeItem.title}
                      allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                      allowFullScreen
                      className='h-full w-full border-0'
                    />
                  </div>
                ) : (
                  <video
                    src={activeItem.videoUrl}
                    controls
                    autoPlay
                    className='max-h-[70vh] w-full'
                  />
                )
              ) : (
                <Image
                  src={activeItem.src}
                  alt={activeItem.title}
                  width={1200}
                  height={800}
                  unoptimized
                  className='mx-auto max-h-[70vh] w-auto object-contain'
                />
              )}
            </div>

            {/* Caption Footer */}
            <div className='flex flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center'>
              <p className='text-sm text-[#526174]'>{activeItem.caption}</p>

              <Link
                href={`/products?category=${activeItem.category}`}
                onClick={() => setActiveItem(null)}
                className='shrink-0 rounded-lg bg-[#D4A63C] px-4 py-2 text-xs font-bold text-[#0B1F3A] transition hover:bg-[#E5BC62]'
              >
                View Related Products →
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
