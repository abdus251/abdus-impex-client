'use client'

import React, { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, TextArea } from '@heroui/react'
import { Xmark, ArrowUpFromLine, MapPin } from '@gravity-ui/icons'

const industryOptions = [
  { key: 'Textile & Apparel', label: 'Textile & Apparel' },
  { key: 'Agriculture & Agro', label: 'Agriculture & Agro' },
  { key: 'Handicrafts & Jute', label: 'Handicrafts & Jute' },
  { key: 'Technology', label: 'Technology' },
  { key: 'Manufacturing', label: 'Manufacturing' },
]

const employeeRanges = [
  { key: '1-10 employees', label: '1-10 employees' },
  { key: '11-50 employees', label: '11-50 employees' },
  { key: '51-200 employees', label: '51-200 employees' },
  { key: '201-500 employees', label: '201-500 employees' },
  { key: '500+ employees', label: '500+ employees' },
]

export default function RegisterCompanyPage() {
  const router = useRouter()
  const fileInputRef = useRef(null)

  const [formData, setFormData] = useState({
    companyName: '',
    industry: 'Textile & Apparel',
    websiteUrl: '',
    location: '',
    employeeRange: '1-10 employees',
    description: '',
    logoPreview: '',
    logoFile: null,
  })

  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp']
    if (!validTypes.includes(file.type)) {
      setErrorMsg('Please upload a PNG or JPG image.')
      return
    }

    const maxSize = 5 * 1024 * 1024 // 5MB
    if (file.size > maxSize) {
      setErrorMsg('Image size must be 5MB or less.')
      return
    }

    setErrorMsg('')
    const previewUrl = URL.createObjectURL(file)
    setFormData((prev) => ({
      ...prev,
      logoFile: file,
      logoPreview: previewUrl,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')

    if (!formData.companyName.trim()) {
      setErrorMsg('Company Name is required.')
      return
    }

    setSubmitting(true)

    try {
      const normalizedWebsite = formData.websiteUrl.trim()
        ? formData.websiteUrl.trim().startsWith('http')
          ? formData.websiteUrl.trim()
          : `https://${formData.websiteUrl.trim()}`
        : ''

      const payload = {
        companyName: formData.companyName.trim(),
        industry: formData.industry,
        websiteUrl: normalizedWebsite,
        location: formData.location.trim(),
        employeeRange: formData.employeeRange,
        description: formData.description.trim(),
        logoUrl: formData.logoPreview || '',
      }

      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'
      const res = await fetch(`${baseUrl}/api/companies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        throw new Error('Failed to register company')
      }

      router.push('/dashboard/exporter')
      router.refresh()
    } catch (err) {
      console.error(err)
      setErrorMsg('Could not register company. Please check your backend API.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='min-h-screen bg-black/80 text-white flex items-center justify-center p-4 sm:p-6'>
      <div className='w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden'>
        {/* Top Header */}
        <div className='flex items-start justify-between px-6 pt-6 pb-4 border-b border-zinc-800/80'>
          <div>
            <h1 className='text-xl sm:text-2xl font-semibold tracking-tight text-white'>
              Register New Company
            </h1>
            <p className='text-sm text-zinc-400 mt-1'>
              Enter your business details to manage export operations on Abdus
              ImpeX.
            </p>
          </div>

          <button
            type='button'
            onClick={() => router.back()}
            aria-label='Close'
            className='rounded-lg p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800/70 transition'
          >
            <Xmark className='w-5 h-5' />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className='p-6 space-y-5'>
          {errorMsg && (
            <div className='rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-sm text-red-300'>
              {errorMsg}
            </div>
          )}

          {/* Row 1: Company Name & Industry/Category */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
            <div className='space-y-1.5'>
              <label className='block text-sm font-medium text-zinc-200'>
                Company Name
              </label>
              <Input
                placeholder='e.g. Abdus ImpeX'
                value={formData.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                className='w-full h-11 px-3.5 rounded-xl border border-zinc-800 bg-zinc-900/90 text-sm text-white placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none'
              />
            </div>

            <div className='space-y-1.5'>
              <label className='block text-sm font-medium text-zinc-200'>
                Industry / Category
              </label>
              <select
                value={formData.industry}
                onChange={(e) => handleChange('industry', e.target.value)}
                className='w-full h-11 px-3.5 rounded-xl border border-zinc-800 bg-zinc-900/90 text-sm text-white focus:border-zinc-500 focus:outline-none'
              >
                {industryOptions.map((item) => (
                  <option
                    key={item.key}
                    value={item.key}
                    className='bg-zinc-900 text-white'
                  >
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 2: Website URL & Location */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
            <div className='space-y-1.5'>
              <label className='block text-sm font-medium text-zinc-200'>
                Website URL
              </label>
              <div className='flex items-center h-11 rounded-xl border border-zinc-800 bg-zinc-900/90 overflow-hidden focus-within:border-zinc-500'>
                <span className='px-3 h-full flex items-center text-sm text-zinc-400 bg-zinc-900 border-r border-zinc-800 select-none'>
                  https://
                </span>
                <input
                  type='text'
                  placeholder='www.company.com'
                  value={formData.websiteUrl}
                  onChange={(e) => handleChange('websiteUrl', e.target.value)}
                  className='w-full h-full px-3 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none'
                />
              </div>
            </div>

            <div className='space-y-1.5'>
              <label className='block text-sm font-medium text-zinc-200'>
                Location
              </label>
              <div className='flex items-center h-11 px-3.5 rounded-xl border border-zinc-800 bg-zinc-900/90 focus-within:border-zinc-500'>
                <MapPin className='w-4 h-4 text-zinc-400 shrink-0 mr-2.5' />
                <Input
                  placeholder='City, Country'
                  value={formData.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  className='w-full h-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none'
                />
              </div>
            </div>
          </div>

          {/* Row 3: Employee Count Range & Company Logo */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 items-start'>
            <div className='space-y-1.5'>
              <label className='block text-sm font-medium text-zinc-200'>
                Employee Count Range
              </label>
              <select
                value={formData.employeeRange}
                onChange={(e) => handleChange('employeeRange', e.target.value)}
                className='w-full h-11 px-3.5 rounded-xl border border-zinc-800 bg-zinc-900/90 text-sm text-white focus:border-zinc-500 focus:outline-none'
              >
                {employeeRanges.map((item) => (
                  <option
                    key={item.key}
                    value={item.key}
                    className='bg-zinc-900 text-white'
                  >
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className='space-y-1.5'>
              <label className='block text-sm font-medium text-zinc-200'>
                Company Logo
              </label>
              <div className='flex items-center gap-3.5'>
                <button
                  type='button'
                  onClick={() => fileInputRef.current?.click()}
                  className='w-12 h-12 rounded-xl border border-zinc-800 bg-zinc-900 hover:bg-zinc-800/80 flex items-center justify-center shrink-0 transition overflow-hidden'
                  aria-label='Upload company logo'
                >
                  {formData.logoPreview ? (
                    <Image
                      src={formData.logoPreview}
                      alt='Company logo preview'
                      fill
                      unoptimized
                      className='object-cover'
                    />
                  ) : (
                    <ArrowUpFromLine className='w-4 h-4 text-zinc-300' />
                  )}
                </button>

                <div className='text-xs leading-relaxed'>
                  <button
                    type='button'
                    onClick={() => fileInputRef.current?.click()}
                    className='font-medium text-zinc-200 hover:underline block'
                  >
                    {formData.logoFile
                      ? formData.logoFile.name
                      : 'Upload image'}
                  </button>
                  <span className='text-zinc-500'>PNG, JPG up to 5MB</span>
                </div>

                <input
                  ref={fileInputRef}
                  type='file'
                  accept='image/png,image/jpeg,image/webp'
                  onChange={handleFileChange}
                  className='hidden'
                />
              </div>
            </div>
          </div>

          {/* Row 4: Brief Description */}
          <div className='space-y-1.5'>
            <label className='block text-sm font-medium text-zinc-200'>
              Brief Description
            </label>
            <TextArea
              placeholder="Tell us about your company's mission, products, and export operations..."
              rows={4}
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              className='w-full rounded-xl border border-zinc-800 bg-zinc-900/90 p-3 text-sm text-white placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none'
            />
          </div>

          {/* Footer Buttons */}
          <div className='flex items-center justify-end gap-3 pt-3 border-t border-zinc-800/80'>
            <Button
              type='button'
              variant='ghost'
              onPress={() => router.back()}
              className='text-zinc-300 hover:text-white'
            >
              Cancel
            </Button>

            <Button
              type='submit'
              isDisabled={submitting}
              className='bg-zinc-100 text-zinc-950 font-medium hover:bg-white px-5'
            >
              {submitting ? 'Registering...' : 'Register Company'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
