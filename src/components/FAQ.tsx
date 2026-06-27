'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'

const FAQS = [
  {
    q: 'How much should I spend on Google Ads?',
    a: "There's no universal answer, but we recommend a minimum of $500–$1,000/month in ad spend to generate enough data for meaningful optimization. For most local service businesses, $1,500–$3,000/month is the sweet spot for strong lead volume without overspending. We'll give you a specific recommendation for your industry and market during your free consultation.",
  },
  {
    q: 'How long until I see results?',
    a: "You'll typically see initial traffic and leads within the first week after launch. However, Google Ads campaigns usually reach peak performance around the 60–90 day mark as the algorithm gathers data and we refine targeting, bids, and ad copy. Some clients see strong results in as little as 2–4 weeks.",
  },
  {
    q: 'Do you require long-term contracts?',
    a: "No. We operate on a month-to-month basis. We believe in earning your business every month through results, not locking you into a contract. That said, we recommend giving campaigns at least 90 days to optimize before evaluating performance.",
  },
  {
    q: 'Can you improve my existing Google Ads campaigns?',
    a: 'Absolutely. Many clients come to us after managing campaigns themselves or working with another agency. We conduct a full audit, identify what\'s working and what isn\'t, and implement improvements quickly. Most clients see meaningful improvements within the first 30 days of takeover.',
  },
  {
    q: 'What industries do you work with?',
    a: "We specialize in local service businesses including roofing, HVAC, plumbing, electrical, legal, dental, medical, real estate, home remodeling, pest control, and more. If your business relies on generating local leads or calls, Google Ads management is a great fit.",
  },
  {
    q: 'How do you measure success?',
    a: "Success is measured by the metrics that matter to your business: cost per lead, cost per acquisition, total leads generated, phone calls, form submissions, and ultimately, revenue generated. We set up proper conversion tracking from day one so every dollar is accounted for.",
  },
  {
    q: 'What is included in your management fee?',
    a: "Our management fee covers: full campaign strategy, initial campaign build-out, ongoing weekly optimization, A/B ad testing, keyword management, audience refinement, landing page recommendations, conversion tracking setup, and monthly performance reports with a video walkthrough.",
  },
  {
    q: 'Will I own my Google Ads account?',
    a: 'Yes, always. Your Google Ads account stays in your name and you retain 100% ownership at all times. If you ever leave, your account and all its historical data goes with you. We only request manager access to your existing account.',
  },
  {
    q: 'Do you offer a guarantee?',
    a: "We can't guarantee specific lead numbers because ad performance depends on factors like budget, competition, and market demand. What we do guarantee is transparent communication, rigorous optimization, and a clear picture of what's working. Most clients see improvement within 60 days or we reassess strategy at no extra cost.",
  },
  {
    q: 'What do I need to get started?',
    a: "Just book your free consultation. From there, we need access to your Google Ads account (or we create one), your website URL, some information about your business and target customers, and your monthly ad budget. We handle everything else.",
  },
]

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
        open ? 'border-g-blue shadow-blue/20 shadow-lg' : 'border-navy-100 hover:border-navy-200'
      } bg-white`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
        aria-expanded={open}
      >
        <span className={`text-sm md:text-base font-semibold transition-colors duration-200 ${open ? 'text-g-blue' : 'text-navy-900'}`}>
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-colors duration-200 ${
            open ? 'bg-g-blue text-white' : 'bg-navy-100 text-navy-500'
          }`}
        >
          <ChevronDown size={14} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <div className="px-6 pb-6">
              <div className="h-px bg-navy-100 mb-4" />
              <p className="text-navy-500 text-sm leading-relaxed">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="faq" className="section-pad bg-white">
      <div className="container-xl" ref={ref}>
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">

          {/* ── Left: sticky header ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-g-blue-light text-g-blue text-sm font-semibold rounded-full mb-6">
              <HelpCircle size={14} />
              FAQ
            </div>
            <h2 className="text-3xl font-extrabold text-navy-900 mb-4 tracking-tight leading-tight">
              Frequently Asked{' '}
              <span className="gradient-text-blue">Questions</span>
            </h2>
            <p className="text-navy-500 leading-relaxed mb-8">
              Have a question not covered here? We're happy to answer it directly.
            </p>
            <a
              href="mailto:danespilm87@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 text-white font-semibold rounded-xl hover:bg-navy-800 transition-colors duration-200 text-sm"
            >
              Ask a Question
            </a>
          </motion.div>

          {/* ── Right: accordion ── */}
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
