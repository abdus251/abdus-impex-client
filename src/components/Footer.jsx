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
import Image from 'next/image'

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
  'group inline-flex items-center gap-2 text-sm text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-[#D4A63C]'

const iconStyle = 'h-5 w-5 shrink-0 text-[#D4A63C]'

export default function Footer() {
  return (
    <footer className='print:hidden relative overflow-hidden bg-[#071426] text-slate-300'>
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
                  <span className='block text-[#E5BC62]'>
                    Global Trade Future.
                  </span>
                </h2>

                <p className='mt-4 max-w-lg text-lg md:text-xl leading-6 text-blue-100/75'>
                  Looking for reliable agricultural and textile sourcing from
                  Bangladesh? Let's discuss your next business opportunity.
                </p>
              </div>

              <div className='lg:justify-self-end'>
                <Link
                  href='/request-quote'
                  className='group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-white px-7 py-4 text-lg md:text-2xl font-bold text-[#0b2745] shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-sky-100 sm:w-auto'
                >
                  Request a Business Quote
                  <ArrowRight className='h-5 w-5 transition-transform duration-300 group-hover:translate-x-1' />
                </Link>

                <p className='mt-4 text-center text-lg md:text-xl text-blue-100/60 lg:text-left'>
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
          {/* LOGO */}
          <Link href='/' className='inline-flex items-center'>
            <Image
              src='/images/abdus-impeX-global-trade-logo-white.png'
              alt='Abdus ImpeX Global Trade'
              width={440}
              height={140}
              priority
              sizes='(max-width: 640px) 240px, (max-width: 1024px) 320px, 380px'
              className='!h-auto !w-[240px] max-w-none object-contain sm:!w-[320px] lg:!w-[380px]'
            />
          </Link>

          <p className=' max-w-sm text-base md:text-lg leading-8 text-slate-400'>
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
              className='flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-3xl leading-none font-bold text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-[#D4A63C] hover:text-white'
            >
              f
            </a>

            <a
              href='https://www.linkedin.com/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='LinkedIn'
              className='flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-2xl leading-none font-bold tracking-tight text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-[#D4A63C] hover:text-white'
            >
              in
            </a>

            <a
              href='https://www.instagram.com/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Instagram'
              className='flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-4xl leading-none text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-[#D4A63C] hover:text-white'
            >
              ◎
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className='lg:col-span-2'>
          <h3 className='mb-7 text-base font-bold uppercase tracking-[2px] text-white'>
            Company
          </h3>

          <ul className='space-y-4'>
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`group inline-flex items-center gap-2 ${linkStyle} !text-lg md:!text-base`}
                >
                  <span className='h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A63C] opacity-0 transition-opacity group-hover:opacity-100' />
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Products */}
        <div className='lg:col-span-3'>
          <h3 className='mb-7 flex items-center gap-2 text-base font-bold uppercase tracking-[2px] text-white'>
            <Box className='h-5 w-5 text-[#D4A63C]' />
            Our Products
          </h3>

          <ul className='space-y-4'>
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`group inline-flex items-center gap-2 ${linkStyle} !text-lg md:!text-base`}
                >
                  <span className='h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A63C] opacity-0 transition-opacity group-hover:opacity-100' />
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>

          <h3 className='mb-6 mt-10 flex items-center gap-2 text-base font-bold uppercase tracking-[2px] text-white'>
            <Person className='h-5 w-5 text-[#D4A63C]' />
            Buyer Support
          </h3>

          <ul className='space-y-4'>
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`group inline-flex items-center gap-2 ${linkStyle} !text-sm md:!text-base`}
                >
                  <span className='h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A63C] opacity-0 transition-opacity group-hover:opacity-100' />
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className='lg:col-span-3'>
          <h3 className='mb-7 text-base font-bold uppercase tracking-[2px] text-white'>
            Get In Touch
          </h3>

          <ul className='space-y-6'>
            <li className='flex items-start gap-4'>
              <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D4A63C]/20 bg-sky-400/10'>
                <GeoPin className={iconStyle} />
              </div>

              <div>
                <p className='text-xs font-semibold uppercase tracking-wider text-slate-400'>
                  Location
                </p>
                <p className='mt-1 text-base leading-6 text-slate-200'>
                  Bangladesh
                </p>
              </div>
            </li>

            <li className='flex items-start gap-4'>
              <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D4A63C]/20 bg-sky-400/10'>
                <Envelope className={iconStyle} />
              </div>

              <div>
                <p className='text-xs font-semibold uppercase tracking-wider text-slate-400'>
                  Email
                </p>
                <a
                  href='mailto:info@abdusimpex.com'
                  className='mt-1 block break-all text-base text-slate-200 transition-colors hover:text-[#D4A63C]'
                >
                  info@abdusimpex.com
                </a>
              </div>
            </li>

            <li className='flex items-start gap-4'>
              <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D4A63C]/20 bg-sky-400/10'>
                <span className='text-xl text-[#D4A63C]'>☎</span>
              </div>

              <div>
                <p className='text-xs font-semibold uppercase tracking-wider text-slate-400'>
                  Phone
                </p>
                <a
                  href='tel:+8801913475179'
                  className='mt-1 block text-base text-slate-200 transition-colors hover:text-[#D4A63C]'
                >
                  +8801913475179
                </a>
              </div>
            </li>
          </ul>

          <Link
            href='/contact'
            className='group mt-8 inline-flex items-center gap-2 text-base font-semibold text-[#D4A63C] transition-colors hover:text-[#E5BC62]'
          >
            Contact Our Team
            <ArrowRight className='h-5 w-5 transition-transform duration-300 group-hover:translate-x-1' />
          </Link>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className='relative border-t border-white/10'>
        <div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 text-center md:flex-row lg:px-8'>
          <p className='text-base text-slate-400'>
            © {new Date().getFullYear()} Abdus ImpeX. All rights reserved.
          </p>

          <div className='flex flex-wrap justify-center gap-x-7 gap-y-3 text-base text-slate-300'>
            <Link
              href='/privacy-policy'
              className='transition-colors hover:text-[#D4A63C] text-base text-slate-400'
            >
              Privacy Policy
            </Link>

            <Link
              href='/terms-and-conditions'
              className='transition-colors hover:text-[#D4A63C] text-base text-slate-400'
            >
              Terms & Conditions
            </Link>

            <Link
              href='/refund-policy'
              className='transition-colors hover:text-[#D4A63C] text-base text-slate-400'
            >
              Refund Policy
            </Link>
          </div>

          <p className='flex items-center gap-2 text-base font-medium text-slate-400'>
            <Globe className='h-5 w-5 text-[#D4A63C]' />
            Made in Bangladesh
          </p>
        </div>
      </div>
    </footer>
  )
}
