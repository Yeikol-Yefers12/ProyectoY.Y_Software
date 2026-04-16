'use client'
export function Badge({ children, tone = 'blue' }) {
  const tones = {
    blue: 'bg-cyan-50 text-cyan-700',
    green: 'bg-emerald-50 text-emerald-700',
    rose: 'bg-rose-50 text-rose-700',
  }

  return <span className={`rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${tones[tone]}`}>{children}</span>
}
