'use client'

import React, { useState, useEffect, useRef, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

const INITIAL_QUOTE_FORM = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  country: '',
  destinationPort: '',
  category: 'agriculture',
  productName: '',
  productId: '',
  quantity: '',
  unit: 'MT',
  incoterms: 'FOB Chittagong',
  targetPricePerUnit: '',
  packagingSpecs: '',
  notes: '',
}

const WHATSAPP_NUMBER = '8801913475179'
const PHONE_RAW = '+8801913475179'
const MESSENGER_USERNAME = 'abdus251'

function RequestQuoteContent() {
  const searchParams = useSearchParams()
  const [formData, setFormData] = useState(INITIAL_QUOTE_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [submittedQuote, setSubmittedQuote] = useState(null)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  useEffect(() => {
    const categoryParam = (searchParams.get('category') || '').toLowerCase()
    const productParam = searchParams.get('product') || ''
    const productIdParam = searchParams.get('productId') || ''

    setFormData((prev) => ({
      ...prev,
      category: ['garments', 'jute', 'agriculture', 'dryfruit'].includes(
        categoryParam,
      )
        ? categoryParam
        : prev.category,
      productName: productParam || prev.productName,
      productId: productIdParam || prev.productId || '',
    }))
  }, [searchParams])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const triggerToast = (type, message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast({ type, message })
    toastTimerRef.current = setTimeout(() => {
      setToast(null)
    }, 4500)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const buildWhatsAppSummary = (data) => {
    const lines = [
      'Hello Abdus ImpeX, I would like to request a quote:',
      `• Name: ${data.fullName || 'N/A'} (${data.companyName || 'Importer'})`,
      `• Category: ${data.category}`,
      `• Product: ${data.productName || 'General Inquiry'}`,
      `• Quantity: ${data.quantity || 'TBD'} ${data.unit}`,
      `• Incoterms: ${data.incoterms}`,
      data.destinationPort
        ? `• Destination Port: ${data.destinationPort}`
        : null,
      data.country ? `• Country: ${data.country}` : null,
      data.notes ? `• Notes: ${data.notes}` : null,
    ].filter(Boolean)

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join('\n'),
    )}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    const payload = {
      fullName: formData.fullName?.trim() || '',
      companyName: formData.companyName?.trim() || '',
      email: formData.email?.trim() || '',
      phone: formData.phone?.trim() || '',
      country: formData.country?.trim() || '',
      destinationPort: formData.destinationPort?.trim() || '',
      category: formData.category?.trim() || 'agriculture',
      productName: formData.productName?.trim() || '',
      productId: formData.productId || null,
      quantity: formData.quantity ? Number(formData.quantity) : 0,
      unit: formData.unit || 'MT',
      incoterms: formData.incoterms || 'FOB Chittagong',
      targetPricePerUnit: formData.targetPricePerUnit
        ? Number(formData.targetPricePerUnit)
        : null,
      packagingSpecs: formData.packagingSpecs?.trim() || '',
      notes: formData.notes?.trim() || '',
    }

    try {
      const baseUrl = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/$/, '')
      const res = await fetch(`${baseUrl}/api/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const result = await res.json().catch(() => ({}))

      if (!res.ok) {
        throw new Error(result.error || 'Failed to submit quote request')
      }

      const savedRecord = result._id ? result : { ...payload, _id: result.id }
      setSubmittedQuote(savedRecord)

      triggerToast(
        'success',
        'Quote request submitted! Our export team will respond shortly.',
      )

      setFormData(INITIAL_QUOTE_FORM)
    } catch (error) {
      console.error('Quote submit error:', error)

      triggerToast(
        'error',
        error.message || 'Could not submit quote request. Please try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className='mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8'>
      {/* Toast Notification */}
      {toast && (
        <div
          role={toast.type === 'error' ? 'alert' : 'status'}
          aria-live={toast.type === 'error' ? 'assertive' : 'polite'}
          className={`fixed right-5 bottom-5 z-50 flex max-w-sm items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg ${
            toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'
          }`}
        >
          <span>
            {toast.type === 'success' ? '✓ ' : '✕ '}
            {toast.message}
          </span>

          <button
            type='button'
            onClick={() => setToast(null)}
            aria-label='Close notification'
            className='rounded px-1.5 py-0.5 text-xs text-white/90 hover:bg-white/15'
          >
            ✕
          </button>
        </div>
      )}

      {/* Header Banner */}
      <section className='rounded-2xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-10'>
        <span className='inline-block rounded-full bg-[#FDF6E5] px-3 py-1 text-xs font-semibold tracking-wide text-[#B18420] uppercase'>
          Request for Quotation (RFQ)
        </span>

        <h1 className='mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl'>
          Request a Custom Export Quote
        </h1>

        <p className='mt-2 max-w-3xl text-sm leading-relaxed text-[#526174] sm:text-base'>
          Share your product specifications, order volume, packaging needs, and
          destination port for competitive pricing on Bangladeshi Garments,
          Jute, Agriculture, and Dry Fruits shipments.
        </p>
      </section>

      <div className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
        {/* Left Column: RFQ Form */}
        <section className='rounded-2xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-8 lg:col-span-8'>
          {submittedQuote && (
            <div className='mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900'>
              <p className='font-bold'>
                Quote Request Received for &ldquo;
                {submittedQuote.productName || submittedQuote.category}&rdquo;
              </p>

              <p className='mt-1 text-emerald-800'>
                Quantity: <strong>{submittedQuote.quantity}</strong>{' '}
                {submittedQuote.unit} &bull; Incoterms:{' '}
                <strong>{submittedQuote.incoterms}</strong>
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-6'>
            {/* Buyer Information */}
            <div>
              <h2 className='border-b border-[#DCE3EC] pb-2 text-base font-bold text-[#0B1F3A]'>
                1. Importer / Buyer Details
              </h2>

              <div className='mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2'>
                <div>
                  <label
                    htmlFor='fullName'
                    className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                  >
                    Full Name *
                  </label>
                  <input
                    id='fullName'
                    name='fullName'
                    type='text'
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder='e.g., Mushfiq Rahman'
                    className='w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                  />
                </div>

                <div>
                  <label
                    htmlFor='companyName'
                    className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                  >
                    Company / Organization *
                  </label>
                  <input
                    id='companyName'
                    name='companyName'
                    type='text'
                    required
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder='e.g., Crescent Global Imports'
                    className='w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                  />
                </div>

                <div>
                  <label
                    htmlFor='email'
                    className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                  >
                    Business Email *
                  </label>
                  <input
                    id='email'
                    name='email'
                    type='email'
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder='buyer@company.com'
                    className='w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                  />
                </div>

                <div>
                  <label
                    htmlFor='phone'
                    className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id='phone'
                    name='phone'
                    type='text'
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder='+971 50 XXX XXXX'
                    className='w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                  />
                </div>

                <div>
                  <label
                    htmlFor='country'
                    className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                  >
                    Destination Country *
                  </label>
                  <input
                    id='country'
                    name='country'
                    type='text'
                    required
                    value={formData.country}
                    onChange={handleChange}
                    placeholder='e.g., UAE, Germany, Malaysia'
                    className='w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                  />
                </div>

                <div>
                  <label
                    htmlFor='destinationPort'
                    className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                  >
                    Destination Port / City
                  </label>
                  <input
                    id='destinationPort'
                    name='destinationPort'
                    type='text'
                    value={formData.destinationPort}
                    onChange={handleChange}
                    placeholder='e.g., Jebel Ali, Hamburg, Port Klang'
                    className='w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                  />
                </div>
              </div>
            </div>

            {/* Product & Order Specifications */}
            <div>
              <h2 className='border-b border-[#DCE3EC] pb-2 text-base font-bold text-[#0B1F3A]'>
                2. Commodity &amp; Order Requirements
              </h2>

              <div className='mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2'>
                <div>
                  <label
                    htmlFor='category'
                    className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                  >
                    Product Category
                  </label>
                  <select
                    id='category'
                    name='category'
                    value={formData.category}
                    onChange={handleChange}
                    className='w-full rounded-lg border border-[#DCE3EC] bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                  >
                    <option value='garments'>Garments Item</option>
                    <option value='jute'>Jute Item</option>
                    <option value='agriculture'>Agriculture Item</option>
                    <option value='dryfruit'>Dry Fruits Item</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor='productName'
                    className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                  >
                    Product Name / Item *
                  </label>
                  <input
                    id='productName'
                    name='productName'
                    type='text'
                    required
                    value={formData.productName}
                    onChange={handleChange}
                    placeholder='e.g., Raw Peanuts, Jute Hessian Bags, Knit Polo'
                    className='w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                  />
                </div>
              </div>

              <div className='mt-4 grid grid-cols-1 gap-4 sm:grid-cols-4'>
                <div>
                  <label
                    htmlFor='quantity'
                    className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                  >
                    Order Quantity *
                  </label>
                  <input
                    id='quantity'
                    name='quantity'
                    type='number'
                    min='1'
                    step='any'
                    required
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder='20'
                    className='w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                  />
                </div>

                <div>
                  <label
                    htmlFor='unit'
                    className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                  >
                    Unit
                  </label>
                  <select
                    id='unit'
                    name='unit'
                    value={formData.unit}
                    onChange={handleChange}
                    className='w-full rounded-lg border border-[#DCE3EC] bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                  >
                    <option value='MT'>Metric Ton (MT)</option>
                    <option value='KG'>Kilogram (KG)</option>
                    <option value='Pcs'>Pieces (Pcs)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor='incoterms'
                    className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                  >
                    Preferred Incoterms
                  </label>
                  <select
                    id='incoterms'
                    name='incoterms'
                    value={formData.incoterms}
                    onChange={handleChange}
                    className='w-full rounded-lg border border-[#DCE3EC] bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                  >
                    <option value='FOB Chittagong'>FOB Chittagong</option>
                    <option value='CIF'>CIF</option>
                    <option value='CFR'>CFR</option>
                    <option value='EXW'>EXW</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor='targetPricePerUnit'
                    className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                  >
                    Target Price (USD)
                  </label>
                  <input
                    id='targetPricePerUnit'
                    name='targetPricePerUnit'
                    type='number'
                    step='0.01'
                    value={formData.targetPricePerUnit}
                    onChange={handleChange}
                    placeholder='Optional'
                    className='w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                  />
                </div>
              </div>

              <div className='mt-4'>
                <label
                  htmlFor='packagingSpecs'
                  className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                >
                  Packaging &amp; Quality Requirements
                </label>
                <input
                  id='packagingSpecs'
                  name='packagingSpecs'
                  type='text'
                  value={formData.packagingSpecs}
                  onChange={handleChange}
                  placeholder='e.g., 50kg PP bags, vacuum packs, export carton, moisture < 8%'
                  className='w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                />
              </div>

              <div className='mt-4'>
                <label
                  htmlFor='notes'
                  className='mb-1 block text-sm font-semibold text-[#0B1F3A]'
                >
                  Additional Notes / Delivery Timeline
                </label>
                <textarea
                  id='notes'
                  name='notes'
                  rows={4}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder='Share expected shipment window, lab/inspection certificates needed, or sample requests...'
                  className='w-full rounded-lg border border-[#DCE3EC] px-3.5 py-2.5 text-sm text-[#0B1F3A] outline-none placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20'
                />
              </div>
            </div>

            {/* Submit and WhatsApp */}
            <div className='flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between'>
              <button
                type='submit'
                disabled={submitting}
                className='inline-flex items-center justify-center rounded-xl bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#16375F] disabled:opacity-50'
              >
                {submitting
                  ? 'Submitting Quote Request...'
                  : 'Submit Quote Request'}
              </button>

              <a
                href={buildWhatsAppSummary(formData)}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100'
              >
                <span>💬 Send Details via WhatsApp</span>
              </a>
            </div>
          </form>
        </section>

        {/* Right Column */}
        <aside className='space-y-6 lg:col-span-4'>
          {/* Direct Sourcing Desk */}
          <div className='rounded-2xl border border-[#DCE3EC] bg-white p-6 shadow-sm'>
            <h2 className='text-lg font-bold text-[#0B1F3A]'>
              Direct Sourcing Desk
            </h2>

            <p className='mt-1 text-sm text-[#64748B]'>
              Need urgent pricing or sample coordination? Reach us directly:
            </p>

            <div className='mt-5 flex flex-col gap-2.5'>
              <a
                href={`tel:${PHONE_RAW}`}
                className='flex items-center justify-center rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#16375F]'
              >
                📞 Call {PHONE_RAW}
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700'
              >
                💬 Chat on WhatsApp
              </a>

              <a
                href={`https://m.me/${MESSENGER_USERNAME}`}
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center justify-center rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700'
              >
                ⚡ Message on Messenger
              </a>
            </div>

            <dl className='mt-6 space-y-3 border-t border-[#DCE3EC] pt-4 text-sm'>
              <div>
                <dt className='text-xs font-semibold text-[#64748B] uppercase'>
                  Hubs
                </dt>
                <dd className='font-medium text-[#0B1F3A]'>
                  Kalabag, Bandar-1410, Narayanganj, Bangladesh
                </dd>
              </div>

              <div>
                <dt className='text-xs font-semibold text-[#64748B] uppercase'>
                  Response Time
                </dt>
                <dd className='text-[#526174]'>
                  Within 24 business hours (BST, UTC+6)
                </dd>
              </div>
            </dl>
          </div>

          {/* Product Catalog */}
          <div className='rounded-2xl border border-[#DCE3EC] bg-[#F3F6FA] p-6'>
            <h3 className='text-base font-bold text-[#0B1F3A]'>
              Explore Catalog First
            </h3>

            <p className='mt-1 text-sm text-[#64748B]'>
              Check listed commodities and MOQs across our export categories.
            </p>

            <Link
              href='/products'
              className='mt-4 inline-block rounded-xl border border-[#DCE3EC] bg-white px-4 py-2.5 text-sm font-semibold text-[#B18420] transition hover:border-[#D4A63C] hover:bg-[#FDF6E5]'
            >
              Browse All Products →
            </Link>
          </div>
        </aside>
      </div>
    </main>
  )
}

export default function RequestQuotePage() {
  return (
    <Suspense
      fallback={
        <div className='mx-auto max-w-7xl px-4 py-12 text-sm text-[#64748B]'>
          Loading quote form...
        </div>
      }
    >
      <RequestQuoteContent />
    </Suspense>
  )
}
