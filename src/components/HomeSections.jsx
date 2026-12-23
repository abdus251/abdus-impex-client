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
  Phone,
  CheckCircle2,
  Send,
} from 'lucide-react'

import { motion } from 'motion/react'
import Link from 'next/link'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import FeaturedProductsCarousel from './product/FeaturedProductsCarousel'
// 1. HERO SECTION
export function Hero() {
  return (
    <section className='relative min-h-[620px] flex items-center bg-slate-950 text-white overflow-hidden'>
      <div
        className='absolute inset-0 bg-cover bg-center opacity-30'
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1800')",
        }}
      />

      <div className='absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent' />

      <div className='relative max-w-7xl mx-auto px-6 py-12 sm:py-16 md:py-20 xl:py-28 w-full'>
        <div className='max-w-3xl'>
          <span className='text-green-400 font-semibold uppercase tracking-[3px] text-xl md:text-3xl lg:4xl'>
            Export • Import • Global Sourcing
          </span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className='text-3xl md:text-6xl font-bold leading-tight mt-6'
          >
            Connecting Bangladesh
            <span className='text-green-400 '> to the World </span>
            Through Global Trade
          </motion.h1>
          <p className='text-gray-300 text-lg md:text-4xl leading-10 md:leading-12 mt-6 max-w-2xl'>
            Abdus ImpeX is an emerging international trading company focused on
            agricultural products, textiles and reliable global sourcing
            solutions.
          </p>

          <div className='flex flex-wrap gap-4 mt-9'>
            <a
              href='#products'
              className='bg-green-600 hover:bg-green-700 px-7 py-4 rounded-lg font-semibold flex items-center gap-2 text-xl  md:text-2xl lg:text-4xl'
            >
              Explore Products <ArrowRight size={19} />
            </a>

            <a
              href='#quote'
              className='border border-white/50 hover:bg-white text-xl  md:text-2xl lg:text-4xl hover:text-slate-950 px-7 py-4 rounded-lg font-semibold'
            >
              Request a Quote
            </a>
          </div>

          <div className='grid grid-cols-3 gap-6 max-w-lg mt-16 border-t border-white/20 pt-8'>
            <div>
              <h3 className='text-4xl font-bold text-green-400'>Global</h3>
              <p className='text-gray-400 text-lg md:text-3xl lg:text-4xl mt-1'>
                Market Focus
              </p>
            </div>
            <div>
              <h3 className='text-4xl font-bold text-green-400'>2+</h3>
              <p className='text-gray-400 text-lg md:text-3xl lg:text-4xl mt-1'>
                Product Sectors
              </p>
            </div>
            <div>
              <h3 className='text-4xl font-bold text-green-400'>B2B</h3>
              <p className='text-gray-400 text-lg md:text-3xl lg:text-4xl mt-1'>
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
      title: 'Agricultural Products',
      description:
        'Sourcing and supplying agricultural commodities and food-related products.',
      image:
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      icon: Leaf,
      items: ['Peanuts', 'Grains', 'Dried Fruits', 'Other Agro Products'],
      href: '/products?category=agriculture',
    },
    {
      title: 'Textile Products',
      description:
        'Connecting textile manufacturers, suppliers and international buyers.',
      image:
        'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900',
      icon: Factory,
      items: ['Cotton Fabrics', 'Garments', 'Textile Materials', 'Yarn'],
      href: '/products?category=garments',
    },
  ]

  return (
    <section className='py-24 bg-white' id='categories'>
      <div className='max-w-7xl mx-auto px-6'>
        <div className='text-center mb-14'>
          <p className='text-green-600 font-bold uppercase tracking-widest text-2xl md:text-4xl'>
            What We Offer
          </p>

          <h2 className='text-3xl md:text-5xl font-bold text-slate-900 mt-3'>
            Our Product Categories
          </h2>

          <p className='text-gray-500 mt-4 text-lg md:text-4xl max-w-2xl mx-auto'>
            Quality-focused sourcing across key industries.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
          {categories.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className='group rounded-2xl overflow-hidden shadow-lg border border-gray-100'
              >
                <div className='h-72 overflow-hidden'>
                  <img
                    src={item.image}
                    alt={item.title}
                    className='w-full h-full object-cover group-hover:scale-105 transition duration-500'
                  />
                </div>

                {/* Agricultural Products */}
                <div className='p-8'>
                  <div className='flex items-center gap-3'>
                    <Icon className='h-[30px] w-[30px] text-green-600 md:h-10 md:w-10' />
                    <h3 className='text-3xl md:text-5xl font-bold text-slate-900'>
                      {item.title}
                    </h3>
                  </div>

                  <p className='text-gray-500 text-lg md:text-4xl leading-10 md:leading-12 mt-4'>
                    {item.description}
                  </p>

                  <ul className='grid grid-cols-2 gap-3 mt-6 '>
                    {item.items.map((product) => (
                      <li
                        key={product}
                        className='flex items-center gap-2 text-xl md:text-3xl text-slate-700'
                      >
                        <CheckCircle2
                          size={16}
                          className='text-green-600 shrink-0 md:h-5 md:w-5'
                        />
                        {product}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={item.href}
                    className='inline-flex items-center gap-2 text-green-700 font-semibold mt-7 hover:text-green-900 text-4xl'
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

// 3.FEATURED PRODUCTS
export function FeaturedProducts({ products = [] }) {
  const safeProducts = Array.isArray(products) ? products : []

  return (
    <section id='products' className='py-24 bg-slate-50'>
      <div className='max-w-7xl mx-auto px-6'>
        <div className='flex flex-wrap justify-between items-end gap-5 mb-12'>
          <div>
            <p className='text-green-600 font-bold uppercase tracking-widest text-2xl md:text-4xl'>
              Our Catalogue
            </p>

            <h2 className='text-3xl md:text-5xl font-bold text-slate-900 mt-3'>
              Featured Products
            </h2>

            <p className='text-gray-500 mt-4 text-lg md:text-4xl leading-10 md:leading-12'>
              Explore our available products and sourcing opportunities.
            </p>
          </div>

          <Link
            href='/products'
            className='text-green-700 font-semibold text-2xl md:text-4xl flex items-center gap-2 hover:text-green-900'
          >
            View All Products <ArrowRight size={18} />
          </Link>
        </div>

        {safeProducts.length > 0 ? (
          <FeaturedProductsCarousel products={safeProducts} />
        ) : (
          <div className='rounded-2xl border border-gray-200 bg-white p-12 text-center'>
            <Package size={40} className='mx-auto text-gray-400' />

            <h3 className='text-4xl font-bold text-slate-900 mt-4'>
              Products Coming Soon
            </h3>

            <p className='text-gray-500 mt-2 text-lg'>
              Our product catalogue is being updated.
            </p>
          </div>
        )}

        <div className='text-center mt-10'>
          <Link
            href='/products'
            className='inline-flex text-lg items-center gap-2 rounded-lg bg-green-700 px-7 py-3 text-white font-semibold hover:bg-green-800 transition'
          >
            Explore Full Catalogue <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

//  ABOUT SECTION
export function About() {
  return (
    <section id='about' className='py-24 bg-slate-50'>
      <div className='max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center'>
        <div className='relative'>
          <img
            src='https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000'
            alt='Business professionals working together'
            className='rounded-2xl w-full h-[440px] object-cover'
          />
          <div className='absolute -bottom-5 -right-3 md:-right-5 bg-green-700 text-white p-7 rounded-xl shadow-xl'>
            <h3 className='text-3xl font-bold'>Global</h3>
            <p className='text-lg mt-1'>Trade Vision</p>
          </div>
        </div>

        {/* WHO WE ARE */}
        <div>
          <p className='text-green-600 text-2xl md:text-4xl font-bold uppercase tracking-widest'>
            Who We Are
          </p>

          <h2 className='text-3xl md:text-5xl font-bold text-slate-900 mt-4 leading-tight'>
            Building Connections Through International Trade
          </h2>

          <p className='text-gray-600 text-2xl md:text-4xl mt-6 leading-8 md:leading-12 '>
            Abdus ImpeX is a startup trading company from Bangladesh,
            established with a vision to connect quality products and reliable
            suppliers with buyers around the world.
          </p>

          <p className='text-gray-600 mt-4 leading-8 text-2xl md:text-4xl md:leading-12'>
            Our business focuses on agricultural commodities, textile products,
            international sourcing and import-export opportunities.
          </p>

          <div className='space-y-4 mt-7 text-xl md:text-3xl '>
            {[
              'Customer-focused business approach',
              'Responsible sourcing practices',
              'Long-term global trade relationships',
            ].map((item) => (
              <div key={item} className='flex gap-3 items-center '>
                <CheckCircle2
                  size={16}
                  className='text-green-600 shrink-0 md:h-5 md:w-5'
                />
                <span className='text-slate-700'>{item}</span>
              </div>
            ))}
          </div>

          <a
            href='#quote'
            className='inline-flex items-center text-lg md:text-2xl gap-2 bg-slate-900 text-white px-7 py-4 rounded-lg mt-9 hover:bg-green-700 transition'
          >
            Contact Us <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

// 4. SERVICES SECTION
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
    <section id='services' className='py-24 bg-white'>
      <div className='max-w-7xl mx-auto px-6'>
        <div className='text-center mb-14'>
          <p className='text-green-600 text-2xl md:text-4xl font-bold uppercase tracking-widest'>
            Our Expertise
          </p>
          <h2 className='text-3xl md:text-5xl font-bold text-slate-900 mt-3'>
            Our Business Services
          </h2>
        </div>

        <div className='grid md:grid-cols-3 gap-8'>
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className='p-9 border border-gray-200 rounded-2xl hover:shadow-xl hover:border-green-500 transition group'
              >
                <div className='bg-green-50 w-16 h-16 rounded-xl flex items-center justify-center group-hover:bg-green-600 transition'>
                  <Icon
                    className='text-green-700 group-hover:text-white'
                    size={30}
                  />
                </div>
                <h3 className='text-2xl md:text-4xl font-bold mt-7 text-slate-900'>
                  {service.title}
                </h3>
                <p className='text-gray-500 mt-4 leading-7 md:leading-14 text-2xl md:text-4xl'>
                  {service.description}
                </p>
                <a
                  href='#quote'
                  className='text-green-700 text-2xl md:text-4xl font-semibold inline-flex items-center gap-2 mt-6'
                >
                  Learn More{' '}
                  <ArrowRight size={17} className='h-6 w-6 md:h-12' />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// 5. WHY WORK WITH US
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
    <section className='py-24 bg-slate-950 text-white'>
      <div className='max-w-7xl mx-auto px-6'>
        <div className='text-center mb-14'>
          <p className='text-green-400 text-2xl md:text-4xl font-bold uppercase tracking-widest'>
            Our Commitment
          </p>
          <h2 className='text-3xl md:text-5xl font-bold mt-3'>
            Why Work With Abdus ImpeX?
          </h2>
          <p className='text-gray-400 mt-4 text-lg md:text-4xl leading-10 md:leading-12'>
            Building trade relationships through trust and commitment.
          </p>
        </div>

        <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-7'>
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <div
                key={reason.title}
                className='border border-white/10 bg-white/5 rounded-xl p-7 hover:bg-white/10 transition'
              >
                <Icon className='text-green-400' size={36} />
                <h3 className='text-4xl md:text-5xl font-bold mt-6'>
                  {reason.title}
                </h3>
                <p className='text-gray-400 mt-4 leading-7 md:leading-14 text-2xl md:text-4xl'>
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
    <section className='py-24 bg-white'>
      <div className='max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center'>
        <div>
          <p className='text-green-600 font-bold uppercase tracking-widest text-2xl md:text-4xl'>
            International Presence
          </p>
          <h2 className='text-3xl md:text-5xl font-bold text-slate-900 mt-4'>
            Connecting Businesses Across Global Markets
          </h2>
          <p className='text-gray-600 mt-6 text-lg md:text-4xl leading-10 md:leading-12'>
            We welcome inquiries from international importers, wholesalers,
            distributors, manufacturers and sourcing partners. Our goal is to
            develop reliable business relationships across borders.
          </p>

          <div className='mt-8 space-y-4'>
            {[
              'International buyer engagement',
              'Supplier and sourcing partnerships',
              'Cross-border trade opportunities',
            ].map((item) => (
              <div key={item} className='flex items-center gap-3'>
                <CheckCircle2 className='h-6 w-6 shrink-0 text-green-600 md:h-9 md:w-9' />
                <span className='text-lg md:text-4xl  font-medium '>
                  {item}
                </span>
              </div>
            ))}
          </div>

          <a
            href='#quote'
            className='inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-7 py-4 rounded-lg mt-9 text-xl  md:text-2xl lg:text-4xl '
          >
            Become Our Partner <ArrowRight size={18} />
          </a>
        </div>

        <div className='relative'>
          <img
            src='https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=1000'
            alt='World map and global connections'
            className='w-full rounded-2xl'
          />
          <div className='absolute bottom-5 left-5 right-5 bg-white/95 p-5 rounded-xl shadow-lg'>
            <div className='flex items-center gap-3'>
              <Globe2 className='text-green-700' size={30} />
              <div>
                <h3 className='font-bold text-slate-900'>
                  Worldwide Trade Vision
                </h3>
                <p className='text-lg text-gray-500'>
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
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'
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
    <section id='quote' className='py-24 bg-slate-50'>
      <div className='max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14'>
        <div>
          <p className='text-green-600 font-bold uppercase tracking-widest text-2xl md:text-4xl'>
            Let's Work Together
          </p>
          <h2 className='text-3xl md:text-5xl font-bold text-slate-900 mt-4'>
            Request a Quote
          </h2>
          <p className='text-gray-600 mt-6 leading-8 text-2xl md:text-4xl leading-14'>
            Interested in our products or sourcing services? Send us your
            requirements. We welcome inquiries from buyers and business partners
            worldwide.
          </p>

          <div className='space-y-6 mt-10'>
            <div className='flex gap-4 items-center'>
              <div className='bg-green-100 p-3 rounded-lg'>
                <Mail className='text-green-700' />
              </div>
              <div>
                <p className='text-lg md:text-xl text-gray-500'>Email</p>
                <p className='text-lg md:text-xl font-semibold text-slate-900'>
                  info@abdusimpex.com
                </p>
              </div>
            </div>

            <div className='flex gap-4 items-center'>
              <div className='bg-green-100 p-3 rounded-lg'>
                <MapPin className='text-green-700' />
              </div>
              <div>
                <p className='text-lg md:text-xl text-gray-500'>Location</p>
                <p className='text-lg md:text-xl font-semibold text-slate-900'>
                  Bangladesh
                </p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className='bg-white p-8 rounded-2xl shadow-lg space-y-5'
        >
          <div className='grid sm:grid-cols-2 gap-5'>
            <div>
              <label className='block text-lg md:text-xl font-semibold mb-2 text-slate-700'>
                Full Name *
              </label>
              <input
                name='name'
                required
                className='w-full border rounded-lg p-3 outline-none focus:border-green-600'
                placeholder='Your name'
              />
            </div>

            <div>
              <label className='block text-lg md:text-xl font-semibold mb-2 text-slate-700'>
                Company Name
              </label>
              <input
                name='company'
                className='w-full border rounded-lg p-3 outline-none focus:border-green-600'
                placeholder='Company'
              />
            </div>
          </div>

          <div>
            <label className='block text-lg md:text-xl font-semibold mb-2 text-slate-700'>
              Business Email *
            </label>
            <input
              name='email'
              type='email'
              required
              className='w-full border rounded-lg p-3 outline-none focus:border-green-600'
              placeholder='example@company.com'
            />
          </div>

          <div className='grid sm:grid-cols-2 gap-5'>
            <div>
              <label className='block text-lg md:text-xl font-semibold mb-2 text-slate-700'>
                Country *
              </label>
              <input
                name='country'
                required
                className='w-full border rounded-lg p-3 outline-none focus:border-green-600'
                placeholder='Your country'
              />
            </div>

            <div>
              <label className='block text-lg md:text-xl font-semibold mb-2 text-slate-700'>
                Product *
              </label>
              <select
                name='product'
                required
                className='w-full border rounded-lg p-3 outline-none focus:border-green-600'
              >
                <option value=''>Select Product</option>
                <option>Agricultural Products</option>
                <option>Textile Products</option>
                <option>Import Services</option>
                <option>Global Sourcing</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className='block text-lg md:text-xl font-semibold mb-2 text-slate-700'>
              Required Quantity
            </label>
            <input
              name='quantity'
              className='w-full border rounded-lg p-3 outline-none focus:border-green-600'
              placeholder='e.g. 5,000 KG'
            />
          </div>

          <div>
            <label className='block text-lg md:text-xl font-semibold mb-2 text-slate-700'>
              Your Requirements *
            </label>
            <textarea
              name='message'
              required
              rows='4'
              className='w-full border rounded-lg p-3 outline-none focus:border-green-600'
              placeholder='Tell us about your requirements...'
            />
          </div>

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-green-700 hover:bg-green-800 text-xl md:text-2xl disabled:opacity-60 text-white font-bold py-4 rounded-lg flex justify-center items-center gap-2 transition cursor-pointer'
          >
            {loading ? 'Sending...' : 'Send Inquiry'} <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  )
}
