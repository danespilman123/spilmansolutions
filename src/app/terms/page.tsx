import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Spilman Solutions Google Ads management services.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-hero-gradient py-16">
        <div className="container-xl">
          <h1 className="text-3xl font-extrabold text-white mb-2">Terms of Service</h1>
          <p className="text-white/60 text-sm">Last updated: June 26, 2026</p>
        </div>
      </div>
      <div className="container-xl py-16 max-w-3xl">
        <div className="space-y-8">
          {[
            {
              title: 'Services',
              body: 'Spilman Solutions provides Google Ads management and related digital marketing consulting services. The scope of services will be defined in a separate service agreement.',
            },
            {
              title: 'Payment',
              body: 'Management fees are billed monthly in advance. Ad spend is billed directly to the client\'s Google Ads account. Spilman Solutions does not hold client ad spend funds.',
            },
            {
              title: 'Month-to-Month Agreement',
              body: 'Our services are provided on a month-to-month basis. Either party may terminate the agreement with 30 days written notice. No long-term contracts or early termination fees.',
            },
            {
              title: 'Account Ownership',
              body: 'The client retains 100% ownership of their Google Ads account and all associated data at all times. Spilman Solutions operates as a manager only.',
            },
            {
              title: 'Results Disclaimer',
              body: 'While we strive to deliver excellent results, Spilman Solutions cannot guarantee specific outcomes as Google Ads performance depends on many external factors including market competition, ad budget, and business seasonality.',
            },
            {
              title: 'Intellectual Property',
              body: 'Ad copy, landing page recommendations, and strategies created by Spilman Solutions become the property of the client upon full payment of applicable fees.',
            },
            {
              title: 'Contact',
              body: 'For questions about these terms, contact us at danespilm87@gmail.com.',
            },
          ].map(s => (
            <div key={s.title}>
              <h2 className="text-xl font-bold text-navy-900 mb-2">{s.title}</h2>
              <p className="text-navy-500 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <Link href="/" className="inline-flex items-center gap-2 text-g-blue font-semibold hover:underline text-sm">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
