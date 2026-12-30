'use client'

import { Component } from '@/components/ui/lightning-split'

// A mouse hovers, a finger taps: the hint names the one the visitor has
function Hint({ side }: { side: 'left' | 'right' }) {
  const action = (
    <>
      <span className="[@media(hover:none)]:hidden">Hover</span>
      <span className="hidden [@media(hover:none)]:inline">Tap</span>
    </>
  )
  return side === 'right' ? <>{action} right →</> : <>← {action} left</>
}

// ── Before panel ──────────────────────────────────────────────────────────────
function BeforePanel() {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-8 text-center"
      style={{ background: 'linear-gradient(165deg, #EEF0F4 0%, #E1E5EB 60%, #D9DEE6 100%)' }}
    >
      {/* Label */}
      <span className="mb-6 rounded-full border border-red-300 bg-red-50 px-4 py-1 text-xs font-bold uppercase tracking-widest text-red-700">
        Before WeThink
      </span>

      {/* Fake outdated website mockup */}
      <div className="mb-8 w-full max-w-sm rounded-xl border border-gray-300 bg-gray-50 shadow-xl shadow-gray-500/20">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 rounded-t-xl border-b border-gray-300 bg-gray-200 px-4 py-2.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
          <div className="mx-2 flex-1 rounded bg-white/80 px-3 py-0.5 text-[9px] text-gray-500">
            www.old-company-site.com
          </div>
        </div>
        {/* Page body */}
        <div className="space-y-3 p-4">
          <div className="h-3 w-3/4 rounded bg-gray-300" />
          <div className="h-2 w-full rounded bg-gray-200" />
          <div className="h-2 w-5/6 rounded bg-gray-200" />
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="h-12 rounded bg-gray-200" />
            <div className="h-12 rounded bg-gray-200" />
            <div className="h-12 rounded bg-gray-200" />
          </div>
          <div className="mt-2 h-7 w-1/3 rounded bg-gray-300" />
        </div>
      </div>

      {/* Pain-point stats */}
      <div className="grid w-full max-w-xs grid-cols-3 gap-3 text-center">
        {[
          { value: '72 hr', label: 'Avg Response Time', bad: true },
          { value: '61%', label: 'System Uptime', bad: true },
          { value: '0', label: 'Cloud Coverage', bad: true },
        ].map(s => (
          <div key={s.label} className="rounded-lg border border-red-200 bg-white/70 p-3">
            <p className="text-lg font-black text-red-700">{s.value}</p>
            <p className="mt-0.5 text-[10px] leading-tight text-gray-600">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Issues list */}
      <ul className="mt-6 space-y-2 text-left">
        {[
          'Manual IT support tickets',
          'No security monitoring',
          'On-premise only infrastructure',
          'No disaster recovery plan',
        ].map(item => (
          <li key={item} className="flex items-center gap-2 text-xs text-gray-600">
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-500" />
            {item}
          </li>
        ))}
      </ul>

      {/* Hint */}
      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-medium uppercase tracking-widest text-gray-600">
        <Hint side="right" />
      </p>
    </div>
  )
}

// ── After panel ───────────────────────────────────────────────────────────────
function AfterPanel() {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-8 text-center"
      style={{ background: 'linear-gradient(150deg, #FFFFFF 0%, #F4ECFF 48%, #DDF4F5 100%)' }}
    >
      {/* Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/30 blur-[110px]" />

      {/* Label */}
      <span className="relative mb-6 rounded-full border border-violet-300 bg-white/80 px-4 py-1 text-xs font-bold uppercase tracking-widest text-violet-700">
        With WeThink
      </span>

      {/* Modern dashboard mockup */}
      <div className="relative mb-8 w-full max-w-sm rounded-xl border border-violet-200 bg-white shadow-[0_24px_70px_-12px_rgba(124,58,237,0.38)]">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 rounded-t-xl border-b border-violet-100 bg-violet-50 px-4 py-2.5">
          <div className="h-2.5 w-2.5 rounded-full bg-violet-500" />
          <div className="h-2.5 w-2.5 rounded-full bg-violet-400" />
          <div className="h-2.5 w-2.5 rounded-full bg-violet-300" />
          <div className="mx-2 flex-1 rounded bg-white px-3 py-0.5 text-[9px] text-violet-700">
            dashboard.wethink.ae
          </div>
        </div>
        {/* Dashboard body */}
        <div className="p-4">
          <div className="mb-3 grid grid-cols-3 gap-2">
            {['99.9%', '2 hr', '100%'].map((v, i) => (
              <div key={i} className="rounded-lg bg-violet-100/80 p-2 text-center">
                <p className="text-sm font-black text-violet-700">{v}</p>
              </div>
            ))}
          </div>
          {/* Fake chart bars */}
          <div className="flex items-end gap-1 rounded-lg bg-violet-50 p-3" style={{ height: 56 }}>
            {[40, 55, 45, 70, 60, 80, 75, 90, 85, 95].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-gradient-to-t from-violet-700 to-violet-400"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <p className="text-[10px] text-emerald-700">All systems operational</p>
          </div>
        </div>
      </div>

      {/* Success stats */}
      <div className="relative grid w-full max-w-xs grid-cols-3 gap-3 text-center">
        {[
          { value: '2 hr', label: 'SLA Response' },
          { value: '99.9%', label: 'Uptime SLA' },
          { value: 'Full', label: 'Cloud Native' },
        ].map(s => (
          <div key={s.label} className="rounded-lg border border-violet-200 bg-white/80 p-3">
            <p className="text-lg font-black text-violet-700">{s.value}</p>
            <p className="mt-0.5 text-[10px] leading-tight text-gray-600">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <ul className="relative mt-6 space-y-2 text-left">
        {[
          '24×7 NOC & SOC monitoring',
          'ISO 27001-aligned + UAE Gov compliant',
          'Multi-cloud infrastructure',
          'Automated disaster recovery',
        ].map(item => (
          <li key={item} className="flex items-center gap-2 text-xs text-gray-700">
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-violet-600" />
            {item}
          </li>
        ))}
      </ul>

      {/* Hint */}
      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-medium uppercase tracking-widest text-violet-700">
        <Hint side="left" />
      </p>
    </div>
  )
}

// ── Section wrapper ───────────────────────────────────────────────────────────
export default function TransformationSplit() {
  return (
    <section id="transformation" className="w-full overflow-hidden">
      <Component leftComponent={<BeforePanel />} rightComponent={<AfterPanel />} />
    </section>
  )
}
