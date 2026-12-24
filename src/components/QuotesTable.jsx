'use client'

import React, { useState } from 'react'

function normalizeWhatsAppPhone(phone, defaultCountryCode = '880') {
  let digits = String(phone || '').replace(/\D/g, '')
  if (!digits) return ''

  // International 00 prefix -> strip 00 (e.g. 0088019... -> 88019...)
  if (digits.startsWith('00')) {
    digits = digits.slice(2)
  }

  // Local Bangladesh format (e.g. 01913... -> 8801913...)
  if (digits.startsWith('01') && digits.length === 11) {
    return `${defaultCountryCode}${digits.slice(1)}`
  }

  return digits
}

export default function QuotesTable({ initialQuotes = [] }) {
  const [quotes, setQuotes] = useState(
    Array.isArray(initialQuotes) ? initialQuotes : [],
  )
  const [updatingId, setUpdatingId] = useState(null)
  const [statusError, setStatusError] = useState('')

  const unreadCount = quotes.filter((q) => !q.isRead).length

  const updateQuoteStatus = async (id, updates) => {
    const previousQuotes = quotes
    setStatusError('')
    setUpdatingId(id)

    // Optimistic UI update
    setQuotes((prev) =>
      prev.map((q) => (q._id === id ? { ...q, ...updates } : q)),
    )

    try {
      const baseUrl = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/$/, '')
      const res = await fetch(`${baseUrl}/api/quotes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || 'Could not update quote status.')
      }

      const updatedDoc = await res.json().catch(() => null)
      if (updatedDoc && (updatedDoc._id || updatedDoc.id)) {
        setQuotes((prev) =>
          prev.map((q) => (q._id === id ? { ...q, ...updatedDoc } : q)),
        )
      }
    } catch (err) {
      console.error('Failed to update quote status:', err)
      // Rollback on failure
      setQuotes(previousQuotes)
      setStatusError(
        err?.message || 'Status update failed. Reverted to previous state.',
      )
    } finally {
      setUpdatingId(null)
    }
  }

  const formatBuyerWhatsApp = (phone, quote) => {
    const normalized = normalizeWhatsAppPhone(phone)
    const text = `Hello ${quote.fullName}, thank you for your RFQ on Abdus ImpeX for ${quote.productName} (${quote.quantity} ${quote.unit}, ${quote.incoterms}). Here is our quotation:`
    return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`
  }

  return (
    <section className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
      <div className='mb-5 flex flex-wrap items-center justify-between gap-3'>
        <div>
          <h2 className='text-xl font-bold text-gray-900'>
            Buyer Quotation Requests (RFQs)
          </h2>
          <p className='text-sm text-gray-500'>
            Review incoming importer inquiries and reply via WhatsApp or Email.
          </p>
        </div>

        {unreadCount > 0 && (
          <span className='rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white'>
            {unreadCount} New {unreadCount === 1 ? 'Inquiry' : 'Inquiries'}
          </span>
        )}
      </div>

      {statusError && (
        <div
          role='alert'
          className='mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800'
        >
          <span>{statusError}</span>
          <button
            type='button'
            onClick={() => setStatusError('')}
            aria-label='Dismiss status error'
            className='rounded px-2 py-0.5 text-xs font-bold text-red-700 hover:bg-red-100'
          >
            ✕
          </button>
        </div>
      )}

      {quotes.length === 0 ? (
        <div className='rounded-xl border border-dashed border-gray-200 py-10 text-center text-sm text-gray-500'>
          No buyer quotations received yet.
        </div>
      ) : (
        <div className='overflow-x-auto'>
          <table className='w-full border-collapse text-left text-sm'>
            <thead>
              <tr className='border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase'>
                <th className='py-3 pr-4'>Buyer &amp; Country</th>
                <th className='py-3 pr-4'>Product &amp; Qty</th>
                <th className='py-3 pr-4'>Incoterms / Port</th>
                <th className='py-3 pr-4'>Status</th>
                <th className='py-3 text-right'>Quick Reply</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-100'>
              {quotes.map((quote) => {
                const waNumber = normalizeWhatsAppPhone(quote.phone)
                const isRowUpdating = updatingId === quote._id

                return (
                  <tr
                    key={quote._id}
                    className={!quote.isRead ? 'bg-blue-50/40' : 'bg-white'}
                  >
                    <td className='py-3.5 pr-4'>
                      <div className='font-semibold text-gray-900'>
                        {quote.fullName}{' '}
                        {!quote.isRead && (
                          <span className='ml-1.5 inline-block rounded bg-blue-700 px-1.5 py-0.5 text-[10px] font-bold text-white uppercase'>
                            New
                          </span>
                        )}
                      </div>
                      <div className='text-xs text-gray-600'>
                        {quote.companyName} &bull; {quote.country}
                      </div>
                      <div className='text-xs text-gray-500'>{quote.email}</div>
                    </td>

                    <td className='py-3.5 pr-4'>
                      <div className='font-semibold text-gray-900'>
                        {quote.productName}
                      </div>
                      <div className='text-xs text-gray-600'>
                        {quote.quantity} {quote.unit} ({quote.category})
                      </div>
                    </td>

                    <td className='py-3.5 pr-4 text-xs text-gray-700'>
                      <div className='font-medium'>{quote.incoterms}</div>
                      <div>{quote.destinationPort || 'Port TBD'}</div>
                    </td>

                    <td className='py-3.5 pr-4'>
                      <select
                        aria-label={`Quote status for ${quote.fullName}`}
                        disabled={isRowUpdating}
                        value={quote.status || 'pending'}
                        onChange={(e) =>
                          updateQuoteStatus(quote._id, {
                            status: e.target.value,
                            isRead: true,
                          })
                        }
                        className='rounded-lg border border-gray-300 bg-white px-2.5 py-1 text-xs font-semibold capitalize outline-none focus:border-blue-700 disabled:opacity-60'
                      >
                        <option value='pending'>Pending</option>
                        <option value='quoted'>Quoted</option>
                        <option value='closed'>Closed</option>
                      </select>
                    </td>

                    <td className='py-3.5 text-right'>
                      <div className='inline-flex items-center gap-2'>
                        {waNumber && (
                          <a
                            href={formatBuyerWhatsApp(quote.phone, quote)}
                            target='_blank'
                            rel='noopener noreferrer'
                            onClick={() =>
                              updateQuoteStatus(quote._id, {
                                isRead: true,
                                status: 'quoted',
                              })
                            }
                            className='rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700'
                          >
                            WhatsApp
                          </a>
                        )}
                        <a
                          href={`mailto:${quote.email}?subject=${encodeURIComponent(
                            `Quotation from Abdus ImpeX: ${quote.productName}`,
                          )}`}
                          onClick={() =>
                            updateQuoteStatus(quote._id, {
                              isRead: true,
                              status: 'quoted',
                            })
                          }
                          className='rounded-lg bg-blue-800 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-900'
                        >
                          Email
                        </a>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
