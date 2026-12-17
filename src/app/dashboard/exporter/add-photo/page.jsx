// import { headers } from 'next/headers'
// import { redirect } from 'next/navigation'
// import Link from 'next/link'
// import { auth } from '@/lib/auth'
// import GalleryManager from '@/components/GalleryManager'

// export const dynamic = 'force-dynamic'

// export default async function AddPhotoPage() {
//   const session = await auth.api.getSession({
//     headers: await headers(),
//   })

//   // Login required
//   if (!session?.user) {
//     redirect('/auth/signin')
//   }

//   // Only Admin and Exporter can access
//   if (!['admin', 'exporter'].includes(session.user.role)) {
//     redirect('/')
//   }

//   return (
//     <main className='min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8'>
//       <div className='mx-auto max-w-7xl space-y-6'>
//         {/* Page Header */}
//         <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
//           <div>
//             <p className='text-sm font-semibold uppercase tracking-wider text-green-700'>
//               Abdus ImpeX Dashboard
//             </p>

//             <h1 className='mt-2 text-3xl font-bold text-gray-900'>
//               Add Photos
//             </h1>

//             <p className='mt-2 text-sm text-gray-500'>
//               Upload and manage your business gallery photos.
//             </p>
//           </div>

//           <Link
//             href='/dashboard/exporter'
//             className='inline-flex w-fit items-center rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100'
//           >
//             Back to Dashboard
//           </Link>
//         </div>

//         {/* Gallery Management */}
//         <section className='rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6'>
//           <GalleryManager />
//         </section>
//       </div>
//     </main>
//   )
// }
'use client'

import React, { useState, useEffect } from 'react'
import { TrashBin, Pencil } from '@gravity-ui/icons'

