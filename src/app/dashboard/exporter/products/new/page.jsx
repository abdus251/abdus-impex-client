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
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [formData, setFormData] = useState(INITIAL_FORM)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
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

      const res = await fetch('http://localhost:5000/api/products', {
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
            <label className='mb-1 block text-sm font-semibold text-gray-700'>
              Product Title
            </label>
            <input
              type='text'
              name='title'
              required
              placeholder='e.g., Premium Deshi Lentils (Masoor Dal)'
              value={formData.title}
              onChange={handleChange}
              className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
            />
          </div>

          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            <div>
              <label className='mb-1 block text-sm font-semibold text-gray-700'>
                Category
              </label>
              <select
                name='category'
                value={formData.category}
                onChange={handleChange}
                className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
              >
                <option value='garments'>Garments Item</option>
                <option value='jute'>Jute Item</option>
                <option value='agriculture'>Agriculture Item</option>
                <option value='dryfruit'>Dry Fruits Item</option>
              </select>
            </div>

            <div>
              <label className='mb-1 block text-sm font-semibold text-gray-700'>
                Sourcing Hub
              </label>
              <input
                type='text'
                name='sourcingLocation'
                placeholder='e.g., Panchagarh / Dhaka'
                value={formData.sourcingLocation}
                onChange={handleChange}
                className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
              />
            </div>
          </div>

          <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
            <div>
              <label className='mb-1 block text-sm font-semibold text-gray-700'>
                Price per Unit ($)
              </label>
              <input
                type='number'
                step='0.01'
                name='pricePerUnit'
                required
                placeholder='45.00'
                value={formData.pricePerUnit}
                onChange={handleChange}
                className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
              />
            </div>

            <div>
              <label className='mb-1 block text-sm font-semibold text-gray-700'>
                Unit
              </label>
              <select
                name='unit'
                value={formData.unit}
                onChange={handleChange}
                className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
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
                placeholder='10'
                value={formData.minOrderQuantity}
                onChange={handleChange}
                className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
              />
            </div>
          </div>

          <div>
            <label className='mb-1 block text-sm font-semibold text-gray-700'>
              Image URL
            </label>
            <input
              type='url'
              name='image'
              placeholder='https://images.unsplash.com/...'
              value={formData.image}
              onChange={handleChange}
              className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
            />
          </div>

          <div>
            <label className='mb-1 block text-sm font-semibold text-gray-700'>
              Description
            </label>
            <textarea
              name='description'
              rows='3'
              placeholder='Provide grading, moisture content, packaging details...'
              value={formData.description}
              onChange={handleChange}
              className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
            />
          </div>

          <button
            type='submit'
            disabled={loading}
            className='w-full rounded-lg bg-blue-800 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50'
          >
            {loading ? 'Publishing Product...' : 'Publish Product to Catalog'}
          </button>
        </form>
      </div>
    </main>
  )
}

// 'use client'

// import { useState } from 'react'
// import { useRouter } from 'next/navigation'

// export default function AddProductPage() {
//   const router = useRouter()
//   const [loading, setLoading] = useState(false)
//   const [errorMessage, setErrorMessage] = useState('')
//   const [successMessage, setSuccessMessage] = useState('')

//   const [formData, setFormData] = useState({
//     title: '',
//     category: 'Agriculture',
//     description: '',
//     sourcingLocation: 'Panchagarh',
//     pricePerUnit: '',
//     unit: 'MT',
//     minOrderQuantity: '10',
//     image: '',
//   })

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData((prev) => ({ ...prev, [name]: value }))
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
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

//       const res = await fetch('http://localhost:5000/api/products', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload),
//       })

//       const data = await res.json()

//       if (!res.ok) {
//         throw new Error(data.error || 'Failed to add product')
//       }

//       setSuccessMessage(
//         'Product added successfully! Redirecting to dashboard...',
//       )

//       setFormData({
//         title: '',
//         category: 'Agriculture',
//         description: '',
//         sourcingLocation: 'Panchagarh',
//         pricePerUnit: '',
//         unit: 'MT',
//         minOrderQuantity: '10',
//         image: '',
//       })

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
//             <label className='mb-1 block text-sm font-semibold text-gray-700'>
//               Product Title
//             </label>
//             <input
//               type='text'
//               name='title'
//               required
//               placeholder='e.g., Premium Deshi Lentils (Masoor Dal)'
//               value={formData.title}
//               onChange={handleChange}
//               className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//             />
//           </div>

//           <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
//             <div>
//               <label className='mb-1 block text-sm font-semibold text-gray-700'>
//                 Category
//               </label>
//               <select
//                 name='category'
//                 value={formData.category}
//                 onChange={handleChange}
//                 className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//               >
//                 <option value='Agriculture'>
//                   Agriculture (Grains & Pulses)
//                 </option>
//                 <option value='Textile'>Textile (Garments & Jute)</option>
//                 <option value='Spices'>Spices & Foodstuffs</option>
//               </select>
//             </div>

//             <div>
//               <label className='mb-1 block text-sm font-semibold text-gray-700'>
//                 Sourcing Hub
//               </label>
//               <input
//                 type='text'
//                 name='sourcingLocation'
//                 placeholder='e.g., Panchagarh / Dhaka'
//                 value={formData.sourcingLocation}
//                 onChange={handleChange}
//                 className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//               />
//             </div>
//           </div>

//           <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
//             <div>
//               <label className='mb-1 block text-sm font-semibold text-gray-700'>
//                 Price per Unit ($)
//               </label>
//               <input
//                 type='number'
//                 step='0.01'
//                 name='pricePerUnit'
//                 required
//                 placeholder='45.00'
//                 value={formData.pricePerUnit}
//                 onChange={handleChange}
//                 className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//               />
//             </div>

//             <div>
//               <label className='mb-1 block text-sm font-semibold text-gray-700'>
//                 Unit
//               </label>
//               <select
//                 name='unit'
//                 value={formData.unit}
//                 onChange={handleChange}
//                 className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//               >
//                 <option value='MT'>Metric Ton (MT)</option>
//                 <option value='KG'>Kilogram (KG)</option>
//                 <option value='Pcs'>Pieces</option>
//               </select>
//             </div>

//             <div>
//               <label className='mb-1 block text-sm font-semibold text-gray-700'>
//                 Min Order (MOQ)
//               </label>
//               <input
//                 type='number'
//                 name='minOrderQuantity'
//                 placeholder='10'
//                 value={formData.minOrderQuantity}
//                 onChange={handleChange}
//                 className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//               />
//             </div>
//           </div>

//           <div>
//             <label className='mb-1 block text-sm font-semibold text-gray-700'>
//               Image URL
//             </label>
//             <input
//               type='url'
//               name='image'
//               placeholder='https://images.unsplash.com/...'
//               value={formData.image}
//               onChange={handleChange}
//               className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//             />
//           </div>

//           <div>
//             <label className='mb-1 block text-sm font-semibold text-gray-700'>
//               Description
//             </label>
//             <textarea
//               name='description'
//               rows='3'
//               placeholder='Provide grading, moisture content, packaging details...'
//               value={formData.description}
//               onChange={handleChange}
//               className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'
//             />
//           </div>

//           <button
//             type='submit'
//             disabled={loading}
//             className='w-full rounded-lg bg-blue-800 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50'
//           >
//             {loading ? 'Publishing Product...' : 'Publish Product to Catalog'}
//           </button>
//         </form>
//       </div>
//     </main>
//   )
// }
