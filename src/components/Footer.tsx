import { Phone, Mail, Zap } from 'lucide-react'

const LINKS = {
  Services: [
    'Google Ads Management',
    'Search Campaigns',
    'Performance Max',
    'Display Advertising',
    'Call Campaigns',
    'Shopping Ads',
  ],
  Company: [
    { label: 'Why Us',  href: '#why-us'  },
    { label: 'Process', href: '#process' },
    { label: 'Results', href: '#results' },
    { label: 'FAQ',     href: '#faq'     },
    { label: 'Contact', href: '#contact' },
  ],
  Legal: [
    { label: 'Privacy Policy',    href: '/privacy' },
    { label: 'Terms of Service',  href: '/terms'   },
  ],
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 text-white">
      {/* Main footer */}
      <div className="container-xl py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-xl bg-blue-gradient flex items-center justify-center shadow-blue">
                <Zap size={18} className="text-white fill-white" />
              </div>
              <span className="text-white font-bold text-xl">
                Spilman<span className="text-g-blue">.</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Expert Google Ads management for local businesses. We turn ad spend into
              measurable growth — calls, leads, and revenue.
            </p>
            <div className="space-y-3">
              <a
                href="tel:+19133701179"
                className="flex items-center gap-2.5 text-white/60 hover:text-white transition-colors text-sm group"
              >
                <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-g-blue transition-colors">
                  <Phone size={13} />
                </div>
                (913) 370-1179
              </a>
              <a
                href="mailto:danespilm87@gmail.com"
                className="flex items-center gap-2.5 text-white/60 hover:text-white transition-colors text-sm group"
              >
                <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-g-blue transition-colors">
                  <Mail size={13} />
                </div>
                danespilm87@gmail.com
              </a>
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">Services</h4>
            <ul className="space-y-3">
              {LINKS.Services.map(s => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-white/50 hover:text-white text-sm transition-colors hover:translate-x-0.5 inline-block"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">Company</h4>
            <ul className="space-y-3">
              {LINKS.Company.map(l => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-white/50 hover:text-white text-sm transition-colors hover:translate-x-0.5 inline-block"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA column */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">Get Started</h4>
            <p className="text-white/50 text-sm mb-5 leading-relaxed">
              Book a free 30-minute strategy call. No contracts, no pressure.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 bg-green-gradient text-white text-sm font-semibold rounded-xl shadow-green hover:scale-105 transition-all duration-200 mb-6"
            >
              Free Consultation →
            </a>
            <div className="space-y-3 mt-2">
              {LINKS.Legal.map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  className="block text-white/40 hover:text-white/70 text-xs transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="container-xl py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © {year} Spilman Solutions. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Google Ads management for local businesses
          </p>
        </div>
      </div>
    </footer>
  )
}
