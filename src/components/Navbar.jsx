'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Globe,
  Person,
  ArrowRight,
  Xmark,
  ListUl,
  ChevronDown,
} from '@gravity-ui/icons'
import { useSession, signOut } from '@/lib/auth-client'

const productSubmenus = [
  { name: 'All Products', href: '/products' },
  { name: 'Garments Item', href: '/products?category=garments' },
  { name: 'Jute Item', href: '/products?category=jute' },
  { name: 'Agriculture Item', href: '/products?category=agriculture' },
  { name: 'Dry Fruits Item', href: '/products?category=dryfruit' },
]

const WHATSAPP_URL = `https://wa.me/8801913475179?text=${encodeURIComponent(
  'Hello Abdus ImpeX, I would like to inquire about your export products.',
)}`

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)

  const { data: session, isPending } = useSession()
  const user = session?.user
  const closeMenu = () => {
    setIsOpen(false)
    setMobileProductsOpen(false)
  }

  const handleSignOut = async () => {
    await signOut()
    console.log('Signed out')
  }

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products', submenus: productSubmenus },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Gallery', href: '/gallery' },
  ]

  const dashboardLink = {
    exporter: '/dashboard/exporter',
    admin: '/dashboard/admin',
  }

  if (user?.email && dashboardLink[user?.role]) {
    navLinks.push({
      label: 'Dashboard',
      href: dashboardLink[user.role],
    })
  }

  return (
    <header className='sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm'>
      <nav className='mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8'>
        {/* Logo */}
        <Link
          href='/'
          onClick={closeMenu}
          className='flex shrink-0 items-center gap-2'
        >
          <div className='flex h-11 w-11 items-center justify-center rounded-lg bg-blue-800 text-white'>
            <Globe className='h-7 w-7' />
          </div>

          <div>
            <h1 className='text-xl font-extrabold tracking-tight text-gray-900'>
              Abdus <span className='text-blue-700'>ImpeX</span>
            </h1>
            <p className='text-[9px] font-semibold tracking-[2px] text-gray-500 uppercase'>
              Import &amp; Export
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className='hidden items-center gap-8 lg:flex'>
          {navLinks.map((link) =>
            link.submenus ? (
              <div key={link.label} className='group relative py-6'>
                <Link
                  href={link.href}
                  className='inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 transition-colors hover:text-blue-700'
                >
                  {link.label}
                  <ChevronDown className='h-4 w-4 transition-transform duration-200 group-hover:rotate-180' />
                </Link>

                {/* Desktop Dropdown Panel */}
                <div className='invisible absolute top-full left-0 z-50 w-56 translate-y-1 rounded-xl border border-gray-100 bg-white py-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100'>
                  {link.submenus.map((sub) => (
                    <Link
                      key={sub.name}
                      href={sub.href}
                      className='block px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-700'
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className='text-sm font-semibold text-gray-700 transition-colors hover:text-blue-700'
              >
                {link.label}
              </Link>
            ),
          )}
        </div>

        {/* Desktop Actions */}
        <div className='hidden items-center gap-4 lg:flex'>
          <a
            href={WHATSAPP_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold whitespace-nowrap text-emerald-800 transition hover:bg-emerald-100 xl:text-sm'
          >
            <span>💬</span>
            <span>WhatsApp</span>
            {/* <span>+8801913475179</span> */}
          </a>

          {isPending ? (
            <span className='animate-pulse text-sm text-gray-400'>
              Loading...
            </span>
          ) : user ? (
            <>
              <span className='text-sm font-medium text-gray-800'>
                Hi, {user.name}!
              </span>
              <button
                onClick={handleSignOut}
                className='rounded-md px-3 py-1.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 hover:text-red-600'
              >
                Sign Out
              </button>
              {dashboardLink[user?.role] && (
                <Link
                  href={dashboardLink[user.role]}
                  className='flex items-center gap-2 text-sm font-semibold text-gray-700 transition hover:text-blue-700'
                >
                  <Person className='h-4 w-4' />
                  Dashboard
                </Link>
              )}
            </>
          ) : (
            <Link
              href='/auth/login'
              className='flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-gray-700 transition hover:text-blue-700'
            >
              <Person className='h-4 w-4' />
              Sign In
            </Link>
          )}

          <Link
            href='/request-quote'
            className='inline-flex shrink-0 items-center gap-2 rounded-md bg-blue-800 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-blue-900'
          >
            Request a Quote
            <ArrowRight className='h-4 w-4' />
          </Link>
        </div>

        {/* Mobile Right Group: WhatsApp + Menu Button */}
        <div className='flex items-center gap-2 lg:hidden'>
          <a
            href={WHATSAPP_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex shrink-0 items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-xs font-semibold whitespace-nowrap text-emerald-800 transition hover:bg-emerald-100'
          >
            <span>💬</span>
            {/* <span>+8801913475179</span> */}
          </a>

          <button
            type='button'
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            className='flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-gray-200 text-gray-800 transition hover:bg-gray-100'
          >
            {isOpen ? (
              <Xmark className='h-6 w-6' />
            ) : (
              <ListUl className='h-6 w-6' />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className='border-t border-gray-100 bg-white px-5 pt-3 pb-6 shadow-lg lg:hidden'>
          <div className='flex flex-col'>
            {navLinks.map((link) =>
              link.submenus ? (
                <div key={link.label} className='border-b border-gray-100'>
                  <div className='flex items-center justify-between py-3'>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className='text-sm font-semibold text-gray-700 transition hover:text-blue-700'
                    >
                      {link.label}
                    </Link>
                    <button
                      type='button'
                      onClick={() => setMobileProductsOpen((prev) => !prev)}
                      aria-label='Toggle product categories'
                      aria-expanded={mobileProductsOpen}
                      className='rounded-md p-1.5 text-gray-600 hover:bg-gray-100 hover:text-blue-700'
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileProductsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {mobileProductsOpen && (
                    <div className='mb-3 ml-3 flex flex-col space-y-1 border-l-2 border-blue-100 pl-3'>
                      {link.submenus.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={closeMenu}
                          className='rounded-md py-2 text-sm font-medium text-gray-600 transition hover:text-blue-700'
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className='border-b border-gray-100 py-3 text-sm font-semibold text-gray-700 transition hover:text-blue-700'
                >
                  {link.label}
                </Link>
              ),
            )}

            {isPending ? (
              <div className='animate-pulse border-b border-gray-100 py-3 text-sm text-gray-400'>
                Loading...
              </div>
            ) : user ? (
              <>
                <div className='border-b border-gray-100 py-3 text-sm font-medium text-gray-800'>
                  Hi, <span className='font-semibold'>{user.name}</span>!
                </div>
                {dashboardLink[user?.role] && (
                  <Link
                    href={dashboardLink[user.role]}
                    onClick={closeMenu}
                    className='flex items-center gap-2 border-b border-gray-100 py-3 text-sm font-semibold text-gray-700 hover:text-blue-700'
                  >
                    <Person className='h-4 w-4' />
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={() => {
                    handleSignOut()
                    closeMenu()
                  }}
                  className='flex items-center justify-start border-b border-gray-100 py-3 text-sm font-semibold text-red-600 hover:text-red-700'
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href='/auth/login'
                  onClick={closeMenu}
                  className='flex items-center gap-2 border-b border-gray-100 py-3 text-sm font-semibold text-gray-700 hover:text-blue-700'
                >
                  <Person className='h-4 w-4' />
                  Sign In
                </Link>
                <Link
                  href='/auth/signup'
                  onClick={closeMenu}
                  className='border-b border-gray-100 py-3 text-sm font-semibold text-blue-700'
                >
                  Create Importer Account
                </Link>
              </>
            )}

            <Link
              href='/request-quote'
              onClick={closeMenu}
              className='mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-blue-800 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-900'
            >
              Request a Quote
              <ArrowRight className='h-4 w-4' />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
