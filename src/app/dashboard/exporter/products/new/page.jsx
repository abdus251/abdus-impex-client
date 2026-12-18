// 'use client'

// import { useState } from 'react'
// import { useRouter } from 'next/navigation'

// const INITIAL_FORM = {
//   title: '',
//   category: 'agriculture',
//   description: '',
//   sourcingLocation: 'Panchagarh',
//   pricePerUnit: '',
//   unit: 'MT',
//   minOrderQuantity: '10',
//   image: '',
// }

// export default function AddProductPage() {
//   const router = useRouter()
//   const [loading, setLoading] = useState(false)
//   const [uploading, setUploading] = useState(false)
//   const [uploadError, setUploadError] = useState('')
//   const [errorMessage, setErrorMessage] = useState('')
//   const [successMessage, setSuccessMessage] = useState('')
//   const [formData, setFormData] = useState(INITIAL_FORM)

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData((prev) => ({ ...prev, [name]: value }))
//     setErrorMessage('')
//     setUploadError('')
//   }

//   const handleFileUpload = async (e) => {
//     const file = e.target.files?.[0]
//     if (!file) return

//     setUploadError('')
//     setErrorMessage('')

//     if (!file.type.startsWith('image/')) {
//       setUploadError('অনুগ্রহ করে একটি বৈধ ছবি (JPG, PNG, WebP) নির্বাচন করুন।')
//       e.target.value = ''
//       return
//     }

//     const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
//     const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET

//     if (!cloudName || !uploadPreset) {
//       setUploadError('Cloudinary কনফিগারেশন (.env) পাওয়া যায়নি।')
//       e.target.value = ''
//       return
//     }

//     setUploading(true)

//     try {
//       const payload = new FormData()
//       payload.append('file', file)
//       payload.append('upload_preset', uploadPreset)

//       const res = await fetch(
//         `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
//         {
//           method: 'POST',
//           body: payload,
//         },
//       )

//       const data = await res.json()

//       if (!res.ok || !data.secure_url) {
//         throw new Error(data.error?.message || 'ছবি আপলোড ব্যর্থ হয়েছে।')
//       }

//       setFormData((prev) => ({ ...prev, image: data.secure_url }))
//     } catch (error) {
//       setUploadError(error.message || 'ছবি আপলোড করার সময় সমস্যা হয়েছে।')
//     } finally {
//       setUploading(false)
//       e.target.value = ''
//     }
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()

//     if (uploading) {
//       setErrorMessage('ছবি আপলোড শেষ হওয়া পর্যন্ত অপেক্ষা করুন।')
//       return
//     }

//     setLoading(true)
//     setErrorMessage('')
//     setSuccessMessage('')

//     try {
//       const payload = {
//         ...formData,
//         pricePerUnit: Number(formData.pricePerUnit),
//         minOrderQuantity: Number(formData.minOrderQuantity) || 1,
//         status: 'available',
//       }

//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/products`,
//         {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify(payload),
//         },
//       )

//       const data = await res.json()

//       if (!res.ok) {
//         throw new Error(data.error || 'Failed to add product')
//       }

//       setSuccessMessage(
//         'Product added successfully! Redirecting to dashboard...',
//       )

//       setFormData(INITIAL_FORM)

//       setTimeout(() => {
//         router.push('/dashboard/exporter')
//         router.refresh()
//       }, 1500)
//     } catch (error) {
//       setErrorMessage(error.message || 'Failed to add product')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <main className='mx-auto max-w-2xl p-6 lg:p-10'>
//       <div className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8'>
//         <div className='mb-6'>
//           <h1 className='text-2xl font-bold text-gray-900'>
//             Add New Export Product
//           </h1>
//           <p className='text-sm text-gray-500'>
//             List a new commodity for sourcing and global trade.
//           </p>
//         </div>

//         {errorMessage && (
//           <div className='mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700'>
//             {errorMessage}
//           </div>
//         )}

//         {successMessage && (
//           <div className='mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm font-medium text-green-700'>
//             {successMessage}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className='space-y-4'>
//           <div>
//             <label
//               htmlFor='title'
//               className='mb-1 block text-sm font-semibold text-gray-700'
//             >
//               Product Title
//             </label>
//             <input
//               id='title'
//               type='text'
//               name='title'
//               required
//               placeholder='e.g., Premium Deshi Lentils (Masoor Dal)'
//               value={formData.title}
//               onChange={handleChange}
//               className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//             />
//           </div>

