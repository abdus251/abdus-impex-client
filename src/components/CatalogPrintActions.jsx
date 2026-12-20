'use client'

import Link from 'next/link'
import { ArrowDownToLine, ArrowLeft } from '@gravity-ui/icons'

export default function CatalogPrintActions({ backHref, backLabel }) {
  const handleDownloadPDF = () => {
    window.print()
  }

  return (
    <div className='mx-auto mb-6 flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 print:hidden'>
      <Link
        href={backHref}
        className='inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] transition hover:text-[#D4A63C]'
      >
        <ArrowLeft className='h-4 w-4' />
        {backLabel}
      </Link>

      <button
        type='button'
        onClick={handleDownloadPDF}
        className='inline-flex items-center gap-2 rounded-lg bg-[#D4A63C] px-5 py-2.5 text-sm font-bold text-[#0B1F3A] shadow-md transition hover:bg-[#0B1F3A] hover:text-white'
      >
        <ArrowDownToLine className='h-5 w-5' />
        Download PDF Catalog
      </button>
    </div>
  )
}
