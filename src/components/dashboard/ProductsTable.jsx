'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Table } from '@heroui/react'
import { Eye, Pencil, TrashBin, Xmark } from '@gravity-ui/icons'

const CATEGORY_LABELS = {
  garments: 'Garments Item',
  jute: 'Jute Item',
  agriculture: 'Agriculture Item',
  dryfruit: 'Dry Fruits Item',
}

export default function ProductsTable({ initialProducts = [] }) {
  const router = useRouter()
  const [products, setProducts] = useState(
    Array.isArray(initialProducts) ? initialProducts : [],
  )

  // Toast State: { type: 'success' | 'error', message: string } | null
  const [toast, setToast] = useState(null)
  const toastTimeoutRef = useRef(null)

  // View Modal State
  const [viewingProduct, setViewingProduct] = useState(null)

  // Edit Modal State
  const [editingProduct, setEditingProduct] = useState(null)
  const [editForm, setEditForm] = useState({
    title: '',
    category: 'agriculture',
    pricePerUnit: '',
    unit: 'MT',
    minOrderQuantity: '',
    sourcingLocation: '',
    status: 'available',
    image: '',
    description: '',
  })
  const [saving, setSaving] = useState(false)
  const [editError, setEditError] = useState('')

  useEffect(() => {
    if (Array.isArray(initialProducts)) {
      setProducts(initialProducts)
    }
  }, [initialProducts])

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current)
      }
    }
  }, [])

  const showToast = (type, message) => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current)
    }
    setToast({ type, message })
    toastTimeoutRef.current = setTimeout(() => {
      setToast(null)
    }, 4000)
  }

  // 1. VIEW: Open preview modal
  const handleView = (product) => {
    setViewingProduct(product)
  }

  // 2. EDIT: Open modal & populate form
  const handleEdit = (product) => {
    setEditError('')
    setEditingProduct(product)
    setEditForm({
      title: product.title || '',
      category: (product.category || 'agriculture').toLowerCase(),
      pricePerUnit: product.pricePerUnit ?? '',
      unit: product.unit || 'MT',
      minOrderQuantity: product.minOrderQuantity ?? '',
      sourcingLocation: product.sourcingLocation || '',
      status: product.status || 'available',
      image: product.image || '',
      description: product.description || '',
    })
  }

  const handleEditChange = (e) => {
    const { name, value } = e.target
    setEditForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleEditSubmit = async (e) => {
    e.preventDefault()
    if (!editingProduct) return

    setSaving(true)
    setEditError('')

    try {
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'
      const id = editingProduct._id || editingProduct.id

      const payload = {
        ...editForm,
        pricePerUnit: Number(editForm.pricePerUnit),
        minOrderQuantity: Number(editForm.minOrderQuantity) || 1,
      }

      const res = await fetch(`${baseUrl}/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to update product')
      }

      const updatedItem = data._id ? data : { ...editingProduct, ...payload }

      setProducts((prev) =>
        prev.map((item) => ((item._id || item.id) === id ? updatedItem : item)),
      )

      setEditingProduct(null)
      showToast('success', `"${updatedItem.title}" updated successfully.`)
      router.refresh()
    } catch (error) {
      console.error('Update error:', error)
      const message = error.message || 'Failed to update product.'
      setEditError(message)
      showToast('error', message)
    } finally {
      setSaving(false)
    }
  }

  // 3. DELETE: Remove from MongoDB & local state
  const handleDelete = async (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.title}"?`,
    )
    if (!confirmed) return

    try {
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'
      const id = product._id || product.id

      const res = await fetch(`${baseUrl}/api/products/${id}`, {
        method: 'DELETE',
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete product')
      }

      setProducts((prev) => prev.filter((item) => (item._id || item.id) !== id))
      showToast('success', `"${product.title}" deleted successfully.`)
      router.refresh()
    } catch (error) {
      console.error('Delete error:', error)
      showToast('error', error.message || 'Failed to delete product.')
    }
  }

  const viewingCategoryKey = String(
    viewingProduct?.category || '',
  ).toLowerCase()
  const viewingId = viewingProduct?._id || viewingProduct?.id

  return (
    <div className='mt-4'>
      {/* Toast Notification */}
      {toast && (
        <div
          role='status'
          aria-live='polite'
          className={`fixed right-5 bottom-5 z-[60] flex max-w-sm items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-semibold shadow-lg transition ${
            toast.type === 'success'
              ? 'border-emerald-200 bg-emerald-600 text-white'
              : 'border-red-200 bg-red-600 text-white'
          }`}
        >
          <span>
            {toast.type === 'success' ? '✓ ' : '✕ '}
            {toast.message}
          </span>
          <button
            type='button'
            onClick={() => setToast(null)}
            aria-label='Dismiss notification'
            className='rounded-md p-1 text-white/85 transition hover:bg-white/15 hover:text-white'
          >
            <Xmark className='h-4 w-4' />
          </button>
        </div>
      )}

      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label='Exporter products table'>
            <Table.Header>
              <Table.Column isRowHeader>S.N.</Table.Column>
              <Table.Column isRowHeader>Name</Table.Column>
              <Table.Column>Category/Type</Table.Column>
              <Table.Column>Price</Table.Column>
              <Table.Column>Status</Table.Column>
              <Table.Column>Action</Table.Column>
            </Table.Header>

            <Table.Body
              renderEmptyState={() => (
                <div className='py-6 text-center text-sm text-gray-500'>
                  No products found.
                </div>
              )}
            >
              {products.map((product, index) => {
                const rowId = String(product._id || product.id || index)
                const categoryKey = String(product.category || '').toLowerCase()

                return (
                  <Table.Row key={rowId} id={rowId}>
                    <Table.Cell>{index + 1}</Table.Cell>
                    <Table.Cell className='font-medium text-gray-900'>
                      {product.title}
                    </Table.Cell>
                    <Table.Cell>
                      {CATEGORY_LABELS[categoryKey] || product.category}
                    </Table.Cell>
                    <Table.Cell>
                      $ {product.pricePerUnit}{' '}
                      {product.unit ? `/ ${product.unit}` : ''}
                    </Table.Cell>
                    <Table.Cell>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          product.status === 'available'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {product.status || 'available'}
                      </span>
                    </Table.Cell>
                    <Table.Cell>
                      <div className='flex items-center gap-4'>
                        <button
                          type='button'
                          onClick={() => handleView(product)}
                          className='text-blue-600 transition hover:text-blue-800'
                          title='View Details'
                          aria-label={`View ${product.title}`}
                        >
                          <Eye className='h-4 w-4' />
                        </button>
                        <button
                          type='button'
                          onClick={() => handleEdit(product)}
                          className='text-amber-600 transition hover:text-amber-800'
                          title='Edit Product'
                          aria-label={`Edit ${product.title}`}
                        >
                          <Pencil className='h-4 w-4' />
                        </button>
                        <button
                          type='button'
                          onClick={() => handleDelete(product)}
                          className='text-red-500 transition hover:text-red-700'
                          title='Delete Product'
                          aria-label={`Delete ${product.title}`}
                        >
                          <TrashBin className='h-4 w-4' />
                        </button>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                )
              })}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
        <Table.Footer>
          <p className='text-xs text-gray-500'>
            Total Products: {products.length}
          </p>
        </Table.Footer>
      </Table>

      {/* View Product Modal with Top-Right X Button */}
      {viewingProduct && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs'
          role='dialog'
          aria-modal='true'
          aria-labelledby='view-product-title'
          onClick={() => setViewingProduct(null)}
        >
          <div
            className='relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-xl'
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top-Right Close (X) Button */}
            <div className='mb-4 flex items-start justify-between gap-4 border-b border-gray-100 pb-3'>
              <div>
                <span className='inline-block rounded-full bg-blue-50 px-3 py-0.5 text-xs font-semibold text-blue-700'>
                  {CATEGORY_LABELS[viewingCategoryKey] ||
                    viewingProduct.category ||
                    'General'}
                </span>
                <h2
                  id='view-product-title'
                  className='mt-1.5 text-xl font-bold text-gray-900'
                >
                  {viewingProduct.title}
                </h2>
              </div>

              <button
                type='button'
                onClick={() => setViewingProduct(null)}
                aria-label='Close view modal'
                title='Close'
                className='rounded-lg p-1.5 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900'
              >
                <Xmark className='h-5 w-5' />
              </button>
            </div>

            <div className='space-y-4'>
              {viewingProduct.image && (
                <div className='h-52 w-full overflow-hidden rounded-xl bg-gray-100'>
                  <Image
                    src={viewingProduct?.image || '/images/placeholder.png'}
                    alt={viewingProduct?.title || 'Product image'}
                    fill
                    sizes='(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 800px'
                    className='object-cover'
                  />
                </div>
              )}

              <div className='grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-4 text-sm'>
                <div>
                  <span className='block text-xs font-semibold text-gray-500 uppercase'>
                    Price
                  </span>
                  <span className='mt-0.5 block font-bold text-gray-900'>
                    ${viewingProduct.pricePerUnit}{' '}
                    {viewingProduct.unit ? `/ ${viewingProduct.unit}` : ''}
                  </span>
                </div>
                <div>
                  <span className='block text-xs font-semibold text-gray-500 uppercase'>
                    Status
                  </span>
                  <span className='mt-0.5 block font-bold text-gray-900 capitalize'>
                    {viewingProduct.status || 'available'}
                  </span>
                </div>
                <div>
                  <span className='block text-xs font-semibold text-gray-500 uppercase'>
                    Min Order (MOQ)
                  </span>
                  <span className='mt-0.5 block font-semibold text-gray-900'>
                    {viewingProduct.minOrderQuantity
                      ? `${viewingProduct.minOrderQuantity} ${viewingProduct.unit || ''}`
                      : 'Not specified'}
                  </span>
                </div>
                <div>
                  <span className='block text-xs font-semibold text-gray-500 uppercase'>
                    Sourcing Hub
                  </span>
                  <span className='mt-0.5 block font-semibold text-gray-900'>
                    {viewingProduct.sourcingLocation || 'Bangladesh'}
                  </span>
                </div>
              </div>

              <div>
                <h3 className='text-xs font-semibold tracking-wider text-gray-500 uppercase'>
                  Description
                </h3>
                <p className='mt-1 text-sm leading-relaxed text-gray-700'>
                  {viewingProduct.description || 'No description provided.'}
                </p>
              </div>

              <div className='flex items-center justify-end gap-3 border-t border-gray-100 pt-4'>
                <button
                  type='button'
                  onClick={() => setViewingProduct(null)}
                  className='rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50'
                >
                  Close
                </button>
                {viewingId && (
                  <Link
                    href={`/products/${viewingId}`}
                    onClick={() => setViewingProduct(null)}
                    className='rounded-lg bg-blue-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-900'
                  >
                    Open Full Page
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs'
          role='dialog'
          aria-modal='true'
          aria-labelledby='edit-product-title'
        >
          <div className='max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-xl'>
            <div className='mb-4 flex items-center justify-between border-b border-gray-100 pb-3'>
              <h2
                id='edit-product-title'
                className='text-lg font-bold text-gray-900'
              >
                Edit Product
              </h2>
              <button
                type='button'
                onClick={() => setEditingProduct(null)}
                className='rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-800'
                aria-label='Close modal'
              >
                <Xmark className='h-5 w-5' />
              </button>
            </div>

            {editError && (
              <div className='mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700'>
                {editError}
              </div>
            )}

            <form onSubmit={handleEditSubmit} className='space-y-4'>
              <div>
                <label className='mb-1 block text-sm font-semibold text-gray-700'>
                  Product Title *
                </label>
                <input
                  type='text'
                  name='title'
                  required
                  value={editForm.title}
                  onChange={handleEditChange}
                  className='w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
                />
              </div>

              <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                <div>
                  <label className='mb-1 block text-sm font-semibold text-gray-700'>
                    Category
                  </label>
                  <select
                    name='category'
                    value={editForm.category}
                    onChange={handleEditChange}
                    className='w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
                  >
                    <option value='garments'>Garments Item</option>
                    <option value='jute'>Jute Item</option>
                    <option value='agriculture'>Agriculture Item</option>
                    <option value='dryfruit'>Dry Fruits Item</option>
                  </select>
                </div>

                <div>
                  <label className='mb-1 block text-sm font-semibold text-gray-700'>
                    Status
                  </label>
                  <select
                    name='status'
                    value={editForm.status}
                    onChange={handleEditChange}
                    className='w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
                  >
                    <option value='available'>Available</option>
                    <option value='out_of_stock'>Out of Stock</option>
                    <option value='draft'>Draft</option>
                  </select>
                </div>
              </div>

              <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
                <div>
                  <label className='mb-1 block text-sm font-semibold text-gray-700'>
                    Price ($) *
                  </label>
                  <input
                    type='number'
                    step='0.01'
                    name='pricePerUnit'
                    required
                    value={editForm.pricePerUnit}
                    onChange={handleEditChange}
                    className='w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
                  />
                </div>

                <div>
                  <label className='mb-1 block text-sm font-semibold text-gray-700'>
                    Unit
                  </label>
                  <select
                    name='unit'
                    value={editForm.unit}
                    onChange={handleEditChange}
                    className='w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
                  >
                    <option value='MT'>Metric Ton (MT)</option>
                    <option value='KG'>Kilogram (KG)</option>
                    <option value='Pcs'>Pieces</option>
                  </select>
                </div>

                <div>
                  <label className='mb-1 block text-sm font-semibold text-gray-700'>
                    Min Order (MOQ)
                  </label>
                  <input
                    type='number'
                    name='minOrderQuantity'
                    value={editForm.minOrderQuantity}
                    onChange={handleEditChange}
                    className='w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
                  />
                </div>
              </div>

              <div>
                <label className='mb-1 block text-sm font-semibold text-gray-700'>
                  Sourcing Hub
                </label>
                <input
                  type='text'
                  name='sourcingLocation'
                  value={editForm.sourcingLocation}
                  onChange={handleEditChange}
                  className='w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
                />
              </div>

              <div>
                <label className='mb-1 block text-sm font-semibold text-gray-700'>
                  Image URL
                </label>
                <input
                  type='url'
                  name='image'
                  value={editForm.image}
                  onChange={handleEditChange}
                  className='w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
                />
              </div>

              <div>
                <label className='mb-1 block text-sm font-semibold text-gray-700'>
                  Description
                </label>
                <textarea
                  name='description'
                  rows={3}
                  value={editForm.description}
                  onChange={handleEditChange}
                  className='w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
                />
              </div>

              <div className='flex items-center justify-end gap-3 border-t border-gray-100 pt-4'>
                <button
                  type='button'
                  onClick={() => setEditingProduct(null)}
                  className='rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50'
                >
                  Cancel
                </button>
                <button
                  type='submit'
                  disabled={saving}
                  className='rounded-lg bg-blue-800 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50'
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
