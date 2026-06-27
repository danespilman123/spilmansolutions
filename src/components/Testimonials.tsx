'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    name:     'Sarah M.',
    role:     'Owner, Metro Roofing Co.',
    initials: 'SM',
    color:    '#4285F4',
    rating:   5,
    text:     "Before working with Spilman Solutions, we were throwing money at Google Ads with nothing to show for it. Within 60 days they cut our cost per lead by 38% and tripled our incoming calls. Best investment we've made in marketing.",
  },
  {
    name:     'James R.',
    role:     'Founder, Precision HVAC',
    initials: 'JR',
    color:    '#22C55E',
    rating:   5,
    text:     "What sets them apart is the communication. I get weekly updates, monthly reports I can actually understand, and responses same-day whenever I have a question. Our campaigns have run at a 7× ROAS consistently for 6 months.",
  },
  {
    name:     'Linda K.',
    role:     'Marketing Director, TrueHome Remodeling',
    initials: 'LK',
    color:    '#F59E0B',
    rating:   5,
    text:     "We interviewed four agencies before choosing Spilman Solutions. They were the only ones who talked about our customers first, not just click-through rates. Our pipeline has never looked healthier.",
  },
  {
    name:     'Carlos D.',
    role:     'CEO, Apex Plumbing Services',
    initials: 'CD',
    color:    '#8B5CF6',
    rating:   5,
    text:     "No contracts, no BS, just results. We went from 8 leads a month to over 60 in 90 days. Dane is responsive, transparent, and genuinely cares about our growth. Highly recommend to any local service business.",
  },
  {
    name:     'Patricia W.',
    role:     'Owner, Westside Dental Group',
    initials: 'PW',
    color:    '#EF4444',
    rating:   5,
    text:     "We were skeptical about Google Ads after a bad experience with another agency. Spilman Solutions completely rebuilt our campaigns and now we're seeing a steady flow of new patient inquiries every week.",
  },
  {
    name:     'Michael T.',
    role:     'Partner, T&B Law Group',
    initials: 'MT',
    color:    '#06B6D4',
    rating:   5,
    text:     "The ROI tracking they set up gave us visibility we've never had before. Now we know exactly which keywords and ads are bringing in new clients. Our cost per case acquisition dropped 44% in the first quarter.",
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section-pad" style={{ background: 'linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)' }}>
      <div className="container-xl" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-g-blue-light text-g-blue text-sm font-semibold rounded-full mb-5">
            Client Stories
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4 tracking-tight">
            What Our Clients{' '}
            <span className="gradient-text-blue">Say About Us</span>
          </h2>
          <p className="text-navy-500 text-lg leading-relaxed">
            Don't just take our word for it.
          </p>
        </motion.div>

        {/* Sample label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-50 text-yellow-700 text-xs font-semibold rounded-full border border-yellow-200">
            ⚠️ Sample testimonials — will be replaced with real client reviews
          </span>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-white rounded-2xl p-6 border border-navy-100 shadow-card hover:shadow-card-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Quote icon */}
              <div className="w-8 h-8 rounded-lg bg-g-blue-light flex items-center justify-center mb-4">
                <Quote size={14} className="text-g-blue fill-g-blue" />
              </div>

              {/* Stars */}
              <StarRating count={t.rating} />

              {/* Text */}
              <p className="text-navy-600 text-sm leading-relaxed mt-3 mb-5 flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-navy-100">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-navy-900 font-semibold text-sm">{t.name}</div>
                  <div className="text-navy-400 text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
