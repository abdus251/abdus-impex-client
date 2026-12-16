'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeSlash } from '@gravity-ui/icons'
import { authClient } from '@/lib/auth-client'
import { Description, Label, Radio, RadioGroup } from '@heroui/react'

export default function SignupForm({ redirectTo }) {
  const router = useRouter()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })

  const [role, setRole] = useState('Buyer/Importer')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    setErrorMessage('')
    setSuccessMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setErrorMessage('')
    setSuccessMessage('')

    const name = formData.name.trim()
    const email = formData.email.trim().toLowerCase()
    const password = formData.password

    if (!name || !email || !password) {
      setErrorMessage('Please fill in all fields.')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email)) {
      setErrorMessage('Please enter a valid email address.')
      return
    }

    if (password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.')
      return
    }

    setLoading(true)

    try {
      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
        role,
      })

      if (error) {
        setErrorMessage(
          error.message || 'Unable to create your account. Please try again.',
        )
        return
      }

      setSuccessMessage(
        'Your account has been created successfully! Redirecting to sign in...',
      )

      setFormData({
        name: '',
        email: '',
        password: '',
      })

      setTimeout(() => {
        router.push('/auth/login')
      }, 1800)
    } catch (error) {
      setErrorMessage(
        error.message || 'Something went wrong. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className='flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#F3F6FA] px-4 py-12'>
      <div className='w-full max-w-md'>
        {/* Signup Card */}
        <div className='rounded-2xl border border-[#DCE3EC] bg-white p-6 shadow-lg sm:p-8'>
          {/* Heading */}
          <div className='mb-8 text-center'>
            <div className='mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#0B1F3A] text-2xl font-bold text-[#D4A63C]'>
              A
            </div>

            <h1 className='text-2xl font-bold tracking-tight text-[#0B1F3A]'>
              Create Your Account
            </h1>

            <p className='mt-2 text-sm text-[#64748B]'>
              Join Abdus ImpeX and connect with our export business.
            </p>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div
              role='alert'
              className='mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'
            >
              {errorMessage}
            </div>
          )}

          {/* Success Message */}
          {successMessage && (
            <div
              role='status'
              className='mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700'
            >
              {successMessage}
            </div>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className='space-y-5'>
            {/* Name */}
            <div>
              <label
                htmlFor='name'
                className='mb-2 block text-sm font-semibold text-[#0B1F3A]'
              >
                Full Name
              </label>

              <input
                id='name'
                name='name'
                type='text'
                autoComplete='name'
                placeholder='Enter your full name'
                value={formData.name}
                onChange={handleChange}
                disabled={loading}
                className='w-full rounded-lg border border-[#DCE3EC] px-4 py-3 text-sm text-[#0B1F3A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20 disabled:bg-[#F3F6FA]'
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor='email'
                className='mb-2 block text-sm font-semibold text-[#0B1F3A]'
              >
                Email Address
              </label>

              <input
                id='email'
                name='email'
                type='email'
                autoComplete='email'
                placeholder='you@example.com'
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
                className='w-full rounded-lg border border-[#DCE3EC] px-4 py-3 text-sm text-[#0B1F3A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20 disabled:bg-[#F3F6FA]'
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor='password'
                className='mb-2 block text-sm font-semibold text-[#0B1F3A]'
              >
                Password
              </label>

              <div className='relative'>
                <input
                  id='password'
                  name='password'
                  type={showPassword ? 'text' : 'password'}
                  autoComplete='new-password'
                  placeholder='Create a password'
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  className='w-full rounded-lg border border-[#DCE3EC] px-4 py-3 pr-12 text-sm text-[#0B1F3A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#D4A63C] focus:ring-2 focus:ring-[#D4A63C]/20 disabled:bg-[#F3F6FA]'
                />

                <button
                  type='button'
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className='absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] transition hover:text-[#B18420]'
                >
                  {showPassword ? (
                    <EyeSlash className='h-5 w-5' />
                  ) : (
                    <Eye className='h-5 w-5' />
                  )}
                </button>
              </div>

              <p className='mt-2 text-xs text-[#64748B]'>
                Use at least 8 characters.
              </p>
            </div>

            {/* Role Selection */}
            <div className='flex flex-col gap-4'>
              <Label className='font-semibold text-[#0B1F3A]'>
                Select Your Role
              </Label>

              <RadioGroup
                value={role}
                name='role'
                onChange={setRole}
                orientation='horizontal'
              >
                <Radio value='Buyer/Importer'>
                  <Radio.Content>
                    <Radio.Control>
                      <Radio.Indicator />
                    </Radio.Control>
                    Buyer/Importer
                  </Radio.Content>
                  <Description className='text-[#64748B]'>
                    Buyer/Importer
                  </Description>
                </Radio>

                <Radio value='Exporter/Manufacturer'>
                  <Radio.Content>
                    <Radio.Control>
                      <Radio.Indicator />
                    </Radio.Control>
                    Exporter/Manufacturer
                  </Radio.Content>
                  <Description className='text-[#64748B]'>
                    Exporter/Manufacturer
                  </Description>
                </Radio>
              </RadioGroup>
            </div>

            {/* Submit */}
            <button
              type='submit'
              disabled={loading}
              className='flex w-full items-center justify-center rounded-lg bg-[#0B1F3A] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#16375F] focus:outline-none focus:ring-2 focus:ring-[#D4A63C] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60'
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          {/* Sign In Link */}
          <div className='mt-7 border-t border-[#DCE3EC] pt-6 text-center'>
            <p className='text-sm text-[#526174]'>
              Already have an account?{' '}
              <Link
                href='/auth/login'
                className='font-semibold text-[#B18420] transition hover:text-[#0B1F3A]'
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className='mt-6 text-center'>
          <Link
            href='/'
            className='text-sm font-medium text-[#64748B] transition hover:text-[#B18420]'
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
