'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'

export default function FloatingCTA() {
  const [visible, setVisible]   = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [dismissed, setDismiss] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 400 && !dismissed) setVisible(true)
      else if (window.scrollY <= 400) setVisible(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [dismissed])

  const dismiss = (e: React.MouseEvent) => {
    e.stopPropagation()
    setDismiss(true)
    setVisible(false)
    setExpanded(false)
  }

  const goToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    setExpanded(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3"
        >
          {/* Expanded card */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-2xl shadow-card-xl border border-navy-100 p-5 w-64"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-navy-900 font-bold text-sm">Spilman Solutions</span>
                  <button onClick={() => setExpanded(false)} className="text-navy-400 hover:text-navy-600">
                    <X size={14} />
                  </button>
                </div>
                <p className="text-navy-500 text-xs leading-relaxed mb-4">
                  Get a free Google Ads strategy session tailored to your business. No commitment required.
                </p>
                <button
                  onClick={goToContact}
                  className="w-full py-2.5 bg-green-gradient text-white text-xs font-semibold rounded-xl shadow-green hover:scale-105 transition-all"
                >
                  Book Free Consultation →
                </button>
                <a
                  href="tel:+19133701179"
                  className="block text-center text-navy-400 text-xs mt-2 hover:text-g-blue transition-colors"
                >
                  Or call (913) 370-1179
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* FAB button */}
          <div className="flex items-center gap-2">
            {/* Dismiss */}
            <button
              onClick={dismiss}
              className="w-8 h-8 rounded-full bg-white shadow-card border border-navy-100 flex items-center justify-center text-navy-400 hover:text-navy-700 hover:border-navy-200 transition-all"
              aria-label="Dismiss"
            >
              <X size={13} />
            </button>

            {/* Main button */}
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-2.5 px-5 py-3 bg-green-gradient text-white font-semibold rounded-2xl shadow-green hover:scale-105 hover:shadow-xl transition-all duration-200 text-sm"
              aria-label="Request consultation"
            >
              <MessageCircle size={16} className="fill-white/20" />
              Free Consultation
              {!expanded && (
                <span className="w-2 h-2 rounded-full bg-white/60 animate-pulse" />
              )}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
