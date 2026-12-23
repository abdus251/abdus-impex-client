import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata = {
  metadataBase: new URL('https://www.abdusimpex.com'),

  title: {
    default: 'Abdus ImpeX | Bangladesh Import Export Company',
    template: '%s | Abdus ImpeX',
  },

  description:
    'Abdus ImpeX is a Bangladesh-based import-export company specializing in agricultural products, garments, textiles, jute products and global sourcing solutions.',

  applicationName: 'Abdus ImpeX',

  keywords: [
    'Abdus ImpeX',
    'Abdus ImpeX Bangladesh',
    'Bangladesh Import Export Company',
    'Bangladeshi Agricultural Products',
    'Jute Products Exporter',
    'Garments Exporter Bangladesh',
    'Textile Export Bangladesh',
    'Global Sourcing Bangladesh',
  ],

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'Abdus ImpeX | Bangladesh Import Export Company',
    description: 'Connecting Bangladesh to the World Through Global Trade.',
    url: 'https://www.abdusimpex.com',
    siteName: 'Abdus ImpeX',
    locale: 'en_US',
    type: 'website',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#0f172a',
}
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Abdus ImpeX',
  url: 'https://www.abdusimpex.com',
  description:
    'Bangladesh-based import-export trading house specializing in agricultural products, garments, textiles, jute products, and global sourcing.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '82, Kalabag, Bandar-1410',
    addressLocality: 'Narayanganj',
    addressCountry: 'BD',
  },
  sameAs: [
    // আপনার তৈরি করা আসল প্রোফাইল লিংকগুলো এখানে রাখুন:
    'https://www.facebook.com/abdusimpex',
    'https://www.linkedin.com/company/abdusimpex',
  ],
}

export default function RootLayout({ children }) {
  return (
    <html
      lang='en'
      data-scroll-behavior='smooth'
      suppressHydrationWarning
      data-theme='dark'
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className='min-h-full flex flex-col overflow-x-hidden text-base'>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Navbar />
        <main className='flex-1'>{children}</main>
        <Footer />
      </body>
      {/* <body className='min-h-full flex flex-col'>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body> */}
    </html>
  )
}
