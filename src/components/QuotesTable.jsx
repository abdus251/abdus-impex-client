'use client'

import React, { useState } from 'react'

export default function QuotesTable({ initialQuotes = [] }) {
  const [quotes, setQuotes] = useState(
    Array.isArray(initialQuotes) ? initialQuotes : [],
  )

  const unreadCount = quotes.filter((q) => !q.isRead).length

  const updateQuoteStatus = async (id, updates) => {
    try {
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'
      const res = await fetch(`${baseUrl}/api/quotes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })

      if (!res.ok) return

      setQuotes((prev) =>
        prev.map((q) => (q._id === id ? { ...q, ...updates } : q)),
      )
    } catch (err) {
      console.error('Failed to update quote status:', err)
    }
  }

  const formatBuyerWhatsApp = (phone, quote) => {
    const digits = String(phone || '').replace(/\D/g, '')
    const text = `Hello ${quote.fullName}, thank you for your RFQ on Abdus ImpeX for ${quote.productName} (${quote.quantity} ${quote.unit}, ${quote.incoterms}). Here is our quotation:`
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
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
              {quotes.map((quote) => (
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
                      value={quote.status || 'pending'}
                      onChange={(e) =>
                        updateQuoteStatus(quote._id, {
                          status: e.target.value,
                          isRead: true,
                        })
                      }
                      className='rounded-lg border border-gray-300 bg-white px-2.5 py-1 text-xs font-semibold capitalize outline-none focus:border-blue-700'
                    >
                      <option value='pending'>Pending</option>
                      <option value='quoted'>Quoted</option>
                      <option value='closed'>Closed</option>
                    </select>
                  </td>

                  <td className='py-3.5 text-right'>
                    <div className='inline-flex items-center gap-2'>
                      {quote.phone && (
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
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
