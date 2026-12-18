'use client'

import { useEffect } from 'react'

export default function ExporterDashboardError({ error, reset }) {
  useEffect(() => {
    console.error('Exporter dashboard error:', error)
  }, [error])

  return (
    <div className='flex min-h-[60vh] items-center justify-center bg-[#F3F6FA] p-6'>
      <div className='w-full max-w-md rounded-2xl border border-[#DCE3EC] bg-white p-8 text-center shadow-sm'>
        <h2 className='text-xl font-bold text-[#0B1F3A]'>
          Dashboard couldn’t load
        </h2>
        <p className='mt-2 text-sm text-[#64748B]'>
          A temporary server error occurred while loading your exporter
          dashboard. Please try again.
        </p>

        {error?.digest && (
          <p className='mt-3 text-xs font-mono text-[#64748B]'>
            Error ID: {error.digest}
          </p>
        )}

        <button
          type='button'
          onClick={() => reset()}
          className='mt-6 inline-flex items-center justify-center rounded-xl bg-[#D4A63C] px-5 py-2.5 text-sm font-bold text-[#0B1F3A] transition hover:bg-[#E5BC62]'
        >
          Try Again
        </button>
      </div>
    </div>
  )
}