//           <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
//             <div>
//               <label
//                 htmlFor='category'
//                 className='mb-1 block rounded-md bg-amber-100 px-2 py-1 text-sm font-semibold text-gray-700'
//               >
//                 Category
//               </label>
//               <select
//                 id='category'
//                 name='category'
//                 value={formData.category}
//                 onChange={handleChange}
//                 className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//               >
//                 <option value='garments' className='bg-white text-gray-900'>
//                   Garments Item
//                 </option>
//                 <option value='jute' className='bg-white text-gray-900'>
//                   Jute Item
//                 </option>
//                 <option value='agriculture' className='bg-white text-gray-900'>
//                   Agriculture Item
//                 </option>
//                 <option value='dryfruit' className='bg-white text-gray-900'>
//                   Dry Fruits Item
//                 </option>
//               </select>
//             </div>

//             <div>
//               <label
//                 htmlFor='sourcingLocation'
//                 className='mb-1 block text-sm font-semibold text-gray-700'
//               >
//                 Sourcing Hub
//               </label>
//               <input
//                 id='sourcingLocation'
//                 type='text'
//                 name='sourcingLocation'
//                 placeholder='e.g., Panchagarh / Dhaka'
//                 value={formData.sourcingLocation}
//                 onChange={handleChange}
//                 className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//               />
//             </div>
//           </div>

//           <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
//             <div>
//               <label
//                 htmlFor='pricePerUnit'
//                 className='mb-1 block text-sm font-semibold text-gray-700'
//               >
//                 Price per Unit ($)
//               </label>
//               <input
//                 id='pricePerUnit'
//                 type='number'
//                 step='0.01'
//                 name='pricePerUnit'
//                 required
//                 placeholder='45.00'
//                 value={formData.pricePerUnit}
//                 onChange={handleChange}
//                 className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor='unit'
//                 className='mb-1 block text-sm font-semibold text-gray-700'
//               >
//                 Unit
//               </label>
//               <select
//                 id='unit'
//                 name='unit'
//                 value={formData.unit}
//                 onChange={handleChange}
//                 className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//               >
//                 <option value='MT' className='bg-white text-gray-900'>
//                   Metric Ton (MT)
//                 </option>
//                 <option value='KG' className='bg-white text-gray-900'>
//                   Kilogram (KG)
//                 </option>
//                 <option value='Pcs' className='bg-white text-gray-900'>
//                   Pieces
//                 </option>
//               </select>
//             </div>

//             <div>
//               <label
//                 htmlFor='minOrderQuantity'
//                 className='mb-1 block text-sm font-semibold text-gray-700'
//               >
//                 Min Order (MOQ)
//               </label>
//               <input
//                 id='minOrderQuantity'
//                 type='number'
//                 name='minOrderQuantity'
//                 placeholder='10'
//                 value={formData.minOrderQuantity}
//                 onChange={handleChange}
//                 className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//               />
//             </div>
//           </div>

//           <div>
//             <label
//               htmlFor='image'
//               className='mb-1 block text-sm font-semibold text-gray-700'
//             >
//               Image URL or Upload from Device
//             </label>
//             <div className='flex flex-col gap-2.5 sm:flex-row sm:items-center'>
//               <input
//                 id='image'
//                 type='url'
//                 name='image'
//                 placeholder='https://res.cloudinary.com/... বা https://images.unsplash.com/...'
//                 value={formData.image}
//                 onChange={handleChange}
//                 className='w-full flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//               />

//               <label className='inline-flex cursor-pointer items-center justify-center rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-800 transition hover:bg-gray-100 sm:shrink-0'>
//                 <span>{uploading ? 'Uploading...' : 'Upload Photo'}</span>
//                 <input
//                   type='file'
//                   accept='image/*'
//                   onChange={handleFileUpload}
//                   disabled={uploading || loading}
//                   className='hidden'
//                 />
//               </label>
//             </div>

//             {uploadError && (
//               <p
//                 role='alert'
//                 className='mt-1.5 text-xs font-medium text-red-600'
//               >
//                 {uploadError}
//               </p>
//             )}

