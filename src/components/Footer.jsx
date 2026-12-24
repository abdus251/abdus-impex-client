'use client'

import Link from 'next/link'
import Image from 'next/image'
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
  'group inline-flex items-center gap-2 text-sm text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-[#D4A63C] sm:text-base'

const iconStyle = 'h-5 w-5 shrink-0 text-[#D4A63C]'

export default function Footer() {
  return (
    <footer className='relative overflow-hidden bg-[#071426] text-slate-300 print:hidden'>
      {/* Decorative background */}
      <div className='pointer-events-none absolute top-20 -right-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]' />
      <div className='pointer-events-none absolute bottom-0 -left-40 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]' />

      {/* Newsletter / CTA */}
      <section className='relative border-b border-white/10'>
        <div className='mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8'>
          <div className='relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#102b4c] via-[#10345e] to-[#075985] p-6 sm:p-8 md:p-10 lg:p-12'>
            <div className='pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full border border-white/10' />
            <div className='pointer-events-none absolute -top-12 -right-8 h-56 w-56 rounded-full border border-white/10' />

            <div className='relative grid items-center gap-8 lg:grid-cols-2 lg:gap-10'>
              <div>
                <span className='mb-4 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[2px] text-sky-200 uppercase sm:px-4 sm:py-2 sm:text-xs'>
                  <Globe className='h-4 w-4 shrink-0' />
                  Global Trade Partnership
                </span>

                <h2 className='max-w-xl text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl md:text-4xl'>
                  Let&apos;s Build Your
                  <span className='block text-[#E5BC62]'>
                    Global Trade Future.
                  </span>
                </h2>

                <p className='mt-3 max-w-lg text-sm leading-relaxed text-blue-100/75 sm:mt-4 sm:text-base md:text-lg'>
                  Looking for reliable agricultural and textile sourcing from
                  Bangladesh? Let&apos;s discuss your next business opportunity.
                </p>
              </div>

              <div className='lg:justify-self-end'>
                <Link
                  href='/request-quote'
                  className='group inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-white px-5 py-3.5 text-sm font-bold text-[#0b2745] shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-sky-100 sm:w-auto sm:px-7 sm:py-4 sm:text-base lg:text-lg'
                >
                  Request a Business Quote
                  <ArrowRight className='h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5' />
                </Link>

                <p className='mt-3 text-center text-xs text-blue-100/65 sm:mt-4 sm:text-sm md:text-base lg:text-left'>
                  Tell us what you need. We&apos;ll discuss your requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <div className='relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:px-8'>
        {/* Company */}
        <div className='sm:col-span-2 lg:col-span-4'>
          {/* LOGO */}
          <Link href='/' className='inline-flex items-center'>
            <Image
              src='/images/abdus-impeX-global-trade-logo-white.png'
              alt='Abdus ImpeX Global Trade'
              width={440}
              height={140}
              priority
              sizes='(max-width: 640px) 200px, (max-width: 1024px) 240px, 280px'
              className='h-auto w-[200px] max-w-full object-contain sm:w-[240px] lg:w-[280px]'
            />
          </Link>

          <p className='mt-4 max-w-sm text-sm leading-relaxed text-slate-400 sm:text-base'>
            Abdus ImpeX is a Bangladesh-based international trading business
            focused on agricultural and textile products. We connect global
            buyers with sourcing opportunities and professional trade support.
          </p>

          <div className='mt-6 flex items-center gap-3'>
            <a
              href='https://www.facebook.com/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Facebook'
              className='flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl leading-none font-bold text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-[#D4A63C] hover:text-white sm:h-12 sm:w-12'
            >
              f
            </a>

            <a
              href='https://www.linkedin.com/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='LinkedIn'
              className='flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg leading-none font-bold tracking-tight text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-[#D4A63C] hover:text-white sm:h-12 sm:w-12'
            >
              in
            </a>

            <a
              href='https://www.instagram.com/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Instagram'
              className='flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-2xl leading-none text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-[#D4A63C] hover:text-white sm:h-12 sm:w-12'
            >
              ◎
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className='lg:col-span-2'>
          <h3 className='mb-5 text-sm font-bold tracking-[2px] text-white uppercase sm:mb-6 sm:text-base'>
            Company
          </h3>

          <ul className='space-y-3 sm:space-y-3.5'>
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className={linkStyle}>
                  <span className='h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A63C] opacity-0 transition-opacity group-hover:opacity-100' />
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Products & Buyer Support */}
        <div className='lg:col-span-3'>
          <h3 className='mb-5 flex items-center gap-2 text-sm font-bold tracking-[2px] text-white uppercase sm:mb-6 sm:text-base'>
            <Box className='h-4 w-4 text-[#D4A63C] sm:h-5 sm:w-5' />
            Our Products
          </h3>

          <ul className='space-y-3 sm:space-y-3.5'>
            {productLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className={linkStyle}>
                  <span className='h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A63C] opacity-0 transition-opacity group-hover:opacity-100' />
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>

          <h3 className='mt-8 mb-5 flex items-center gap-2 text-sm font-bold tracking-[2px] text-white uppercase sm:mt-10 sm:mb-6 sm:text-base'>
            <Person className='h-4 w-4 text-[#D4A63C] sm:h-5 sm:w-5' />
            Buyer Support
          </h3>

          <ul className='space-y-3 sm:space-y-3.5'>
            {buyerLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className={linkStyle}>
                  <span className='h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A63C] opacity-0 transition-opacity group-hover:opacity-100' />
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className='sm:col-span-2 lg:col-span-3'>
          <h3 className='mb-5 text-sm font-bold tracking-[2px] text-white uppercase sm:mb-6 sm:text-base'>
            Get In Touch
          </h3>

          <ul className='space-y-5'>
            <li className='flex items-start gap-3.5'>
              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4A63C]/20 bg-sky-400/10 sm:h-11 sm:w-11'>
                <GeoPin className={iconStyle} />
              </div>

              <div>
                <p className='text-[11px] font-semibold tracking-wider text-slate-400 uppercase sm:text-xs'>
                  Location
                </p>
                <p className='mt-0.5 text-sm leading-6 text-slate-200 sm:text-base'>
                  Bangladesh
                </p>
              </div>
            </li>

            <li className='flex items-start gap-3.5'>
              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4A63C]/20 bg-sky-400/10 sm:h-11 sm:w-11'>
                <Envelope className={iconStyle} />
              </div>

              <div>
                <p className='text-[11px] font-semibold tracking-wider text-slate-400 uppercase sm:text-xs'>
                  Email
                </p>
                <a
                  href='mailto:info@abdusimpex.com'
                  className='mt-0.5 block break-all text-sm text-slate-200 transition-colors hover:text-[#D4A63C] sm:text-base'
                >
                  info@abdusimpex.com
                </a>
              </div>
            </li>

            <li className='flex items-start gap-3.5'>
              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4A63C]/20 bg-sky-400/10 sm:h-11 sm:w-11'>
                <span className='text-lg text-[#D4A63C] sm:text-xl'>☎</span>
              </div>

              <div>
                <p className='text-[11px] font-semibold tracking-wider text-slate-400 uppercase sm:text-xs'>
                  Phone
                </p>
                <a
                  href='tel:+8801913475179'
                  className='mt-0.5 block text-sm text-slate-200 transition-colors hover:text-[#D4A63C] sm:text-base'
                >
                  +8801913475179
                </a>
              </div>
            </li>
          </ul>

          <Link
            href='/contact'
            className='group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#D4A63C] transition-colors hover:text-[#E5BC62] sm:text-base'
          >
            Contact Our Team
            <ArrowRight className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5' />
          </Link>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className='relative border-t border-white/10'>
        <div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:px-6 md:flex-row lg:px-8'>
          <p className='text-xs text-slate-400 sm:text-sm'>
            © {new Date().getFullYear()} Abdus ImpeX. All rights reserved.
          </p>

          <div className='flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-400 sm:text-sm'>
            <Link
              href='/privacy-policy'
              className='transition-colors hover:text-[#D4A63C]'
            >
              Privacy Policy
            </Link>

            <Link
              href='/terms-and-conditions'
              className='transition-colors hover:text-[#D4A63C]'
            >
              Terms &amp; Conditions
            </Link>

            <Link
              href='/refund-policy'
              className='transition-colors hover:text-[#D4A63C]'
            >
              Refund Policy
            </Link>
          </div>

          <p className='flex items-center gap-2 text-xs font-medium text-slate-400 sm:text-sm'>
            <Globe className='h-4 w-4 text-[#D4A63C]' />
            Made in Bangladesh
          </p>
        </div>
      </div>
    </footer>
  )
}
