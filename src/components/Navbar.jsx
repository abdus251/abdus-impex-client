'use client'
import Image from 'next/image'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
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

const dashboardLink = {
  exporter: '/dashboard/exporter',
  admin: '/dashboard/admin',
}

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [desktopProductsOpen, setDesktopProductsOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)

  const { data: session, isPending } = useSession()
  const user = session?.user

  const closeMenu = () => {
    setIsOpen(false)
    setMobileProductsOpen(false)
  }

  const handleSignOut = async () => {
    await signOut()
  }

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products', submenus: productSubmenus },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Gallery', href: '/gallery' },
  ]

  const isLinkActive = (href) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const userDashboardHref = user?.role ? dashboardLink[user.role] : undefined

  return (
    <header className='sticky top-0 z-50 w-full border-b border-[#DCE3EC] bg-white shadow-sm print:hidden'>
      <nav className='mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:h-24 sm:px-6 md:h-28 lg:h-32 lg:px-8 xl:h-24'>
        {/* Logo */}
        <Link
          href='/'
          className='flex shrink-0 items-center self-center overflow-visible leading-none'
        >
          <Image
            src='/images/abdus-impex-logo.png'
            alt='Abdus ImpeX'
            width={220}
            height={70}
            priority
            sizes='(max-width: 640px) 160px, (max-width: 1024px) 260px, 220px'
            className='block h-11 w-auto max-w-38.75 object-contain object-center sm:h-14 sm:max-w-[205px] md:h-20 md:max-w-[280px] lg:h-24 lg:max-w-[320px] xl:h-16 xl:max-w-[220px]'
          />
        </Link>

        {/* Desktop Navigation */}
        <div className='hidden items-center justify-center gap-5 xl:flex xl:gap-7'>
          {navLinks.map((link) => {
            const active = isLinkActive(link.href)

            if (link.submenus) {
              return (
                <div
                  key={link.label}
                  className='relative flex items-center py-6'
                  onMouseEnter={() => setDesktopProductsOpen(true)}
                  onMouseLeave={() => setDesktopProductsOpen(false)}
                >
                  <Link
                    href={link.href}
                    onFocus={() => setDesktopProductsOpen(true)}
                    className={`inline-flex items-center gap-1.5 border-b-2 py-1 text-sm font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'border-[#D4A63C] text-[#0B1F3A]'
                        : 'border-transparent text-gray-700 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        desktopProductsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </Link>

                  {desktopProductsOpen && (
                    <div className='absolute top-full left-0 z-50 w-56 rounded-xl border border-[#DCE3EC] bg-white py-2 shadow-lg'>
                      {link.submenus.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          onClick={() => setDesktopProductsOpen(false)}
                          className='block px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-[#F3F6FA] hover:text-[#0B1F3A]'
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            }

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`inline-flex items-center border-b-2 py-1 text-sm font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'border-[#D4A63C] text-[#0B1F3A]'
                    : 'border-transparent text-gray-700 hover:text-[#0B1F3A]'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Desktop Actions */}
        <div className='hidden shrink-0 items-center gap-3 xl:flex xl:gap-4'>
          <a
            href={WHATSAPP_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold whitespace-nowrap text-emerald-800 transition hover:bg-emerald-100 xl:text-sm'
          >
            <span aria-hidden='true'>💬</span>
            <span>WhatsApp</span>
          </a>

          {isPending ? (
            <span className='animate-pulse text-sm whitespace-nowrap text-gray-400'>
              Loading...
            </span>
          ) : user ? (
            <>
              <span className='text-sm font-medium whitespace-nowrap text-gray-800'>
                Hi, {user.name}!
              </span>
              <button
                type='button'
                onClick={handleSignOut}
                className='rounded-md px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-gray-700 transition hover:bg-gray-100 hover:text-red-600'
              >
                Sign Out
              </button>
              {userDashboardHref && (
                <Link
                  href={userDashboardHref}
                  className={`inline-flex items-center gap-2 border-b-2 py-1 text-sm font-semibold whitespace-nowrap transition ${
                    isLinkActive(userDashboardHref)
                      ? 'border-[#D4A63C] text-[#0B1F3A]'
                      : 'border-transparent text-gray-700 hover:text-[#0B1F3A]'
                  }`}
                >
                  <Person className='h-4 w-4' />
                  Dashboard
                </Link>
              )}
            </>
          ) : (
            <Link
              href='/auth/signin'
              className={`inline-flex items-center gap-2 border-b-2 py-1 text-sm font-semibold whitespace-nowrap transition ${
                isLinkActive('/auth/signin')
                  ? 'border-[#D4A63C] text-[#0B1F3A]'
                  : 'border-transparent text-gray-700 hover:text-[#0B1F3A]'
              }`}
            >
              <Person className='h-4 w-4' />
              Sign In
            </Link>
          )}

          <Link
            href='/request-quote'
            className='inline-flex shrink-0 items-center gap-2 rounded-md bg-[#D4A63C] px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-[#35BC62]'
          >
            Request a Quote
            <ArrowRight className='h-4 w-4' />
          </Link>
        </div>

        {/* Mobile / Tablet Right Group */}
        <div className='flex shrink-0 items-center gap-2 sm:gap-2.5 xl:hidden'>
          <a
            href={WHATSAPP_URL}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Chat on WhatsApp'
            className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 transition hover:bg-emerald-100 sm:h-11 sm:w-11 md:h-12 md:w-12'
          >
            <span className='text-lg leading-none sm:text-xl md:text-2xl'>
              💬
            </span>
          </a>

          <button
            type='button'
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE3EC] text-gray-800 transition hover:bg-gray-100 sm:h-11 sm:w-11 md:h-12 md:w-12'
          >
            {isOpen ? (
              <Xmark className='h-5 w-5 sm:h-6 sm:w-6' />
            ) : (
              <ListUl className='h-5 w-5 sm:h-6 sm:w-6' />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className='max-h-[80vh] overflow-y-auto border-t border-gray-100 bg-white px-4 pt-3 pb-6 shadow-lg sm:px-6 xl:hidden'>
          <div className='flex flex-col'>
            {navLinks.map((link) => {
              const active = isLinkActive(link.href)

              if (link.submenus) {
                return (
                  <div key={link.label} className='border-b border-gray-100'>
                    <div className='flex items-center justify-between py-3'>
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        className={`text-sm font-semibold transition sm:text-base ${
                          active
                            ? 'text-[#D4A63C]'
                            : 'text-gray-700 hover:text-[#0B1F3A]'
                        }`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type='button'
                        onClick={() => setMobileProductsOpen((prev) => !prev)}
                        aria-label='Toggle product categories'
                        aria-expanded={mobileProductsOpen}
                        className='rounded-md p-1.5 text-gray-600 hover:bg-gray-100 hover:text-[#0B1F3A]'
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            mobileProductsOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {mobileProductsOpen && (
                      <div className='mb-3 ml-2 flex flex-col space-y-1 border-l-2 border-[#DCE3EC] pl-3'>
                        {link.submenus.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            onClick={closeMenu}
                            className='rounded-md py-1.5 text-sm font-medium text-gray-600 transition hover:text-[#0B1F3A]'
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className={`border-b border-gray-100 py-3 text-sm font-semibold transition sm:text-base ${
                    active
                      ? 'text-[#D4A63C]'
                      : 'text-gray-700 hover:text-[#0B1F3A]'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}

            {isPending ? (
              <div className='animate-pulse border-b border-gray-100 py-3 text-sm text-gray-400'>
                Loading...
              </div>
            ) : user ? (
              <>
                <div className='border-b border-gray-100 py-3 text-sm font-medium text-gray-800'>
                  Hi, <span className='font-semibold'>{user.name}</span>!
                </div>
                {userDashboardHref && (
                  <Link
                    href={userDashboardHref}
                    onClick={closeMenu}
                    className={`flex items-center gap-2 border-b border-gray-100 py-3 text-sm font-semibold ${
                      isLinkActive(userDashboardHref)
                        ? 'text-[#D4A63C]'
                        : 'text-gray-700 hover:text-[#0B1F3A]'
                    }`}
                  >
                    <Person className='h-4 w-4' />
                    Dashboard
                  </Link>
                )}
                <button
                  type='button'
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
                  href='/auth/signin'
                  onClick={closeMenu}
                  className={`flex items-center gap-2 border-b border-gray-100 py-3 text-sm font-semibold ${
                    isLinkActive('/auth/signin')
                      ? 'text-[#D4A63C]'
                      : 'text-gray-700 hover:text-[#0B1F3A]'
                  }`}
                >
                  <Person className='h-4 w-4' />
                  Sign In
                </Link>
                <Link
                  href='/auth/signup'
                  onClick={closeMenu}
                  className={`border-b border-gray-100 py-3 text-sm font-semibold ${
                    isLinkActive('/auth/signup')
                      ? 'text-[#D4A63C]'
                      : 'text-[#0B1F3A]'
                  }`}
                >
                  Create Importer Account
                </Link>
              </>
            )}

            <Link
              href='/request-quote'
              onClick={closeMenu}
              className='mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-[#D4A63C] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#35BC62]'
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
