'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeSlash } from '@gravity-ui/icons'
import { authClient } from '@/lib/auth-client'

export default function LoginPage() {
  const router = useRouter()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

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

    const email = formData.email.trim().toLowerCase()
    const password = formData.password

    if (!email || !password) {
      setErrorMessage('Please enter your email and password.')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email)) {
      setErrorMessage('Please enter a valid email address.')
      return
    }

    setLoading(true)

    try {
      const { data, error } = await authClient.signIn.email({
        email,
        password,
      })

      if (error) {
        console.error('Login error:', error)

        setErrorMessage(
          error.message || 'Invalid email or password. Please try again.',
        )
        return
      }

      setSuccessMessage('Login successful! Redirecting...')

      setFormData({
        email: '',
        password: '',
      })

      setShowPassword(false)

      setTimeout(() => {
        router.push('/')
        router.refresh()
      }, 1000)
    } catch (error) {
      console.error('Login exception:', error)

      setErrorMessage(
        error.message || 'Something went wrong. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className='flex min-h-[calc(100vh-80px)] items-center justify-center bg-slate-50 px-4 py-12'>
      <div className='w-full max-w-md'>
        {/* Login Card */}
        <div className='rounded-2xl border border-gray-200 bg-white p-6 shadow-lg sm:p-8'>
          {/* Heading */}
          <div className='mb-8 text-center'>
            <div className='mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-800 text-2xl font-bold text-white'>
              A
            </div>

            <h1 className='text-2xl font-bold tracking-tight text-gray-900'>
              Welcome Back
            </h1>

            <p className='mt-2 text-sm text-gray-500'>
              Sign in to your Abdus ImpeX account.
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

          {/* Login Form */}
          <form onSubmit={handleSubmit} className='space-y-5'>
            {/* Email */}
            <div>
              <label
                htmlFor='email'
                className='mb-2 block text-sm font-semibold text-gray-700'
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
                className='w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100'
              />
            </div>

            {/* Password */}
            <div>
              <div className='mb-2 flex items-center justify-between'>
                <label
                  htmlFor='password'
                  className='block text-sm font-semibold text-gray-700'
                >
                  Password
                </label>
              </div>

              <div className='relative'>
                <input
                  id='password'
                  name='password'
                  type={showPassword ? 'text' : 'password'}
                  autoComplete='current-password'
                  placeholder='Enter your password'
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  className='w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100'
                />

                <button
                  type='button'
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-blue-700'
                >
                  {showPassword ? (
                    <EyeSlash className='h-5 w-5' />
                  ) : (
                    <Eye className='h-5 w-5' />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type='submit'
              disabled={loading}
              className='flex w-full items-center justify-center rounded-lg bg-blue-800 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60'
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Signup Link */}
          <div className='mt-7 border-t border-gray-100 pt-6 text-center'>
            <p className='text-sm text-gray-600'>
              Don&apos;t have an account?{' '}
              <Link
                href='/auth/signup'
                className='font-semibold text-blue-700 transition hover:text-blue-900'
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className='mt-6 text-center'>
          <Link
            href='/'
            className='text-sm font-medium text-gray-500 transition hover:text-blue-700'
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
