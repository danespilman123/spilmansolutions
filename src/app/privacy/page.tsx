import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Spilman Solutions Google Ads management services.',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-hero-gradient py-16">
        <div className="container-xl">
          <h1 className="text-3xl font-extrabold text-white mb-2">Privacy Policy</h1>
          <p className="text-white/60 text-sm">Last updated: June 26, 2026</p>
        </div>
      </div>

      {/* Content */}
      <div className="container-xl py-16 max-w-3xl">
        <div className="prose prose-slate max-w-none space-y-8">
          {[
            {
              title: 'Information We Collect',
              body: 'We collect information you provide directly to us, such as when you fill out our contact form, including your name, business name, email address, phone number, and information about your advertising budget and business goals.',
            },
            {
              title: 'How We Use Your Information',
              body: 'We use the information we collect to respond to your inquiries, provide Google Ads management services, communicate with you about your campaigns, and improve our services. We do not sell your personal information to third parties.',
            },
            {
              title: 'Information Sharing',
              body: 'We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. We may share information with trusted third parties who assist us in operating our website and conducting our business, provided those parties agree to keep this information confidential.',
            },
            {
              title: 'Google Ads & Analytics',
              body: 'When managing your Google Ads campaigns, we will have access to your Google Ads account data, which is governed by Google\'s own privacy policy and terms of service. We use this data solely to manage and optimize your campaigns.',
            },
            {
              title: 'Data Security',
              body: 'We implement industry-standard security measures to protect your personal information. However, no method of transmission over the internet or electronic storage is 100% secure.',
            },
            {
              title: 'Contact Us',
              body: 'If you have questions about this Privacy Policy, please contact us at danespilm87@gmail.com or (913) 370-1179.',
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
