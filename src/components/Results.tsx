'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { TrendingUp, Users, DollarSign, Target } from 'lucide-react'

interface StatProps {
  value: number
  suffix: string
  prefix?: string
  label: string
  sublabel: string
  icon: React.ElementType
  color: string
  duration?: number
}

function AnimatedStat({ value, suffix, prefix = '', label, sublabel, icon: Icon, color, duration = 2 }: StatProps) {
  const [count, setCount]   = useState(0)
  const ref                 = useRef<HTMLDivElement>(null)
  const inView              = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!inView) return
    const start = Date.now()
    const end   = start + duration * 1000
    const step  = () => {
      const now      = Date.now()
      const progress = Math.min((now - start) / (duration * 1000), 1)
      const ease     = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      setCount(Math.floor(ease * value))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, value, duration])

  return (
    <div ref={ref} className="text-center">
      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center"
        style={{ backgroundColor: `${color}20` }}
      >
        <Icon size={26} style={{ color }} />
      </div>
      {/* Number */}
      <div className="text-5xl md:text-6xl font-extrabold text-white mb-2 tracking-tight tabular-nums">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      {/* Label */}
      <div className="text-white font-semibold text-lg mb-1">{label}</div>
      <div className="text-white/50 text-sm">{sublabel}</div>
    </div>
  )
}

const STATS: StatProps[] = [
  {
    value:    5000,
    suffix:   '+',
    label:    'Leads Generated',
    sublabel: 'Across all managed campaigns',
    icon:     Users,
    color:    '#22C55E',
    duration: 2.2,
  },
  {
    value:    100,
    suffix:   '+',
    label:    'Campaigns Managed',
    sublabel: 'Search, PMax, Display & more',
    icon:     Target,
    color:    '#4285F4',
    duration: 1.5,
  },
  {
    value:    42,
    suffix:   '%',
    label:    'Avg. CPL Reduction',
    sublabel: 'Cost per lead vs. before optimization',
    icon:     DollarSign,
    color:    '#F59E0B',
    duration: 1.8,
  },
  {
    value:    127,
    suffix:   '%',
    label:    'Avg. Conversion Lift',
    sublabel: 'After first 90 days of management',
    icon:     TrendingUp,
    color:    '#EF4444',
    duration: 2.0,
  },
]

export default function Results() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section-pad bg-hero-gradient relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-g-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cta-green/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      <div className="container-xl relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white text-sm font-semibold rounded-full mb-5 backdrop-blur-sm">
            Real Results
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
            Numbers That Speak for Themselves
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            These are representative results based on our campaign management work.{' '}
            <span className="text-white/40 text-sm">(Sample data — updated with real results upon engagement)</span>
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <AnimatedStat {...stat} />
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center text-white/30 text-xs mt-12 max-w-lg mx-auto"
        >
          * Statistics shown are illustrative benchmarks based on industry averages and typical campaign
          outcomes. Individual results vary based on industry, budget, and market competition.
        </motion.p>
      </div>
    </section>
  )
}
