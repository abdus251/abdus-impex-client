'use client'

import Link from 'next/link'

import {
  Globe,
  Envelope,
  GeoPin,
  ArrowRight,
  Box,
  Person,
} from '@gravity-ui/icons'

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Our Products', href: '/products' },
  { name: 'Our Services', href: '/services' },
  { name: 'Contact Us', href: '/contact' },
  { name: 'Request a Quote', href: '/request-quote' },
]

const productLinks = [
  { name: 'Agricultural Products', href: '/products/agriculture' },
  { name: 'Textile Products', href: '/products/textile' },
  { name: 'Explore All Products', href: '/products' },
]

const buyerLinks = [
  { name: 'Buyer Login', href: '/login' },
  { name: 'Create Account', href: '/register' },
  { name: 'My Orders', href: '/importer/dashboard/orders' },
]

const linkStyle =
  'group inline-flex items-center gap-2 text-sm text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-sky-400'

const iconStyle = 'h-5 w-5 shrink-0 text-sky-400'

export default function Footer() {
  return (
    <footer className='relative overflow-hidden bg-[#071426] text-slate-300'>
      {/* Decorative background */}
      <div className='pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]' />
      <div className='pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]' />

      {/* Newsletter / CTA */}
      <section className='relative border-b border-white/10'>
        <div className='mx-auto max-w-7xl px-5 py-16 lg:px-8'>
          <div className='relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#102b4c] via-[#10345e] to-[#075985] p-8 md:p-12'>
            <div className='pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/10' />
            <div className='pointer-events-none absolute -right-8 -top-12 h-56 w-56 rounded-full border border-white/10' />

            <div className='relative grid items-center gap-10 lg:grid-cols-2'>
              <div>
                <span className='mb-4 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-sky-200'>
                  <Globe className='h-4 w-4' />
                  Global Trade Partnership
                </span>

                <h2 className='max-w-xl text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl'>
                  Let's Build Your
                  <span className='block text-sky-300'>
                    Global Trade Future.
                  </span>
                </h2>

                <p className='mt-4 max-w-lg text-sm leading-7 text-blue-100/75 md:text-base'>
                  Looking for reliable agricultural and textile sourcing from
                  Bangladesh? Let's discuss your next business opportunity.
                </p>
              </div>

              <div className='lg:justify-self-end'>
                <Link
                  href='/request-quote'
                  className='group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-white px-7 py-4 text-sm font-bold text-[#0b2745] shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-sky-100 sm:w-auto'
                >
                  Request a Business Quote
                  <ArrowRight className='h-5 w-5 transition-transform duration-300 group-hover:translate-x-1' />
                </Link>

                <p className='mt-4 text-center text-xs text-blue-100/60 lg:text-left'>
                  Tell us what you need. We'll discuss your requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <div className='relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:px-8'>
        {/* Company */}
        <div className='lg:col-span-4'>
          <Link href='/' className='group inline-flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-700 text-white shadow-lg shadow-blue-900/30 transition-transform duration-300 group-hover:rotate-6'>
              <Globe className='h-7 w-7' />
            </div>

            <div>
              <h2 className='text-2xl font-extrabold tracking-tight text-white'>
                Abdus <span className='text-sky-400'>ImpeX</span>
              </h2>
              <p className='mt-0.5 text-[10px] font-semibold uppercase tracking-[3px] text-slate-400'>
                Import & Export
              </p>
            </div>
          </Link>

          <p className='mt-7 max-w-sm text-sm leading-7 text-slate-400'>
            Abdus ImpeX is a Bangladesh-based international trading business
            focused on agricultural and textile products. We connect global
            buyers with sourcing opportunities and professional trade support.
          </p>

          <div className='mt-7 flex items-center gap-3'>
            <a
              href='https://www.facebook.com/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Facebook'
              className='flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sm font-bold text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-sky-500 hover:text-white'
            >
              f
            </a>

            <a
              href='https://www.linkedin.com/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='LinkedIn'
              className='flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-xs font-bold text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-sky-500 hover:text-white'
            >
              in
            </a>

            <a
              href='https://www.instagram.com/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Instagram'
              className='flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-lg text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-sky-500 hover:text-white'
            >
              ◎
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className='lg:col-span-2'>
          <h3 className='mb-7 text-sm font-bold uppercase tracking-[2px] text-white'>
            Company
          </h3>

          <ul className='space-y-4'>
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className={linkStyle}>
                  <span className='h-1 w-1 rounded-full bg-sky-500 opacity-0 transition-opacity group-hover:opacity-100' />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Products */}
        <div className='lg:col-span-3'>
          <h3 className='mb-7 flex items-center gap-2 text-sm font-bold uppercase tracking-[2px] text-white'>
            <Box className='h-5 w-5 text-sky-400' />
            Our Products
          </h3>

          <ul className='space-y-4'>
            {productLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className={linkStyle}>
                  <span className='h-1 w-1 rounded-full bg-sky-500 opacity-0 transition-opacity group-hover:opacity-100' />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <h3 className='mb-6 mt-10 flex items-center gap-2 text-sm font-bold uppercase tracking-[2px] text-white'>
            <Person className='h-5 w-5 text-sky-400' />
            Buyer Support
          </h3>

          <ul className='space-y-4'>
            {buyerLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className={linkStyle}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className='lg:col-span-3'>
          <h3 className='mb-7 text-sm font-bold uppercase tracking-[2px] text-white'>
            Get In Touch
          </h3>

          <ul className='space-y-6'>
            <li className='flex items-start gap-4'>
              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10'>
                <GeoPin className={iconStyle} />
              </div>

              <div>
                <p className='text-xs font-semibold uppercase tracking-wider text-slate-500'>
                  Location
                </p>
                <p className='mt-1 text-sm leading-6 text-slate-300'>
                  Bangladesh
                </p>
              </div>
            </li>

            <li className='flex items-start gap-4'>
              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10'>
                <Envelope className={iconStyle} />
              </div>

              <div>
                <p className='text-xs font-semibold uppercase tracking-wider text-slate-500'>
                  Email
                </p>
                <a
                  href='mailto:hello@yourdomain.com'
                  className='mt-1 block break-all text-sm text-slate-300 transition-colors hover:text-sky-400'
                >
                  hello@yourdomain.com
                </a>
              </div>
            </li>

            <li className='flex items-start gap-4'>
              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10'>
                <span className='text-lg text-sky-400'>☎</span>
              </div>

              <div>
                <p className='text-xs font-semibold uppercase tracking-wider text-slate-500'>
                  Phone
                </p>
                <a
                  href='tel:+8801000000000'
                  className='mt-1 block text-sm text-slate-300 transition-colors hover:text-sky-400'
                >
                  +880 1XXXXXXXXX
                </a>
              </div>
            </li>
          </ul>

          <Link
            href='/contact'
            className='group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300'
          >
            Contact Our Team
            <ArrowRight className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-1' />
          </Link>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className='relative border-t border-white/10'>
        <div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 text-center md:flex-row lg:px-8'>
          <p className='text-xs text-slate-500'>
            © {new Date().getFullYear()} Abdus ImpeX. All rights reserved.
          </p>

          <div className='flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-slate-500'>
            <Link
              href='/privacy-policy'
              className='transition-colors hover:text-sky-400'
            >
              Privacy Policy
            </Link>

            <Link
              href='/terms-and-conditions'
              className='transition-colors hover:text-sky-400'
            >
              Terms & Conditions
            </Link>

            <Link
              href='/refund-policy'
              className='transition-colors hover:text-sky-400'
            >
              Refund Policy
            </Link>
          </div>

          <p className='flex items-center gap-2 text-xs font-medium text-slate-500'>
            <Globe className='h-4 w-4 text-sky-500' />
            Made in Bangladesh
          </p>
        </div>
      </div>
    </footer>
  )
}
