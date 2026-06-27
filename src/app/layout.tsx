import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://spilmansolutions.com'),
  title: {
    default: 'Spilman Solutions | Google Ads Management for Local Businesses',
    template: '%s | Spilman Solutions',
  },
  description:
    'Spilman Solutions helps local businesses generate more calls, leads, and customers through expertly managed Google Ads campaigns. ROI-focused, transparent, no long-term contracts.',
  keywords: [
    'Google Ads management',
    'Google Ads agency',
    'PPC management',
    'local business advertising',
    'Google Ads Kansas City',
    'search campaign management',
    'paid search advertising',
    'lead generation',
    'conversion tracking',
  ],
  authors: [{ name: 'Spilman Solutions' }],
  creator: 'Spilman Solutions',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://spilmansolutions.com',
    siteName: 'Spilman Solutions',
    title: 'Spilman Solutions | Google Ads Management',
    description:
      'Turn every click into revenue. Expert Google Ads management for local businesses.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Spilman Solutions – Google Ads Management',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Spilman Solutions | Google Ads Management',
    description:
      'Turn every click into revenue. Expert Google Ads management for local businesses.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: 'https://spilmansolutions.com',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Spilman Solutions',
  description:
    'Google Ads management agency helping local businesses generate more leads and customers.',
  url: 'https://spilmansolutions.com',
  telephone: '+19133701179',
  email: 'danespilm87@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'KS',
    addressCountry: 'US',
  },
  serviceArea: {
    '@type': 'AdministrativeArea',
    name: 'United States',
  },
  priceRange: '$$',
  sameAs: [],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Google Ads Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Google Ads Management' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Search Campaigns' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Conversion Tracking' } },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#0F172A" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
