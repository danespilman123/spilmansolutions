'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, Clock, CheckCircle2, Send, AlertCircle } from 'lucide-react'

const BUDGETS = [
  'Under $500/month',
  '$500 – $1,000/month',
  '$1,000 – $2,500/month',
  '$2,500 – $5,000/month',
  '$5,000 – $10,000/month',
  '$10,000+/month',
  'Not sure yet',
]

type FormState = 'idle' | 'submitting' | 'success' | 'error'

interface FormData {
  name: string
  business: string
  email: string
  phone: string
  budget: string
  message: string
}

export default function Contact() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [form, setForm]         = useState<FormData>({ name: '', business: '', email: '', phone: '', budget: '', message: '' })
  const [errors, setErrors]     = useState<Partial<FormData>>({})
  const [status, setStatus]     = useState<FormState>('idle')

  const validate = (): boolean => {
    const e: Partial<FormData> = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (!form.email.trim())   e.email   = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email'
    if (!form.phone.trim())   e.phone   = 'Phone number is required'
    if (!form.budget)         e.budget  = 'Please select a budget'
    if (!form.message.trim()) e.message = 'Please tell us about your business'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')

    // Build mailto link as the fallback (no backend required)
    const subject  = encodeURIComponent(`Google Ads Consultation Request — ${form.business || form.name}`)
    const body     = encodeURIComponent(
      `Name: ${form.name}\nBusiness: ${form.business}\nEmail: ${form.email}\nPhone: ${form.phone}\nBudget: ${form.budget}\n\nMessage:\n${form.message}`
    )
    const mailto   = `mailto:danespilm87@gmail.com?subject=${subject}&body=${body}`

    // Simulate a brief loading state then open email client
    setTimeout(() => {
      window.location.href = mailto
      setStatus('success')
    }, 800)
  }

  const field = (name: keyof FormData, label: string, type = 'text', placeholder = '') => (
    <div>
      <label className="block text-sm font-semibold text-navy-700 mb-1.5">
        {label} {['name','email','phone','budget','message'].includes(name) && <span className="text-red-400">*</span>}
      </label>
      {name === 'message' ? (
        <textarea
          value={form[name]}
          onChange={e => { setForm(p => ({ ...p, [name]: e.target.value })); if (errors[name]) setErrors(p => ({ ...p, [name]: '' })) }}
          rows={4}
          placeholder={placeholder || `Your ${label.toLowerCase()}...`}
          className={`w-full px-4 py-3 rounded-xl border text-sm text-navy-900 placeholder-navy-300 outline-none transition-all duration-200 resize-none
            ${errors[name] ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' : 'border-navy-200 bg-white focus:border-g-blue focus:ring-2 focus:ring-g-blue/20'}`}
        />
      ) : (
        <input
          type={type}
          value={form[name]}
          onChange={e => { setForm(p => ({ ...p, [name]: e.target.value })); if (errors[name]) setErrors(p => ({ ...p, [name]: '' })) }}
          placeholder={placeholder || `Your ${label.toLowerCase()}`}
          className={`w-full px-4 py-3 rounded-xl border text-sm text-navy-900 placeholder-navy-300 outline-none transition-all duration-200
            ${errors[name] ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' : 'border-navy-200 bg-white focus:border-g-blue focus:ring-2 focus:ring-g-blue/20'}`}
        />
      )}
      {errors[name] && (
        <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
          <AlertCircle size={11} /> {errors[name]}
        </p>
      )}
    </div>
  )

  return (
    <section id="contact" className="section-pad bg-hero-gradient relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-g-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cta-green/10 rounded-full blur-3xl" />
      </div>

      <div className="container-xl relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* ── Left: info ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white text-sm font-semibold rounded-full mb-6 backdrop-blur-sm">
              Get In Touch
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-5 tracking-tight leading-tight">
              Ready to Turn Your{' '}
              <span className="gradient-text">Ad Spend Into Revenue?</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-10">
              Book your free 30-minute strategy consultation. No sales pressure,
              just an honest conversation about what Google Ads can do for your business.
            </p>

            {/* Contact details */}
            <div className="space-y-5">
              {[
                {
                  icon: Phone,
                  label: 'Call Us',
                  value: '(913) 370-1179',
                  href:  'tel:+19133701179',
                  color: '#22C55E',
                },
                {
                  icon: Mail,
                  label: 'Email Us',
                  value: 'danespilm87@gmail.com',
                  href:  'mailto:danespilm87@gmail.com',
                  color: '#4285F4',
                },
                {
                  icon: Clock,
                  label: 'Response Time',
                  value: 'Within 2 business hours',
                  href:  null,
                  color: '#F59E0B',
                },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${c.color}20` }}
                  >
                    <c.icon size={20} style={{ color: c.color }} />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs font-medium">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} className="text-white font-semibold hover:text-cta-green transition-colors">
                        {c.value}
                      </a>
                    ) : (
                      <div className="text-white font-semibold">{c.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              {[
                { value: 'Free', label: 'Consultation' },
                { value: 'No', label: 'Long Contracts' },
                { value: '100%', label: 'Transparent' },
              ].map((b) => (
                <div key={b.label} className="glass-card rounded-xl p-4 text-center">
                  <div className="text-white font-extrabold text-xl">{b.value}</div>
                  <div className="text-white/50 text-xs">{b.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Right: form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="bg-white rounded-3xl shadow-card-xl p-8">
              {status === 'success' ? (
                /* Success state */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-cta-green-light rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 size={32} className="text-cta-green" />
                  </div>
                  <h3 className="text-2xl font-bold text-navy-900 mb-3">You're All Set!</h3>
                  <p className="text-navy-500 mb-6">
                    Your email client should have opened with your message pre-filled.
                    If it didn't, email us directly at{' '}
                    <a href="mailto:danespilm87@gmail.com" className="text-g-blue font-medium">
                      danespilm87@gmail.com
                    </a>
                  </p>
                  <button
                    onClick={() => { setStatus('idle'); setForm({ name:'',business:'',email:'',phone:'',budget:'',message:'' }) }}
                    className="px-6 py-3 rounded-xl border-2 border-navy-200 text-navy-700 font-semibold text-sm hover:border-g-blue hover:text-g-blue transition-all duration-200"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-2xl font-bold text-navy-900 mb-1">Book Your Free Consultation</h3>
                    <p className="text-navy-400 text-sm">We respond within 2 business hours.</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    {field('name',     'Full Name',      'text', 'John Smith')}
                    {field('business', 'Business Name',  'text', 'Acme Roofing Co.')}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    {field('email', 'Email Address', 'email', 'john@example.com')}
                    {field('phone', 'Phone Number',  'tel',   '(555) 000-0000')}
                  </div>

                  {/* Budget select */}
                  <div>
                    <label className="block text-sm font-semibold text-navy-700 mb-1.5">
                      Monthly Advertising Budget <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={form.budget}
                      onChange={e => { setForm(p => ({ ...p, budget: e.target.value })); if (errors.budget) setErrors(p => ({ ...p, budget: '' })) }}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-navy-900 outline-none transition-all duration-200 bg-white appearance-none
                        ${errors.budget ? 'border-red-400 bg-red-50' : 'border-navy-200 focus:border-g-blue focus:ring-2 focus:ring-g-blue/20'}`}
                    >
                      <option value="">Select your monthly budget</option>
                      {BUDGETS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                    {errors.budget && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle size={11} /> {errors.budget}
                      </p>
                    )}
                  </div>

                  {field('message', 'Tell Us About Your Business', 'text',
                    'What products/services do you offer? What are your main goals?')}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-semibold text-base transition-all duration-200 ${
                      status === 'submitting'
                        ? 'bg-navy-400 cursor-not-allowed'
                        : 'bg-green-gradient shadow-green hover:scale-[1.02] hover:shadow-lg'
                    }`}
                  >
                    {status === 'submitting' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Get My Free Consultation
                      </>
                    )}
                  </button>

                  <p className="text-center text-navy-400 text-xs">
                    No spam. No commitment. 100% free strategy session.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
