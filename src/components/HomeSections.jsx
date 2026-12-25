'use client'

import {
  ArrowRight,
  Globe2,
  ShieldCheck,
  Truck,
  Handshake,
  Leaf,
  Factory,
  Package,
  Search,
  Mail,
  MapPin,
  CheckCircle2,
  Send,
  Sprout,
} from 'lucide-react'

import { motion } from 'motion/react'
import Link from 'next/link'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import FeaturedProductsCarousel from './product/FeaturedProductsCarousel'
import Image from 'next/image'

// 1. HERO SECTION
export function Hero() {
  return (
    <section className='relative flex min-h-[540px] items-center overflow-hidden bg-slate-950 text-white sm:min-h-[600px] lg:min-h-[680px]'>
      <div
        className='absolute inset-0 bg-cover bg-center opacity-30'
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1800')",
        }}
      />

      <div className='absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/40 md:to-transparent' />

      <div className='relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 md:py-20 xl:px-8 xl:py-24'>
        <div className='max-w-3xl'>
          <span className='block text-xs font-semibold tracking-[2px] text-green-400 uppercase sm:text-sm md:tracking-[3px] lg:text-base'>
            Export • Import • Global Sourcing
          </span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className='mt-4 text-3xl leading-tight font-bold sm:mt-5 sm:text-4xl md:text-5xl xl:text-6xl'
          >
            Connecting Bangladesh
            <span className='text-green-400'> to the World </span>
            Through Global Trade
          </motion.h1>

          <p className='mt-5 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base md:text-lg xl:text-xl'>
            Abdus ImpeX is an emerging international trading company focused on
            agricultural products, textiles and reliable global sourcing
            solutions.
          </p>

          <div className='mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4'>
            <a
              href='#products'
              className='inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-green-700 sm:px-7 sm:py-4 sm:text-base'
            >
              Explore Products <ArrowRight className='h-4 w-4 sm:h-5 sm:w-5' />
            </a>

            <a
              href='#quote'
              className='inline-flex items-center justify-center rounded-lg border border-white/50 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-950 sm:px-7 sm:py-4 sm:text-base'
            >
              Request a Quote
            </a>
          </div>

          <div className='mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/20 pt-6 sm:mt-14 sm:gap-6 sm:pt-8'>
            <div>
              <h3 className='text-base font-bold text-green-400 sm:text-lg md:text-xl'>
                Global
              </h3>
              <p className='mt-1 text-xs text-gray-400 sm:text-sm md:text-base'>
                Market Focus
              </p>
            </div>
            <div>
              <h3 className='text-base font-bold text-green-400 sm:text-lg md:text-xl'>
                2+
              </h3>
              <p className='mt-1 text-xs text-gray-400 sm:text-sm md:text-base'>
                Product Sectors
              </p>
            </div>
            <div>
              <h3 className='text-base font-bold text-green-400 sm:text-lg md:text-xl'>
                B2B
              </h3>
              <p className='mt-1 text-xs text-gray-400 sm:text-sm md:text-base'>
                Trade Solutions
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// 2. PRODUCT CATEGORIES
export function ProductCategories() {
  const categories = [
    {
      title: 'Jute Products',
      description:
        'Sourcing and supplying eco-friendly raw jute and value-added jute products.',
      image: '/images/busket.jpg', // অথবা আপনার verified HTTPS image URL
      icon: Sprout,
      items: ['Raw Jute', 'Jute Bags', 'Jute Yarn', 'Hessian Cloth'],
      href: '/products?category=jute',
    },

    {
      title: 'Garment Products',
      description:
        'Connecting textile manufacturers, suppliers and international buyers.',
      image: '/images/tshirt.jpg',
      icon: Factory,
      items: ['Cotton Fabrics', 'Garments', 'Textile Materials', 'Yarn'],
      href: '/products?category=garments',
    },
  ]

  return (
    <section className='bg-white py-14 sm:py-16 md:py-20' id='categories'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='mb-10 text-center sm:mb-14'>
          <p className='text-xs font-bold tracking-widest text-green-600 uppercase sm:text-sm md:text-base'>
            What We Offer
          </p>

          <h2 className='mt-2 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl xl:text-5xl'>
            Our Product Categories
          </h2>

          <p className='mx-auto mt-3 max-w-2xl text-sm text-gray-500 sm:text-base md:text-lg'>
            Quality-focused sourcing across key industries.
          </p>
        </div>

        <div className='grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2'>
          {categories.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className='group overflow-hidden rounded-2xl border border-gray-100 shadow-lg'
              >
                <div className='relative aspect-[4/3] w-full overflow-hidden'>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                    className='object-cover transition duration-500 group-hover:scale-105'
                  />
                </div>

                <div className='p-5 sm:p-7 md:p-8'>
                  <div className='flex items-center gap-3'>
                    <Icon className='h-5 w-5 shrink-0 text-green-600 sm:h-6 sm:w-6' />
                    <h3 className='text-lg font-bold text-slate-900 sm:text-xl md:text-2xl'>
                      {item.title}
                    </h3>
                  </div>

                  <p className='mt-3 text-sm leading-relaxed text-gray-500 sm:text-base'>
                    {item.description}
                  </p>

                  <ul className='mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3'>
                    {item.items.map((product) => (
                      <li
                        key={product}
                        className='flex items-center gap-2 text-sm text-slate-700 sm:text-base'
                      >
                        <CheckCircle2
                          size={16}
                          className='shrink-0 text-green-600'
                        />
                        <span>{product}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={item.href}
                    className='mt-6 inline-flex items-center gap-2 text-sm font-semibold text-green-700 transition hover:text-green-900 sm:text-base'
                  >
                    Explore Category <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// 3. FEATURED PRODUCTS
export function FeaturedProducts({ products = [] }) {
  const safeProducts = Array.isArray(products) ? products : []

  return (
    <section
      id='products'
      className='bg-slate-50 py-14 sm:py-16 md:py-20 xl:py-24'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end'>
          <div>
            <p className='text-xs font-bold tracking-widest text-green-600 uppercase sm:text-sm md:text-base'>
              Our Catalogue
            </p>

            <h2 className='mt-2 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl'>
              Featured Products
            </h2>

            <p className='mt-2 text-sm leading-relaxed text-gray-500 sm:text-base md:text-lg'>
              Explore our available products and sourcing opportunities.
            </p>
          </div>

          <Link
            href='/products'
            className='inline-flex items-center gap-2 text-sm font-semibold text-green-700 transition hover:text-green-900 sm:text-base md:text-lg'
          >
            View All Products <ArrowRight size={18} />
          </Link>
        </div>

        {safeProducts.length > 0 ? (
          <FeaturedProductsCarousel products={safeProducts} />
        ) : (
          <div className='rounded-2xl border border-gray-200 bg-white p-8 text-center sm:p-12'>
            <Package size={40} className='mx-auto text-gray-400' />

            <h3 className='mt-4 text-lg font-bold text-slate-900 sm:text-xl md:text-2xl'>
              Products Coming Soon
            </h3>

            <p className='mt-2 text-sm text-gray-500 sm:text-base'>
              Our product catalogue is being updated.
            </p>
          </div>
        )}

        <div className='mt-8 text-center sm:mt-10'>
          <Link
            href='/products'
            className='inline-flex items-center gap-2 rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800 sm:px-7 sm:py-3.5 sm:text-base'
          >
            Explore Full Catalogue <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// 4. ABOUT SECTION
export function About() {
  return (
    <section
      id='about'
      className='bg-slate-50 py-14 sm:py-16 md:py-20 xl:py-24'
    >
      <div className='mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-12 lg:gap-14 lg:px-8'>
        <div className='relative pb-6 sm:pb-4'>
          <Image
            src={
              'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000'
            }
            alt='Business professionals working together'
            width={1000}
            height={750}
            className='h-full w-full object-cover sm:h-[360px] md:h-[440px]'
          />

          <div className='right-3 bottom-0 rounded-xl bg-green-700 px-5 py-4 text-white shadow-xl sm:-right-4 sm:-bottom-5 sm:px-7 sm:py-6 md:absolute'>
            <h3 className='text-base font-bold sm:text-lg md:text-xl'>
              Global
            </h3>
            <p className='mt-0.5 text-xs text-green-50 sm:text-sm md:text-base'>
              Trade Vision
            </p>
          </div>
        </div>

        <div>
          <p className='text-xs font-bold tracking-widest text-green-600 uppercase sm:text-sm md:text-base'>
            Who We Are
          </p>

          <h2 className='mt-3 text-2xl leading-tight font-bold text-slate-900 sm:text-3xl md:text-4xl'>
            Building Connections Through International Trade
          </h2>

          <p className='mt-5 text-sm leading-relaxed text-gray-600 sm:text-base md:text-lg'>
            Abdus ImpeX is a startup trading company from Bangladesh,
            established with a vision to connect quality products and reliable
            suppliers with buyers around the world.
          </p>

          <p className='mt-4 text-sm leading-relaxed text-gray-600 sm:text-base md:text-lg'>
            Our business focuses on agricultural commodities, textile products,
            international sourcing and import-export opportunities.
          </p>

          <div className='mt-6 space-y-3 text-sm sm:text-base md:text-lg'>
            {[
              'Customer-focused business approach',
              'Responsible sourcing practices',
              'Long-term global trade relationships',
            ].map((item) => (
              <div key={item} className='flex items-center gap-3'>
                <CheckCircle2 size={18} className='shrink-0 text-green-600' />
                <span className='text-slate-700'>{item}</span>
              </div>
            ))}
          </div>

          <a
            href='#quote'
            className='mt-8 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#D4A63C] sm:px-7 sm:py-4 sm:text-base'
          >
            Contact Us <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

// 5. SERVICES SECTION
export function Services() {
  const services = [
    {
      icon: Truck,
      title: 'Import Services',
      description:
        'Product procurement and import coordination from international suppliers.',
    },
    {
      icon: Globe2,
      title: 'Export Services',
      description:
        'Connecting Bangladesh-origin products with potential international buyers.',
    },
    {
      icon: Search,
      title: 'Global Sourcing',
      description:
        'Identifying products and suppliers based on buyer requirements.',
    },
  ]

  return (
    <section
      id='services'
      className='bg-white py-14 sm:py-16 md:py-20 xl:py-24'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='mb-10 text-center sm:mb-14'>
          <p className='text-xs font-bold tracking-widest text-green-600 uppercase sm:text-sm md:text-base'>
            Our Expertise
          </p>
          <h2 className='mt-2 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl xl:text-5xl'>
            Our Business Services
          </h2>
        </div>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8'>
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className='group rounded-2xl border border-gray-200 p-6 transition hover:border-green-500 hover:shadow-xl sm:p-8'
              >
                <div className='flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 transition group-hover:bg-green-600 sm:h-16 sm:w-16'>
                  <Icon
                    className='text-green-700 transition group-hover:text-white'
                    size={28}
                  />
                </div>
                <h3 className='mt-6 text-lg font-bold text-slate-900 sm:text-xl md:text-2xl'>
                  {service.title}
                </h3>
                <p className='mt-3 text-sm leading-relaxed text-gray-500 sm:text-base'>
                  {service.description}
                </p>
                <a
                  href='#quote'
                  className='mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-700 transition hover:text-green-900 sm:text-base'
                >
                  Learn More <ArrowRight className='h-4 w-4 sm:h-5 sm:w-5' />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// 6. WHY WORK WITH US
export function WhyChooseUs() {
  const reasons = [
    {
      icon: ShieldCheck,
      title: 'Business Integrity',
      text: 'We value transparency, honesty and responsible business practices.',
    },
    {
      icon: Handshake,
      title: 'Customer Partnership',
      text: 'We aim to build long-term relationships with buyers and suppliers.',
    },
    {
      icon: Package,
      title: 'Product Focus',
      text: 'We focus on understanding product specifications and buyer needs.',
    },
    {
      icon: Globe2,
      title: 'Global Vision',
      text: 'We aim to develop international trade connections across markets.',
    },
  ]

  return (
    <section className='bg-slate-950 py-14 text-white sm:py-16 md:py-20 xl:py-24'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='mb-10 text-center sm:mb-14'>
          <p className='text-xs font-bold tracking-widest text-green-400 uppercase sm:text-sm md:text-base'>
            Our Commitment
          </p>
          <h2 className='mt-2 text-2xl font-bold sm:text-3xl md:text-4xl xl:text-5xl'>
            Why Work With Abdus ImpeX?
          </h2>
          <p className='mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base md:text-lg'>
            Building trade relationships through trust and commitment.
          </p>
        </div>

        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4'>
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <div
                key={reason.title}
                className='rounded-xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10'
              >
                <Icon className='text-green-400' size={32} />
                <h3 className='mt-5 text-lg font-bold sm:text-xl'>
                  {reason.title}
                </h3>
                <p className='mt-3 text-sm leading-relaxed text-gray-400 sm:text-base'>
                  {reason.text}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// 7. GLOBAL MARKET
export function GlobalMarket() {
  return (
    <section className='bg-white py-14 sm:py-16 md:py-20 xl:py-24'>
      <div className='mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-12 lg:gap-14 lg:px-8'>
        <div>
          <p className='text-xs font-bold tracking-widest text-green-600 uppercase sm:text-sm md:text-base'>
            International Presence
          </p>
          <h2 className='mt-3 text-2xl leading-tight font-bold text-slate-900 sm:text-3xl md:text-4xl xl:text-5xl'>
            Connecting Businesses Across Global Markets
          </h2>
          <p className='mt-5 text-sm leading-relaxed text-gray-600 sm:text-base md:text-lg'>
            We welcome inquiries from international importers, wholesalers,
            distributors, manufacturers and sourcing partners. Our goal is to
            develop reliable business relationships across borders.
          </p>

          <div className='mt-6 space-y-3.5'>
            {[
              'International buyer engagement',
              'Supplier and sourcing partnerships',
              'Cross-border trade opportunities',
            ].map((item) => (
              <div key={item} className='flex items-center gap-3'>
                <CheckCircle2 className='h-5 w-5 shrink-0 text-green-600 sm:h-6 sm:w-6' />
                <span className='text-sm font-medium text-slate-800 sm:text-base md:text-lg'>
                  {item}
                </span>
              </div>
            ))}
          </div>

          <a
            href='#quote'
            className='mt-8 inline-flex items-center gap-2 rounded-lg bg-green-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-green-800 sm:px-7 sm:py-4 sm:text-base'
          >
            Become Our Partner <ArrowRight size={18} />
          </a>
        </div>

        <div className='relative'>
          <Image
            src='https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=1000'
            alt='World map and global connections'
            width={1000}
            height={750}
            className='h-full w-full object-cover rounded-2xl sm:h-[360px] md:h-[420px]'
          />
          <div className='right-4 bottom-4 left-4 rounded-xl bg-white/95 p-4 shadow-lg sm:absolute sm:right-5 sm:bottom-5 sm:left-5 sm:p-5'>
            <div className='flex items-center gap-3'>
              <Globe2 className='h-7 w-7 shrink-0 text-green-700' />
              <div>
                <h3 className='text-sm font-bold text-slate-900 sm:text-base'>
                  Worldwide Trade Vision
                </h3>
                <p className='text-xs text-gray-500 sm:text-sm'>
                  Bangladesh to international markets
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// 8. REQUEST A QUOTE
export function RequestQuote() {
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    const form = e.currentTarget
    const formData = new FormData(form)
    const data = Object.fromEntries(formData.entries())

    try {
      const baseUrl = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/$/, '')
      const res = await fetch(`${baseUrl}/api/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error('Failed to send inquiry')

      toast.success('Inquiry sent successfully! We will contact you soon.')
      form.reset()
    } catch (error) {
      toast.error('Could not send inquiry. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id='quote'
      className='bg-slate-50 py-14 sm:py-16 md:py-20 xl:py-24'
    >
      <div className='mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-12 lg:gap-14 lg:px-8'>
        <div>
          <p className='text-xs font-bold tracking-widest text-green-600 uppercase sm:text-sm md:text-base'>
            Let&apos;s Work Together
          </p>
          <h2 className='mt-3 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl xl:text-5xl'>
            Request a Quote
          </h2>
          <p className='mt-4 text-sm leading-relaxed text-gray-600 sm:text-base md:text-lg'>
            Interested in our products or sourcing services? Send us your
            requirements. We welcome inquiries from buyers and business partners
            worldwide.
          </p>

          <div className='mt-8 space-y-5'>
            <div className='flex items-center gap-4'>
              <div className='rounded-lg bg-green-100 p-3'>
                <Mail className='h-5 w-5 text-green-700' />
              </div>
              <div>
                <p className='text-xs text-gray-500 sm:text-sm'>Email</p>
                <p className='text-sm font-semibold text-slate-900 sm:text-base md:text-lg'>
                  info@abdusimpex.com
                </p>
              </div>
            </div>

            <div className='flex items-center gap-4'>
              <div className='rounded-lg bg-green-100 p-3'>
                <MapPin className='h-5 w-5 text-green-700' />
              </div>
              <div>
                <p className='text-xs text-gray-500 sm:text-sm'>Location</p>
                <p className='text-sm font-semibold text-slate-900 sm:text-base md:text-lg'>
                  Bangladesh
                </p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          aria-label='Request a Quote Form'
          className='space-y-4 rounded-2xl bg-white p-5 shadow-lg sm:space-y-5 sm:p-8'
        >
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5'>
            <div>
              <label
                htmlFor='quote-name'
                className='mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base'
              >
                Full Name *
              </label>
              <input
                id='quote-name'
                name='name'
                type='text'
                required
                className='w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-900 outline-none focus:border-green-600 sm:text-base'
                placeholder='Your name'
              />
            </div>

            <div>
              <label
                htmlFor='quote-company'
                className='mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base'
              >
                Company Name
              </label>
              <input
                id='quote-company'
                name='company'
                type='text'
                className='w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-900 outline-none focus:border-green-600 sm:text-base'
                placeholder='Company'
              />
            </div>
          </div>

          <div>
            <label
              htmlFor='quote-email'
              className='mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base'
            >
              Business Email *
            </label>
            <input
              id='quote-email'
              name='email'
              type='email'
              required
              className='w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-900 outline-none focus:border-green-600 sm:text-base'
              placeholder='example@company.com'
            />
          </div>

          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5'>
            <div>
              <label
                htmlFor='quote-country'
                className='mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base'
              >
                Country *
              </label>
              <input
                id='quote-country'
                name='country'
                type='text'
                required
                className='w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-900 outline-none focus:border-green-600 sm:text-base'
                placeholder='Your country'
              />
            </div>

            <div>
              <label
                htmlFor='quote-product'
                className='mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base'
              >
                Product *
              </label>
              <select
                id='quote-product'
                name='product'
                required
                aria-label='Select Product'
                className='w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-900 outline-none focus:border-green-600 sm:text-base'
              >
                <option value=''>Select Product</option>
                <option value='Agricultural Products'>
                  Agricultural Products
                </option>
                <option value='Textile Products'>Textile Products</option>
                <option value='Import Services'>Import Services</option>
                <option value='Global Sourcing'>Global Sourcing</option>
                <option value='Other'>Other</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor='quote-quantity'
              className='mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base'
            >
              Required Quantity
            </label>
            <input
              id='quote-quantity'
              name='quantity'
              type='text'
              className='w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-900 outline-none focus:border-green-600 sm:text-base'
              placeholder='e.g. 5,000 KG'
            />
          </div>

          <div>
            <label
              htmlFor='quote-message'
              className='mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base'
            >
              Your Requirements *
            </label>
            <textarea
              id='quote-message'
              name='message'
              required
              rows={4}
              className='w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-900 outline-none focus:border-green-600 sm:text-base'
              placeholder='Tell us about your requirements...'
            />
          </div>

          <button
            type='submit'
            disabled={loading}
            className='flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-700 py-3.5 text-base font-bold text-white transition hover:bg-green-800 disabled:opacity-60 sm:py-4 sm:text-lg'
          >
            {loading ? 'Sending...' : 'Send Inquiry'} <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  )
}
