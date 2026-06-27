'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageSquare, Search, Rocket, LineChart, TrendingUp } from 'lucide-react'

const STEPS = [
  {
    step: '01',
    icon: MessageSquare,
    title: 'Free Consultation',
    description:
      'We start with a 30-minute strategy call to understand your business, goals, budget, and competitive landscape. No pressure, no sales pitch.',
    color: '#4285F4',
    bg: '#EBF3FE',
    duration: 'Day 1',
  },
  {
    step: '02',
    icon: Search,
    title: 'Business Analysis',
    description:
      'Deep dive into your industry, competitors, current ad performance (if any), and target audience. We build your custom strategy roadmap.',
    color: '#8B5CF6',
    bg: '#F5F3FF',
    duration: 'Days 2–5',
  },
  {
    step: '03',
    icon: Rocket,
    title: 'Campaign Setup',
    description:
      'Full campaign build-out: keyword research, ad copywriting, audience targeting, conversion tracking installation, and landing page recommendations.',
    color: '#F59E0B',
    bg: '#FFFBEB',
    duration: 'Days 5–10',
  },
  {
    step: '04',
    icon: LineChart,
    title: 'Optimization',
    description:
      'Continuous weekly optimization: A/B testing ads, refining bids, pruning underperforming keywords, and improving quality scores.',
    color: '#EF4444',
    bg: '#FEF2F2',
    duration: 'Ongoing',
  },
  {
    step: '05',
    icon: TrendingUp,
    title: 'Scale Growth',
    description:
      'Once campaigns are profitable, we identify opportunities to scale your budget, expand to new channels, and compound your results.',
    color: '#22C55E',
    bg: '#F0FDF4',
    duration: 'Month 2+',
  },
]

export default function Process() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="process" className="section-pad bg-white">
      <div className="container-xl" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-g-blue-light text-g-blue text-sm font-semibold rounded-full mb-5">
            Our Process
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4 tracking-tight">
            From Zero to{' '}
            <span className="gradient-text-blue">Profitable Campaigns</span>
            {' '}in Days
          </h2>
          <p className="text-navy-500 text-lg leading-relaxed">
            A transparent, proven 5-step process that gets your Google Ads
            generating real leads fast — and keeps improving over time.
          </p>
        </motion.div>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-16 left-16 right-16 h-0.5 bg-navy-100" />
          <motion.div
            className="absolute top-16 left-16 h-0.5 bg-blue-gradient origin-left"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
            style={{ right: '4rem' }}
          />

          <div className="grid grid-cols-5 gap-6">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
                className="flex flex-col items-center text-center"
              >
                {/* Icon circle */}
                <div className="relative mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-card-lg relative z-10 border-4 border-white"
                    style={{ backgroundColor: s.bg }}
                  >
                    <s.icon size={24} style={{ color: s.color }} />
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-navy-900 text-white text-[9px] font-bold flex items-center justify-center">
                    {s.step}
                  </span>
                </div>

                {/* Duration badge */}
                <span
                  className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold mb-3"
                  style={{ backgroundColor: s.bg, color: s.color }}
                >
                  {s.duration}
                </span>

                <h3 className="text-navy-900 font-bold text-sm mb-2">{s.title}</h3>
                <p className="text-navy-400 text-xs leading-relaxed">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="lg:hidden space-y-0">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-5 pb-8 last:pb-0 relative"
            >
              {/* Vertical line */}
              {i < STEPS.length - 1 && (
                <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-navy-100" />
              )}

              {/* Icon */}
              <div className="relative flex-shrink-0">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shadow-card"
                  style={{ backgroundColor: s.bg }}
                >
                  <s.icon size={20} style={{ color: s.color }} />
                </div>
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-navy-900 text-white text-[9px] font-bold flex items-center justify-center">
                  {s.step}
                </span>
              </div>

              {/* Text */}
              <div className="pt-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-navy-900 font-bold text-base">{s.title}</h3>
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                    style={{ backgroundColor: s.bg, color: s.color }}
                  >
                    {s.duration}
                  </span>
                </div>
                <p className="text-navy-500 text-sm leading-relaxed">{s.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-16 text-center"
        >
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-gradient text-white font-semibold rounded-2xl shadow-blue hover:scale-105 hover:shadow-xl transition-all duration-200"
          >
            Start the Process Today — It's Free
          </button>
        </motion.div>
      </div>
    </section>
  )
}