//             {formData.image && (
//               <div className='mt-3 flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-2'>
//                 <img
//                   src={formData.image}
//                   alt='Product preview'
//                   className='h-14 w-14 rounded-md object-cover'
//                 />
//                 <span className='truncate text-xs text-gray-600'>
//                   {formData.image}
//                 </span>
//               </div>
//             )}
//           </div>

//           <div>
//             <label
//               htmlFor='description'
//               className='mb-1 block text-sm font-semibold text-gray-700'
//             >
//               Description
//             </label>
//             <textarea
//               id='description'
//               name='description'
//               rows='3'
//               placeholder='Provide grading, moisture content, packaging details...'
//               value={formData.description}
//               onChange={handleChange}
//               className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//             />
//           </div>

//           <button
//             type='submit'
//             disabled={loading || uploading}
//             className='w-full rounded-lg bg-blue-800 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50'
//           >
//             {uploading
//               ? 'Uploading Photo...'
//               : loading
//                 ? 'Publishing Product...'
//                 : 'Publish Product to Catalog'}
//           </button>
//         </form>
//       </div>
//     </main>
//   )
// }

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const GARMENTS_TREE = {
  men: {
    types: {
      'half-sleeve-t-shirt': {
        label: 'Half Sleeve T-shirt',
        styles: ['blank', 'cut-and-stitch', 'drop-shoulder', 'printed'],
      },
      'full-sleeve-t-shirt': {
        label: 'Full Sleeve T-shirt',
        styles: ['blank', 'cut-and-stitch', 'drop-shoulder', 'printed'],
      },
      'polo-t-shirt': {
        label: 'Polo T-shirt',
        styles: ['classic', 'cut-and-stitch', 'printed'],
      },
      'sports-trouser': { label: 'Sports Trouser', styles: [] },
      shorts: { label: 'Shorts', styles: [] },
      pajama: { label: 'Pajama', styles: [] },
    },
  },
  women: {
    types: {
      't-shirt': { label: 'T-shirt', styles: [] },
      'kurti-tunic-tops': { label: 'Kurti Tunic And Tops', styles: [] },
      'comfy-trouser': { label: 'Comfy Trouser', styles: [] },
      pajamas: { label: 'Pajamas', styles: [] },
    },
  },
  kids: {
    genders: {
      boys: {
        label: 'Boys',
        types: [
          'blank-t-shirt',
          'combo-set',
          'full-sleeve-t-shirt',
          'polo-t-shirt',
          'trouser',
        ],
      },
      girls: {
        label: 'Girls',
        types: ['blank-t-shirt', 'combo-set', 'full-sleeve-t-shirt', 'trouser'],
      },
    },
  },
  teens: {
    genders: {
      boys: {
        label: 'Boys',
        types: [
          'blank-t-shirt',
          'design-t-shirt',
          'full-sleeve-t-shirt',
          'drop-shoulder',
          'sports-trouser',
        ],
      },
      girls: {
        label: 'Girls',
        types: ['full-sleeve-t-shirt', 'kurti-tunic-tops', 'kurti'],
      },
    },
  },
}

const INITIAL_FORM = {
  title: '',
  category: 'agriculture',
  audience: '',
  gender: '',
  type: '',
  style: '',
  description: '',
  sourcingLocation: 'Panchagarh',
  pricePerUnit: '',
  unit: 'MT',
  minOrderQuantity: '10',
  image: '',
}

