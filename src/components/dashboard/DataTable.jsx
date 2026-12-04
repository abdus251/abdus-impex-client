'use client'

import { useMemo, useState } from 'react'

export default function DataTable({
  title,
  description,
  columns = [],
  rows = [],
  searchKeys = [],
  searchPlaceholder = 'Search...',
  pageSize = 5,
  emptyMessage = 'No records found.',
  actions,
}) {
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredRows = useMemo(() => {
    const query = search.toLowerCase().trim()

    if (!query) return rows

    return rows.filter((row) =>
      searchKeys.some((key) =>
        String(row[key] ?? '')
          .toLowerCase()
          .includes(query),
      ),
    )
  }, [rows, search, searchKeys])

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize))

  const currentRows = filteredRows.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  return (
    <div className='overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm'>
      {/* Header */}
      <div className='flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h2 className='text-lg font-semibold text-gray-900'>{title}</h2>

          {description && (
            <p className='mt-1 text-sm text-gray-500'>{description}</p>
          )}
        </div>

        {actions && <div className='shrink-0'>{actions}</div>}
      </div>

      {/* Search */}
      <div className='p-4'>
        <input
          type='search'
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setCurrentPage(1)
          }}
          placeholder={searchPlaceholder}
          className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:max-w-sm'
        />
      </div>

      {/* Table */}
      <div className='overflow-x-auto'>
        <table className='w-full min-w-[750px] text-left text-sm'>
          <thead className='bg-gray-50 text-gray-600'>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope='col'
                  className='px-5 py-3 font-semibold'
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className='divide-y divide-gray-100'>
            {currentRows.length > 0 ? (
              currentRows.map((row, index) => (
                <tr
                  key={row.id ?? index}
                  className='transition hover:bg-gray-50'
                >
                  {columns.map((column) => {
                    const value = row[column.key]

                    return (
                      <td key={column.key} className='px-5 py-4 text-gray-700'>
                        {column.render
                          ? column.render(value, row)
                          : (value ?? '-')}
                      </td>
                    )
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length || 1}
                  className='px-5 py-12 text-center text-gray-500'
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className='flex flex-col gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between'>
        <p className='text-sm text-gray-500'>
          Showing{' '}
          {filteredRows.length === 0 ? 0 : (currentPage - 1) * pageSize + 1} to{' '}
          {Math.min(currentPage * pageSize, filteredRows.length)} of{' '}
          {filteredRows.length} records
        </p>

        <div className='flex items-center gap-2'>
          <button
            type='button'
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((page) => page - 1)}
            className='rounded-lg border border-gray-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40'
          >
            Previous
          </button>

          <span className='px-2 text-sm text-gray-600'>
            {currentPage} / {totalPages}
          </span>

          <button
            type='button'
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((page) => page + 1)}
            className='rounded-lg border border-gray-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40'
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
