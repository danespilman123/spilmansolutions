'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home',     href: '#home'     },
  { label: 'Services', href: '#services' },
  { label: 'Why Us',   href: '#why-us'   },
  { label: 'Process',  href: '#process'  },
  { label: 'FAQ',      href: '#faq'      },
  { label: 'Contact',  href: '#contact'  },
]

export default function Navigation() {
  const [scrolled, setScrolled]     = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)
  const [activeLink, setActiveLink] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = (href: string) => {
    setActiveLink(href)
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-navy-100'
            : 'bg-transparent'
        }`}
      >
        <div className="container-xl">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* ── Logo ── */}
            <button
              onClick={() => handleNavClick('#home')}
              className="flex items-center gap-2 group"
              aria-label="Spilman Solutions home"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-gradient flex items-center justify-center shadow-blue group-hover:scale-110 transition-transform duration-200">
                <Zap size={16} className="text-white fill-white" />
              </div>
              <span className={`font-bold text-lg tracking-tight transition-colors duration-200 ${
                scrolled ? 'text-navy-900' : 'text-white'
              }`}>
                Spilman<span className="text-g-blue">.</span>
              </span>
            </button>

            {/* ── Desktop nav ── */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    scrolled
                      ? activeLink === link.href
                        ? 'text-g-blue bg-g-blue-light'
                        : 'text-navy-600 hover:text-navy-900 hover:bg-navy-50'
                      : activeLink === link.href
                        ? 'text-white bg-white/15'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* ── Desktop CTA ── */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:+19133701179"
                className={`text-sm font-medium transition-colors duration-200 ${
                  scrolled ? 'text-navy-600 hover:text-g-blue' : 'text-white/80 hover:text-white'
                }`}
              >
                (913) 370-1179
              </a>
              <button
                onClick={() => handleNavClick('#contact')}
                className="px-5 py-2.5 bg-green-gradient text-white text-sm font-semibold rounded-xl shadow-green hover:scale-105 hover:shadow-lg transition-all duration-200"
              >
                Free Consultation
              </button>
            </div>

            {/* ── Mobile menu toggle ── */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors duration-200 ${
                scrolled
                  ? 'text-navy-700 hover:bg-navy-100'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile menu overlay ── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-navy-900/60 backdrop-blur-sm md:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-white shadow-2xl md:hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-navy-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-gradient flex items-center justify-center">
                    <Zap size={14} className="text-white fill-white" />
                  </div>
                  <span className="font-bold text-navy-900">Spilman<span className="text-g-blue">.</span></span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-lg text-navy-500 hover:bg-navy-50"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Links */}
              <nav className="flex flex-col gap-1 p-4 flex-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleNavClick(link.href)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      activeLink === link.href
                        ? 'bg-g-blue-light text-g-blue'
                        : 'text-navy-700 hover:bg-navy-50'
                    }`}
                  >
                    {link.label}
                  </motion.button>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="p-4 border-t border-navy-100 space-y-3">
                <a
                  href="tel:+19133701179"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-navy-200 text-navy-700 text-sm font-medium hover:border-g-blue hover:text-g-blue transition-all duration-200"
                >
                  (913) 370-1179
                </a>
                <button
                  onClick={() => handleNavClick('#contact')}
                  className="w-full py-3 bg-green-gradient text-white text-sm font-semibold rounded-xl shadow-green"
                >
                  Free Consultation
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
