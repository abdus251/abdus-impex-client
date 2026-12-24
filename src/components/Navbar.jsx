'use client'
import Image from 'next/image'
import { useState } from 'react'
import Link from 'next/link'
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
  {
    name: 'Garments Item',
    href: '/products?category=garments',
  },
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
  const [isOpen, setIsOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)
  const [mobileGarmentsOpen, setMobileGarmentsOpen] = useState(false)
  const [mobileAudience, setMobileAudience] = useState('Men')

  const [desktopMegaOpen, setDesktopMegaOpen] = useState(false)
  const [activeSubmenuName, setActiveSubmenuName] = useState('Garments Item')
  const [activeAudienceName, setActiveAudienceName] = useState('Men')

  const { data: session, isPending } = useSession()
  const user = session?.user

  const closeMenu = () => {
    setIsOpen(false)
    setMobileProductsOpen(false)
    setMobileGarmentsOpen(false)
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

  const garmentsNode = productSubmenus.find(
    (item) => item.name === 'Garments Item',
  )
  const activeSubmenuNode =
    productSubmenus.find((item) => item.name === activeSubmenuName) ||
    garmentsNode
  const activeAudienceNode =
    garmentsNode?.children?.find((aud) => aud.name === activeAudienceName) ||
    garmentsNode?.children?.[0]
  const mobileAudienceNode =
    garmentsNode?.children?.find((aud) => aud.name === mobileAudience) ||
    garmentsNode?.children?.[0]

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
            className='block h-11 w-auto max-w-[155px] object-contain object-center sm:h-14 sm:max-w-[205px] md:h-20 md:max-w-[280px] lg:h-24 lg:max-w-[320px] xl:h-16 xl:max-w-[220px]'
          />
        </Link>

        {/* Desktop Navigation */}
        <div className='hidden items-center justify-center gap-5 xl:flex xl:gap-7'>
          {navLinks.map((link) =>
            link.submenus ? (
              <div
                key={link.label}
                className='relative flex items-center py-6'
                onMouseEnter={() => setDesktopMegaOpen(true)}
                onMouseLeave={() => setDesktopMegaOpen(false)}
              >
                <Link
                  href={link.href}
                  onFocus={() => setDesktopMegaOpen(true)}
                  className='inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-gray-700 transition-colors hover:text-[#0B1F3A]'
                >
                  {link.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      desktopMegaOpen ? 'rotate-180' : ''
                    }`}
                  />
                </Link>

                {desktopMegaOpen && (
                  <div className='fixed top-20 left-1/2 z-50 w-[min(1040px,94vw)] -translate-x-1/2 rounded-xl border border-[#DCE3EC] bg-white p-5 shadow-xl sm:top-24 md:top-28 lg:top-32 xl:top-24'>
                    <div className='grid grid-cols-12 gap-5'>
                      <div className='col-span-3 border-r border-gray-100 pr-3'>
                        <ul className='space-y-1'>
                          {link.submenus.map((sub) => {
                            const isSelected =
                              sub.name === activeSubmenuNode?.name
                            return (
                              <li key={sub.name}>
                                <Link
                                  href={sub.href}
                                  onClick={() => setDesktopMegaOpen(false)}
                                  onMouseEnter={() =>
                                    setActiveSubmenuName(sub.name)
                                  }
                                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                                    isSelected
                                      ? 'bg-[#F3F6FA] font-semibold text-[#0B1F3A]'
                                      : 'text-gray-700 hover:bg-[#F3F6FA]'
                                  }`}
                                >
                                  <span>{sub.name}</span>
                                  {sub.children?.length ? (
                                    <span className='text-xs text-gray-400'>
                                      ›
                                    </span>
                                  ) : null}
                                </Link>
                              </li>
                            )
                          })}
                        </ul>
                      </div>

                      <div className='col-span-9'>
                        {activeSubmenuNode?.name === 'Garments Item' &&
                        garmentsNode?.children ? (
                          <div>
                            <div className='mb-4 flex flex-wrap items-center gap-2 border-b border-gray-100 pb-3'>
                              {garmentsNode.children.map((aud) => (
                                <button
                                  key={aud.name}
                                  type='button'
                                  onMouseEnter={() =>
                                    setActiveAudienceName(aud.name)
                                  }
                                  onClick={() =>
                                    setActiveAudienceName(aud.name)
                                  }
                                  className={`rounded-md px-3.5 py-1.5 text-sm font-semibold transition ${
                                    activeAudienceNode?.name === aud.name
                                      ? 'bg-[#0B1F3A] text-white'
                                      : 'bg-[#F3F6FA] text-gray-700 hover:bg-gray-200'
                                  }`}
                                >
                                  {aud.name}
                                </button>
                              ))}
                              <Link
                                href={garmentsNode.href}
                                onClick={() => setDesktopMegaOpen(false)}
                                className='ml-auto text-xs font-semibold text-[#D4A63C] hover:underline'
                              >
                                View all Garments →
                              </Link>
                            </div>

                            <div className='grid max-h-[380px] grid-cols-3 gap-4 overflow-y-auto pr-1'>
                              {activeAudienceNode?.children?.map((group) => (
                                <div
                                  key={group.name}
                                  className='rounded-lg border border-gray-100 bg-[#FAFBFD] p-3'
                                >
                                  <Link
                                    href={group.href}
                                    onClick={() => setDesktopMegaOpen(false)}
                                    className='block text-sm font-semibold text-[#0B1F3A] hover:text-[#D4A63C]'
                                  >
                                    {group.name}
                                  </Link>

                                  {group.children &&
                                    group.children.length > 0 && (
                                      <ul className='mt-2 space-y-1 border-l-2 border-[#DCE3EC] pl-2.5'>
                                        {group.children.map((child) => (
                                          <li key={child.name}>
                                            <Link
                                              href={child.href}
                                              onClick={() =>
                                                setDesktopMegaOpen(false)
                                              }
                                              className='block text-xs font-medium text-gray-600 hover:text-[#0B1F3A]'
                                            >
                                              {child.name}
                                            </Link>
                                            {child.children &&
                                              child.children.length > 0 && (
                                                <div className='mt-1 flex flex-wrap gap-1'>
                                                  {child.children.map(
                                                    (leaf) => (
                                                      <Link
                                                        key={leaf.name}
                                                        href={leaf.href}
                                                        onClick={() =>
                                                          setDesktopMegaOpen(
                                                            false,
                                                          )
                                                        }
                                                        className='rounded bg-white px-1.5 py-0.5 text-[11px] text-gray-600 ring-1 ring-gray-200 hover:text-[#0B1F3A]'
                                                      >
                                                        {leaf.name}
                                                      </Link>
                                                    ),
                                                  )}
                                                </div>
                                              )}
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className='flex h-full flex-col justify-between rounded-lg bg-[#FAFBFD] p-5'>
                            <div>
                              <h3 className='text-base font-semibold text-[#0B1F3A]'>
                                {activeSubmenuNode?.name}
                              </h3>
                              <p className='mt-1 text-sm text-gray-600'>
                                Browse export-ready{' '}
                                {activeSubmenuNode?.name?.toLowerCase()} from
                                Abdus ImpeX.
                              </p>
                            </div>
                            <Link
                              href={activeSubmenuNode?.href || '/products'}
                              onClick={() => setDesktopMegaOpen(false)}
                              className='mt-4 inline-flex w-fit items-center gap-2 rounded-md bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#16345e]'
                            >
                              Explore {activeSubmenuNode?.name}
                              <ArrowRight className='h-4 w-4' />
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className='inline-flex items-center text-sm font-semibold whitespace-nowrap text-gray-700 transition-colors hover:text-[#0B1F3A]'
              >
                {link.label}
              </Link>
            ),
          )}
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
                  className='inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-gray-700 transition hover:text-[#0B1F3A]'
                >
                  <Person className='h-4 w-4' />
                  Dashboard
                </Link>
              )}
            </>
          ) : (
            <Link
              href='/auth/signin'
              className='inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-gray-700 transition hover:text-[#0B1F3A]'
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
            {navLinks.map((link) =>
              link.submenus ? (
                <div key={link.label} className='border-b border-gray-100'>
                  <div className='flex items-center justify-between py-3'>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className='text-sm font-semibold text-gray-700 transition hover:text-[#0B1F3A] sm:text-base'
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
                      {link.submenus.map((sub) =>
                        sub.children?.length ? (
                          <div key={sub.name}>
                            <div className='flex items-center justify-between py-1.5'>
                              <Link
                                href={sub.href}
                                onClick={closeMenu}
                                className='text-sm font-semibold text-gray-700'
                              >
                                {sub.name}
                              </Link>
                              <button
                                type='button'
                                onClick={() =>
                                  setMobileGarmentsOpen((prev) => !prev)
                                }
                                className='rounded px-2 py-0.5 text-xs text-gray-600 hover:bg-gray-100'
                              >
                                {mobileGarmentsOpen ? 'Hide' : 'Expand'}
                              </button>
                            </div>

                            {mobileGarmentsOpen && (
                              <div className='mt-1 space-y-2 border-l border-gray-200 pl-3'>
                                <div className='flex flex-wrap gap-1.5'>
                                  {sub.children.map((aud) => (
                                    <button
                                      key={aud.name}
                                      type='button'
                                      onClick={() =>
                                        setMobileAudience(aud.name)
                                      }
                                      className={`rounded px-2.5 py-1 text-xs font-medium ${
                                        mobileAudience === aud.name
                                          ? 'bg-[#0B1F3A] text-white'
                                          : 'bg-gray-100 text-gray-700'
                                      }`}
                                    >
                                      {aud.name}
                                    </button>
                                  ))}
                                </div>

                                <div className='space-y-2'>
                                  {mobileAudienceNode?.children?.map(
                                    (group) => (
                                      <div key={group.name}>
                                        <Link
                                          href={group.href}
                                          onClick={closeMenu}
                                          className='block text-xs font-semibold text-[#0B1F3A]'
                                        >
                                          {group.name}
                                        </Link>
                                        {group.children?.map((child) => (
                                          <div
                                            key={child.name}
                                            className='mt-0.5 ml-2'
                                          >
                                            <Link
                                              href={child.href}
                                              onClick={closeMenu}
                                              className='block text-xs text-gray-600'
                                            >
                                              - {child.name}
                                            </Link>
                                          </div>
                                        ))}
                                      </div>
                                    ),
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            onClick={closeMenu}
                            className='rounded-md py-1.5 text-sm font-medium text-gray-600 transition hover:text-[#0B1F3A]'
                          >
                            {sub.name}
                          </Link>
                        ),
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className='border-b border-gray-100 py-3 text-sm font-semibold text-gray-700 transition hover:text-[#0B1F3A] sm:text-base'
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
                {userDashboardHref && (
                  <Link
                    href={userDashboardHref}
                    onClick={closeMenu}
                    className='flex items-center gap-2 border-b border-gray-100 py-3 text-sm font-semibold text-gray-700 hover:text-[#0B1F3A]'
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
                  className='flex items-center gap-2 border-b border-gray-100 py-3 text-sm font-semibold text-gray-700 hover:text-[#0B1F3A]'
                >
                  <Person className='h-4 w-4' />
                  Sign In
                </Link>
                <Link
                  href='/auth/signup'
                  onClick={closeMenu}
                  className='border-b border-gray-100 py-3 text-sm font-semibold text-[#0B1F3A]'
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