function formatSlugLabel(slug = '') {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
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

    setFormData((prev) => {
      if (name === 'category') {
        return {
          ...prev,
          category: value,
          audience: value === 'garments' ? 'men' : '',
          gender: '',
          type: '',
          style: '',
          unit: value === 'garments' ? 'Pcs' : prev.unit,
        }
      }

      if (name === 'audience') {
        return {
          ...prev,
          audience: value,
          gender: value === 'kids' || value === 'teens' ? 'boys' : '',
          type: '',
          style: '',
        }
      }

      if (name === 'gender') {
        return {
          ...prev,
          gender: value,
          type: '',
          style: '',
        }
      }

      if (name === 'type') {
        return {
          ...prev,
          type: value,
          style: '',
        }
      }

      return { ...prev, [name]: value }
    })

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
      setUploadError('Cloudinary কনফিগারেশন (.env) পাওয়া যায়নি।')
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
        throw new Error(data.error?.message || 'ছবি আপলোড ব্যর্থ হয়েছে।')
      }

      setFormData((prev) => ({ ...prev, image: data.secure_url }))
    } catch (error) {
      setUploadError(error.message || 'ছবি আপলোড করার সময় সমস্যা হয়েছে।')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (uploading) {
      setErrorMessage('ছবি আপলোড শেষ হওয়া পর্যন্ত অপেক্ষা করুন।')
      return
    }

    const apiUrl = process.env.NEXT_PUBLIC_API_URL
    if (!apiUrl) {
      setErrorMessage('API URL কনফিগার করা নেই (NEXT_PUBLIC_API_URL)।')
      return
    }

    setLoading(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      const isGarments = formData.category === 'garments'
      const payload = {
        title: formData.title.trim(),
        category: formData.category,
        audience: isGarments ? formData.audience : '',
        gender:
          isGarments &&
          (formData.audience === 'kids' || formData.audience === 'teens')
            ? formData.gender
            : '',
        type: isGarments ? formData.type : '',
        style: isGarments ? formData.style : '',
        description: formData.description.trim(),
        sourcingLocation: formData.sourcingLocation.trim() || 'Bangladesh',
        pricePerUnit: Number(formData.pricePerUnit),
        unit: formData.unit,
        minOrderQuantity: Number(formData.minOrderQuantity) || 1,
        image: formData.image.trim(),
        status: 'available',
      }

      const res = await fetch(`${apiUrl}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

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

  const isGarments = formData.category === 'garments'
  const audienceConfig = isGarments ? GARMENTS_TREE[formData.audience] : null
  const hasGender =
    isGarments &&
    (formData.audience === 'kids' || formData.audience === 'teens')

  const availableTypes = hasGender
    ? (audienceConfig?.genders?.[formData.gender]?.types || []).map((slug) => ({
        value: slug,
        label: formatSlugLabel(slug),
      }))
    : Object.entries(audienceConfig?.types || {}).map(([slug, cfg]) => ({
        value: slug,
        label: cfg.label,
      }))

  const availableStyles =
    !hasGender && formData.type
      ? audienceConfig?.types?.[formData.type]?.styles || []
      : []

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
                <option value='garments'>Garments Item</option>
                <option value='jute'>Jute Item</option>
                <option value='agriculture'>Agriculture Item</option>
                <option value='dryfruit'>Dry Fruits Item</option>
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

          {/* Garments Nested Classification */}
          {isGarments && (
            <div className='grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:grid-cols-2'>
              <div>
                <label
                  htmlFor='audience'
                  className='mb-1 block text-sm font-semibold text-gray-700'
                >
                  Audience
                </label>
                <select
                  id='audience'
                  name='audience'
                  value={formData.audience}
                  onChange={handleChange}
                  className='w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-700'
                >
                  <option value='men'>Men</option>
                  <option value='women'>Women</option>
                  <option value='kids'>Kids</option>
                  <option value='teens'>Teens</option>
                </select>
              </div>

              {hasGender && (
                <div>
                  <label
                    htmlFor='gender'
                    className='mb-1 block text-sm font-semibold text-gray-700'
                  >
                    Section (Boys / Girls)
                  </label>
                  <select
                    id='gender'
                    name='gender'
                    value={formData.gender}
                    onChange={handleChange}
                    className='w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-700'
                  >
                    <option value='boys'>Boys</option>
                    <option value='girls'>Girls</option>
                  </select>
                </div>
              )}

              <div>
                <label
                  htmlFor='type'
                  className='mb-1 block text-sm font-semibold text-gray-700'
                >
                  Item Type
                </label>
                <select
                  id='type'
                  name='type'
                  value={formData.type}
                  onChange={handleChange}
                  className='w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-700'
                >
                  <option value=''>Select Type</option>
                  {availableTypes.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              {availableStyles.length > 0 && (
                <div>
                  <label
                    htmlFor='style'
                    className='mb-1 block text-sm font-semibold text-gray-700'
                  >
                    Style / Finish
                  </label>
                  <select
                    id='style'
                    name='style'
                    value={formData.style}
                    onChange={handleChange}
                    className='w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-700'
                  >
                    <option value=''>Select Style</option>
                    {availableStyles.map((st) => (
                      <option key={st} value={st}>
                        {formatSlugLabel(st)}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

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
                <option value='MT'>Metric Ton (MT)</option>
                <option value='KG'>Kilogram (KG)</option>
                <option value='Pcs'>Pieces</option>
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
