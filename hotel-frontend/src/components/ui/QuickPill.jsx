'use client'
export function QuickPill({ icon: Icon, text }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-medium text-slate-700">
      <Icon className="h-4 w-4 text-cyan-700" />
      {text}
    </div>
  )
}
