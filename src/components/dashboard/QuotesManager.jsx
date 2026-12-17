'use client'

import React, { useEffect, useState } from 'react'
import {
  Mail,
  Globe,
  Package,
  RefreshCw,
  CheckCircle2,
  Clock,
  Phone,
  Ship,
  DollarSign,
  Box,
  Eye,
  X,
  Trash2,
} from 'lucide-react'
import toast from 'react-hot-toast'

const STATUS_OPTIONS = [
  {
    value: 'pending',
    label: 'Pending',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  {
    value: 'quoted',
    label: 'Quoted',
    badge: 'bg-blue-100 text-blue-800 border-blue-200',
  },
  {
    value: 'closed',
    label: 'Closed',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
]

export default function QuotesManager() {
  const [quotes, setQuotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [updatingId, setUpdatingId] = useState(null)
  const [selectedQuote, setSelectedQuote] = useState(null)

  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'

  const fetchQuotes = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${baseUrl}/api/quotes`, { cache: 'no-store' })
      if (!res.ok) throw new Error('Failed to load quotes')
      const data = await res.json()
      setQuotes(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error loading quotes:', error)
      toast.error('কোটেশন তালিকা লোড করা যায়নি')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuotes()
  }, [])

  const handleStatusChange = async (quoteId, newStatus) => {
    setUpdatingId(quoteId)
    try {
      const res = await fetch(`${baseUrl}/api/quotes/${quoteId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, isRead: true }),
      })

      if (!res.ok) throw new Error('Failed to update status')

      setQuotes((prev) =>
        prev.map((q) =>
          q._id === quoteId ? { ...q, status: newStatus, isRead: true } : q,
        ),
      )
      if (selectedQuote?._id === quoteId) {
        setSelectedQuote((prev) => ({
          ...prev,
          status: newStatus,
          isRead: true,
        }))
      }
      toast.success(`স্ট্যাটাস "${newStatus}" হিসেবে আপডেট হয়েছে`)
    } catch (error) {
      console.error('Status update failed:', error)
      toast.error('স্ট্যাটাস আপডেট ব্যর্থ হয়েছে')
    } finally {
      setUpdatingId(null)
    }
  }

  const handleOpenDetails = async (quote) => {
    setSelectedQuote(quote)
    if (quote.isRead === false) {
      try {
        await fetch(`${baseUrl}/api/quotes/${quote._id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ isRead: true }),
        })
        setQuotes((prev) =>
          prev.map((q) => (q._id === quote._id ? { ...q, isRead: true } : q)),
        )
      } catch (err) {
        console.error('Failed to mark read:', err)
      }
    }
  }

  const getBadgeStyle = (status) => {
    const found = STATUS_OPTIONS.find((s) => s.value === (status || 'pending'))
    return found ? found.badge : STATUS_OPTIONS[0].badge
  }

  const filteredQuotes = quotes.filter((q) => {
    const matchesStatus =
      filterStatus === 'all' || (q.status || 'pending') === filterStatus
    const text = [
      q.fullName,
      q.name,
      q.companyName,
      q.company,
      q.email,
      q.country,
      q.category,
      q.productName,
      q.product,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    const matchesSearch = text.includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const unreadCount = quotes.filter((q) => q.isRead === false).length

  return (
    <section className='rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6'>
      {/* Header & Controls */}
      <div className='flex flex-col justify-between gap-4 border-b border-gray-100 pb-4 lg:flex-row lg:items-center'>
        <div>
          <div className='flex items-center gap-2.5'>
            <h2 className='text-lg font-bold text-gray-900'>
              Buyer Quotations / RFQ ({quotes.length})
            </h2>
            {unreadCount > 0 && (
              <span className='rounded-full bg-green-700 px-2.5 py-0.5 text-xs font-semibold text-white'>
                {unreadCount} New
              </span>
            )}
          </div>
          <p className='mt-0.5 text-sm text-gray-500'>
            ওয়েবসাইট ও Request Quote পেজ থেকে আসা সব বায়ার ইনকোয়ারি এক জায়গায়
          </p>
        </div>

        <div className='flex flex-wrap items-center gap-2'>
          <input
            type='text'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder='Search buyer, country, product...'
            className='rounded-lg border border-gray-300 px-3 py-1.5 text-xs outline-none focus:border-green-600'
          />

          {['all', 'pending', 'quoted', 'closed'].map((status) => (
            <button
              key={status}
              type='button'
              onClick={() => setFilterStatus(status)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition cursor-pointer ${
                filterStatus === status
                  ? 'bg-green-700 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status}
            </button>
          ))}

          <button
            type='button'
            onClick={fetchQuotes}
            title='Refresh'
            className='rounded-lg border border-gray-200 p-1.5 text-gray-600 hover:bg-gray-50 cursor-pointer'
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className='py-10 text-center text-sm text-gray-500'>
          কোটেশন লোড হচ্ছে...
        </div>
      ) : filteredQuotes.length === 0 ? (
        <div className='py-10 text-center text-sm text-gray-500'>
          কোনো বায়ার কোটেশন পাওয়া যায়নি।
        </div>
      ) : (
        <div className='mt-4 overflow-x-auto'>
          <table className='w-full min-w-[900px] border-collapse text-left text-sm'>
            <thead>
              <tr className='border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase text-gray-600'>
                <th className='px-4 py-3'>Buyer & Destination</th>
                <th className='px-4 py-3'>Product & Category</th>
                <th className='px-4 py-3'>Order & Trade Terms</th>
                <th className='px-4 py-3'>Requirements</th>
                <th className='px-4 py-3'>Date</th>
                <th className='px-4 py-3'>Status</th>
                <th className='px-4 py-3 text-right'>Action</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-100'>
              {filteredQuotes.map((quote) => {
                const currentStatus = quote.status || 'pending'
                const buyerName = quote.fullName || quote.name || 'Buyer'
                const company = quote.companyName || quote.company
                const productTitle =
                  quote.productName || quote.product || 'Product Inquiry'
                const qtyText = quote.quantity
                  ? `${quote.quantity} ${quote.unit || ''}`.trim()
                  : 'Not specified'
                const notesText = quote.notes || quote.message || 'No notes'

                return (
                  <tr
                    key={quote._id}
                    className={`align-top hover:bg-gray-50/80 ${
                      quote.isRead === false ? 'bg-green-50/40' : ''
                    }`}
                  >
                    {/* Buyer & Port */}
                    <td className='px-4 py-3.5'>
                      <div className='flex items-center gap-1.5'>
                        <p className='font-semibold text-gray-900'>
                          {buyerName}
                        </p>
                        {quote.isRead === false && (
                          <span
                            className='h-2 w-2 rounded-full bg-green-600'
                            title='Unread'
                          />
                        )}
                      </div>
                      {company && (
                        <p className='text-xs font-medium text-gray-600'>
                          {company}
                        </p>
                      )}
                      <div className='mt-1 flex items-center gap-1.5 text-xs text-gray-600'>
                        <Globe size={13} className='text-green-700 shrink-0' />
                        <span>
                          {quote.country || 'N/A'}
                          {quote.destinationPort
                            ? ` • Port: ${quote.destinationPort}`
                            : ''}
                        </span>
                      </div>
                      {quote.phone && (
                        <div className='mt-0.5 flex items-center gap-1.5 text-xs text-gray-500'>
                          <Phone size={12} className='text-gray-400 shrink-0' />
                          <span>{quote.phone}</span>
                        </div>
                      )}
                      <a
                        href={`mailto:${quote.email}?subject=Quotation for ${encodeURIComponent(
                          productTitle,
                        )}`}
                        className='mt-1 inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline'
                      >
                        <Mail size={13} />
                        {quote.email}
                      </a>
                    </td>

                    {/* Category & Product */}
                    <td className='px-4 py-3.5'>
                      {quote.category && (
                        <span className='inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700'>
                          {quote.category}
                        </span>
                      )}
                      <div className='mt-1 flex items-center gap-1.5 font-semibold text-gray-900'>
                        <Package
                          size={14}
                          className='text-green-700 shrink-0'
                        />
                        <span>{productTitle}</span>
                      </div>
                    </td>

                    {/* Quantity, Incoterms, Target Price */}
                    <td className='px-4 py-3.5 text-xs space-y-1'>
                      <p className='text-gray-700'>
                        Qty: <span className='font-semibold'>{qtyText}</span>
                      </p>
                      {quote.incoterms && (
                        <p className='flex items-center gap-1 text-gray-600'>
                          <Ship size={12} className='text-blue-600' />
                          Incoterms:{' '}
                          <span className='font-semibold'>
                            {quote.incoterms}
                          </span>
                        </p>
                      )}
                      {quote.targetPricePerUnit && (
                        <p className='flex items-center gap-1 text-gray-600'>
                          <DollarSign size={12} className='text-emerald-600' />
                          Target:{' '}
                          <span className='font-semibold'>
                            ${quote.targetPricePerUnit}
                          </span>
                        </p>
                      )}
                      {quote.packagingSpecs && (
                        <p className='flex items-center gap-1 text-gray-500'>
                          <Box size={12} />
                          {quote.packagingSpecs}
                        </p>
                      )}
                    </td>

                    {/* Notes */}
                    <td className='max-w-[220px] px-4 py-3.5'>
                      <p className='line-clamp-3 whitespace-pre-line text-xs leading-relaxed text-gray-700'>
                        {notesText}
                      </p>
                    </td>

                    {/* Date */}
                    <td className='px-4 py-3.5 text-xs text-gray-500 whitespace-nowrap'>
                      {quote.createdAt
                        ? new Date(quote.createdAt).toLocaleDateString(
                            'en-GB',
                            {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            },
                          )
                        : 'Recent'}
                    </td>

                    {/* Status Badge */}
                    <td className='px-4 py-3.5'>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${getBadgeStyle(
                          currentStatus,
                        )}`}
                      >
                        {currentStatus === 'pending' ? (
                          <Clock size={12} />
                        ) : (
                          <CheckCircle2 size={12} />
                        )}
                        {currentStatus}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className='px-4 py-3.5 text-right'>
                      <div className='inline-flex items-center justify-end gap-2'>
                        <button
                          type='button'
                          onClick={() => handleOpenDetails(quote)}
                          title='View Full RFQ'
                          className='rounded-lg border border-gray-200 p-1.5 text-gray-600 hover:bg-gray-100 cursor-pointer'
                        >
                          <Eye size={15} />
                        </button>

                        <select
                          value={currentStatus}
                          disabled={updatingId === quote._id}
                          onChange={(e) =>
                            handleStatusChange(quote._id, e.target.value)
                          }
                          className='rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-xs font-semibold text-gray-700 outline-none focus:border-green-600 disabled:opacity-50 cursor-pointer'
                        >
                          <option value='pending'>Pending</option>
                          <option value='quoted'>Quoted</option>
                          <option value='closed'>Closed</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Full RFQ Details Modal */}
      {selectedQuote && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4'>
          <div className='max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl'>
            <div className='flex items-start justify-between border-b pb-4'>
              <div>
                <span className='text-xs font-bold uppercase tracking-wider text-green-700'>
                  {selectedQuote.category || 'RFQ Details'}
                </span>
                <h3 className='mt-1 text-xl font-bold text-gray-900'>
                  {selectedQuote.productName || selectedQuote.product}
                </h3>
              </div>
              <button
                type='button'
                onClick={() => setSelectedQuote(null)}
                className='rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 cursor-pointer'
              >
                <X size={20} />
              </button>
            </div>

            <div className='mt-5 grid gap-4 text-sm sm:grid-cols-2'>
              <div className='rounded-xl bg-gray-50 p-3.5'>
                <p className='text-xs font-semibold uppercase text-gray-400'>
                  Buyer Information
                </p>
                <p className='mt-1 font-bold text-gray-900'>
                  {selectedQuote.fullName || selectedQuote.name}
                </p>
                <p className='text-gray-600'>
                  {selectedQuote.companyName || selectedQuote.company || 'N/A'}
                </p>
                <p className='mt-1 text-blue-600'>{selectedQuote.email}</p>
                {selectedQuote.phone && (
                  <p className='text-gray-600'>
                    Phone/WA: {selectedQuote.phone}
                  </p>
                )}
              </div>

              <div className='rounded-xl bg-gray-50 p-3.5'>
                <p className='text-xs font-semibold uppercase text-gray-400'>
                  Shipping & Order Specs
                </p>
                <p className='mt-1 text-gray-800'>
                  <strong>Country:</strong> {selectedQuote.country || 'N/A'}
                </p>
                <p className='text-gray-800'>
                  <strong>Destination Port:</strong>{' '}
                  {selectedQuote.destinationPort || 'Not specified'}
                </p>
                <p className='text-gray-800'>
                  <strong>Quantity:</strong> {selectedQuote.quantity}{' '}
                  {selectedQuote.unit}
                </p>
                <p className='text-gray-800'>
                  <strong>Incoterms:</strong> {selectedQuote.incoterms || 'N/A'}
                </p>
                <p className='text-gray-800'>
                  <strong>Target Price:</strong>{' '}
                  {selectedQuote.targetPricePerUnit
                    ? `$${selectedQuote.targetPricePerUnit}`
                    : 'Not specified'}
                </p>
              </div>
            </div>

            {selectedQuote.packagingSpecs && (
              <div className='mt-4 rounded-xl border border-gray-200 p-3.5 text-sm'>
                <p className='text-xs font-semibold uppercase text-gray-500'>
                  Packaging Specifications
                </p>
                <p className='mt-1 text-gray-800'>
                  {selectedQuote.packagingSpecs}
                </p>
              </div>
            )}

            <div className='mt-4 rounded-xl border border-gray-200 p-3.5 text-sm'>
              <p className='text-xs font-semibold uppercase text-gray-500'>
                Additional Notes / Requirements
              </p>
              <p className='mt-1 whitespace-pre-line text-gray-800'>
                {selectedQuote.notes || selectedQuote.message || 'None'}
              </p>
            </div>

            <div className='mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4'>
              <a
                href={`mailto:${selectedQuote.email}?subject=Quotation: ${encodeURIComponent(
                  selectedQuote.productName || selectedQuote.product || 'RFQ',
                )}`}
                className='inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800'
              >
                <Mail size={16} /> Reply via Email
              </a>

              <button
                type='button'
                onClick={() => setSelectedQuote(null)}
                className='rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer'
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
