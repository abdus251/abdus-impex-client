'use client'

import React, { useState } from 'react'
import Link from 'next/link'

const INITIAL_FORM = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  inquiryType: 'Bulk Quote / Pricing',
  productOrCategory: '',
  message: '',
}

export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setErrorMessage('')

    try {
      await new Promise((resolve) => setTimeout(resolve, 400))
      setSubmitted(true)
      setFormData(INITIAL_FORM)
    } catch (err) {
      setErrorMessage(
        err.message || 'Could not send your message. Please try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className='mx-auto w-full min-w-0 max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8'>
      {/* Header */}
      <section className='w-full min-w-0 rounded-2xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-10'>
        <span className='inline-block rounded-full border border-[#D4A63C]/30 bg-[#F3F6FA] px-3 py-1 text-xs font-semibold tracking-wide text-[#0B1F3A] uppercase'>
          Contact & Sourcing Desk
        </span>

        <h1 className='mt-4 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl'>
          Get in Touch for Export Inquiries
        </h1>

        <p className='mt-3 max-w-2xl text-base leading-relaxed text-[#526174]'>
          Have questions about MOQs, unit pricing, product specs, or shipping
          from Bangladesh? Send a message below or reach out using our direct
          contact channels.
        </p>
      </section>

      {/* Main Two-Column Grid */}
      <div className='grid w-full min-w-0 grid-cols-1 gap-8 lg:grid-cols-12'>
        {/* Left: Direct Contact Info */}
        <aside className='w-full min-w-0 space-y-6 lg:col-span-5'>
          <div className='w-full min-w-0 rounded-2xl border border-[#DCE3EC] bg-white p-6 shadow-sm'>
            <h2 className='text-xl font-bold text-[#0B1F3A]'>
              Direct Trade Contact
            </h2>

            <p className='mt-1 text-sm text-[#526174]'>
              We respond to importer and partner inquiries promptly during
              business hours.
            </p>

            <dl className='mt-6 space-y-5 text-sm'>
              <div className='min-w-0'>
                <dt className='text-xs font-semibold tracking-wider text-[#64748B] uppercase'>
                  Office & Sourcing Hub
                </dt>
                <dd className='mt-1 break-words font-medium text-[#0B1F3A]'>
                  Narayanganj / Dhaka, Bangladesh
                </dd>
              </div>

              <div className='min-w-0'>
                <dt className='text-xs font-semibold tracking-wider text-[#64748B] uppercase'>
                  Email
                </dt>
                <dd className='mt-1 break-all'>
                  <a
                    href='mailto:export@abdusimpex.com'
                    className='font-medium text-[#0B1F3A] hover:text-[#B18420] hover:underline'
                  >
                    export@abdusimpex.com
                  </a>
                </dd>
              </div>

              <div className='min-w-0'>
                <dt className='text-xs font-semibold tracking-wider text-[#64748B] uppercase'>
                  Phone / WhatsApp / Messenger
                </dt>

                <dd className='mt-2 flex flex-col gap-2.5 text-sm font-medium'>
                  <a
                    href='tel:+8801913475179'
                    className='text-[#0B1F3A] hover:text-[#B18420] hover:underline'
                  >
                    📞 Call: +8801913475179
                  </a>

                  <a
                    href={`https://wa.me/8801913475179?text=${encodeURIComponent(
                      'Hello Abdus ImpeX, I would like to inquire about your export products.',
                    )}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-green-700 hover:text-green-900 hover:underline'
                  >
                    💬 WhatsApp: +8801913475179
                  </a>

                  <a
                    href='https://m.me/abdus251'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-[#0B1F3A] hover:text-[#B18420] hover:underline'
                  >
                    ⚡ Messenger: @abdus251
                  </a>
                </dd>
              </div>

              <div className='min-w-0'>
                <dt className='text-xs font-semibold tracking-wider text-[#64748B] uppercase'>
                  Business Hours (BST, UTC+6)
                </dt>
                <dd className='mt-1 text-[#526174]'>
                  Saturday – Thursday: 9:00 AM – 6:00 PM
                </dd>
              </div>
            </dl>
          </div>

          {/* Browse Products */}
          <div className='w-full min-w-0 rounded-2xl border border-[#D4A63C]/30 bg-[#F3F6FA] p-6'>
            <h3 className='text-base font-bold text-[#0B1F3A]'>
              Looking for a specific item?
            </h3>

            <p className='mt-1.5 text-sm text-[#526174]'>
              Browse the catalog first to check product specifications, unit
              details, and minimum order quantities.
            </p>

            <Link
              href='/products'
              className='mt-4 inline-block rounded-xl bg-[#D4A63C] px-4 py-2.5 text-sm font-bold text-[#0B1F3A] transition hover:bg-[#E5BC62]'
            >
              Browse Products →
            </Link>
          </div>
        </aside>

        {/* Right: Inquiry Form */}
        <section className='w-full min-w-0 rounded-2xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7'>
          <h2 className='text-xl font-bold text-[#0B1F3A]'>Send an Inquiry</h2>

          {submitted && (
            <div className='mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800'>
              Thank you! Your inquiry has been received. Our team will review
              your requirements and get back to you shortly.
            </div>
          )}

          {errorMessage && (
            <div className='mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700'>
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className='mt-6 space-y-5'>
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
              <div className='min-w-0'>
                <label
                  htmlFor='fullName'
                  className='block text-sm font-medium text-[#263548]'
                >
                  Your Name *
                </label>
                <input
                  id='fullName'
                  name='fullName'
                  type='text'
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder='John Doe'
                  className='mt-1.5 block w-full min-w-0 rounded-xl border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20 focus:outline-none'
                />
              </div>

              <div className='min-w-0'>
                <label
                  htmlFor='companyName'
                  className='block text-sm font-medium text-[#263548]'
                >
                  Company / Importer Name
                </label>
                <input
                  id='companyName'
                  name='companyName'
                  type='text'
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder='Global Trade Ltd.'
                  className='mt-1.5 block w-full min-w-0 rounded-xl border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20 focus:outline-none'
                />
              </div>
            </div>

            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
              <div className='min-w-0'>
                <label
                  htmlFor='email'
                  className='block text-sm font-medium text-[#263548]'
                >
                  Email Address *
                </label>
                <input
                  id='email'
                  name='email'
                  type='email'
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder='buyer@company.com'
                  className='mt-1.5 block w-full min-w-0 rounded-xl border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20 focus:outline-none'
                />
              </div>

              <div className='min-w-0'>
                <label
                  htmlFor='phone'
                  className='block text-sm font-medium text-[#263548]'
                >
                  Phone / WhatsApp
                </label>
                <input
                  id='phone'
                  name='phone'
                  type='text'
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder='+1 555-0199'
                  className='mt-1.5 block w-full min-w-0 rounded-xl border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20 focus:outline-none'
                />
              </div>
            </div>

            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
              <div className='min-w-0'>
                <label
                  htmlFor='inquiryType'
                  className='block text-sm font-medium text-[#263548]'
                >
                  Inquiry Type
                </label>
                <select
                  id='inquiryType'
                  name='inquiryType'
                  value={formData.inquiryType}
                  onChange={handleChange}
                  className='mt-1.5 block w-full min-w-0 rounded-xl border border-[#DCE3EC] bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20 focus:outline-none'
                >
                  <option value='Bulk Quote / Pricing'>
                    Bulk Quote / Pricing
                  </option>
                  <option value='Product Samples & Specs'>
                    Product Samples & Specs
                  </option>
                  <option value='Shipping & Lead Time'>
                    Shipping & Lead Time
                  </option>
                  <option value='General Partnership'>
                    General Partnership
                  </option>
                </select>
              </div>

              <div className='min-w-0'>
                <label
                  htmlFor='productOrCategory'
                  className='block text-sm font-medium text-[#263548]'
                >
                  Product or Category of Interest
                </label>
                <input
                  id='productOrCategory'
                  name='productOrCategory'
                  type='text'
                  value={formData.productOrCategory}
                  onChange={handleChange}
                  placeholder='e.g. Peanuts, Textiles, Apparel'
                  className='mt-1.5 block w-full min-w-0 rounded-xl border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20 focus:outline-none'
                />
              </div>
            </div>

            <div className='min-w-0'>
              <label
                htmlFor='message'
                className='block text-sm font-medium text-[#263548]'
              >
                Message / Order Details *
              </label>
              <textarea
                id='message'
                name='message'
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder='Share target quantity, destination port/country, packaging needs, or questions...'
                className='mt-1.5 block w-full min-w-0 rounded-xl border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20 focus:outline-none'
              />
            </div>

            <button
              type='submit'
              disabled={submitting}
              className='w-full rounded-xl bg-[#D4A63C] px-5 py-3 text-sm font-bold text-[#0B1F3A] transition hover:bg-[#E5BC62] disabled:cursor-not-allowed disabled:opacity-60'
            >
              {submitting ? 'Sending Inquiry...' : 'Send Inquiry'}
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}