export default function GalleryManager() {
  const [items, setItems] = useState([])
  const [editingId, setEditingId] = useState(null)

  const [type, setType] = useState('photo') // 'photo' | 'video'
  const [category, setCategory] = useState('agriculture')
  const [title, setTitle] = useState('')
  const [location, setLocation] = useState('Narayanganj / Dhaka, Bangladesh')
  const [caption, setCaption] = useState('')
  const [mediaUrl, setMediaUrl] = useState('')

  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null) // { message, type: 'success' | 'error' }

  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'

  const showToast = (message, toastType = 'success') => {
    setToast({ message, type: toastType })
    setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current))
    }, 3200)
  }

  const resetForm = () => {
    setEditingId(null)
    setType('photo')
    setCategory('agriculture')
    setTitle('')
    setLocation('Narayanganj / Dhaka, Bangladesh')
    setCaption('')
    setMediaUrl('')
  }

  const loadItems = async () => {
    try {
      const res = await fetch(`${baseUrl}/api/gallery`)
      if (res.ok) {
        const data = await res.json()
        setItems(Array.isArray(data) ? data : [])
      }
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    loadItems()
  }, [])

  // Upload file directly from device to Cloudinary
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET

    if (!cloudName || !uploadPreset) {
      showToast(
        '.env.local এ Cloudinary Cloud Name ও Upload Preset সেট করে সার্ভার রিস্টার্ট দিন।',
        'error',
      )
      return
    }

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('upload_preset', uploadPreset)

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
        { method: 'POST', body: formData },
      )
      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error?.message || 'ফাইল আপলোড ব্যর্থ হয়েছে')
      }

      setMediaUrl(data.secure_url)
      setType(data.resource_type === 'video' ? 'video' : 'photo')
      showToast('ছবি/ভিডিও আপলোড সফল! এখন Publish চাপুন।', 'success')
    } catch (err) {
      showToast(err.message || 'Upload failed', 'error')
    } finally {
      setUploading(false)
    }
  }

  // Create new OR Update existing gallery item
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!mediaUrl.trim()) {
      showToast('আগে একটি ফাইল আপলোড করুন অথবা লিংক দিন।', 'error')
      return
    }

    setSaving(true)
    try {
      const rawUrl = mediaUrl.trim()
      const isYouTube =
        rawUrl.includes('youtube.com') || rawUrl.includes('youtu.be')

      let finalUrl = rawUrl
      if (isYouTube && !finalUrl.includes('/embed/')) {
        const videoId = finalUrl.includes('youtu.be/')
          ? finalUrl.split('youtu.be/')[1]?.split('?')[0]
          : new URL(finalUrl).searchParams.get('v')
        if (videoId) finalUrl = `https://www.youtube.com/embed/${videoId}`
      }

      const finalType = isYouTube ? 'video' : type

      const payload = {
        type: finalType,
        category,
        title: title.trim(),
        location: location.trim(),
        caption: caption.trim(),
        src: finalType === 'photo' ? finalUrl : '',
        videoUrl: finalType === 'video' ? finalUrl : '',
        isYouTube,
        date: new Date().getFullYear().toString(),
      }

      const endpoint = editingId
        ? `${baseUrl}/api/gallery/${editingId}`
        : `${baseUrl}/api/gallery`
      const method = editingId ? 'PUT' : 'POST'

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'সেভ করতে সমস্যা হয়েছে')
      }

      showToast(
        editingId
          ? 'Gallery item আপডেট হয়েছে!'
          : 'ছবি/ভিডিও সফলভাবে Gallery-তে যুক্ত হয়েছে!',
        'success',
      )
      resetForm()
      loadItems()
    } catch (err) {
      showToast(err.message || 'Save failed', 'error')
    } finally {
      setSaving(false)
    }
  }

  // Load selected item into form for editing
  const handleEdit = (item) => {
    setEditingId(item._id)
    setType(item.type || 'photo')
    setCategory(item.category || 'agriculture')
    setTitle(item.title || '')
    setLocation(item.location || '')
    setCaption(item.caption || '')
    setMediaUrl(item.src || item.videoUrl || '')
    showToast(`"${item.title}" এডিট মোডে লোড হয়েছে`, 'success')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Delete gallery item
  const handleDelete = async (id, itemTitle) => {
    if (!window.confirm(`"${itemTitle || 'এই আইটেমটি'}" ডিলিট করতে চান?`)) {
      return
    }

    try {
      const res = await fetch(`${baseUrl}/api/gallery/${id}`, {
        method: 'DELETE',
      })
      if (!res.ok) throw new Error('ডিলিট করা যায়নি')

      setItems((prev) => prev.filter((item) => item._id !== id))
      if (editingId === id) resetForm()
      showToast('আইটেমটি Gallery থেকে ডিলিট করা হয়েছে।', 'success')
    } catch (err) {
      showToast(err.message || 'Delete failed', 'error')
    }
  }

  return (
    <section className='relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
      {/* Floating Toast Notification */}
      {toast && (
        <div
          role='status'
          className={`fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg transition ${
            toast.type === 'error' ? 'bg-red-600' : 'bg-emerald-600'
          }`}
        >
          <span>{toast.type === 'error' ? '✕' : '✓'}</span>
          <span>{toast.message}</span>
        </div>
      )}

      <div className='flex flex-wrap items-center justify-between gap-2'>
        <div>
          <h2 className='text-xl font-bold text-gray-900'>
            {editingId ? 'Edit Gallery Item' : 'Add Photo or Video to Gallery'}
          </h2>
          <p className='mt-1 text-sm text-gray-500'>
            Choose a photo/video from your device or paste a YouTube/Image link.
          </p>
        </div>

        {editingId && (
          <button
            type='button'
            onClick={resetForm}
            className='rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50'
          >
            Cancel Edit
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className='mt-5 space-y-4'>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
          <div>
            <label className='mb-1 block text-sm font-semibold text-gray-700'>
              1. Media Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className='w-full rounded-lg border border-gray-300 px-3 py-2 text-sm'
            >
              <option value='photo'>Photo</option>
              <option value='video'>Video</option>
            </select>
          </div>

          <div>
            <label className='mb-1 block text-sm font-semibold text-gray-700'>
              2. Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className='w-full rounded-lg border border-gray-300 px-3 py-2 text-sm'
            >
              <option value='garments'>Garments Item</option>
              <option value='jute'>Jute Item</option>
              <option value='agriculture'>Agriculture Item</option>
              <option value='dryfruit'>Dry Fruits Item</option>
            </select>
          </div>

          <div>
            <label className='mb-1 block text-sm font-semibold text-gray-700'>
              3. Location
            </label>
            <input
              type='text'
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder='e.g., Panchagarh / Narayanganj'
              className='w-full rounded-lg border border-gray-300 px-3 py-2 text-sm'
            />
          </div>
        </div>

        <div>
          <label className='mb-1 block text-sm font-semibold text-gray-700'>
            4. Title *
          </label>
          <input
            type='text'
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder='e.g., Raw Peanut Sorting in Panchagarh'
            className='w-full rounded-lg border border-gray-300 px-3 py-2 text-sm'
          />
        </div>

        <div className='rounded-xl border border-dashed border-blue-200 bg-blue-50/40 p-4'>
          <label className='block text-sm font-semibold text-gray-800'>
            5. Upload Photo / Video File from Device
          </label>
          <input
            type='file'
            accept='image/*,video/mp4,video/quicktime'
            onChange={handleFileUpload}
            disabled={uploading}
            className='mt-2 block w-full text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-800 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-blue-900'
          />
          {uploading && (
            <p className='mt-2 text-xs font-semibold text-blue-700'>
              Uploading file, please wait...
            </p>
          )}

          <div className='mt-3'>
            <label className='block text-xs font-semibold text-gray-500'>
              Or paste a YouTube / Image URL directly:
            </label>
            <input
              type='url'
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              placeholder='https://www.youtube.com/watch?v=... or uploaded link'
              className='mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm'
            />
          </div>
        </div>

        <div>
          <label className='mb-1 block text-sm font-semibold text-gray-700'>
            6. Short Description
          </label>
          <textarea
            rows={2}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder='Describe what buyers are seeing...'
            className='w-full rounded-lg border border-gray-300 px-3 py-2 text-sm'
          />
        </div>

        <button
          type='submit'
          disabled={saving || uploading}
          className='rounded-xl bg-blue-800 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50'
        >
          {saving
            ? 'Saving...'
            : editingId
              ? 'Update Gallery Item'
              : 'Publish to Gallery'}
        </button>
      </form>

      {/* Published Items List with Edit & Delete */}
      <div className='mt-8 rounded-xl border border-gray-200 bg-gray-50/60 p-4'>
        <h3 className='text-sm font-bold text-gray-800'>
          Published Gallery Items ({items.length})
        </h3>

        {items.length === 0 ? (
          <p className='mt-2 text-sm text-gray-500'>
            No gallery items published yet. Add one above to see Edit and Delete
            buttons.
          </p>
        ) : (
          <div className='mt-3 divide-y divide-gray-200'>
            {items.map((item) => (
              <div
                key={item._id}
                className='flex flex-wrap items-center justify-between gap-3 py-3 text-sm'
              >
                <div className='min-w-0 flex-1'>
                  <span className='mr-2 rounded bg-white px-2 py-0.5 text-xs font-bold uppercase text-gray-700 ring-1 ring-gray-200'>
                    {item.type}
                  </span>
                  <span className='font-semibold text-gray-900'>
                    {item.title || 'Untitled'}
                  </span>
                  <span className='ml-2 text-xs text-gray-500'>
                    ({item.category})
                  </span>
                </div>

                <div className='flex shrink-0 items-center gap-2'>
                  <button
                    type='button'
                    onClick={() => handleEdit(item)}
                    className='rounded-lg bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700'
                  >
                    Edit
                  </button>

                  <button
                    type='button'
                    onClick={() => handleDelete(item._id, item.title)}
                    className='rounded-lg bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700'
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
