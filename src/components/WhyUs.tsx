'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TrendingUp, Eye, MessageCircle, Unlock, Database, RefreshCw } from 'lucide-react'

const FEATURES = [
  {
    icon: TrendingUp,
    title: 'ROI Focused',
    description:
      "Every decision we make is tied to your bottom line. We don't optimize for vanity metrics — we optimize for revenue.",
    color: '#22C55E',
    bg: '#F0FDF4',
  },
  {
    icon: Eye,
    title: 'Transparent Reporting',
    description:
      'Real-time access to your campaign data. Monthly video walkthroughs. Zero jargon. You always know exactly what your money is doing.',
    color: '#4285F4',
    bg: '#EBF3FE',
  },
  {
    icon: MessageCircle,
    title: 'Fast Communication',
    description:
      'You get a direct line to your account manager. We respond within 2 business hours — not 2 business days.',
    color: '#F59E0B',
    bg: '#FFFBEB',
  },
  {
    icon: Unlock,
    title: 'No Long-Term Contracts',
    description:
      "We earn your business every single month. Month-to-month agreements only — because we're confident in the results we deliver.",
    color: '#EF4444',
    bg: '#FEF2F2',
  },
  {
    icon: Database,
    title: 'Data-Driven Decisions',
    description:
      'Every campaign change is backed by data, not guesswork. A/B testing, statistical analysis, and continuous experimentation.',
    color: '#8B5CF6',
    bg: '#F5F3FF',
  },
  {
    icon: RefreshCw,
    title: 'Continuous Optimization',
    description:
      'We review campaigns weekly, not monthly. Bid adjustments, ad testing, and keyword refinement happen constantly.',
    color: '#06B6D4',
    bg: '#ECFEFF',
  },
]

export default function WhyUs() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="why-us" className="section-pad" style={{ background: 'linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)' }}>
      <div className="container-xl" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: text ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-g-blue-light text-g-blue text-sm font-semibold rounded-full mb-6">
                Why Choose Us
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-6 tracking-tight leading-tight">
                We're Not Your Average{' '}
                <span className="gradient-text-blue">Google Ads Agency</span>
              </h2>
              <p className="text-navy-500 text-lg leading-relaxed mb-8">
                Most agencies treat your account like a set-it-and-forget-it subscription.
                We treat it like our own business — because when you grow, we grow.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '100+', label: 'Campaigns managed' },
                  { value: '6.2×', label: 'Average ROAS' },
                  { value: '<2hr', label: 'Response time' },
                  { value: '0', label: 'Long-term contracts' },
                ].map((s) => (
                  <div key={s.label} className="bg-white rounded-2xl p-5 shadow-card border border-navy-100">
                    <div className="text-3xl font-extrabold text-navy-900 mb-1">{s.value}</div>
                    <div className="text-navy-400 text-sm font-medium">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Right: feature cards ── */}
          <div className="grid gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-white rounded-2xl p-5 border border-navy-100 shadow-card hover:shadow-card-lg hover:-translate-y-0.5 transition-all duration-300 flex items-start gap-4"
              >
                <div
                  className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                  style={{ backgroundColor: f.bg }}
                >
                  <f.icon size={18} style={{ color: f.color }} />
                </div>
                <div>
                  <h3 className="text-navy-900 font-bold text-sm mb-1">{f.title}</h3>
                  <p className="text-navy-500 text-sm leading-relaxed">{f.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
