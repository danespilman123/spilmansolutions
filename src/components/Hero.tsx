'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Phone, Star } from 'lucide-react'
import DashboardIllustration from './DashboardIllustration'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient"
    >
      {/* ── Background decoration ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px),
                              linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-g-blue/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cta-green/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container-xl relative z-10 pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left column: copy ── */}
          <div className="text-center lg:text-left">
            {/* Trust badge */}
            <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 mb-6">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="text-white/70 text-sm font-medium">
                Trusted by local businesses across the US
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...fadeUp(0.2)}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white mb-6"
            >
              Turn Every Click{' '}
              <br className="hidden sm:block" />
              <span className="gradient-text">Into Revenue.</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              {...fadeUp(0.35)}
              className="text-white/70 text-lg sm:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
            >
              We help local businesses generate more calls, more leads, and more
              customers through expertly managed Google Ads campaigns.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              {...fadeUp(0.5)}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-12"
            >
              <button
                onClick={() => scrollTo('contact')}
                className="group flex items-center gap-2 px-7 py-4 bg-green-gradient text-white font-semibold rounded-2xl shadow-green hover:scale-105 hover:shadow-xl transition-all duration-200 text-base"
              >
                Get Free Consultation
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollTo('services')}
                className="flex items-center gap-2 px-7 py-4 text-white font-semibold rounded-2xl border-2 border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-200 text-base"
              >
                Learn More
              </button>
            </motion.div>

            {/* Social proof row */}
            <motion.div
              {...fadeUp(0.65)}
              className="flex flex-wrap items-center gap-6 justify-center lg:justify-start"
            >
              {[
                { label: 'Campaigns Managed', value: '100+' },
                { label: 'Avg. ROAS', value: '6.2×' },
                { label: 'Response Time', value: '<2 hrs' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-white font-bold text-xl">{stat.value}</div>
                  <div className="text-white/50 text-xs font-medium">{stat.label}</div>
                </div>
              ))}
              <div className="hidden lg:block w-px h-10 bg-white/10" />
              <a
                href="tel:+19133701179"
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-g-blue transition-colors">
                  <Phone size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-[11px] text-white/40">Call us now</div>
                  <div className="text-sm font-semibold">(913) 370-1179</div>
                </div>
              </a>
            </motion.div>
          </div>

          {/* ── Right column: dashboard ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="hidden lg:block"
          >
            <DashboardIllustration />
          </motion.div>
        </div>
      </div>

      {/* ── Bottom wave divider ── */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L1440 60L1440 20C1320 50 1200 60 1080 50C960 40 840 10 720 20C600 30 480 55 360 50C240 45 120 25 0 40V60Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
