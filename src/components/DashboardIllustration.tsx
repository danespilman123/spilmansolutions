'use client'

import { motion } from 'framer-motion'

// Animated Google Ads dashboard mockup — pure SVG/CSS, no external assets
export default function DashboardIllustration() {
  const barData = [42, 68, 55, 80, 63, 90, 75, 95, 82, 100, 88, 72]
  const barMax  = 100
  const chartH  = 80

  // Area chart path for sparkline
  const points = [0,28,18,45,32,60,48,72,55,80,65,70]
  const pathD  = points.map((y, i) => {
    const x = (i / (points.length - 1)) * 280
    const scaledY = chartH - (y / 100) * chartH
    return `${i === 0 ? 'M' : 'L'} ${x} ${scaledY}`
  }).join(' ')
  const areaD = `${pathD} L 280 ${chartH} L 0 ${chartH} Z`

  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Glow effect behind card */}
      <div className="absolute inset-0 bg-g-blue/20 rounded-3xl blur-3xl scale-90 translate-y-4" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
        className="relative bg-white rounded-2xl shadow-card-xl overflow-hidden border border-white/20"
      >
        {/* Dashboard header */}
        <div className="bg-navy-900 px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {/* Traffic lights */}
            <span className="w-3 h-3 rounded-full bg-red-400/90" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/90" />
            <span className="w-3 h-3 rounded-full bg-green-400/90" />
          </div>
          <span className="text-white/70 text-xs font-medium">Google Ads — Campaign Overview</span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cta-green animate-pulse" />
            <span className="text-white/50 text-xs">Live</span>
          </div>
        </div>

        <div className="p-5 space-y-4 bg-navy-50/30">
          {/* Metric cards row */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: 'Clicks',       value: '12,847', delta: '+18%', color: '#4285F4' },
              { label: 'Impressions',  value: '284K',   delta: '+24%', color: '#22C55E' },
              { label: 'CTR',          value: '4.51%',  delta: '+0.8%', color: '#F59E0B' },
              { label: 'Conversions',  value: '847',    delta: '+31%', color: '#8B5CF6' },
            ].map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="bg-white rounded-xl p-3 shadow-card border border-navy-100"
              >
                <div className="text-navy-400 text-[10px] font-medium mb-1">{m.label}</div>
                <div className="text-navy-900 text-sm font-bold leading-none mb-1.5">{m.value}</div>
                <div
                  className="text-[10px] font-semibold"
                  style={{ color: m.color }}
                >
                  ↑ {m.delta}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Chart area */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="bg-white rounded-xl p-4 shadow-card border border-navy-100"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-navy-700 text-xs font-semibold">Performance (30 days)</span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-[10px] text-g-blue font-medium">
                  <span className="w-2 h-2 rounded-full bg-g-blue" /> Clicks
                </span>
                <span className="flex items-center gap-1 text-[10px] text-cta-green font-medium">
                  <span className="w-2 h-2 rounded-full bg-cta-green" /> Conv.
                </span>
              </div>
            </div>

            {/* SVG area chart */}
            <svg width="100%" viewBox="0 0 280 90" preserveAspectRatio="none" className="overflow-visible">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#4285F4" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#4285F4" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id="chartGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#22C55E" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Grid lines */}
              {[0, 25, 50, 75].map(y => (
                <line key={y} x1="0" y1={y} x2="280" y2={y}
                  stroke="#E2E8F0" strokeWidth="0.5" />
              ))}

              {/* Area fill */}
              <path d={areaD} fill="url(#chartGrad)" />

              {/* Line */}
              <motion.path
                d={pathD}
                fill="none"
                stroke="#4285F4"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 1, ease: 'easeOut' }}
              />

              {/* Conversion line (offset) */}
              <motion.path
                d={points.map((y, i) => {
                  const x = (i / (points.length - 1)) * 280
                  const scaledY = chartH - ((y * 0.55) / 100) * chartH
                  return `${i === 0 ? 'M' : 'L'} ${x} ${scaledY}`
                }).join(' ')}
                fill="none"
                stroke="#22C55E"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="4 2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 1.2, ease: 'easeOut' }}
              />

              {/* Hover dot */}
              <motion.circle
                cx="210" cy="22" r="4"
                fill="#4285F4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2 }}
              />
              <motion.circle
                cx="210" cy="22" r="8"
                fill="none"
                stroke="#4285F4"
                strokeWidth="1"
                strokeOpacity="0.3"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2.1 }}
              />
            </svg>
          </motion.div>

          {/* Campaign rows */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="bg-white rounded-xl shadow-card border border-navy-100 overflow-hidden"
          >
            <div className="px-4 py-2.5 border-b border-navy-100 flex items-center justify-between">
              <span className="text-navy-700 text-xs font-semibold">Active Campaigns</span>
              <span className="text-g-blue text-[10px] font-medium">View all →</span>
            </div>
            {[
              { name: 'Search — Branded',   status: 'Active', spend: '$421', roas: '8.2×' },
              { name: 'PMax — All Products', status: 'Active', spend: '$892', roas: '5.7×' },
              { name: 'Local Services',      status: 'Active', spend: '$314', roas: '6.4×' },
            ].map((c, i) => (
              <div key={c.name} className={`px-4 py-2.5 flex items-center justify-between text-xs ${i < 2 ? 'border-b border-navy-50' : ''}`}>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cta-green" />
                  <span className="text-navy-700 font-medium">{c.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-navy-400">{c.spend}</span>
                  <span className="text-cta-green font-semibold">{c.roas}</span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Bar mini-chart */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="bg-white rounded-xl p-3.5 shadow-card border border-navy-100"
          >
            <div className="text-navy-500 text-[10px] font-medium mb-2">Monthly Clicks</div>
            <div className="flex items-end gap-1 h-12">
              {barData.map((v, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t"
                  style={{ background: 'linear-gradient(to top, #4285F4, #60A5FA)' }}
                  initial={{ height: 0 }}
                  animate={{ height: `${(v / barMax) * 100}%` }}
                  transition={{ delay: 1.4 + i * 0.04, duration: 0.4, ease: 'easeOut' }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-1">
              {['J','F','M','A','M','J','J','A','S','O','N','D'].map(m => (
                <span key={m} className="text-[8px] text-navy-300 flex-1 text-center">{m}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating badge: +31% conversions */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-4 -right-4 bg-white rounded-xl shadow-card-xl border border-navy-100 px-3 py-2 flex items-center gap-2"
      >
        <span className="text-lg">🎯</span>
        <div>
          <div className="text-[10px] text-navy-400 leading-none">Conversions</div>
          <div className="text-sm font-bold text-cta-green leading-tight">+31%</div>
        </div>
      </motion.div>

      {/* Floating badge: $2.14 CPC */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-card-xl border border-navy-100 px-3 py-2 flex items-center gap-2"
      >
        <span className="text-lg">💰</span>
        <div>
          <div className="text-[10px] text-navy-400 leading-none">Avg. CPC</div>
          <div className="text-sm font-bold text-g-blue leading-tight">$2.14</div>
        </div>
      </motion.div>
    </div>
  )
}
