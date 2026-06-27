'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Search, Zap, Monitor, Phone, ShoppingBag, MapPin,
  Globe, BarChart3, Target, Users, FileText, TrendingUp,
} from 'lucide-react'

const SERVICES = [
  {
    icon: Search,
    title: 'Search Campaigns',
    description: 'Capture high-intent buyers at the exact moment they search for your services with precision-targeted text ads.',
    color: '#4285F4',
    bg: '#EBF3FE',
  },
  {
    icon: Zap,
    title: 'Performance Max',
    description: "Google's most powerful campaign type. We harness AI-driven automation across all channels to maximize your results.",
    color: '#F59E0B',
    bg: '#FFFBEB',
  },
  {
    icon: Monitor,
    title: 'Display Advertising',
    description: 'Build brand awareness and retarget warm prospects across millions of websites with visually compelling banner ads.',
    color: '#8B5CF6',
    bg: '#F5F3FF',
  },
  {
    icon: Phone,
    title: 'Call Campaigns',
    description: 'Drive direct phone calls from prospects who are ready to buy. Perfect for service-based local businesses.',
    color: '#22C55E',
    bg: '#F0FDF4',
  },
  {
    icon: ShoppingBag,
    title: 'Shopping Ads',
    description: 'Showcase your products with image-rich shopping ads that appear directly in Google search results.',
    color: '#EF4444',
    bg: '#FEF2F2',
  },
  {
    icon: MapPin,
    title: 'Local Services Ads',
    description: 'Appear at the very top of local search results with Google-guaranteed badges that drive qualified leads.',
    color: '#06B6D4',
    bg: '#ECFEFF',
  },
  {
    icon: Globe,
    title: 'Landing Page Optimization',
    description: 'Your ads are only as good as the page they lead to. We optimize landing pages to maximize conversion rates.',
    color: '#F97316',
    bg: '#FFF7ED',
  },
  {
    icon: BarChart3,
    title: 'Conversion Tracking',
    description: 'Know exactly which ads generate calls, form fills, and purchases. Data-driven decisions start here.',
    color: '#4285F4',
    bg: '#EBF3FE',
  },
  {
    icon: Target,
    title: 'Keyword Research',
    description: "We identify the exact search terms your ideal customers use and build campaigns around what's proven to convert.",
    color: '#22C55E',
    bg: '#F0FDF4',
  },
  {
    icon: Users,
    title: 'Competitor Analysis',
    description: "Understand what's working for your competitors and gain a strategic edge in your market with actionable intelligence.",
    color: '#8B5CF6',
    bg: '#F5F3FF',
  },
  {
    icon: TrendingUp,
    title: 'Monthly Reporting',
    description: 'Crystal-clear monthly reports that show exactly what your investment is generating — no fluff, just results.',
    color: '#EF4444',
    bg: '#FEF2F2',
  },
  {
    icon: FileText,
    title: 'Google Ads Management',
    description: 'Complete end-to-end campaign management. Strategy, setup, daily optimization, and transparent communication.',
    color: '#F59E0B',
    bg: '#FFFBEB',
  },
]

export default function Services() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" className="section-pad bg-white">
      <div className="container-xl" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-g-blue-light text-g-blue text-sm font-semibold rounded-full mb-5">
            <Zap size={14} className="fill-g-blue" />
            Our Services
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4 tracking-tight">
            Everything You Need to{' '}
            <span className="gradient-text-blue">Dominate Google Ads</span>
          </h2>
          <p className="text-navy-500 text-lg leading-relaxed">
            From initial strategy to daily optimization, we handle every aspect of
            your Google Ads presence so you can focus on running your business.
          </p>
        </motion.div>

        {/* Service grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative bg-white rounded-2xl p-6 border border-navy-100 shadow-card hover:shadow-card-lg hover:-translate-y-1 transition-all duration-300 cursor-default"
            >
              {/* Icon */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200"
                style={{ backgroundColor: svc.bg }}
              >
                <svc.icon size={20} style={{ color: svc.color }} />
              </div>

              {/* Content */}
              <h3 className="text-navy-900 font-bold text-base mb-2 group-hover:text-g-blue transition-colors duration-200">
                {svc.title}
              </h3>
              <p className="text-navy-500 text-sm leading-relaxed">
                {svc.description}
              </p>

              {/* Hover accent line */}
              <div
                className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ background: svc.color }}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 bg-hero-gradient rounded-3xl p-8 md:p-12 text-center"
        >
          <h3 className="text-white text-2xl md:text-3xl font-bold mb-3">
            Not sure which service is right for you?
          </h3>
          <p className="text-white/70 mb-6 max-w-lg mx-auto">
            Book a free 30-minute consultation and we'll create a custom strategy built around your business goals.
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-7 py-4 bg-green-gradient text-white font-semibold rounded-2xl shadow-green hover:scale-105 transition-all duration-200"
          >
            Get My Free Strategy Session
          </button>
        </motion.div>
      </div>
    </section>
  )
}
