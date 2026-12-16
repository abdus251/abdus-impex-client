import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'

import StatsGrid from '@/components/dashboard/StatsGrid'
import { adminStats } from '@/data/dashboardStats'

export const dynamic = 'force-dynamic'

async function getQuotes() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL

    const response = await fetch(`${baseUrl}/api/quotes`, {
      cache: 'no-store',
    })

    if (!response.ok) {
      throw new Error('Failed to fetch quotes')
    }

    const data = await response.json()

    return Array.isArray(data) ? data : []
  } catch (error) {
    console.error('Error loading quotes:', error)
    return []
  }
}

export default async function AdminDashboard() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user) {
    redirect('/auth/signin')
  }

  if (session.user.role !== 'admin') {
    if (session.user.role === 'exporter') {
      redirect('/dashboard/exporter')
    }

    redirect('/')
  }

  const quotes = await getQuotes()

  return (
    <div className='space-y-8 p-6'>
      <StatsGrid title='Admin Overview' stats={adminStats} />

      {/* RFQ Management */}
      <section className='space-y-4'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <div>
            <h2 className='text-2xl font-bold'>Buyer Quote Requests</h2>
            <p className='text-sm text-gray-500'>
              Manage quotation requests from international buyers.
            </p>
          </div>

          <div className='rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700'>
            Total RFQs: {quotes.length}
          </div>
        </div>

        <div className='overflow-x-auto rounded-xl border border-gray-200 bg-white'>
          <table className='w-full min-w-[1000px] text-left text-sm'>
            <thead className='bg-gray-50 text-gray-600'>
              <tr>
                <th className='p-4'>Buyer</th>
                <th className='p-4'>Product</th>
                <th className='p-4'>Quantity</th>
                <th className='p-4'>Destination</th>
                <th className='p-4'>Incoterms</th>
                <th className='p-4'>Date</th>
                <th className='p-4'>Status</th>
                <th className='p-4'>Read</th>
              </tr>
            </thead>

            <tbody className='divide-y divide-gray-100'>
              {quotes.length > 0 ? (
                quotes.map((quote) => (
                  <tr key={quote._id} className='hover:bg-gray-50'>
                    <td className='p-4'>
                      <p className='font-semibold text-gray-900'>
                        {quote.fullName}
                      </p>
                      <p className='text-gray-500'>{quote.companyName}</p>
                      <p className='text-xs text-gray-400'>{quote.email}</p>
                    </td>

                    <td className='p-4'>
                      <p className='font-medium text-gray-900'>
                        {quote.productName || 'Not specified'}
                      </p>
                      <p className='text-xs text-gray-500'>{quote.category}</p>
                      <p className='mt-1 break-all text-xs text-gray-400'>
                        ID: {quote.productId || 'N/A'}
                      </p>
                    </td>

                    <td className='p-4 whitespace-nowrap'>
                      {quote.quantity} {quote.unit}
                    </td>

                    <td className='p-4'>
                      <p>{quote.country}</p>
                      <p className='text-xs text-gray-500'>
                        {quote.destinationPort || 'Port not specified'}
                      </p>
                    </td>

                    <td className='p-4 whitespace-nowrap'>{quote.incoterms}</td>

                    <td className='p-4 whitespace-nowrap'>
                      {quote.createdAt
                        ? new Date(quote.createdAt).toLocaleDateString('en-GB')
                        : 'N/A'}
                    </td>

                    <td className='p-4'>
                      <span className='rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700'>
                        {quote.status || 'pending'}
                      </span>
                    </td>

                    <td className='p-4'>
                      {quote.isRead ? (
                        <span className='text-green-600'>Read</span>
                      ) : (
                        <span className='text-red-600'>Unread</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className='p-10 text-center text-gray-500'>
                    No quotation requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
