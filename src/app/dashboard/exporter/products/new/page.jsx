'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const INITIAL_FORM = {
  title: '',
  category: 'agriculture',
  description: '',
  sourcingLocation: 'Panchagarh',
  pricePerUnit: '',
  unit: 'MT',
  minOrderQuantity: '10',
  image: '',
}

export default function AddProductPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [formData, setFormData] = useState(INITIAL_FORM)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrorMessage('')
    setUploadError('')
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadError('')
    setErrorMessage('')

    if (!file.type.startsWith('image/')) {
      setUploadError('অনুগ্রহ করে একটি বৈধ ছবি (JPG, PNG, WebP) নির্বাচন করুন।')
      e.target.value = ''
      return
    }

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET

    if (!cloudName || !uploadPreset) {
      setUploadError('Cloudinary কনফিগারেশন (.env) পাওয়া যায়নি।')
      e.target.value = ''
      return
    }

    setUploading(true)

    try {
      const payload = new FormData()
      payload.append('file', file)
      payload.append('upload_preset', uploadPreset)

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: 'POST',
          body: payload,
        },
      )

      const data = await res.json()

      if (!res.ok || !data.secure_url) {
        throw new Error(data.error?.message || 'ছবি আপলোড ব্যর্থ হয়েছে।')
      }

      setFormData((prev) => ({ ...prev, image: data.secure_url }))
    } catch (error) {
      setUploadError(error.message || 'ছবি আপলোড করার সময় সমস্যা হয়েছে।')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (uploading) {
      setErrorMessage('ছবি আপলোড শেষ হওয়া পর্যন্ত অপেক্ষা করুন।')
      return
    }

    setLoading(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      const payload = {
        ...formData,
        pricePerUnit: Number(formData.pricePerUnit),
        minOrderQuantity: Number(formData.minOrderQuantity) || 1,
        status: 'available',
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/products`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        },
      )

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to add product')
      }

      setSuccessMessage(
        'Product added successfully! Redirecting to dashboard...',
      )

      setFormData(INITIAL_FORM)

      setTimeout(() => {
        router.push('/dashboard/exporter')
        router.refresh()
      }, 1500)
    } catch (error) {
      setErrorMessage(error.message || 'Failed to add product')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className='mx-auto max-w-2xl p-6 lg:p-10'>
      <div className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8'>
        <div className='mb-6'>
          <h1 className='text-2xl font-bold text-gray-900'>
            Add New Export Product
          </h1>
          <p className='text-sm text-gray-500'>
            List a new commodity for sourcing and global trade.
          </p>
        </div>

        {errorMessage && (
          <div className='mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700'>
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className='mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm font-medium text-green-700'>
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label
              htmlFor='title'
              className='mb-1 block text-sm font-semibold text-gray-700'
            >
              Product Title
            </label>
            <input
              id='title'
              type='text'
              name='title'
              required
              placeholder='e.g., Premium Deshi Lentils (Masoor Dal)'
              value={formData.title}
              onChange={handleChange}
              className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
            />
          </div>

          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            <div>
              <label
                htmlFor='category'
                className='mb-1 block rounded-md bg-amber-100 px-2 py-1 text-sm font-semibold text-gray-700'
              >
                Category
              </label>
              <select
                id='category'
                name='category'
                value={formData.category}
                onChange={handleChange}
                className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
              >
                <option value='garments' className='bg-white text-gray-900'>
                  Garments Item
                </option>
                <option value='jute' className='bg-white text-gray-900'>
                  Jute Item
                </option>
                <option value='agriculture' className='bg-white text-gray-900'>
                  Agriculture Item
                </option>
                <option value='dryfruit' className='bg-white text-gray-900'>
                  Dry Fruits Item
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor='sourcingLocation'
                className='mb-1 block text-sm font-semibold text-gray-700'
              >
                Sourcing Hub
              </label>
              <input
                id='sourcingLocation'
                type='text'
                name='sourcingLocation'
                placeholder='e.g., Panchagarh / Dhaka'
                value={formData.sourcingLocation}
                onChange={handleChange}
                className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
              />
            </div>
          </div>

          <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
            <div>
              <label
                htmlFor='pricePerUnit'
                className='mb-1 block text-sm font-semibold text-gray-700'
              >
                Price per Unit ($)
              </label>
              <input
                id='pricePerUnit'
                type='number'
                step='0.01'
                name='pricePerUnit'
                required
                placeholder='45.00'
                value={formData.pricePerUnit}
                onChange={handleChange}
                className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
              />
            </div>

            <div>
              <label
                htmlFor='unit'
                className='mb-1 block text-sm font-semibold text-gray-700'
              >
                Unit
              </label>
              <select
                id='unit'
                name='unit'
                value={formData.unit}
                onChange={handleChange}
                className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
              >
                <option value='MT' className='bg-white text-gray-900'>
                  Metric Ton (MT)
                </option>
                <option value='KG' className='bg-white text-gray-900'>
                  Kilogram (KG)
                </option>
                <option value='Pcs' className='bg-white text-gray-900'>
                  Pieces
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor='minOrderQuantity'
                className='mb-1 block text-sm font-semibold text-gray-700'
              >
                Min Order (MOQ)
              </label>
              <input
                id='minOrderQuantity'
                type='number'
                name='minOrderQuantity'
                placeholder='10'
                value={formData.minOrderQuantity}
                onChange={handleChange}
                className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
              />
            </div>
          </div>

          <div>
            <label
              htmlFor='image'
              className='mb-1 block text-sm font-semibold text-gray-700'
            >
              Image URL or Upload from Device
            </label>
            <div className='flex flex-col gap-2.5 sm:flex-row sm:items-center'>
              <input
                id='image'
                type='url'
                name='image'
                placeholder='https://res.cloudinary.com/... বা https://images.unsplash.com/...'
                value={formData.image}
                onChange={handleChange}
                className='w-full flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
              />

              <label className='inline-flex cursor-pointer items-center justify-center rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-800 transition hover:bg-gray-100 sm:shrink-0'>
                <span>{uploading ? 'Uploading...' : 'Upload Photo'}</span>
                <input
                  type='file'
                  accept='image/*'
                  onChange={handleFileUpload}
                  disabled={uploading || loading}
                  className='hidden'
                />
              </label>
            </div>

            {uploadError && (
              <p
                role='alert'
                className='mt-1.5 text-xs font-medium text-red-600'
              >
                {uploadError}
              </p>
            )}

            {formData.image && (
              <div className='mt-3 flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-2'>
                <img
                  src={formData.image}
                  alt='Product preview'
                  className='h-14 w-14 rounded-md object-cover'
                />
                <span className='truncate text-xs text-gray-600'>
                  {formData.image}
                </span>
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor='description'
              className='mb-1 block text-sm font-semibold text-gray-700'
            >
              Description
            </label>
            <textarea
              id='description'
              name='description'
              rows='3'
              placeholder='Provide grading, moisture content, packaging details...'
              value={formData.description}
              onChange={handleChange}
              className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
            />
          </div>

          <button
            type='submit'
            disabled={loading || uploading}
            className='w-full rounded-lg bg-blue-800 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50'
          >
            {uploading
              ? 'Uploading Photo...'
              : loading
                ? 'Publishing Product...'
                : 'Publish Product to Catalog'}
          </button>
        </form>
      </div>
    </main>
  )
}
